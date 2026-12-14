import test from 'node:test';
import assert from 'node:assert/strict';
import { ERAS, THEORISTS, THREADS } from '../data/literaryTheoryData';
import { DEEP_ANALYSIS } from '../data/deepAnalysisData';
import { MONOGRAPHS } from '../data/monographs';
import { getDeepTheoryExpansion } from '../data/theoryDeepDives';
import {
  EMBEDDED_TRADITIONS,
  MIMESIS_VS_REALITY,
  NUCLEUS_DOMAINS,
  REALITY_INQUIRY_MODES,
  REALITY_STAGES,
} from '../data/strandsAndRealityData';
import {
  buildAllLineageEdges,
  compareTheorists,
  extractCanonicalWorks,
  filterTheorists,
  getDirectConnections,
  getFullLineageReach,
  getSuggestedInterlocutors,
  groupTheoristsByEra,
  sortTheoristsChronologically,
  validateLineageIntegrity,
} from './theoryGraph';
import { getNextThemeMode, getThemePalette, THEME_ORDER, THEME_PALETTES } from './themePalette';

test('dataset lineage integrity has zero dangling or self-referencing links across 71 thinkers and 13 strands', () => {
  const errors = validateLineageIntegrity(THEORISTS);
  assert.deepEqual(errors, []);
  assert.equal(THEORISTS.length, 71);
  assert.equal(THREADS.length, 13);
  assert.equal(ERAS.length, 7);

  const central = THREADS.find((t) => t.id === 'reality-hyperreality');
  assert.ok(central);
  assert.equal(central.isCentral, true);
  assert.equal(central.number, 0);
  assert.ok(central.name.includes('The Philosophical Nucleus'));
  assert.equal(THREADS.filter((t) => !t.isCentral).length, 12);
});

test('chronological sorting starts with Plato and spans into 21st-century theory including bell hooks and David Chalmers', () => {
  const sorted = sortTheoristsChronologically(THEORISTS);
  assert.equal(sorted[0].id, 'plato');
  assert.equal(sorted[1].id, 'aristotle');
  const lastIds = sorted.slice(-14).map((t) => t.id);
  assert.ok(lastIds.includes('chalmers'));
  assert.ok(lastIds.includes('simpson'));
  assert.ok(lastIds.includes('felski'));
  assert.ok(lastIds.includes('sharpe'));
  assert.ok(lastIds.includes('ruha-benjamin'));
});

test('all 13 conceptual strands have populated thinkers including newly elevated feminist, race, ecological, and reality traditions', () => {
  for (const strand of THREADS) {
    const members = filterTheorists(THEORISTS, { threadId: strand.id });
    assert.ok(members.length >= 5, `Strand ${strand.id} should have at least 5 thinkers, found ${members.length}`);
  }

  const hooks = THEORISTS.find((t) => t.id === 'hooks');
  assert.ok(hooks);
  assert.equal(hooks.name, 'bell hooks');
  assert.ok(hooks.threads.includes('gender-identity'));
  assert.ok(hooks.threads.includes('race-empire'));

  const baudrillard = THEORISTS.find((t) => t.id === 'baudrillard');
  assert.ok(baudrillard);
  assert.ok(baudrillard.threads.includes('reality-hyperreality'));

  const chalmers = THEORISTS.find((t) => t.id === 'chalmers');
  assert.ok(chalmers);
  assert.ok(chalmers.threads.includes('reality-hyperreality'));
});

