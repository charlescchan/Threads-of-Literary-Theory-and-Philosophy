import type {
  EmbeddedTradition,
  EraDefinition,
  NucleusDomain,
  RealityStage,
  ScholarlyMonograph,
  Theorist,
  ThreadDefinition,
} from '../types/theory';
import { getTheoristReadingGuide, type TheoristWorkItem } from './theoristWorks';

export interface TheoristStrandContext {
  thread: ThreadDefinition;
  peers: Theorist[];
}

export interface TheoristTraditionMatch {
  tradition: EmbeddedTradition;
  isDirectLink: boolean;
}

export interface TheoristAtlasContext {
  theorist: Theorist;
  era: EraDefinition | undefined;
  eraPeers: Theorist[];
  activeStrands: TheoristStrandContext[];
  matchingDomains: NucleusDomain[];
  matchingStages: RealityStage[];
  matchingTraditions: TheoristTraditionMatch[];
  ontologyStance: string;
  epistemologyStance: string;
  readingGuide: TheoristWorkItem[];
}

/**
 * Computes how a specific selected theorist connects dynamically to the Philosophical Nucleus,
 * Conceptual Strands, Critical Traditions/Epochs, and Essential Writings.
 */
export function getTheoristAtlasContext(
  theorist: Theorist,
  monograph: ScholarlyMonograph,
  allTheorists: Theorist[],
  eras: EraDefinition[],
  threads: ThreadDefinition[],
  domains: NucleusDomain[],
  stages: RealityStage[],
  traditions: EmbeddedTradition[]
): TheoristAtlasContext {
  const era = eras.find((e) => e.id === theorist.eraId);
  const eraPeers = allTheorists.filter(
    (other) => other.id !== theorist.id && other.eraId === theorist.eraId
  );

  const threadById = new Map(threads.map((t) => [t.id, t]));
  const activeStrands: TheoristStrandContext[] = theorist.threads
    .map((tid) => {
      const thread = threadById.get(tid);
      if (!thread) return null;
      const peers = allTheorists.filter(
        (other) => other.id !== theorist.id && other.threads.includes(tid)
      );
      return { thread, peers };
    })
    .filter((entry): entry is TheoristStrandContext => entry !== null);

  const matchingDomains = domains.filter((d) =>
    d.featuredTheoristIds.includes(theorist.id)
  );
  const matchingStages = stages.filter((s) =>
    s.featuredTheoristIds.includes(theorist.id)
  );

  const directTraditions: TheoristTraditionMatch[] = [];
  const strandTraditions: TheoristTraditionMatch[] = [];
  for (const tr of traditions) {
    if (tr.linkedTheoristIds.includes(theorist.id)) {
      directTraditions.push({ tradition: tr, isDirectLink: true });
    } else if (theorist.threads.includes(tr.suggestedStrand)) {
      strandTraditions.push({ tradition: tr, isDirectLink: false });
    }
  }

  return {
    theorist,
    era,
    eraPeers,
    activeStrands,
    matchingDomains,
    matchingStages,
    matchingTraditions: [...directTraditions, ...strandTraditions],
    ontologyStance: monograph.philosophicalPillars.ontologyAndReality,
    epistemologyStance: monograph.philosophicalPillars.epistemologyAndTruth,
    readingGuide: getTheoristReadingGuide(theorist, monograph),
  };
}
