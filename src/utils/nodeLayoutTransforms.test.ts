import assert from 'node:assert/strict';
import test from 'node:test';
import { ERAS, THEORISTS } from '../data/literaryTheoryData';
import { computeWorldLayout, getRegularNodeBoxes } from './canvasLayout';
import {
  applyLayoutOverrides,
  clampNodePosition,
  computeGatheredStrandLayout,
  easeOutCubic,
  interpolateNodePositions,
} from './nodeLayoutTransforms';

test('clampNodePosition keeps dragged philosopher circles inside generous accessible world bounds', () => {
  const layout = computeWorldLayout(THEORISTS, ERAS, 'sero');
  const clampedFar = clampNodePosition({ x: -9999, y: 99999 }, layout);
  assert.equal(clampedFar.x, -160);
  assert.equal(clampedFar.y, layout.height + 180);

  const valid = clampNodePosition({ x: 420.4, y: 1200.6 }, layout);
  assert.deepEqual(valid, { x: 420, y: 1201 });
});

test('computeGatheredStrandLayout condenses a chosen strand chronologically and fits cleanly inside desktop and portrait viewports', () => {
  const mimesisIds = THEORISTS.filter((t) => t.threads.includes('mimesis')).map((t) => t.id);
  assert.ok(mimesisIds.length >= 6);

  // Desktop Regular Screen
  const regularBase = computeWorldLayout(THEORISTS, ERAS, 'regular');
  const regGathered = computeGatheredStrandLayout(
    regularBase,
    mimesisIds,
    { w: 1440, h: 840 },
    'regular'
  );

  assert.equal(Object.keys(regGathered.positions).length, mimesisIds.length);
  assert.ok(regGathered.camera !== null);
  assert.ok(regGathered.bounds !== null);

  // Gathered horizontal span must be dramatically tighter than the full 2,400-year base span
  const baseXs = mimesisIds.map((id) => regularBase.nodeMap.get(id)!.x);
  const baseSpanX = Math.max(...baseXs) - Math.min(...baseXs);
  const gatheredXs = mimesisIds.map((id) => regGathered.positions[id].x);
  const gatheredSpanX = Math.max(...gatheredXs) - Math.min(...gatheredXs);
  assert.ok(
    gatheredSpanX < baseSpanX * 0.45,
    `Expected gathered span (${gatheredSpanX}) to be much tighter than original (${baseSpanX})`
  );

  // Ensure zero sigil/label collisions among gathered Regular nodes
  const gatheredLayout = applyLayoutOverrides(
    regularBase,
    regGathered.positions,
    regGathered.labelPlacements
  );
  const gatheredNodes = gatheredLayout.nodes.filter((n) => regGathered.targetIdSet.has(n.id));
  const overlap = (
    a: { left: number; right: number; top: number; bottom: number },
    b: { left: number; right: number; top: number; bottom: number }
  ) => !(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top);

  for (let i = 0; i < gatheredNodes.length; i++) {
    const b1 = getRegularNodeBoxes(gatheredNodes[i]);
    for (let j = i + 1; j < gatheredNodes.length; j++) {
      const b2 = getRegularNodeBoxes(gatheredNodes[j]);
      assert.equal(
        overlap(b1.sigil, b2.sigil),
        false,
        `Gathered sigils overlap between ${gatheredNodes[i].id} and ${gatheredNodes[j].id}`
      );
      assert.equal(
        overlap(b1.label, b2.label),
        false,
        `Gathered labels overlap between ${gatheredNodes[i].id} and ${gatheredNodes[j].id}`
      );
    }
  }

  // Portrait Phone Screen (390x740): 2-column alternating pendulum
  const phoneBase = computeWorldLayout(THEORISTS, ERAS, 'phone');
  const phoneGathered = computeGatheredStrandLayout(
    phoneBase,
    mimesisIds,
    { w: 390, h: 740 },
    'phone'
  );
  assert.equal(Object.keys(phoneGathered.positions).length, mimesisIds.length);
  assert.ok(phoneGathered.camera !== null);
  assert.ok(phoneGathered.camera!.zoom >= 0.34 && phoneGathered.camera!.zoom <= 1.2);

  // Verify chronological vertical monotonicity down the pendulum
  const orderedPhoneMembers = phoneBase.nodes.filter((n) => phoneGathered.targetIdSet.has(n.id));
  for (let i = 2; i < orderedPhoneMembers.length; i++) {
    const prevY = phoneGathered.positions[orderedPhoneMembers[i - 2].id].y;
    const currY = phoneGathered.positions[orderedPhoneMembers[i].id].y;
    assert.ok(currY > prevY, 'Portrait gathered pendulum should progress downward chronologically');
  }
});

test('applyLayoutOverrides updates node positions and nodeMap without mutating baseLayout', () => {
  const base = computeWorldLayout(THEORISTS, ERAS, 'sero');
  const origPlato = { ...base.nodeMap.get('plato')! };

  const modified = applyLayoutOverrides(base, {
    plato: { x: origPlato.x + 150, y: origPlato.y + 90 },
  });

  assert.equal(base.nodeMap.get('plato')!.x, origPlato.x);
  assert.equal(modified.nodeMap.get('plato')!.x, origPlato.x + 150);
  assert.equal(modified.nodeMap.get('plato')!.y, origPlato.y + 90);
});

test('interpolateNodePositions smoothly glides circles between custom positions and base chronological order', () => {
  const base = computeWorldLayout(THEORISTS, ERAS, 'sero');
  const platoBase = base.nodeMap.get('plato')!;
  const dragged = { plato: { x: platoBase.x + 200, y: platoBase.y + 100 } };

  const mid = interpolateNodePositions(base, dragged, {}, 0.5);
  assert.ok(mid.plato.x > platoBase.x && mid.plato.x < platoBase.x + 200);
  assert.ok(mid.plato.y > platoBase.y && mid.plato.y < platoBase.y + 100);
  assert.ok(easeOutCubic(0.5) > 0.5);

  const done = interpolateNodePositions(base, dragged, {}, 1);
  assert.equal(done.plato, undefined, 'Reset interpolation at t=1 clears override cleanly');
});
