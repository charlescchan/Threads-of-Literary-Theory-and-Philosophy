import assert from 'node:assert/strict';
import test from 'node:test';
import { ERAS, THEORISTS } from '../data/literaryTheoryData';
import { computeWorldLayout } from './canvasLayout';
import {
  buildPhilosophicalEncounter,
  findDropCollisionTarget,
  findShortestLineageChain,
  getCollisionPreviewLabel,
} from './encounterLogic';

test('findDropCollisionTarget locks onto the closest non-excluded philosopher circle and ignores open space', () => {
  const layout = computeWorldLayout(THEORISTS, ERAS, 'sero');
  const aristotle = layout.nodeMap.get('aristotle')!;

  // Dragging Plato right near Aristotle's circle should lock onto Aristotle
  const hit = findDropCollisionTarget(
    'plato',
    { x: aristotle.x + 18, y: aristotle.y - 12 },
    layout.nodes
  );
  assert.equal(hit?.id, 'aristotle');

  // Excluded (dimmed) targets should not lock
  const excludedHit = findDropCollisionTarget(
    'plato',
    { x: aristotle.x, y: aristotle.y },
    layout.nodes,
    new Set(['aristotle'])
  );
  assert.notEqual(excludedHit?.id, 'aristotle');

  // Open space far from any philosopher returns null
  const miss = findDropCollisionTarget('plato', { x: -120, y: 120 }, layout.nodes);
  assert.equal(miss, null);
});

test('getCollisionPreviewLabel surfaces direct lineage relations or shared strand counts', () => {
  const platoAristotle = getCollisionPreviewLabel(THEORISTS, 'plato', 'aristotle');
  assert.equal(platoAristotle.relationKind, 'ruptures');
  assert.match(platoAristotle.relationTag, /RUPTURES/i);

  const platoBaudrillard = getCollisionPreviewLabel(THEORISTS, 'plato', 'baudrillard');
  assert.ok(
    platoBaudrillard.relationTag.includes('DROP TO COMPARE'),
    'Preview label should clearly invite drop-to-compare'
  );
});

test('findShortestLineageChain resolves direct links and multi-hop historical chains between distant thinkers', () => {
  const direct = findShortestLineageChain(THEORISTS, 'plato', 'aristotle');
  assert.equal(direct.kind, 'direct');
  assert.equal(direct.steps.length, 1);
  assert.deepEqual(direct.theoristIds, ['plato', 'aristotle']);

  const distant = findShortestLineageChain(THEORISTS, 'plato', 'derrida');
  assert.ok(
    distant.kind === 'direct' || distant.kind === 'directed-chain',
    `Expected direct or directed chain from Plato to Derrida, got ${distant.kind}`
  );
  assert.ok(distant.steps.length >= 1);
  assert.equal(distant.theoristIds[0], 'plato');
  assert.equal(distant.theoristIds[distant.theoristIds.length - 1], 'derrida');
});

test('buildPhilosophicalEncounter produces synchronized Left-vs-Right synthesis for any distinct pair', () => {
  const encounter = buildPhilosophicalEncounter(THEORISTS, 'plato', 'hooks');
  assert.ok(encounter !== null);
  assert.equal(encounter.left.id, 'plato');
  assert.equal(encounter.right.id, 'hooks');
  assert.ok(encounter.yearDelta > 2000);
  assert.ok(encounter.convergences.length >= 1);
  assert.ok(encounter.tensions.length >= 1);
  assert.ok(encounter.bridge.theoristIds.length >= 2);

  assert.equal(buildPhilosophicalEncounter(THEORISTS, 'plato', 'plato'), null);
});

test('encounter tab sync mirrors tabs when ON, allows independent tabs when OFF, and aligns on re-sync', async () => {
  const { resolveEncounterTabUpdate, toggleEncounterTabSync } = await import('./encounterLogic');
  let state = {
    syncTabs: true,
    leftTab: 'overview',
    rightTab: 'overview',
    lastTouchedSide: 'left' as 'left' | 'right',
  };

  // Sync ON: changing Left updates both Left and Right
  state = resolveEncounterTabUpdate(state, 'left', 'method');
  assert.equal(state.leftTab, 'method');
  assert.equal(state.rightTab, 'method');

  // Turn Sync OFF: Left and Right move independently
  state = toggleEncounterTabSync(state);
  assert.equal(state.syncTabs, false);
  state = resolveEncounterTabUpdate(state, 'left', 'biography');
  assert.equal(state.leftTab, 'biography');
  assert.equal(state.rightTab, 'method');

  state = resolveEncounterTabUpdate(state, 'right', 'sources');
  assert.equal(state.leftTab, 'biography');
  assert.equal(state.rightTab, 'sources');
  assert.equal(state.lastTouchedSide, 'right');

  // Re-enabling Sync aligns both sides to lastTouchedSide ('right' -> 'sources')
  state = toggleEncounterTabSync(state);
  assert.equal(state.syncTabs, true);
  assert.equal(state.leftTab, 'sources');
  assert.equal(state.rightTab, 'sources');
});

