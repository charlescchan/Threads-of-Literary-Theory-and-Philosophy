import type { DisplayMode } from '../types/theory';
import {
  type CameraState,
  type CanvasNodeLayout,
  clampCamera,
  getMaxZoomForMode,
  type WorldLayout,
} from './canvasLayout';

export const HOLD_TO_DRAG_MS = 320;
export const HOLD_CANCEL_MOVE_PX = 8;

export interface Point2D {
  x: number;
  y: number;
}

export type NodePositionMap = Record<string, Point2D>;

export interface GatheredClusterBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

export interface GatheredStrandResult {
  positions: NodePositionMap;
  labelPlacements: Record<string, 'above' | 'below' | 'left' | 'right'>;
  camera: CameraState | null;
  bounds: GatheredClusterBounds | null;
  targetIdSet: Set<string>;
}

/**
 * Clamps a user-dragged philosopher circle within generous world boundaries
 * so circles can be arranged freely without getting lost off-canvas.
 */
export function clampNodePosition(pos: Point2D, layout: WorldLayout): Point2D {
  const padX = 160;
  const padTop = 80;
  const padBottom = 180;
  return {
    x: Math.round(Math.max(-padX, Math.min(layout.width + padX, pos.x))),
    y: Math.round(Math.max(padTop, Math.min(layout.height + padBottom, pos.y))),
  };
}

/**
 * Computes a clean, collision-free condensed constellation for the philosophers
 * belonging to a chosen strand (or Nucleus dimension), preserving chronological
 * reading order and calculating a camera target that fits the cluster cleanly
 * inside the user's current viewport.
 */
export function computeGatheredStrandLayout(
  baseLayout: WorldLayout,
  targetIds: readonly string[],
  viewport: { w: number; h: number },
  mode: DisplayMode
): GatheredStrandResult {
  const idSet = new Set(targetIds);
  // Preserve exact chronological order from baseLayout.nodes
  const members = baseLayout.nodes.filter((n) => idSet.has(n.id));

  if (members.length === 0) {
    return {
      positions: {},
      labelPlacements: {},
      camera: null,
      bounds: null,
      targetIdSet: idSet,
    };
  }

  const isPhone = mode === 'phone';
  const isVertical = mode === 'sero' || mode === 'phone';

  // Safe inner window clear of Top HUD rail (which wraps slightly taller on narrow phone viewports)
  // and the bottom Focus Dock so gathered philosophers never touch HUD chrome.
  const hudTop = isPhone ? 148 : 98;
  const hudBottom = isPhone ? 124 : 128;
  const sideMargin = isPhone ? 24 : 48;
  const usableW = Math.max(260, viewport.w - sideMargin * 2);
  const usableH = Math.max(240, viewport.h - hudTop - hudBottom);
  const aspect = usableW / usableH;

  const positions: NodePositionMap = {};
  const labelPlacements: Record<string, 'above' | 'below' | 'left' | 'right'> = {};

  // Anchor cleanly inside the upper/early world band so the gathered constellation sits near the
  // Nucleus & Strand Gates and clampCamera always frames it dead-center without edge clamping.
  const anchorX = isVertical
    ? baseLayout.width / 2
    : Math.max(980, (baseLayout.eraMarkers[0]?.axisPos ?? 556) + 560);
  const anchorY = isVertical
    ? Math.max(840, (baseLayout.eraMarkers[0]?.axisPos ?? 556) + 360)
    : baseLayout.height / 2;

  const count = members.length;
  const useVerticalPendulum = isVertical && aspect < 1.1;

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  if (useVerticalPendulum) {
    // Portrait Sero / Phone: sleek 2-column alternating pendulum where left nodes put labels
    // to the left and right nodes put labels to the right—zero label overlap and clear spine.
    const cols = count <= 3 ? 1 : 2;
    const colOffset = isPhone ? 74 : 96;
    const rowStepY = count > 18 ? 90 : count > 12 ? 96 : count > 8 ? 108 : 122;
    const staggerY = cols === 2 ? Math.round(rowStepY * 0.44) : 0;
    const rows = Math.ceil(count / cols);
    const totalH = Math.max(0, (rows - 1) * rowStepY + staggerY);
    const startY = anchorY - totalH / 2;

    members.forEach((node, idx) => {
      const row = Math.floor(idx / cols);
      const col = idx % cols;
      const isRight = cols === 1 ? idx % 2 === 1 : col === 1;
      const x = Math.round(
        cols === 1
          ? anchorX + (isRight ? 42 : -42)
          : anchorX + (isRight ? colOffset : -colOffset)
      );
      const y = Math.round(startY + row * rowStepY + (isRight ? staggerY : 0));

      positions[node.id] = { x, y };
      labelPlacements[node.id] = isRight ? 'right' : 'left';

      const nameW = Math.max(120, node.theorist.name.length * 11.5);
      const leftExtent = isRight ? node.radius + 20 : node.radius + 28 + nameW;
      const rightExtent = isRight ? node.radius + 28 + nameW : node.radius + 20;
      minX = Math.min(minX, x - leftExtent);
      maxX = Math.max(maxX, x + rightExtent);
      minY = Math.min(minY, y - (node.radius + 28));
      maxY = Math.max(maxY, y + (node.radius + 46));
    });
  } else {
    // Landscape / Widescreen (Regular Screen or desktop-width Sero): balanced multi-row
    // chronological constellation with centered below-node labels so every name is crisp.
    const cellW = count > 24 ? 228 : 254;
    const cellH = count > 24 ? 156 : 168;
    const targetCols = Math.round(Math.sqrt(count * aspect * (cellH / cellW)));
    const cols = Math.max(
      1,
      Math.min(count, Math.min(isPhone ? 3 : 8, Math.max(count <= 4 ? count : 2, targetCols)))
    );
    const rows = Math.ceil(count / cols);
    const totalH = (rows - 1) * cellH;
    const startY = anchorY - totalH / 2;

    members.forEach((node, idx) => {
      const row = Math.floor(idx / cols);
      const col = idx % cols;
      const itemsInRow = row === rows - 1 ? count - row * cols : cols;
      const rowW = (itemsInRow - 1) * cellW;
      const startX = anchorX - rowW / 2;
      // Gentle rhythmic wave keeps straight horizontal lineage curves visually separated
      const waveY = itemsInRow >= 3 ? (col % 2 === 0 ? -12 : 12) : 0;

      const x = Math.round(startX + col * cellW);
      const y = Math.round(startY + row * cellH + waveY);

      positions[node.id] = { x, y };
      labelPlacements[node.id] = 'below';

      const halfLabelW = Math.max(76, node.theorist.name.length * 5.8 + 14);
      minX = Math.min(minX, x - halfLabelW);
      maxX = Math.max(maxX, x + halfLabelW);
      minY = Math.min(minY, y - (node.radius + 26));
      maxY = Math.max(maxY, y + (node.radius + 76));
    });
  }

  const clusterW = Math.max(180, maxX - minX);
  const clusterH = Math.max(160, maxY - minY);
  const maxFitZoom = Math.min(1.06, getMaxZoomForMode(mode));
  const rawZoom = Math.min(usableW / clusterW, usableH / clusterH) * 0.92;
  const zoom = Math.max(0.34, Math.min(maxFitZoom, rawZoom));

  const centerX = (minX + maxX) / 2;
  // Offset vertical center so the constellation sits dead-center in the open window between top HUD and bottom dock
  const hudCenterBiasY = (hudBottom - hudTop) / (2 * zoom);
  const centerY = (minY + maxY) / 2 + hudCenterBiasY;

  const camera = clampCamera({ x: centerX, y: centerY, zoom }, baseLayout);

  return {
    positions,
    labelPlacements,
    camera,
    bounds: { minX, maxX, minY, maxY },
    targetIdSet: idSet,
  };
}

