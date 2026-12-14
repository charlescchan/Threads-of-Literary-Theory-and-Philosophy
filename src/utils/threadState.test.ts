import test from 'node:test';
import assert from 'node:assert/strict';
import { THREADS } from '../data/literaryTheoryData';
import type { ThreadIllumination } from '../types/theory';
import {
  getActiveThreadId,
  getSilkThreadVisuals,
  toggleAllThreads,
  toggleSingleThread,
} from './threadState';

test('toggleAllThreads illuminates all 13 threads and toggles completely off when pressed again', () => {
  const ambient: ThreadIllumination = { kind: 'ambient' };
  const litAll = toggleAllThreads(ambient);
  assert.deepEqual(litAll, { kind: 'all' });

  const turnedOff = toggleAllThreads(litAll);
  assert.deepEqual(turnedOff, { kind: 'off' });

  const litAgain = toggleAllThreads(turnedOff);
  assert.deepEqual(litAgain, { kind: 'all' });

  const fromSingle = toggleAllThreads({ kind: 'single', threadId: 'mimesis' });
  assert.deepEqual(fromSingle, { kind: 'all' });
});

test('toggleSingleThread illuminates a chosen strand and turns it completely off when pressed again', () => {
  const ambient: ThreadIllumination = { kind: 'ambient' };
  const litMimesis = toggleSingleThread(ambient, 'mimesis');
  assert.deepEqual(litMimesis, { kind: 'single', threadId: 'mimesis' });
  assert.equal(getActiveThreadId(litMimesis), 'mimesis');

  // Pressing the same strand again turns threads OFF
  const offAgain = toggleSingleThread(litMimesis, 'mimesis');
  assert.deepEqual(offAgain, { kind: 'off' });
  assert.equal(getActiveThreadId(offAgain), null);

  // Switching directly to a different strand lights that strand up
  const switchStrand = toggleSingleThread(litMimesis, 'reality-hyperreality');
  assert.deepEqual(switchStrand, { kind: 'single', threadId: 'reality-hyperreality' });
  assert.equal(getActiveThreadId(switchStrand), 'reality-hyperreality');

  // Turning off Reality Axis by pressing it again
  const realityOff = toggleSingleThread(switchStrand, 'reality-hyperreality');
  assert.deepEqual(realityOff, { kind: 'off' });
});

test('getSilkThreadVisuals lights up all 13 threads richly in all mode and zeroes opacity in off mode', () => {
  for (const thread of THREADS) {
    const allVisuals = getSilkThreadVisuals({ kind: 'all' }, thread.id, 0.25, 0.85);
    assert.ok(
      allVisuals.opacity >= 0.55,
      `Expected thread ${thread.id} to be vividly lit in 'all' mode, got ${allVisuals.opacity}`
    );
    assert.ok(allVisuals.strokeWidth >= 1.5);

    const offVisuals = getSilkThreadVisuals({ kind: 'off' }, thread.id, 0.25, 0.85);
    assert.equal(offVisuals.opacity, 0);
    assert.equal(offVisuals.strokeWidth, 0);
    assert.equal(offVisuals.glowOpacity, 0);
  }

  const focusedSingle = getSilkThreadVisuals(
    { kind: 'single', threadId: 'gender-identity' },
    'gender-identity',
    0.25,
    0.85
  );
  const dimmedSingle = getSilkThreadVisuals(
    { kind: 'single', threadId: 'gender-identity' },
    'mimesis',
    0.25,
    0.85
  );
  assert.ok(focusedSingle.opacity >= 0.85);
  assert.ok(dimmedSingle.opacity <= 0.1);
});
