import type { DisplayMode, EraDefinition, Theorist, ThreadId } from '../types/theory';
import { groupTheoristsByEra } from './theoryGraph';

export const LUMINOUS_THREAD_COLORS: Record<ThreadId, string> = {
  'reality-hyperreality': '#F3E3B1',
  mimesis: '#6495ED',
  'form-sign': '#4CC9A0',
  'power-history': '#E06D5A',
  'psyche-subject': '#B388EB',
  'reader-play': '#E5B454',
  'body-media': '#4DB8C4',
  'gender-identity': '#F27EA9',
  'race-empire': '#F0935B',
  'nature-ecology': '#6FD17A',
  'ethics-value': '#C7A97B',
  'aesthetics-sublime': '#A7A6F5',
  'world-translation': '#5CC9E6',
};

export interface CanvasNodeLayout {
  id: string;
  theorist: Theorist;
  x: number;
  y: number;
  eraIndex: number;
  radius: number;
  primaryColor: string;
  labelPlacement?: 'above' | 'below';
}

export interface RectBox {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/**
 * Estimates the conservative screen-space bounding boxes (sigil circle + label stack)
 * for a thinker node in Regular Screen (horizontal) mode so layout and tests guarantee zero overlap.
 */
export function getRegularNodeBoxes(
  node: Pick<CanvasNodeLayout, 'x' | 'y' | 'radius' | 'theorist' | 'labelPlacement'>
): { sigil: RectBox; label: RectBox } {
  const nameLen = node.theorist.name.length;
  const lifeLen = node.theorist.lifespan.length;
  const labelW = Math.max(126, nameLen * 11.2, lifeLen * 7.0);
  const halfW = labelW / 2 + 8;
  const sigilPad = node.radius + 10;

  const sigil: RectBox = {
    left: node.x - sigilPad,
    right: node.x + sigilPad,
    top: node.y - sigilPad,
    bottom: node.y + sigilPad,
  };

  const placeAbove = (node.labelPlacement ?? 'below') === 'above';
  const label: RectBox = placeAbove
    ? {
        left: node.x - halfW,
        right: node.x + halfW,
        top: node.y - (node.radius + 78),
        bottom: node.y - (node.radius + 12),
      }
    : {
        left: node.x - halfW,
        right: node.x + halfW,
        top: node.y + (node.radius + 12),
        bottom: node.y + (node.radius + 78),
      };

  return { sigil, label };
}

function boxesOverlap(a: RectBox, b: RectBox, pad = 0): boolean {
  return !(
    a.right + pad <= b.left ||
    b.right + pad <= a.left ||
    a.bottom + pad <= b.top ||
    b.bottom + pad <= a.top
  );
}

export interface CanvasEraMarker {
  era: EraDefinition;
  axisPos: number; // y in sero vertical mode, x in regular horizontal mode
}

export interface WorldLayout {
  mode: DisplayMode;
  width: number;
  height: number;
  nucleusCenter: { x: number; y: number };
  nodes: CanvasNodeLayout[];
  nodeMap: Map<string, CanvasNodeLayout>;
  eraMarkers: CanvasEraMarker[];
  threadLaneOffsets: Record<ThreadId, number>;
}

export interface CameraState {
  x: number; // world center x currently at viewport center
  y: number; // world center y currently at viewport center
  zoom: number;
}

export interface CubicCurve {
  x0: number;
  y0: number;
  cx1: number;
  cy1: number;
  cx2: number;
  cy2: number;
  x1: number;
  y1: number;
}

// Reality, Truth & Hyperreality sits at exact center (index 6), flanked symmetrically by 6 foundational and 6 expanded strands
export const THREAD_LANE_ORDER: ThreadId[] = [
  'mimesis',
  'form-sign',
  'power-history',
  'psyche-subject',
  'reader-play',
  'body-media',
  'reality-hyperreality',
  'gender-identity',
  'race-empire',
  'nature-ecology',
  'ethics-value',
  'aesthetics-sublime',
  'world-translation',
];

export function computeWorldLayout(
  theorists: Theorist[],
  eras: EraDefinition[],
  mode: DisplayMode
): WorldLayout {
  const grouped = groupTheoristsByEra(theorists, eras);
  const nodes: CanvasNodeLayout[] = [];
  const eraMarkers: CanvasEraMarker[] = [];

  if (mode === 'sero' || mode === 'phone') {
    // Vertical monolith flowing from the circular Philosophical Nucleus cloud at the top crown
    // down beneath its title and cascading into Era I -> Contemporary with zero line crossings.
    const isPhone = mode === 'phone';
    const width = isPhone ? 780 : 980;
    const centerX = width / 2;
    const nucleusCenter = { x: centerX, y: isPhone ? 175 : 195 };
    const laneSpread = isPhone ? 44 : 58;
    const threadLaneOffsets = {} as Record<ThreadId, number>;
    THREAD_LANE_ORDER.forEach((th, i) => {
      threadLaneOffsets[th] = centerX + (i - 6) * laneSpread;
    });

    let cursorY = isPhone ? 564 : 614;
    const eraGap = isPhone ? 116 : 112;
    const itemStepY = isPhone ? 136 : 128;
    const sidePad = isPhone ? 175 : 235;
    let globalIdx = 0;

    grouped.forEach(({ era, items }, eraIdx) => {
      eraMarkers.push({ era, axisPos: cursorY - 58 });

      items.forEach((t) => {
        const laneAvg =
          t.threads.reduce((acc, th) => acc + threadLaneOffsets[th], 0) / t.threads.length;
        const isRealityCore = t.threads[0] === 'reality-hyperreality';
        const side = globalIdx % 2 === 0 ? -1 : 1;
        // Core Reality thinkers gravitate subtly toward the luminous central spine; others pendulum cleanly left/right
        const targetX = isRealityCore
          ? centerX + side * (isPhone ? 54 : 68) + (laneAvg - centerX) * 0.25
          : centerX + side * (isPhone ? 108 : 145) + (laneAvg - centerX) * 0.44;
        const clampedX = Math.max(sidePad, Math.min(width - sidePad, targetX));

        nodes.push({
          id: t.id,
          theorist: t,
          x: Math.round(clampedX),
          y: cursorY,
          eraIndex: eraIdx,
          radius: isPhone ? 29 : 28,
          primaryColor: LUMINOUS_THREAD_COLORS[t.threads[0]],
        });

        cursorY += itemStepY;
        globalIdx += 1;
      });

      cursorY += eraGap;
    });

    const height = cursorY + 140;
    return {
      mode,
      width,
      height,
      nucleusCenter,
      nodes,
      nodeMap: new Map(nodes.map((n) => [n.id, n])),
      eraMarkers,
      threadLaneOffsets,
    };
  }

  // Regular Screen: sweeping horizontal river flowing left (Origin Astrolabe -> Plato) to right (Present)
  // with Reality, Truth & Hyperreality forming the central horizontal equator
  const height = 1060;
  const centerY = height / 2;
  const nucleusCenter = { x: 220, y: centerY };
  const laneSpread = 56;
  const threadLaneOffsets = {} as Record<ThreadId, number>;
  THREAD_LANE_ORDER.forEach((th, i) => {
    threadLaneOffsets[th] = centerY + (i - 6) * laneSpread;
  });

  const ERA_HEADER_SAFE_TOP = 142;
  const BOTTOM_SAFE_MAX = height - 48;

  let cursorX = 660;
  const eraGap = 230;
  const baseStepX = 204;
  // 4-tier rhythmic vertical alternation keeps adjacent thinkers well-separated like notes on a staff
  const tierOffsets = [-176, 152, -78, 224];
  let globalIdx = 0;

  grouped.forEach(({ era, items }, eraIdx) => {
    eraMarkers.push({ era, axisPos: cursorX - 104 });

    items.forEach((t) => {
      // Adaptive extra breathing room for very long philosopher names
      const longNameBonus = Math.max(0, (t.name.length - 17) * 6.5);
      if (globalIdx > 0 && longNameBonus > 0) {
        cursorX += Math.round(longNameBonus * 0.55);
      }

      const laneAvg =
        t.threads.reduce((acc, th) => acc + threadLaneOffsets[th], 0) / t.threads.length;
      const isRealityCore = t.threads[0] === 'reality-hyperreality';
      const tierWave = tierOffsets[globalIdx % tierOffsets.length];
      const idealY = isRealityCore
        ? centerY + (globalIdx % 2 === 0 ? -96 : 96)
        : centerY * 0.45 + laneAvg * 0.55 + tierWave * 0.65;
      const clampedIdealY = Math.round(Math.max(230, Math.min(height - 175, idealY)));
      const idealPlacement: 'above' | 'below' = clampedIdealY < centerY ? 'above' : 'below';

      const radius = 26;
      const nearby = nodes.filter((prev) => Math.abs(cursorX - prev.x) < 460);

      const isPlacementClear = (candY: number, placement: 'above' | 'below'): boolean => {
        const candBoxes = getRegularNodeBoxes({
          x: cursorX,
          y: candY,
          radius,
          theorist: t,
          labelPlacement: placement,
        });
        // Keep labels & sigils strictly clear of the top era header band and bottom canvas margin
        if (candBoxes.label.top < ERA_HEADER_SAFE_TOP || candBoxes.sigil.top < ERA_HEADER_SAFE_TOP) {
          return false;
        }
        if (candBoxes.label.bottom > BOTTOM_SAFE_MAX || candBoxes.sigil.bottom > BOTTOM_SAFE_MAX) {
          return false;
        }
        for (const prev of nearby) {
          const prevBoxes = getRegularNodeBoxes(prev);
          if (
            boxesOverlap(candBoxes.label, prevBoxes.label, 14) ||
            boxesOverlap(candBoxes.label, prevBoxes.sigil, 12) ||
            boxesOverlap(candBoxes.sigil, prevBoxes.label, 12) ||
            boxesOverlap(candBoxes.sigil, prevBoxes.sigil, 18)
          ) {
            return false;
          }
        }
        return true;
      };

      // Search closest collision-free (y, labelPlacement) slot near idealY
      let chosenY = clampedIdealY;
      let chosenPlacement: 'above' | 'below' = idealPlacement;
      let resolved = false;

      const yOffsets = [
        0, -40, 40, -82, 82, -124, 124, -168, 168, -214, 214, -264, 264, -314, 314,
      ];
      const placementOrder: Array<'above' | 'below'> =
        idealPlacement === 'above' ? ['above', 'below'] : ['below', 'above'];

      for (const dy of yOffsets) {
        for (const placement of placementOrder) {
          const candY = Math.round(Math.max(195, Math.min(height - 145, clampedIdealY + dy)));
          if (isPlacementClear(candY, placement)) {
            chosenY = candY;
            chosenPlacement = placement;
            resolved = true;
            break;
          }
        }
        if (resolved) break;
      }

      // Ultra-safe fallback: if a cluster is unusually dense, step horizontally until completely clear
      while (!resolved) {
        cursorX += 44;
        for (const placement of placementOrder) {
          if (isPlacementClear(clampedIdealY, placement)) {
            chosenY = clampedIdealY;
            chosenPlacement = placement;
            resolved = true;
            break;
          }
        }
      }

      nodes.push({
        id: t.id,
        theorist: t,
        x: cursorX,
        y: chosenY,
        eraIndex: eraIdx,
        radius,
        primaryColor: LUMINOUS_THREAD_COLORS[t.threads[0]],
        labelPlacement: chosenPlacement,
      });

      cursorX += baseStepX + Math.round(longNameBonus * 0.65);
      globalIdx += 1;
    });

    cursorX += eraGap;
  });

  const width = cursorX + 200;
  return {
    mode,
    width,
    height,
    nucleusCenter,
    nodes,
    nodeMap: new Map(nodes.map((n) => [n.id, n])),
    eraMarkers,
    threadLaneOffsets,
  };
}

export function getEdgeCurve(
  src: { x: number; y: number },
  dst: { x: number; y: number },
  mode: DisplayMode
): CubicCurve {
  if (mode === 'sero' || mode === 'phone') {
    const dy = dst.y - src.y;
    const pull = Math.max(85, Math.abs(dy) * 0.45);
    return {
      x0: src.x,
      y0: src.y,
      cx1: src.x,
      cy1: src.y + pull,
      cx2: dst.x,
      cy2: dst.y - pull,
      x1: dst.x,
      y1: dst.y,
    };
  }

  const dx = dst.x - src.x;
  const pull = Math.max(90, Math.abs(dx) * 0.45);
  return {
    x0: src.x,
    y0: src.y,
    cx1: src.x + pull,
    cy1: src.y,
    cx2: dst.x - pull,
    cy2: dst.y,
    x1: dst.x,
    y1: dst.y,
  };
}

export function sampleCubicBezier(curve: CubicCurve, t: number): { x: number; y: number } {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;

  return {
    x: uuu * curve.x0 + 3 * uu * t * curve.cx1 + 3 * u * tt * curve.cx2 + ttt * curve.x1,
    y: uuu * curve.y0 + 3 * uu * t * curve.cy1 + 3 * u * tt * curve.cy2 + ttt * curve.y1,
  };
}

export interface ThreadedStrandGeometry {
  threadId: ThreadId;
  pathD: string;
  origin: { x: number; y: number };
  gate: { x: number; y: number };
  anchors: Array<{ id: string; x: number; y: number }>;
}

/**
 * Builds a continuous calligraphic ribbon path for every conceptual strand:
 * originating directly from the Nucleus Loom beneath the top cloud, spreading through its
 * labeled Lane Gate above/beside Era I, gliding along its lane meridian until its first
 * thinker enters history, and physically threading through every belonging philosopher.
 */
export function buildThreadedStrandPath(
  threadId: ThreadId,
  layout: WorldLayout,
  strandIndex: number
): ThreadedStrandGeometry {
  const isCentral = threadId === 'reality-hyperreality';
  const isVertical = layout.mode === 'sero' || layout.mode === 'phone';
  const isPhone = layout.mode === 'phone';
  // Preserve chronological ordering from layout.nodes so dragging or multi-row gathering
  // keeps each conceptual strand historically ordered from Antiquity to the Present.
  const belonging = layout.nodes.filter((n) => n.theorist.threads.includes(threadId));

  const anchors = belonging.map((n) => ({ id: n.id, x: n.x, y: n.y }));

  const nucleusX = layout.nucleusCenter.x;
  const nucleusY = layout.nucleusCenter.y;
  const coreR = isVertical ? (isPhone ? 96 : 116) : 104;
  const orderIdx = Math.max(0, THREAD_LANE_ORDER.indexOf(threadId));
  const lanePos = layout.threadLaneOffsets[threadId];

  const origin = isVertical
    ? {
        x: nucleusX + (orderIdx - 6) * (isPhone ? 12 : 16),
        y: nucleusY + coreR + 96,
      }
    : {
        x: nucleusX + coreR + 72,
        y: nucleusY + (orderIdx - 6) * 14,
      };

  const gate = isVertical
    ? {
        x: lanePos,
        y: nucleusY + coreR + (isPhone ? 172 : 178),
      }
    : {
        x: nucleusX + 250,
        y: lanePos,
      };

  if (belonging.length === 0) {
    return { threadId, pathD: '', origin, gate, anchors };
  }

  const first = belonging[0];
  const waypoints: Array<{ x: number; y: number; lockLane?: boolean }> = [
    { ...origin, lockLane: true },
    { ...gate, lockLane: true },
  ];

  // If a strand's first philosopher appears in a later era, guide the ribbon cleanly along its
  // lane meridian before sweeping smoothly into that philosopher so no diagonal lines cut across Era I.
  if (isVertical && first.y - gate.y > 260) {
    waypoints.push({ x: gate.x, y: first.y - 140, lockLane: true });
  } else if (!isVertical && first.x - gate.x > 300) {
    waypoints.push({ x: first.x - 160, y: gate.y, lockLane: true });
  }

  for (const node of belonging) {
    waypoints.push({ x: node.x, y: node.y });
  }

  // Slight deterministic lateral separation between thinkers so parallel strands bow gracefully like harp strings
  const lateralOffset = isCentral ? 0 : ((strandIndex % 7) - 3) * 8;

  const segments: string[] = [
    `M ${waypoints[0].x.toFixed(1)} ${waypoints[0].y.toFixed(1)}`,
  ];

  for (let i = 0; i < waypoints.length - 1; i++) {
    const p0 = waypoints[i];
    const p1 = waypoints[i + 1];
    const offset = p0.lockLane && p1.lockLane ? 0 : lateralOffset;

    if (isVertical) {
      const dy = p1.y - p0.y;
      const pull =
        i === 0
          ? Math.max(32, Math.abs(dy) * 0.48)
          : dy < 0
            ? Math.min(110, Math.abs(dy) * 0.35 + 36)
            : Math.min(220, Math.max(48, Math.abs(dy) * 0.44));
      const cx1 = p0.x + (p0.lockLane ? 0 : offset);
      const cy1 = p0.y + pull;
      const cx2 = p1.x + (p1.lockLane ? 0 : offset);
      const cy2 = p1.y - pull;
      segments.push(
        `C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${p1.x.toFixed(
          1
        )} ${p1.y.toFixed(1)}`
      );
    } else {
      const dx = p1.x - p0.x;
      const dy = p1.y - p0.y;
      const pull =
        i === 0
          ? Math.max(32, Math.abs(dx) * 0.48)
          : dx < 0
            ? Math.min(105, Math.abs(dy) * 0.45 + 34)
            : Math.min(240, Math.max(52, Math.abs(dx) * 0.44));
      const cx1 = p0.x + pull;
      const cy1 = p0.y + (p0.lockLane ? 0 : offset);
      const cx2 = p1.x - pull;
      const cy2 = p1.y + (p1.lockLane ? 0 : offset);
      segments.push(
        `C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${p1.x.toFixed(
          1
        )} ${p1.y.toFixed(1)}`
      );
    }
  }

  return {
    threadId,
    pathD: segments.join(' '),
    origin,
    gate,
    anchors,
  };
}

export function screenToWorld(
  screenX: number,
  screenY: number,
  viewportW: number,
  viewportH: number,
  camera: CameraState
): { x: number; y: number } {
  return {
    x: (screenX - viewportW / 2) / camera.zoom + camera.x,
    y: (screenY - viewportH / 2) / camera.zoom + camera.y,
  };
}

export function findNodeAtWorldPoint(
  nodes: CanvasNodeLayout[],
  worldX: number,
  worldY: number,
  hitPadding = 16
): CanvasNodeLayout | null {
  let closest: CanvasNodeLayout | null = null;
  let bestDistSq = Infinity;

  for (const node of nodes) {
    const dx = worldX - node.x;
    const dy = worldY - node.y;
    const r = node.radius + hitPadding;
    const distSq = dx * dx + dy * dy;
    if (distSq <= r * r && distSq < bestDistSq) {
      bestDistSq = distSq;
      closest = node;
    }
  }
  return closest;
}

export function getMaxZoomForMode(mode: DisplayMode): number {
  return mode === 'phone' ? 2.1 : 1.65;
}

export function clampCamera(
  camera: CameraState,
  layout: WorldLayout
): CameraState {
  const maxZoom = getMaxZoomForMode(layout.mode);
  const zoom = Math.max(0.32, Math.min(maxZoom, camera.zoom));
  const isVertical = layout.mode === 'sero' || layout.mode === 'phone';
  const padX = isVertical ? 220 : 280;
  const padY = isVertical ? 280 : 200;

  return {
    zoom,
    x: Math.max(-padX, Math.min(layout.width + padX, camera.x)),
    y: Math.max(-padY, Math.min(layout.height + padY, camera.y)),
  };
}

/**
 * Smoothly scales zoom around a specific screen coordinate (cursor or pinch midpoint),
 * keeping the exact world point beneath that coordinate stationary.
 */
export function zoomCameraAroundPoint(
  camera: CameraState,
  scaleFactor: number,
  anchorScreenX: number,
  anchorScreenY: number,
  viewportW: number,
  viewportH: number,
  layout: WorldLayout
): CameraState {
  const worldBefore = screenToWorld(anchorScreenX, anchorScreenY, viewportW, viewportH, camera);
  const maxZoom = getMaxZoomForMode(layout.mode);
  const nextZoom = Math.max(0.32, Math.min(maxZoom, camera.zoom * scaleFactor));
  const nextX = worldBefore.x - (anchorScreenX - viewportW / 2) / nextZoom;
  const nextY = worldBefore.y - (anchorScreenY - viewportH / 2) / nextZoom;

  return clampCamera(
    {
      x: nextX,
      y: nextY,
      zoom: nextZoom,
    },
    layout
  );
}

/**
 * Applies an incremental multi-touch pinch + two-finger pan step, keeping the world point
 * under the previous finger midpoint anchored beneath the new finger midpoint.
 */
export function pinchCameraStep(
  camera: CameraState,
  prevDist: number,
  currDist: number,
  prevMidX: number,
  prevMidY: number,
  currMidX: number,
  currMidY: number,
  viewportW: number,
  viewportH: number,
  layout: WorldLayout
): CameraState {
  const worldAtPrevMid = screenToWorld(prevMidX, prevMidY, viewportW, viewportH, camera);
  const scaleFactor = currDist / Math.max(1, prevDist);
  const maxZoom = getMaxZoomForMode(layout.mode);
  const nextZoom = Math.max(0.32, Math.min(maxZoom, camera.zoom * scaleFactor));
  const nextX = worldAtPrevMid.x - (currMidX - viewportW / 2) / nextZoom;
  const nextY = worldAtPrevMid.y - (currMidY - viewportH / 2) / nextZoom;

  return clampCamera(
    {
      x: nextX,
      y: nextY,
      zoom: nextZoom,
    },
    layout
  );
}

export function getDefaultCamera(
  layout: WorldLayout,
  viewportW: number,
  viewportH: number,
  focusNodeId?: string
): CameraState {
  const target = focusNodeId ? layout.nodeMap.get(focusNodeId) : layout.nodes[0];

  if (layout.mode === 'sero' || layout.mode === 'phone') {
    // Fit the full vertical monolith width cleanly inside both 4K Sero displays and narrow portrait phone screens
    const fitWidthZoom = (viewportW * 0.94) / layout.width;
    const zoom =
      viewportW >= 1024
        ? Math.min(0.86, (viewportH * 0.54) / 560)
        : Math.min(1.0, Math.max(0.36, fitWidthZoom));
    return clampCamera(
      {
        x: layout.width / 2,
        y: target ? target.y - 30 : 380,
        zoom: Math.max(0.36, Math.min(1.0, zoom)),
      },
      layout
    );
  }

  // Regular Screen horizontal widescreen river
  const zoom = Math.min(0.95, Math.max(0.62, (viewportH * 0.84) / layout.height));
  return clampCamera(
    {
      x: target ? target.x + 120 : 640,
      y: layout.height / 2,
      zoom,
    },
    layout
  );
}
