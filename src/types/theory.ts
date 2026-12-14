export type ThreadId =
  | 'mimesis'
  | 'form-sign'
  | 'power-history'
  | 'psyche-subject'
  | 'reader-play'
  | 'body-media'
  | 'gender-identity'
  | 'race-empire'
  | 'nature-ecology'
  | 'ethics-value'
  | 'aesthetics-sublime'
  | 'world-translation'
  | 'reality-hyperreality';

export type EraId =
  | 'antiquity'
  | 'enlightenment'
  | 'modernity'
  | 'formalism'
  | 'critical-theory'
  | 'poststructuralism'
  | 'contemporary';

export type DisplayMode = 'sero' | 'regular' | 'phone';

export type ThemeMode = 'dark' | 'light' | 'colourful';

export type ActiveSection = 'timeline' | 'genealogy' | 'schools' | 'works';

export type LineageRelation = 'extends' | 'ruptures' | 'reframes';

export type ThreadIllumination =
  | { kind: 'ambient' }
  | { kind: 'all' }
  | { kind: 'off' }
  | { kind: 'single'; threadId: ThreadId };

export interface DeepAnalysis {
  historicalStakes: string;
  philosophicalDepth: string;
  literaryMethod: string;
  readingPractice: string[];
  conceptExpansions: Record<string, string>;
}

export interface MonographMilestone {
  year: string;
  event: string;
}

export interface PhilosophicalPillars {
  ontologyAndReality: string;
  epistemologyAndTruth: string;
  languageAndForm: string;
  ethicsAndPolitics: string;
}

export interface WorkedCaseStudy {
  textTitle: string;
  authorAndContext: string;
  thesis: string;
  closeReading: string[];
  takeaway: string;
}

export interface ExtendedConcept {
  term: string;
  origin: string;
  definition: string;
  philosophicalStakes: string;
  textualExample: string;
}

export interface AnnotatedWorkEntry {
  title: string;
  year: string;
  genreAndContext: string;
  centralArgument: string;
  keyChaptersOrMoves: string;
  lastingLegacy: string;
}

export interface ScholarlyCritique {
  tradition: string;
  critics: string;
  argument: string;
}

export interface PrimaryPassage {
  quote: string;
  source: string;
  commentary: string;
}

export interface ScholarlyMonograph {
  biography: string[];
  chronology: MonographMilestone[];
  philosophicalPillars: PhilosophicalPillars;
  extendedLiteraryTheory: string[];
  caseStudy: WorkedCaseStudy;
  extendedConcepts: ExtendedConcept[];
  annotatedWorks: AnnotatedWorkEntry[];
  primaryPassages: PrimaryPassage[];
  critiques: ScholarlyCritique[];
  famousDebates: string;
  contemporaryRelevance: string;
  diagnosticQuestions: string[];
}

export interface TheoreticalAxiom {
  title: string;
  statement: string;
  implication: string;
}

export interface AnalyticalMechanism {
  name: string;
  formula: string;
  textualApplication: string;
  blindSpot: string;
}

export interface TheoreticalPolarity {
  axis: string;
  stance: string;
  contrast: string;
}

export interface TheoreticalSystemBlueprint {
  epistemicPremise: string;
  engineOfAnalysis: string;
  textualOntology: string;
  interpretiveHorizon: string;
}

export interface ConceptualDistinction {
  leftTerm: string;
  rightTerm: string;
  tension: string;
  literaryPayoff: string;
}

export interface GenreApplication {
  genre: string;
  focus: string;
  analysis: string;
  canonicalExample: string;
}

export interface TheoreticalPhase {
  phase: string;
  period: string;
  centralShift: string;
  impactOnCriticism: string;
}

export interface TheoreticalDialogue {
  interlocutorId: string;
  interlocutorName: string;
  pointOfConvergence: string;
  pointOfRupture: string;
  analyticalStakes: string;
}

export interface TextualMarker {
  marker: string;
  whatItSignals: string;
  analyticalMove: string;
}

