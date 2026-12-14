import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampDossierWidthPct,
  computeDraggedDossierPct,
  derivePanelWidthMode,
  SPLIT_PRESET_PCT,
  WIDE_PRESET_PCT,
} from './panelResize';

test('clampDossierWidthPct preserves usable space for both canvas and right dossier', () => {
  // Standard 1440px desktop viewport
  assert.equal(clampDossierWidthPct(50, 1440), 50);
  assert.equal(clampDossierWidthPct(65, 1440), 65);
  // Clamps extremely narrow drags to minimum 30% (432px > 380px)
  assert.equal(clampDossierWidthPct(10, 1440), 30);
  // Clamps extremely wide drags to maximum 78% (leaves 316px > 280px for canvas)
  assert.equal(clampDossierWidthPct(95, 1440), 78);

  // Narrower 900px tablet viewport enforces pixel floors (380px min panel, 280px min canvas)
  const narrowMin = clampDossierWidthPct(10, 900);
  assert.ok(narrowMin >= 42.2 && narrowMin <= 42.3);
  const narrowMax = clampDossierWidthPct(95, 900);
  assert.ok(narrowMax >= 68.8 && narrowMax <= 68.9);
});

test('computeDraggedDossierPct maps pointer clientX accurately to right panel width percentage', () => {
  // Dragging to exact center of a 1400px container starting at x=0 -> 50%
  assert.equal(computeDraggedDossierPct(700, 0, 1400), 50);
  // Dragging left to x=420 -> right side is 980px = 70%
  assert.equal(computeDraggedDossierPct(420, 0, 1400), 70);
  // Dragging right to x=910 -> right side is 490px = 35%
  assert.equal(computeDraggedDossierPct(910, 0, 1400), 35);
  // Dragging past left edge clamps cleanly
  assert.equal(computeDraggedDossierPct(-100, 0, 1400), 78);
});

test('derivePanelWidthMode stays synced with Wide and Split presets', () => {
  assert.equal(derivePanelWidthMode(SPLIT_PRESET_PCT), 'split');
  assert.equal(derivePanelWidthMode(WIDE_PRESET_PCT), 'wide');
  assert.equal(derivePanelWidthMode(38), 'split');
  assert.equal(derivePanelWidthMode(72), 'wide');
});
