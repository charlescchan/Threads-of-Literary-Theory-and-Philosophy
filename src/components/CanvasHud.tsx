import {
  ArrowLeftRight,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  EyeOff,
  Layers,
  Maximize2,
  Minimize2,
  Minus,
  PanelRightClose,
  Pause,
  Play,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ERAS, THEORISTS, THREADS } from '../data/literaryTheoryData';
import { MONOGRAPHS } from '../data/monographs';
import { NUCLEUS_DOMAINS } from '../data/strandsAndRealityData';
import type {
  DisplayMode,
  EraId,
  NucleusDomainId,
  Theorist,
  ThemeMode,
  ThreadId,
  ThreadIllumination,
} from '../types/theory';
import { getThemePalette } from '../utils/themePalette';
import { sortTheoristsChronologically } from '../utils/theoryGraph';
import { findMatchingWorksForQuery } from '../utils/theoristWorks';
import { getActiveThreadId } from '../utils/threadState';
import type { ChamberTab } from './TheoristDossier';

interface CanvasHudProps {
  displayMode: DisplayMode;
  themeMode: ThemeMode;
  selectedTheorist: Theorist;
  threadIllumination: ThreadIllumination;
  activeNucleusDomain?: NucleusDomainId | null;
  showStrandRibbons: boolean;
  canGatherStrand: boolean;
  strandGathered: boolean;
  dossierOpen: boolean;
  searchQuery: string;
  matchingTheorists: Theorist[];
  isTouring: boolean;
  overlayOpen?: boolean;
  onToggleAllThreads: () => void;
  onToggleThread: (threadId: ThreadId) => void;
  onToggleGatherStrand: () => void;
  onClearNucleusDomain?: () => void;
  onToggleStrandRibbons: () => void;
  onSearchChange: (q: string) => void;
  onJumpToTheorist: (id: string, openDossier?: boolean, initialTab?: ChamberTab) => void;
  onOpenWorksSearch?: (initialQuery?: string) => void;
  onJumpToEra: (eraId: EraId) => void;
  onStepTheorist: (delta: -1 | 1) => void;
  onToggleTour: () => void;
  onOpenDossier: (initialTab?: ChamberTab) => void;
  onOpenEncounter?: () => void;
  onCloseDossier: () => void;
  onZoom: (delta: number) => void;
  onFitAll: () => void;
}

