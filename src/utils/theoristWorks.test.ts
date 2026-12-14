import test from 'node:test';
import assert from 'node:assert/strict';
import { ERAS, THEORISTS } from '../data/literaryTheoryData';
import { MONOGRAPHS } from '../data/monographs';
import { extractCanonicalWorks, filterTheorists } from './theoryGraph';
import {
  filterTheoristWorks,
  findMatchingWorksForQuery,
  getTheoristReadingGuide,
  parseStyledText,
} from './theoristWorks';

test('getTheoristReadingGuide builds a complete, deduplicated reading guide for all 71 theorists', () => {
  for (const theorist of THEORISTS) {
    const monograph = MONOGRAPHS[theorist.id];
    assert.ok(monograph, `Missing monograph for ${theorist.id}`);
    const guide = getTheoristReadingGuide(theorist, monograph);
    assert.ok(guide.length >= 1, `${theorist.id} should have at least 1 work in reading guide`);
    assert.ok(
      guide.some((w) => w.isStarter),
      `${theorist.id} should mark at least one "Start Here" work`
    );

    const seenTitles = new Set<string>();
    for (const item of guide) {
      assert.ok(item.title.length > 1);
      assert.ok(item.year.length > 0);
      assert.ok(item.summary.length > 15, `${theorist.id} work "${item.title}" missing summary`);
      assert.ok(item.copyText.includes(theorist.name));
      const key = item.title.toLowerCase();
      assert.equal(seenTitles.has(key), false, `Duplicate work "${item.title}" for ${theorist.id}`);
      seenTitles.add(key);
    }
  }
});

test('reading guide classifies books, essays/lectures, and treatises accurately and supports student search', () => {
  const morrison = THEORISTS.find((t) => t.id === 'morrison')!;
  const morrisonGuide = getTheoristReadingGuide(morrison, MONOGRAPHS.morrison);
  const playingInTheDark = morrisonGuide.find((w) => w.title.includes('Playing in the Dark'));
  assert.ok(playingInTheDark);
  assert.equal(playingInTheDark.format, 'Book');
  assert.equal(playingInTheDark.isStarter, true);

  const hartman = THEORISTS.find((t) => t.id === 'hartman')!;
  const hartmanGuide = getTheoristReadingGuide(hartman, MONOGRAPHS.hartman);
  const venus = hartmanGuide.find((w) => w.title.includes('Venus in Two Acts'));
  assert.ok(venus);
  assert.equal(venus.format, 'Essay / Lecture');

  const aristotle = THEORISTS.find((t) => t.id === 'aristotle')!;
  const aristotleGuide = getTheoristReadingGuide(aristotle, MONOGRAPHS.aristotle);
  const poetics = aristotleGuide.find((w) => w.title.includes('Poetics'));
  assert.ok(poetics);
  assert.equal(poetics.format, 'Treatise / Dialogue');

  // Search within a thinker's works by chapter/topic or format
  const byTopic = filterTheoristWorks(morrisonGuide, { query: 'Whiteness' });
  assert.ok(byTopic.some((w) => w.title.includes('Playing in the Dark')));
  const onlyEssays = filterTheoristWorks(hartmanGuide, { format: 'Essay / Lecture' });
  assert.ok(onlyEssays.length >= 1);
  assert.ok(onlyEssays.every((w) => w.format === 'Essay / Lecture'));

  // Search matching across global search & canonical works starter filter
  const matched = findMatchingWorksForQuery(morrison, MONOGRAPHS.morrison, 'Playing in the Dark');
  assert.ok(matched.some((w) => w.title.includes('Playing in the Dark')));

  const matchedTheorists = filterTheorists(THEORISTS, { query: 'Whiteness and the Literary Imagination' });
  assert.ok(matchedTheorists.some((t) => t.id === 'morrison'));

  const starterWorks = extractCanonicalWorks(THEORISTS, ERAS, { format: 'starter' });
  assert.ok(starterWorks.length >= 71);
  assert.ok(starterWorks.every((w) => w.isStarter === true));
});

test('parseStyledText converts bold and italic markdown markers into clean JSX segments', () => {
  const segs = parseStyledText('Read **Playing in the Dark** alongside *efferent* reading.');
  assert.deepEqual(segs, [
    { text: 'Read ', style: 'normal' },
    { text: 'Playing in the Dark', style: 'bold' },
    { text: ' alongside ', style: 'normal' },
    { text: 'efferent', style: 'italic' },
    { text: ' reading.', style: 'normal' },
  ]);
});