test('9 Reality stages, Mimesis vs Reality table, and 13 embedded traditions link cleanly to real data', () => {
  const theoristIds = new Set(THEORISTS.map((t) => t.id));
  const strandIds = new Set(THREADS.map((t) => t.id));

  assert.equal(REALITY_STAGES.length, 9);
  for (const stage of REALITY_STAGES) {
    assert.ok(stage.featuredTheoristIds.length >= 1);
    for (const id of stage.featuredTheoristIds) {
      assert.ok(theoristIds.has(id), `Reality stage ${stage.step} references unknown theorist ${id}`);
    }
  }

  assert.equal(MIMESIS_VS_REALITY.length, 5);

  assert.equal(EMBEDDED_TRADITIONS.length, 13);
  for (const trad of EMBEDDED_TRADITIONS) {
    assert.ok(strandIds.has(trad.suggestedStrand), `Unknown strand ${trad.suggestedStrand} on ${trad.name}`);
    for (const id of trad.linkedTheoristIds) {
      assert.ok(theoristIds.has(id), `Tradition ${trad.name} references unknown theorist ${id}`);
    }
  }

  assert.equal(NUCLEUS_DOMAINS.length, 6);
  assert.deepEqual(
    NUCLEUS_DOMAINS.map((d) => d.id),
    ['ontology', 'epistemology', 'metaphysics', 'phenomenology', 'axiology', 'hyperreality']
  );
  for (const domain of NUCLEUS_DOMAINS) {
    assert.ok(domain.competingViews.length >= 2);
    assert.ok(domain.featuredTheoristIds.length >= 2);
    for (const id of domain.featuredTheoristIds) {
      assert.ok(theoristIds.has(id), `Nucleus domain ${domain.id} references unknown theorist ${id}`);
    }
  }

  assert.equal(REALITY_INQUIRY_MODES.length, 5);
  assert.deepEqual(
    REALITY_INQUIRY_MODES.map((m) => m.mode),
    ['Perceived', 'Understood', 'Represented', 'Constructed', 'Simulated']
  );
});

test('every one of the 71 theorists has rich progressive deep analysis and reading practices', () => {
  for (const theorist of THEORISTS) {
    const deep = DEEP_ANALYSIS[theorist.id];
    assert.ok(deep, `Missing DEEP_ANALYSIS entry for ${theorist.id}`);
    assert.ok(deep.historicalStakes.length > 60, `Short historicalStakes for ${theorist.id}`);
    assert.ok(deep.philosophicalDepth.length > 80, `Short philosophicalDepth for ${theorist.id}`);
    assert.ok(deep.literaryMethod.length > 80, `Short literaryMethod for ${theorist.id}`);
    assert.ok(deep.readingPractice.length >= 2);
    assert.ok(Object.keys(deep.conceptExpansions).length >= 2);
  }
  const hooksDeep = DEEP_ANALYSIS.hooks;
  assert.ok(hooksDeep.readingPractice.length >= 4);
  assert.ok(Object.keys(hooksDeep.conceptExpansions).length >= 4);
});

test('search matches theorist names, major works, and theoretical concepts across old and new thinkers', () => {
  const grammatology = filterTheorists(THEORISTS, { query: 'Grammatology' });
  assert.ok(grammatology.some((t) => t.id === 'derrida'));
  assert.ok(grammatology.some((t) => t.id === 'spivak'));

  const simulacra = filterTheorists(THEORISTS, { query: 'Simulacra' });
  assert.ok(simulacra.some((t) => t.id === 'baudrillard'));

  const hyperobjects = filterTheorists(THEORISTS, { query: 'Hyperobjects' });
  assert.ok(hyperobjects.some((t) => t.id === 'morton'));

  const empty = filterTheorists(THEORISTS, { query: 'nonexistent-xyz-term' });
  assert.equal(empty.length, 0);
});

test('genealogy traversal connects Plato through Descartes/Baudrillard/Chalmers and through Saussure/Derrida/hooks', () => {
  const derridaDirect = getDirectConnections(THEORISTS, 'derrida');
  assert.ok(derridaDirect.ancestors.some((e) => e.sourceId === 'plato'));
  assert.ok(derridaDirect.ancestors.some((e) => e.sourceId === 'saussure'));
  assert.ok(derridaDirect.descendants.some((e) => e.targetId === 'spivak'));
  assert.ok(derridaDirect.descendants.some((e) => e.targetId === 'cixous'));

  const platoReach = getFullLineageReach(THEORISTS, 'plato');
  assert.ok(platoReach.downstreamIds.has('descartes'));
  assert.ok(platoReach.downstreamIds.has('baudrillard'));
  assert.ok(platoReach.downstreamIds.has('chalmers'));
});

