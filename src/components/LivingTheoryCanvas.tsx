import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ERAS, THEORISTS, THREADS } from '../data/literaryTheoryData';
import { NUCLEUS_DOMAINS } from '../data/strandsAndRealityData';
import type {
  DisplayMode,
  EraId,
  NucleusDomainId,
  ThemeMode,
  ThreadId,
  ThreadIllumination,
} from '../types/theory';
import {
  buildThreadedStrandPath,
  type CameraState,
  clampCamera,
  computeWorldLayout,
  getDefaultCamera,
  getEdgeCurve,
  pinchCameraStep,
  sampleCubicBezier,
  screenToWorld,
  THREAD_LANE_ORDER,
  zoomCameraAroundPoint,
} from '../utils/canvasLayout';
import {
  getCanvasNodeVisualState,
  resolveNodeTapAction,
} from '../utils/nodeInteraction';
import {
  applyLayoutOverrides,
  clampNodePosition,
  computeGatheredStrandLayout,
  NODE_DRAG_START_PX,
  type NodePositionMap,
  type Point2D,
} from '../utils/nodeLayoutTransforms';
import {
  findDropCollisionTarget,
  getCollisionPreviewLabel,
} from '../utils/encounterLogic';
import {
  computeDirectLineageJumpMap,
  type DirectLineageJumpMeta,
  getEdgeKey,
} from '../utils/lineageWaypoints';
import { getThemePalette } from '../utils/themePalette';
import { buildAllLineageEdges, getFullLineageReach } from '../utils/theoryGraph';
import { getActiveThreadId, getSilkThreadVisuals } from '../utils/threadState';
import { SigilSvg } from './SigilSvg';

export interface CanvasCommand {
  type: 'focusNode' | 'focusEra' | 'zoom' | 'fitAll' | 'resetOrder';
  id?: string;
  eraId?: EraId;
  delta?: number;
  nonce: number;
}

interface LivingTheoryCanvasProps {
  displayMode: DisplayMode;
  themeMode: ThemeMode;
  selectedId: string;
  threadIllumination: ThreadIllumination;
  activeNucleusDomain?: NucleusDomainId | null;
  showStrandRibbons: boolean;
  customNodePositions: NodePositionMap;
  strandGathered: boolean;
  matchingIds: Set<string>;
  isTouring: boolean;
  dossierOpen: boolean;
  command: CanvasCommand | null;
  onSelectTheorist: (id: string, openDossier?: boolean) => void;
  onNodePositionChange: (id: string, pos: Point2D) => void;
  onDropCompare?: (
    draggedId: string,
    targetId: string,
    preDragCustomPos: Point2D | null
  ) => void;
  onToggleThread?: (threadId: ThreadId) => void;
  onToggleNucleusCenter?: () => void;
  onToggleNucleusDomain?: (domainId: NucleusDomainId) => void;
  onUserInteract: () => void;
}

const NUCLEUS_RING_ITEMS: ReadonlyArray<{ id: NucleusDomainId; label: string }> = [
  { id: 'ontology', label: 'ONTOLOGY' },
  { id: 'epistemology', label: 'EPISTEMOLOGY' },
  { id: 'metaphysics', label: 'METAPHYSICS' },
  { id: 'phenomenology', label: 'PHENOMENOLOGY' },
  { id: 'axiology', label: 'AXIOLOGY' },
  { id: 'hyperreality', label: 'HYPERREALITY' },
];

const STRAND_GATE_SHORT_LABELS: Record<ThreadId, string> = {
  mimesis: 'MIMESIS',
  'form-sign': 'SIGN',
  'power-history': 'POWER',
  'psyche-subject': 'PSYCHE',
  'reader-play': 'READER',
  'body-media': 'MEDIA',
  'reality-hyperreality': 'REALITY',
  'gender-identity': 'GENDER',
  'race-empire': 'RACE',
  'nature-ecology': 'ECOLOGY',
  'ethics-value': 'ETHICS',
  'aesthetics-sublime': 'SUBLIME',
  'world-translation': 'WORLD',
};

