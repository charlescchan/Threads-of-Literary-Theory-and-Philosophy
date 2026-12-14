import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CanvasHud } from './components/CanvasHud';
import { type CanvasCommand, LivingTheoryCanvas } from './components/LivingTheoryCanvas';
import { OverlayMenus } from './components/OverlayMenus';
import { PhilosophicalEncounter } from './components/PhilosophicalEncounter';
import { type ChamberTab, TheoristDossier } from './components/TheoristDossier';
import { type GuideTab, type MenuPanel, TopBar } from './components/TopBar';
import { THEORISTS } from './data/literaryTheoryData';
import type {
  DisplayMode,
  EraId,
  NucleusDomainId,
  ThemeMode,
  ThreadId,
  ThreadIllumination,
} from './types/theory';
import { toggleNucleusDomain } from './utils/nodeInteraction';
import type { NodePositionMap, Point2D } from './utils/nodeLayoutTransforms';
import { getNextThemeMode, getThemePalette } from './utils/themePalette';
import {
  clampDossierWidthPct,
  computeDraggedDossierPct,
  DEFAULT_RESET_PCT,
  derivePanelWidthMode,
  MAX_DOSSIER_PCT,
  MIN_DOSSIER_PCT,
  SPLIT_PRESET_PCT,
  WIDE_PRESET_PCT,
} from './utils/panelResize';
import {
  filterTheorists,
  getSuggestedInterlocutors,
  sortTheoristsChronologically,
} from './utils/theoryGraph';
import {
  getActiveThreadId,
  toggleAllThreads,
  toggleSingleThread,
} from './utils/threadState';

const STORAGE_MODE_KEY = 'thread-of-reading:display-mode';
const STORAGE_THEME_KEY = 'thread-of-reading:theme-mode';
const STORAGE_DOSSIER_WIDTH_KEY = 'thread-of-reading:dossier-width-pct';

function getInitialDossierWidthPct(): number {
  if (typeof window === 'undefined') return SPLIT_PRESET_PCT;
  try {
    const raw = window.localStorage.getItem(STORAGE_DOSSIER_WIDTH_KEY);
    if (raw !== null) {
      const parsed = Number.parseFloat(raw);
      if (Number.isFinite(parsed)) {
        return Math.max(MIN_DOSSIER_PCT, Math.min(MAX_DOSSIER_PCT, parsed));
      }
    }
  } catch {
    // Ignore storage restrictions
  }
  return SPLIT_PRESET_PCT;
}

function getInitialDisplayMode(): DisplayMode {
  if (typeof window === 'undefined') return 'sero';
  try {
    const saved = window.localStorage.getItem(STORAGE_MODE_KEY);
    if (saved === 'regular' || saved === 'sero' || saved === 'phone') return saved;
  } catch {
    // Ignore storage restrictions
  }
  return window.innerWidth < 768 ? 'phone' : 'sero';
}

function getInitialThemeMode(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'dark' || saved === 'light' || saved === 'colourful') return saved;
  } catch {
    // Ignore storage restrictions
  }
  return 'dark';
}