test('thinker comparison surfaces direct lineage, shared threads, and suggested interlocutors', () => {
  const cmp = compareTheorists(THEORISTS, 'hooks', 'foucault');
  assert.ok(cmp);
  assert.ok(cmp.directEdges.length >= 1);
  assert.equal(cmp.directEdges[0].sourceId, 'foucault');
  assert.equal(cmp.directEdges[0].targetId, 'hooks');
  assert.ok(cmp.sharedThreads.includes('power-history'));
  assert.ok(cmp.yearDelta > 0);

  const suggestions = getSuggestedInterlocutors(THEORISTS, 'hooks', 5);
  assert.equal(suggestions.length, 5);
  assert.ok(suggestions.some((t) => t.id === 'foucault' || t.id === 'crenshaw' || t.id === 'simpson'));
});

test('newly added theorists preserve requested starting works, lineages, and reader-response/archival dialogues', () => {
  const expectedFirstWorks: Record<string, string> = {
    jameson: 'The Political Unconscious',
    morrison: 'Playing in the Dark',
    rosenblatt: 'The Reader, the Text, the Poem',
    hartman: 'Venus in Two Acts',
    christian: 'The Race for Theory',
    fish: 'Is There a Text in This Class?',
    sharpe: 'In the Wake',
    'ruha-benjamin': 'Race After Technology',
  };

  for (const [id, expectedPrefix] of Object.entries(expectedFirstWorks)) {
    const t = THEORISTS.find((item) => item.id === id);
    assert.ok(t, `Missing newly added theorist ${id}`);
    assert.ok(
      t.majorWorks[0].title.includes(expectedPrefix),
      `${id} first majorWork should start with "${expectedPrefix}", got "${t.majorWorks[0].title}"`
    );
    const mono = MONOGRAPHS[id];
    assert.ok(
      mono.annotatedWorks[0].title.includes(expectedPrefix),
      `${id} first annotatedWork should start with "${expectedPrefix}", got "${mono.annotatedWorks[0].title}"`
    );
  }

  const jamesonEdges = getDirectConnections(THEORISTS, 'jameson');
  assert.ok(jamesonEdges.ancestors.some((e) => e.sourceId === 'marx'));
  assert.ok(jamesonEdges.ancestors.some((e) => e.sourceId === 'lukacs'));
  assert.ok(jamesonEdges.ancestors.some((e) => e.sourceId === 'adorno'));

  const hartmanEdges = getDirectConnections(THEORISTS, 'hartman');
  assert.ok(hartmanEdges.ancestors.some((e) => e.sourceId === 'foucault'));
  assert.ok(hartmanEdges.ancestors.some((e) => e.sourceId === 'dubois'));
  assert.ok(hartmanEdges.ancestors.some((e) => e.sourceId === 'morrison'));

  const fishEdges = getDirectConnections(THEORISTS, 'fish');
  assert.ok(fishEdges.ancestors.some((e) => e.sourceId === 'rosenblatt'));
  assert.ok(fishEdges.ancestors.some((e) => e.sourceId === 'iser'));

  const rosenblattExp = getDeepTheoryExpansion(
    THEORISTS.find((t) => t.id === 'rosenblatt')!,
    MONOGRAPHS.rosenblatt,
    DEEP_ANALYSIS.rosenblatt
  );
  assert.ok(rosenblattExp.theoreticalDialogues.some((d) => d.interlocutorId === 'iser'));

  const hartmanExp = getDeepTheoryExpansion(
    THEORISTS.find((t) => t.id === 'hartman')!,
    MONOGRAPHS.hartman,
    DEEP_ANALYSIS.hartman
  );
  assert.deepEqual(
    hartmanExp.theoreticalDialogues.map((d) => d.interlocutorId),
    ['foucault', 'dubois', 'morrison']
  );
});