export function LivingTheoryCanvas({
  displayMode,
  themeMode,
  selectedId,
  threadIllumination,
  activeNucleusDomain = null,
  showStrandRibbons,
  customNodePositions,
  strandGathered,
  matchingIds,
  isTouring,
  dossierOpen,
  command,
  onSelectTheorist,
  onNodePositionChange,
  onDropCompare,
  onToggleThread,
  onToggleNucleusCenter,
  onToggleNucleusDomain,
  onUserInteract,
}: LivingTheoryCanvasProps) {
  const activeThreadId = getActiveThreadId(threadIllumination);
  const activeDomainDef = useMemo(
    () =>
      activeNucleusDomain
        ? NUCLEUS_DOMAINS.find((d) => d.id === activeNucleusDomain) ?? null
        : null,
    [activeNucleusDomain]
  );
  const domainTheoristSet = useMemo(
    () => new Set(activeDomainDef?.featuredTheoristIds ?? []),
    [activeDomainDef]
  );
  const selectedIdRef = useRef(selectedId);
  selectedIdRef.current = selectedId;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const [viewport, setViewport] = useState<{ w: number; h: number }>({ w: 1440, h: 840 });
  const viewportRef = useRef<{ w: number; h: number }>({ w: 1440, h: 840 });
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hoveredEdgeKey, setHoveredEdgeKey] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const isDraggingRef = useRef(false);
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const [dropTargetId, setDropTargetId] = useState<string | null>(null);
  const dropTargetIdRef = useRef<string | null>(null);
  const customNodePositionsRef = useRef(customNodePositions);
  customNodePositionsRef.current = customNodePositions;

  const palette = getThemePalette(themeMode);

  const baseLayout = useMemo(
    () => computeWorldLayout(THEORISTS, ERAS, displayMode),
    [displayMode]
  );

  const gatherTargetIds = useMemo(() => {
    if (activeDomainDef) {
      return activeDomainDef.featuredTheoristIds;
    }
    if (activeThreadId) {
      return THEORISTS.filter((t) => t.threads.includes(activeThreadId)).map((t) => t.id);
    }
    return [];
  }, [activeDomainDef, activeThreadId]);

  const gatheredResult = useMemo(() => {
    if (!strandGathered || gatherTargetIds.length === 0) return null;
    return computeGatheredStrandLayout(baseLayout, gatherTargetIds, viewport, displayMode);
  }, [strandGathered, gatherTargetIds, baseLayout, viewport, displayMode]);

  const targetOverrides = useMemo<NodePositionMap>(() => {
    const baseGathered = gatheredResult?.positions ?? {};
    if (Object.keys(customNodePositions).length === 0) {
      return baseGathered;
    }
    return { ...baseGathered, ...customNodePositions };
  }, [gatheredResult, customNodePositions]);

  const layout = useMemo(
    () => applyLayoutOverrides(baseLayout, targetOverrides, gatheredResult?.labelPlacements),
    [baseLayout, targetOverrides, gatheredResult]
  );
  const layoutRef = useRef(layout);
  layoutRef.current = layout;

  const gatheredResultRef = useRef(gatheredResult);
  gatheredResultRef.current = gatheredResult;

  const customCount = Object.keys(customNodePositions).length;
  const isLayoutModified = strandGathered || customCount > 0;

  const allEdges = useMemo(() => buildAllLineageEdges(THEORISTS), []);
  const reach = useMemo(
    () => getFullLineageReach(THEORISTS, selectedId),
    [selectedId]
  );

  // Build hub-safe clickable hit paths for the selected philosopher's lit direct lines (zero resting clutter)
  const directJumpMap = useMemo<Map<string, DirectLineageJumpMeta>>(() => {
    if (draggingNodeId) {
      return new Map<string, DirectLineageJumpMeta>();
    }
    const eligibleEdges = allEdges.filter((edge) => {
      if (edge.sourceId !== selectedId && edge.targetId !== selectedId) return false;
      if (activeDomainDef) {
        return domainTheoristSet.has(edge.sourceId) || domainTheoristSet.has(edge.targetId);
      }
      if (activeThreadId !== null) {
        return edge.sharedThreads.includes(activeThreadId);
      }
      return true;
    });
    return computeDirectLineageJumpMap({
      selectedId,
      edges: eligibleEdges,
      nodeMap: layout.nodeMap,
      displayMode,
    });
  }, [
    draggingNodeId,
    allEdges,
    selectedId,
    activeDomainDef,
    domainTheoristSet,
    activeThreadId,
    layout.nodeMap,
    displayMode,
  ]);

  const hoveredEdgeMeta = hoveredEdgeKey ? directJumpMap.get(hoveredEdgeKey) ?? null : null;
  const hoveredJumpDestinationId = hoveredEdgeMeta?.destinationId ?? null;

  useEffect(() => {
    setHoveredEdgeKey(null);
  }, [selectedId, draggingNodeId, displayMode]);

  const selectedNode = layout.nodeMap.get(selectedId);
  const selectedPrimaryColor = selectedNode
    ? palette.threadColors[selectedNode.theorist.threads[0]]
    : palette.accent;

  const selectedNodeRef = useRef(selectedNode);
  selectedNodeRef.current = selectedNode;
  const spotlightMetaRef = useRef({
    color: selectedPrimaryColor,
    alpha: palette.spotlightAlpha,
  });
  spotlightMetaRef.current = {
    color: selectedPrimaryColor,
    alpha: palette.spotlightAlpha,
  };

  const initialCamera = useMemo(
    () => getDefaultCamera(baseLayout, 1440, 840, selectedIdRef.current),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const targetCamRef = useRef<CameraState>(initialCamera);
  const renderedCamRef = useRef<CameraState>(initialCamera);
  const rafIdRef = useRef<number>(0);
  const lastFrameTimeRef = useRef<number>(0);

  // Direct zero-rerender DOM update for 60-120fps silky smooth panning and logarithmic zooming
  const applyCameraToDom = useCallback((cam: CameraState) => {
    const vp = viewportRef.current;
    const vbW = vp.w / cam.zoom;
    const vbH = vp.h / cam.zoom;
    const vbX = cam.x - vbW / 2;
    const vbY = cam.y - vbH / 2;

    if (svgRef.current) {
      svgRef.current.setAttribute(
        'viewBox',
        `${vbX.toFixed(2)} ${vbY.toFixed(2)} ${vbW.toFixed(2)} ${vbH.toFixed(2)}`
      );
    }

    const tx = vp.w / 2 - cam.x * cam.zoom;
    const ty = vp.h / 2 - cam.y * cam.zoom;

    if (containerRef.current) {
      const gridStep = Math.max(48, 140 * cam.zoom);
      containerRef.current.style.backgroundSize = `${gridStep.toFixed(2)}px ${gridStep.toFixed(2)}px`;
      containerRef.current.style.backgroundPosition = `${tx.toFixed(2)}px ${ty.toFixed(2)}px`;
      containerRef.current.setAttribute('data-camera-x', cam.x.toFixed(1));
      containerRef.current.setAttribute('data-camera-y', cam.y.toFixed(1));
      containerRef.current.setAttribute('data-camera-zoom', cam.zoom.toFixed(3));
    }

    const sNode = selectedNodeRef.current;
    if (spotlightRef.current && sNode) {
      const { color, alpha } = spotlightMetaRef.current;
      const sx = sNode.x * cam.zoom + tx;
      const sy = sNode.y * cam.zoom + ty;
      spotlightRef.current.style.background = `radial-gradient(660px circle at ${sx.toFixed(
        1
      )}px ${sy.toFixed(1)}px, ${color}${alpha} 0%, ${color}0A 44%, transparent 74%)`;
    }
  }, []);

  // Frame-rate-independent exponential spring damping with logarithmic zoom interpolation
  const scheduleCameraLoop = useCallback(() => {
    if (rafIdRef.current !== 0) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isDraggingRef.current) {
      renderedCamRef.current = { ...targetCamRef.current };
      applyCameraToDom(renderedCamRef.current);
      return;
    }

    lastFrameTimeRef.current = 0;

    const step = (now: number) => {
      const elapsed =
        lastFrameTimeRef.current === 0 ? 0.0167 : (now - lastFrameTimeRef.current) / 1000;
      const dt = Math.min(0.25, Math.max(0.008, elapsed));
      lastFrameTimeRef.current = now;

      const curr = renderedCamRef.current;
      const target = targetCamRef.current;

      const dx = target.x - curr.x;
      const dy = target.y - curr.y;
      const dLogZoom = Math.log(target.zoom) - Math.log(curr.zoom);

      if (Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25 && Math.abs(dLogZoom) < 0.0005) {
        renderedCamRef.current = { ...target };
        applyCameraToDom(renderedCamRef.current);
        rafIdRef.current = 0;
        return;
      }

      // Exponential smoothing constant (~14/s): silky deceleration, zero jitter, 0% idle CPU
      const ease = 1 - Math.exp(-dt * 14);
      const nextCam: CameraState = {
        x: curr.x + dx * ease,
        y: curr.y + dy * ease,
        zoom: Math.exp(Math.log(curr.zoom) + dLogZoom * ease),
      };
      renderedCamRef.current = nextCam;
      applyCameraToDom(nextCam);
      rafIdRef.current = window.requestAnimationFrame(step);
    };

    rafIdRef.current = window.requestAnimationFrame(step);
  }, [applyCameraToDom]);

  const setCameraTarget = useCallback(
    (next: CameraState, immediate = false) => {
      targetCamRef.current = next;
      if (immediate) {
        if (rafIdRef.current !== 0) {
          window.cancelAnimationFrame(rafIdRef.current);
          rafIdRef.current = 0;
        }
        renderedCamRef.current = { ...next };
        applyCameraToDom(next);
      } else {
        scheduleCameraLoop();
      }
    },
    [applyCameraToDom, scheduleCameraLoop]
  );

  // Clean up any active RAF on unmount
  useEffect(() => {
    return () => {
      if (rafIdRef.current !== 0) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
    };
  }, []);

  // Keep DOM viewBox & spotlight synced immediately after any React render without moving camera
  useLayoutEffect(() => {
    applyCameraToDom(renderedCamRef.current);
  });

  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    startedOnNode: boolean;
    startX: number;
    startY: number;
    camStartX: number;
    camStartY: number;
  }>({
    active: false,
    moved: false,
    startedOnNode: false,
    startX: 0,
    startY: 0,
    camStartX: 0,
    camStartY: 0,
  });

  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchRef = useRef<{
    active: boolean;
    prevDist: number;
    prevMidX: number;
    prevMidY: number;
  }>({
    active: false,
    prevDist: 0,
    prevMidX: 0,
    prevMidY: 0,
  });
  const nodeDragRef = useRef<{
    phase: 'idle' | 'pending' | 'dragging';
    nodeId: string | null;
    pointerId: number | null;
    startClientX: number;
    startClientY: number;
    offsetWorldX: number;
    offsetWorldY: number;
    preDragCustomPos: Point2D | null;
  }>({
    phase: 'idle',
    nodeId: null,
    pointerId: null,
    startClientX: 0,
    startClientY: 0,
    offsetWorldX: 0,
    offsetWorldY: 0,
    preDragCustomPos: null,
  });
  const suppressNodeClickRef = useRef(false);
  const suppressTimerRef = useRef<number | null>(null);

  const cancelNodeDrag = useCallback(() => {
    nodeDragRef.current.phase = 'idle';
    nodeDragRef.current.nodeId = null;
    nodeDragRef.current.pointerId = null;
    nodeDragRef.current.preDragCustomPos = null;
    dropTargetIdRef.current = null;
    setDraggingNodeId(null);
    setDropTargetId(null);
  }, []);

  // Track container dimensions accurately WITHOUT resetting or auto-centering the camera when panel opens/resizes
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const nextW = rect.width || 1440;
      const nextH = rect.height || 840;
      viewportRef.current = { w: nextW, h: nextH };
      setViewport({ w: nextW, h: nextH });
      applyCameraToDom(renderedCamRef.current);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [applyCameraToDom]);

  // Reset camera cleanly only when switching DisplayMode (Sero 9:16 <-> Regular horizontal <-> Phone)
  const prevLayoutModeRef = useRef<DisplayMode | null>(null);
  const lastGatherKeyRef = useRef<string>('');
  useEffect(() => {
    if (prevLayoutModeRef.current === baseLayout.mode) return;
    prevLayoutModeRef.current = baseLayout.mode;
    const vp = viewportRef.current;
    if (strandGathered && gatheredResult?.camera) {
      lastGatherKeyRef.current = `${displayMode}|${activeNucleusDomain ?? ''}|${activeThreadId ?? ''}`;
      setCameraTarget(gatheredResult.camera, true);
      return;
    }
    const nextCam = getDefaultCamera(baseLayout, vp.w, vp.h, selectedIdRef.current);
    setCameraTarget(nextCam, true);
  }, [baseLayout, strandGathered, gatheredResult, displayMode, activeNucleusDomain, activeThreadId, setCameraTarget]);

  // Smoothly frame the gathered strand constellation whenever Gather Strand activates or strand changes while gathered
  useEffect(() => {
    if (!strandGathered || !gatheredResult?.camera) {
      lastGatherKeyRef.current = '';
      return;
    }
    const key = `${displayMode}|${activeNucleusDomain ?? ''}|${activeThreadId ?? ''}`;
    if (lastGatherKeyRef.current === key) return;
    lastGatherKeyRef.current = key;
    setCameraTarget(gatheredResult.camera);
  }, [strandGathered, gatheredResult, displayMode, activeNucleusDomain, activeThreadId, setCameraTarget]);

  // Execute each explicit camera command (zoom, fitAll, focusEra, focusNode) exactly once
  const lastHandledNonceRef = useRef<number>(0);
  useEffect(() => {
    if (!command || command.nonce === lastHandledNonceRef.current) return;
    lastHandledNonceRef.current = command.nonce;
    const curr = targetCamRef.current;
    const vp = viewportRef.current;
    const isVertical = layout.mode === 'sero' || layout.mode === 'phone';
    const isPhoneLayout = layout.mode === 'phone';

    if (command.type === 'focusNode' && command.id) {
      const node = layout.nodeMap.get(command.id);
      if (!node) return;
      const maxPortraitZoom = isPhoneLayout
        ? Math.min(1.04, Math.max(0.42, (vp.w * 0.96) / layout.width))
        : Math.min(0.84, Math.max(0.38, (vp.w * 0.94) / layout.width));
      const desiredZoom = isVertical
        ? Math.min(curr.zoom, maxPortraitZoom)
        : Math.max(curr.zoom, 0.8);
      setCameraTarget(
        clampCamera(
          {
            x: isVertical ? layout.width / 2 : node.x,
            y: isVertical ? node.y : layout.height / 2,
            zoom: isVertical
              ? Math.max(desiredZoom, Math.min(0.76, maxPortraitZoom))
              : desiredZoom,
          },
          layout
        )
      );
      return;
    }

    if (command.type === 'focusEra' && command.eraId) {
      const marker = layout.eraMarkers.find((m) => m.era.id === command.eraId);
      if (!marker) return;
      const maxPortraitZoom = isPhoneLayout
        ? Math.min(1.04, Math.max(0.42, (vp.w * 0.96) / layout.width))
        : Math.min(0.84, Math.max(0.38, (vp.w * 0.94) / layout.width));
      setCameraTarget(
        clampCamera(
          {
            x: isVertical ? layout.width / 2 : marker.axisPos + 280,
            y: isVertical ? marker.axisPos + 220 : layout.height / 2,
            zoom: isVertical
              ? Math.min(curr.zoom, maxPortraitZoom)
              : Math.max(curr.zoom, 0.76),
          },
          layout
        )
      );
      return;
    }

    if (command.type === 'zoom' && typeof command.delta === 'number') {
      const scaleFactor = Math.exp(command.delta);
      const next = zoomCameraAroundPoint(
        curr,
        scaleFactor,
        vp.w / 2,
        vp.h / 2,
        vp.w,
        vp.h,
        layout
      );
      setCameraTarget(next);
      return;
    }

    if (command.type === 'fitAll') {
      if (isVertical) {
        const fitZoom = Math.min(0.68, Math.max(0.32, (vp.h - 140) / layout.height));
        setCameraTarget(clampCamera({ x: layout.width / 2, y: layout.height / 2, zoom: fitZoom }, layout));
        return;
      }
      const fitZoom = Math.min(0.64, Math.max(0.32, (vp.w - 100) / layout.width));
      setCameraTarget(clampCamera({ x: layout.width / 2, y: layout.height / 2, zoom: fitZoom }, layout));
      return;
    }

    if (command.type === 'resetOrder') {
      const nextCam = getDefaultCamera(baseLayout, vp.w, vp.h, selectedIdRef.current);
      setCameraTarget(nextCam);
    }
  }, [command, layout, baseLayout, setCameraTarget]);

  // Glide smoothly to active thinker only during Living Tour
  useEffect(() => {
    if (!isTouring) return;
    const node = layout.nodeMap.get(selectedId);
    if (!node) return;
    const vp = viewportRef.current;
    const isVertical = layout.mode === 'sero' || layout.mode === 'phone';
    const maxPortraitZoom = Math.min(0.92, Math.max(0.38, (vp.w * 0.94) / layout.width));
    setCameraTarget(
      clampCamera(
        {
          x: isVertical ? layout.width / 2 : node.x,
          y: isVertical ? node.y : layout.height / 2,
          zoom: isVertical ? maxPortraitZoom : 0.88,
        },
        layout
      )
    );
  }, [selectedId, isTouring, layout, setCameraTarget]);

  // Non-passive wheel listener for ultra-smooth cursor-anchored pinch/Ctrl+wheel zoom and fluid panning
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleNativeWheel = (e: WheelEvent) => {
      e.preventDefault();
      onUserInteract();

      const curr = targetCamRef.current;
      const rect = el.getBoundingClientRect();
      const vpW = rect.width || viewportRef.current.w;
      const vpH = rect.height || viewportRef.current.h;

      // Normalize deltaMode (pixels vs lines vs pages)
      const unitScale = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? 260 : 1;
      const dx = e.deltaX * unitScale;
      const dy = e.deltaY * unitScale;

      if (e.ctrlKey || e.metaKey || e.altKey) {
        const clamped = Math.max(-180, Math.min(180, dy));
        const scaleFactor = Math.exp(-clamped * 0.0034);
        const anchorX = e.clientX - rect.left;
        const anchorY = e.clientY - rect.top;
        const next = zoomCameraAroundPoint(curr, scaleFactor, anchorX, anchorY, vpW, vpH, layout);
        setCameraTarget(next);
        return;
      }

      if (displayMode === 'sero' || displayMode === 'phone') {
        setCameraTarget(
          clampCamera(
            {
              ...curr,
              x: curr.x + dx / curr.zoom,
              y: curr.y + dy / curr.zoom,
            },
            layout
          )
        );
        return;
      }

      const dominant = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      setCameraTarget(
        clampCamera(
          {
            ...curr,
            x: curr.x + dominant / curr.zoom,
            y: curr.y + (Math.abs(dx) > Math.abs(dy) ? dy * 0.4 : 0) / curr.zoom,
          },
          layout
        )
      );
    };

    const preventSafariGesture = (e: Event) => {
      e.preventDefault();
    };

    const preventNativeCanvasDragOrSelect = (e: Event) => {
      e.preventDefault();
    };

    el.addEventListener('wheel', handleNativeWheel, { passive: false });
    el.addEventListener('gesturestart', preventSafariGesture, { passive: false });
    el.addEventListener('gesturechange', preventSafariGesture, { passive: false });
    el.addEventListener('selectstart', preventNativeCanvasDragOrSelect);
    el.addEventListener('dragstart', preventNativeCanvasDragOrSelect);
    return () => {
      el.removeEventListener('wheel', handleNativeWheel);
      el.removeEventListener('gesturestart', preventSafariGesture);
      el.removeEventListener('gesturechange', preventSafariGesture);
      el.removeEventListener('selectstart', preventNativeCanvasDragOrSelect);
      el.removeEventListener('dragstart', preventNativeCanvasDragOrSelect);
    };
  }, [displayMode, layout, onUserInteract, setCameraTarget]);

  useEffect(() => {
    return () => {
      if (suppressTimerRef.current !== null) {
        window.clearTimeout(suppressTimerRef.current);
      }
    };
  }, []);

  const isVerticalMode = displayMode === 'sero' || displayMode === 'phone';
  const isPhoneMode = displayMode === 'phone';

  const centerAxis = layout.threadLaneOffsets['reality-hyperreality'];
  const threadedStrands = useMemo(
    () =>
      THREADS.map((th, idx) => {
        const geom = buildThreadedStrandPath(th.id, layout, idx);
        return {
          id: th.id,
          name: th.name,
          shortLabel: STRAND_GATE_SHORT_LABELS[th.id],
          laneIdx: Math.max(0, THREAD_LANE_ORDER.indexOf(th.id)),
          color: palette.threadColors[th.id],
          d: geom.pathD,
          origin: geom.origin,
          gate: geom.gate,
          anchors: geom.anchors,
        };
      }),
    [layout, palette.threadColors]
  );

  const activeFocusId = hoveredId ?? selectedId;
  const isNodeInLineage = (id: string) =>
    id === selectedId || reach.upstreamIds.has(id) || reach.downstreamIds.has(id);

  // Initial viewBox snapshot (kept smoothly updated via RAF DOM mutations in applyCameraToDom)
  const snapCam = renderedCamRef.current;
  const vbW = viewport.w / snapCam.zoom;
  const vbH = viewport.h / snapCam.zoom;
  const vbX = snapCam.x - vbW / 2;
  const vbY = snapCam.y - vbH / 2;
  const translateX = viewport.w / 2 - snapCam.x * snapCam.zoom;
  const translateY = viewport.h / 2 - snapCam.y * snapCam.zoom;

  const getPinchMetrics = () => {
    const pts = Array.from(activePointersRef.current.values());
    if (pts.length < 2 || !containerRef.current) return null;
    const rect = containerRef.current.getBoundingClientRect();
    const p1 = pts[0];
    const p2 = pts[1];
    return {
      dist: Math.hypot(p2.x - p1.x, p2.y - p1.y),
      midX: (p1.x + p2.x) / 2 - rect.left,
      midY: (p1.y + p2.y) / 2 - rect.top,
      vpW: rect.width || viewportRef.current.w,
      vpH: rect.height || viewportRef.current.h,
    };
  };

  const armSuppressClickReset = () => {
    if (suppressTimerRef.current !== null) {
      window.clearTimeout(suppressTimerRef.current);
    }
    suppressTimerRef.current = window.setTimeout(() => {
      suppressNodeClickRef.current = false;
      suppressTimerRef.current = null;
    }, 90);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    // Clear any stray page text selection so dragging a philosopher's name never drags a native text ghost
    try {
      const sel = window.getSelection?.();
      if (sel && sel.rangeCount > 0) {
        sel.removeAllRanges();
      }
    } catch {
      // Ignore selection API errors in restricted frames
    }

    if (suppressTimerRef.current !== null) {
      window.clearTimeout(suppressTimerRef.current);
      suppressTimerRef.current = null;
      suppressNodeClickRef.current = false;
    }

    const rawTarget = e.target;
    const targetEl =
      rawTarget instanceof Element
        ? rawTarget
        : (rawTarget as Node | null)?.parentElement ?? null;
    const startedOnNode = Boolean(targetEl?.closest('[data-node-trigger="true"]'));
    const startedOnJump = Boolean(targetEl?.closest('[data-lineage-jump="true"]'));
    const startedOnInteractive = startedOnNode || startedOnJump;
    const theoristNodeEl = targetEl?.closest('[data-theorist-id]') as Element | null;
    const theoristId = theoristNodeEl?.getAttribute('data-theorist-id') ?? null;

    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointersRef.current.size === 1) {
      pinchRef.current.active = false;

      // Pressing down on a philosopher (circle or name) arms immediate dragging with zero hold delay
      if (theoristId) {
        cancelNodeDrag();
        const currNode = layoutRef.current.nodeMap.get(theoristId);
        if (currNode) {
          const rect = e.currentTarget.getBoundingClientRect();
          const vp = viewportRef.current;
          const worldPt = screenToWorld(
            e.clientX - rect.left,
            e.clientY - rect.top,
            rect.width || vp.w,
            rect.height || vp.h,
            renderedCamRef.current
          );
          dragRef.current.active = false;
          dragRef.current.moved = false;
          dragRef.current.startedOnNode = true;
          nodeDragRef.current = {
            phase: 'pending',
            nodeId: theoristId,
            pointerId: e.pointerId,
            startClientX: e.clientX,
            startClientY: e.clientY,
            offsetWorldX: currNode.x - worldPt.x,
            offsetWorldY: currNode.y - worldPt.y,
            preDragCustomPos: customNodePositionsRef.current[theoristId]
              ? { ...customNodePositionsRef.current[theoristId] }
              : null,
          };
          return;
        }
      }

      if (!startedOnInteractive) {
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore synthetic events without capture support
        }
      }
      dragRef.current.active = true;
      dragRef.current.moved = false;
      dragRef.current.startedOnNode = startedOnInteractive;
      dragRef.current.startX = e.clientX;
      dragRef.current.startY = e.clientY;
      dragRef.current.camStartX = renderedCamRef.current.x;
      dragRef.current.camStartY = renderedCamRef.current.y;

      if (!startedOnInteractive) {
        isDraggingRef.current = true;
        setIsDragging(true);
      }
      return;
    }

    // Two or more active touch pointers: cancel any pending/active node drag and enter pinch-to-zoom
    cancelNodeDrag();
    if (activePointersRef.current.size >= 2) {
      const metrics = getPinchMetrics();
      if (!metrics) return;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture errors
      }
      onUserInteract();
      suppressNodeClickRef.current = true;
      dragRef.current.active = false;
      dragRef.current.moved = true;
      pinchRef.current.active = true;
      pinchRef.current.prevDist = metrics.dist;
      pinchRef.current.prevMidX = metrics.midX;
      pinchRef.current.prevMidY = metrics.midY;
      isDraggingRef.current = true;
      setIsDragging(true);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!activePointersRef.current.has(e.pointerId)) return;
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointersRef.current.size >= 2) {
      cancelNodeDrag();
      const metrics = getPinchMetrics();
      if (!metrics) return;
      if (!pinchRef.current.active) {
        pinchRef.current.active = true;
        pinchRef.current.prevDist = metrics.dist;
        pinchRef.current.prevMidX = metrics.midX;
        pinchRef.current.prevMidY = metrics.midY;
        return;
      }

      const next = pinchCameraStep(
        renderedCamRef.current,
        pinchRef.current.prevDist,
        metrics.dist,
        pinchRef.current.prevMidX,
        pinchRef.current.prevMidY,
        metrics.midX,
        metrics.midY,
        metrics.vpW,
        metrics.vpH,
        layout
      );
      pinchRef.current.prevDist = metrics.dist;
      pinchRef.current.prevMidX = metrics.midX;
      pinchRef.current.prevMidY = metrics.midY;
      suppressNodeClickRef.current = true;
      onUserInteract();
      setCameraTarget(next, true);
      return;
    }

    // Immediate philosopher drag as soon as pointer moves past tap-slop threshold (zero hold delay)
    if (
      nodeDragRef.current.phase === 'pending' &&
      nodeDragRef.current.pointerId === e.pointerId &&
      nodeDragRef.current.nodeId
    ) {
      const moveDx = e.clientX - nodeDragRef.current.startClientX;
      const moveDy = e.clientY - nodeDragRef.current.startClientY;
      if (Math.hypot(moveDx, moveDy) <= NODE_DRAG_START_PX) {
        return;
      }
      nodeDragRef.current.phase = 'dragging';
      suppressNodeClickRef.current = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore synthetic events without capture support
      }
      onUserInteract();
      setDraggingNodeId(nodeDragRef.current.nodeId);
    }

    if (
      nodeDragRef.current.phase === 'dragging' &&
      nodeDragRef.current.pointerId === e.pointerId &&
      nodeDragRef.current.nodeId
    ) {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vp = viewportRef.current;
      const worldPt = screenToWorld(
        e.clientX - rect.left,
        e.clientY - rect.top,
        rect.width || vp.w,
        rect.height || vp.h,
        renderedCamRef.current
      );
      const nextPos = clampNodePosition(
        {
          x: worldPt.x + nodeDragRef.current.offsetWorldX,
          y: worldPt.y + nodeDragRef.current.offsetWorldY,
        },
        baseLayout
      );
      const draggedId = nodeDragRef.current.nodeId;
      onNodePositionChange(draggedId, nextPos);

      // Live magnetic drop-target check against other visible philosophers
      const activeGathered = gatheredResultRef.current;
      const excludedIds = activeGathered
        ? new Set(
            layoutRef.current.nodes
              .filter((n) => !activeGathered.targetIdSet.has(n.id))
              .map((n) => n.id)
          )
        : undefined;
      const collisionTarget = findDropCollisionTarget(
        draggedId,
        nextPos,
        layoutRef.current.nodes,
        excludedIds
      );
      const nextTargetId = collisionTarget?.id ?? null;
      if (dropTargetIdRef.current !== nextTargetId) {
        dropTargetIdRef.current = nextTargetId;
        setDropTargetId(nextTargetId);
      }
      return;
    }

    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const moveThreshold = dragRef.current.startedOnNode ? 7 : 4;
    if (!dragRef.current.moved && Math.hypot(dx, dy) > moveThreshold) {
      dragRef.current.moved = true;
      suppressNodeClickRef.current = true;
      isDraggingRef.current = true;
      setIsDragging(true);
      onUserInteract();
      if (dragRef.current.startedOnNode) {
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore capture errors
        }
      }
    }
    if (!dragRef.current.moved && dragRef.current.startedOnNode) return;

    const zoom = renderedCamRef.current.zoom;
    const next = clampCamera(
      {
        zoom,
        x: dragRef.current.camStartX - dx / zoom,
        y: dragRef.current.camStartY - dy / zoom,
      },
      layout
    );
    setCameraTarget(next, true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore synthetic events
    }

    activePointersRef.current.delete(e.pointerId);

    const wasDraggingNode =
      nodeDragRef.current.phase === 'dragging' && nodeDragRef.current.pointerId === e.pointerId;
    const droppedNodeId = wasDraggingNode ? nodeDragRef.current.nodeId : null;
    const droppedTargetId = wasDraggingNode ? dropTargetIdRef.current : null;
    const droppedPreDragPos = wasDraggingNode ? nodeDragRef.current.preDragCustomPos : null;

    if (nodeDragRef.current.pointerId === e.pointerId) {
      cancelNodeDrag();
    }

    if (wasDraggingNode) {
      dragRef.current.active = false;
      dragRef.current.moved = false;
      dragRef.current.startedOnNode = false;
      isDraggingRef.current = false;
      setIsDragging(false);
      armSuppressClickReset();
      if (droppedNodeId && droppedTargetId && onDropCompare) {
        onDropCompare(droppedNodeId, droppedTargetId, droppedPreDragPos);
      }
      return;
    }

    if (activePointersRef.current.size === 1) {
      // Seamlessly resume 1-finger pan with the remaining finger without camera jump
      const remaining = Array.from(activePointersRef.current.values())[0];
      pinchRef.current.active = false;
      dragRef.current.active = true;
      dragRef.current.moved = true;
      dragRef.current.startedOnNode = false;
      dragRef.current.startX = remaining.x;
      dragRef.current.startY = remaining.y;
      dragRef.current.camStartX = renderedCamRef.current.x;
      dragRef.current.camStartY = renderedCamRef.current.y;
      return;
    }

    if (activePointersRef.current.size === 0) {
      const hadGesture = dragRef.current.moved || pinchRef.current.active;
      dragRef.current.active = false;
      dragRef.current.moved = false;
      dragRef.current.startedOnNode = false;
      pinchRef.current.active = false;
      isDraggingRef.current = false;
      setIsDragging(false);
      if (hadGesture) {
        armSuppressClickReset();
      }
    }
  };

  // First tap/click lights up the thinker and lineage; tapping an already-lit thinker opens the monograph
  const handleNodeClick = (id: string) => {
    if (suppressNodeClickRef.current) return;
    onUserInteract();
    const { nextSelectedId, openDossier } = resolveNodeTapAction(id, selectedId, dossierOpen);
    onSelectTheorist(nextSelectedId, openDossier);
  };

  // Clicking a lineage waypoint or hub-safe marching-ants curve glides smoothly to the connected philosopher
  const handleLineageJump = useCallback(
    (destinationId: string) => {
      if (suppressNodeClickRef.current) return;
      onUserInteract();
      setHoveredEdgeKey(null);
      setHoveredId(null);
      onSelectTheorist(destinationId, false);

      const destNode = layoutRef.current.nodeMap.get(destinationId);
      if (!destNode) return;
      const curr = targetCamRef.current;
      const vp = viewportRef.current;
      const isVert =
        layoutRef.current.mode === 'sero' || layoutRef.current.mode === 'phone';
      const isPhone = layoutRef.current.mode === 'phone';
      const maxPortraitZoom = isPhone
        ? Math.min(1.04, Math.max(0.42, (vp.w * 0.96) / layoutRef.current.width))
        : Math.min(0.84, Math.max(0.38, (vp.w * 0.94) / layoutRef.current.width));
      const targetZoom = isVert
        ? Math.max(Math.min(curr.zoom, maxPortraitZoom), Math.min(0.76, maxPortraitZoom))
        : Math.max(curr.zoom, 0.8);

      setCameraTarget(
        clampCamera(
          {
            x: isVert
              ? targetZoom <= maxPortraitZoom + 0.02
                ? layoutRef.current.width / 2
                : destNode.x
              : destNode.x,
            y: isVert ? destNode.y : layoutRef.current.height / 2,
            zoom: targetZoom,
          },
          layoutRef.current
        )
      );
    },
    [onSelectTheorist, onUserInteract, setCameraTarget]
  );

  // Show subtle 9:16 Sero corner crop marks only when Sero mode is full-width and not gathered across desktop
  const showSeroCropMarks =
    !dossierOpen && !strandGathered && displayMode === 'sero' && viewport.w / Math.max(1, viewport.h) > 0.85;
  const cropTop = 62;
  const cropBottom = Math.max(cropTop + 200, viewport.h - (themeMode === 'colourful' ? 128 : 102));
  const cropH = cropBottom - cropTop;
  const cropW = Math.min(viewport.w - 48, cropH * (9 / 16));
  const cropLeft = (viewport.w - cropW) / 2;

  return (
    <div
      ref={containerRef}
      data-testid="living-theory-canvas"
      data-camera-x={snapCam.x.toFixed(1)}
      data-camera-y={snapCam.y.toFixed(1)}
      data-camera-zoom={snapCam.zoom.toFixed(3)}
      data-ribbons-visible={showStrandRibbons ? 'true' : 'false'}
      data-dragging-node={draggingNodeId ?? ''}
      data-drop-target={dropTargetId ?? ''}
      data-strand-gathered={strandGathered ? 'true' : 'false'}
      data-custom-count={String(customCount)}
      aria-label="Interactive full-screen literary theory timeline and lineage observatory"
      draggable={false}
      onMouseDown={(e) => {
        if (e.button === 0) {
          e.preventDefault();
        }
      }}
      onDragStart={(e) => e.preventDefault()}
      onContextMenu={(e) => e.preventDefault()}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`canvas-no-select relative w-full h-full overflow-hidden select-none touch-none transition-colors duration-300 ${
        isDragging || draggingNodeId ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={{
        touchAction: 'none',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        WebkitTouchCallout: 'none',
        backgroundColor: palette.canvasBg,
        backgroundImage: `linear-gradient(to right, ${palette.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${palette.gridLine} 1px, transparent 1px)`,
        backgroundSize: `${Math.max(48, 140 * snapCam.zoom)}px ${Math.max(48, 140 * snapCam.zoom)}px`,
        backgroundPosition: `${translateX}px ${translateY}px`,
      }}
    >
      {/* Subtle Ambient Atmospheric Spotlight centered behind active theorist */}
      {selectedNode && (
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(660px circle at ${
              selectedNode.x * snapCam.zoom + translateX
            }px ${
              selectedNode.y * snapCam.zoom + translateY
            }px, ${selectedPrimaryColor}${palette.spotlightAlpha} 0%, ${selectedPrimaryColor}0A 44%, transparent 74%)`,
          }}
        />
      )}

      {/* Viewport-Clipped Pure Vector Observatory */}
      <svg
        ref={svgRef}
        width={viewport.w}
        height={viewport.h}
        viewBox={`${vbX.toFixed(2)} ${vbY.toFixed(2)} ${vbW.toFixed(2)} ${vbH.toFixed(2)}`}
        className="block w-full h-full touch-none select-none"
        style={{ userSelect: 'none', WebkitUserSelect: 'none' }}
      >
        {/* 0. Purposeful Historical Epoch Pigment Wash Bands (visible in Colourful Mode) */}
        {palette.eraAuraOpacity > 0 && (
          <defs>
            {layout.eraMarkers.map((marker) => {
              const auraColor = palette.eraAuras[marker.era.id];
              if (!auraColor || auraColor === 'transparent') return null;
              return isVerticalMode ? (
                <linearGradient
                  key={`grad-${marker.era.id}`}
                  id={`era-wash-${marker.era.id}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor={auraColor} stopOpacity={0} />
                  <stop offset="16%" stopColor={auraColor} stopOpacity={palette.eraAuraOpacity} />
                  <stop offset="84%" stopColor={auraColor} stopOpacity={palette.eraAuraOpacity} />
                  <stop offset="100%" stopColor={auraColor} stopOpacity={0} />
                </linearGradient>
              ) : (
                <linearGradient
                  key={`grad-${marker.era.id}`}
                  id={`era-wash-${marker.era.id}`}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor={auraColor} stopOpacity={0} />
                  <stop offset="14%" stopColor={auraColor} stopOpacity={palette.eraAuraOpacity} />
                  <stop offset="86%" stopColor={auraColor} stopOpacity={palette.eraAuraOpacity} />
                  <stop offset="100%" stopColor={auraColor} stopOpacity={0} />
                </linearGradient>
              );
            })}
          </defs>
        )}
        {palette.eraAuraOpacity > 0 &&
          layout.eraMarkers.map((marker, idx) => {
            const auraColor = palette.eraAuras[marker.era.id];
            if (!auraColor || auraColor === 'transparent') return null;
            const nextPos =
              layout.eraMarkers[idx + 1]?.axisPos ??
              (isVerticalMode ? layout.height : layout.width);
            const bandSpan = Math.max(120, nextPos - marker.axisPos);

            return isVerticalMode ? (
              <rect
                key={`aura-${marker.era.id}`}
                x={-160}
                y={marker.axisPos}
                width={layout.width + 320}
                height={bandSpan}
                fill={`url(#era-wash-${marker.era.id})`}
              />
            ) : (
              <rect
                key={`aura-${marker.era.id}`}
                x={marker.axisPos}
                y={-120}
                width={bandSpan}
                height={layout.height + 240}
                fill={`url(#era-wash-${marker.era.id})`}
              />
            );
          })}

        {/* 1. Philosopher-Threaded Conceptual Strand Ribbons (toggleable via Strand Lines control) */}
        {showStrandRibbons &&
          threadedStrands.map((sp) => {
            const visuals = getSilkThreadVisuals(
              threadIllumination,
              sp.id,
              palette.silkOpacity,
              palette.silkFocusedOpacity
            );
            if (visuals.opacity <= 0 || !sp.d) return null;
            const isSingleFocused = activeThreadId === sp.id;
            const domainDimScale = activeDomainDef ? 0.24 : 1;
            const effectiveOpacity = visuals.opacity * domainDimScale;
            const effectiveGlow = activeDomainDef ? 0 : visuals.glowOpacity;
            return (
              <g
                key={sp.id}
                data-silk-thread={sp.id}
                data-silk-opacity={effectiveOpacity.toFixed(2)}
                data-anchor-count={sp.anchors.length}
              >
                {effectiveGlow > 0 && (
                  <path
                    d={sp.d}
                    fill="none"
                    stroke={sp.color}
                    strokeWidth={visuals.glowWidth}
                    strokeOpacity={effectiveGlow}
                    strokeLinecap="round"
                  />
                )}
                <path
                  d={sp.d}
                  fill="none"
                  stroke={sp.color}
                  strokeWidth={visuals.strokeWidth}
                  strokeOpacity={effectiveOpacity}
                  strokeLinecap="round"
                />
                {/* Origin anchor bead where this strand physically emerges from beneath the Nucleus */}
                <circle
                  aria-hidden="true"
                  cx={sp.origin.x}
                  cy={sp.origin.y}
                  r={isSingleFocused ? 2.8 : 2}
                  fill={sp.color}
                  fillOpacity={Math.min(0.95, effectiveOpacity + 0.25)}
                />
                {/* Luminous collar anchors showing every philosopher physically threaded by this strand */}
                {isSingleFocused &&
                  !activeDomainDef &&
                  sp.anchors.map((pt) => (
                    <circle
                      key={`anchor-${sp.id}-${pt.id}`}
                      cx={pt.x}
                      cy={pt.y}
                      r={36}
                      fill="none"
                      stroke={sp.color}
                      strokeWidth={1.35}
                      strokeOpacity={0.72}
                      strokeDasharray="3 4"
                    />
                  ))}
              </g>
            );
          })}

        {/* 1A. Interactive Strand Origin Gates (where every colored strand spreads cleanly into its lane) */}
        {threadedStrands.map((sp) => {
          const isSingleFocused = activeThreadId === sp.id && !activeDomainDef;
          const threadsOff = threadIllumination.kind === 'off';
          const isLit =
            isSingleFocused ||
            (!activeDomainDef && threadIllumination.kind === 'all') ||
            (!activeDomainDef && !threadsOff && activeThreadId === null);
          const gateOpacity = activeDomainDef
            ? 0.22
            : threadsOff
              ? 0.42
              : isSingleFocused
                ? 1
                : isLit
                  ? 0.88
                  : 0.26;
          const labelYOffset = sp.laneIdx % 2 === 0 ? 17 : 31;

          return (
            <g
              key={`strand-gate-${sp.id}`}
              transform={`translate(${sp.gate.x}, ${sp.gate.y})`}
              data-node-trigger="true"
              data-testid={`strand-gate-${sp.id}`}
              role="button"
              tabIndex={0}
              aria-label={`${sp.name} strand — ${isSingleFocused ? 'turn off highlight' : 'illuminate strand'}`}
              aria-pressed={isSingleFocused}
              className="cursor-pointer focus:outline-none"
              opacity={gateOpacity}
              onClick={(e) => {
                e.stopPropagation();
                if (suppressNodeClickRef.current) return;
                onUserInteract();
                onToggleThread?.(sp.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onUserInteract();
                  onToggleThread?.(sp.id);
                }
              }}
            >
              <circle cx={0} cy={0} r={18} fill="transparent" />
              {isSingleFocused && (
                <circle
                  cx={0}
                  cy={0}
                  r={8.5}
                  fill={sp.color}
                  fillOpacity={0.22}
                  stroke={sp.color}
                  strokeWidth={1.2}
                  strokeOpacity={0.85}
                />
              )}
              <circle
                cx={0}
                cy={0}
                r={isSingleFocused ? 4.4 : 3.2}
                fill={sp.color}
                stroke={palette.textHaloStroke}
                strokeWidth={1.4}
              />
              <text
                x={isVerticalMode ? 0 : 10}
                y={isVerticalMode ? labelYOffset : 3}
                textAnchor={isVerticalMode ? 'middle' : 'start'}
                fill={isSingleFocused ? palette.textPrimary : sp.color}
                stroke={palette.textHaloStroke}
                strokeWidth={4}
                strokeLinejoin="round"
                paintOrder="stroke"
                fontSize={isPhoneMode ? 8 : 8.5}
                fontWeight={isSingleFocused ? 600 : 500}
                letterSpacing="1.1"
                fontFamily="IBM Plex Mono, monospace"
              >
                {sp.shortLabel}
              </text>
            </g>
          );
        })}

        {/* 1B. The Philosophical Nucleus Circular Cloud Crown */}
        {(() => {
          const threadsOff = threadIllumination.kind === 'off';
          const realityColor = palette.threadColors['reality-hyperreality'];
          const realityFocused =
            activeThreadId === 'reality-hyperreality' ||
            threadIllumination.kind === 'all' ||
            Boolean(activeDomainDef);
          const nucleusX = layout.nucleusCenter.x;
          const nucleusY = layout.nucleusCenter.y;
          const coreR = isVerticalMode ? (isPhoneMode ? 96 : 116) : 104;

          return (
            <g data-testid="reality-central-axis">
              {/* Circular Philosophical Nucleus Astrolabe Cloud (positioned cleanly above title & timeline) */}
              <g
                data-testid="philosophical-nucleus-core"
                transform={`translate(${nucleusX}, ${nucleusY})`}
                opacity={threadsOff && !activeDomainDef ? 0.42 : 1}
              >

                {/* Concentric Astrolabe Rings */}
                <circle
                  aria-hidden="true"
                  cx={0}
                  cy={0}
                  r={coreR + 28}
                  fill={realityColor}
                  fillOpacity={realityFocused ? 0.08 : 0.035}
                  stroke={realityColor}
                  strokeWidth={0.85}
                  strokeOpacity={realityFocused ? 0.42 : 0.18}
                  strokeDasharray="2 6"
                />
                <circle
                  aria-hidden="true"
                  cx={0}
                  cy={0}
                  r={coreR}
                  fill="none"
                  stroke={realityColor}
                  strokeWidth={realityFocused ? 1.65 : 1.1}
                  strokeOpacity={realityFocused ? 0.72 : 0.34}
                />
                <circle
                  aria-hidden="true"
                  cx={0}
                  cy={0}
                  r={coreR * 0.66}
                  fill="none"
                  stroke={realityColor}
                  strokeWidth={0.95}
                  strokeOpacity={realityFocused ? 0.55 : 0.25}
                  strokeDasharray="4 4"
                />
                <circle
                  aria-hidden="true"
                  cx={0}
                  cy={0}
                  r={10}
                  fill={realityColor}
                  fillOpacity={realityFocused ? 0.3 : 0.14}
                  stroke={realityColor}
                  strokeWidth={1.3}
                  strokeOpacity={realityFocused ? 0.92 : 0.55}
                />

                {/* Interactive Middle Circle Trigger: lights up whole Nucleus & all 12 strands (or toggles off) */}
                <circle
                  cx={0}
                  cy={0}
                  r={coreR * 0.68}
                  fill="transparent"
                  data-node-trigger="true"
                  data-testid="nucleus-center-trigger"
                  role="button"
                  tabIndex={0}
                  aria-label={
                    threadIllumination.kind === 'all' && !activeDomainDef
                      ? 'Turn off full Philosophical Nucleus and strands'
                      : 'Illuminate full Philosophical Nucleus and all 12 strands'
                  }
                  aria-pressed={threadIllumination.kind === 'all' && !activeDomainDef}
                  className="cursor-pointer focus:outline-none"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (suppressNodeClickRef.current) return;
                    onUserInteract();
                    onToggleNucleusCenter?.();
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onUserInteract();
                      onToggleNucleusCenter?.();
                    }
                  }}
                />

                {/* Six Inscribed Interactive Philosophical Dimensions around the Nucleus Ring */}
                {NUCLEUS_RING_ITEMS.map((item, idx) => {
                  const angle = (idx * Math.PI) / 3 - Math.PI / 2;
                  const lx = Math.cos(angle) * (coreR + 18);
                  const ly = Math.sin(angle) * (coreR + 18);
                  const tx = Math.cos(angle) * coreR;
                  const ty = Math.sin(angle) * coreR;
                  const isDomainActive = activeNucleusDomain === item.id;
                  const labelOpacity = activeDomainDef
                    ? isDomainActive
                      ? 1
                      : 0.36
                    : realityFocused
                      ? 0.94
                      : 0.62;
                  const dotOpacity = activeDomainDef
                    ? isDomainActive
                      ? 1
                      : 0.28
                    : realityFocused
                      ? 0.9
                      : 0.48;
                  return (
                    <g
                      key={item.id}
                      data-node-trigger="true"
                      data-testid={`nucleus-domain-trigger-${item.id}`}
                      role="button"
                      tabIndex={0}
                      aria-label={`${item.label} — ${isDomainActive ? 'clear focus' : 'illuminate this dimension on canvas'}`}
                      aria-pressed={isDomainActive}
                      className="cursor-pointer focus:outline-none"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (suppressNodeClickRef.current) return;
                        onUserInteract();
                        onToggleNucleusDomain?.(item.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onUserInteract();
                          onToggleNucleusDomain?.(item.id);
                        }
                      }}
                    >
                      <circle cx={lx} cy={ly} r={24} fill="transparent" />
                      {isDomainActive && (
                        <circle
                          cx={tx}
                          cy={ty}
                          r={6.5}
                          fill={realityColor}
                          fillOpacity={0.28}
                        />
                      )}
                      <circle
                        cx={tx}
                        cy={ty}
                        r={isDomainActive ? 3.5 : 2.5}
                        fill={realityColor}
                        fillOpacity={dotOpacity}
                      />
                      <text
                        x={lx}
                        y={ly + 3}
                        textAnchor="middle"
                        fill={realityColor}
                        fillOpacity={labelOpacity}
                        stroke={palette.textHaloStroke}
                        strokeWidth={4}
                        strokeLinejoin="round"
                        paintOrder="stroke"
                        fontSize="8.5"
                        fontWeight={isDomainActive ? 600 : 400}
                        letterSpacing="1.6"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {item.label}
                      </text>
                    </g>
                  );
                })}

                {/* Title & Open-Question Inscriptions placed cleanly beneath the circular Nucleus cloud */}
                <text
                  aria-hidden="true"
                  x={0}
                  y={coreR + 58}
                  textAnchor="middle"
                  fill={realityColor}
                  fillOpacity={realityFocused ? 0.96 : 0.82}
                  stroke={palette.textHaloStroke}
                  strokeWidth={5}
                  strokeLinejoin="round"
                  paintOrder="stroke"
                  fontSize="10"
                  letterSpacing="2.2"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  THE PHILOSOPHICAL NUCLEUS · REALITY, TRUTH &amp; EXISTENCE
                </text>
                <text
                  aria-hidden="true"
                  x={0}
                  y={coreR + 78}
                  textAnchor="middle"
                  fill={palette.textMuted}
                  fillOpacity={realityFocused ? 0.92 : 0.68}
                  stroke={palette.textHaloStroke}
                  strokeWidth={4}
                  strokeLinejoin="round"
                  paintOrder="stroke"
                  fontSize="8.5"
                  letterSpacing="1.8"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  PERCEIVED · UNDERSTOOD · REPRESENTED · CONSTRUCTED · SIMULATED
                </text>
              </g>

              {/* Radiating cross-filaments linking Nucleus thinkers outward to every other strand they touch */}
              {!threadsOff &&
                !activeDomainDef &&
                layout.nodes
                  .filter((n) => n.theorist.threads.includes('reality-hyperreality'))
                  .map((node) => {
                    const isActiveNode = node.id === activeFocusId;
                    const otherThreads = node.theorist.threads.filter(
                      (th) => th !== 'reality-hyperreality'
                    );
                    if (!realityFocused && !isActiveNode) return null;

                    return (
                      <g key={`radiate-${node.id}`} aria-hidden="true">
                        {/* Anchor tick on the central Philosophical Nucleus spine */}
                        <circle
                          cx={isVerticalMode ? centerAxis : node.x}
                          cy={isVerticalMode ? node.y : centerAxis}
                          r={isActiveNode ? 4.2 : 3}
                          fill={realityColor}
                          fillOpacity={isActiveNode ? 0.95 : 0.72}
                        />
                        {otherThreads.map((th) => {
                          const targetLane = layout.threadLaneOffsets[th];
                          const strandColor = palette.threadColors[th];
                          if (isVerticalMode) {
                            const midX = (centerAxis + targetLane) / 2;
                            return (
                              <g key={`rad-${node.id}-${th}`}>
                                <path
                                  d={`M ${centerAxis} ${node.y} Q ${midX} ${node.y - 16}, ${targetLane} ${node.y}`}
                                  fill="none"
                                  stroke={strandColor}
                                  strokeWidth={isActiveNode ? 1.55 : 1.05}
                                  strokeOpacity={isActiveNode ? 0.68 : 0.36}
                                  strokeDasharray="3 4"
                                />
                                <circle
                                  cx={targetLane}
                                  cy={node.y}
                                  r={2.5}
                                  fill={strandColor}
                                  fillOpacity={isActiveNode ? 0.85 : 0.55}
                                />
                              </g>
                            );
                          }
                          const midY = (centerAxis + targetLane) / 2;
                          return (
                            <g key={`rad-${node.id}-${th}`}>
                              <path
                                d={`M ${node.x} ${centerAxis} Q ${node.x + 16} ${midY}, ${node.x} ${targetLane}`}
                                fill="none"
                                stroke={strandColor}
                                strokeWidth={isActiveNode ? 1.55 : 1.05}
                                strokeOpacity={isActiveNode ? 0.68 : 0.36}
                                strokeDasharray="3 4"
                              />
                              <circle
                                cx={node.x}
                                cy={targetLane}
                                r={2.5}
                                fill={strandColor}
                                fillOpacity={isActiveNode ? 0.85 : 0.55}
                              />
                            </g>
                          );
                        })}
                      </g>
                    );
                  })}
            </g>
          );
        })()}

        {/* 2. Era Epoch Meridians & Monumental Chronological Titles (dim gently when circles are rearranged or gathered) */}
        <g
          data-testid="era-epoch-markers"
          opacity={strandGathered ? 0.14 : isLayoutModified ? 0.38 : 1}
          style={{ transition: 'opacity 300ms ease' }}
        >
        {layout.eraMarkers.map(({ era, axisPos }) => {
          const eraColor =
            themeMode === 'colourful' && palette.eraAuras[era.id] !== 'transparent'
              ? palette.eraAuras[era.id]
              : palette.textPrimary;

          return isVerticalMode ? (
            <g key={era.id}>
              <line
                x1={52}
                y1={axisPos}
                x2={layout.width - 52}
                y2={axisPos}
                stroke={eraColor}
                strokeOpacity={themeMode === 'colourful' ? 0.45 : themeMode === 'light' ? 0.2 : 0.14}
                strokeWidth={themeMode === 'colourful' ? 1.5 : 1}
              />
              <text
                x={56}
                y={axisPos - 10}
                fill={isPhoneMode ? palette.textSecondary : palette.textMuted}
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                {era.index} · {era.span.toUpperCase()}
              </text>
              <text
                x={layout.width - 56}
                y={axisPos - 8}
                textAnchor="end"
                fill={themeMode === 'colourful' ? eraColor : palette.textPrimary}
                fillOpacity={0.92}
                fontSize="22"
                fontWeight="500"
                fontFamily="Cormorant Garamond, Georgia, serif"
              >
                {era.name}
              </text>
            </g>
          ) : (
            <g key={era.id}>
              <line
                x1={axisPos}
                y1={56}
                x2={axisPos}
                y2={layout.height - 56}
                stroke={eraColor}
                strokeOpacity={themeMode === 'colourful' ? 0.45 : themeMode === 'light' ? 0.2 : 0.14}
                strokeWidth={themeMode === 'colourful' ? 1.5 : 1}
              />
              <text
                x={axisPos + 12}
                y={76}
                fill={palette.textMuted}
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                {era.index} · {era.span.toUpperCase()}
              </text>
              <text
                x={axisPos + 12}
                y={104}
                fill={themeMode === 'colourful' ? eraColor : palette.textPrimary}
                fillOpacity={0.94}
                fontSize="23"
                fontWeight="500"
                fontFamily="Cormorant Garamond, Georgia, serif"
              >
                {era.shortName}
              </text>
            </g>
          );
        })}
        </g>

        {/* 3. Intellectual Lineage Bezier Curves + Luminous Flowing Thought Currents + Hub-Safe Clickable Jump Streams */}
        {allEdges.map((edge) => {
          const src = layout.nodeMap.get(edge.sourceId);
          const dst = layout.nodeMap.get(edge.targetId);
          if (!src || !dst) return null;

          const edgeKey = getEdgeKey(edge.sourceId, edge.targetId);
          const isDirect = edge.sourceId === activeFocusId || edge.targetId === activeFocusId;
          const isSelectedDirect = edge.sourceId === selectedId || edge.targetId === selectedId;
          const isChain = isNodeInLineage(edge.sourceId) && isNodeInLineage(edge.targetId);
          const matchesThread =
            activeThreadId === null || edge.sharedThreads.includes(activeThreadId);

          const jumpMeta = directJumpMap.get(edgeKey);
          const isHoveredEdge = hoveredEdgeKey === edgeKey;
          const isDimmedByOtherHoveredEdge =
            hoveredEdgeKey !== null && !isHoveredEdge && isSelectedDirect;

          const curve = getEdgeCurve(src, dst, displayMode);
          const pathD = `M ${curve.x0} ${curve.y0} C ${curve.cx1} ${curve.cy1}, ${curve.cx2} ${curve.cy2}, ${curve.x1} ${curve.y1}`;

          // In Colourful mode, every lineage curve color-codes its semantic relation (extends/ruptures/reframes)
          const baseColor =
            themeMode === 'colourful'
              ? palette.relationColors[edge.relation]
              : edge.relation === 'ruptures'
                ? palette.relationColors.ruptures
                : palette.threadColors[edge.sharedThreads[0]] ?? palette.accent;

          // When thicker strand ribbons are turned off, boost fine lineage filaments so moving animations shine cleanly
          const ribbonOffBoost = !showStrandRibbons ? 0.16 : 0;
          const bothInDomain =
            Boolean(activeDomainDef) &&
            domainTheoristSet.has(edge.sourceId) &&
            domainTheoristSet.has(edge.targetId);
          const touchesDomain =
            Boolean(activeDomainDef) &&
            (domainTheoristSet.has(edge.sourceId) || domainTheoristSet.has(edge.targetId));
          const baseOpacity = activeDomainDef
            ? bothInDomain
              ? 0.82
              : touchesDomain
                ? 0.34
                : 0.05
            : threadIllumination.kind === 'off'
              ? isDirect
                ? 0.9
                : !showStrandRibbons
                  ? 0.24
                  : 0.08
              : threadIllumination.kind === 'all'
                ? isDirect
                  ? 0.98
                  : isChain
                    ? Math.min(0.88, 0.68 + ribbonOffBoost)
                    : Math.min(0.62, (themeMode === 'light' ? 0.44 : 0.36) + ribbonOffBoost)
                : !matchesThread
                  ? 0.04
                  : isDirect
                    ? 0.96
                    : isChain
                      ? Math.min(0.76, 0.52 + ribbonOffBoost)
                      : Math.min(0.42, (themeMode === 'light' ? 0.24 : 0.18) + ribbonOffBoost);

          const opacity = isHoveredEdge
            ? 1
            : isDimmedByOtherHoveredEdge
              ? Math.max(0.22, baseOpacity * 0.36)
              : baseOpacity;

          const dash =
            edge.relation === 'ruptures'
              ? '7 5'
              : edge.relation === 'reframes'
                ? '2.5 5'
                : undefined;

          const mid = isDirect ? sampleCubicBezier(curve, 0.5) : null;
          const spanDist = Math.hypot(dst.x - src.x, dst.y - src.y);
          const showBadge =
            Boolean(mid) &&
            !isHoveredEdge &&
            (Boolean(hoveredId) || spanDist < 420);

          const shouldAnimateStream =
            isHoveredEdge ||
            (activeDomainDef
              ? bothInDomain || (isDirect && touchesDomain)
              : matchesThread && (isDirect || (!showStrandRibbons && isChain)));

          return (
            <g
              key={`${edge.sourceId}-${edge.targetId}`}
              data-edge-key={edgeKey}
              data-edge-hovered={isHoveredEdge ? 'true' : 'false'}
            >
              {/* Soft outer halo when user hovers this specific lineage line or its waypoint */}
              {isHoveredEdge && (
                <path
                  d={pathD}
                  fill="none"
                  stroke={baseColor}
                  strokeWidth={8.5}
                  strokeOpacity={0.22}
                  strokeLinecap="round"
                  className="pointer-events-none"
                />
              )}

              <path
                d={pathD}
                fill="none"
                stroke={baseColor}
                strokeWidth={isHoveredEdge ? 3.5 : isDirect ? 2.5 : isChain ? 1.55 : 1.05}
                strokeOpacity={opacity}
                strokeDasharray={dash}
                className="pointer-events-none"
              />

              {/* Animated luminous light-current flowing along intellectual lineage curves */}
              {shouldAnimateStream && (
                <path
                  d={pathD}
                  fill="none"
                  stroke={themeMode === 'light' ? baseColor : palette.sigilSelectedStroke}
                  strokeWidth={isHoveredEdge ? 3.2 : isDirect ? 2.6 : 1.9}
                  strokeOpacity={
                    isHoveredEdge
                      ? 1
                      : isDimmedByOtherHoveredEdge
                        ? 0.28
                        : isDirect
                          ? themeMode === 'light'
                            ? 0.95
                            : 0.9
                          : themeMode === 'light'
                            ? 0.65
                            : 0.55
                  }
                  strokeLinecap="round"
                  strokeDasharray="24 196"
                  className="animate-thread-stream pointer-events-none"
                />
              )}

              {/* Hub-safe clickable hit-path along the body of the selected philosopher's glowing stream (trimmed 115px clear of converging hubs) */}
              {jumpMeta?.trimmedHitPathD && (
                <path
                  d={jumpMeta.trimmedHitPathD}
                  fill="none"
                  stroke="transparent"
                  strokeWidth={18}
                  strokeLinecap="round"
                  data-lineage-jump="true"
                  data-lineage-edge={edgeKey}
                  data-jump-target={jumpMeta.destinationId}
                  data-testid={`lineage-curve-hit-${jumpMeta.destinationId}`}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredEdgeKey(edgeKey)}
                  onMouseLeave={() =>
                    setHoveredEdgeKey((curr) => (curr === edgeKey ? null : curr))
                  }
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLineageJump(jumpMeta.destinationId);
                  }}
                />
              )}

              {/* Crisp relation caption on midpoint of short/hovered direct lineage edges */}
              {showBadge && mid && (
                <g transform={`translate(${mid.x}, ${mid.y})`} className="pointer-events-none">
                  <rect
                    x={-30}
                    y={-9}
                    width={60}
                    height={18}
                    fill={palette.surfaceBg}
                    fillOpacity={0.96}
                    stroke={baseColor}
                    strokeOpacity={0.65}
                    strokeWidth={0.95}
                  />
                  <text
                    x={0}
                    y={3.5}
                    textAnchor="middle"
                    fill={palette.textPrimary}
                    fontSize="9.5"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {edge.relation}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* 4. All 71 Interactive Philosophical Geometric Sigils & Sculptural Typography */}
        {layout.nodes.map((node) => {
          const isSelected = node.id === selectedId;
          const isHovered = node.id === hoveredId;
          const isBeingDragged = node.id === draggingNodeId;
          const isDropTarget = node.id === dropTargetId;
          const inChain = isNodeInLineage(node.id);
          const isMatch = matchingIds.has(node.id);
          const inDomain = Boolean(activeDomainDef) && domainTheoristSet.has(node.id);
          const domainFocus = activeDomainDef ? (inDomain ? 'match' : 'dim') : 'none';
          const isGatheredMember = gatheredResult ? gatheredResult.targetIdSet.has(node.id) : false;
          const isBackgroundDimmed = Boolean(gatheredResult) && !isGatheredMember;

          const { sigilEmphasis, labelOpacity, useBrightLifespan } = getCanvasNodeVisualState({
            displayMode,
            themeMode,
            isSelected,
            isHovered: isHovered || isBeingDragged || isDropTarget,
            inChain,
            isMatch,
            threadIlluminationKind: threadIllumination.kind,
            domainFocus,
          });
          const isHoveredJumpDest = node.id === hoveredJumpDestinationId;
          const emphasis = isBackgroundDimmed
            ? 0.11
            : isBeingDragged || isDropTarget || isHoveredJumpDest
              ? 1
              : sigilEmphasis;
          const effectiveLabelOpacity =
            isBeingDragged && Boolean(dropTargetId)
              ? 0
              : isBackgroundDimmed
                ? 0.08
                : isBeingDragged || isDropTarget || isHoveredJumpDest
                  ? 1
                  : labelOpacity;
          const lifespanColor = useBrightLifespan ? palette.textSecondary : palette.textMuted;

          const color = inDomain
            ? palette.threadColors['reality-hyperreality']
            : activeThreadId && node.theorist.threads.includes(activeThreadId)
              ? palette.threadColors[activeThreadId]
              : palette.threadColors[node.theorist.threads[0]];

          const r = isBeingDragged || isDropTarget
            ? node.radius * 1.24
            : isSelected
              ? node.radius * 1.18
              : isHovered || inDomain
                ? node.radius * 1.08
                : node.radius;

          const gatheredPlacement = gatheredResult?.labelPlacements[node.id];
          const useCenteredLabel =
            !isVerticalMode || gatheredPlacement === 'above' || gatheredPlacement === 'below';
          const toRight =
            gatheredPlacement === 'right'
              ? true
              : gatheredPlacement === 'left'
                ? false
                : node.x >= layout.width / 2;
          const placeAbove =
            gatheredPlacement === 'above'
              ? true
              : gatheredPlacement === 'below'
                ? false
                : node.labelPlacement
                  ? node.labelPlacement === 'above'
                  : node.y < layout.height / 2;
          const showRegularWork = isSelected || isHovered || inDomain;
          const regularLabelY = placeAbove
            ? -(r + (showRegularWork ? 56 : 38))
            : r + 26;
          const firstWork = node.theorist.majorWorks[0]?.title ?? '';
          const shortWork = firstWork.length > 34 ? `${firstWork.slice(0, 32)}…` : firstWork;

          return (
            <g
              key={node.id}
              transform={`translate(${node.x}, ${node.y})`}
              data-node-trigger="true"
              data-theorist-id={node.id}
              data-node-x={node.x.toFixed(1)}
              data-node-y={node.y.toFixed(1)}
              data-gathered-member={isGatheredMember ? 'true' : 'false'}
              role="button"
              tabIndex={isBackgroundDimmed ? -1 : 0}
              aria-label={
                isSelected && !dossierOpen
                  ? `${node.theorist.name}, ${node.theorist.lifespan} — illuminated; select again to open monograph, or drag to move or drop onto another philosopher to compare`
                  : `${node.theorist.name}, ${node.theorist.lifespan}, ${node.theorist.movement} — select to illuminate lineage, or drag to move or drop onto another philosopher to compare`
              }
              aria-pressed={isSelected}
              onClick={(e) => {
                e.stopPropagation();
                handleNodeClick(node.id);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleNodeClick(node.id);
                }
              }}
              onMouseEnter={() => setHoveredId(node.id)}
              onMouseLeave={() => setHoveredId((curr) => (curr === node.id ? null : curr))}
              className={`${
                isBackgroundDimmed
                  ? 'pointer-events-none'
                  : isBeingDragged
                    ? 'cursor-grabbing'
                    : 'cursor-pointer'
              } focus:outline-none`}
            >
              {/* Generous invisible hit circle for easy tapping/clicking & immediate dragging */}
              <circle cx={0} cy={0} r={r + (isPhoneMode ? 22 : 16)} fill="transparent" />

              {/* Magnetic target ring when another philosopher is dragged over this circle to compare */}
              {isDropTarget && (
                <g aria-hidden="true" data-testid="magnetic-drop-ring">
                  <circle
                    cx={0}
                    cy={0}
                    r={r + 24}
                    fill={palette.accent}
                    fillOpacity={0.14}
                    stroke={palette.accent}
                    strokeWidth={1.8}
                    strokeOpacity={0.95}
                  />
                  <circle
                    cx={0}
                    cy={0}
                    r={r + 34}
                    fill="none"
                    stroke={color}
                    strokeWidth={1.3}
                    strokeOpacity={0.75}
                    strokeDasharray="5 5"
                    className="animate-orbit-ring"
                  />
                </g>
              )}

              {/* Luminous lifted halo when philosopher circle is detached & actively being dragged */}
              {isBeingDragged && (
                <g aria-hidden="true">
                  <circle
                    cx={0}
                    cy={0}
                    r={r + 16}
                    fill={color}
                    fillOpacity={0.12}
                    stroke={color}
                    strokeWidth={1.6}
                    strokeOpacity={0.92}
                    strokeDasharray="4 4"
                  />
                </g>
              )}

              {inDomain && !isSelected && !isBeingDragged && !isDropTarget && (
                <circle
                  cx={0}
                  cy={0}
                  r={r + 8}
                  fill="none"
                  stroke={palette.threadColors['reality-hyperreality']}
                  strokeWidth={1.35}
                  strokeOpacity={0.72}
                  strokeDasharray="3 4"
                />
              )}

              <SigilSvg
                theoristId={node.id}
                radius={r}
                color={color}
                isSelected={isSelected || isBeingDragged || isDropTarget}
                emphasis={emphasis}
                medallionFill={palette.medallionFill}
                medallionSelectedFill={palette.medallionSelectedFill}
                selectedStroke={palette.sigilSelectedStroke}
              />

              {/* Editorial typography with subtle background halo so labels stay crisp over threads */}
              {!useCenteredLabel ? (
                <g
                  transform={`translate(${toRight ? r + 20 : -(r + 20)}, 0)`}
                  textAnchor={toRight ? 'start' : 'end'}
                  opacity={effectiveLabelOpacity}
                  style={{ paintOrder: 'stroke' }}
                >
                  <text
                    y={-5}
                    fill={palette.textPrimary}
                    stroke={palette.textHaloStroke}
                    strokeWidth={5}
                    strokeLinejoin="round"
                    fontSize={
                      isPhoneMode
                        ? isSelected
                          ? 26.5
                          : 22.5
                        : isSelected
                          ? 25
                          : 21
                    }
                    fontWeight={isSelected || inDomain || isBeingDragged ? 600 : 500}
                    fontFamily="Cormorant Garamond, Georgia, serif"
                  >
                    {node.theorist.name}
                  </text>
                  <text
                    y={14}
                    fill={lifespanColor}
                    stroke={palette.textHaloStroke}
                    strokeWidth={4}
                    strokeLinejoin="round"
                    fontSize={isPhoneMode ? 11.5 : 11}
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {node.theorist.lifespan}
                  </text>
                  {(isSelected || isHovered || inChain || inDomain) && !isBackgroundDimmed && (
                    <text
                      y={32}
                      fill={color}
                      stroke={palette.textHaloStroke}
                      strokeWidth={4}
                      strokeLinejoin="round"
                      fontSize={isPhoneMode ? 15 : 14.5}
                      fontStyle="italic"
                      fontFamily="Cormorant Garamond, Georgia, serif"
                    >
                      {shortWork}
                    </text>
                  )}
                </g>
              ) : (
                <g
                  transform={`translate(0, ${regularLabelY})`}
                  textAnchor="middle"
                  opacity={effectiveLabelOpacity}
                  style={{ paintOrder: 'stroke' }}
                >
                  <text
                    y={0}
                    fill={palette.textPrimary}
                    stroke={palette.textHaloStroke}
                    strokeWidth={5.5}
                    strokeLinejoin="round"
                    fontSize={isSelected ? 22 : 19.5}
                    fontWeight={isSelected || inDomain || isBeingDragged ? 600 : 500}
                    fontFamily="Cormorant Garamond, Georgia, serif"
                  >
                    {node.theorist.name}
                  </text>
                  <text
                    y={16.5}
                    fill={lifespanColor}
                    stroke={palette.textHaloStroke}
                    strokeWidth={4}
                    strokeLinejoin="round"
                    fontSize={10.5}
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {node.theorist.lifespan}
                  </text>
                  {showRegularWork && !isBackgroundDimmed && (
                    <text
                      y={33.5}
                      fill={color}
                      stroke={palette.textHaloStroke}
                      strokeWidth={4}
                      strokeLinejoin="round"
                      fontSize={13.5}
                      fontStyle="italic"
                      fontFamily="Cormorant Garamond, Georgia, serif"
                    >
                      {shortWork}
                    </text>
                  )}
                </g>
              )}
            </g>
          );
        })}

        {/* 5. Live Magnetic Collision Bridge & Encounter Preview Banner while dragging one thinker over another */}
        {draggingNodeId &&
          dropTargetId &&
          (() => {
            const draggedNode = layout.nodeMap.get(draggingNodeId);
            const targetNode = layout.nodeMap.get(dropTargetId);
            if (!draggedNode || !targetNode) return null;

            const preview = getCollisionPreviewLabel(THEORISTS, draggingNodeId, dropTargetId);
            const bridgeColor =
              preview.relationKind === 'ruptures'
                ? palette.relationColors.ruptures
                : preview.relationKind === 'extends'
                  ? palette.relationColors.extends
                  : preview.relationKind === 'reframes'
                    ? palette.relationColors.reframes
                    : palette.accent;

            const midX = (draggedNode.x + targetNode.x) / 2;
            const badgeY = Math.min(draggedNode.y, targetNode.y) - (targetNode.radius + 54);
            const pairTitle = `${draggedNode.theorist.name} ↔ ${targetNode.theorist.name}`;
            const boxW = Math.max(220, Math.max(preview.relationTag.length * 7.6, pairTitle.length * 8.4) + 34);

            return (
              <g
                aria-hidden="true"
                data-testid="collision-bridge-preview"
                className="pointer-events-none"
              >
                <line
                  x1={draggedNode.x}
                  y1={draggedNode.y}
                  x2={targetNode.x}
                  y2={targetNode.y}
                  stroke={bridgeColor}
                  strokeWidth={3.2}
                  strokeOpacity={0.85}
                  strokeDasharray="6 4"
                />
                <g transform={`translate(${midX}, ${badgeY})`}>
                  <rect
                    x={-boxW / 2}
                    y={-24}
                    width={boxW}
                    height={48}
                    fill={palette.surfaceBg}
                    fillOpacity={0.97}
                    stroke={bridgeColor}
                    strokeWidth={1.5}
                  />
                  <text
                    x={0}
                    y={-5}
                    textAnchor="middle"
                    fill={bridgeColor}
                    fontSize="10"
                    fontWeight="600"
                    letterSpacing="1.2"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {preview.relationTag}
                  </text>
                  <text
                    x={0}
                    y={14}
                    textAnchor="middle"
                    fill={palette.textPrimary}
                    fontSize="15.5"
                    fontStyle="italic"
                    fontWeight="500"
                    fontFamily="Cormorant Garamond, Georgia, serif"
                  >
                    {pairTitle}
                  </text>
                </g>
              </g>
            );
          })()}
      </svg>

      {/* Whisper-subtle 9:16 Sero safe-zone framing ticks placed clearly between HUD rail and bottom dock */}
      {showSeroCropMarks && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          <g stroke={palette.cropMarkColor} strokeOpacity={0.24} strokeWidth={1} fill="none">
            <path d={`M ${cropLeft} ${cropTop + 18} L ${cropLeft} ${cropTop} L ${cropLeft + 18} ${cropTop}`} />
            <path d={`M ${cropLeft + cropW - 18} ${cropTop} L ${cropLeft + cropW} ${cropTop} L ${cropLeft + cropW} ${cropTop + 18}`} />
            <path d={`M ${cropLeft} ${cropBottom - 18} L ${cropLeft} ${cropBottom} L ${cropLeft + 18} ${cropBottom}`} />
            <path d={`M ${cropLeft + cropW - 18} ${cropBottom} L ${cropLeft + cropW} ${cropBottom} L ${cropLeft + cropW} ${cropBottom - 18}`} />
          </g>
          <line
            x1={cropLeft}
            y1={cropTop + 18}
            x2={cropLeft}
            y2={cropBottom - 18}
            stroke={palette.cropMarkColor}
            strokeOpacity={0.07}
            strokeWidth={1}
          />
          <line
            x1={cropLeft + cropW}
            y1={cropTop + 18}
            x2={cropLeft + cropW}
            y2={cropBottom - 18}
            stroke={palette.cropMarkColor}
            strokeOpacity={0.07}
            strokeWidth={1}
          />
          <text
            x={cropLeft + cropW - 10}
            y={cropTop + 16}
            textAnchor="end"
            fill={palette.cropMarkColor}
            fillOpacity={0.44}
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
          >
            SERO 43″ · 2160×3840 · 9:16
          </text>
        </svg>
      )}
    </div>
  );
}
