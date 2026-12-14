import assert from 'node:assert/strict';
import test from 'node:test';
import { ERAS, THEORISTS, THREADS } from '../data/literaryTheoryData';
import { MONOGRAPHS } from '../data/monographs';
import {
  EMBEDDED_TRADITIONS,
  NUCLEUS_DOMAINS,
  REALITY_STAGES,
} from '../data/strandsAndRealityData';
import { getTheoristAtlasContext } from './theoristContext';

test('getTheoristAtlasContext computes complete dynamic context for all 71 theorists', () => {
  for (const theorist of THEORISTS) {
    const monograph = MONOGRAPHS[theorist.id];
    assert.ok(monograph, `Missing monograph for ${theorist.id}`);

    const ctx = getTheoristAtlasContext(
      theorist,
      monograph,
      THEORISTS,
      ERAS,
      THREADS,
      NUCLEUS_DOMAINS,
      REALITY_STAGES,
      EMBEDDED_TRADITIONS
    );

    assert.ok(ctx.era, `${theorist.id} should resolve an EraDefinition`);
    assert.equal(ctx.era.id, theorist.eraId);
    assert.ok(
      ctx.eraPeers.every((p) => p.id !== theorist.id && p.eraId === theorist.eraId),
      `${theorist.id} eraPeers should exclude self and share eraId`
    );

    assert.ok(
      ctx.activeStrands.length >= 1,
      `${theorist.id} should connect to at least one strand`
    );
    for (const entry of ctx.activeStrands) {
      assert.ok(theorist.threads.includes(entry.thread.id));
      assert.ok(
        entry.peers.every((p) => p.id !== theorist.id && p.threads.includes(entry.thread.id)),
        `Peers on ${entry.thread.id} for ${theorist.id} should exclude self and share thread`
      );
    }

    assert.ok(ctx.ontologyStance.length > 10, `${theorist.id} missing ontologyStance`);
    assert.ok(ctx.epistemologyStance.length > 10, `${theorist.id} missing epistemologyStance`);
    assert.ok(ctx.readingGuide.length >= 1, `${theorist.id} missing readingGuide`);

    // Direct traditions must come before strand-inferred traditions
    let sawStrandOnly = false;
    for (const match of ctx.matchingTraditions) {
      if (!match.isDirectLink) {
        sawStrandOnly = true;
      } else {
        assert.equal(
          sawStrandOnly,
          false,
          `${theorist.id} should list direct tradition links before strand-inferred matches`
        );
      }
    }
  }
});

test('getTheoristAtlasContext aligns domains, stages, and traditions accurately for spotlight thinkers', () => {
  const platoCtx = getTheoristAtlasContext(
    THEORISTS.find((t) => t.id === 'plato')!,
    MONOGRAPHS.plato,
    THEORISTS,
    ERAS,
    THREADS,
    NUCLEUS_DOMAINS,
    REALITY_STAGES,
    EMBEDDED_TRADITIONS
  );
  assert.ok(platoCtx.matchingDomains.length >= 1, 'Plato should appear in Nucleus domains');
  assert.ok(platoCtx.matchingStages.some((s) => s.step === 1), 'Plato should appear in Stage 1');

  const morrisonCtx = getTheoristAtlasContext(
    THEORISTS.find((t) => t.id === 'morrison')!,
    MONOGRAPHS.morrison,
    THEORISTS,
    ERAS,
    THREADS,
    NUCLEUS_DOMAINS,
    REALITY_STAGES,
    EMBEDDED_TRADITIONS
  );
  assert.ok(
    morrisonCtx.readingGuide.some((w) => w.title.includes('Playing in the Dark')),
    'Morrison readingGuide should include Playing in the Dark'
  );
  assert.ok(
    morrisonCtx.activeStrands.some((s) => s.thread.id === 'race-empire'),
    'Morrison should connect to Race, Empire & Decolonization'
  );
  assert.ok(
    morrisonCtx.matchingTraditions.some((m) => m.isDirectLink && m.tradition.id === 'trauma-memory'),
    'Morrison should have a direct link to Trauma, Archive & Memory Studies'
  );

  const baudrillardCtx = getTheoristAtlasContext(
    THEORISTS.find((t) => t.id === 'baudrillard')!,
    MONOGRAPHS.baudrillard,
    THEORISTS,
    ERAS,
    THREADS,
    NUCLEUS_DOMAINS,
    REALITY_STAGES,
    EMBEDDED_TRADITIONS
  );
  assert.ok(
    baudrillardCtx.matchingStages.some((s) => s.step >= 6),
    'Baudrillard should align with reality as simulated stage'
  );
  assert.ok(
    baudrillardCtx.matchingTraditions.some((m) => m.isDirectLink && m.tradition.id === 'media-ecology'),
    'Baudrillard should have a direct link to Media Ecology'
  );

  const hartmanCtx = getTheoristAtlasContext(
    THEORISTS.find((t) => t.id === 'hartman')!,
    MONOGRAPHS.hartman,
    THEORISTS,
    ERAS,
    THREADS,
    NUCLEUS_DOMAINS,
    REALITY_STAGES,
    EMBEDDED_TRADITIONS
  );
  assert.ok(
    hartmanCtx.readingGuide.some((w) => w.title.includes('Venus in Two Acts')),
    'Hartman readingGuide should include Venus in Two Acts'
  );
  assert.ok(
    hartmanCtx.eraPeers.some((p) => p.id === 'sharpe' || p.id === 'ruha-benjamin'),
    'Hartman should share contemporary era peers'
  );
});
