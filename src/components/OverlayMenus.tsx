import { ArrowUpRight, BookMarked, BookOpen, Compass, Layers, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ERAS, THEORISTS, THREADS } from '../data/literaryTheoryData';
import { getScholarlyMonograph } from '../data/monographs';
import {
  EMBEDDED_TRADITIONS,
  MIMESIS_VS_REALITY,
  NUCLEUS_DOMAINS,
  REALITY_INQUIRY_MODES,
  REALITY_STAGES,
} from '../data/strandsAndRealityData';
import type {
  EraId,
  NucleusDomainId,
  Theorist,
  ThemeMode,
  ThreadId,
  ThreadIllumination,
} from '../types/theory';
import { getThemePalette } from '../utils/themePalette';
import { getTheoristAtlasContext } from '../utils/theoristContext';
import { extractCanonicalWorks, sortTheoristsChronologically } from '../utils/theoryGraph';
import { getActiveThreadId } from '../utils/threadState';
import type { ChamberTab } from './TheoristDossier';
import type { GuideTab, MenuPanel } from './TopBar';

type WorksFilterMode =
  | 'all'
  | 'starter'
  | 'Book'
  | 'Essay / Lecture'
  | 'Treatise / Dialogue'
  | 'Collection';

interface OverlayMenusProps {
  activeMenu: MenuPanel;
  selectedTheorist: Theorist;
  themeMode: ThemeMode;
  threadIllumination: ThreadIllumination;
  activeNucleusDomain?: NucleusDomainId | null;
  initialWorksQuery?: string;
  onSelectGuideTab: (tab: GuideTab) => void;
  onFocusTheorist?: (id: string) => void;
  onClose: () => void;
  onToggleAllThreads: () => void;
  onToggleThread: (threadId: ThreadId) => void;
  onJumpToEra: (eraId: EraId) => void;
  onJumpToTheorist: (id: string, openDossier?: boolean, initialTab?: ChamberTab) => void;
}

const GUIDE_TABS: Array<{ id: GuideTab; label: string }> = [
  { id: 'reality', label: 'Nucleus' },
  { id: 'threads', label: 'Strands' },
  { id: 'schools', label: 'Schools' },
  { id: 'works', label: 'Works' },
];

