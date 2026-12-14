import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  GitBranch,
  Link2,
  Sparkles,
  Unlink2,
  X,
} from 'lucide-react';
import { THEORISTS } from '../data/literaryTheoryData';
import type { ThemeMode, ThreadId } from '../types/theory';
import {
  buildPhilosophicalEncounter,
  type EncounterTabSyncState,
  resolveEncounterTabUpdate,
  toggleEncounterTabSync,
} from '../utils/encounterLogic';
import { getThemePalette } from '../utils/themePalette';
import { sortTheoristsChronologically } from '../utils/theoryGraph';
import { type ChamberTab, TheoristDossier } from './TheoristDossier';

interface PhilosophicalEncounterProps {
  leftId: string;
  rightId: string;
  themeMode: ThemeMode;
  onChangePair: (leftId: string, rightId: string) => void;
  onSwapPair: () => void;
  onOpenMonograph: (theoristId: string, tab?: ChamberTab) => void;
  onSelectThread?: (threadId: ThreadId) => void;
  onOpenWorksIndex?: (initialQuery?: string) => void;
  onClose: () => void;
}

export function PhilosophicalEncounter({
  leftId,
  rightId,
  themeMode,
  onChangePair,
  onSwapPair,
  onOpenMonograph,
  onSelectThread,
  onOpenWorksIndex,
  onClose,
}: PhilosophicalEncounterProps) {
  const palette = getThemePalette(themeMode);

  const [tabState, setTabState] = useState<EncounterTabSyncState<ChamberTab>>({
    syncTabs: true,
    leftTab: 'overview',
    rightTab: 'overview',
    lastTouchedSide: 'left',
  });
  const [bridgeExpanded, setBridgeExpanded] = useState(false);
  const [mobileActiveSide, setMobileActiveSide] = useState<'left' | 'right'>('left');

  const sortedTheorists = useMemo(() => sortTheoristsChronologically(THEORISTS), []);
  const encounter = useMemo(
    () => buildPhilosophicalEncounter(THEORISTS, leftId, rightId),
    [leftId, rightId]
  );

  if (!encounter) return null;

  const { left, right, bridge } = encounter;
  const leftColor = palette.threadColors[left.threads[0]] ?? palette.accent;
  const rightColor = palette.threadColors[right.threads[0]] ?? palette.accent;

  const handleSwap = () => {
    setTabState((prev) => ({
      ...prev,
      leftTab: prev.rightTab,
      rightTab: prev.leftTab,
      lastTouchedSide: prev.lastTouchedSide === 'left' ? 'right' : 'left',
    }));
    onSwapPair();
  };

  const bridgeSummaryText =
    bridge.kind === 'direct' && bridge.steps[0]
      ? `${bridge.steps[0].from.name} — ${bridge.steps[0].edge.relation} → ${bridge.steps[0].to.name}`
      : bridge.kind === 'directed-chain'
        ? `${bridge.steps.length}-Step Historical Chain`
        : bridge.kind === 'undirected-bridge'
          ? `${bridge.steps.length}-Step Archival Bridge`
          : 'Cross-Tradition Encounter';

  const sharedStrandsSummary =
    encounter.sharedThreads.length > 0
      ? `${encounter.sharedThreads.length} shared ${encounter.sharedThreads.length === 1 ? 'strand' : 'strands'}`
      : 'Distinct conceptual strands';

  const renderColumnSwitcher = (
    side: 'left' | 'right',
    thinkerId: string,
    otherId: string,
    color: string,
    currentTab: ChamberTab
  ) => (
    <div
      className="shrink-0 flex items-center gap-2 px-3 sm:px-4 py-2 border-b"
      style={{
        backgroundColor: palette.surfaceElevatedBg,
        borderColor: palette.border,
        borderTop: `2px solid ${color}`,
      }}
      data-testid={`encounter-${side}-header`}
    >
      <span
        className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.14em] shrink-0"
        style={{ color }}
      >
        {side === 'left' ? 'Left' : 'Right'}
      </span>
      <label className="sr-only" htmlFor={`encounter-select-${side}`}>
        {side === 'left' ? 'Choose left philosopher' : 'Choose right philosopher'}
      </label>
      <select
        id={`encounter-select-${side}`}
        data-testid={`encounter-select-${side}`}
        value={thinkerId}
        onChange={(e) => {
          const nextId = e.target.value;
          if (!nextId || nextId === otherId) return;
          if (side === 'left') {
            onChangePair(nextId, right.id);
          } else {
            onChangePair(left.id, nextId);
          }
        }}
        className="flex-1 min-w-0 px-2.5 py-1.5 text-xs font-medium border focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer"
        style={{
          backgroundColor: palette.surfaceBg,
          borderColor: palette.borderStrong,
          color: palette.textPrimary,
        }}
      >
        {sortedTheorists.map((t) => (
          <option key={t.id} value={t.id} disabled={t.id === otherId}>
            {t.name} ({t.lifespan})
          </option>
        ))}
      </select>

      <button
        type="button"
        data-testid={`encounter-open-${side}-monograph`}
        onClick={() => onOpenMonograph(thinkerId, currentTab)}
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{
          backgroundColor: palette.surfaceBg,
          borderColor: color,
          color: palette.textPrimary,
        }}
        title="Open this philosopher in solo reader view"
      >
        <BookOpen className="w-3.5 h-3.5 shrink-0" style={{ color }} aria-hidden="true" />
        <span className="hidden sm:inline">Solo View</span>
      </button>
    </div>
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Philosophical Encounter: ${left.name} and ${right.name}`}
      data-testid="philosophical-encounter"
      data-left-id={left.id}
      data-right-id={right.id}
      data-tabs-synced={tabState.syncTabs ? 'true' : 'false'}
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-3 md:p-4 overflow-hidden"
      style={{ backgroundColor: 'rgba(6, 7, 10, 0.8)' }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="relative w-full h-full sm:h-[94vh] sm:max-w-[1560px] flex flex-col border shadow-2xl overflow-hidden"
        style={{
          backgroundColor: palette.surfaceBg,
          borderColor: palette.borderStrong,
          color: palette.textPrimary,
        }}
      >
        {/* Top Archival Encounter Bar */}
        <header
          className="shrink-0 flex items-center justify-between gap-2 sm:gap-3 px-3 sm:px-5 py-2.5 border-b"
          style={{
            backgroundColor: palette.headerBg,
            borderColor: palette.border,
          }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <Sparkles className="w-4 h-4 shrink-0" style={{ color: palette.accent }} aria-hidden="true" />
            <span
              className="font-mono text-[11px] uppercase tracking-[0.14em] font-medium truncate"
              style={{ color: palette.textPrimary }}
            >
              Philosophical Encounter
            </span>
            <span
              className="hidden lg:inline font-mono text-[11px] truncate"
              style={{ color: palette.textMuted }}
            >
              · {encounter.chronologyLabel}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              data-testid="encounter-sync-toggle"
              aria-pressed={tabState.syncTabs}
              onClick={() => setTabState((prev) => toggleEncounterTabSync(prev))}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: tabState.syncTabs
                  ? palette.surfaceBg
                  : palette.surfaceElevatedBg,
                borderColor: tabState.syncTabs ? palette.accent : palette.borderStrong,
                color: palette.textPrimary,
              }}
              title={
                tabState.syncTabs
                  ? 'Tabs are synced: switching tabs updates both thinkers together. Click to browse independently.'
                  : 'Tabs are independent: each thinker can show a different tab. Click to re-sync both sides.'
              }
            >
              {tabState.syncTabs ? (
                <Link2 className="w-3.5 h-3.5 shrink-0" style={{ color: palette.accent }} aria-hidden="true" />
              ) : (
                <Unlink2 className="w-3.5 h-3.5 shrink-0" style={{ color: palette.textMuted }} aria-hidden="true" />
              )}
              <span>
                <span className="hidden sm:inline">Sync Tabs: </span>
                <span style={{ color: tabState.syncTabs ? palette.accent : palette.textSecondary }}>
                  {tabState.syncTabs ? 'On' : 'Off'}
                </span>
              </span>
            </button>

            <button
              type="button"
              data-testid="encounter-swap-button"
              onClick={handleSwap}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: palette.surfaceElevatedBg,
                borderColor: palette.borderStrong,
                color: palette.textPrimary,
              }}
              title="Swap left and right thinkers"
            >
              <ArrowLeftRight className="w-3.5 h-3.5 shrink-0" style={{ color: palette.accent }} aria-hidden="true" />
              <span className="hidden sm:inline">Swap</span>
            </button>

            <button
              type="button"
              data-testid="encounter-close-button"
              onClick={onClose}
              aria-label="Close Philosophical Encounter"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: palette.surfaceElevatedBg,
                borderColor: palette.borderStrong,
                color: palette.textPrimary,
              }}
            >
              <X className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Close</span>
            </button>
          </div>
        </header>

        {/* Collapsible "Between Them" Synthesis Bridge Strip */}
        <section
          aria-label="Between Them: Lineage, Convergences, and Tensions"
          className="shrink-0 border-b"
          style={{
            backgroundColor: palette.surfaceElevatedBg,
            borderColor: palette.border,
          }}
        >
          <div className="flex items-center justify-between gap-3 px-3 sm:px-5 py-1.5">
            <div className="flex items-center gap-2 min-w-0 text-xs">
              <GitBranch className="w-3.5 h-3.5 shrink-0" style={{ color: palette.accent }} aria-hidden="true" />
              <span
                className="font-serif italic text-sm font-medium truncate"
                style={{ color: palette.textPrimary }}
              >
                {bridgeSummaryText}
              </span>
              <span
                className="hidden md:inline font-mono text-[10px] uppercase tracking-[0.12em] shrink-0"
                style={{ color: palette.textMuted }}
              >
                · {sharedStrandsSummary}
              </span>
            </div>

            <button
              type="button"
              data-testid="encounter-bridge-toggle"
              aria-expanded={bridgeExpanded}
              onClick={() => setBridgeExpanded((v) => !v)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono uppercase tracking-[0.1em] border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: bridgeExpanded ? palette.accent : palette.borderStrong,
                color: palette.textPrimary,
              }}
            >
              <span>{bridgeExpanded ? 'Hide Bridge' : 'Between Them'}</span>
              {bridgeExpanded ? (
                <ChevronUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
            </button>
          </div>

          {bridgeExpanded && (
            <div
              data-testid="encounter-bridge-panel"
              className="max-h-[36vh] overflow-y-auto archival-scroll px-3 sm:px-5 py-3.5 border-t space-y-3.5"
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: palette.border,
              }}
            >
              {bridge.steps.length > 0 && (
                <div data-testid="encounter-lineage-chain" className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {bridge.steps.map((step, idx) => {
                      const relColor = palette.relationColors[step.edge.relation];
                      return (
                        <div key={`${step.from.id}-${step.to.id}-${idx}`} className="contents">
                          {idx === 0 && (
                            <button
                              type="button"
                              onClick={() => onOpenMonograph(step.from.id)}
                              className="px-2.5 py-1 text-xs font-serif font-medium border cursor-pointer transition-colors"
                              style={{
                                backgroundColor: palette.surfaceElevatedBg,
                                borderColor:
                                  step.from.id === left.id
                                    ? leftColor
                                    : step.from.id === right.id
                                      ? rightColor
                                      : palette.borderStrong,
                                color: palette.textPrimary,
                              }}
                            >
                              {step.from.name}
                            </button>
                          )}
                          <div
                            className="inline-flex items-center gap-1 px-1.5 py-0.5 border"
                            style={{
                              borderColor: palette.border,
                              backgroundColor: palette.surfaceElevatedBg,
                            }}
                          >
                            <span
                              className="font-mono text-[10px] uppercase tracking-[0.1em]"
                              style={{ color: relColor }}
                            >
                              {step.edge.relation}
                            </span>
                            <ArrowRight className="w-3 h-3" style={{ color: relColor }} aria-hidden="true" />
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenMonograph(step.to.id)}
                            className="px-2.5 py-1 text-xs font-serif font-medium border cursor-pointer transition-colors"
                            style={{
                              backgroundColor: palette.surfaceElevatedBg,
                              borderColor:
                                step.to.id === left.id
                                  ? leftColor
                                  : step.to.id === right.id
                                    ? rightColor
                                    : palette.borderStrong,
                              color: palette.textPrimary,
                            }}
                          >
                            {step.to.name}
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {bridge.kind === 'direct' && bridge.steps[0] && (
                    <p
                      className="text-xs sm:text-sm leading-relaxed pl-3 border-l-2"
                      style={{
                        color: palette.textSecondary,
                        borderColor: palette.relationColors[bridge.steps[0].edge.relation],
                      }}
                    >
                      <strong style={{ color: palette.textPrimary }}>
                        {bridge.steps[0].edge.targetName} {bridge.steps[0].edge.relation}{' '}
                        {bridge.steps[0].edge.sourceName}:
                      </strong>{' '}
                      {bridge.steps[0].edge.note}
                    </p>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div
                  className="p-3 border space-y-2"
                  style={{ backgroundColor: palette.surfaceElevatedBg, borderColor: palette.border }}
                >
                  <h4
                    className="font-mono text-[10px] uppercase tracking-[0.14em] font-medium"
                    style={{ color: palette.relationColors.extends }}
                  >
                    Convergences &amp; Shared Terrain
                  </h4>
                  {encounter.sharedThreads.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {encounter.sharedThreads.map((th) => (
                        <button
                          key={th.id}
                          type="button"
                          onClick={() => onSelectThread?.(th.id)}
                          className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-mono border cursor-pointer transition-colors"
                          style={{
                            borderColor: palette.borderStrong,
                            color: palette.textPrimary,
                            backgroundColor: palette.surfaceBg,
                          }}
                        >
                          <span
                            className="w-2 h-2 shrink-0"
                            style={{ backgroundColor: palette.threadColors[th.id] }}
                            aria-hidden="true"
                          />
                          {th.name}
                        </button>
                      ))}
                    </div>
                  )}
                  <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: palette.textSecondary }}>
                    {encounter.convergences.map((point, idx) => (
                      <li key={idx} className="pl-2.5 border-l" style={{ borderColor: palette.borderStrong }}>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="p-3 border space-y-2"
                  style={{ backgroundColor: palette.surfaceElevatedBg, borderColor: palette.border }}
                >
                  <h4
                    className="font-mono text-[10px] uppercase tracking-[0.14em] font-medium"
                    style={{ color: palette.relationColors.ruptures }}
                  >
                    Tensions &amp; Epistemic Shifts
                  </h4>
                  <ul className="space-y-1.5 text-xs leading-relaxed" style={{ color: palette.textSecondary }}>
                    {encounter.tensions.map((point, idx) => (
                      <li key={idx} className="pl-2.5 border-l" style={{ borderColor: palette.borderStrong }}>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Mobile Pane Switcher (< md) so narrow viewports read each full 7-tab monograph cleanly */}
        <div
          className="flex md:hidden shrink-0 border-b"
          style={{ backgroundColor: palette.headerBg, borderColor: palette.border }}
          role="tablist"
          aria-label="Choose philosopher column"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileActiveSide === 'left'}
            data-testid="encounter-mobile-tab-left"
            onClick={() => setMobileActiveSide('left')}
            className="flex-1 min-w-0 px-3 py-2 text-xs font-serif font-medium truncate border-r transition-colors cursor-pointer"
            style={{
              borderRightColor: palette.border,
              borderBottom:
                mobileActiveSide === 'left' ? `2px solid ${leftColor}` : '2px solid transparent',
              backgroundColor:
                mobileActiveSide === 'left' ? palette.surfaceBg : 'transparent',
              color: mobileActiveSide === 'left' ? palette.textPrimary : palette.textMuted,
            }}
          >
            {left.name}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileActiveSide === 'right'}
            data-testid="encounter-mobile-tab-right"
            onClick={() => setMobileActiveSide('right')}
            className="flex-1 min-w-0 px-3 py-2 text-xs font-serif font-medium truncate transition-colors cursor-pointer"
            style={{
              borderBottom:
                mobileActiveSide === 'right' ? `2px solid ${rightColor}` : '2px solid transparent',
              backgroundColor:
                mobileActiveSide === 'right' ? palette.surfaceBg : 'transparent',
              color: mobileActiveSide === 'right' ? palette.textPrimary : palette.textMuted,
            }}
          >
            {right.name}
          </button>
        </div>

        {/* Dual Full-Monograph Split Workspace (Both Left & Right have all 7 full scholarly tabs) */}
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          {/* LEFT FULL 7-TAB MONOGRAPH COLUMN */}
          <section
            aria-label={`Left thinker monograph: ${left.name}`}
            data-testid="encounter-left-pane"
            data-theorist-id={left.id}
            data-active-tab={tabState.leftTab}
            className={`${
              mobileActiveSide === 'left' ? 'flex' : 'hidden'
            } md:flex flex-col min-h-0 min-w-0 overflow-hidden md:border-r`}
            style={{ borderColor: palette.borderStrong }}
          >
            {renderColumnSwitcher('left', left.id, right.id, leftColor, tabState.leftTab)}
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
              <TheoristDossier
                theorist={left}
                themeMode={themeMode}
                controlledTab={tabState.leftTab}
                onTabChange={(nextTab) =>
                  setTabState((prev) => resolveEncounterTabUpdate(prev, 'left', nextTab))
                }
                onSelectTheorist={(nextId) => {
                  if (nextId === right.id) {
                    handleSwap();
                  } else {
                    onChangePair(nextId, right.id);
                  }
                }}
                onSelectThread={onSelectThread}
                onOpenWorksIndex={onOpenWorksIndex}
              />
            </div>
          </section>

          {/* RIGHT FULL 7-TAB MONOGRAPH COLUMN */}
          <section
            aria-label={`Right thinker monograph: ${right.name}`}
            data-testid="encounter-right-pane"
            data-theorist-id={right.id}
            data-active-tab={tabState.rightTab}
            className={`${
              mobileActiveSide === 'right' ? 'flex' : 'hidden'
            } md:flex flex-col min-h-0 min-w-0 overflow-hidden`}
          >
            {renderColumnSwitcher('right', right.id, left.id, rightColor, tabState.rightTab)}
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
              <TheoristDossier
                theorist={right}
                themeMode={themeMode}
                controlledTab={tabState.rightTab}
                onTabChange={(nextTab) =>
                  setTabState((prev) => resolveEncounterTabUpdate(prev, 'right', nextTab))
                }
                onSelectTheorist={(nextId) => {
                  if (nextId === left.id) {
                    handleSwap();
                  } else {
                    onChangePair(left.id, nextId);
                  }
                }}
                onSelectThread={onSelectThread}
                onOpenWorksIndex={onOpenWorksIndex}
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
