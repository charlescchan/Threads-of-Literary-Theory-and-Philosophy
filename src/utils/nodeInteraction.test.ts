import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getCanvasNodeVisualState,
  resolveNodeTapAction,
  toggleNucleusDomain,
} from './nodeInteraction';

test('resolveNodeTapAction lights up a new theorist on first tap and opens on second tap', () => {
  // Tap 1 on an unselected thinker when dossier is closed: illuminate without opening drawer
  const firstTap = resolveNodeTapAction('aristotle', 'plato', false);
  assert.deepEqual(firstTap, { nextSelectedId: 'aristotle', openDossier: false });

  // Tap 2 on the now-lit thinker: open full monograph/dossier
  const secondTap = resolveNodeTapAction('aristotle', firstTap.nextSelectedId, false);
  assert.deepEqual(secondTap, { nextSelectedId: 'aristotle', openDossier: true });

  // Clicking another thinker while split-view dossier is already open updates & keeps dossier open
  const splitTap = resolveNodeTapAction('morrison', 'aristotle', true);
  assert.deepEqual(splitTap, { nextSelectedId: 'morrison', openDossier: true });
});

test('getCanvasNodeVisualState keeps Phone resting names brighter than Sero/dark while preserving lit hierarchy', () => {
  const phoneResting = getCanvasNodeVisualState({
    displayMode: 'phone',
    themeMode: 'dark',
    isSelected: false,
    isHovered: false,
    inChain: false,
    isMatch: true,
    threadIlluminationKind: 'ambient',
  });
  const seroResting = getCanvasNodeVisualState({
    displayMode: 'sero',
    themeMode: 'dark',
    isSelected: false,
    isHovered: false,
    inChain: false,
    isMatch: true,
    threadIlluminationKind: 'ambient',
  });
  const phoneSelected = getCanvasNodeVisualState({
    displayMode: 'phone',
    themeMode: 'dark',
    isSelected: true,
    isHovered: false,
    inChain: true,
    isMatch: true,
    threadIlluminationKind: 'ambient',
  });
  const phoneDimmedSearch = getCanvasNodeVisualState({
    displayMode: 'phone',
    themeMode: 'dark',
    isSelected: false,
    isHovered: false,
    inChain: false,
    isMatch: false,
    threadIlluminationKind: 'ambient',
  });

  assert.ok(
    phoneResting.labelOpacity > seroResting.labelOpacity,
    'Phone general labels should be brighter than Sero resting opacity'
  );
  assert.ok(phoneResting.labelOpacity >= 0.9, 'Phone resting label opacity should be >= 0.90');
  assert.ok(phoneResting.sigilEmphasis >= 0.85, 'Phone resting sigils should stay crisp');
  assert.equal(phoneResting.useBrightLifespan, true);

  assert.equal(phoneSelected.labelOpacity, 1);
  assert.equal(phoneSelected.sigilEmphasis, 1);
  assert.ok(
    phoneSelected.labelOpacity > phoneResting.labelOpacity,
    'Selected thinker must still visually pop above resting thinkers'
  );

  assert.equal(phoneDimmedSearch.labelOpacity, 0.25);
  assert.equal(phoneDimmedSearch.sigilEmphasis, 0.2);
});

test('toggleNucleusDomain and domainFocus isolate individual Philosophical Nucleus dimensions cleanly', () => {
  assert.equal(toggleNucleusDomain(null, 'epistemology'), 'epistemology');
  assert.equal(toggleNucleusDomain('epistemology', 'hyperreality'), 'hyperreality');
  assert.equal(toggleNucleusDomain('hyperreality', 'hyperreality'), null);

  const matched = getCanvasNodeVisualState({
    displayMode: 'sero',
    themeMode: 'dark',
    isSelected: false,
    isHovered: false,
    inChain: false,
    isMatch: true,
    threadIlluminationKind: 'ambient',
    domainFocus: 'match',
  });
  const dimmed = getCanvasNodeVisualState({
    displayMode: 'sero',
    themeMode: 'dark',
    isSelected: false,
    isHovered: false,
    inChain: false,
    isMatch: true,
    threadIlluminationKind: 'ambient',
    domainFocus: 'dim',
  });

  assert.equal(matched.labelOpacity, 1);
  assert.ok(matched.sigilEmphasis >= 0.95);
  assert.equal(matched.useBrightLifespan, true);
  assert.ok(dimmed.labelOpacity < 0.35);
  assert.ok(dimmed.sigilEmphasis < 0.35);
});