test('theme palette cycles cleanly through dark, light, and colourful modes with full 13-strand coverage', () => {
  assert.deepEqual(THEME_ORDER, ['dark', 'light', 'colourful']);
  assert.equal(getNextThemeMode('dark'), 'light');
  assert.equal(getNextThemeMode('light'), 'colourful');
  assert.equal(getNextThemeMode('colourful'), 'dark');

  for (const mode of THEME_ORDER) {
    const palette = getThemePalette(mode);
    assert.equal(palette.mode, mode);
    assert.equal(Object.keys(palette.threadColors).length, 13);
    assert.equal(Object.keys(palette.eraAuras).length, ERAS.length);
    assert.ok(palette.threadColors['reality-hyperreality']);
    assert.ok(palette.relationColors.extends);
    assert.ok(palette.relationColors.ruptures);
    assert.ok(palette.relationColors.reframes);
  }
  assert.ok(THEME_PALETTES.colourful.eraAuraOpacity > 0);
  assert.equal(THEME_PALETTES.dark.eraAuraOpacity, 0);
  assert.equal(THEME_PALETTES.light.eraAuraOpacity, 0);
});

test('canonical works bibliography extracts and sorts chronologically from BCE to 2022', () => {
  const works = extractCanonicalWorks(THEORISTS, ERAS);
  assert.ok(works.length >= 145);
  assert.ok(works[0].sortYear < 0);
  assert.equal(works[0].theoristId, 'plato');
  assert.ok(works[works.length - 1].sortYear >= 2022);

  const edges = buildAllLineageEdges(THEORISTS);
  assert.ok(edges.length >= 100);

  const grouped = groupTheoristsByEra(THEORISTS, ERAS);
  assert.equal(grouped.length, 7);
});

test('every one of the 71 theorists has a complete graduate-level ScholarlyMonograph', () => {
  assert.equal(Object.keys(MONOGRAPHS).length, 71);
  for (const theorist of THEORISTS) {
    const m = MONOGRAPHS[theorist.id];
    assert.ok(m, `Missing MONOGRAPHS entry for ${theorist.id}`);
    assert.ok(m.biography.length >= 3, `${theorist.id}: expected >= 3 biography paragraphs`);
    assert.ok(m.chronology.length >= 5, `${theorist.id}: expected >= 5 chronology milestones`);
    assert.ok(m.philosophicalPillars.ontologyAndReality.length > 80);
    assert.ok(m.philosophicalPillars.epistemologyAndTruth.length > 80);
    assert.ok(m.philosophicalPillars.languageAndForm.length > 80);
    assert.ok(m.philosophicalPillars.ethicsAndPolitics.length > 80);
    assert.ok(m.extendedLiteraryTheory.length >= 3, `${theorist.id}: expected >= 3 extendedLiteraryTheory paragraphs`);
    assert.ok(m.caseStudy.textTitle.length > 2);
    assert.ok(m.caseStudy.closeReading.length >= 3, `${theorist.id}: expected >= 3 caseStudy closeReading steps`);
    assert.ok(m.extendedConcepts.length >= 4, `${theorist.id}: expected >= 4 extendedConcepts`);
    assert.ok(
      m.annotatedWorks.length >= (theorist.id === 'longinus' ? 1 : 2),
      `${theorist.id}: expected >= ${theorist.id === 'longinus' ? 1 : 2} annotatedWorks`
    );
    assert.ok(m.primaryPassages.length >= 3, `${theorist.id}: expected >= 3 primaryPassages`);
    assert.ok(m.critiques.length >= 3, `${theorist.id}: expected >= 3 critiques`);
    assert.ok(m.famousDebates.length > 80);
    assert.ok(m.contemporaryRelevance.length > 80);
    assert.ok(m.diagnosticQuestions.length >= 5, `${theorist.id}: expected >= 5 diagnosticQuestions`);
  }
});

