import test from 'node:test';
import assert from 'node:assert/strict';
import { THEORISTS } from '../data/literaryTheoryData';
import { getScholarlyMonograph } from '../data/monographs';
import { getTheoristBibliography } from '../data/scholarlySources';
import type { BibliographicSource } from '../types/theory';
import {
  formatAuthorApa,
  formatAuthorsApa,
  formatAuthorsMla,
  formatBibliographyText,
  formatCitation,
} from './citations';

test('APA 7th and MLA 9th author formatting handles classical names, bell hooks, and multiple authors', () => {
  assert.equal(formatAuthorApa('Plato'), 'Plato');
  assert.equal(formatAuthorApa('hooks, bell'), 'hooks, b.');
  assert.equal(formatAuthorApa('Sartre, Jean-Paul'), 'Sartre, J.-P.');
  assert.equal(formatAuthorsApa(['Marx, Karl', 'Engels, Friedrich']), 'Marx, K., & Engels, F.');

  assert.equal(formatAuthorsMla(['Plato']), 'Plato');
  assert.equal(formatAuthorsMla(['hooks, bell']), 'hooks, bell');
  assert.equal(
    formatAuthorsMla(['Marx, Karl', 'Engels, Friedrich']),
    'Marx, Karl, and Friedrich Engels'
  );
  assert.equal(
    formatAuthorsMla(['Leitch, Vincent B.', 'Cain, William E.', 'Finke, Laurie A.']),
    'Leitch, Vincent B., et al.'
  );
});

test('formatCitation renders accurate APA 7th and MLA 9th strings with italic title segments', () => {
  const translatedBook: BibliographicSource = {
    id: 'test-plato',
    category: 'primary',
    authors: ['Plato'],
    editorsOrTranslators: 'G. M. A. Grube & C. D. C. Reeve, Trans.',
    translatorFull: 'G. M. A. Grube and C. D. C. Reeve',
    title: 'Republic',
    edition: '2nd ed.',
    year: '1992',
    originalYear: 'c. 375 BCE',
    publisher: 'Hackett Publishing',
    annotation: 'Primary source for Books II, III, and X.',
  };

  const apa = formatCitation(translatedBook, 'apa');
  assert.ok(apa.plainText.includes('Plato. (1992). Republic'));
  assert.ok(apa.plainText.includes('(G. M. A. Grube & C. D. C. Reeve, Trans.; 2nd ed.).'));
  assert.ok(apa.plainText.includes('Hackett Publishing.'));
  assert.ok(apa.plainText.includes('(Original work published c. 375 BCE)'));
  assert.ok(apa.segments.some((s) => s.italic && s.text === 'Republic'));

  const mla = formatCitation(translatedBook, 'mla');
  assert.ok(mla.plainText.startsWith('Plato. Republic. c. 375 BCE.'));
  assert.ok(mla.plainText.includes('Translated by G. M. A. Grube and C. D. C. Reeve'));
  assert.ok(mla.plainText.includes('Hackett Publishing, 1992.'));
  assert.ok(mla.segments.some((s) => s.italic && s.text === 'Republic.'));

  const essayInCollection: BibliographicSource = {
    id: 'test-spivak',
    category: 'primary',
    authors: ['Spivak, Gayatri Chakravorty'],
    editorsOrTranslators: 'C. Nelson & L. Grossberg, Eds.',
    editorFull: 'Cary Nelson and Lawrence Grossberg',
    title: 'Can the Subaltern Speak?',
    containerTitle: 'Marxism and the Interpretation of Culture',
    year: '1988',
    publisher: 'University of Illinois Press',
    pages: '271–313',
    annotation: 'Canonical postcolonial essay.',
  };

  const apaEssay = formatCitation(essayInCollection, 'apa');
  assert.ok(apaEssay.plainText.includes('Spivak, G. C. (1988). Can the Subaltern Speak?'));
  assert.ok(
    apaEssay.plainText.includes(
      'In C. Nelson & L. Grossberg, Eds., Marxism and the Interpretation of Culture (pp. 271–313).'
    )
  );
  assert.ok(
    apaEssay.segments.some(
      (s) => s.italic && s.text === 'Marxism and the Interpretation of Culture'
    )
  );

  const mlaEssay = formatCitation(essayInCollection, 'mla');
  assert.ok(mlaEssay.plainText.includes('Spivak, Gayatri Chakravorty. “Can the Subaltern Speak?”'));
  assert.ok(mlaEssay.plainText.includes('edited by Cary Nelson and Lawrence Grossberg'));
  assert.ok(mlaEssay.plainText.includes('pp. 271–313.'));

  const combined = formatBibliographyText([translatedBook, essayInCollection], 'mla');
  assert.ok(combined.includes('\n\n'));
});

test('every one of the 71 theorists has primary and secondary scholarly sources formatted cleanly in APA and MLA', () => {
  assert.equal(THEORISTS.length, 71);
  for (const theorist of THEORISTS) {
    const monograph = getScholarlyMonograph(theorist.id);
    const bib = getTheoristBibliography(theorist, monograph);
    assert.ok(bib.primary.length >= 1, `${theorist.id}: expected >= 1 primary source`);
    assert.ok(bib.secondary.length >= 2, `${theorist.id}: expected >= 2 secondary sources`);
    assert.ok(bib.provenanceNote.length > 40, `${theorist.id}: expected provenanceNote`);

    for (const src of [...bib.primary, ...bib.secondary]) {
      const apa = formatCitation(src, 'apa');
      const mla = formatCitation(src, 'mla');
      assert.ok(apa.plainText.length > 15, `${theorist.id}/${src.id}: empty APA citation`);
      assert.ok(mla.plainText.length > 15, `${theorist.id}/${src.id}: empty MLA citation`);
      assert.notEqual(apa.plainText, mla.plainText, `${theorist.id}/${src.id}: APA and MLA should differ`);
    }
  }

  // Verify Ruha Benjamin doesn't collide with Walter Benjamin
  const ruha = THEORISTS.find((t) => t.id === 'ruha-benjamin')!;
  const walter = THEORISTS.find((t) => t.id === 'benjamin')!;
  const ruhaBib = getTheoristBibliography(ruha, getScholarlyMonograph(ruha.id));
  const walterBib = getTheoristBibliography(walter, getScholarlyMonograph(walter.id));
  assert.ok(ruhaBib.primary[0].title.includes('Race After Technology'));
  assert.notEqual(ruhaBib.primary[0].id, walterBib.primary[0].id);
});
