import {
  ArrowDownRight,
  ArrowLeftRight,
  ArrowUpLeft,
  BookMarked,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Compass,
  Copy,
  Flame,
  GitBranch,
  History,
  Layers,
  Maximize2,
  Quote,
  Scale,
  Search,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { getDeepAnalysis } from '../data/deepAnalysisData';
import { ERAS, THEORISTS, THREADS } from '../data/literaryTheoryData';
import { getScholarlyMonograph } from '../data/monographs';
import { getTheoristBibliography } from '../data/scholarlySources';
import { getDeepTheoryExpansion } from '../data/theoryDeepDives';
import type {
  CitationFormat,
  LineageRelation,
  Theorist,
  ThemeMode,
  ThreadId,
} from '../types/theory';
import { formatBibliographyText, formatCitation } from '../utils/citations';
import { getThemePalette } from '../utils/themePalette';
import {
  compareTheorists,
  getDirectConnections,
  getSuggestedInterlocutors,
  sortTheoristsChronologically,
} from '../utils/theoryGraph';
import {
  filterTheoristWorks,
  getTheoristReadingGuide,
  parseStyledText,
  type WorkFormatFilter,
} from '../utils/theoristWorks';
import { SigilSvg } from './SigilSvg';

export type ChamberTab =
  | 'overview'
  | 'biography'
  | 'method'
  | 'lexicon'
  | 'debates'
  | 'lineage'
  | 'sources';

interface TheoristDossierProps {
  theorist: Theorist;
  themeMode: ThemeMode;
  initialTab?: ChamberTab;
  controlledTab?: ChamberTab;
  onTabChange?: (tab: ChamberTab) => void;
  panelWidthMode?: 'split' | 'wide';
  onToggleWidthMode?: () => void;
  onSelectTheorist: (id: string) => void;
  onStepTheorist?: (delta: -1 | 1) => void;
  onSelectThread?: (threadId: ThreadId) => void;
  onOpenWorksIndex?: (initialQuery?: string) => void;
  onClose?: () => void;
}

const RELATION_LABEL: Record<LineageRelation, string> = {
  extends: 'Extends',
  ruptures: 'Ruptures with',
  reframes: 'Reframes',
};

const RELATION_DESCENDANT_LABEL: Record<LineageRelation, string> = {
  extends: 'Extended by',
  ruptures: 'Challenged by',
  reframes: 'Reframed by',
};

const READER_TEXT_SCALES = [0.85, 0.92, 1, 1.1, 1.2, 1.32, 1.45] as const;
const DEFAULT_TEXT_SCALE_IDX = 2; // 100%
const READER_SCALE_STORAGE_KEY = 'thread-of-reading:reader-text-scale-idx';

function loadSavedTextScaleIdx(): number {
  try {
    const raw = window.localStorage.getItem(READER_SCALE_STORAGE_KEY);
    if (raw === null) return DEFAULT_TEXT_SCALE_IDX;
    const parsed = Number.parseInt(raw, 10);
    if (Number.isInteger(parsed) && parsed >= 0 && parsed < READER_TEXT_SCALES.length) {
      return parsed;
    }
  } catch {
    // Ignore storage errors inside restricted iframes
  }
  return DEFAULT_TEXT_SCALE_IDX;
}

function FormattedProse({ text, strongColor }: { text: string; strongColor?: string }) {
  const segments = parseStyledText(text);
  return (
    <>
      {segments.map((seg, i) =>
        seg.style === 'bold' ? (
          <strong
            key={i}
            className="font-semibold"
            style={strongColor ? { color: strongColor } : undefined}
          >
            {seg.text}
          </strong>
        ) : seg.style === 'italic' ? (
          <em key={i}>{seg.text}</em>
        ) : (
          <span key={i}>{seg.text}</span>
        )
      )}
    </>
  );
}

export function TheoristDossier({
  theorist,
  themeMode,
  initialTab = 'overview',
  controlledTab,
  onTabChange,
  panelWidthMode = 'split',
  onToggleWidthMode,
  onSelectTheorist,
  onStepTheorist,
  onSelectThread,
  onOpenWorksIndex,
  onClose,
}: TheoristDossierProps) {
  const palette = getThemePalette(themeMode);
  const era = ERAS.find((e) => e.id === theorist.eraId);
  const deep = useMemo(() => getDeepAnalysis(theorist.id), [theorist.id]);
  const monograph = useMemo(() => getScholarlyMonograph(theorist.id), [theorist.id]);
  const deepTheory = useMemo(
    () => getDeepTheoryExpansion(theorist, monograph, deep),
    [theorist, monograph, deep]
  );
  const bibliography = useMemo(
    () => getTheoristBibliography(theorist, monograph),
    [theorist, monograph]
  );
  const { ancestors, descendants } = useMemo(
    () => getDirectConnections(THEORISTS, theorist.id),
    [theorist.id]
  );
  const theoristThreads = useMemo(
    () => THREADS.filter((t) => theorist.threads.includes(t.id)),
    [theorist.threads]
  );
  const sortedTheorists = useMemo(() => sortTheoristsChronologically(THEORISTS), []);
  const suggestedInterlocutors = useMemo(
    () => getSuggestedInterlocutors(THEORISTS, theorist.id, 4),
    [theorist.id]
  );

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const compareSectionRef = useRef<HTMLElement | null>(null);

  const readingGuide = useMemo(
    () => getTheoristReadingGuide(theorist, monograph),
    [theorist, monograph]
  );

  const [internalTab, setInternalTab] = useState<ChamberTab>(initialTab);
  const activeTab = controlledTab ?? internalTab;
  const selectTab = (nextTab: ChamberTab) => {
    setInternalTab(nextTab);
    onTabChange?.(nextTab);
  };
  const [showHistoricalCrucible, setShowHistoricalCrucible] = useState(true);
  const [activeCoreConcept, setActiveCoreConcept] = useState<string | null>(
    theorist.concepts[0]?.term ?? null
  );
  const [activeExtendedConcept, setActiveExtendedConcept] = useState<string | null>(
    monograph.extendedConcepts[0]?.term ?? null
  );
  const [activeWorkTitle, setActiveWorkTitle] = useState<string | null>(
    monograph.annotatedWorks[0]?.title ?? null
  );
  const [worksFilterQuery, setWorksFilterQuery] = useState<string>('');
  const [worksFormatFilter, setWorksFormatFilter] = useState<WorkFormatFilter>('all');
  const [expandedBioWorkId, setExpandedBioWorkId] = useState<string | null>(
    readingGuide.find((w) => w.isStarter)?.id ?? readingGuide[0]?.id ?? null
  );
  const [activePracticeStep, setActivePracticeStep] = useState<number>(0);
  const [activeMechanismIdx, setActiveMechanismIdx] = useState<number>(0);
  const [citationFormat, setCitationFormat] = useState<CitationFormat>('apa');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [textScaleIdx, setTextScaleIdx] = useState<number>(loadSavedTextScaleIdx);
  const [compareTargetId, setCompareTargetId] = useState<string>(
    suggestedInterlocutors[0]?.id ??
      sortedTheorists.find((t) => t.id !== theorist.id)?.id ??
      'plato'
  );

  const readerTextScale = READER_TEXT_SCALES[textScaleIdx] ?? 1;

  const updateTextScaleIdx = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(READER_TEXT_SCALES.length - 1, nextIdx));
    setTextScaleIdx(clamped);
    try {
      window.localStorage.setItem(READER_SCALE_STORAGE_KEY, String(clamped));
    } catch {
      // Ignore storage errors inside restricted iframes
    }
  };

  const handleCopyText = async (id: string, text: string) => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // Fallback gracefully when clipboard permissions are restricted inside iframes
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const jumpToTheorySection = (sectionId: string) => {
    const container = scrollRef.current;
    if (!container) return;
    const escapedId = sectionId.replace(/"/g, '\\"');
    const target =
      (container.querySelector(`[id="${escapedId}"]`) as HTMLElement | null) ??
      document.getElementById(sectionId);
    if (!target) return;
    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const nextTop = Math.max(0, container.scrollTop + (targetRect.top - containerRect.top) - 16);
    const distance = Math.abs(nextTop - container.scrollTop);
    container.scrollTo({ top: nextTop, behavior: distance > 1600 ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    setInternalTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    setActiveCoreConcept(theorist.concepts[0]?.term ?? null);
    setActiveExtendedConcept(monograph.extendedConcepts[0]?.term ?? null);
    setActiveWorkTitle(monograph.annotatedWorks[0]?.title ?? null);
    setWorksFilterQuery('');
    setWorksFormatFilter('all');
    setExpandedBioWorkId(
      readingGuide.find((w) => w.isStarter)?.id ?? readingGuide[0]?.id ?? null
    );
    setActivePracticeStep(0);
    setActiveMechanismIdx(0);
    setCopiedId(null);
    setShowHistoricalCrucible(true);
    const nextSuggested =
      suggestedInterlocutors[0]?.id ??
      sortedTheorists.find((t) => t.id !== theorist.id)?.id ??
      'plato';
    setCompareTargetId(nextSuggested);
  }, [theorist.id, suggestedInterlocutors, sortedTheorists, theorist.concepts, monograph, readingGuide]);

  // Smoothly reset reading scroll position when switching theorist or tab
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [theorist.id, activeTab]);

  const primaryColor = palette.threadColors[theorist.threads[0]];
  const eraAuraColor = palette.eraAuras[theorist.eraId];
  const comparison = useMemo(
    () => compareTheorists(THEORISTS, theorist.id, compareTargetId),
    [theorist.id, compareTargetId]
  );
  const compareDeep = useMemo(
    () => (comparison ? getDeepAnalysis(comparison.second.id) : null),
    [comparison]
  );
  const compareMonograph = useMemo(
    () => (comparison ? getScholarlyMonograph(comparison.second.id) : null),
    [comparison]
  );

  const filteredReadingGuide = useMemo(
    () =>
      filterTheoristWorks(readingGuide, {
        query: worksFilterQuery,
        format: worksFormatFilter,
      }),
    [readingGuide, worksFilterQuery, worksFormatFilter]
  );

  const availableWorkFormats = useMemo(() => {
    const seen = new Set(readingGuide.map((w) => w.format));
    return (['Book', 'Essay / Lecture', 'Treatise / Dialogue', 'Collection'] as const).filter(
      (fmt) => seen.has(fmt)
    );
  }, [readingGuide]);

  const totalSourcesCount = bibliography.primary.length + bibliography.secondary.length;

  const tabs: Array<{ id: ChamberTab; label: string; icon: typeof Compass; count?: number }> = [
    { id: 'overview', label: 'Overview', icon: Compass },
    { id: 'biography', label: 'Biography', icon: History },
    { id: 'method', label: 'Theory', icon: BookOpen },
    {
      id: 'lexicon',
      label: 'Lexicon',
      icon: Layers,
      count: monograph.extendedConcepts.length + monograph.annotatedWorks.length,
    },
    {
      id: 'debates',
      label: 'Debates',
      icon: Flame,
      count: monograph.critiques.length,
    },
    {
      id: 'lineage',
      label: 'Lineage',
      icon: GitBranch,
      count: ancestors.length + descendants.length,
    },
    {
      id: 'sources',
      label: 'Sources',
      icon: BookMarked,
      count: totalSourcesCount,
    },
  ];

  const pillarEntries = [
    {
      id: 'ontology',
      label: 'Ontology & Reality',
      body: monograph.philosophicalPillars.ontologyAndReality,
    },
    {
      id: 'epistemology',
      label: 'Epistemology & Truth',
      body: monograph.philosophicalPillars.epistemologyAndTruth,
    },
    {
      id: 'language',
      label: 'Language & Form',
      body: monograph.philosophicalPillars.languageAndForm,
    },
    {
      id: 'ethics',
      label: 'Ethics & Politics',
      body: monograph.philosophicalPillars.ethicsAndPolitics,
    },
  ];

  return (
    <article
      aria-label={`Scholarly monograph for ${theorist.name}`}
      data-testid="theorist-dossier"
      className="flex flex-col h-full"
      style={{ color: palette.textPrimary }}
    >
      {/* Monumental Editorial Monograph Header */}
      <div
        className="relative px-4 sm:px-7 pt-3.5 sm:pt-5 pb-3.5 sm:pb-4 border-b shrink-0"
        style={{
          borderColor: palette.border,
          background:
            themeMode === 'colourful' && eraAuraColor !== 'transparent'
              ? `linear-gradient(125deg, ${eraAuraColor}24 0%, ${primaryColor}14 48%, transparent 100%)`
              : `linear-gradient(125deg, ${primaryColor}12 0%, transparent 62%)`,
        }}
      >
        <div className="flex items-start justify-between gap-2.5 sm:gap-3">
          <div className="flex items-start gap-3.5 min-w-0">
            {/* Live Vector Philosophical Sigil */}
            <div className="shrink-0 pt-0.5 hidden sm:block" aria-hidden="true">
              <svg width="62" height="62" viewBox="-42 -42 84 84" className="block overflow-visible">
                <SigilSvg
                  theoristId={theorist.id}
                  radius={26}
                  color={primaryColor}
                  isSelected={true}
                  emphasis={1}
                  medallionFill={palette.medallionFill}
                  medallionSelectedFill={palette.medallionSelectedFill}
                  selectedStroke={palette.sigilSelectedStroke}
                />
              </svg>
            </div>

            <div className="min-w-0">
              <p
                className="text-[11px] font-mono tabular-nums tracking-wide"
                style={{ color: palette.textMuted }}
              >
                No. {theorist.catalogueNo}
                <span aria-hidden="true" className="mx-1.5 opacity-50">
                  ·
                </span>
                <span className="font-sans">{era?.name}</span>
              </p>

              <h2
                data-testid="monograph-theorist-name"
                className="mt-0.5 font-serif text-2xl sm:text-3xl font-semibold leading-tight"
                style={{ color: palette.textPrimary }}
              >
                {theorist.name}
              </h2>

              <p className="mt-1 text-xs" style={{ color: palette.textSecondary }}>
                <span className="font-mono tabular-nums">{theorist.lifespan}</span>
                <span aria-hidden="true" className="mx-1.5 opacity-40">
                  ·
                </span>
                <span>{theorist.origin}</span>
                <span aria-hidden="true" className="mx-1.5 opacity-40">
                  ·
                </span>
                <span>{theorist.movement}</span>
              </p>
            </div>
          </div>

          {/* Width Mode, Step Prev/Next, Close & Reader Text Size Controls */}
          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <div className="flex items-center gap-1.5">
              {onToggleWidthMode && (
                <button
                  type="button"
                  onClick={onToggleWidthMode}
                  data-testid="panel-width-toggle"
                  title={
                    panelWidthMode === 'wide'
                      ? 'Switch to 50/50 split view'
                      : 'Expand monograph reader width'
                  }
                  aria-label={
                    panelWidthMode === 'wide'
                      ? 'Switch to 50/50 split view'
                      : 'Expand monograph reader width'
                  }
                  className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] text-[11px] font-mono border transition-colors cursor-pointer whitespace-nowrap"
                  style={{
                    color: palette.textSecondary,
                    borderColor: palette.border,
                    backgroundColor: palette.surfaceElevatedBg,
                  }}
                >
                  {panelWidthMode === 'wide' ? (
                    <>
                      <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Split</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3 h-3" aria-hidden="true" />
                      <span>Wide</span>
                    </>
                  )}
                </button>
              )}

              {onStepTheorist && (
                <div
                  className="hidden sm:flex items-center border"
                  style={{ borderColor: palette.border }}
                >
                  <button
                    type="button"
                    onClick={() => onStepTheorist(-1)}
                    aria-label="Previous theorist"
                    className="p-1.5 min-w-[32px] min-h-[34px] flex items-center justify-center transition-colors cursor-pointer"
                    style={{ color: palette.textSecondary }}
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onStepTheorist(1)}
                    aria-label="Next theorist"
                    className="p-1.5 min-w-[32px] min-h-[34px] flex items-center justify-center border-l transition-colors cursor-pointer"
                    style={{ color: palette.textSecondary, borderColor: palette.border }}
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}

              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  data-testid="close-dossier-button"
                  aria-label="Back to threads canvas"
                  title="Return to threads canvas"
                  className="inline-flex items-center gap-1.5 px-2.5 md:px-1.5 py-1.5 min-w-[36px] min-h-[36px] justify-center border transition-colors cursor-pointer whitespace-nowrap"
                  style={{
                    color: palette.textPrimary,
                    borderColor: palette.borderStrong,
                    backgroundColor: palette.surfaceElevatedBg,
                  }}
                >
                  <span className="md:hidden text-xs font-medium">Threads</span>
                  <X className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Reader Typography Scale Controls (A− / % / A+) */}
            <div
              role="group"
              aria-label="Reading text size"
              data-testid="reader-text-controls"
              className="inline-flex items-center border"
              style={{
                borderColor: palette.border,
                backgroundColor: palette.surfaceElevatedBg,
              }}
            >
              <button
                type="button"
                onClick={() => updateTextScaleIdx(textScaleIdx - 1)}
                disabled={textScaleIdx <= 0}
                data-testid="reader-text-decrease"
                aria-label="Make reading text smaller"
                title="Make reading text smaller"
                className={`px-2 py-1 min-h-[28px] font-mono text-[11px] font-medium transition-colors whitespace-nowrap ${
                  textScaleIdx <= 0 ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
                }`}
                style={{ color: palette.textPrimary }}
              >
                A−
              </button>
              <button
                type="button"
                onClick={() => updateTextScaleIdx(DEFAULT_TEXT_SCALE_IDX)}
                data-testid="reader-text-reset"
                aria-label={`Reset reading text size from ${Math.round(readerTextScale * 100)}% to 100%`}
                title="Reset text size to 100%"
                className="px-2 py-1 min-h-[28px] border-x font-mono text-[10px] tabular-nums transition-colors cursor-pointer whitespace-nowrap"
                style={{
                  borderColor: palette.border,
                  color:
                    textScaleIdx === DEFAULT_TEXT_SCALE_IDX
                      ? palette.textMuted
                      : primaryColor,
                }}
              >
                {Math.round(readerTextScale * 100)}%
              </button>
              <button
                type="button"
                onClick={() => updateTextScaleIdx(textScaleIdx + 1)}
                disabled={textScaleIdx >= READER_TEXT_SCALES.length - 1}
                data-testid="reader-text-increase"
                aria-label="Make reading text bigger"
                title="Make reading text bigger"
                className={`px-2 py-1 min-h-[28px] font-mono text-[11px] font-medium transition-colors whitespace-nowrap ${
                  textScaleIdx >= READER_TEXT_SCALES.length - 1
                    ? 'opacity-40 cursor-not-allowed'
                    : 'cursor-pointer'
                }`}
                style={{ color: palette.textPrimary }}
              >
                A+
              </button>
            </div>
          </div>
        </div>

        {/* Clickable Conceptual Strands — full header width on phones so long strand titles fit cleanly on one line */}
        <div className="mt-2.5 sm:pl-[76px] flex flex-wrap items-start gap-x-3.5 gap-y-1.5 text-[11px] sm:text-xs">
          {theoristThreads.map((th) => {
            const color = palette.threadColors[th.id];
            return (
              <button
                key={th.id}
                type="button"
                onClick={() => onSelectThread?.(th.id)}
                title={`Toggle ${th.name} thread on canvas`}
                className="inline-flex items-start gap-1.5 text-left font-medium leading-snug hover:underline underline-offset-4 cursor-pointer focus-visible:outline-2"
                style={{ color }}
              >
                <span
                  aria-hidden="true"
                  className="inline-block w-3 h-[2px] shrink-0 mt-[7px] sm:mt-[7.5px]"
                  style={{ backgroundColor: color }}
                />
                <span>{th.name}</span>
              </button>
            );
          })}
        </div>

        {/* 7-Lens Scholarly Monograph Navigation Bar (Sources strictly rightmost after Lineage) */}
        <div
          role="tablist"
          aria-label="Scholarly monograph sections"
          className="mt-4 -mb-4 flex items-center gap-0 overflow-x-auto"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                data-testid={`chamber-tab-${tab.id}`}
                onClick={() => selectTab(tab.id)}
                className="inline-flex items-center gap-1 px-2 py-2.5 text-[11.5px] font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  borderBottomColor: active ? primaryColor : 'transparent',
                  color: active ? palette.textPrimary : palette.textMuted,
                }}
              >
                <Icon className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span
                    className="font-mono text-[9.5px] tabular-nums opacity-70"
                    style={{ color: active ? primaryColor : palette.textMuted }}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Monograph Reading Room */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto archival-scroll px-5 sm:px-7 py-6"
      >
        <div
          data-testid="monograph-reading-content"
          data-reader-scale={readerTextScale}
          className="max-w-[68ch] mx-auto"
          style={{ zoom: readerTextScale }}
        >
          {/* LENS 1: OVERVIEW (Epigraph, Central Question, 4-Pillar Philosophy, Primary Passages) */}
          {activeTab === 'overview' && (
            <div className="space-y-7" data-testid="monograph-section-overview">
              {/* Epigraph */}
              <blockquote
                className="py-4 px-5 border-y"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.surfaceElevatedBg,
                }}
              >
                <p
                  className="font-serif italic text-xl sm:text-2xl leading-snug"
                  style={{ color: palette.textPrimary }}
                >
                  “{theorist.pullQuote.text}”
                </p>
                <footer className="mt-2 text-xs font-mono" style={{ color: palette.textMuted }}>
                  — {theorist.pullQuote.source}
                </footer>
              </blockquote>

              {/* Central Question & Historical Crucible */}
              <section
                className="border p-5"
                style={{ borderColor: palette.border, backgroundColor: palette.surfaceBg }}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Central Question
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowHistoricalCrucible((v) => !v)}
                    aria-expanded={showHistoricalCrucible}
                    data-testid="expand-stakes-btn"
                    className="inline-flex items-center gap-1 text-xs font-medium hover:underline underline-offset-4 cursor-pointer"
                    style={{ color: palette.textSecondary }}
                  >
                    <span>
                      {showHistoricalCrucible ? 'Hide historical crucible' : 'Historical crucible'}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        showHistoricalCrucible ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <p
                  className="mt-2 font-serif text-xl sm:text-2xl leading-snug"
                  style={{ color: palette.textPrimary }}
                >
                  {theorist.coreQuestion}
                </p>

                {showHistoricalCrucible && (
                  <div
                    className="mt-4 pt-4 border-t text-sm leading-[1.78]"
                    style={{ borderColor: palette.border, color: palette.textSecondary }}
                  >
                    <p
                      className="text-[10px] font-mono uppercase tracking-widest mb-1.5"
                      style={{ color: palette.textMuted }}
                    >
                      Historical Moment &amp; Stakes
                    </p>
                    <p>{deep.historicalStakes}</p>
                  </div>
                )}
              </section>

              {/* Four-Pillar Philosophical Architecture */}
              <section aria-labelledby="pillars-heading" className="space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h3
                    id="pillars-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Four-Pillar Philosophical Architecture
                  </h3>
                  <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                    Systemic Commitments
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {pillarEntries.map((pillar, idx) => (
                    <div
                      key={pillar.id}
                      className="border p-4 sm:p-5"
                      style={{
                        borderColor: palette.border,
                        backgroundColor: palette.surfaceBg,
                      }}
                    >
                      <div className="flex items-baseline justify-between gap-2 mb-2">
                        <h4
                          className="font-serif text-lg font-semibold"
                          style={{ color: palette.textPrimary }}
                        >
                          {pillar.label}
                        </h4>
                        <span
                          className="font-mono text-[10px] tabular-nums"
                          style={{ color: primaryColor }}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      <p
                        className="text-sm leading-[1.78]"
                        style={{ color: palette.textSecondary }}
                      >
                        {pillar.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Primary Source Anthology */}
              <section aria-labelledby="passages-heading" className="space-y-3">
                <div className="flex items-center gap-2">
                  <Quote className="w-3.5 h-3.5" style={{ color: primaryColor }} aria-hidden="true" />
                  <h3
                    id="passages-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Primary Source Anthology ({monograph.primaryPassages.length})
                  </h3>
                </div>

                <div className="space-y-3.5">
                  {monograph.primaryPassages.map((passage, idx) => (
                    <figure
                      key={idx}
                      className="border p-5 space-y-3"
                      style={{
                        borderColor: palette.border,
                        backgroundColor: palette.surfaceElevatedBg,
                      }}
                    >
                      <blockquote
                        className="font-serif italic text-lg leading-relaxed"
                        style={{ color: palette.textPrimary }}
                      >
                        “{passage.quote}”
                      </blockquote>
                      <figcaption
                        className="font-mono text-[11px]"
                        style={{ color: primaryColor }}
                      >
                        — {passage.source}
                      </figcaption>
                      <p
                        className="pt-3 border-t text-sm leading-[1.75]"
                        style={{
                          borderColor: palette.border,
                          color: palette.textSecondary,
                        }}
                      >
                        {passage.commentary}
                      </p>
                    </figure>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* LENS 2: BIOGRAPHY & CHRONOLOGY */}
          {activeTab === 'biography' && (
            <div className="space-y-7" data-testid="monograph-section-biography">
              {/* Full Intellectual Biography */}
              <section aria-labelledby="bio-heading" className="space-y-4">
                <div className="flex items-baseline justify-between gap-2 pb-2 border-b" style={{ borderColor: palette.border }}>
                  <h3
                    id="bio-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Intellectual Biography
                  </h3>
                  <span className="font-mono text-[11px]" style={{ color: palette.textMuted }}>
                    {theorist.lifespan} · {theorist.origin}
                  </span>
                </div>

                <div className="space-y-4">
                  {monograph.biography.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-[15px] leading-[1.82]"
                      style={{ color: idx === 0 ? palette.textPrimary : palette.textSecondary }}
                    >
                      <FormattedProse text={paragraph} strongColor={palette.textPrimary} />
                    </p>
                  ))}
                </div>
              </section>

              {/* Student Guide: Books & Key Writings Authored by This Thinker */}
              <section
                aria-labelledby="bio-works-heading"
                data-testid="biography-works-guide"
                className="border p-4 sm:p-5 space-y-4"
                style={{
                  borderColor: palette.borderStrong,
                  backgroundColor: palette.surfaceBg,
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b" style={{ borderColor: palette.border }}>
                  <div>
                    <div className="flex items-center gap-2">
                      <BookMarked
                        className="w-3.5 h-3.5 shrink-0"
                        style={{ color: primaryColor }}
                        aria-hidden="true"
                      />
                      <h3
                        id="bio-works-heading"
                        className="text-[11px] font-mono uppercase tracking-widest"
                        style={{ color: primaryColor }}
                      >
                        Books &amp; Key Writings by {theorist.name} ({readingGuide.length})
                      </h3>
                    </div>
                    <p className="mt-1 text-xs" style={{ color: palette.textMuted }}>
                      Essential texts written by {theorist.name}—start with the marked entry point or search titles and topics below.
                    </p>
                  </div>

                  {onOpenWorksIndex && (
                    <button
                      type="button"
                      onClick={() => onOpenWorksIndex(theorist.name)}
                      data-testid="bio-open-all-works-btn"
                      className="px-2.5 py-1.5 min-h-[30px] border font-mono text-[10px] uppercase tracking-wider whitespace-nowrap cursor-pointer transition-colors"
                      style={{
                        borderColor: palette.border,
                        backgroundColor: palette.surfaceElevatedBg,
                        color: palette.textSecondary,
                      }}
                    >
                      Search All 71 Thinkers’ Books
                    </button>
                  )}
                </div>

                {/* Quick Search & Format Filter for This Thinker's Books */}
                <div className="space-y-2.5">
                  <div className="relative">
                    <label htmlFor="bio-works-search-input" className="sr-only">
                      Search books and writings by {theorist.name}
                    </label>
                    <Search
                      className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      style={{ color: palette.textMuted }}
                      aria-hidden="true"
                    />
                    <input
                      id="bio-works-search-input"
                      data-testid="biography-works-search"
                      type="search"
                      value={worksFilterQuery}
                      onChange={(e) => setWorksFilterQuery(e.target.value)}
                      placeholder={`Search ${theorist.name}’s books, essays, chapters, or years...`}
                      className="w-full pl-9 pr-3 py-2 min-h-[36px] text-xs border focus:outline-none"
                      style={{
                        backgroundColor: palette.surfaceElevatedBg,
                        borderColor: palette.border,
                        color: palette.textPrimary,
                      }}
                    />
                  </div>

                  {availableWorkFormats.length > 1 && (
                    <div
                      role="group"
                      aria-label="Filter writings by format"
                      className="flex flex-wrap items-center gap-1.5"
                    >
                      <button
                        type="button"
                        onClick={() => setWorksFormatFilter('all')}
                        className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider border cursor-pointer transition-colors"
                        style={{
                          borderColor:
                            worksFormatFilter === 'all' ? primaryColor : palette.border,
                          backgroundColor:
                            worksFormatFilter === 'all'
                              ? palette.surfaceElevatedBg
                              : 'transparent',
                          color:
                            worksFormatFilter === 'all'
                              ? palette.textPrimary
                              : palette.textMuted,
                        }}
                      >
                        All ({readingGuide.length})
                      </button>
                      {availableWorkFormats.map((fmt) => {
                        const active = worksFormatFilter === fmt;
                        const count = readingGuide.filter((w) => w.format === fmt).length;
                        return (
                          <button
                            key={fmt}
                            type="button"
                            onClick={() => setWorksFormatFilter(fmt)}
                            className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider border cursor-pointer transition-colors"
                            style={{
                              borderColor: active ? primaryColor : palette.border,
                              backgroundColor: active
                                ? palette.surfaceElevatedBg
                                : 'transparent',
                              color: active ? palette.textPrimary : palette.textMuted,
                            }}
                          >
                            {fmt} ({count})
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Writings List */}
                {filteredReadingGuide.length === 0 ? (
                  <div
                    className="p-4 border text-xs flex flex-wrap items-center justify-between gap-2"
                    style={{
                      borderColor: palette.border,
                      backgroundColor: palette.surfaceElevatedBg,
                      color: palette.textMuted,
                    }}
                  >
                    <span>
                      No writings by {theorist.name} match “{worksFilterQuery}”.
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setWorksFilterQuery('');
                          setWorksFormatFilter('all');
                        }}
                        className="font-mono uppercase tracking-wider underline underline-offset-4 cursor-pointer"
                        style={{ color: primaryColor }}
                      >
                        Show all ({readingGuide.length})
                      </button>
                      {onOpenWorksIndex && (
                        <button
                          type="button"
                          onClick={() => onOpenWorksIndex(worksFilterQuery)}
                          className="font-mono uppercase tracking-wider underline underline-offset-4 cursor-pointer"
                          style={{ color: palette.textPrimary }}
                        >
                          Search all thinkers
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <ol className="space-y-3">
                    {filteredReadingGuide.map((work) => {
                      const isExpanded = expandedBioWorkId === work.id;
                      const isCopied = copiedId === work.id;
                      const isEssay = work.format === 'Essay / Lecture';
                      const hasDetails = Boolean(work.keyChaptersOrMoves || work.lastingLegacy);
                      return (
                        <li
                          key={work.id}
                          data-testid="biography-work-card"
                          className="border p-4 space-y-2.5 transition-colors"
                          style={{
                            borderColor: work.isStarter ? primaryColor : palette.border,
                            backgroundColor: palette.surfaceElevatedBg,
                          }}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {work.isStarter && (
                                <span
                                  data-testid="work-starter-badge"
                                  className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider border font-medium"
                                  style={{
                                    borderColor: primaryColor,
                                    color: primaryColor,
                                    backgroundColor: palette.surfaceBg,
                                  }}
                                >
                                  Start Here
                                </span>
                              )}
                              <span
                                className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider border"
                                style={{
                                  borderColor: palette.border,
                                  color: palette.textMuted,
                                  backgroundColor: palette.surfaceBg,
                                }}
                              >
                                {work.format}
                              </span>
                            </div>
                            <span
                              className="font-mono text-xs tabular-nums shrink-0"
                              style={{ color: primaryColor }}
                            >
                              {work.year}
                            </span>
                          </div>

                          <div>
                            <h4
                              className={`font-serif text-lg sm:text-xl font-semibold leading-snug ${
                                isEssay ? '' : 'italic'
                              }`}
                              style={{ color: palette.textPrimary }}
                            >
                              {isEssay && !work.title.startsWith('“') && !work.title.startsWith('"')
                                ? `“${work.title}”`
                                : work.title}
                            </h4>
                            {work.genreAndContext && (
                              <p className="mt-0.5 text-xs" style={{ color: palette.textMuted }}>
                                {work.genreAndContext}
                              </p>
                            )}
                          </div>

                          <p
                            className="text-sm leading-[1.72]"
                            style={{ color: palette.textSecondary }}
                          >
                            <FormattedProse text={work.summary} strongColor={palette.textPrimary} />
                          </p>

                          {isExpanded && hasDetails && (
                            <div
                              className="pt-2.5 border-t space-y-2.5 text-xs leading-[1.7]"
                              style={{ borderColor: palette.border }}
                            >
                              {work.keyChaptersOrMoves && (
                                <div>
                                  <span
                                    className="font-mono text-[10px] uppercase tracking-wider block mb-0.5"
                                    style={{ color: primaryColor }}
                                  >
                                    Key Chapters &amp; Arguments to Read
                                  </span>
                                  <p style={{ color: palette.textPrimary }}>
                                    <FormattedProse
                                      text={work.keyChaptersOrMoves}
                                      strongColor={palette.textPrimary}
                                    />
                                  </p>
                                </div>
                              )}
                              {work.lastingLegacy && (
                                <div>
                                  <span
                                    className="font-mono text-[10px] uppercase tracking-wider block mb-0.5"
                                    style={{ color: palette.textMuted }}
                                  >
                                    Why It Still Matters
                                  </span>
                                  <p style={{ color: palette.textSecondary }}>
                                    <FormattedProse
                                      text={work.lastingLegacy}
                                      strongColor={palette.textPrimary}
                                    />
                                  </p>
                                </div>
                              )}
                            </div>
                          )}

                          <div
                            className="pt-2 border-t flex flex-wrap items-center justify-between gap-2"
                            style={{ borderColor: palette.border }}
                          >
                            <div className="flex flex-wrap items-center gap-3">
                              {hasDetails && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedBioWorkId(isExpanded ? null : work.id)
                                  }
                                  aria-expanded={isExpanded}
                                  className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider hover:underline underline-offset-4 cursor-pointer"
                                  style={{ color: primaryColor }}
                                >
                                  <span>{isExpanded ? 'Hide Chapters' : 'Chapters & Legacy'}</span>
                                  <ChevronDown
                                    className={`w-3 h-3 transition-transform ${
                                      isExpanded ? 'rotate-180' : ''
                                    }`}
                                    aria-hidden="true"
                                  />
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => selectTab('sources')}
                                className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider hover:underline underline-offset-4 cursor-pointer"
                                style={{ color: palette.textSecondary }}
                              >
                                <span>APA / MLA Edition</span>
                                <ChevronRight className="w-3 h-3" aria-hidden="true" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleCopyText(work.id, work.copyText)}
                              data-testid={`copy-bio-work-${work.id}`}
                              aria-label={`Copy author and title for ${work.title}`}
                              className="inline-flex items-center gap-1 px-2 py-1 text-[10.5px] font-mono border cursor-pointer transition-colors"
                              style={{
                                borderColor: isCopied ? primaryColor : palette.border,
                                backgroundColor: palette.surfaceBg,
                                color: isCopied ? primaryColor : palette.textSecondary,
                              }}
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3 h-3 shrink-0" aria-hidden="true" />
                                  <span>Copy Title</span>
                                </>
                              )}
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </section>

              {/* Chronology of Key Life & Publishing Milestones */}
              <section
                aria-labelledby="chronology-heading"
                className="border p-5 space-y-4"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.surfaceElevatedBg,
                }}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3
                    id="chronology-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Chronology &amp; Turning Points
                  </h3>
                  <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                    {monograph.chronology.length} Milestones
                  </span>
                </div>

                <ol className="divide-y" style={{ borderColor: palette.border }}>
                  {monograph.chronology.map((item, idx) => (
                    <li
                      key={`${item.year}-${idx}`}
                      className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                      style={{ borderColor: palette.border }}
                    >
                      <span
                        className="font-mono text-xs tabular-nums shrink-0 sm:w-28"
                        style={{ color: primaryColor }}
                      >
                        {item.year}
                      </span>
                      <span
                        className="text-sm leading-relaxed"
                        style={{ color: palette.textPrimary }}
                      >
                        {item.event}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Larger Philosophical System & Era Paradigm */}
              <section
                aria-labelledby="phil-foundation-heading"
                className="border p-5 space-y-3.5"
                style={{ borderColor: palette.border, backgroundColor: palette.surfaceBg }}
              >
                <h3
                  id="phil-foundation-heading"
                  className="text-[11px] font-mono uppercase tracking-widest"
                  style={{ color: primaryColor }}
                >
                  Larger Philosophical System
                </h3>
                <p
                  className="text-[15px] leading-[1.78]"
                  style={{ color: palette.textPrimary }}
                >
                  {theorist.philosophicalFoundation}
                </p>
                <p
                  className="pt-3.5 border-t text-sm leading-[1.8]"
                  style={{ borderColor: palette.border, color: palette.textSecondary }}
                >
                  {deep.philosophicalDepth}
                </p>
                {era && (
                  <div
                    className="pt-3.5 border-t space-y-1"
                    style={{ borderColor: palette.border }}
                  >
                    <p
                      className="font-mono text-[10px] uppercase tracking-widest"
                      style={{ color: palette.textMuted }}
                    >
                      Epochal Horizon · {era.name} ({era.span})
                    </p>
                    <p
                      className="font-serif italic text-base"
                      style={{ color: palette.textPrimary }}
                    >
                      “{era.centralQuestion}”
                    </p>
                    <p className="text-xs leading-relaxed" style={{ color: palette.textMuted }}>
                      {era.paradigmShift}
                    </p>
                  </div>
                )}
              </section>
            </div>
          )}

          {/* LENS 3: THEORY & TEXT (Complete Graduate Encyclopedia: System Blueprint, Axioms, Treatise, Distinctions, Genres, Mechanisms, Evolution, Polarities, Dialogues, Textual Signals, Case Study & Protocol) */}
          {activeTab === 'method' && (
            <div className="space-y-8" data-testid="monograph-section-method">
              {/* Compact Jump-to-Section Index for the Expanded Theory Dossier */}
              <nav
                aria-label="Theory sections"
                data-testid="theory-jump-index"
                className="border p-3.5 sm:p-4 space-y-2.5"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.surfaceElevatedBg,
                }}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className="font-mono text-[10px] uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Theory Dossier Index · 12 Sections
                  </span>
                  <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                    Jump to section
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'theory-sec-system', label: 'System' },
                    { id: 'theory-sec-axioms', label: 'Axioms' },
                    { id: 'theory-sec-treatise', label: 'Treatise' },
                    { id: 'theory-sec-distinctions', label: 'Distinctions' },
                    { id: 'theory-sec-genres', label: 'Genres' },
                    { id: 'theory-sec-mechanisms', label: 'Mechanisms' },
                    { id: 'theory-sec-evolution', label: 'Evolution' },
                    { id: 'theory-sec-polarities', label: 'Polarities' },
                    { id: 'theory-sec-dialogues', label: 'Dialogues' },
                    { id: 'theory-sec-markers', label: 'Textual Signals' },
                    { id: 'theory-sec-casestudy', label: 'Case Study' },
                    { id: 'theory-sec-protocol', label: 'Protocol' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => jumpToTheorySection(item.id)}
                      data-testid={`theory-jump-${item.id.replace('theory-sec-', '')}`}
                      className="px-2 py-1 border font-mono text-[10px] uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer"
                      style={{
                        borderColor: palette.border,
                        backgroundColor: palette.surfaceBg,
                        color: palette.textSecondary,
                      }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </nav>

              {/* Extended Literary & Critical Theory Monograph */}
              <section aria-labelledby="extended-theory-heading" className="space-y-4">
                <div
                  className="pb-2 border-b flex items-baseline justify-between gap-2"
                  style={{ borderColor: palette.border }}
                >
                  <h3
                    id="extended-theory-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Literary &amp; Critical Theory Architecture
                  </h3>
                  <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                    Full Theoretical Dossier
                  </span>
                </div>

                <p className="text-[15px] leading-[1.8] font-medium" style={{ color: palette.textPrimary }}>
                  {theorist.literaryTheory}
                </p>

                <p className="text-sm leading-[1.8]" style={{ color: palette.textSecondary }}>
                  {deep.literaryMethod}
                </p>

                <div className="space-y-4 pt-2 border-t" style={{ borderColor: palette.border }}>
                  {monograph.extendedLiteraryTheory.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-[15px] leading-[1.82]"
                      style={{ color: palette.textSecondary }}
                    >
                      <FormattedProse text={para} strongColor={palette.textPrimary} />
                    </p>
                  ))}
                </div>
              </section>

              {/* 1. System Architecture & Epistemic Blueprint */}
              <section
                id="theory-sec-system"
                aria-labelledby="system-blueprint-heading"
                data-testid="theory-system-blueprint"
                className="space-y-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3
                    id="system-blueprint-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    System Architecture &amp; Epistemic Blueprint
                  </h3>
                  <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                    4 Structural Pillars
                  </span>
                </div>

                <div
                  className="grid grid-cols-1 sm:grid-cols-2 border"
                  style={{ borderColor: palette.border, backgroundColor: palette.surfaceBg }}
                >
                  {[
                    {
                      num: '01',
                      label: 'Epistemic Premise',
                      sub: 'What knowledge this theory assumes',
                      value: deepTheory.systemBlueprint.epistemicPremise,
                    },
                    {
                      num: '02',
                      label: 'Engine of Analysis',
                      sub: 'Primary interpretive operation',
                      value: deepTheory.systemBlueprint.engineOfAnalysis,
                    },
                    {
                      num: '03',
                      label: 'Textual Ontology',
                      sub: 'What a literary text fundamentally is',
                      value: deepTheory.systemBlueprint.textualOntology,
                    },
                    {
                      num: '04',
                      label: 'Interpretive Horizon',
                      sub: 'Ultimate critical & ethical aim',
                      value: deepTheory.systemBlueprint.interpretiveHorizon,
                    },
                  ].map((cell, idx) => (
                    <div
                      key={cell.label}
                      className={`p-4 space-y-2 ${idx >= 2 ? 'border-t' : ''} ${
                        idx === 1 ? 'border-t sm:border-t-0' : ''
                      } ${idx % 2 === 1 ? 'sm:border-l' : ''}`}
                      style={{ borderColor: palette.border }}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className="font-mono text-[10px] uppercase tracking-widest"
                          style={{ color: primaryColor }}
                        >
                          {cell.label}
                        </span>
                        <span
                          className="font-mono text-[10px] tabular-nums"
                          style={{ color: palette.textMuted }}
                        >
                          {cell.num}
                        </span>
                      </div>
                      <p
                        className="text-[11px] italic"
                        style={{ color: palette.textMuted }}
                      >
                        {cell.sub}
                      </p>
                      <p
                        className="text-sm leading-[1.74]"
                        style={{ color: palette.textPrimary }}
                      >
                        {cell.value}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Core Theoretical Axioms (4 Foundational Propositions) */}
              <section
                id="theory-sec-axioms"
                aria-labelledby="axioms-heading"
                data-testid="theory-axioms-section"
                className="space-y-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3
                    id="axioms-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Core Theoretical Axioms ({deepTheory.axioms.length})
                  </h3>
                  <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                    First Principles
                  </span>
                </div>

                <ol className="space-y-3">
                  {deepTheory.axioms.map((axiom, idx) => (
                    <li
                      key={axiom.title}
                      className="border p-4 sm:p-5 space-y-2.5"
                      style={{
                        borderColor: palette.border,
                        backgroundColor: palette.surfaceElevatedBg,
                      }}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <h4
                          className="font-serif text-lg font-semibold leading-snug"
                          style={{ color: palette.textPrimary }}
                        >
                          {axiom.title}
                        </h4>
                        <span
                          className="font-mono text-[10px] tabular-nums shrink-0"
                          style={{ color: primaryColor }}
                        >
                          AX. 0{idx + 1}
                        </span>
                      </div>
                      <p
                        className="text-sm leading-[1.78]"
                        style={{ color: palette.textPrimary }}
                      >
                        {axiom.statement}
                      </p>
                      <div
                        className="pt-2.5 border-t text-xs leading-[1.72]"
                        style={{ borderColor: palette.border, color: palette.textSecondary }}
                      >
                        <span
                          className="font-mono text-[10px] uppercase tracking-wider mr-1.5"
                          style={{ color: primaryColor }}
                        >
                          Critical Implication:
                        </span>
                        {axiom.implication}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Expanded Theoretical Treatise (3 Thematic Chapters) */}
              <section
                id="theory-sec-treatise"
                aria-labelledby="treatise-heading"
                data-testid="theory-treatise-section"
                className="border p-5 sm:p-6 space-y-5"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.surfaceBg,
                }}
              >
                <div
                  className="pb-2.5 border-b flex items-baseline justify-between gap-2"
                  style={{ borderColor: palette.border }}
                >
                  <h3
                    id="treatise-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Expanded Theoretical Treatise
                  </h3>
                  <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                    {deepTheory.treatiseSections.length} Movements
                  </span>
                </div>

                <div className="space-y-6">
                  {deepTheory.treatiseSections.map((sec, idx) => (
                    <div
                      key={sec.heading}
                      className={idx > 0 ? 'pt-5 border-t space-y-2' : 'space-y-2'}
                      style={{ borderColor: palette.border }}
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className="font-mono text-[11px] tabular-nums shrink-0"
                          style={{ color: primaryColor }}
                        >
                          I{idx === 0 ? '' : idx === 1 ? 'I' : 'II'}.
                        </span>
                        <h4
                          className="font-serif text-xl font-semibold leading-snug"
                          style={{ color: palette.textPrimary }}
                        >
                          {sec.heading}
                        </h4>
                      </div>
                      <p
                        className="text-[15px] leading-[1.82]"
                        style={{ color: palette.textSecondary }}
                      >
                        {sec.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 2. Core Theoretical Distinctions & Conceptual Pairs */}
              <section
                id="theory-sec-distinctions"
                aria-labelledby="distinctions-heading"
                data-testid="theory-distinctions-section"
                className="space-y-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3
                    id="distinctions-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Core Theoretical Distinctions ({deepTheory.conceptualDistinctions.length})
                  </h3>
                  <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                    Conceptual Tensions
                  </span>
                </div>

                <div className="space-y-3">
                  {deepTheory.conceptualDistinctions.map((dist, idx) => (
                    <article
                      key={`${dist.leftTerm}-${dist.rightTerm}`}
                      className="border p-4 sm:p-5 space-y-3"
                      style={{
                        borderColor: palette.border,
                        backgroundColor: palette.surfaceElevatedBg,
                      }}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span
                            className="font-serif text-lg font-semibold"
                            style={{ color: palette.textPrimary }}
                          >
                            {dist.leftTerm}
                          </span>
                          <span
                            className="font-mono text-xs"
                            style={{ color: primaryColor }}
                            aria-hidden="true"
                          >
                            ↔
                          </span>
                          <span
                            className="font-serif text-lg font-semibold"
                            style={{ color: palette.textPrimary }}
                          >
                            {dist.rightTerm}
                          </span>
                        </div>
                        <span
                          className="font-mono text-[10px] tabular-nums"
                          style={{ color: palette.textMuted }}
                        >
                          PAIR 0{idx + 1}
                        </span>
                      </div>
                      <p
                        className="text-sm leading-[1.76]"
                        style={{ color: palette.textSecondary }}
                      >
                        {dist.tension}
                      </p>
                      <div
                        className="pt-2.5 border-t text-xs leading-[1.72]"
                        style={{ borderColor: palette.border, color: palette.textPrimary }}
                      >
                        <span
                          className="font-mono text-[10px] uppercase tracking-wider mr-1.5"
                          style={{ color: primaryColor }}
                        >
                          Close-Reading Payoff:
                        </span>
                        {dist.literaryPayoff}
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* 3. Genre & Literary Form Matrix */}
              <section
                id="theory-sec-genres"
                aria-labelledby="genres-heading"
                data-testid="theory-genres-section"
                className="space-y-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3
                    id="genres-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Genre &amp; Literary Form Matrix ({deepTheory.genreApplications.length})
                  </h3>
                  <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                    Across Four Media
                  </span>
                </div>

                <div className="space-y-3">
                  {deepTheory.genreApplications.map((app, idx) => (
                    <article
                      key={app.genre}
                      className="border p-4 sm:p-5 space-y-2.5"
                      style={{
                        borderColor: palette.border,
                        backgroundColor: palette.surfaceBg,
                      }}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h4
                          className="font-serif text-lg font-semibold leading-snug"
                          style={{ color: palette.textPrimary }}
                        >
                          {app.genre}
                        </h4>
                        <span
                          className="font-mono text-[10px] tabular-nums shrink-0"
                          style={{ color: primaryColor }}
                        >
                          0{idx + 1} / 04
                        </span>
                      </div>
                      <p
                        className="font-mono text-[11px] leading-relaxed"
                        style={{ color: primaryColor }}
                      >
                        Focus: {app.focus}
                      </p>
                      <p
                        className="text-sm leading-[1.78]"
                        style={{ color: palette.textSecondary }}
                      >
                        {app.analysis}
                      </p>
                      <div
                        className="pt-2.5 border-t text-xs leading-[1.7]"
                        style={{ borderColor: palette.border, color: palette.textPrimary }}
                      >
                        <span
                          className="font-mono text-[10px] uppercase tracking-wider mr-1.5"
                          style={{ color: palette.textMuted }}
                        >
                          Canonical Example:
                        </span>
                        {app.canonicalExample}
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* Interactive Analytical Mechanisms & Critical Moves */}
              <section
                id="theory-sec-mechanisms"
                aria-labelledby="mechanisms-heading"
                data-testid="theory-mechanisms-section"
                className="space-y-3"
              >
                <div>
                  <h3
                    id="mechanisms-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Analytical Mechanisms &amp; Critical Moves ({deepTheory.mechanisms.length})
                  </h3>
                  <p className="mt-1 text-xs" style={{ color: palette.textMuted }}>
                    Select any mechanism to inspect its conceptual logic, textual execution, and critical blind spot.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {deepTheory.mechanisms.map((mech, idx) => {
                    const isOpen = activeMechanismIdx === idx;
                    return (
                      <div
                        key={mech.name}
                        className="border transition-colors"
                        style={{
                          borderColor: isOpen ? primaryColor : palette.border,
                          backgroundColor: isOpen ? palette.surfaceElevatedBg : palette.surfaceBg,
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveMechanismIdx(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          data-testid={`mechanism-toggle-${idx}`}
                          className="w-full text-left p-4 flex items-start justify-between gap-3 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <span
                              className="font-serif text-lg font-semibold leading-snug block"
                              style={{ color: palette.textPrimary }}
                            >
                              {mech.name}
                            </span>
                            <span
                              className="mt-1 block font-mono text-[11px] leading-relaxed"
                              style={{ color: primaryColor }}
                            >
                              {mech.formula}
                            </span>
                          </div>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 mt-1 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            style={{ color: palette.textMuted }}
                            aria-hidden="true"
                          />
                        </button>

                        {isOpen && (
                          <div
                            className="px-4 pb-4 pt-3 border-t space-y-3"
                            style={{ borderColor: palette.border }}
                          >
                            <div>
                              <p
                                className="font-mono text-[10px] uppercase tracking-widest mb-1"
                                style={{ color: palette.textMuted }}
                              >
                                How to Apply to a Text
                              </p>
                              <p
                                className="text-sm leading-[1.76]"
                                style={{ color: palette.textPrimary }}
                              >
                                {mech.textualApplication}
                              </p>
                            </div>
                            <div
                              className="pt-2.5 border-t"
                              style={{ borderColor: palette.border }}
                            >
                              <p
                                className="font-mono text-[10px] uppercase tracking-widest mb-1"
                                style={{ color: palette.relationColors.ruptures }}
                              >
                                Methodological Blind Spot &amp; Limit
                              </p>
                              <p
                                className="text-xs leading-[1.74]"
                                style={{ color: palette.textSecondary }}
                              >
                                {mech.blindSpot}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* 4. Evolution of the Theory Across Time */}
              <section
                id="theory-sec-evolution"
                aria-labelledby="evolution-heading"
                data-testid="theory-evolution-section"
                className="space-y-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3
                    id="evolution-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Evolution of the Theory Across Time
                  </h3>
                  <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                    3 Phases
                  </span>
                </div>

                <ol
                  className="border divide-y"
                  style={{ borderColor: palette.border, backgroundColor: palette.surfaceElevatedBg }}
                >
                  {deepTheory.theoreticalEvolution.map((phase, idx) => (
                    <li
                      key={phase.phase}
                      className="p-4 sm:p-5 space-y-2"
                      style={{ borderColor: palette.border }}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2.5">
                          <span
                            className="font-mono text-xs tabular-nums"
                            style={{ color: primaryColor }}
                          >
                            0{idx + 1}
                          </span>
                          <h4
                            className="font-serif text-lg font-semibold leading-snug"
                            style={{ color: palette.textPrimary }}
                          >
                            {phase.phase}
                          </h4>
                        </div>
                        <span
                          className="font-mono text-[10px] uppercase tracking-wider"
                          style={{ color: palette.textMuted }}
                        >
                          {phase.period}
                        </span>
                      </div>
                      <p
                        className="text-sm leading-[1.76]"
                        style={{ color: palette.textPrimary }}
                      >
                        {phase.centralShift}
                      </p>
                      <p
                        className="pt-2 border-t text-xs leading-[1.72]"
                        style={{ borderColor: palette.border, color: palette.textSecondary }}
                      >
                        <span
                          className="font-mono text-[10px] uppercase tracking-wider mr-1.5"
                          style={{ color: primaryColor }}
                        >
                          Impact on Criticism:
                        </span>
                        {phase.impactOnCriticism}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Position Across Five Canonical Theoretical Polarities */}
              <section
                id="theory-sec-polarities"
                aria-labelledby="polarities-heading"
                data-testid="theory-polarities-section"
                className="space-y-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3
                    id="polarities-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Position Across Five Theoretical Polarities
                  </h3>
                  <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                    Comparative Coordinates
                  </span>
                </div>

                <dl
                  className="border divide-y"
                  style={{ borderColor: palette.border, backgroundColor: palette.surfaceBg }}
                >
                  {deepTheory.polarities.map((pol) => (
                    <div
                      key={pol.axis}
                      className="p-4 space-y-1.5"
                      style={{ borderColor: palette.border }}
                    >
                      <dt
                        className="font-mono text-[11px] uppercase tracking-wider"
                        style={{ color: primaryColor }}
                      >
                        {pol.axis}
                      </dt>
                      <dd
                        className="text-sm leading-[1.75]"
                        style={{ color: palette.textPrimary }}
                      >
                        {pol.stance}
                      </dd>
                      <dd
                        className="text-xs italic leading-relaxed"
                        style={{ color: palette.textMuted }}
                      >
                        {pol.contrast}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              {/* 5. Cross-Thinker Theoretical Dialogues */}
              <section
                id="theory-sec-dialogues"
                aria-labelledby="dialogues-heading"
                data-testid="theory-dialogues-section"
                className="space-y-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3
                    id="dialogues-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Cross-Thinker Theoretical Dialogues ({deepTheory.theoreticalDialogues.length})
                  </h3>
                  <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                    Comparative Encounters
                  </span>
                </div>

                <div className="space-y-3">
                  {deepTheory.theoreticalDialogues.map((dlg) => (
                    <article
                      key={dlg.interlocutorId}
                      className="border p-4 sm:p-5 space-y-3"
                      style={{
                        borderColor: palette.border,
                        backgroundColor: palette.surfaceElevatedBg,
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b" style={{ borderColor: palette.border }}>
                        <div>
                          <span
                            className="font-mono text-[10px] uppercase tracking-widest block"
                            style={{ color: palette.textMuted }}
                          >
                            In Dialogue With
                          </span>
                          <h4
                            className="font-serif text-lg font-semibold leading-snug"
                            style={{ color: palette.textPrimary }}
                          >
                            {dlg.interlocutorName}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectTheorist(dlg.interlocutorId)}
                          data-testid={`dialogue-jump-${dlg.interlocutorId}`}
                          className="px-2.5 py-1.5 border font-mono text-[10px] uppercase tracking-wider whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                          style={{
                            borderColor: primaryColor,
                            backgroundColor: palette.surfaceBg,
                            color: palette.textPrimary,
                          }}
                        >
                          <span>Open Thinker</span>
                          <ArrowDownRight className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="space-y-2.5 text-sm leading-[1.74]">
                        <div>
                          <span
                            className="font-mono text-[10px] uppercase tracking-wider block mb-0.5"
                            style={{ color: palette.relationColors.extends }}
                          >
                            Point of Convergence
                          </span>
                          <p style={{ color: palette.textPrimary }}>{dlg.pointOfConvergence}</p>
                        </div>
                        <div className="pt-2 border-t" style={{ borderColor: palette.border }}>
                          <span
                            className="font-mono text-[10px] uppercase tracking-wider block mb-0.5"
                            style={{ color: palette.relationColors.ruptures }}
                          >
                            Point of Rupture
                          </span>
                          <p style={{ color: palette.textSecondary }}>{dlg.pointOfRupture}</p>
                        </div>
                        <div className="pt-2 border-t" style={{ borderColor: palette.border }}>
                          <span
                            className="font-mono text-[10px] uppercase tracking-wider block mb-0.5"
                            style={{ color: primaryColor }}
                          >
                            Analytical Stakes
                          </span>
                          <p className="text-xs leading-[1.72]" style={{ color: palette.textSecondary }}>
                            {dlg.analyticalStakes}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* 6. Field Guide: Five Textual Signals to Hunt For on the Page */}
              <section
                id="theory-sec-markers"
                aria-labelledby="markers-heading"
                data-testid="theory-markers-section"
                className="space-y-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3
                    id="markers-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Field Guide · Textual Signals to Hunt For ({deepTheory.textualMarkers.length})
                  </h3>
                  <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                    Close-Reading Radar
                  </span>
                </div>

                <ol
                  className="border divide-y"
                  style={{ borderColor: palette.border, backgroundColor: palette.surfaceBg }}
                >
                  {deepTheory.textualMarkers.map((mk, idx) => (
                    <li
                      key={mk.marker}
                      className="p-4 space-y-2"
                      style={{ borderColor: palette.border }}
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className="font-mono text-xs tabular-nums shrink-0"
                          style={{ color: primaryColor }}
                        >
                          0{idx + 1}
                        </span>
                        <h4
                          className="font-serif text-base font-semibold leading-snug"
                          style={{ color: palette.textPrimary }}
                        >
                          {mk.marker}
                        </h4>
                      </div>
                      <p
                        className="text-sm leading-[1.74]"
                        style={{ color: palette.textSecondary }}
                      >
                        <span
                          className="font-mono text-[10px] uppercase tracking-wider mr-1.5"
                          style={{ color: palette.textMuted }}
                        >
                          Signals:
                        </span>
                        {mk.whatItSignals}
                      </p>
                      <p
                        className="text-xs leading-[1.72]"
                        style={{ color: palette.textPrimary }}
                      >
                        <span
                          className="font-mono text-[10px] uppercase tracking-wider mr-1.5"
                          style={{ color: primaryColor }}
                        >
                          Analytical Move:
                        </span>
                        {mk.analyticalMove}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Worked Literary Case Study */}
              <section
                id="theory-sec-casestudy"
                aria-labelledby="case-study-heading"
                className="border p-5 sm:p-6 space-y-4"
                style={{
                  borderColor: palette.borderStrong,
                  backgroundColor: palette.surfaceElevatedBg,
                }}
              >
                <div className="space-y-1">
                  <p
                    className="text-[10px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Worked Literary Case Study · Theory Applied to a Canonical Text
                  </p>
                  <h3
                    id="case-study-heading"
                    className="font-serif text-2xl font-semibold leading-snug"
                    style={{ color: palette.textPrimary }}
                  >
                    <em>{monograph.caseStudy.textTitle}</em>
                  </h3>
                  <p className="text-xs font-mono" style={{ color: palette.textMuted }}>
                    {monograph.caseStudy.authorAndContext}
                  </p>
                </div>

                <div
                  className="py-3 px-4 border-y"
                  style={{ borderColor: palette.border, backgroundColor: palette.surfaceBg }}
                >
                  <p
                    className="text-[10px] font-mono uppercase tracking-widest mb-1"
                    style={{ color: palette.textMuted }}
                  >
                    Interpretive Thesis
                  </p>
                  <p
                    className="font-serif text-base sm:text-lg leading-snug"
                    style={{ color: palette.textPrimary }}
                  >
                    {monograph.caseStudy.thesis}
                  </p>
                </div>

                <div className="space-y-3">
                  <p
                    className="text-[10px] font-mono uppercase tracking-widest"
                    style={{ color: palette.textMuted }}
                  >
                    Step-by-Step Close Reading
                  </p>
                  <ol className="space-y-3">
                    {monograph.caseStudy.closeReading.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span
                          className="font-mono text-xs tabular-nums pt-0.5 shrink-0"
                          style={{ color: primaryColor }}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className="text-sm leading-[1.76]"
                          style={{ color: palette.textPrimary }}
                        >
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="pt-3 border-t" style={{ borderColor: palette.border }}>
                  <p
                    className="text-[10px] font-mono uppercase tracking-widest mb-1"
                    style={{ color: primaryColor }}
                  >
                    Methodological Takeaway
                  </p>
                  <p className="text-sm leading-[1.75]" style={{ color: palette.textSecondary }}>
                    {monograph.caseStudy.takeaway}
                  </p>
                </div>
              </section>

              {/* Interactive Close-Reading Protocol */}
              <section
                id="theory-sec-protocol"
                aria-labelledby="practice-heading"
                className="border p-5 space-y-4"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.surfaceBg,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3
                    id="practice-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    In Practice · Reading Protocol
                  </h3>
                  <span className="font-mono text-[11px] tabular-nums" style={{ color: palette.textMuted }}>
                    Move {activePracticeStep + 1} / {deep.readingPractice.length}
                  </span>
                </div>

                <div className="space-y-2">
                  {deep.readingPractice.map((step, idx) => {
                    const selected = activePracticeStep === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActivePracticeStep(idx)}
                        className="w-full text-left p-3.5 border transition-colors cursor-pointer flex items-start gap-3"
                        style={{
                          borderColor: selected ? primaryColor : palette.border,
                          backgroundColor: selected ? palette.surfaceElevatedBg : 'transparent',
                        }}
                      >
                        <span
                          className="font-mono text-xs tabular-nums pt-0.5 shrink-0"
                          style={{ color: selected ? primaryColor : palette.textMuted }}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className="text-sm leading-relaxed"
                          style={{
                            color: selected ? palette.textPrimary : palette.textSecondary,
                          }}
                        >
                          {step}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Five Seminar Diagnostic Questions */}
              <section aria-labelledby="diagnostic-heading" className="space-y-3">
                <h3
                  id="diagnostic-heading"
                  className="text-[11px] font-mono uppercase tracking-widest"
                  style={{ color: primaryColor }}
                >
                  Five Seminar Questions to Ask Any Text
                </h3>
                <ol
                  className="border divide-y"
                  style={{ borderColor: palette.border, backgroundColor: palette.surfaceBg }}
                >
                  {monograph.diagnosticQuestions.map((question, idx) => (
                    <li
                      key={idx}
                      className="px-4 py-3.5 flex items-baseline gap-3"
                      style={{ borderColor: palette.border }}
                    >
                      <span
                        className="font-mono text-[11px] tabular-nums shrink-0"
                        style={{ color: primaryColor }}
                      >
                        Q{idx + 1}
                      </span>
                      <span
                        className="font-serif text-base leading-snug"
                        style={{ color: palette.textPrimary }}
                      >
                        {question}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Direct Bridge to APA / MLA Sources Tab */}
              <div
                className="pt-4 border-t flex items-center justify-between gap-3"
                style={{ borderColor: palette.border }}
              >
                <span className="text-xs" style={{ color: palette.textMuted }}>
                  Verify primary editions and secondary scholarship in APA or MLA format.
                </span>
                <button
                  type="button"
                  onClick={() => selectTab('sources')}
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider hover:underline underline-offset-4 shrink-0 cursor-pointer"
                  style={{ color: primaryColor }}
                >
                  <span>Inspect Sources</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* LENS 4: LEXICON & ANNOTATED WORKS */}
          {activeTab === 'lexicon' && (
            <div className="space-y-8" data-testid="monograph-section-lexicon">
              {/* Deep Conceptual Dictionary (4 Extended Concepts) */}
              <section aria-labelledby="extended-lexicon-heading" className="space-y-3">
                <div>
                  <h3
                    id="extended-lexicon-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Encyclopedic Concept Lexicon ({monograph.extendedConcepts.length})
                  </h3>
                  <p className="mt-1 text-xs" style={{ color: palette.textMuted }}>
                    Click any concept to inspect its etymology, theoretical stakes, and textual example.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {monograph.extendedConcepts.map((entry) => {
                    const isOpen = activeExtendedConcept === entry.term;
                    return (
                      <div
                        key={entry.term}
                        className="border transition-colors"
                        style={{
                          borderColor: isOpen ? primaryColor : palette.border,
                          backgroundColor: isOpen ? palette.surfaceElevatedBg : palette.surfaceBg,
                        }}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setActiveExtendedConcept(isOpen ? null : entry.term)
                          }
                          aria-expanded={isOpen}
                          className="w-full text-left p-4 flex items-start justify-between gap-3 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <span
                              className="font-serif text-xl font-semibold leading-snug block"
                              style={{ color: palette.textPrimary }}
                            >
                              {entry.term}
                            </span>
                            <span
                              className="font-mono text-[11px] block mt-0.5"
                              style={{ color: palette.textMuted }}
                            >
                              {entry.origin}
                            </span>
                          </div>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 mt-1 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            style={{ color: palette.textMuted }}
                            aria-hidden="true"
                          />
                        </button>

                        <div className="px-4 pb-4 space-y-3">
                          <p
                            className="text-sm leading-[1.75]"
                            style={{ color: palette.textPrimary }}
                          >
                            {entry.definition}
                          </p>
                          {isOpen && (
                            <div
                              className="pt-3 border-t space-y-3"
                              style={{ borderColor: palette.border }}
                            >
                              <div>
                                <p
                                  className="font-mono text-[10px] uppercase tracking-widest mb-1"
                                  style={{ color: primaryColor }}
                                >
                                  Philosophical Stakes
                                </p>
                                <p
                                  className="text-sm leading-[1.75]"
                                  style={{ color: palette.textSecondary }}
                                >
                                  {entry.philosophicalStakes}
                                </p>
                              </div>
                              <div>
                                <p
                                  className="font-mono text-[10px] uppercase tracking-widest mb-1"
                                  style={{ color: palette.textMuted }}
                                >
                                  Textual Example
                                </p>
                                <p
                                  className="text-sm leading-[1.75] italic"
                                  style={{ color: palette.textSecondary }}
                                >
                                  {entry.textualExample}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Annotated Landmark Works Dossiers */}
              <section aria-labelledby="annotated-works-heading" className="space-y-3">
                <div>
                  <h3
                    id="annotated-works-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Annotated Major Works ({monograph.annotatedWorks.length})
                  </h3>
                  <p className="mt-1 text-xs" style={{ color: palette.textMuted }}>
                    Full structural dossiers on {theorist.name}’s decisive publications.
                  </p>
                </div>

                <div className="space-y-3">
                  {monograph.annotatedWorks.map((work) => {
                    const isOpen = activeWorkTitle === work.title;
                    return (
                      <div
                        key={`${work.title}-${work.year}`}
                        className="border"
                        style={{
                          borderColor: isOpen ? primaryColor : palette.border,
                          backgroundColor: isOpen ? palette.surfaceElevatedBg : palette.surfaceBg,
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => setActiveWorkTitle(isOpen ? null : work.title)}
                          aria-expanded={isOpen}
                          className="w-full text-left p-4 flex items-baseline justify-between gap-3 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <span
                              className="font-serif italic text-xl font-semibold leading-snug"
                              style={{ color: palette.textPrimary }}
                            >
                              {work.title}
                            </span>
                            <span
                              className="block mt-0.5 text-xs"
                              style={{ color: palette.textMuted }}
                            >
                              {work.genreAndContext}
                            </span>
                          </div>
                          <span
                            className="font-mono text-xs tabular-nums shrink-0"
                            style={{ color: primaryColor }}
                          >
                            {work.year}
                          </span>
                        </button>

                        <div className="px-4 pb-4 space-y-3">
                          <p
                            className="text-sm leading-[1.75]"
                            style={{ color: palette.textPrimary }}
                          >
                            {work.centralArgument}
                          </p>
                          {isOpen && (
                            <div
                              className="pt-3 border-t space-y-3"
                              style={{ borderColor: palette.border }}
                            >
                              <div>
                                <p
                                  className="font-mono text-[10px] uppercase tracking-widest mb-1"
                                  style={{ color: primaryColor }}
                                >
                                  Key Chapters &amp; Structural Moves
                                </p>
                                <p
                                  className="text-sm leading-[1.75]"
                                  style={{ color: palette.textSecondary }}
                                >
                                  {work.keyChaptersOrMoves}
                                </p>
                              </div>
                              <div>
                                <p
                                  className="font-mono text-[10px] uppercase tracking-widest mb-1"
                                  style={{ color: palette.textMuted }}
                                >
                                  Lasting Critical Legacy
                                </p>
                                <p
                                  className="text-sm leading-[1.75]"
                                  style={{ color: palette.textSecondary }}
                                >
                                  {work.lastingLegacy}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Quick-Reference Core Vocabulary & Full Works Index */}
              <section aria-labelledby="core-terms-heading" className="space-y-3">
                <h3
                  id="core-terms-heading"
                  className="text-[11px] font-mono uppercase tracking-widest"
                  style={{ color: palette.textMuted }}
                >
                  Additional Key Terms ({theorist.concepts.length})
                </h3>
                <div
                  className="border divide-y"
                  style={{ borderColor: palette.border, backgroundColor: palette.surfaceBg }}
                >
                  {theorist.concepts.map((concept) => {
                    const isOpen = activeCoreConcept === concept.term;
                    const expansion = deep.conceptExpansions[concept.term];
                    return (
                      <div key={concept.term} style={{ borderColor: palette.border }}>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveCoreConcept(isOpen ? null : concept.term)
                          }
                          aria-expanded={isOpen}
                          className="w-full text-left px-4 py-3 flex items-center justify-between gap-2 cursor-pointer"
                        >
                          <span
                            className="font-serif text-lg font-medium"
                            style={{ color: palette.textPrimary }}
                          >
                            {concept.term}
                          </span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            style={{ color: palette.textMuted }}
                            aria-hidden="true"
                          />
                        </button>
                        <div className="px-4 pb-3.5">
                          <p className="text-xs leading-relaxed" style={{ color: palette.textSecondary }}>
                            {concept.gloss}
                          </p>
                          {isOpen && expansion && (
                            <p
                              className="mt-2 pt-2 border-t text-xs leading-[1.72]"
                              style={{
                                borderColor: palette.border,
                                color: palette.textPrimary,
                              }}
                            >
                              {expansion}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {/* LENS 5: DEBATES, CRITIQUES & 21ST-CENTURY RELEVANCE */}
          {activeTab === 'debates' && (
            <div className="space-y-7" data-testid="monograph-section-debates">
              {/* Rival Critiques & Blind Spots */}
              <section aria-labelledby="critiques-heading" className="space-y-3">
                <div className="flex items-center gap-2 pb-2 border-b" style={{ borderColor: palette.border }}>
                  <Scale className="w-3.5 h-3.5" style={{ color: primaryColor }} aria-hidden="true" />
                  <h3
                    id="critiques-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Major Critiques &amp; Counter-Arguments ({monograph.critiques.length})
                  </h3>
                </div>

                <div className="space-y-3.5">
                  {monograph.critiques.map((critique, idx) => (
                    <div
                      key={`${critique.tradition}-${idx}`}
                      className="border p-5 space-y-2"
                      style={{
                        borderColor: palette.border,
                        backgroundColor: palette.surfaceBg,
                      }}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4
                          className="font-serif text-xl font-semibold"
                          style={{ color: palette.textPrimary }}
                        >
                          {critique.tradition}
                        </h4>
                        <span
                          className="font-mono text-[11px]"
                          style={{ color: primaryColor }}
                        >
                          {critique.critics}
                        </span>
                      </div>
                      <p
                        className="text-sm leading-[1.78]"
                        style={{ color: palette.textSecondary }}
                      >
                        {critique.argument}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Famous Intellectual Debates & Polemics */}
              <section
                aria-labelledby="famous-debates-heading"
                className="border p-5 space-y-2.5"
                style={{
                  borderColor: palette.borderStrong,
                  backgroundColor: palette.surfaceElevatedBg,
                }}
              >
                <h3
                  id="famous-debates-heading"
                  className="text-[11px] font-mono uppercase tracking-widest"
                  style={{ color: primaryColor }}
                >
                  Landmark Debates &amp; Intellectual Controversies
                </h3>
                <p
                  className="text-[15px] leading-[1.82]"
                  style={{ color: palette.textPrimary }}
                >
                  {monograph.famousDebates}
                </p>
              </section>

              {/* Contemporary 21st-Century Relevance */}
              <section
                aria-labelledby="contemporary-heading"
                className="border p-5 space-y-2.5"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.surfaceBg,
                }}
              >
                <h3
                  id="contemporary-heading"
                  className="text-[11px] font-mono uppercase tracking-widest"
                  style={{ color: primaryColor }}
                >
                  Why {theorist.name} Matters Today
                </h3>
                <p
                  className="text-[15px] leading-[1.82]"
                  style={{ color: palette.textSecondary }}
                >
                  {monograph.contemporaryRelevance}
                </p>
              </section>
            </div>
          )}

          {/* LENS 6: LINEAGE GENEALOGY & SIDE-BY-SIDE COMPARISON LAB */}
          {activeTab === 'lineage' && (
            <div className="space-y-8" data-testid="monograph-section-lineage">
              {/* Upstream & Downstream Genealogy */}
              <div className="space-y-5">
                <p className="text-sm leading-relaxed" style={{ color: palette.textSecondary }}>
                  Click any connected thinker to glide the live canvas on the left directly to
                  them and load their monograph here, or compare them side-by-side below.
                </p>

                <div className="grid grid-cols-1 gap-5">
                  {/* Upstream */}
                  <section>
                    <h3
                      className="text-[11px] font-mono uppercase tracking-widest mb-3"
                      style={{ color: palette.textMuted }}
                    >
                      Inherits &amp; Responds To ({ancestors.length})
                    </h3>
                    {ancestors.length === 0 ? (
                      <p
                        className="p-4 border text-sm"
                        style={{
                          borderColor: palette.border,
                          color: palette.textMuted,
                        }}
                      >
                        Foundational anchor at the opening of the timeline.
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {ancestors.map((edge) => {
                          const relColor = palette.relationColors[edge.relation];
                          return (
                            <div
                              key={`${edge.sourceId}-${edge.targetId}`}
                              className="border p-4"
                              style={{
                                borderColor: palette.border,
                                backgroundColor: palette.surfaceBg,
                              }}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={() => onSelectTheorist(edge.sourceId)}
                                  className="inline-flex items-center gap-1.5 font-serif text-xl font-semibold hover:underline underline-offset-4 cursor-pointer"
                                  style={{ color: palette.textPrimary }}
                                >
                                  <ArrowUpLeft
                                    className="w-4 h-4 shrink-0"
                                    style={{ color: relColor }}
                                    aria-hidden="true"
                                  />
                                  <span>{edge.sourceName}</span>
                                </button>
                                <span
                                  className="font-mono text-[10px] uppercase tracking-wider whitespace-nowrap"
                                  style={{ color: relColor }}
                                >
                                  {RELATION_LABEL[edge.relation]}
                                </span>
                              </div>
                              <p
                                className="mt-1.5 text-sm leading-relaxed"
                                style={{ color: palette.textSecondary }}
                              >
                                {edge.note}
                              </p>
                              <div className="mt-2.5 flex items-center gap-4 text-xs">
                                <button
                                  type="button"
                                  onClick={() => onSelectTheorist(edge.sourceId)}
                                  className="font-medium hover:underline underline-offset-4 cursor-pointer"
                                  style={{ color: palette.accent }}
                                >
                                  Open {edge.sourceName}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setCompareTargetId(edge.sourceId);
                                    compareSectionRef.current?.scrollIntoView({
                                      behavior: 'smooth',
                                    });
                                  }}
                                  className="font-medium hover:underline underline-offset-4 cursor-pointer"
                                  style={{ color: palette.textMuted }}
                                >
                                  Compare below
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </section>

                  {/* Downstream */}
                  <section>
                    <h3
                      className="text-[11px] font-mono uppercase tracking-widest mb-3"
                      style={{ color: palette.textMuted }}
                    >
                      Sparks &amp; Provokes Later ({descendants.length})
                    </h3>
                    {descendants.length === 0 ? (
                      <p
                        className="p-4 border text-sm"
                        style={{
                          borderColor: palette.border,
                          color: palette.textMuted,
                        }}
                      >
                        Contemporary horizon—still actively reshaping literary criticism today.
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {descendants.map((edge) => {
                          const relColor = palette.relationColors[edge.relation];
                          return (
                            <div
                              key={`${edge.sourceId}-${edge.targetId}`}
                              className="border p-4"
                              style={{
                                borderColor: palette.border,
                                backgroundColor: palette.surfaceBg,
                              }}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={() => onSelectTheorist(edge.targetId)}
                                  className="inline-flex items-center gap-1.5 font-serif text-xl font-semibold hover:underline underline-offset-4 cursor-pointer"
                                  style={{ color: palette.textPrimary }}
                                >
                                  <ArrowDownRight
                                    className="w-4 h-4 shrink-0"
                                    style={{ color: relColor }}
                                    aria-hidden="true"
                                  />
                                  <span>{edge.targetName}</span>
                                </button>
                                <span
                                  className="font-mono text-[10px] uppercase tracking-wider whitespace-nowrap"
                                  style={{ color: relColor }}
                                >
                                  {RELATION_DESCENDANT_LABEL[edge.relation]}
                                </span>
                              </div>
                              <p
                                className="mt-1.5 text-sm leading-relaxed"
                                style={{ color: palette.textSecondary }}
                              >
                                {edge.note}
                              </p>
                              <div className="mt-2.5 flex items-center gap-4 text-xs">
                                <button
                                  type="button"
                                  onClick={() => onSelectTheorist(edge.targetId)}
                                  className="font-medium hover:underline underline-offset-4 cursor-pointer"
                                  style={{ color: palette.accent }}
                                >
                                  Open {edge.targetName}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setCompareTargetId(edge.targetId);
                                    compareSectionRef.current?.scrollIntoView({
                                      behavior: 'smooth',
                                    });
                                  }}
                                  className="font-medium hover:underline underline-offset-4 cursor-pointer"
                                  style={{ color: palette.textMuted }}
                                >
                                  Compare below
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </section>
                </div>
              </div>

              {/* Built-In Side-by-Side Comparison Lab */}
              <section
                ref={compareSectionRef}
                aria-labelledby="compare-lab-heading"
                className="pt-6 border-t space-y-4"
                style={{ borderColor: palette.borderStrong }}
              >
                <div className="flex items-center gap-2">
                  <ArrowLeftRight
                    className="w-4 h-4"
                    style={{ color: primaryColor }}
                    aria-hidden="true"
                  />
                  <h3
                    id="compare-lab-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Side-by-Side Comparison Lab
                  </h3>
                </div>

                {/* Interlocutor Selector */}
                <div
                  className="p-4 border space-y-3"
                  style={{
                    borderColor: palette.border,
                    backgroundColor: palette.surfaceElevatedBg,
                  }}
                >
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <span
                      className="font-mono text-[10px] uppercase tracking-wider mr-1"
                      style={{ color: palette.textMuted }}
                    >
                      Suggested:
                    </span>
                    {suggestedInterlocutors.map((t) => {
                      const active = t.id === compareTargetId;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setCompareTargetId(t.id)}
                          className="px-2.5 py-1 border text-xs font-medium transition-colors cursor-pointer"
                          style={{
                            borderColor: active ? primaryColor : palette.border,
                            backgroundColor: active ? palette.surfaceBg : 'transparent',
                            color: active ? palette.textPrimary : palette.textSecondary,
                          }}
                        >
                          {t.name}
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label htmlFor="compare-theorist-select" className="sr-only">
                      Choose any theorist to compare with {theorist.name}
                    </label>
                    <select
                      id="compare-theorist-select"
                      value={compareTargetId}
                      onChange={(e) => setCompareTargetId(e.target.value)}
                      className="w-full px-3 py-2 min-h-[36px] text-xs border focus:outline-none cursor-pointer"
                      style={{
                        backgroundColor: palette.surfaceBg,
                        borderColor: palette.borderStrong,
                        color: palette.textPrimary,
                      }}
                    >
                      {sortedTheorists
                        .filter((t) => t.id !== theorist.id)
                        .map((t) => (
                          <option key={t.id} value={t.id}>
                            Compare with {t.name} ({t.lifespan})
                          </option>
                        ))}
                    </select>
                  </div>
                </div>

                {comparison && compareDeep && compareMonograph && (
                  <div className="space-y-4" data-testid="comparison-view">
                    <div
                      className="p-4 border space-y-2.5"
                      style={{ borderColor: palette.border, backgroundColor: palette.surfaceBg }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span
                          className="font-mono text-[11px] uppercase tracking-wider"
                          style={{ color: palette.textMuted }}
                        >
                          Intellectual Bridge · {comparison.yearDelta} years apart
                        </span>
                        <div className="flex flex-wrap items-center gap-2.5">
                          {comparison.sharedThreads.length > 0 ? (
                            comparison.sharedThreads.map((thId) => {
                              const th = THREADS.find((item) => item.id === thId);
                              if (!th) return null;
                              return (
                                <span
                                  key={thId}
                                  className="inline-flex items-center gap-1.5 font-medium"
                                  style={{ color: palette.threadColors[thId] }}
                                >
                                  <span
                                    aria-hidden="true"
                                    className="w-2.5 h-[2px]"
                                    style={{ backgroundColor: palette.threadColors[thId] }}
                                  />
                                  <span>{th.shortName}</span>
                                </span>
                              );
                            })
                          ) : (
                            <span style={{ color: palette.textMuted }}>
                              Cross-thread counterpoint
                            </span>
                          )}
                        </div>
                      </div>

                      {comparison.directEdges.length > 0 ? (
                        comparison.directEdges.map((edge) => (
                          <p
                            key={`${edge.sourceId}-${edge.targetId}`}
                            className="text-sm leading-relaxed"
                            style={{ color: palette.textPrimary }}
                          >
                            <strong style={{ color: palette.relationColors[edge.relation] }}>
                              {edge.targetName} {RELATION_LABEL[edge.relation].toLowerCase()}{' '}
                              {edge.sourceName}:
                            </strong>{' '}
                            {edge.note}
                          </p>
                        ))
                      ) : (
                        <p className="text-sm leading-relaxed" style={{ color: palette.textSecondary }}>
                          Placing{' '}
                          <strong style={{ color: palette.textPrimary }}>
                            {comparison.first.name}
                          </strong>{' '}
                          beside{' '}
                          <strong style={{ color: palette.textPrimary }}>
                            {comparison.second.name}
                          </strong>{' '}
                          reveals how literary theory re-imagines ontology, language, and reading across eras.
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      {[
                        { t: comparison.first, d: deep, m: monograph },
                        { t: comparison.second, d: compareDeep, m: compareMonograph },
                      ].map(({ t, d, m }) => {
                        const colAccent = palette.threadColors[t.threads[0]];
                        return (
                          <div
                            key={t.id}
                            className="border p-4 sm:p-5 space-y-3.5"
                            style={{
                              borderColor: palette.border,
                              backgroundColor: palette.surfaceBg,
                            }}
                          >
                            <div
                              className="pb-2.5 border-b flex items-center justify-between gap-2"
                              style={{ borderColor: palette.border }}
                            >
                              <div>
                                <h4
                                  className="font-serif text-xl font-semibold"
                                  style={{ color: palette.textPrimary }}
                                >
                                  {t.name}
                                </h4>
                                <p className="text-xs font-mono" style={{ color: palette.textMuted }}>
                                  {t.lifespan} · {t.movement}
                                </p>
                              </div>
                              {t.id !== theorist.id && (
                                <button
                                  type="button"
                                  onClick={() => onSelectTheorist(t.id)}
                                  className="text-xs font-medium hover:underline underline-offset-4 cursor-pointer shrink-0"
                                  style={{ color: colAccent }}
                                >
                                  Focus
                                </button>
                              )}
                            </div>

                            <div>
                              <p
                                className="text-[10px] font-mono uppercase tracking-widest"
                                style={{ color: colAccent }}
                              >
                                Central Question
                              </p>
                              <p
                                className="mt-1 font-serif text-base leading-snug"
                                style={{ color: palette.textPrimary }}
                              >
                                {t.coreQuestion}
                              </p>
                            </div>

                            <div>
                              <p
                                className="text-[10px] font-mono uppercase tracking-widest"
                                style={{ color: palette.textMuted }}
                              >
                                Ontology &amp; Reality
                              </p>
                              <p
                                className="mt-1 text-xs leading-relaxed"
                                style={{ color: palette.textSecondary }}
                              >
                                {m.philosophicalPillars.ontologyAndReality}
                              </p>
                            </div>

                            <div>
                              <p
                                className="text-[10px] font-mono uppercase tracking-widest"
                                style={{ color: palette.textMuted }}
                              >
                                Reading Method
                              </p>
                              <p
                                className="mt-1 text-xs leading-relaxed"
                                style={{ color: palette.textSecondary }}
                              >
                                {d.readingPractice[0]}
                              </p>
                            </div>

                            <div>
                              <p
                                className="text-[10px] font-mono uppercase tracking-widest"
                                style={{ color: palette.textMuted }}
                              >
                                Signature Works
                              </p>
                              <p
                                className="mt-1 font-serif italic text-sm"
                                style={{ color: palette.textPrimary }}
                              >
                                {t.majorWorks.map((w) => `${w.title} (${w.year})`).join(' · ')}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </section>
            </div>
          )}

          {/* LENS 7 (RIGHTMOST): SOURCES & CITATIONS (APA 7th / MLA 9th Bibliography) */}
          {activeTab === 'sources' && (
            <div className="space-y-7" data-testid="monograph-section-sources">
              {/* Citation Style Switcher & Copy All Toolbar */}
              <div
                className="border p-4 flex flex-wrap items-center justify-between gap-3"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.surfaceElevatedBg,
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="font-mono text-[10px] uppercase tracking-widest"
                    style={{ color: palette.textMuted }}
                  >
                    Citation Style
                  </span>
                  <div
                    role="group"
                    aria-label="Citation format switcher"
                    className="inline-flex border"
                    style={{ borderColor: palette.borderStrong }}
                  >
                    <button
                      type="button"
                      data-testid="citation-format-apa"
                      aria-pressed={citationFormat === 'apa'}
                      onClick={() => setCitationFormat('apa')}
                      className="px-3 py-1.5 min-h-[32px] text-xs font-mono transition-colors whitespace-nowrap cursor-pointer"
                      style={{
                        backgroundColor:
                          citationFormat === 'apa' ? primaryColor : 'transparent',
                        color:
                          citationFormat === 'apa'
                            ? themeMode === 'light'
                              ? '#ffffff'
                              : '#0b0a09'
                            : palette.textSecondary,
                      }}
                    >
                      APA 7th
                    </button>
                    <button
                      type="button"
                      data-testid="citation-format-mla"
                      aria-pressed={citationFormat === 'mla'}
                      onClick={() => setCitationFormat('mla')}
                      className="px-3 py-1.5 min-h-[32px] text-xs font-mono border-l transition-colors whitespace-nowrap cursor-pointer"
                      style={{
                        borderColor: palette.borderStrong,
                        backgroundColor:
                          citationFormat === 'mla' ? primaryColor : 'transparent',
                        color:
                          citationFormat === 'mla'
                            ? themeMode === 'light'
                              ? '#ffffff'
                              : '#0b0a09'
                            : palette.textSecondary,
                      }}
                    >
                      MLA 9th
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  data-testid="copy-all-citations-btn"
                  onClick={() =>
                    handleCopyText(
                      'all-sources',
                      formatBibliographyText(
                        [...bibliography.primary, ...bibliography.secondary],
                        citationFormat
                      )
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[32px] text-xs font-mono border transition-colors whitespace-nowrap cursor-pointer"
                  style={{
                    borderColor: copiedId === 'all-sources' ? primaryColor : palette.border,
                    backgroundColor: palette.surfaceBg,
                    color: copiedId === 'all-sources' ? primaryColor : palette.textPrimary,
                  }}
                >
                  {copiedId === 'all-sources' ? (
                    <>
                      <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Copied {citationFormat.toUpperCase()} List</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Copy All ({totalSourcesCount})</span>
                    </>
                  )}
                </button>
              </div>

              {/* Section 1: Primary Editions & Canonical Texts */}
              <section aria-labelledby="primary-sources-heading" className="space-y-3">
                <div className="flex items-baseline justify-between gap-2 pb-2 border-b" style={{ borderColor: palette.border }}>
                  <h3
                    id="primary-sources-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Primary Editions &amp; Canonical Works ({bibliography.primary.length})
                  </h3>
                  <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                    {citationFormat === 'apa' ? 'APA 7th Edition' : 'MLA 9th Edition'}
                  </span>
                </div>

                <ul className="space-y-3" data-testid="primary-sources-list">
                  {bibliography.primary.map((source) => {
                    const formatted = formatCitation(source, citationFormat);
                    const isCopied = copiedId === source.id;
                    return (
                      <li
                        key={source.id}
                        className="border p-4 sm:p-5 space-y-2.5"
                        style={{
                          borderColor: palette.border,
                          backgroundColor: palette.surfaceBg,
                        }}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p
                            className="pl-6 -indent-6 font-serif text-[15px] leading-[1.72]"
                            style={{ color: palette.textPrimary }}
                          >
                            {formatted.segments.map((seg, i) =>
                              seg.italic ? (
                                <em key={i}>{seg.text}</em>
                              ) : (
                                <span key={i}>{seg.text}</span>
                              )
                            )}
                          </p>
                          <button
                            type="button"
                            data-testid={`copy-citation-${source.id}`}
                            onClick={() => handleCopyText(source.id, formatted.plainText)}
                            aria-label={`Copy ${citationFormat.toUpperCase()} citation for ${source.title}`}
                            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-mono border shrink-0 transition-colors whitespace-nowrap cursor-pointer"
                            style={{
                              borderColor: isCopied ? primaryColor : palette.border,
                              color: isCopied ? primaryColor : palette.textSecondary,
                              backgroundColor: palette.surfaceElevatedBg,
                            }}
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3 shrink-0" aria-hidden="true" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <p
                          className="pt-2.5 border-t text-xs leading-relaxed"
                          style={{
                            borderColor: palette.border,
                            color: palette.textSecondary,
                          }}
                        >
                          {source.annotation}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </section>

              {/* Section 2: Secondary Scholarship & Academic Reference Works */}
              <section aria-labelledby="secondary-sources-heading" className="space-y-3">
                <div className="flex items-baseline justify-between gap-2 pb-2 border-b" style={{ borderColor: palette.border }}>
                  <h3
                    id="secondary-sources-heading"
                    className="text-[11px] font-mono uppercase tracking-widest"
                    style={{ color: primaryColor }}
                  >
                    Secondary Scholarship &amp; Reference Works ({bibliography.secondary.length})
                  </h3>
                  <span className="font-mono text-[10px]" style={{ color: palette.textMuted }}>
                    Further Reading &amp; Sources
                  </span>
                </div>

                <ul className="space-y-3" data-testid="secondary-sources-list">
                  {bibliography.secondary.map((source) => {
                    const formatted = formatCitation(source, citationFormat);
                    const isCopied = copiedId === source.id;
                    return (
                      <li
                        key={source.id}
                        className="border p-4 sm:p-5 space-y-2.5"
                        style={{
                          borderColor: palette.border,
                          backgroundColor: palette.surfaceBg,
                        }}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p
                            className="pl-6 -indent-6 font-serif text-[15px] leading-[1.72]"
                            style={{ color: palette.textPrimary }}
                          >
                            {formatted.segments.map((seg, i) =>
                              seg.italic ? (
                                <em key={i}>{seg.text}</em>
                              ) : (
                                <span key={i}>{seg.text}</span>
                              )
                            )}
                          </p>
                          <button
                            type="button"
                            data-testid={`copy-citation-${source.id}`}
                            onClick={() => handleCopyText(source.id, formatted.plainText)}
                            aria-label={`Copy ${citationFormat.toUpperCase()} citation for ${source.title}`}
                            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-mono border shrink-0 transition-colors whitespace-nowrap cursor-pointer"
                            style={{
                              borderColor: isCopied ? primaryColor : palette.border,
                              color: isCopied ? primaryColor : palette.textSecondary,
                              backgroundColor: palette.surfaceElevatedBg,
                            }}
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3 shrink-0" aria-hidden="true" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <p
                          className="pt-2.5 border-t text-xs leading-relaxed"
                          style={{
                            borderColor: palette.border,
                            color: palette.textSecondary,
                          }}
                        >
                          {source.annotation}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </section>

              {/* Provenance & Scholarly Attribution Note */}
              <section
                aria-labelledby="provenance-heading"
                className="border p-4 sm:p-5 space-y-2"
                style={{
                  borderColor: palette.border,
                  backgroundColor: palette.surfaceElevatedBg,
                }}
              >
                <h3
                  id="provenance-heading"
                  className="font-mono text-[10px] uppercase tracking-widest"
                  style={{ color: palette.textMuted }}
                >
                  Source Provenance &amp; Scholarly Attribution
                </h3>
                <p className="text-xs leading-[1.75]" style={{ color: palette.textSecondary }}>
                  {bibliography.provenanceNote}
                </p>
              </section>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