export function OverlayMenus({
  activeMenu,
  selectedTheorist,
  themeMode,
  threadIllumination,
  activeNucleusDomain = null,
  initialWorksQuery = '',
  onSelectGuideTab,
  onFocusTheorist,
  onClose,
  onToggleAllThreads,
  onToggleThread,
  onJumpToEra,
  onJumpToTheorist,
}: OverlayMenusProps) {
  const [worksQuery, setWorksQuery] = useState(initialWorksQuery);
  const [worksFormat, setWorksFormat] = useState<WorksFilterMode>('all');
  const [onlySelectedWorks, setOnlySelectedWorks] = useState<boolean>(false);
  const [schoolsTab, setSchoolsTab] = useState<'traditions' | 'epochs'>('traditions');
  const [expandedDomain, setExpandedDomain] = useState<string>('ontology');
  const [expandedStage, setExpandedStage] = useState<number>(1);
  const palette = getThemePalette(themeMode);

  const selectedMonograph = useMemo(
    () => getScholarlyMonograph(selectedTheorist.id),
    [selectedTheorist.id]
  );

  const atlasContext = useMemo(
    () =>
      getTheoristAtlasContext(
        selectedTheorist,
        selectedMonograph,
        THEORISTS,
        ERAS,
        THREADS,
        NUCLEUS_DOMAINS,
        REALITY_STAGES,
        EMBEDDED_TRADITIONS
      ),
    [selectedTheorist, selectedMonograph]
  );

  useEffect(() => {
    if (activeMenu === 'works' && initialWorksQuery) {
      setWorksQuery(initialWorksQuery);
      setOnlySelectedWorks(false);
    }
  }, [activeMenu, initialWorksQuery]);

  // Dynamically align open Nucleus domain & stage with the currently chosen dimension or theorist
  useEffect(() => {
    if (activeNucleusDomain) {
      setExpandedDomain(activeNucleusDomain);
    } else if (atlasContext.matchingDomains[0]) {
      setExpandedDomain(atlasContext.matchingDomains[0].id);
    }
    if (atlasContext.matchingStages[0]) {
      setExpandedStage(atlasContext.matchingStages[0].step);
    }
  }, [activeNucleusDomain, atlasContext.theorist.id, atlasContext.matchingDomains, atlasContext.matchingStages]);

  if (activeMenu === 'none') return null;

  const activeThreadId = getActiveThreadId(threadIllumination);
  const allLit = threadIllumination.kind === 'all';
  const theoristPrimaryColor = palette.threadColors[selectedTheorist.threads[0]];

  const allWorks = extractCanonicalWorks(THEORISTS, ERAS);
  const rawWorks = extractCanonicalWorks(THEORISTS, ERAS, {
    threadId: activeThreadId,
    query: worksQuery,
    format: worksFormat,
  });
  const works = onlySelectedWorks
    ? rawWorks.filter((w) => w.theoristId === selectedTheorist.id)
    : rawWorks;

  const sortedTheorists = sortTheoristsChronologically(THEORISTS);
  const theoristById = new Map(THEORISTS.map((t) => [t.id, t]));
  const threadById = new Map(THREADS.map((t) => [t.id, t]));

  const centralStrand = THREADS.find((t) => t.isCentral) ?? THREADS[0];
  const foundationalStrands = THREADS.filter((t) => t.group === 'foundational');
  const expandedStrands = THREADS.filter((t) => t.group === 'expanded');
  const realityColor = palette.threadColors['reality-hyperreality'];
  const realityActive = activeThreadId === 'reality-hyperreality';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Atlas & Guide — ${activeMenu}`}
      data-testid={`menu-overlay-${activeMenu}`}
      className="absolute inset-0 z-30 flex justify-end"
      style={{ backgroundColor: palette.backdropScrim }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-3xl h-full overflow-y-auto archival-scroll border-l p-5 sm:p-8"
        style={{
          backgroundColor: palette.surfaceBg,
          borderColor: palette.border,
          color: palette.textPrimary,
        }}
      >
        {/* Unified Guide Header + 4-Lens Tab Bar + Dynamic Thinker Switcher */}
        <div className="space-y-4 pb-5 border-b" style={{ borderColor: palette.border }}>
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p
                className="font-mono text-[10.5px] uppercase tracking-widest truncate"
                style={{ color: theoristPrimaryColor }}
              >
                Observatory Atlas &amp; Guide · Connected to {selectedTheorist.name}
              </p>
              <h2
                className="mt-1 font-serif text-2xl sm:text-3xl font-semibold leading-tight"
                style={{ color: palette.textPrimary }}
              >
                {activeMenu === 'reality' && 'The Philosophical Nucleus'}
                {activeMenu === 'threads' && 'Conceptual Strands & Connections'}
                {activeMenu === 'schools' && 'Schools, Traditions & Epochs'}
                {activeMenu === 'works' && 'Books & Major Works Chronology'}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close guide overlay"
              className="p-2 min-w-[38px] min-h-[38px] flex items-center justify-center border transition-colors cursor-pointer shrink-0"
              style={{
                color: palette.textSecondary,
                borderColor: palette.borderStrong,
                backgroundColor: palette.surfaceElevatedBg,
              }}
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* 4-Lens Switcher inside the single Atlas & Guide button */}
          <div
            role="tablist"
            aria-label="Atlas and Guide sections"
            className="grid grid-cols-4 border"
            style={{ borderColor: palette.borderStrong, backgroundColor: palette.surfaceElevatedBg }}
          >
            {GUIDE_TABS.map((tab, idx) => {
              const active = activeMenu === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-testid={`guide-tab-${tab.id}`}
                  onClick={() => onSelectGuideTab(tab.id)}
                  className={`py-2 px-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    idx > 0 ? 'border-l' : ''
                  }`}
                  style={{
                    borderColor: palette.border,
                    backgroundColor: active ? palette.primaryButtonBg : 'transparent',
                    color: active ? palette.primaryButtonText : palette.textSecondary,
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Dynamic Thinker Focus Bar */}
          <div
            data-testid="guide-thinker-focus-bar"
            className="p-3 border flex flex-wrap items-center justify-between gap-2.5"
            style={{
              borderColor: palette.border,
              backgroundColor: palette.surfaceElevatedBg,
            }}
          >
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <span
                className="font-mono text-[10px] uppercase tracking-wider shrink-0"
                style={{ color: palette.textMuted }}
              >
                Thinker in Focus:
              </span>
              {onFocusTheorist ? (
                <>
                  <label htmlFor="guide-thinker-select" className="sr-only">
                    Choose which thinker the guide relates to
                  </label>
                  <select
                    id="guide-thinker-select"
                    data-testid="guide-thinker-select"
                    value={selectedTheorist.id}
                    onChange={(e) => onFocusTheorist(e.target.value)}
                    className="min-w-0 max-w-xs flex-1 px-2.5 py-1.5 text-xs border focus:outline-none cursor-pointer"
                    style={{
                      backgroundColor: palette.surfaceBg,
                      borderColor: theoristPrimaryColor,
                      color: palette.textPrimary,
                    }}
                  >
                    {sortedTheorists.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} ({t.lifespan})
                      </option>
                    ))}
                  </select>
                </>
              ) : (
                <span className="font-serif font-semibold text-sm">{selectedTheorist.name}</span>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onJumpToTheorist(selectedTheorist.id, true, 'overview');
                  onClose();
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium border cursor-pointer whitespace-nowrap"
                style={{
                  borderColor: palette.borderStrong,
                  backgroundColor: palette.surfaceBg,
                  color: palette.textPrimary,
                }}
              >
                <BookOpen className="w-3 h-3 shrink-0" style={{ color: theoristPrimaryColor }} aria-hidden="true" />
                <span>Monograph</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onJumpToTheorist(selectedTheorist.id, true, 'biography');
                  onClose();
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium border cursor-pointer whitespace-nowrap"
                style={{
                  borderColor: palette.borderStrong,
                  backgroundColor: palette.surfaceBg,
                  color: palette.textPrimary,
                }}
              >
                <BookMarked className="w-3 h-3 shrink-0" style={{ color: theoristPrimaryColor }} aria-hidden="true" />
                <span>Books ({atlasContext.readingGuide.length})</span>
              </button>
            </div>
          </div>
        </div>

        {/* THE PHILOSOPHICAL NUCLEUS OVERLAY */}
        {activeMenu === 'reality' && (
          <div className="mt-6 space-y-8" data-testid="reality-atlas-content">
            {/* Dynamic Spotlight: Selected Thinker & The Philosophical Nucleus */}
            <section
              aria-labelledby="guide-theorist-nucleus-heading"
              data-testid="guide-theorist-nucleus"
              className="border p-5 space-y-3.5"
              style={{
                borderColor: theoristPrimaryColor,
                backgroundColor: palette.surfaceElevatedBg,
              }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p
                  className="font-mono text-[10px] uppercase tracking-widest"
                  style={{ color: theoristPrimaryColor }}
                >
                  How {selectedTheorist.name} Enters the Philosophical Nucleus
                </p>
                <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                  {selectedTheorist.movement}
                </span>
              </div>

              <h3
                id="guide-theorist-nucleus-heading"
                className="font-serif italic text-xl leading-snug"
                style={{ color: palette.textPrimary }}
              >
                “{selectedTheorist.coreQuestion}”
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3 border" style={{ borderColor: palette.border, backgroundColor: palette.surfaceBg }}>
                  <p className="font-mono text-[10px] uppercase tracking-wider mb-1" style={{ color: realityColor }}>
                    Ontology &amp; Reality
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: palette.textSecondary }}>
                    {atlasContext.ontologyStance}
                  </p>
                </div>
                <div className="p-3 border" style={{ borderColor: palette.border, backgroundColor: palette.surfaceBg }}>
                  <p className="font-mono text-[10px] uppercase tracking-wider mb-1" style={{ color: theoristPrimaryColor }}>
                    Epistemology &amp; Truth
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: palette.textSecondary }}>
                    {atlasContext.epistemologyStance}
                  </p>
                </div>
              </div>

              {(atlasContext.matchingDomains.length > 0 || atlasContext.matchingStages.length > 0) && (
                <div className="pt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="font-mono text-[10px] uppercase tracking-wider mr-1" style={{ color: palette.textMuted }}>
                    Featured in:
                  </span>
                  {atlasContext.matchingDomains.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setExpandedDomain(d.id)}
                      className="px-2 py-0.5 border font-mono text-[10px] cursor-pointer"
                      style={{ borderColor: realityColor, color: palette.textPrimary, backgroundColor: palette.surfaceBg }}
                    >
                      {d.name}
                    </button>
                  ))}
                  {atlasContext.matchingStages.map((s) => (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => setExpandedStage(s.step)}
                      className="px-2 py-0.5 border font-mono text-[10px] cursor-pointer"
                      style={{ borderColor: palette.borderStrong, color: palette.textSecondary, backgroundColor: palette.surfaceBg }}
                    >
                      0{s.step}. {s.title}
                    </button>
                  ))}
                </div>
              )}
            </section>
            {/* Guiding Question + Open-Question Framing + Canvas Action */}
            <div
              className="border p-5 space-y-3"
              style={{
                backgroundColor: palette.surfaceElevatedBg,
                borderColor: realityColor,
              }}
            >
              <p
                className="font-mono text-[10px] uppercase tracking-widest"
                style={{ color: realityColor }}
              >
                Reality, Truth &amp; Existence · An Open Philosophical Question
              </p>
              <p
                className="font-serif italic text-xl sm:text-2xl leading-snug"
                style={{ color: palette.textPrimary }}
              >
                “{centralStrand.guidingQuestion}”
              </p>
              <p className="text-sm leading-relaxed" style={{ color: palette.textSecondary }}>
                {centralStrand.description} Placed at the center of the interactive canvas with all
                twelve conceptual strands radiating from and interconnecting through it, the Nucleus
                represents a fundamental philosophical question rather than a predetermined answer—
                illuminating competing perspectives on the nature of reality across intellectual
                history.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onToggleThread('reality-hyperreality');
                    onClose();
                  }}
                  data-testid="illuminate-reality-btn"
                  className="inline-flex items-center gap-2 px-4 py-2 min-h-[38px] text-xs font-medium cursor-pointer transition-colors"
                  style={{
                    backgroundColor: palette.primaryButtonBg,
                    color: palette.primaryButtonText,
                  }}
                >
                  <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {realityActive
                      ? 'Turn Philosophical Nucleus Off'
                      : 'Illuminate Philosophical Nucleus'}
                  </span>
                </button>
                <span className="font-mono text-[11px]" style={{ color: palette.textMuted }}>
                  {THEORISTS.filter((t) => t.threads.includes('reality-hyperreality')).length} linked
                  thinkers · 12 radiating strands
                </span>
              </div>
            </div>

            {/* Five Modes of Reality Inquiry */}
            <section aria-labelledby="reality-inquiry-heading" data-testid="reality-inquiry-modes">
              <div
                className="flex items-baseline justify-between gap-2 pb-2.5 border-b"
                style={{ borderColor: palette.border }}
              >
                <h3
                  id="reality-inquiry-heading"
                  className="font-serif text-xl font-semibold"
                  style={{ color: palette.textPrimary }}
                >
                  How Reality Is Approached
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: palette.textMuted }}>
                  5 Modes of Inquiry
                </span>
              </div>
              <div
                className="mt-3 grid grid-cols-1 sm:grid-cols-5 border-t border-l"
                style={{ borderColor: palette.border }}
              >
                {REALITY_INQUIRY_MODES.map((item) => (
                  <div
                    key={item.mode}
                    className="p-3 border-r border-b space-y-1"
                    style={{ borderColor: palette.border }}
                  >
                    <p
                      className="font-mono text-[11px] uppercase tracking-wider font-medium"
                      style={{ color: realityColor }}
                    >
                      {item.mode}
                    </p>
                    <p className="text-xs leading-snug" style={{ color: palette.textSecondary }}>
                      {item.question}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Six Philosophical Dimensions of the Nucleus */}
            <section aria-labelledby="nucleus-domains-heading" data-testid="nucleus-domains-section">
              <div
                className="flex items-baseline justify-between gap-2 pb-3 border-b"
                style={{ borderColor: palette.border }}
              >
                <h3
                  id="nucleus-domains-heading"
                  className="font-serif text-2xl font-semibold"
                  style={{ color: palette.textPrimary }}
                >
                  Six Philosophical Dimensions
                </h3>
                <span className="font-mono text-[11px]" style={{ color: palette.textMuted }}>
                  {NUCLEUS_DOMAINS.length} Core Disciplines
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed" style={{ color: palette.textMuted }}>
                Rather than collapsing reality into a single doctrine, the Nucleus holds six
                interlocking philosophical inquiries in productive tension. Click any dimension to
                examine its competing perspectives and thinkers.
              </p>

              <div className="mt-4 divide-y border-t border-b" style={{ borderColor: palette.border }}>
                {NUCLEUS_DOMAINS.map((domain, idx) => {
                  const isOpen = expandedDomain === domain.id;
                  return (
                    <div key={domain.id} className="py-3.5" style={{ borderColor: palette.border }}>
                      <button
                        type="button"
                        onClick={() => setExpandedDomain(isOpen ? '' : domain.id)}
                        aria-expanded={isOpen}
                        data-testid={`nucleus-domain-${domain.id}`}
                        className="w-full text-left flex items-baseline justify-between gap-3 cursor-pointer"
                      >
                        <span className="flex items-baseline gap-3 min-w-0">
                          <span
                            className="font-mono text-xs tabular-nums shrink-0"
                            style={{ color: realityColor }}
                          >
                            0{idx + 1}
                          </span>
                          <span
                            className="font-serif text-xl font-medium"
                            style={{ color: palette.textPrimary }}
                          >
                            {domain.name}
                          </span>
                          <span
                            className="hidden sm:inline font-mono text-[10px] uppercase tracking-wider"
                            style={{ color: palette.textMuted }}
                          >
                            · {domain.realityLens}
                          </span>
                        </span>
                        <span
                          className="font-mono text-[10px] uppercase tracking-wider shrink-0"
                          style={{ color: isOpen ? realityColor : palette.textMuted }}
                        >
                          {isOpen ? 'Hide' : 'Examine'}
                        </span>
                      </button>

                      <p
                        className="mt-1 pl-7 font-serif italic text-sm"
                        style={{ color: palette.textSecondary }}
                      >
                        {domain.coreQuestion}
                      </p>

                      {isOpen && (
                        <div className="mt-3 pl-7 space-y-3">
                          <p className="text-sm leading-relaxed" style={{ color: palette.textSecondary }}>
                            {domain.description}
                          </p>
                          <div className="space-y-1.5">
                            <p
                              className="font-mono text-[10px] uppercase tracking-widest"
                              style={{ color: palette.textMuted }}
                            >
                              Competing Perspectives
                            </p>
                            <ul className="space-y-1 text-xs leading-relaxed" style={{ color: palette.textPrimary }}>
                              {domain.competingViews.map((view) => (
                                <li key={view} className="flex items-baseline gap-2">
                                  <span aria-hidden="true" style={{ color: realityColor }}>
                                    —
                                  </span>
                                  <span>{view}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs pt-0.5">
                            <span
                              className="font-mono text-[10px] uppercase tracking-wider"
                              style={{ color: palette.textMuted }}
                            >
                              Key Thinkers:
                            </span>
                            {domain.featuredTheoristIds.map((id) => {
                              const th = theoristById.get(id);
                              if (!th) return null;
                              return (
                                <button
                                  key={id}
                                  type="button"
                                  onClick={() => {
                                    onJumpToTheorist(id, true);
                                    onClose();
                                  }}
                                  className="inline-flex items-center gap-1 font-medium hover:underline underline-offset-4 cursor-pointer"
                                  style={{ color: realityColor }}
                                >
                                  <span>{th.name}</span>
                                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 9 Competing Historical Perspectives on Reality */}
            <section aria-labelledby="reality-progression-heading">
              <div
                className="flex items-baseline justify-between gap-2 pb-3 border-b"
                style={{ borderColor: palette.border }}
              >
                <h3
                  id="reality-progression-heading"
                  className="font-serif text-2xl font-semibold"
                  style={{ color: palette.textPrimary }}
                >
                  Competing Perspectives Across History
                </h3>
                <span className="font-mono text-[11px]" style={{ color: palette.textMuted }}>
                  9 Historical Positions
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed" style={{ color: palette.textMuted }}>
                An open constellation of rival philosophies rather than a single settled answer—
                many of these positions coexist and contest one another today. Click any position
                to inspect its thinkers.
              </p>

              <div className="mt-4 divide-y border-t border-b" style={{ borderColor: palette.border }}>
                {REALITY_STAGES.map((stage) => {
                  const isOpen = expandedStage === stage.step;
                  return (
                    <div key={stage.step} className="py-3.5" style={{ borderColor: palette.border }}>
                      <button
                        type="button"
                        onClick={() => setExpandedStage(isOpen ? 0 : stage.step)}
                        aria-expanded={isOpen}
                        className="w-full text-left flex items-baseline justify-between gap-3 cursor-pointer"
                      >
                        <span className="flex items-baseline gap-3 min-w-0">
                          <span
                            className="font-mono text-xs tabular-nums shrink-0"
                            style={{ color: realityColor }}
                          >
                            0{stage.step}
                          </span>
                          <span
                            className="font-serif text-xl font-medium"
                            style={{ color: palette.textPrimary }}
                          >
                            {stage.title}
                          </span>
                        </span>
                        <span
                          className="font-mono text-[10px] uppercase tracking-wider shrink-0"
                          style={{ color: isOpen ? realityColor : palette.textMuted }}
                        >
                          {isOpen ? 'Hide' : 'Inspect'}
                        </span>
                      </button>

                      <p
                        className="mt-1 pl-7 font-serif italic text-sm"
                        style={{ color: palette.textSecondary }}
                      >
                        {stage.question}
                      </p>
                      <p
                        className="mt-1 pl-7 font-mono text-[11px]"
                        style={{ color: palette.textMuted }}
                      >
                        {stage.thinkerNames.join(' · ')}
                      </p>

                      {isOpen && (
                        <div className="mt-3 pl-7 space-y-3">
                          <p className="text-sm leading-relaxed" style={{ color: palette.textSecondary }}>
                            {stage.summary}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                            <span
                              className="font-mono text-[10px] uppercase tracking-wider"
                              style={{ color: palette.textMuted }}
                            >
                              Explore on Canvas:
                            </span>
                            {stage.featuredTheoristIds.map((id) => {
                              const th = theoristById.get(id);
                              if (!th) return null;
                              return (
                                <button
                                  key={id}
                                  type="button"
                                  onClick={() => {
                                    onJumpToTheorist(id, true);
                                    onClose();
                                  }}
                                  className="inline-flex items-center gap-1 font-medium hover:underline underline-offset-4 cursor-pointer"
                                  style={{ color: realityColor }}
                                >
                                  <span>{th.name}</span>
                                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Why Reality Should Be Separate from Mimesis */}
            <section aria-labelledby="mimesis-vs-reality-heading" data-testid="mimesis-vs-reality-table">
              <h3
                id="mimesis-vs-reality-heading"
                className="font-serif text-2xl font-semibold"
                style={{ color: palette.textPrimary }}
              >
                Why Separate from Mimesis?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed" style={{ color: palette.textMuted }}>
                Mimesis asks how art represents life; Reality asks what counts as real in the first
                place—an urgent divide in the era of generative AI, deepfakes, virtual worlds, and
                algorithmic feeds.
              </p>

              <div className="mt-4 border overflow-hidden" style={{ borderColor: palette.border }}>
                <div
                  className="grid grid-cols-2 border-b text-[11px] font-mono uppercase tracking-wider"
                  style={{
                    backgroundColor: palette.surfaceElevatedBg,
                    borderColor: palette.border,
                  }}
                >
                  <div className="px-4 py-2.5" style={{ color: palette.threadColors.mimesis }}>
                    Mimesis &amp; Representation
                  </div>
                  <div
                    className="px-4 py-2.5 border-l"
                    style={{
                      color: realityColor,
                      borderColor: palette.border,
                    }}
                  >
                    The Philosophical Nucleus
                  </div>
                </div>
                <div className="divide-y" style={{ borderColor: palette.border }}>
                  {MIMESIS_VS_REALITY.map((row) => (
                    <div key={row.mimesisQuestion} className="grid grid-cols-2 text-xs sm:text-sm">
                      <div className="px-4 py-3" style={{ color: palette.textSecondary }}>
                        {row.mimesisQuestion}
                      </div>
                      <div
                        className="px-4 py-3 border-l font-medium"
                        style={{
                          color: palette.textPrimary,
                          borderColor: palette.border,
                        }}
                      >
                        {row.realityQuestion}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* PHILOSOPHICAL NUCLEUS & 12 RADIATING STRANDS OVERLAY */}
        {activeMenu === 'threads' && (
          <div className="mt-6 space-y-6">
            {/* Dynamic Thinker Strands Spotlight */}
            <section
              aria-labelledby="guide-theorist-strands-heading"
              data-testid="guide-theorist-strands"
              className="border p-4 sm:p-5 space-y-4"
              style={{
                borderColor: theoristPrimaryColor,
                backgroundColor: palette.surfaceElevatedBg,
              }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b" style={{ borderColor: palette.border }}>
                <h3
                  id="guide-theorist-strands-heading"
                  className="font-mono text-[10.5px] uppercase tracking-widest"
                  style={{ color: theoristPrimaryColor }}
                >
                  {selectedTheorist.name}’s Active Strands ({atlasContext.activeStrands.length})
                </h3>
                <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                  Click a strand to illuminate on canvas, or switch to a peer
                </span>
              </div>

              <div className="space-y-3">
                {atlasContext.activeStrands.map(({ thread, peers }) => {
                  const color = palette.threadColors[thread.id];
                  const isActive = activeThreadId === thread.id;
                  return (
                    <div
                      key={thread.id}
                      className="p-3.5 border space-y-2.5"
                      style={{ borderColor: isActive ? color : palette.border, backgroundColor: palette.surfaceBg }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2 min-w-0">
                          <span aria-hidden="true" className="w-4 h-[2px] shrink-0" style={{ backgroundColor: color }} />
                          <span className="font-serif text-lg font-semibold" style={{ color: palette.textPrimary }}>
                            {thread.number === 0 ? thread.name : `${thread.number}. ${thread.name}`}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            onToggleThread(thread.id);
                            onClose();
                          }}
                          className="px-2.5 py-1 text-[10.5px] font-mono uppercase tracking-wider border cursor-pointer whitespace-nowrap"
                          style={{
                            borderColor: color,
                            backgroundColor: isActive ? color : 'transparent',
                            color: isActive ? (themeMode === 'light' ? '#fff' : '#0b0a09') : color,
                          }}
                        >
                          {isActive ? 'Lit · Turn Off' : 'Illuminate on Canvas'}
                        </button>
                      </div>

                      <p className="text-xs leading-relaxed" style={{ color: palette.textSecondary }}>
                        {thread.guidingQuestion}
                      </p>

                      {peers.length > 0 && (
                        <div className="pt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                          <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: palette.textMuted }}>
                            Peers ({peers.length}):
                          </span>
                          {peers.slice(0, 7).map((peer) => (
                            <button
                              key={peer.id}
                              type="button"
                              onClick={() => {
                                if (onFocusTheorist) {
                                  onFocusTheorist(peer.id);
                                } else {
                                  onJumpToTheorist(peer.id, true);
                                  onClose();
                                }
                              }}
                              className="font-medium hover:underline underline-offset-4 cursor-pointer"
                              style={{ color: palette.textPrimary }}
                            >
                              {peer.name}
                            </button>
                          ))}
                          {peers.length > 7 && (
                            <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                              +{peers.length - 7} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            <div
              className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b"
              style={{ borderColor: palette.border }}
            >
              <p className="text-xs sm:text-sm max-w-md" style={{ color: palette.textSecondary }}>
                All twelve conceptual strands radiate from and interconnect through The
                Philosophical Nucleus at the center of the canvas. Select any strand to light it
                up—click an active strand again to turn it off.
              </p>
              <button
                type="button"
                data-testid="overlay-all-threads-toggle"
                onClick={() => {
                  onToggleAllThreads();
                  onClose();
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[36px] text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer"
                style={{
                  backgroundColor: allLit ? palette.surfaceElevatedBg : palette.primaryButtonBg,
                  color: allLit ? palette.textPrimary : palette.primaryButtonText,
                  borderColor: allLit ? palette.borderStrong : palette.primaryButtonBg,
                }}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{allLit ? 'Turn All Strands Off' : 'Illuminate Nucleus & All 12 Strands'}</span>
              </button>
            </div>

            {/* Central Philosophical Nucleus */}
            <div>
              <p
                className="font-mono text-[10px] uppercase tracking-widest mb-2"
                style={{ color: realityColor }}
              >
                Center of the Canvas · Radiating into All 12 Strands
              </p>
              <button
                type="button"
                onClick={() => {
                  onToggleThread(centralStrand.id);
                  onClose();
                }}
                className="w-full text-left p-4 border transition-colors cursor-pointer"
                style={{
                  backgroundColor:
                    activeThreadId === centralStrand.id
                      ? palette.surfaceElevatedBg
                      : 'transparent',
                  borderColor: realityColor,
                }}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="inline-flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="w-5 h-[2px] shrink-0"
                      style={{ backgroundColor: realityColor }}
                    />
                    <span
                      className="font-serif text-2xl font-medium"
                      style={{ color: palette.textPrimary }}
                    >
                      {centralStrand.name}
                    </span>
                  </span>
                  <span
                    className="font-mono text-xs tabular-nums whitespace-nowrap"
                    style={{ color: activeThreadId === centralStrand.id ? realityColor : palette.textMuted }}
                  >
                    {activeThreadId === centralStrand.id
                      ? 'On · Click to turn off'
                      : `${sortedTheorists.filter((t) => t.threads.includes(centralStrand.id)).length} thinkers`}
                  </span>
                </div>
                <p
                  className="mt-1.5 font-mono text-[10px] uppercase tracking-wider"
                  style={{ color: palette.textMuted }}
                >
                  Ontology · Epistemology · Metaphysics · Phenomenology · Axiology · Hyperreality
                </p>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: palette.textSecondary }}>
                  {centralStrand.description}
                </p>
                <p className="mt-1.5 font-serif italic text-sm" style={{ color: realityColor }}>
                  {centralStrand.guidingQuestion}
                </p>
              </button>
            </div>

            {/* Foundational 1-6 & Expanded 7-12 */}
            {[
              { label: 'Foundational Strands (1–6)', items: foundationalStrands },
              { label: 'Expanded Major Traditions (7–12)', items: expandedStrands },
            ].map((group) => (
              <div key={group.label}>
                <p
                  className="font-mono text-[10px] uppercase tracking-widest mb-2"
                  style={{ color: palette.textMuted }}
                >
                  {group.label}
                </p>
                <div className="divide-y border-t" style={{ borderColor: palette.border }}>
                  {group.items.map((thread) => {
                    const color = palette.threadColors[thread.id];
                    const isSelected = activeThreadId === thread.id;
                    const thinkers = sortedTheorists.filter((t) => t.threads.includes(thread.id));
                    return (
                      <button
                        key={thread.id}
                        type="button"
                        onClick={() => {
                          onToggleThread(thread.id);
                          onClose();
                        }}
                        className="w-full text-left py-4 px-3 -mx-3 transition-colors cursor-pointer"
                        style={{
                          backgroundColor: isSelected ? palette.surfaceElevatedBg : 'transparent',
                          borderColor: palette.border,
                        }}
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="inline-flex items-center gap-2.5">
                            <span
                              aria-hidden="true"
                              className="w-5 h-[2px] shrink-0"
                              style={{ backgroundColor: color }}
                            />
                            <span
                              className="font-serif text-2xl font-medium"
                              style={{ color: palette.textPrimary }}
                            >
                              {thread.number}. {thread.name}
                            </span>
                          </span>
                          <span
                            className="font-mono text-xs tabular-nums whitespace-nowrap"
                            style={{ color: isSelected ? color : palette.textMuted }}
                          >
                            {isSelected ? 'On · Click to turn off' : `${thinkers.length} thinkers`}
                          </span>
                        </div>
                        <p
                          className="mt-2 text-sm leading-relaxed"
                          style={{ color: palette.textSecondary }}
                        >
                          {thread.description}
                        </p>
                        <p className="mt-1.5 font-serif italic text-sm" style={{ color }}>
                          {thread.guidingQuestion}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SCHOOLS: 13 EMBEDDED TRADITIONS + 7 HISTORICAL EPOCHS */}
        {activeMenu === 'schools' && (
          <div className="mt-5 space-y-5">
            {/* Dynamic Thinker School, Tradition & Epoch Card */}
            <section
              aria-labelledby="guide-theorist-schools-heading"
              data-testid="guide-theorist-schools"
              className="border p-4 sm:p-5 space-y-3.5"
              style={{
                borderColor: theoristPrimaryColor,
                backgroundColor: palette.surfaceElevatedBg,
              }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p
                  id="guide-theorist-schools-heading"
                  className="font-mono text-[10.5px] uppercase tracking-widest"
                  style={{ color: theoristPrimaryColor }}
                >
                  {selectedTheorist.name}’s School, Tradition &amp; Epoch
                </p>
                {atlasContext.era && (
                  <button
                    type="button"
                    onClick={() => {
                      onJumpToEra(atlasContext.era!.id);
                      onClose();
                    }}
                    className="font-mono text-[10.5px] hover:underline underline-offset-4 cursor-pointer"
                    style={{ color: palette.accent }}
                  >
                    Focus {atlasContext.era.shortName} on Canvas
                  </button>
                )}
              </div>

              <div>
                <h3 className="font-serif text-xl font-semibold" style={{ color: palette.textPrimary }}>
                  {selectedTheorist.movement}
                </h3>
                {atlasContext.era && (
                  <p className="text-xs font-mono mt-0.5" style={{ color: palette.textMuted }}>
                    {atlasContext.era.index}. {atlasContext.era.name} ({atlasContext.era.span})
                  </p>
                )}
              </div>

              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: palette.textSecondary }}>
                {selectedTheorist.philosophicalFoundation}
              </p>

              {atlasContext.matchingTraditions.length > 0 && (
                <div className="pt-2 border-t space-y-1.5" style={{ borderColor: palette.border }}>
                  <p className="font-mono text-[10px] uppercase tracking-wider" style={{ color: palette.textMuted }}>
                    Aligned Critical Traditions
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {atlasContext.matchingTraditions.map(({ tradition, isDirectLink }) => (
                      <span
                        key={tradition.id}
                        className="px-2 py-0.5 text-[11px] border"
                        style={{
                          borderColor: isDirectLink
                            ? palette.threadColors[tradition.suggestedStrand]
                            : palette.border,
                          backgroundColor: palette.surfaceBg,
                          color: isDirectLink ? palette.textPrimary : palette.textSecondary,
                        }}
                      >
                        {tradition.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {atlasContext.eraPeers.length > 0 && (
                <div className="pt-2 border-t flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs" style={{ borderColor: palette.border }}>
                  <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: palette.textMuted }}>
                    Contemporaries ({atlasContext.eraPeers.length}):
                  </span>
                  {atlasContext.eraPeers.slice(0, 8).map((peer) => (
                    <button
                      key={peer.id}
                      type="button"
                      onClick={() => {
                        if (onFocusTheorist) {
                          onFocusTheorist(peer.id);
                        } else {
                          onJumpToTheorist(peer.id, true);
                          onClose();
                        }
                      }}
                      className="font-medium hover:underline underline-offset-4 cursor-pointer"
                      style={{ color: palette.textPrimary }}
                    >
                      {peer.name}
                    </button>
                  ))}
                </div>
              )}
            </section>

            {/* Clean 2-tab switch */}
            <div
              role="tablist"
              aria-label="Schools view mode"
              className="flex items-center gap-2 border-b pb-3"
              style={{ borderColor: palette.border }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={schoolsTab === 'traditions'}
                data-testid="schools-tab-traditions"
                onClick={() => setSchoolsTab('traditions')}
                className="px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor:
                    schoolsTab === 'traditions' ? palette.primaryButtonBg : 'transparent',
                  color:
                    schoolsTab === 'traditions' ? palette.primaryButtonText : palette.textSecondary,
                  borderColor:
                    schoolsTab === 'traditions' ? palette.primaryButtonBg : palette.borderStrong,
                }}
              >
                13 Critical Traditions
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={schoolsTab === 'epochs'}
                data-testid="schools-tab-epochs"
                onClick={() => setSchoolsTab('epochs')}
                className="px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor:
                    schoolsTab === 'epochs' ? palette.primaryButtonBg : 'transparent',
                  color:
                    schoolsTab === 'epochs' ? palette.primaryButtonText : palette.textSecondary,
                  borderColor:
                    schoolsTab === 'epochs' ? palette.primaryButtonBg : palette.borderStrong,
                }}
              >
                7 Historical Epochs
              </button>
            </div>

            {/* 13 Embedded Schools & Traditions Directory */}
            {schoolsTab === 'traditions' && (
              <div className="divide-y" style={{ borderColor: palette.border }} data-testid="embedded-traditions-list">
                {EMBEDDED_TRADITIONS.map((tradition) => {
                  const strand = threadById.get(tradition.suggestedStrand);
                  const strandColor = palette.threadColors[tradition.suggestedStrand];
                  return (
                    <div
                      key={tradition.id}
                      className="py-4 first:pt-0 space-y-2"
                      style={{ borderColor: palette.border }}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3
                          className="font-serif text-2xl font-semibold"
                          style={{ color: palette.textPrimary }}
                        >
                          {tradition.name}
                        </h3>
                        {strand && (
                          <button
                            type="button"
                            onClick={() => {
                              onToggleThread(strand.id);
                              onClose();
                            }}
                            className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                            style={{ color: strandColor }}
                          >
                            <span
                              aria-hidden="true"
                              className="w-2.5 h-[2px]"
                              style={{ backgroundColor: strandColor }}
                            />
                            <span>{strand.name}</span>
                          </button>
                        )}
                      </div>

                      <p className="text-sm leading-relaxed" style={{ color: palette.textSecondary }}>
                        {tradition.focus}
                      </p>

                      <p className="text-xs" style={{ color: palette.textMuted }}>
                        <span className="font-mono text-[10px] uppercase tracking-wider mr-2">
                          Key Voices:
                        </span>
                        {tradition.majorThinkers.join(' · ')}
                      </p>

                      {tradition.linkedTheoristIds.length > 0 && (
                        <div className="pt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                          <span
                            className="font-mono text-[10px] uppercase tracking-wider"
                            style={{ color: palette.textMuted }}
                          >
                            On Canvas:
                          </span>
                          {tradition.linkedTheoristIds.map((id) => {
                            const th = theoristById.get(id);
                            if (!th) return null;
                            return (
                              <button
                                key={id}
                                type="button"
                                onClick={() => {
                                  onJumpToTheorist(id, true);
                                  onClose();
                                }}
                                className="inline-flex items-center gap-1 font-medium hover:underline underline-offset-4 cursor-pointer"
                                style={{ color: palette.textPrimary }}
                              >
                                <span>{th.name}</span>
                                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* 7 Historical Epochs */}
            {schoolsTab === 'epochs' && (
              <div className="divide-y" style={{ borderColor: palette.border }}>
                {ERAS.map((era) => {
                  const eraTheorists = sortedTheorists.filter((t) => t.eraId === era.id);
                  const eraAccent =
                    themeMode === 'colourful' && palette.eraAuras[era.id] !== 'transparent'
                      ? palette.eraAuras[era.id]
                      : palette.accent;
                  return (
                    <div key={era.id} className="py-5 first:pt-0" style={{ borderColor: palette.border }}>
                      <div className="flex items-baseline justify-between gap-3">
                        <span
                          className="font-mono text-xs tabular-nums inline-flex items-center gap-2"
                          style={{ color: palette.textMuted }}
                        >
                          {themeMode === 'colourful' && (
                            <span
                              aria-hidden="true"
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: eraAccent }}
                            />
                          )}
                          <span>
                            {era.index} · {era.span}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            onJumpToEra(era.id);
                            onClose();
                          }}
                          className="text-xs font-medium hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                          style={{ color: eraAccent }}
                        >
                          Focus on Canvas
                        </button>
                      </div>
                      <h3
                        className="mt-1 font-serif text-2xl font-semibold"
                        style={{ color: palette.textPrimary }}
                      >
                        {era.name}
                      </h3>
                      <p
                        className="mt-1.5 font-serif italic text-base"
                        style={{ color: palette.textSecondary }}
                      >
                        “{era.centralQuestion}”
                      </p>
                      <p
                        className="mt-2 text-sm leading-relaxed"
                        style={{ color: palette.textMuted }}
                      >
                        {era.paradigmShift}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                        {eraTheorists.map((t, idx) => (
                          <span key={t.id} className="inline-flex items-center gap-3">
                            {idx > 0 && (
                              <span aria-hidden="true" style={{ color: palette.borderStrong }}>
                                ·
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                onJumpToTheorist(t.id, true);
                                onClose();
                              }}
                              className="font-medium hover:underline underline-offset-4 cursor-pointer"
                              style={{ color: palette.textPrimary }}
                            >
                              {t.name}
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* WORKS OVERLAY */}
        {activeMenu === 'works' && (
          <div className="mt-5 space-y-4">
            {/* Quick Spotlight of Selected Thinker's Essential Readings when viewing All */}
            {!onlySelectedWorks && !worksQuery.trim() && (
              <section
                aria-labelledby="guide-theorist-works-spotlight"
                data-testid="guide-theorist-works-spotlight"
                className="border p-4 space-y-2.5"
                style={{
                  borderColor: theoristPrimaryColor,
                  backgroundColor: palette.surfaceElevatedBg,
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p
                    id="guide-theorist-works-spotlight"
                    className="font-mono text-[10.5px] uppercase tracking-widest"
                    style={{ color: theoristPrimaryColor }}
                  >
                    Essential Readings by {selectedTheorist.name} ({atlasContext.readingGuide.length})
                  </p>
                  <button
                    type="button"
                    onClick={() => setOnlySelectedWorks(true)}
                    className="font-mono text-[10px] uppercase tracking-wider underline underline-offset-4 cursor-pointer"
                    style={{ color: palette.accent }}
                  >
                    Filter list to {selectedTheorist.name} →
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {atlasContext.readingGuide.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onJumpToTheorist(selectedTheorist.id, true, 'biography');
                        onClose();
                      }}
                      className="text-left px-2.5 py-1.5 border text-xs cursor-pointer transition-colors"
                      style={{
                        borderColor: item.isStarter ? theoristPrimaryColor : palette.border,
                        backgroundColor: palette.surfaceBg,
                        color: palette.textPrimary,
                      }}
                    >
                      {item.isStarter && (
                        <span className="font-mono text-[9.5px] uppercase mr-1.5" style={{ color: theoristPrimaryColor }}>
                          Start:
                        </span>
                      )}
                      <em className="font-serif">{item.title}</em>{' '}
                      <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                        ({item.year})
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            )}

            <div className="space-y-2.5">
              <div className="relative">
                <label htmlFor="works-overlay-search" className="sr-only">
                  Filter canonical works
                </label>
                <Search
                  className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: palette.textMuted }}
                  aria-hidden="true"
                />
                <input
                  id="works-overlay-search"
                  data-testid="works-overlay-search"
                  type="search"
                  value={worksQuery}
                  onChange={(e) => setWorksQuery(e.target.value)}
                  placeholder={`Search across ${allWorks.length} books, essays, topics, authors, or years...`}
                  className="w-full pl-9 pr-4 py-2 min-h-[40px] text-sm border focus:outline-none"
                  style={{
                    backgroundColor: palette.surfaceElevatedBg,
                    borderColor: palette.borderStrong,
                    color: palette.textPrimary,
                  }}
                />
              </div>

              {/* Format & Selected-Thinker Student Filters */}
              <div
                role="group"
                aria-label="Filter canonical works by reading type"
                className="flex flex-wrap items-center justify-between gap-2"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setOnlySelectedWorks((v) => !v)}
                    data-testid="works-filter-selected"
                    aria-pressed={onlySelectedWorks}
                    className="px-2.5 py-1 text-[10.5px] font-mono uppercase tracking-wider border cursor-pointer transition-colors whitespace-nowrap"
                    style={{
                      borderColor: onlySelectedWorks ? theoristPrimaryColor : palette.borderStrong,
                      backgroundColor: onlySelectedWorks ? theoristPrimaryColor : 'transparent',
                      color: onlySelectedWorks
                        ? themeMode === 'light'
                          ? '#ffffff'
                          : '#0b0a09'
                        : palette.textPrimary,
                    }}
                  >
                    Only {selectedTheorist.name} ({atlasContext.readingGuide.length})
                  </button>
                  {(
                    [
                      { id: 'all', label: 'All Writings' },
                      { id: 'starter', label: 'Start Here Picks' },
                      { id: 'Book', label: 'Books' },
                      { id: 'Essay / Lecture', label: 'Essays & Lectures' },
                      { id: 'Treatise / Dialogue', label: 'Treatises & Dialogues' },
                    ] as const
                  ).map((opt) => {
                    const active = worksFormat === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setWorksFormat(opt.id)}
                        data-testid={`works-filter-${opt.id}`}
                        className="px-2.5 py-1 text-[10.5px] font-mono uppercase tracking-wider border cursor-pointer transition-colors whitespace-nowrap"
                        style={{
                          borderColor: active ? palette.accent : palette.border,
                          backgroundColor: active ? palette.surfaceElevatedBg : 'transparent',
                          color: active ? palette.textPrimary : palette.textMuted,
                        }}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                <span className="font-mono text-[11px] tabular-nums" style={{ color: palette.textMuted }}>
                  {works.length} matching
                </span>
              </div>
            </div>

            {works.length === 0 ? (
              <div
                className="border p-5 text-sm flex flex-wrap items-center justify-between gap-3"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.surfaceElevatedBg,
                  color: palette.textMuted,
                }}
              >
                <span>No works match the current filter.</span>
                <button
                  type="button"
                  onClick={() => {
                    setWorksQuery('');
                    setWorksFormat('all');
                  }}
                  className="font-mono text-xs uppercase tracking-wider underline underline-offset-4 cursor-pointer"
                  style={{ color: palette.accent }}
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="divide-y border-t" style={{ borderColor: palette.border }}>
                {works.map((entry) => {
                  const isEssay = entry.format === 'Essay / Lecture';
                  return (
                    <button
                      key={`${entry.theoristId}-${entry.workTitle}-${entry.year}`}
                      type="button"
                      onClick={() => {
                        onJumpToTheorist(entry.theoristId, true, 'biography');
                        onClose();
                      }}
                      className="w-full text-left py-3.5 px-2 -mx-2 transition-colors cursor-pointer group"
                      style={{ borderColor: palette.border }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {entry.isStarter && (
                            <span
                              className="px-1.5 py-0.5 text-[9.5px] font-mono uppercase tracking-wider border"
                              style={{
                                borderColor: palette.accent,
                                color: palette.accent,
                              }}
                            >
                              Start Here
                            </span>
                          )}
                          {entry.format && (
                            <span
                              className="px-1.5 py-0.5 text-[9.5px] font-mono uppercase tracking-wider border"
                              style={{
                                borderColor: palette.border,
                                color: palette.textMuted,
                              }}
                            >
                              {entry.format}
                            </span>
                          )}
                        </div>
                        <span
                          className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums shrink-0"
                          style={{ color: palette.textMuted }}
                        >
                          <span>{entry.year}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                      <span
                        className={`font-serif text-lg group-hover:underline underline-offset-4 block ${
                          isEssay ? '' : 'italic'
                        }`}
                        style={{ color: palette.textPrimary }}
                      >
                        {isEssay &&
                        !entry.workTitle.startsWith('“') &&
                        !entry.workTitle.startsWith('"')
                          ? `“${entry.workTitle}”`
                          : entry.workTitle}
                      </span>
                      <p className="mt-0.5 text-xs" style={{ color: palette.textSecondary }}>
                        {entry.theoristName}{' '}
                        <span style={{ color: palette.textMuted }}>· {entry.eraName}</span>
                      </p>
                      <p className="mt-1 text-xs leading-relaxed" style={{ color: palette.textMuted }}>
                        {entry.significance}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