/**
 * Produces an updated WorldLayout applying gathered-strand coordinates and/or
 * manual drag offsets (manual drag positions always take precedence).
 */
export function applyLayoutOverrides(
  baseLayout: WorldLayout,
  positionOverrides: NodePositionMap,
  labelOverrides?: Record<string, 'above' | 'below' | 'left' | 'right'>
): WorldLayout {
  const hasPositions = Object.keys(positionOverrides).length > 0;
  const hasLabels = labelOverrides ? Object.keys(labelOverrides).length > 0 : false;
  if (!hasPositions && !hasLabels) {
    return baseLayout;
  }

  const nodes: CanvasNodeLayout[] = baseLayout.nodes.map((node) => {
    const pos = positionOverrides[node.id];
    const lbl = labelOverrides?.[node.id];
    if (!pos && !lbl) return node;
    return {
      ...node,
      x: pos ? pos.x : node.x,
      y: pos ? pos.y : node.y,
      labelPlacement:
        lbl === 'above' || lbl === 'below' ? lbl : node.labelPlacement,
    };
  });

  return {
    ...baseLayout,
    nodes,
    nodeMap: new Map(nodes.map((n) => [n.id, n])),
  };
}

/**
 * Cubic ease-out interpolation for smooth gliding when gathering a strand or
 * resetting philosophers back to their original chronological positions.
 */
export function easeOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - (1 - clamped) ** 3;
}

export function interpolateNodePositions(
  baseLayout: WorldLayout,
  from: NodePositionMap,
  to: NodePositionMap,
  progress: number
): NodePositionMap {
  const eased = easeOutCubic(progress);
  const result: NodePositionMap = {};
  const keys = new Set([...Object.keys(from), ...Object.keys(to)]);

  keys.forEach((id) => {
    const baseNode = baseLayout.nodeMap.get(id);
    if (!baseNode) return;
    const start = from[id] ?? { x: baseNode.x, y: baseNode.y };
    const end = to[id] ?? { x: baseNode.x, y: baseNode.y };
    const x = start.x + (end.x - start.x) * eased;
    const y = start.y + (end.y - start.y) * eased;
    if (Math.abs(x - baseNode.x) > 0.25 || Math.abs(y - baseNode.y) > 0.25) {
      result[id] = { x, y };
    }
  });

  return result;
}
