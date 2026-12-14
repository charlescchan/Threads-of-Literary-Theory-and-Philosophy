import type { DisplayMode, LineageRelation, ResolvedLineageEdge } from '../types/theory';
import {
  type CanvasNodeLayout,
  type CubicCurve,
  getEdgeCurve,
  sampleCubicBezier,
} from './canvasLayout';

/**
 * Generous clearance around both endpoints of every lit direct lineage curve so
 * tightly converging lines near a philosopher's circle can never be mis-clicked.
 */
export const HUB_CLEARANCE_PX = 115;

export interface DirectLineageJumpMeta {
  edgeKey: string;
  sourceId: string;
  targetId: string;
  destinationId: string;
  destinationName: string;
  direction: 'outgoing' | 'incoming';
  relation: LineageRelation;
  trimmedHitPathD: string | null;
  arcLength: number;
}

export function getEdgeKey(sourceId: string, targetId: string): string {
  return `${sourceId}->${targetId}`;
}

interface CurveArcSample {
  t: number;
  x: number;
  y: number;
  dist: number;
}

function buildCurveArcTable(curve: CubicCurve, steps = 36): CurveArcSample[] {
  const samples: CurveArcSample[] = [];
  let accum = 0;
  let prev = sampleCubicBezier(curve, 0);
  samples.push({ t: 0, x: prev.x, y: prev.y, dist: 0 });

  for (let i = 1; i <= steps; i += 1) {
    const t = i / steps;
    const pt = sampleCubicBezier(curve, t);
    accum += Math.hypot(pt.x - prev.x, pt.y - prev.y);
    samples.push({ t, x: pt.x, y: pt.y, dist: accum });
    prev = pt;
  }
  return samples;
}

function findTAtArcDistance(table: ReadonlyArray<CurveArcSample>, targetDist: number): number {
  const total = table[table.length - 1]?.dist ?? 0;
  if (total <= 0) return 0.5;
  const clamped = Math.max(0, Math.min(total, targetDist));

  for (let i = 1; i < table.length; i += 1) {
    const prev = table[i - 1];
    const curr = table[i];
    if (curr.dist >= clamped) {
      const span = curr.dist - prev.dist;
      if (span <= 0.0001) return curr.t;
      const ratio = (clamped - prev.dist) / span;
      return prev.t + (curr.t - prev.t) * ratio;
    }
  }
  return 1;
}

/**
 * Builds an invisible clickable SVG path sampled along a direct lineage curve while
 * trimming `startClearancePx` and `endClearancePx` back from both endpoints so lines
 * converging into a philosopher hub stay completely protected from accidental clicks.
 */
export function buildTrimmedCurveHitPath(
  curve: CubicCurve,
  startClearancePx = HUB_CLEARANCE_PX,
  endClearancePx = HUB_CLEARANCE_PX
): { pathD: string | null; arcLength: number } {
  const table = buildCurveArcTable(curve, 36);
  const arcLength = table[table.length - 1]?.dist ?? 0;

  if (arcLength <= startClearancePx + endClearancePx + 24) {
    return { pathD: null, arcLength };
  }

  const tStart = findTAtArcDistance(table, startClearancePx);
  const tEnd = findTAtArcDistance(table, arcLength - endClearancePx);
  if (tEnd <= tStart + 0.02) {
    return { pathD: null, arcLength };
  }

  const segments = 24;
  const pts: string[] = [];
  for (let i = 0; i <= segments; i += 1) {
    const t = tStart + ((tEnd - tStart) * i) / segments;
    const pt = sampleCubicBezier(curve, t);
    pts.push(`${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`);
  }

  return { pathD: pts.join(' '), arcLength };
}

/**
 * Builds hub-safe interactive hit-path metadata for every direct lineage edge of
 * `selectedId` without placing any persistent boxes or clutter on the canvas.
 */
export function computeDirectLineageJumpMap(params: {
  selectedId: string;
  edges: ReadonlyArray<ResolvedLineageEdge>;
  nodeMap: ReadonlyMap<string, CanvasNodeLayout>;
  displayMode: DisplayMode;
}): Map<string, DirectLineageJumpMeta> {
  const { selectedId, edges, nodeMap, displayMode } = params;
  const jumpMap = new Map<string, DirectLineageJumpMeta>();

  for (const edge of edges) {
    if (edge.sourceId !== selectedId && edge.targetId !== selectedId) continue;
    const src = nodeMap.get(edge.sourceId);
    const dst = nodeMap.get(edge.targetId);
    if (!src || !dst) continue;

    const isOutgoing = edge.sourceId === selectedId;
    const destNode = isOutgoing ? dst : src;
    const edgeKey = getEdgeKey(edge.sourceId, edge.targetId);
    const curve = getEdgeCurve(src, dst, displayMode);
    const { pathD, arcLength } = buildTrimmedCurveHitPath(curve);

    jumpMap.set(edgeKey, {
      edgeKey,
      sourceId: edge.sourceId,
      targetId: edge.targetId,
      destinationId: destNode.id,
      destinationName: destNode.theorist.name,
      direction: isOutgoing ? 'outgoing' : 'incoming',
      relation: edge.relation,
      trimmedHitPathD: pathD,
      arcLength,
    });
  }

  return jumpMap;
}