export function CanvasHud({
  displayMode,
  themeMode,
  selectedTheorist,
  threadIllumination,
  activeNucleusDomain = null,
  showStrandRibbons,
  canGatherStrand,
  strandGathered,
  dossierOpen,
  searchQuery,
  matchingTheorists,
  isTouring,
  overlayOpen = false,
  onToggleAllThreads,
  onToggleThread,
  onToggleGatherStrand,
  onClearNucleusDomain,
  onToggleStrandRibbons,
  onSearchChange,
  onJumpToTheorist,
  onOpenWorksSearch,
  onJumpToEra,
  onStepTheorist,
  onToggleTour,
  onOpenDossier,
  onOpenEncounter,
  onCloseDossier,
  onZoom,
  onFitAll,
}: CanvasHudProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [strandsOpen, setStrandsOpen] = useState(false);
  const palette = getThemePalette(themeMode);

  useEffect(() => {
    if (overlayOpen) {
      setStrandsOpen(false);
      setSearchOpen(false);
    }
  }, [overlayOpen]);

  const activeThreadId = getActiveThreadId(threadIllumination);
  const allLit = threadIllumination.kind === 'all';
  const threadsOff = threadIllumination.kind === 'off';

  const chronological = sortTheoristsChronologically(THEORISTS);
  const selectedIndex = chronological.findIndex((t) => t.id === selectedTheorist.id) + 1;
  const primaryColor = palette.threadColors[selectedTheorist.threads[0]];
  const era = ERAS.find((e) => e.id === selectedTheorist.eraId);
  const activeThreadDef = activeThreadId ? THREADS.find((t) => t.id === activeThreadId) : null;
  const centralStrand = THREADS.find((t) => t.isCentral) ?? THREADS[0];
  const foundationalStrands = THREADS.filter((t) => t.group === 'foundational');
  const expandedStrands = THREADS.filter((t) => t.group === 'expanded');
  const realityActive = activeThreadId === 'reality-hyperreality';
  const activeDomainDef = activeNucleusDomain
    ? NUCLEUS_DOMAINS.find((d) => d.id === activeNucleusDomain) ?? null
    : null;

  const isPhone = displayMode === 'phone';
  const topBtnClass = isPhone
    ? 'inline-flex items-center gap-1 px-2 py-1 min-h-[28px] text-[11px] font-medium border transition-colors whitespace-nowrap cursor-pointer'
    : 'inline-flex items-center gap-1 sm:gap-1.5 px-2 py-1 sm:px-2.5 sm:py-1.5 min-h-[30px] sm:min-h-[36px] text-[11px] sm:text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer';
  const topIconClass = isPhone ? 'w-3 h-3 shrink-0' : 'w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0';

  return (
    <>
      {/* Top Floating Quiet Search, All-Strands Toggle, Philosophical Nucleus & 12-Strand Compass Rail */}
      <div
        className={`pointer-events-none absolute z-20 flex flex-wrap items-start justify-between ${
          isPhone ? 'top-2.5 left-2.5 right-2.5 gap-1.5' : 'top-2.5 left-2.5 right-2.5 sm:top-3.5 sm:left-3.5 sm:right-3.5 gap-1.5 sm:gap-2.5'
        }`}
      >
        {/* Left: Compact Search + All Strands Toggle + Philosophical Nucleus + 12-Strand Compass */}
        <div className="pointer-events-auto flex flex-col gap-1.5 sm:gap-2 max-w-full">
          <div className={`flex items-center flex-wrap ${isPhone ? 'gap-1' : 'gap-1 sm:gap-1.5'}`}>
            {!searchOpen ? (
              <button
                type="button"
                onClick={() => {
                  setStrandsOpen(false);
                  setSearchOpen(true);
                }}
                aria-label="Search theorists, works, or concepts"
                className={topBtnClass}
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.border,
                  color: palette.textPrimary,
                }}
              >
                <Search className={topIconClass} style={{ color: palette.textMuted }} aria-hidden="true" />
                <span>Search</span>
              </button>
            ) : (
              <div
                className="relative flex items-center border"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderStrong,
                }}
              >
                <Search
                  className="w-3.5 h-3.5 ml-2.5 shrink-0"
                  style={{ color: palette.textMuted }}
                  aria-hidden="true"
                />
                <label htmlFor="canvas-search-input" className="sr-only">
                  Search theorists, works, or concepts
                </label>
                <input
                  id="canvas-search-input"
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Thinker, book title, or concept..."
                  className={`w-40 sm:w-56 px-2 py-1 text-xs bg-transparent focus:outline-none ${
                    isPhone ? 'min-h-[28px]' : 'min-h-[30px] sm:min-h-[36px]'
                  }`}
                  style={{ color: palette.textPrimary }}
                />
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    setSearchOpen(false);
                  }}
                  aria-label="Close search"
                  className="p-1.5 sm:p-2 cursor-pointer"
                  style={{ color: palette.textMuted }}
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            {/* Explicit All Strands Toggle: lights Nucleus + all 12 strands ON; clicking again turns all OFF */}
            <button
              type="button"
              onClick={() => {
                setStrandsOpen(false);
                onToggleAllThreads();
              }}
              data-testid="all-threads-toggle"
              aria-pressed={allLit}
              title={
                allLit
                  ? 'Philosophical Nucleus and all 12 strands illuminated — click again to turn all off'
                  : 'Illuminate the Philosophical Nucleus and all 12 conceptual strands simultaneously'
              }
              className={topBtnClass}
              style={{
                backgroundColor: allLit ? palette.surfaceElevatedBg : palette.surfaceBg,
                borderColor: allLit ? palette.accent : palette.border,
                color: allLit
                  ? palette.textPrimary
                  : threadsOff
                  ? palette.textMuted
                  : palette.textPrimary,
              }}
            >
              <Layers
                className={topIconClass}
                style={{ color: allLit ? palette.accent : palette.textMuted }}
                aria-hidden="true"
              />
              <span>
                {allLit ? 'All Strands · On' : threadsOff ? 'Strands · Off' : 'All Strands'}
              </span>
            </button>

            {/* Central Core Quick-Pin: The Philosophical Nucleus (click once for ON, click again for OFF) */}
            <button
              type="button"
              onClick={() => {
                setStrandsOpen(false);
                if (activeDomainDef && onClearNucleusDomain) {
                  onClearNucleusDomain();
                  return;
                }
                onToggleThread('reality-hyperreality');
              }}
              data-testid="reality-axis-toggle"
              aria-pressed={realityActive || Boolean(activeDomainDef)}
              title={
                activeDomainDef
                  ? `Showing Nucleus dimension: ${activeDomainDef.name} — click to clear`
                  : realityActive
                    ? 'The Philosophical Nucleus illuminated — click again to turn off'
                    : 'Illuminate The Philosophical Nucleus: Reality, Truth & Existence'
              }
              className={topBtnClass}
              style={{
                backgroundColor:
                  realityActive || activeDomainDef ? palette.surfaceElevatedBg : palette.surfaceBg,
                borderColor:
                  realityActive || activeDomainDef
                    ? palette.threadColors['reality-hyperreality']
                    : palette.border,
                color: palette.textPrimary,
              }}
            >
              <span
                aria-hidden="true"
                className="w-2 sm:w-2.5 h-[2px] shrink-0"
                style={{ backgroundColor: palette.threadColors['reality-hyperreality'] }}
              />
              <span>{activeDomainDef ? `Nucleus · ${activeDomainDef.name}` : 'Nucleus'}</span>
            </button>

            {/* Compact 12-Strand Compass Selector */}
            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setStrandsOpen((o) => !o);
              }}
              data-testid="strand-picker-toggle"
              aria-expanded={strandsOpen}
              className={topBtnClass}
              style={{
                backgroundColor:
                  activeThreadDef && !realityActive
                    ? palette.surfaceElevatedBg
                    : palette.surfaceBg,
                borderColor: activeThreadDef
                  ? palette.threadColors[activeThreadDef.id]
                  : palette.border,
                color: palette.textPrimary,
              }}
            >
              {activeThreadDef ? (
                <span
                  aria-hidden="true"
                  className="w-2 sm:w-2.5 h-[2px] shrink-0"
                  style={{ backgroundColor: palette.threadColors[activeThreadDef.id] }}
                />
              ) : (
                <Compass className={topIconClass} style={{ color: palette.textMuted }} aria-hidden="true" />
              )}
              <span>{activeThreadDef ? activeThreadDef.shortName : '12 Strands'}</span>
              <ChevronDown
                className={`${topIconClass} transition-transform ${strandsOpen ? 'rotate-180' : ''}`}
                style={{ color: palette.textMuted }}
                aria-hidden="true"
              />
            </button>

            {/* Contextual Gather Strand control: pulls chosen strand philosophers closer to fit the screen */}
            {canGatherStrand && (
              <button
                type="button"
                onClick={() => {
                  setStrandsOpen(false);
                  onToggleGatherStrand();
                }}
                data-testid="gather-strand-button"
                aria-pressed={strandGathered}
                title={
                  strandGathered
                    ? 'Unfold philosophers back to their chronological positions'
                    : 'Automatically gather philosophers in this strand closer together to fit the screen'
                }
                className={topBtnClass}
                style={{
                  backgroundColor: strandGathered
                    ? activeDomainDef
                      ? palette.threadColors['reality-hyperreality']
                      : activeThreadDef
                        ? palette.threadColors[activeThreadDef.id]
                        : palette.accent
                    : palette.surfaceElevatedBg,
                  borderColor: activeDomainDef
                    ? palette.threadColors['reality-hyperreality']
                    : activeThreadDef
                      ? palette.threadColors[activeThreadDef.id]
                      : palette.accent,
                  color: strandGathered
                    ? themeMode === 'light'
                      ? '#FFFFFF'
                      : '#0D0E11'
                    : palette.textPrimary,
                }}
              >
                {strandGathered ? (
                  <Maximize2 className={topIconClass} aria-hidden="true" />
                ) : (
                  <Minimize2
                    className={topIconClass}
                    style={{
                      color: activeDomainDef
                        ? palette.threadColors['reality-hyperreality']
                        : activeThreadDef
                          ? palette.threadColors[activeThreadDef.id]
                          : palette.accent,
                    }}
                    aria-hidden="true"
                  />
                )}
                <span>
                  {strandGathered
                    ? isPhone
                      ? 'Unfold'
                      : 'Unfold Strand'
                    : isPhone
                      ? 'Gather'
                      : 'Gather Strand'}
                </span>
              </button>
            )}

            {/* Toggle thicker philosopher-threaded strand ribbons independently of fine animated lineage lines */}
            <button
              type="button"
              onClick={onToggleStrandRibbons}
              data-testid="strand-ribbons-toggle"
              aria-pressed={showStrandRibbons}
              title={
                showStrandRibbons
                  ? 'Hide thicker colored strand ribbons and show only fine animated influence lines'
                  : 'Show colored strand ribbons threading through philosophers'
              }
              className={topBtnClass}
              style={{
                backgroundColor: showStrandRibbons ? palette.surfaceBg : palette.surfaceElevatedBg,
                borderColor: showStrandRibbons ? palette.border : palette.accent,
                color: showStrandRibbons ? palette.textSecondary : palette.textPrimary,
              }}
            >
              {showStrandRibbons ? (
                <Eye className={topIconClass} style={{ color: palette.textMuted }} aria-hidden="true" />
              ) : (
                <EyeOff className={topIconClass} style={{ color: palette.accent }} aria-hidden="true" />
              )}
              <span className={isPhone ? 'inline' : 'hidden sm:inline'}>
                {showStrandRibbons ? (isPhone ? 'Lines' : 'Strand Lines') : isPhone ? 'Fine' : 'Fine Lines Only'}
              </span>
              {!isPhone && (
                <span className="sm:hidden">
                  {showStrandRibbons ? 'Lines' : 'Fine'}
                </span>
              )}
            </button>
          </div>

          {/* Philosophical Nucleus & 12-Strand Compass Popover */}
          {strandsOpen && (
            <div
              data-testid="strand-picker-popover"
              className="w-[min(92vw,580px)] max-h-[62vh] overflow-y-auto archival-scroll border p-3.5 sm:p-4 shadow-2xl space-y-3"
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: palette.borderStrong,
              }}
            >
              <div
                className="flex items-center justify-between gap-2 pb-2 border-b"
                style={{ borderColor: palette.border }}
              >
                <span
                  className="font-mono text-[10px] uppercase tracking-widest"
                  style={{ color: palette.textMuted }}
                >
                  Philosophical Nucleus &amp; 12 Strands · Click Active to Turn Off
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onToggleAllThreads();
                    setStrandsOpen(false);
                  }}
                  className="text-xs font-medium hover:underline cursor-pointer whitespace-nowrap"
                  style={{ color: palette.accent }}
                >
                  {allLit ? 'Turn All Strands Off' : 'Light Nucleus & 12 Strands'}
                </button>
              </div>

              {/* Central Philosophical Nucleus Spotlight */}
              <button
                type="button"
                onClick={() => {
                  onToggleThread(centralStrand.id);
                  setStrandsOpen(false);
                }}
                className="w-full text-left px-3 py-2.5 border transition-colors cursor-pointer"
                style={{
                  backgroundColor:
                    activeThreadId === centralStrand.id
                      ? palette.surfaceElevatedBg
                      : 'transparent',
                  borderColor: palette.threadColors[centralStrand.id],
                }}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="w-4 h-[2px] shrink-0"
                      style={{ backgroundColor: palette.threadColors[centralStrand.id] }}
                    />
                    <span className="font-serif text-lg font-medium" style={{ color: palette.textPrimary }}>
                      {centralStrand.name}
                    </span>
                  </span>
                  <span
                    className="font-mono text-[10px] uppercase tracking-wider shrink-0"
                    style={{ color: palette.threadColors[centralStrand.id] }}
                  >
                    {activeThreadId === centralStrand.id
                      ? 'On · Click to turn off'
                      : `Central Core · ${THEORISTS.filter((t) => t.threads.includes(centralStrand.id)).length}`}
                  </span>
                </div>
                <p
                  className="mt-1 font-mono text-[10px] uppercase tracking-wider"
                  style={{ color: palette.textMuted }}
                >
                  Ontology · Epistemology · Metaphysics · Phenomenology · Axiology · Hyperreality
                </p>
                <p className="mt-1 font-serif italic text-xs" style={{ color: palette.textSecondary }}>
                  {centralStrand.guidingQuestion}
                </p>
              </button>

              {/* Two Flanking Columns: Strands 1-6 & Strands 7-12 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <p
                    className="font-mono text-[10px] uppercase tracking-widest mb-1.5"
                    style={{ color: palette.textMuted }}
                  >
                    Foundational (1–6)
                  </p>
                  {foundationalStrands.map((th) => {
                    const active = activeThreadId === th.id;
                    const color = palette.threadColors[th.id];
                    const count = THEORISTS.filter((t) => t.threads.includes(th.id)).length;
                    return (
                      <button
                        key={th.id}
                        type="button"
                        data-testid={`popover-strand-${th.id}`}
                        onClick={() => {
                          onToggleThread(th.id);
                          setStrandsOpen(false);
                        }}
                        className="w-full text-left px-2.5 py-1.5 flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer"
                        style={{
                          backgroundColor: active ? palette.surfaceElevatedBg : 'transparent',
                          color: active ? palette.textPrimary : palette.textSecondary,
                        }}
                      >
                        <span className="inline-flex items-center gap-2 min-w-0">
                          <span aria-hidden="true" className="w-2.5 h-[2px] shrink-0" style={{ backgroundColor: color }} />
                          <span className="truncate">
                            {th.number}. {th.name}
                          </span>
                        </span>
                        <span
                          className="font-mono text-[10px] tabular-nums shrink-0"
                          style={{ color: active ? color : palette.textMuted }}
                        >
                          {active ? 'On' : count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-1">
                  <p
                    className="font-mono text-[10px] uppercase tracking-widest mb-1.5"
                    style={{ color: palette.textMuted }}
                  >
                    Expanded Traditions (7–12)
                  </p>
                  {expandedStrands.map((th) => {
                    const active = activeThreadId === th.id;
                    const color = palette.threadColors[th.id];
                    const count = THEORISTS.filter((t) => t.threads.includes(th.id)).length;
                    return (
                      <button
                        key={th.id}
                        type="button"
                        data-testid={`popover-strand-${th.id}`}
                        onClick={() => {
                          onToggleThread(th.id);
                          setStrandsOpen(false);
                        }}
                        className="w-full text-left px-2.5 py-1.5 flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer"
                        style={{
                          backgroundColor: active ? palette.surfaceElevatedBg : 'transparent',
                          color: active ? palette.textPrimary : palette.textSecondary,
                        }}
                      >
                        <span className="inline-flex items-center gap-2 min-w-0">
                          <span aria-hidden="true" className="w-2.5 h-[2px] shrink-0" style={{ backgroundColor: color }} />
                          <span className="truncate">
                            {th.number}. {th.name}
                          </span>
                        </span>
                        <span
                          className="font-mono text-[10px] tabular-nums shrink-0"
                          style={{ color: active ? color : palette.textMuted }}
                        >
                          {active ? 'On' : count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Live Search Jump Results Dropdown */}
          {searchOpen && searchQuery.trim().length > 0 && (
            <div
              className="w-72 sm:w-96 max-h-72 overflow-y-auto archival-scroll border divide-y shadow-xl"
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: palette.borderStrong,
              }}
            >
              {matchingTheorists.length === 0 ? (
                <p className="px-3.5 py-3 text-xs" style={{ color: palette.textMuted }}>
                  No matching theorists, books, or concepts.
                </p>
              ) : (
                matchingTheorists.map((t) => {
                  const matchedWorks = findMatchingWorksForQuery(
                    t,
                    MONOGRAPHS[t.id],
                    searchQuery
                  );
                  const previewWork = matchedWorks[0] ?? t.majorWorks[0];
                  const openTargetTab: ChamberTab =
                    matchedWorks.length > 0 ? 'biography' : 'overview';
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        onJumpToTheorist(t.id, true, openTargetTab);
                        setSearchOpen(false);
                      }}
                      className="w-full text-left px-3.5 py-2.5 transition-colors cursor-pointer space-y-0.5"
                      style={{
                        borderColor: palette.border,
                        color: palette.textPrimary,
                      }}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-serif text-base font-medium">{t.name}</span>
                        <span
                          className="font-mono text-[10px] tabular-nums whitespace-nowrap"
                          style={{ color: palette.textMuted }}
                        >
                          {t.lifespan}
                        </span>
                      </div>
                      {previewWork && (
                        <p
                          className="text-[11px] truncate"
                          style={{
                            color:
                              matchedWorks.length > 0
                                ? palette.threadColors[t.threads[0]]
                                : palette.textMuted,
                          }}
                        >
                          <span>
                            {matchedWorks.length > 0 ? 'Book / writing: ' : 'Start with: '}
                          </span>
                          <em className="font-serif">{previewWork.title}</em>
                          <span> ({previewWork.year})</span>
                        </p>
                      )}
                    </button>
                  );
                })
              )}

              {onOpenWorksSearch && (
                <button
                  type="button"
                  onClick={() => {
                    const q = searchQuery.trim();
                    setSearchOpen(false);
                    onOpenWorksSearch(q);
                  }}
                  className="w-full text-left px-3.5 py-2 text-[11px] font-mono uppercase tracking-wider cursor-pointer"
                  style={{
                    borderColor: palette.border,
                    backgroundColor: palette.surfaceElevatedBg,
                    color: palette.accent,
                  }}
                >
                  Search all books &amp; writings →
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right: Quiet Epoch Jump & Zoom Controls */}
        <div className="pointer-events-auto flex items-center gap-1.5">
          {!dossierOpen && (
            <div
              className="hidden xl:flex items-center gap-1 border px-2 py-1"
              style={{
                backgroundColor: palette.surfaceBg,
                borderColor: palette.border,
              }}
            >
              {ERAS.map((e) => {
                const active = selectedTheorist.eraId === e.id;
                const eraDot = palette.eraAuras[e.id];
                return (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => onJumpToEra(e.id)}
                    title={`${e.name} (${e.span})`}
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-mono transition-colors cursor-pointer whitespace-nowrap"
                    style={{
                      color: active ? palette.textPrimary : palette.textMuted,
                      textDecoration: active ? 'underline' : 'none',
                      textUnderlineOffset: '4px',
                    }}
                  >
                    {themeMode === 'colourful' && eraDot !== 'transparent' && (
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: eraDot }}
                      />
                    )}
                    <span>{e.index}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div
            className="flex items-center border"
            style={{
              backgroundColor: palette.surfaceBg,
              borderColor: palette.border,
            }}
          >
            <button
              type="button"
              onClick={() => onZoom(-0.22)}
              aria-label="Zoom out canvas"
              title="Zoom out smoothly (or pinch / Ctrl+Scroll)"
              className={
                isPhone
                  ? 'p-1.5 min-w-[28px] min-h-[28px] flex items-center justify-center cursor-pointer'
                  : 'p-1.5 sm:p-2 min-w-[30px] min-h-[30px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center cursor-pointer'
              }
              style={{ color: palette.textSecondary }}
            >
              <Minus className={topIconClass} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onFitAll}
              aria-label="Fit entire timeline"
              title="Fit entire observatory"
              className={
                isPhone
                  ? 'p-1.5 min-w-[28px] min-h-[28px] flex items-center justify-center border-x cursor-pointer'
                  : 'p-1.5 sm:p-2 min-w-[30px] min-h-[30px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center border-x cursor-pointer'
              }
              style={{ color: palette.textSecondary, borderColor: palette.border }}
            >
              <Maximize2 className={topIconClass} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onZoom(0.22)}
              aria-label="Zoom in canvas"
              title="Zoom in smoothly (or pinch / Ctrl+Scroll)"
              className={
                isPhone
                  ? 'p-1.5 min-w-[28px] min-h-[28px] flex items-center justify-center cursor-pointer'
                  : 'p-1.5 sm:p-2 min-w-[30px] min-h-[30px] sm:min-w-[34px] sm:min-h-[34px] flex items-center justify-center cursor-pointer'
              }
              style={{ color: palette.textSecondary }}
            >
              <Plus className={topIconClass} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Sleek Floating Museum Focus Dock (strictly contained in canvas pane) */}
      <div
        className={`pointer-events-none absolute z-20 flex flex-col items-center gap-2 ${
          isPhone ? 'bottom-2.5 left-2.5 right-2.5' : 'bottom-2.5 left-2.5 right-2.5 sm:bottom-3.5 sm:left-3.5 sm:right-3.5'
        } ${dossierOpen ? 'hidden md:flex' : 'flex'}`}
      >
        {/* Purposeful Chromatic Key shown only in Colourful mode when full canvas is open */}
        {themeMode === 'colourful' && !dossierOpen && (
          <div
            data-testid="chromatic-legend"
            className="pointer-events-auto hidden md:flex items-center gap-4 px-3.5 py-1.5 border text-[11px] font-mono"
            style={{
              backgroundColor: palette.surfaceBg,
              borderColor: palette.border,
              color: palette.textSecondary,
            }}
          >
            <span style={{ color: palette.textMuted }}>CHROMATIC KEY:</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-[2px]" style={{ backgroundColor: palette.relationColors.extends }} />
              <span>Extends</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="w-3 h-[2px]"
                style={{
                  borderTop: `2px dashed ${palette.relationColors.ruptures}`,
                }}
              />
              <span>Ruptures</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="w-3 h-[2px]"
                style={{
                  borderTop: `2px dotted ${palette.relationColors.reframes}`,
                }}
              />
              <span>Reframes</span>
            </span>
            <span style={{ color: palette.textMuted }}>· Epoch Wash = Historical Climate</span>
          </div>
        )}

        <div
          data-testid="canvas-focus-dock"
          className={`pointer-events-auto w-full border flex flex-col sm:flex-row sm:items-center justify-between ${
            isPhone
              ? 'px-3 py-2 gap-1.5'
              : 'px-3 py-2 sm:px-4 sm:py-2.5 gap-2 sm:gap-2.5'
          } ${
            dossierOpen
              ? 'max-w-full'
              : displayMode === 'sero'
              ? 'max-w-[960px]'
              : displayMode === 'phone'
              ? 'max-w-[780px]'
              : 'max-w-[1120px]'
          }`}
          style={{
            backgroundColor: palette.surfaceBg,
            borderColor: palette.borderStrong,
          }}
        >
          {/* Active Thinker Identity & Signature Works */}
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-x-2 min-w-0">
              <span
                aria-hidden="true"
                className="inline-block w-3 h-[2px] self-center shrink-0"
                style={{ backgroundColor: primaryColor }}
              />
              <h1
                className={`font-serif font-semibold leading-none truncate ${
                  isPhone ? 'text-base sm:text-lg' : 'text-base sm:text-xl'
                }`}
                style={{ color: palette.textPrimary }}
              >
                {selectedTheorist.name}
              </h1>
              <span
                className="font-mono text-[11px] tabular-nums whitespace-nowrap shrink-0"
                style={{ color: palette.textMuted }}
              >
                {selectedTheorist.lifespan}
              </span>
              {!dossierOpen && (
                <span
                  className="text-xs hidden md:inline truncate"
                  style={{ color: palette.textMuted }}
                >
                  · {selectedTheorist.movement} ({era?.shortName})
                </span>
              )}
            </div>

            {!dossierOpen && (
              <p className="mt-1 text-xs truncate" style={{ color: palette.textSecondary }}>
                <em className="font-serif text-[13px] sm:text-[14px]" style={{ color: palette.textPrimary }}>
                  {selectedTheorist.majorWorks.map((w) => w.title).join(' · ')}
                </em>
                <span aria-hidden="true" className="hidden lg:inline mx-2 opacity-40">
                  —
                </span>
                <span className="hidden lg:inline" style={{ color: palette.textMuted }}>
                  {selectedTheorist.coreQuestion}
                </span>
              </p>
            )}
          </div>

          {/* Compact Action Controls */}
          <div className="flex items-center justify-between sm:justify-end gap-1.5 shrink-0">
            {!dossierOpen ? (
              <>
                <button
                  type="button"
                  onClick={() => onOpenDossier('overview')}
                  data-testid="open-dossier-button"
                  className={`inline-flex items-center gap-1.5 font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 ${
                    isPhone
                      ? 'px-2.5 py-1 min-h-[30px] text-[11px]'
                      : 'px-2.5 py-1 sm:px-3 sm:py-1.5 min-h-[30px] sm:min-h-[36px] text-[11px] sm:text-xs'
                  }`}
                  style={{
                    backgroundColor: palette.primaryButtonBg,
                    color: palette.primaryButtonText,
                  }}
                >
                  <BookOpen className={topIconClass} aria-hidden="true" />
                  <span>Read Monograph</span>
                </button>

                <button
                  type="button"
                  onClick={() => (onOpenEncounter ? onOpenEncounter() : onOpenDossier('lineage'))}
                  data-testid="open-compare-button"
                  title="Compare this philosopher side-by-side with any thinker"
                  className={`inline-flex items-center gap-1 font-medium border transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 ${
                    isPhone
                      ? 'px-2 py-1 min-h-[30px] text-[11px]'
                      : 'px-2 py-1 sm:px-2.5 sm:py-1.5 min-h-[30px] sm:min-h-[36px] text-[11px] sm:text-xs'
                  }`}
                  style={{
                    borderColor: palette.borderStrong,
                    color: palette.textPrimary,
                    backgroundColor: palette.surfaceElevatedBg,
                  }}
                >
                  <ArrowLeftRight className={topIconClass} aria-hidden="true" />
                  <span className="hidden sm:inline">Compare</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onCloseDossier}
                data-testid="hide-reader-button"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[34px] text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer"
                style={{
                  borderColor: palette.borderStrong,
                  color: palette.textPrimary,
                  backgroundColor: palette.surfaceElevatedBg,
                }}
              >
                <PanelRightClose className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Hide Reader</span>
              </button>
            )}

            {!dossierOpen && (
              <button
                type="button"
                onClick={onToggleTour}
                aria-pressed={isTouring}
                aria-label={isTouring ? 'Pause living tour' : 'Start living tour'}
                className={`inline-flex items-center gap-1 font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                  isPhone
                    ? 'px-2 py-1 min-h-[30px] text-[11px]'
                    : 'px-2 py-1 sm:px-2.5 sm:py-1.5 min-h-[30px] sm:min-h-[36px] text-[11px] sm:text-xs'
                }`}
                style={{
                  borderColor: isTouring ? primaryColor : palette.borderStrong,
                  backgroundColor: isTouring ? `${primaryColor}22` : 'transparent',
                  color: palette.textPrimary,
                }}
              >
                {isTouring ? (
                  <>
                    <Pause className={topIconClass} aria-hidden="true" />
                    <span className="hidden md:inline">Pause</span>
                  </>
                ) : (
                  <>
                    <Play className={topIconClass} aria-hidden="true" />
                    <span className="hidden md:inline">Tour</span>
                  </>
                )}
              </button>
            )}

            <div className="flex items-center border" style={{ borderColor: palette.borderStrong }}>
              <button
                type="button"
                onClick={() => onStepTheorist(-1)}
                aria-label="Previous theorist"
                className={
                  isPhone
                    ? 'p-1 min-w-[28px] min-h-[28px] flex items-center justify-center cursor-pointer'
                    : 'p-1 sm:p-1.5 min-w-[28px] sm:min-w-[32px] min-h-[28px] sm:min-h-[34px] flex items-center justify-center cursor-pointer'
                }
                style={{ color: palette.textPrimary }}
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span
                className="px-1.5 font-mono text-[10.5px] sm:text-[11px] tabular-nums"
                style={{ color: palette.textMuted }}
              >
                {selectedIndex}/{THEORISTS.length}
              </span>
              <button
                type="button"
                onClick={() => onStepTheorist(1)}
                aria-label="Next theorist"
                className={
                  isPhone
                    ? 'p-1 min-w-[28px] min-h-[28px] flex items-center justify-center cursor-pointer'
                    : 'p-1 sm:p-1.5 min-w-[28px] sm:min-w-[32px] min-h-[28px] sm:min-h-[34px] flex items-center justify-center cursor-pointer'
                }
                style={{ color: palette.textPrimary }}
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