export default function App() {
  const [displayMode, setDisplayMode] = useState<DisplayMode>(getInitialDisplayMode);
  const [themeMode, setThemeMode] = useState<ThemeMode>(getInitialThemeMode);
  const [activeMenu, setActiveMenu] = useState<MenuPanel>('none');
  const [lastGuideTab, setLastGuideTab] = useState<GuideTab>('reality');
  const [selectedId, setSelectedId] = useState<string>('plato');
  const [threadIllumination, setThreadIllumination] = useState<ThreadIllumination>({
    kind: 'ambient',
  });
  const [activeNucleusDomain, setActiveNucleusDomain] = useState<NucleusDomainId | null>(null);
  const [showStrandRibbons, setShowStrandRibbons] = useState<boolean>(true);
  const [customNodePositions, setCustomNodePositions] = useState<NodePositionMap>({});
  const [strandGathered, setStrandGathered] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dossierOpen, setDossierOpen] = useState<boolean>(false);
  const [dossierWidthPct, setDossierWidthPct] = useState<number>(getInitialDossierWidthPct);
  const [isResizingPanel, setIsResizingPanel] = useState<boolean>(false);
  const [chamberTab, setChamberTab] = useState<ChamberTab>('overview');
  const [worksSearchSeed, setWorksSearchSeed] = useState<string>('');
  const [isTouring, setIsTouring] = useState<boolean>(false);
  const [encounterPair, setEncounterPair] = useState<{ leftId: string; rightId: string } | null>(
    null
  );
  const [command, setCommand] = useState<CanvasCommand | null>(null);
  const nonceRef = useRef(0);
  const mainRef = useRef<HTMLElement | null>(null);

  const panelWidthMode = derivePanelWidthMode(dossierWidthPct);
  const palette = getThemePalette(themeMode);
  const activeThreadId = getActiveThreadId(threadIllumination);
  const canGatherStrand = activeThreadId !== null || activeNucleusDomain !== null;
  const isLayoutModified = strandGathered || Object.keys(customNodePositions).length > 0;

  const issueCommand = useCallback((cmd: Omit<CanvasCommand, 'nonce'>) => {
    nonceRef.current += 1;
    setCommand({ ...cmd, nonce: nonceRef.current });
  }, []);

  const chronologicalTheorists = useMemo(
    () => sortTheoristsChronologically(THEORISTS),
    []
  );

  const matchingTheorists = useMemo(
    () =>
      filterTheorists(THEORISTS, {
        threadId: activeThreadId,
        query: searchQuery,
      }),
    [activeThreadId, searchQuery]
  );

  const matchingIds = useMemo(
    () => new Set(matchingTheorists.map((t) => t.id)),
    [matchingTheorists]
  );

  const selectedTheorist = useMemo(
    () => THEORISTS.find((t) => t.id === selectedId) ?? chronologicalTheorists[0],
    [selectedId, chronologicalTheorists]
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_MODE_KEY, displayMode);
    } catch {
      // Ignore storage restrictions
    }
  }, [displayMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, themeMode);
    } catch {
      // Ignore storage restrictions
    }
    document.body.style.backgroundColor = palette.canvasBg;
    document.body.style.color = palette.textPrimary;
  }, [themeMode, palette.canvasBg, palette.textPrimary]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_DOSSIER_WIDTH_KEY, String(dossierWidthPct));
    } catch {
      // Ignore storage restrictions
    }
  }, [dossierWidthPct]);

  useEffect(() => {
    if (!isResizingPanel) return;
    const prevCursor = document.body.style.cursor;
    const prevUserSelect = document.body.style.userSelect;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
    return () => {
      document.body.style.cursor = prevCursor;
      document.body.style.userSelect = prevUserSelect;
    };
  }, [isResizingPanel]);

  const handleDividerPointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsResizingPanel(true);
    const rect = mainRef.current?.getBoundingClientRect();
    if (rect) {
      setDossierWidthPct(computeDraggedDossierPct(e.clientX, rect.left, rect.width));
    }
  }, []);

  const handleDividerPointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isResizingPanel) return;
      const rect = mainRef.current?.getBoundingClientRect();
      if (!rect) return;
      setDossierWidthPct(computeDraggedDossierPct(e.clientX, rect.left, rect.width));
    },
    [isResizingPanel]
  );

  const handleDividerPointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsResizingPanel(false);
  }, []);

  const handleDividerKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    const rect = mainRef.current?.getBoundingClientRect();
    const widthPx = rect?.width ?? 1440;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      e.stopPropagation();
      setDossierWidthPct((curr) => clampDossierWidthPct(curr + 3, widthPx));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      e.stopPropagation();
      setDossierWidthPct((curr) => clampDossierWidthPct(curr - 3, widthPx));
    } else if (e.key === 'Home' || e.key === 'End' || e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      setDossierWidthPct(clampDossierWidthPct(DEFAULT_RESET_PCT, widthPx));
    }
  }, []);

  // Ambient Living Tour gliding across the timeline on a 4K vertical Sero or widescreen display
  useEffect(() => {
    if (!isTouring) return;
    const list = matchingTheorists.length > 0 ? matchingTheorists : chronologicalTheorists;
    const timer = window.setInterval(() => {
      setSelectedId((curr) => {
        const idx = list.findIndex((t) => t.id === curr);
        const nextIdx = idx < 0 ? 0 : (idx + 1) % list.length;
        return list[nextIdx].id;
      });
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isTouring, matchingTheorists, chronologicalTheorists]);

  const handleStepTheorist = useCallback(
    (delta: -1 | 1) => {
      setIsTouring(false);
      const list = matchingTheorists.length > 0 ? matchingTheorists : chronologicalTheorists;
      const idx = list.findIndex((t) => t.id === selectedId);
      const next = list[(idx < 0 ? 0 : idx + delta + list.length) % list.length];
      setSelectedId(next.id);
    },
    [matchingTheorists, chronologicalTheorists, selectedId]
  );

  // Global keyboard shortcuts (Escape closes overlays/reader, arrows step through history)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT');

      if (e.key === 'Escape') {
        if (encounterPair) {
          setEncounterPair(null);
        } else if (activeMenu !== 'none') {
          setActiveMenu('none');
        } else if (dossierOpen) {
          setDossierOpen(false);
        }
        return;
      }
      if (typing || encounterPair) return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        handleStepTheorist(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        handleStepTheorist(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleStepTheorist, activeMenu, dossierOpen, encounterPair]);

  // Automatically unfold gathered strand layout if user clears the active strand / Nucleus dimension
  useEffect(() => {
    if (!canGatherStrand && strandGathered) {
      setStrandGathered(false);
    }
  }, [canGatherStrand, strandGathered]);

  const handleSelectDisplayMode = useCallback((mode: DisplayMode) => {
    setIsTouring(false);
    setCommand(null);
    setCustomNodePositions({});
    setDisplayMode(mode);
  }, []);

  const handleNodePositionChange = useCallback((id: string, pos: Point2D) => {
    setIsTouring(false);
    setCustomNodePositions((prev) => ({
      ...prev,
      [id]: pos,
    }));
  }, []);

  const handleDropCompare = useCallback(
    (draggedId: string, targetId: string, preDragCustomPos: Point2D | null) => {
      setIsTouring(false);
      // Gently spring the dragged philosopher back to its pre-drag spot so circles never stack unreadable
      setCustomNodePositions((prev) => {
        const next = { ...prev };
        if (preDragCustomPos) {
          next[draggedId] = preDragCustomPos;
        } else {
          delete next[draggedId];
        }
        return next;
      });
      setActiveMenu('none');
      setSelectedId(draggedId);
      setEncounterPair({ leftId: draggedId, rightId: targetId });
    },
    []
  );

  const handleOpenEncounterForSelected = useCallback(() => {
    setIsTouring(false);
    setActiveMenu('none');
    const suggested =
      getSuggestedInterlocutors(THEORISTS, selectedId, 1)[0] ??
      chronologicalTheorists.find((t) => t.id !== selectedId);
    if (!suggested) return;
    setEncounterPair({ leftId: selectedId, rightId: suggested.id });
  }, [selectedId, chronologicalTheorists]);

  const handleToggleGatherStrand = useCallback(() => {
    setIsTouring(false);
    if (!canGatherStrand) return;
    setStrandGathered((prev) => {
      const next = !prev;
      if (next) {
        // Clear stale manual offsets so the gathered constellation aligns cleanly
        setCustomNodePositions({});
      }
      return next;
    });
  }, [canGatherStrand]);

  const handleResetOrder = useCallback(() => {
    setIsTouring(false);
    setStrandGathered(false);
    setCustomNodePositions({});
    issueCommand({ type: 'resetOrder' });
  }, [issueCommand]);

  const handleCycleThemeMode = useCallback(() => {
    setThemeMode((prev) => getNextThemeMode(prev));
  }, []);

  const handleSelectTheorist = useCallback(
    (id: string, openDossier = false, targetTab?: ChamberTab) => {
      setIsTouring(false);
      setSelectedId(id);
      if (openDossier) {
        setActiveMenu('none');
        if (targetTab) {
          setChamberTab(targetTab);
        }
        setDossierOpen(true);
      }
    },
    []
  );

  const handleJumpToEra = useCallback(
    (eraId: EraId) => {
      setIsTouring(false);
      const firstInEra = chronologicalTheorists.find((t) => t.eraId === eraId);
      if (firstInEra) {
        setSelectedId(firstInEra.id);
      }
      issueCommand({ type: 'focusEra', eraId });
    },
    [issueCommand, chronologicalTheorists]
  );

  const handleToggleAllThreads = useCallback(() => {
    setIsTouring(false);
    setActiveNucleusDomain(null);
    setThreadIllumination((curr) => toggleAllThreads(curr));
  }, []);

  const handleToggleThread = useCallback((threadId: ThreadId) => {
    setIsTouring(false);
    setActiveNucleusDomain(null);
    setThreadIllumination((curr) => toggleSingleThread(curr, threadId));
  }, []);

  const handleToggleNucleusCenter = useCallback(() => {
    setIsTouring(false);
    if (activeNucleusDomain !== null) {
      setActiveNucleusDomain(null);
      setThreadIllumination({ kind: 'all' });
      return;
    }
    setThreadIllumination((curr) => toggleAllThreads(curr));
  }, [activeNucleusDomain]);

  const handleToggleNucleusDomain = useCallback((domainId: NucleusDomainId) => {
    setIsTouring(false);
    setActiveNucleusDomain((curr) => toggleNucleusDomain(curr, domainId));
  }, []);

  return (
    <div
      className="h-screen w-screen flex flex-col overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: palette.canvasBg,
        color: palette.textPrimary,
      }}
      data-display-mode={displayMode}
      data-theme-mode={themeMode}
      data-selected-theorist={selectedId}
      data-thread-mode={threadIllumination.kind}
      data-dossier-open={dossierOpen ? 'true' : 'false'}
      data-touring={isTouring ? 'true' : 'false'}
      data-layout-modified={isLayoutModified ? 'true' : 'false'}
    >
      <TopBar
        activeMenu={activeMenu}
        selectedTheoristName={selectedTheorist.name}
        isLayoutModified={isLayoutModified}
        onResetOrder={handleResetOrder}
        onSelectMenu={(menu) => {
          if (menu === 'works') {
            setWorksSearchSeed('');
          }
          if (menu !== 'none') {
            setLastGuideTab(menu);
          }
          setActiveMenu(menu);
        }}
        onToggleGuide={() => {
          setActiveMenu((curr) => (curr === 'none' ? lastGuideTab : 'none'));
        }}
        displayMode={displayMode}
        onSelectDisplayMode={handleSelectDisplayMode}
        themeMode={themeMode}
        onCycleThemeMode={handleCycleThemeMode}
      />

      {/* Live Split-View Observatory: Interactive Canvas Left + Draggable Divider + Docked Scholarly Monograph Right */}
      <main ref={mainRef} className="relative flex-1 w-full flex overflow-hidden">
        {/* Left Live Interactive Thread Canvas (always visible, pannable & clickable beside docked panel) */}
        <div className="relative flex-1 min-w-0 h-full overflow-hidden">
          <LivingTheoryCanvas
            displayMode={displayMode}
            themeMode={themeMode}
            selectedId={selectedId}
            threadIllumination={threadIllumination}
            activeNucleusDomain={activeNucleusDomain}
            showStrandRibbons={showStrandRibbons}
            customNodePositions={customNodePositions}
            strandGathered={strandGathered}
            dossierOpen={dossierOpen}
            matchingIds={matchingIds}
            isTouring={isTouring}
            command={command}
            onSelectTheorist={handleSelectTheorist}
            onNodePositionChange={handleNodePositionChange}
            onDropCompare={handleDropCompare}
            onToggleThread={handleToggleThread}
            onToggleNucleusCenter={handleToggleNucleusCenter}
            onToggleNucleusDomain={handleToggleNucleusDomain}
            onUserInteract={() => setIsTouring(false)}
          />

          <CanvasHud
            displayMode={displayMode}
            themeMode={themeMode}
            selectedTheorist={selectedTheorist}
            threadIllumination={threadIllumination}
            activeNucleusDomain={activeNucleusDomain}
            showStrandRibbons={showStrandRibbons}
            canGatherStrand={canGatherStrand}
            strandGathered={strandGathered}
            dossierOpen={dossierOpen}
            searchQuery={searchQuery}
            matchingTheorists={matchingTheorists}
            isTouring={isTouring}
            overlayOpen={activeMenu !== 'none'}
            onToggleAllThreads={handleToggleAllThreads}
            onToggleThread={handleToggleThread}
            onToggleGatherStrand={handleToggleGatherStrand}
            onClearNucleusDomain={() => setActiveNucleusDomain(null)}
            onToggleStrandRibbons={() => setShowStrandRibbons((v) => !v)}
            onSearchChange={setSearchQuery}
            onJumpToTheorist={handleSelectTheorist}
            onOpenWorksSearch={(initialQuery = '') => {
              setWorksSearchSeed(initialQuery);
              setLastGuideTab('works');
              setActiveMenu('works');
            }}
            onJumpToEra={handleJumpToEra}
            onStepTheorist={handleStepTheorist}
            onToggleTour={() => setIsTouring((t) => !t)}
            onOpenDossier={(tab = 'overview') => {
              setActiveMenu('none');
              setChamberTab(tab);
              setDossierOpen(true);
            }}
            onOpenEncounter={handleOpenEncounterForSelected}
            onCloseDossier={() => setDossierOpen(false)}
            onZoom={(delta) => issueCommand({ type: 'zoom', delta })}
            onFitAll={() => issueCommand({ type: 'fitAll' })}
          />
        </div>

        {/* Draggable Architectural Divider between Canvas & Right Monograph Reader */}
        {dossierOpen && (
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Resize reading panel width"
            aria-valuemin={MIN_DOSSIER_PCT}
            aria-valuemax={MAX_DOSSIER_PCT}
            aria-valuenow={Math.round(dossierWidthPct)}
            tabIndex={0}
            data-testid="panel-resize-handle"
            data-resizing={isResizingPanel ? 'true' : 'false'}
            title="Drag to resize reading panel · Double-click to reset 50/50"
            onPointerDown={handleDividerPointerDown}
            onPointerMove={handleDividerPointerMove}
            onPointerUp={handleDividerPointerUp}
            onPointerCancel={handleDividerPointerUp}
            onDoubleClick={() => {
              const widthPx = mainRef.current?.getBoundingClientRect().width ?? 1440;
              setDossierWidthPct(clampDossierWidthPct(DEFAULT_RESET_PCT, widthPx));
            }}
            onKeyDown={handleDividerKeyDown}
            className="hidden md:flex relative z-30 w-2.5 -mx-[5px] shrink-0 items-center justify-center cursor-col-resize select-none touch-none group focus:outline-none"
          >
            {/* Crisp hairline seam that illuminates smoothly on hover or drag */}
            <div
              className="w-[1px] h-full transition-colors duration-150"
              style={{
                backgroundColor: isResizingPanel
                  ? palette.threadColors[selectedTheorist.threads[0]]
                  : palette.borderStrong,
              }}
            />
            {/* Centered tactile grip bar */}
            <div
              aria-hidden="true"
              className={`absolute top-1/2 -translate-y-1/2 w-[5px] h-14 flex flex-col items-center justify-center gap-1 border transition-all duration-150 ${
                isResizingPanel
                  ? 'opacity-100 scale-y-110'
                  : 'opacity-70 group-hover:opacity-100 group-focus-visible:opacity-100'
              }`}
              style={{
                backgroundColor: palette.surfaceElevatedBg,
                borderColor: isResizingPanel
                  ? palette.threadColors[selectedTheorist.threads[0]]
                  : palette.borderStrong,
              }}
            >
              <span
                className="w-[1.5px] h-1.5"
                style={{
                  backgroundColor: isResizingPanel
                    ? palette.threadColors[selectedTheorist.threads[0]]
                    : palette.textMuted,
                }}
              />
              <span
                className="w-[1.5px] h-1.5"
                style={{
                  backgroundColor: isResizingPanel
                    ? palette.threadColors[selectedTheorist.threads[0]]
                    : palette.textMuted,
                }}
              />
              <span
                className="w-[1.5px] h-1.5"
                style={{
                  backgroundColor: isResizingPanel
                    ? palette.threadColors[selectedTheorist.threads[0]]
                    : palette.textMuted,
                }}
              />
            </div>
          </div>
        )}

        {/* Right Non-Blocking Docked Scholarly Monograph Panel */}
        {dossierOpen && (
          <aside
            data-testid="docked-monograph-panel"
            data-width-pct={dossierWidthPct.toFixed(1)}
            aria-label={`${selectedTheorist.name} scholarly monograph`}
            className={`absolute inset-0 z-30 w-full md:static md:inset-auto md:z-20 md:w-[var(--dossier-width)] h-full shrink-0 flex flex-col ${
              isResizingPanel ? '' : 'transition-[width] duration-300'
            }`}
            style={
              {
                '--dossier-width': `${dossierWidthPct.toFixed(2)}%`,
                backgroundColor: palette.surfaceBg,
              } as React.CSSProperties
            }
          >
            <TheoristDossier
              theorist={selectedTheorist}
              themeMode={themeMode}
              initialTab={chamberTab}
              panelWidthMode={panelWidthMode}
              onToggleWidthMode={() => {
                const widthPx = mainRef.current?.getBoundingClientRect().width ?? 1440;
                const target =
                  panelWidthMode === 'split' ? WIDE_PRESET_PCT : SPLIT_PRESET_PCT;
                setDossierWidthPct(clampDossierWidthPct(target, widthPx));
              }}
              onSelectTheorist={(id) => {
                setIsTouring(false);
                setSelectedId(id);
              }}
              onStepTheorist={handleStepTheorist}
              onSelectThread={(threadId) => {
                handleToggleThread(threadId);
              }}
              onOpenWorksIndex={(initialQuery = '') => {
                setWorksSearchSeed(initialQuery);
                setLastGuideTab('works');
                setActiveMenu('works');
              }}
              onClose={() => setDossierOpen(false)}
            />
          </aside>
        )}

        <OverlayMenus
          activeMenu={activeMenu}
          selectedTheorist={selectedTheorist}
          themeMode={themeMode}
          threadIllumination={threadIllumination}
          activeNucleusDomain={activeNucleusDomain}
          initialWorksQuery={worksSearchSeed}
          onSelectGuideTab={(tab) => {
            setLastGuideTab(tab);
            setActiveMenu(tab);
          }}
          onFocusTheorist={(id) => {
            setIsTouring(false);
            setSelectedId(id);
          }}
          onClose={() => setActiveMenu('none')}
          onToggleAllThreads={handleToggleAllThreads}
          onToggleThread={handleToggleThread}
          onJumpToEra={handleJumpToEra}
          onJumpToTheorist={handleSelectTheorist}
        />

        {encounterPair && (
          <PhilosophicalEncounter
            leftId={encounterPair.leftId}
            rightId={encounterPair.rightId}
            themeMode={themeMode}
            onChangePair={(leftId, rightId) => setEncounterPair({ leftId, rightId })}
            onSwapPair={() =>
              setEncounterPair((curr) =>
                curr ? { leftId: curr.rightId, rightId: curr.leftId } : null
              )
            }
            onOpenMonograph={(theoristId, tab) => {
              setEncounterPair(null);
              handleSelectTheorist(theoristId, true, tab ?? 'overview');
            }}
            onSelectThread={(threadId) => {
              setEncounterPair(null);
              handleToggleThread(threadId);
            }}
            onOpenWorksIndex={(initialQuery = '') => {
              setEncounterPair(null);
              setWorksSearchSeed(initialQuery);
              setLastGuideTab('works');
              setActiveMenu('works');
            }}
            onClose={() => setEncounterPair(null)}
          />
        )}
      </main>
    </div>
  );
}