test('every one of the 71 theorists has a complete DeepTheoryExpansion including all encyclopedia modules', () => {
  const validIds = new Set(THEORISTS.map((t) => t.id));
  for (const theorist of THEORISTS) {
    const deep = DEEP_ANALYSIS[theorist.id];
    const monograph = MONOGRAPHS[theorist.id];
    const expansion = getDeepTheoryExpansion(theorist, monograph, deep);

    assert.ok(expansion.axioms.length >= 4, `${theorist.id}: expected >= 4 theoretical axioms`);
    assert.ok(
      expansion.treatiseSections.length >= 3,
      `${theorist.id}: expected >= 3 treatise sections`
    );
    assert.ok(
      expansion.mechanisms.length >= 3,
      `${theorist.id}: expected >= 3 analytical mechanisms`
    );
    assert.equal(
      expansion.polarities.length,
      5,
      `${theorist.id}: expected exactly 5 theoretical polarities`
    );

    // 1. System Architecture & Epistemic Blueprint
    assert.ok(expansion.systemBlueprint.epistemicPremise.length > 30, `${theorist.id}: short epistemicPremise`);
    assert.ok(expansion.systemBlueprint.engineOfAnalysis.length > 30, `${theorist.id}: short engineOfAnalysis`);
    assert.ok(expansion.systemBlueprint.textualOntology.length > 30, `${theorist.id}: short textualOntology`);
    assert.ok(expansion.systemBlueprint.interpretiveHorizon.length > 30, `${theorist.id}: short interpretiveHorizon`);

    // 2. Core Theoretical Distinctions
    assert.ok(
      expansion.conceptualDistinctions.length >= 3,
      `${theorist.id}: expected >= 3 conceptual distinctions`
    );
    for (const d of expansion.conceptualDistinctions) {
      assert.ok(d.leftTerm.length > 1);
      assert.ok(d.rightTerm.length > 1);
      assert.ok(d.tension.length > 30);
      assert.ok(d.literaryPayoff.length > 30);
    }

    // 3. Genre & Literary Form Matrix
    assert.equal(
      expansion.genreApplications.length,
      4,
      `${theorist.id}: expected exactly 4 genre applications`
    );
    for (const g of expansion.genreApplications) {
      assert.ok(g.genre.length > 4);
      assert.ok(g.focus.length > 15);
      assert.ok(g.analysis.length > 50);
      assert.ok(g.canonicalExample.length > 15);
    }

    // 4. Evolution of the Theory Across Time
    assert.equal(
      expansion.theoreticalEvolution.length,
      3,
      `${theorist.id}: expected exactly 3 evolution phases`
    );
    for (const phase of expansion.theoreticalEvolution) {
      assert.ok(phase.phase.length > 4);
      assert.ok(phase.period.length > 2);
      assert.ok(phase.centralShift.length > 35);
      assert.ok(phase.impactOnCriticism.length > 30);
    }

    // 5. Cross-Thinker Theoretical Dialogues
    assert.equal(
      expansion.theoreticalDialogues.length,
      3,
      `${theorist.id}: expected exactly 3 theoretical dialogues`
    );
    for (const dlg of expansion.theoreticalDialogues) {
      assert.ok(
        validIds.has(dlg.interlocutorId),
        `${theorist.id}: dialogue references unknown interlocutor ${dlg.interlocutorId}`
      );
      assert.notEqual(
        dlg.interlocutorId,
        theorist.id,
        `${theorist.id}: dialogue must not self-reference`
      );
      assert.ok(dlg.interlocutorName.length > 2);
      assert.ok(dlg.pointOfConvergence.length > 25);
      assert.ok(dlg.pointOfRupture.length > 25);
      assert.ok(dlg.analyticalStakes.length > 25);
    }

    // 6. Field Guide: Textual Signals to Hunt For
    assert.ok(
      expansion.textualMarkers.length >= 4,
      `${theorist.id}: expected >= 4 textual markers`
    );
    for (const mk of expansion.textualMarkers) {
      assert.ok(mk.marker.length > 4);
      assert.ok(mk.whatItSignals.length > 25);
      assert.ok(mk.analyticalMove.length > 25);
    }

    for (const ax of expansion.axioms) {
      assert.ok(ax.title.length > 4);
      assert.ok(ax.statement.length > 30);
      assert.ok(ax.implication.length > 30);
    }
    for (const sec of expansion.treatiseSections) {
      assert.ok(sec.heading.length > 6);
      assert.ok(sec.body.length > 140);
    }
    for (const mech of expansion.mechanisms) {
      assert.ok(mech.name.length > 4);
      assert.ok(mech.formula.length > 12);
      assert.ok(mech.textualApplication.length > 30);
      assert.ok(mech.blindSpot.length > 25);
    }
  }
});


