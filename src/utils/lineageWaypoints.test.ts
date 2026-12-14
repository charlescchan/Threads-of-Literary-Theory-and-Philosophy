import assert from 'node:assert/strict';
import test from 'node:test';
import { ERAS, THEORISTS } from '../data/literaryTheoryData';
import { computeWorldLayout, getEdgeCurve } from './canvasLayout';
import {
  buildTrimmedCurveHitPath,
  computeDirectLineageJumpMap,
  getEdgeKey,
  HUB_CLEARANCE_PX,
} from './lineageWaypoints';
import { buildAllLineageEdges } from './theoryGraph';

test('buildTrimmedCurveHitPath trims converging hub endpoints safely clear of philosopher circles', () => {
  const layout = computeWorldLayout(THEORISTS, ERAS, 'sero');
  const plato = layout.nodeMap.get('plato')!;
  const derrida = layout.nodeMap.get('derrida')!;
  const curve = getEdgeCurve(plato, derrida, 'sero');

  const trimmed = buildTrimmedCurveHitPath(curve);
  assert.ok(trimmed.pathD, 'Long Plato->Derrida curve should produce a hub-safe hit path');
  assert.ok(trimmed.arcLength > 1000, 'Plato->Derrida curve should span long distance');

  const match = trimmed.pathD!.match(/^M\s+([-\d.]+)\s+([-\d.]+)/);
  assert.ok(match);
  const distFromPlato = Math.hypot(Number(match[1]) - plato.x, Number(match[2]) - plato.y);
  assert.ok(
    distFromPlato >= HUB_CLEARANCE_PX - 14,
    `Trimmed start should stay clear of Plato hub (got ${distFromPlato.toFixed(1)}px)`
  );
});

test('computeDirectLineageJumpMap resolves hub-safe clickable jump paths for Plato without persistent signposts', () => {
  const layout = computeWorldLayout(THEORISTS, ERAS, 'sero');
  const allEdges = buildAllLineageEdges(THEORISTS);

  const jumpMap = computeDirectLineageJumpMap({
    selectedId: 'plato',
    edges: allEdges,
    nodeMap: layout.nodeMap,
    displayMode: 'sero',
  });

  assert.ok(jumpMap.size >= 4, 'Plato should have multiple direct lineage edges');
  const platoDerrida = jumpMap.get(getEdgeKey('plato', 'derrida'));
  assert.ok(platoDerrida, 'Plato->Derrida direct edge should exist');
  assert.equal(platoDerrida.destinationId, 'derrida');
  assert.equal(platoDerrida.direction, 'outgoing');
  assert.ok(platoDerrida.trimmedHitPathD, 'Long Plato->Derrida edge should be clickable along its stream');
});

test('computeDirectLineageJumpMap supports both upstream (incoming) and downstream (outgoing) directions', () => {
  const layout = computeWorldLayout(THEORISTS, ERAS, 'regular');
  const allEdges = buildAllLineageEdges(THEORISTS);

  const jumpMap = computeDirectLineageJumpMap({
    selectedId: 'derrida',
    edges: allEdges,
    nodeMap: layout.nodeMap,
    displayMode: 'regular',
  });

  const entries = Array.from(jumpMap.values());
  assert.ok(entries.some((e) => e.direction === 'incoming'), 'Derrida should have incoming upstream links');
  assert.ok(entries.some((e) => e.direction === 'outgoing'), 'Derrida should have outgoing downstream links');
});