export interface DeepTheoryExpansion {
  axioms: TheoreticalAxiom[];
  treatiseSections: Array<{
    heading: string;
    body: string;
  }>;
  mechanisms: AnalyticalMechanism[];
  polarities: TheoreticalPolarity[];
  systemBlueprint: TheoreticalSystemBlueprint;
  conceptualDistinctions: ConceptualDistinction[];
  genreApplications: GenreApplication[];
  theoreticalEvolution: TheoreticalPhase[];
  theoreticalDialogues: TheoreticalDialogue[];
  textualMarkers: TextualMarker[];
}

export type CitationFormat = 'apa' | 'mla';

export interface BibliographicSource {
  id: string;
  category: 'primary' | 'secondary' | 'reference';
  authors: string[]; // "Last, First Middle" format for exact APA/MLA inversion
  editorsOrTranslators?: string; // e.g., "G. M. A. Grube, Trans." or "V. B. Leitch, Ed."
  translatorFull?: string; // e.g., "G. M. A. Grube" for MLA "Translated by ..."
  editorFull?: string; // e.g., "Vincent B. Leitch et al." for MLA "Edited by ..."
  title: string;
  containerTitle?: string; // Journal, anthology, or encyclopedia name
  year: string;
  originalYear?: string;
  publisher?: string;
  edition?: string;
  pages?: string;
  url?: string;
  annotation: string;
}

export interface TheoristBibliography {
  primary: BibliographicSource[];
  secondary: BibliographicSource[];
  provenanceNote: string;
}

export interface ThreadDefinition {
  id: ThreadId;
  number: number;
  name: string;
  shortName: string;
  color: string;
  description: string;
  guidingQuestion: string;
  isCentral?: boolean;
  group: 'central' | 'foundational' | 'expanded';
}

export type NucleusDomainId =
  | 'ontology'
  | 'epistemology'
  | 'metaphysics'
  | 'phenomenology'
  | 'axiology'
  | 'hyperreality';

export interface NucleusDomain {
  id: NucleusDomainId;
  name: string;
  realityLens: string;
  coreQuestion: string;
  description: string;
  competingViews: string[];
  featuredTheoristIds: string[];
}

export interface RealityInquiryMode {
  mode: 'Perceived' | 'Understood' | 'Represented' | 'Constructed' | 'Simulated';
  question: string;
}

export interface RealityStage {
  step: number;
  title: string;
  question: string;
  summary: string;
  thinkerNames: string[];
  featuredTheoristIds: string[];
}

export interface MimesisRealityContrast {
  mimesisQuestion: string;
  realityQuestion: string;
}

export interface EmbeddedTradition {
  id: string;
  name: string;
  suggestedStrand: ThreadId;
  majorThinkers: string[];
  linkedTheoristIds: string[];
  focus: string;
}

export interface EraDefinition {
  id: EraId;
  index: string;
  name: string;
  shortName: string;
  span: string;
  centralQuestion: string;
  paradigmShift: string;
  image?: string;
  imageCaption?: string;
}

export interface MajorWork {
  title: string;
  year: string;
  sortYear: number;
  significance: string;
}

export interface ConceptTerm {
  term: string;
  gloss: string;
}

export interface LineageLink {
  fromId: string;
  relation: LineageRelation;
  note: string;
}

export interface Theorist {
  id: string;
  catalogueNo: string;
  name: string;
  lifespan: string;
  sortYear: number;
  origin: string;
  eraId: EraId;
  movement: string;
  threads: ThreadId[];
  coreQuestion: string;
  philosophicalFoundation: string;
  literaryTheory: string;
  pullQuote: {
    text: string;
    source: string;
  };
  concepts: ConceptTerm[];
  majorWorks: MajorWork[];
  influences: LineageLink[];
}

export interface CanonicalWorkEntry {
  workTitle: string;
  year: string;
  sortYear: number;
  significance: string;
  theoristId: string;
  theoristName: string;
  eraId: EraId;
  eraName: string;
  threads: ThreadId[];
  format?: 'Book' | 'Essay / Lecture' | 'Treatise / Dialogue' | 'Collection';
  isStarter?: boolean;
  genreAndContext?: string;
}

export interface ResolvedLineageEdge {
  sourceId: string;
  sourceName: string;
  targetId: string;
  targetName: string;
  relation: LineageRelation;
  note: string;
  sharedThreads: ThreadId[];
}
