import type { EraDefinition, Theorist, ThreadDefinition, ThreadId } from '../types/theory';
import { EXPANDED_THEORISTS } from './expandedTheoristsData';
import { THREADS_CATALOG } from './strandsAndRealityData';

export const EXHIBITION_ASSETS = {
  heroClassical: '/src/assets/images/hero_classical_scroll_1796779149987.jpg',
  modernityArchive: '/src/assets/images/era_modernity_archive_1796779150895.jpg',
  poststructuralPrism: '/src/assets/images/era_poststructural_prism_1796779150304.jpg',
  contemporaryText: '/src/assets/images/era_contemporary_text_1796779152755.jpg',
} as const;

export const THREADS: ThreadDefinition[] = THREADS_CATALOG;

export const ERAS: EraDefinition[] = [
  {
    id: 'antiquity',
    index: '01',
    name: 'Classical Antiquity',
    shortName: 'Antiquity',
    span: 'c. 428 BCE – 100 CE',
    centralQuestion: 'Is poetry a dangerous illusion, a moral education, or a transport of the soul?',
    paradigmShift:
      'Establishes the foundational vocabulary of Western criticism—mimesis, catharsis, plot structure, and the sublime—framing literature in tension with philosophical truth.',
    image: EXHIBITION_ASSETS.heroClassical,
    imageCaption: 'Plate I — Classical plaster bust and bound philosophical codex on travertine.',
  },
  {
    id: 'enlightenment',
    index: '02',
    name: 'Enlightenment & German Idealism',
    shortName: 'Enlightenment',
    span: '1724 – 1831',
    centralQuestion: 'How does aesthetic judgment bridge sensory form, human freedom, and historical spirit?',
    paradigmShift:
      'Emancipates art from mere moral utility by defining aesthetic autonomy while situating literary genres inside the unfolding dialectic of world history.',
  },
  {
    id: 'modernity',
    index: '03',
    name: 'Masters of Suspicion',
    shortName: 'Suspicion',
    span: '1818 – 1939',
    centralQuestion: 'What hidden forces—economic, genealogical, or unconscious—speak through the text?',
    paradigmShift:
      'Shatters surface transparency: Marx, Nietzsche, and Freud teach criticism to read texts symptomatically for ideology, metaphorized power, and repressed desire.',
  },
  {
    id: 'formalism',
    index: '04',
    name: 'The Linguistic Turn & Formalism',
    shortName: 'Formalism',
    span: '1906 – 1975',
    centralQuestion: 'What makes a text specifically literary rather than ordinary speech?',
    paradigmShift:
      'Replaces biographical intention with relational sign systems, poetic defamiliarization, and the competing social voices colliding inside every utterance.',
    image: EXHIBITION_ASSETS.modernityArchive,
    imageCaption: 'Plate II — Early twentieth-century European study desk, monographs, and lecture folios.',
  },
  {
    id: 'critical-theory',
    index: '05',
    name: 'Critical Theory & Existentialism',
    shortName: 'Critical Theory',
    span: '1930 – 1970',
    centralQuestion: 'Can art resist mass commodification, fascism, and historical catastrophe?',
    paradigmShift:
      'Tracks how mechanical reproduction, the culture industry, and political commitment transform aura, difficulty, and the ethical responsibility of the writer.',
  },
  {
    id: 'poststructuralism',
    index: '06',
    name: 'Structuralism to Poststructuralism',
    shortName: 'Poststructuralism',
    span: '1953 – 1984',
    centralQuestion: 'What happens to truth, authorship, and power when every center unravels?',
    paradigmShift:
      'Decenters the sovereign author and fixed signified: Lacan, Barthes, Foucault, and Derrida expose writing as endless deferral, discursive power, and textual play.',
    image: EXHIBITION_ASSETS.poststructuralPrism,
    imageCaption: 'Plate III — Translucent architectural planes casting intersecting gallery shadows.',
  },
  {
    id: 'contemporary',
    index: '07',
    name: 'Postcolonial, Gender, Media & Postcritique',
    shortName: 'Contemporary',
    span: '1978 – Present',
    centralQuestion: 'Who gets to speak, whose bodies matter, and how do we read alongside machines and affect?',
    paradigmShift:
      'Expands theory beyond Eurocentric and purely linguistic enclosures—interrogating empire, performative gender, cybernetic materiality, distant reading, and affective attachment.',
    image: EXHIBITION_ASSETS.contemporaryText,
    imageCaption: 'Plate IV — Indigo and charcoal silk threads woven across blind-embossed archival cotton.',
  },
];

const CORE_THEORISTS: Theorist[] = [
  {
    id: 'plato',
    catalogueNo: '01',
    name: 'Plato',
    lifespan: 'c. 428–348 BCE',
    sortYear: -428,
    origin: 'Athens',
    eraId: 'antiquity',
    movement: 'Classical Idealism',
    threads: ['mimesis', 'power-history'],
    coreQuestion: 'Can poetic imitation lead the citizen toward eternal Truth, or only deeper into shadow?',
    philosophicalFoundation:
      'Plato’s Theory of Forms divides reality into eternal, intelligible archetypes (the Forms) and the mutable sensory world that merely copies them. True knowledge belongs to dialectic and reason, not appearances.',
    literaryTheory:
      'Because poetry imitates sensible objects—which are already copies of Forms—art stands at a "third remove from truth." In Book X of The Republic, Plato famously distrusts mimetic poets for inflaming irrational passions and destabilizing the just city, yet ironically writes philosophy through luminous dramatic dialogues.',
    pullQuote: {
      text: 'There is an ancient quarrel between philosophy and poetry.',
      source: 'The Republic, Book X (c. 375 BCE)',
    },
    concepts: [
      {
        term: 'Mimesis',
        gloss: 'Imitation of appearances; for Plato, a seductive double-copy removed from eternal Forms.',
      },
      {
        term: 'Diegesis',
        gloss: 'Narrative telling in the poet’s own voice, contrasted with impersonated dramatic speech.',
      },
      {
        term: 'Pharmakon',
        gloss: 'Writing described in Phaedrus as simultaneously a remedy for memory and a poison to living thought.',
      },
    ],
    majorWorks: [
      {
        title: 'Ion',
        year: 'c. 390 BCE',
        sortYear: -390,
        significance: 'Interrogates poetic inspiration as divine madness rather than systematic craft or knowledge.',
      },
      {
        title: 'The Republic (Books II, III & X)',
        year: 'c. 375 BCE',
        sortYear: -375,
        significance: 'Stages the foundational indictment of mimetic art and proposes civic censorship of Homer.',
      },
      {
        title: 'Phaedrus',
        year: 'c. 370 BCE',
        sortYear: -370,
        significance: 'Contrasts living speech with orphaned writing, later resurrected by Jacques Derrida.',
      },
    ],
    influences: [],
  },
  {
    id: 'aristotle',
    catalogueNo: '02',
    name: 'Aristotle',
    lifespan: '384–322 BCE',
    sortYear: -384,
    origin: 'Stagira / Athens',
    eraId: 'antiquity',
    movement: 'Peripatetic Poetics',
    threads: ['mimesis', 'form-sign'],
    coreQuestion: 'What internal architecture makes a tragedy coherent, illuminating, and emotionally clarifying?',
    philosophicalFoundation:
      'Rejecting Plato’s transcendent realm of separate Forms, Aristotle grounds reality in hylomorphism—form immanent within matter—and studies nature, ethics, and art empirically by classifying their purposes (telos) and structures.',
    literaryTheory:
      'Aristotle rescues mimesis as a natural human mode of learning. Poetry is "more philosophical than history" because history records what happened, whereas poetry reveals universal patterns of probability and necessity through tightly constructed plot (mythos), reversal, recognition, and emotional catharsis.',
    pullQuote: {
      text: 'Poetry is something more philosophical and more serious than history; poetry tends to express the universal.',
      source: 'Poetics, Chapter 9 (c. 335 BCE)',
    },
    concepts: [
      {
        term: 'Mythos (Plot)',
        gloss: 'The "soul of tragedy"—the causal arrangement of incidents into beginning, middle, and end.',
      },
      {
        term: 'Catharsis',
        gloss: 'The purgation or intellectual clarification of pity and fear achieved through tragic form.',
      },
      {
        term: 'Hamartia & Anagnorisis',
        gloss: 'The protagonist’s fateful error of judgment leading to a sudden shift from ignorance to recognition.',
      },
    ],
    majorWorks: [
      {
        title: 'Poetics',
        year: 'c. 335 BCE',
        sortYear: -335,
        significance: 'The inaugural treatise of formalist literary analysis, anatomizing tragedy and epic structure.',
      },
      {
        title: 'Rhetoric',
        year: 'c. 330 BCE',
        sortYear: -330,
        significance: 'Maps persuasion through ethos, pathos, logos, and figurative language.',
      },
    ],
    influences: [
      {
        fromId: 'plato',
        relation: 'ruptures',
        note: 'Rehabilitates mimesis from Plato’s suspicion, arguing poetic form clarifies universal truth rather than corrupting reason.',
      },
    ],
  },
  {
    id: 'longinus',
    catalogueNo: '03',
    name: 'Longinus',
    lifespan: '1st Century CE',
    sortYear: 50,
    origin: 'Greco-Roman World',
    eraId: 'antiquity',
    movement: 'Rhetorical Aesthetics',
    threads: ['reader-play', 'form-sign'],
    coreQuestion: 'Why does a single sentence strike like lightning and transport the reader beyond persuasion?',
    philosophicalFoundation:
      'Drawing on Stoic and Platonic ideals of spiritual elevation, Longinus treats greatness of expression as the audible echo of a noble, expansive mind confronting the vastness of cosmos and language.',
    literaryTheory:
      'Pivoting criticism away from strict genre rules toward affective intensity, On the Sublime examines how great writing does not merely convince the audience—it shatters composure and produces ekstasis (transport), inaugurating centuries of aesthetic and reader-response inquiry.',
    pullQuote: {
      text: 'Sublimity is the echo of a great soul.',
      source: 'On the Sublime, Section 9 (1st c. CE)',
    },
    concepts: [
      {
        term: 'Hypsos (The Sublime)',
        gloss: 'Elevated linguistic intensity that overwhelms rational calculation with awe and astonishment.',
      },
      {
        term: 'Ekstasis',
        gloss: 'Standing outside oneself; the reader’s sudden transport induced by poetic grandeur.',
      },
      {
        term: 'Creative Emulation',
        gloss: 'Dialogue with past masters as a spark of fresh fire rather than servile copying.',
      },
    ],
    majorWorks: [
      {
        title: 'On the Sublime (Peri Hypsous)',
        year: 'c. 50 CE',
        sortYear: 50,
        significance: 'Shifts literary evaluation from technical correctness to transformative reader experience.',
      },
    ],
    influences: [
      {
        fromId: 'aristotle',
        relation: 'reframes',
        note: 'Moves beyond Aristotle’s taxonomic plot rules toward the visceral, ecstatic flash felt by the listener.',
      },
    ],
  },
  {
    id: 'kant',
    catalogueNo: '04',
    name: 'Immanuel Kant',
    lifespan: '1724–1804',
    sortYear: 1724,
    origin: 'Königsberg',
    eraId: 'enlightenment',
    movement: 'Transcendental Idealism',
    threads: ['mimesis', 'reader-play', 'form-sign'],
    coreQuestion: 'How can a subjective feeling of beauty lay claim to universal validity without fixed rules?',
    philosophicalFoundation:
      'Kant’s Critical Philosophy argues that human cognition actively structures experience through a priori forms of sensibility and understanding; morality rests on autonomous rational law, while aesthetics bridges nature and freedom.',
    literaryTheory:
      'In the Critique of Judgment, Kant defines aesthetic appreciation as "disinterested pleasure" arising from the free play of imagination and understanding. Art exhibits "purposiveness without purpose," establishing modern aesthetic autonomy and laying the blueprint for Romantic genius and formalist criticism.',
    pullQuote: {
      text: 'Beauty is the form of the purposiveness of an object, so far as this is perceived in it without any representation of a purpose.',
      source: 'Critique of Judgment (1790)',
    },
    concepts: [
      {
        term: 'Disinterested Pleasure',
        gloss: 'Contemplation of form freed from appetite, possession, or utilitarian calculation.',
      },
      {
        term: 'Free Play of Faculties',
        gloss: 'Harmonious oscillation between imagination and understanding that resists final conceptual closure.',
      },
      {
        term: 'Mathematical & Dynamic Sublime',
        gloss: 'Awe before overwhelming scale or power that awakens consciousness of rational freedom.',
      },
    ],
    majorWorks: [
      {
        title: 'Critique of Pure Reason',
        year: '1781',
        sortYear: 1781,
        significance: 'Recasts perception as an active human structuring of appearances rather than passive mirroring.',
      },
      {
        title: 'Critique of Judgment',
        year: '1790',
        sortYear: 1790,
        significance: 'Founds modern aesthetic theory, artistic autonomy, and the philosophical sublime.',
      },
    ],
    influences: [
      {
        fromId: 'longinus',
        relation: 'extends',
        note: 'Elevates Longinus’s rhetorical sublime into a philosophical crisis between finite imagination and infinite reason.',
      },
      {
        fromId: 'plato',
        relation: 'reframes',
        note: 'Replaces Plato’s demand for moral utility with the sovereign autonomy of aesthetic judgment.',
      },
    ],
  },
  {
    id: 'hegel',
    catalogueNo: '05',
    name: 'G. W. F. Hegel',
    lifespan: '1770–1831',
    sortYear: 1770,
    origin: 'Stuttgart / Berlin',
    eraId: 'enlightenment',
    movement: 'Absolute Idealism',
    threads: ['power-history', 'mimesis'],
    coreQuestion: 'How does literature embody the historical unfolding of human self-consciousness?',
    philosophicalFoundation:
      'Hegel conceives reality as Geist (Spirit) realizing itself historically through dialectical contradiction—negation and preservation (Aufhebung)—moving across institutions, art, religion, and philosophy.',
    literaryTheory:
      'Art is "the sensuous shining of the Idea." Hegel historicizes literary genres—tracing symbolic, classical, and romantic epochs—and reads tragedy (such as Antigone) not as villainy versus virtue, but as the collision of two legitimate ethical worlds.',
    pullQuote: {
      text: 'Art invites us to intellectual consideration, not for the purpose of creating art again, but for knowing philosophically what art is.',
      source: 'Lectures on Aesthetics (1835)',
    },
    concepts: [
      {
        term: 'Dialectic (Aufhebung)',
        gloss: 'Historical movement in which opposing forces are simultaneously negated, preserved, and lifted higher.',
      },
      {
        term: 'Tragic Collision',
        gloss: 'Conflict between two valid ethical imperatives (e.g., family duty vs. state law) that must tear apart.',
      },
      {
        term: 'Historicized Form',
        gloss: 'Literary genres evolve as concrete expressions of an epoch’s consciousness rather than timeless templates.',
      },
    ],
    majorWorks: [
      {
        title: 'Phenomenology of Spirit',
        year: '1807',
        sortYear: 1807,
        significance: 'Introduces the master-slave dialectic and reads Sophocles’ Antigone as a turning point of ethical history.',
      },
      {
        title: 'Lectures on Aesthetics',
        year: '1835',
        sortYear: 1835,
        significance: 'Historicizes art across civilizations and famously diagnoses modernity’s transition from art to reflective criticism.',
      },
    ],
    influences: [
      {
        fromId: 'kant',
        relation: 'ruptures',
        note: 'Replaces Kant’s timeless individual aesthetic judgment with art rooted in collective historical Spirit.',
      },
      {
        fromId: 'aristotle',
        relation: 'reframes',
        note: 'Recasts tragic conflict from personal error (hamartia) into irreconcilable historical-ethical collision.',
      },
    ],
  },
  {
    id: 'marx',
    catalogueNo: '06',
    name: 'Karl Marx',
    lifespan: '1818–1883',
    sortYear: 1818,
    origin: 'Trier / London',
    eraId: 'modernity',
    movement: 'Historical Materialism',
    threads: ['power-history', 'mimesis'],
    coreQuestion: 'How do material class relations shape what a culture imagines, suppresses, or calls "universal"?',
    philosophicalFoundation:
      'Inverting Hegel’s idealism, Marx’s historical materialism argues that economic modes of production and class struggle form the material base upon which law, religion, philosophy, and culture arise.',
    literaryTheory:
      'Literature is neither timeless inspiration nor passive mirror; it is an ideological battlefield where contradictions of capital, alienation, and commodity fetishism surface. Marxist criticism reads texts for both what they legitimate and the unspoken social fissures they unwittingly betray.',
    pullQuote: {
      text: 'It is not the consciousness of men that determines their existence, but their social existence that determines their consciousness.',
      source: 'A Contribution to the Critique of Political Economy (1859)',
    },
    concepts: [
      {
        term: 'Base & Superstructure',
        gloss: 'The dynamic relation between material economic production and cultural, legal, and literary forms.',
      },
      {
        term: 'Ideology',
        gloss: 'Representational systems that present historically contingent class power as natural and eternal.',
      },
      {
        term: 'Commodity Fetishism',
        gloss: 'The illusion whereby social labor relations appear as magical properties inherent in objects.',
      },
    ],
    majorWorks: [
      {
        title: 'Economic and Philosophic Manuscripts of 1844',
        year: '1844',
        sortYear: 1844,
        significance: 'Articulates estranged labor and the aesthetic impoverishment of the senses under capital.',
      },
      {
        title: 'The German Ideology (with Friedrich Engels)',
        year: '1846',
        sortYear: 1846,
        significance: 'Establishes ideology critique—the ruling ideas of every epoch reflect its dominant material force.',
      },
      {
        title: 'Capital, Volume I',
        year: '1867',
        sortYear: 1867,
        significance: 'Unpacks commodity fetishism and narrative metaphors of spectral value that deeply inform cultural criticism.',
      },
    ],
    influences: [
      {
        fromId: 'hegel',
        relation: 'ruptures',
        note: 'Turns Hegel’s dialectic right-side up—replacing idealist Spirit with material labor and class contradiction.',
      },
    ],
  },
  {
    id: 'nietzsche',
    catalogueNo: '07',
    name: 'Friedrich Nietzsche',
    lifespan: '1844–1900',
    sortYear: 1844,
    origin: 'Röcken / Basel',
    eraId: 'modernity',
    movement: 'Genealogical Perspectivism',
    threads: ['psyche-subject', 'power-history', 'form-sign'],
    coreQuestion: 'What if "truth" itself is merely a forgotten army of literary metaphors hardened by power?',
    philosophicalFoundation:
      'Nietzsche dismantles Platonic metaphysics and Christian morality through genealogy and perspectivism: there are no neutral facts apart from interpretation, and every value system expresses a will to power.',
    literaryTheory:
      'By declaring truth "a mobile army of metaphors, metonyms, and anthropomorphisms," Nietzsche collapses the ancient border between philosophy and rhetoric. His Dionysian/Apollonian tension and genealogical skepticism become the direct fuel for Foucault’s history of discourse and Derrida’s deconstruction.',
    pullQuote: {
      text: 'Truths are illusions which we have forgotten are illusions; metaphors that have become worn out.',
      source: 'On Truth and Lies in a Nonmoral Sense (1873)',
    },
    concepts: [
      {
        term: 'Apollonian & Dionysian',
        gloss: 'The creative tension between measured sculptural form and ecstatic, boundary-dissolving frenzy.',
      },
      {
        term: 'Genealogy',
        gloss: 'Tracing lofty moral or textual ideals back to messy, contingent struggles of domination and accident.',
      },
      {
        term: 'Perspectivism',
        gloss: 'All knowing is situated interpretation; there is no view from nowhere.',
      },
    ],
    majorWorks: [
      {
        title: 'The Birth of Tragedy',
        year: '1872',
        sortYear: 1872,
        significance: 'Reinterprets Greek tragedy as a precarious marriage of Dionysian music and Apollonian dream-form.',
      },
      {
        title: 'On Truth and Lies in a Nonmoral Sense',
        year: '1873',
        sortYear: 1873,
        significance: 'Reveals conceptual truth as rhetorical figuration—a cornerstone of poststructuralist theory.',
      },
      {
        title: 'On the Genealogy of Morality',
        year: '1887',
        sortYear: 1887,
        significance: 'Invents genealogical critique, showing how meanings are endlessly seized and rewritten.',
      },
    ],
    influences: [
      {
        fromId: 'plato',
        relation: 'ruptures',
        note: 'Overturns Platonism by celebrating appearance, metaphor, and artistic illusion over unchanging Forms.',
      },
    ],
  },
  {
    id: 'freud',
    catalogueNo: '08',
    name: 'Sigmund Freud',
    lifespan: '1856–1939',
    sortYear: 1856,
    origin: 'Freiberg / Vienna',
    eraId: 'modernity',
    movement: 'Psychoanalysis',
    threads: ['psyche-subject', 'reader-play'],
    coreQuestion: 'How do repression, dreams, and the uncanny turn literary texts into coded symptom-work?',
    philosophicalFoundation:
      'Freud’s psychoanalysis dethrones the sovereign conscious ego: human subjectivity is fractured by unconscious drives, repression, and developmental conflicts that return sideways through dreams, slips, and symptoms.',
    literaryTheory:
      'Treating dreams as rebus-like texts governed by condensation and displacement, Freud supplies literary criticism with a hermeneutics of the latent: plots, symbols, and Gothic dread ("the uncanny") stage the eerie return of what culture or the self has buried.',
    pullQuote: {
      text: 'The poets and philosophers before me discovered the unconscious; what I discovered was the scientific method by which the unconscious can be studied.',
      source: 'Quoted on his 70th birthday (1926)',
    },
    concepts: [
      {
        term: 'Condensation & Displacement',
        gloss: 'Dream-work mechanisms that compress or shift forbidden meanings—later linked to metaphor and metonymy.',
      },
      {
        term: 'The Uncanny (Das Unheimliche)',
        gloss: 'The unsettling tremor when something intimately familiar resurfaces in estranged, frightening guise.',
      },
      {
        term: 'Latent vs. Manifest Content',
        gloss: 'The split between a text’s surface narrative and the disguised desires animating it beneath.',
      },
    ],
    majorWorks: [
      {
        title: 'The Interpretation of Dreams',
        year: '1899',
        sortYear: 1899,
        significance: 'Establishes symptomatic close reading through Oedipus Rex, Hamlet, and dream-work rhetoric.',
      },
      {
        title: 'Creative Writers and Day-Dreaming',
        year: '1908',
        sortYear: 1908,
        significance: 'Compares fiction to childhood play and fantasy disguised by formal aesthetic pleasure.',
      },
      {
        title: 'The Uncanny',
        year: '1919',
        sortYear: 1919,
        significance: 'Close-reads E. T. A. Hoffmann’s "The Sandman" to theorize literary dread, doubles, and repression.',
      },
    ],
    influences: [
      {
        fromId: 'nietzsche',
        relation: 'extends',
        note: 'Deepens Nietzsche’s suspicion of conscious rationality into a structured map of unconscious drives and slips.',
      },
    ],
  },
  {
    id: 'saussure',
    catalogueNo: '09',
    name: 'Ferdinand de Saussure',
    lifespan: '1857–1913',
    sortYear: 1857,
    origin: 'Geneva',
    eraId: 'formalism',
    movement: 'Structural Linguistics',
    threads: ['form-sign', 'mimesis'],
    coreQuestion: 'If words have no natural bond to things, how does language generate meaning at all?',
    philosophicalFoundation:
      'Saussure revolutionizes the philosophy of language by rejecting nomenclature (words merely labeling pre-existing things). Language is a self-contained relational system (langue) where meaning arises purely from differential contrast.',
    literaryTheory:
      'By splitting the linguistic sign into signifier (sound-image) and signified (concept)—bound arbitrarily by convention—Saussure inaugurates twentieth-century Structuralism, Semiotics, and (through its later destabilization) Poststructuralism.',
    pullQuote: {
      text: 'In language there are only differences, without positive terms.',
      source: 'Course in General Linguistics (1916)',
    },
    concepts: [
      {
        term: 'Signifier / Signified',
        gloss: 'The two inseparable faces of the sign: acoustic/written mark and mental concept, linked arbitrarily.',
      },
      {
        term: 'Langue vs. Parole',
        gloss: 'The underlying collective system of linguistic rules contrasted with individual acts of speech.',
      },
      {
        term: 'Synchronic System',
        gloss: 'Studying a language as a simultaneous web of differences rather than an isolated history of etymologies.',
      },
    ],
    majorWorks: [
      {
        title: 'Course in General Linguistics',
        year: '1916',
        sortYear: 1916,
        significance: 'Posthumous lecture reconstruction that founded modern semiotics and structuralist literary study.',
      },
    ],
    influences: [
      {
        fromId: 'aristotle',
        relation: 'ruptures',
        note: 'Severs classical referentiality: signs mean by differing from other signs, not by imitating external essences.',
      },
    ],
  },
  {
    id: 'shklovsky',
    catalogueNo: '10',
    name: 'Viktor Shklovsky',
    lifespan: '1893–1984',
    sortYear: 1893,
    origin: 'Saint Petersburg',
    eraId: 'formalism',
    movement: 'Russian Formalism',
    threads: ['form-sign', 'reader-play'],
    coreQuestion: 'How does poetic technique break the numbness of habit and make a stone feel stony again?',
    philosophicalFoundation:
      'Rejecting biographical psychology and crude sociological reflection, Russian Formalism treats literature as a craft of specific verbal devices whose laws can be studied autonomously like an engineered machine.',
    literaryTheory:
      'Shklovsky coins ostranenie (defamiliarization): habitual perception erases the world, so art deliberately roughens form and slows reading to restore vivid sensation. He also separates raw chronological events (fabula) from artistic plot arrangement (syuzhet).',
    pullQuote: {
      text: 'Art exists that one may recover the sensation of life; it exists to make one feel things, to make the stone stony.',
      source: 'Art as Device (1917)',
    },
    concepts: [
      {
        term: 'Defamiliarization (Ostranenie)',
        gloss: 'Making the familiar strange through stylistic friction so perception wakes from automatism.',
      },
      {
        term: 'Fabula vs. Syuzhet',
        gloss: 'The raw chronological chain of story events versus the narrative’s artful sequence and framing.',
      },
      {
        term: 'Baring the Device',
        gloss: 'Self-consciously exposing literary conventions (as in Sterne’s Tristram Shandy) rather than hiding them.',
      },
    ],
    majorWorks: [
      {
        title: 'Art as Device',
        year: '1917',
        sortYear: 1917,
        significance: 'Manifesto of Russian Formalism defining literariness through perceptual estrangement.',
      },
      {
        title: 'Theory of Prose',
        year: '1925',
        sortYear: 1925,
        significance: 'Analyzes narrative devices, digression, and plot construction across Cervantes, Tolstoy, and Sterne.',
      },
    ],
    influences: [
      {
        fromId: 'aristotle',
        relation: 'extends',
        note: 'Modernizes Aristotle’s focus on plot construction into the precise narratological split of fabula and syuzhet.',
      },
      {
        fromId: 'saussure',
        relation: 'extends',
        note: 'Applies structural attention to linguistic devices rather than authorial biography or moral paraphrases.',
      },
    ],
  },
  {
    id: 'bakhtin',
    catalogueNo: '11',
    name: 'Mikhail Bakhtin',
    lifespan: '1895–1975',
    sortYear: 1895,
    origin: 'Oryol / Moscow',
    eraId: 'formalism',
    movement: 'Dialogism & Historical Poetics',
    threads: ['form-sign', 'power-history', 'reader-play'],
    coreQuestion: 'Why does the novel resist a single authoritative voice and vibrate with competing social tongues?',
    philosophicalFoundation:
      'Bakhtin develops a philosophy of ethical answerability and unfinalizability: neither consciousness nor language is monologic; every word is already inhabited by other speakers’ accents, memories, and replies.',
    literaryTheory:
      'Bridging formalism and social history, Bakhtin celebrates the novel’s heteroglossia (layered social languages), Dostoevsky’s polyphony (unmerged autonomous consciousnesses), and Rabelais’s carnivalesque inversion of official hierarchy.',
    pullQuote: {
      text: 'The word in language is half someone else’s.',
      source: 'Discourse in the Novel (1934–35)',
    },
    concepts: [
      {
        term: 'Heteroglossia',
        gloss: 'The stratified coexistence of class dialects, jargons, and worldviews colliding inside a single language.',
      },
      {
        term: 'Polyphony & Dialogism',
        gloss: 'Narrative orchestration where characters’ voices confront the author on equal, unfinalized footing.',
      },
      {
        term: 'Carnivalesque & Chronotope',
        gloss: 'Festive laughter that suspends hierarchy; and the distinctive fusion of time and space structuring genres.',
      },
    ],
    majorWorks: [
      {
        title: 'Problems of Dostoevsky’s Poetics',
        year: '1929',
        sortYear: 1929,
        significance: 'Theorizes the polyphonic novel as a radical break from monologic authorial control.',
      },
      {
        title: 'The Dialogic Imagination',
        year: '1975',
        sortYear: 1975,
        significance: 'Collects four landmark 1930s essays on heteroglossia, epic vs. novel, and the chronotope.',
      },
      {
        title: 'Rabelais and His World',
        year: '1965',
        sortYear: 1965,
        significance: 'Links folk carnival, grotesque embodiment, and subversive laughter to literary history.',
      },
    ],
    influences: [
      {
        fromId: 'saussure',
        relation: 'ruptures',
        note: 'Challenges Saussure’s abstract static langue by insisting language lives as contested, concrete social dialogue.',
      },
      {
        fromId: 'shklovsky',
        relation: 'reframes',
        note: 'Grounds formal devices inside historical speech communities rather than isolated perceptual mechanics.',
      },
    ],
  },
  {
    id: 'benjamin',
    catalogueNo: '12',
    name: 'Walter Benjamin',
    lifespan: '1892–1940',
    sortYear: 1892,
    origin: 'Berlin / Paris',
    eraId: 'critical-theory',
    movement: 'Frankfurt School & Media Criticism',
    threads: ['power-history', 'body-media', 'mimesis'],
    coreQuestion: 'What dies—and what democratic possibility awakens—when technology strips art of its singular aura?',
    philosophicalFoundation:
      'Blending historical materialism with Jewish messianic thought, Benjamin rejects triumphalist progress: history is a pile of wreckage that must be "brushed against the grain" through flashing constellations of memory.',
    literaryTheory:
      'Benjamin pioneers modern media theory and urban cultural studies. He traces how photography and cinema shatter traditional ritual "aura," elevates allegory and montage over organic symbol, and transforms translation into an afterlife of languages.',
    pullQuote: {
      text: 'There is no document of civilization which is not at the same time a document of barbarism.',
      source: 'Theses on the Philosophy of History (1940)',
    },
    concepts: [
      {
        term: 'Aura',
        gloss: 'The unique presence and ritual distance of an original artwork, eroded by mechanical reproduction.',
      },
      {
        term: 'Dialectical Image',
        gloss: 'A sudden flash where past and present collide, blasting a moment out of complacent historicism.',
      },
      {
        term: 'Flâneur & Montage',
        gloss: 'The observant stroller reading the modern metropolis as a fragmented, colliding text.',
      },
    ],
    majorWorks: [
      {
        title: 'The Task of the Translator',
        year: '1923',
        sortYear: 1923,
        significance: 'Reframes translation not as faithful copying, but as an echoing kinship releasing a text’s afterlife.',
      },
      {
        title: 'The Work of Art in the Age of Mechanical Reproduction',
        year: '1935',
        sortYear: 1935,
        significance: 'Charts how film and print dissolve aesthetic aura and politicize mass perception.',
      },
      {
        title: 'The Arcades Project',
        year: '1982',
        sortYear: 1982,
        significance: 'Monumental unfinished montage of 19th-century Paris, Baudelaire, fashion, and commodity dreamworlds.',
      },
    ],
    influences: [
      {
        fromId: 'marx',
        relation: 'extends',
        note: 'Applies commodity critique to urban architecture, print, photography, and the fragments of everyday culture.',
      },
    ],
  },
  {
    id: 'adorno',
    catalogueNo: '13',
    name: 'Theodor W. Adorno',
    lifespan: '1903–1969',
    sortYear: 1903,
    origin: 'Frankfurt',
    eraId: 'critical-theory',
    movement: 'Frankfurt School Critical Theory',
    threads: ['power-history', 'form-sign'],
    coreQuestion: 'When the Culture Industry manufactures effortless pleasure, can difficult modernist form remain a refuge of truth?',
    philosophicalFoundation:
      'Through Negative Dialectics, Adorno warns against "identity thinking"—conceptual systems that violently force every singular thing into tidy equivalence, culminating in administrative domination and catastrophe.',
    literaryTheory:
      'Against both propagandistic realism and mass-market entertainment, Adorno champions modernist difficulty (Beckett, Kafka, Celan). Precisely because autonomous form refuses easy consumption, its dissonance silently indicts a damaged world.',
    pullQuote: {
      text: 'The splinter in your eye is the best magnifying-glass.',
      source: 'Minima Moralia (1951)',
    },
    concepts: [
      {
        term: 'The Culture Industry',
        gloss: 'Standardized mass entertainment engineered to manufacture passive compliance rather than emancipatory art.',
      },
      {
        term: 'Negative Dialectics',
        gloss: 'Critical thought committed to honoring the non-identical remainder that resists totalizing systems.',
      },
      {
        term: 'Autonomous Dissonance',
        gloss: 'Formal fracture in modernist writing that preserves critical truth by refusing soothing reconciliation.',
      },
    ],
    majorWorks: [
      {
        title: 'Dialectic of Enlightenment (with Max Horkheimer)',
        year: '1944',
        sortYear: 1944,
        significance: 'Coined "the culture industry" and traced how instrumental reason reverts into myth and domination.',
      },
      {
        title: 'Minima Moralia',
        year: '1951',
        sortYear: 1951,
        significance: 'Aphoristic reflections on damaged life, exile, language, and bourgeois interiority.',
      },
      {
        title: 'Aesthetic Theory',
        year: '1970',
        sortYear: 1970,
        significance: 'Masterwork arguing that art’s social critique lives inside its formal autonomy and refusal of cliché.',
      },
    ],
    influences: [
      {
        fromId: 'hegel',
        relation: 'reframes',
        note: 'Strips Hegel’s dialectic of triumphant synthesis, insisting on permanent unresolved tension.',
      },
      {
        fromId: 'marx',
        relation: 'extends',
        note: 'Extends commodity fetishism into cinema, radio, and publishing as an industrial apparatus of conformity.',
      },
      {
        fromId: 'benjamin',
        relation: 'ruptures',
        note: 'Skeptical of Benjamin’s optimism about mass cinema, defending austere modernist difficulty against commodification.',
      },
    ],
  },
  {
    id: 'sartre',
    catalogueNo: '14',
    name: 'Jean-Paul Sartre',
    lifespan: '1905–1980',
    sortYear: 1905,
    origin: 'Paris',
    eraId: 'critical-theory',
    movement: 'Existentialist Phenomenology',
    threads: ['reader-play', 'power-history'],
    coreQuestion: 'If "existence precedes essence," what freedom and responsibility bind the writer to the reader?',
    philosophicalFoundation:
      'Sartre’s existentialism holds that human consciousness has no pre-given nature: we are "condemned to be free," defining ourselves only through situated choices and responsible action in the world.',
    literaryTheory:
      'In What Is Literature?, Sartre separates poetry (words treated as opaque objects) from prose (words as transparent acts). A book is a "pact of generosity" between two freedoms—unfinished until the reader’s active consciousness brings it into being.',
    pullQuote: {
      text: 'Reading is directed creation: the literary object has no other substance than the reader’s subjectivity.',
      source: 'What Is Literature? (1947)',
    },
    concepts: [
      {
        term: 'Committed Literature (Littérature Engagée)',
        gloss: 'Prose writing as an ethical intervention that discloses the world in order to change it.',
      },
      {
        term: 'Pact of Generosity',
        gloss: 'The reciprocal appeal in which the writer trusts the reader’s freedom to complete the text.',
      },
      {
        term: 'Bad Faith',
        gloss: 'Self-deception by which individuals pretend social roles or determinism erase their capacity to choose.',
      },
    ],
    majorWorks: [
      {
        title: 'Being and Nothingness',
        year: '1943',
        sortYear: 1943,
        significance: 'Establishes phenomenological freedom, the gaze of the Other, and situated human agency.',
      },
      {
        title: 'What Is Literature?',
        year: '1947',
        sortYear: 1947,
        significance: 'Asks "What is writing?", "Why write?", and "For whom does one write?"—pioneering reader-response ethics.',
      },
    ],
    influences: [
      {
        fromId: 'hegel',
        relation: 'extends',
        note: 'Recasts Hegelian recognition into the existential encounter of competing freedoms and the gaze.',
      },
      {
        fromId: 'marx',
        relation: 'reframes',
        note: 'Seeks to reconcile historical materialism with concrete individual responsibility and literary commitment.',
      },
    ],
  },
  {
    id: 'lacan',
    catalogueNo: '15',
    name: 'Jacques Lacan',
    lifespan: '1901–1981',
    sortYear: 1901,
    origin: 'Paris',
    eraId: 'poststructuralism',
    movement: 'Structural Psychoanalysis',
    threads: ['psyche-subject', 'form-sign'],
    coreQuestion: 'What happens to identity when the unconscious itself operates like a sliding chain of signifiers?',
    philosophicalFoundation:
      'Staging a radical "return to Freud" through Saussurean linguistics, Lacan proposes that human subjectivity is structured across three knotted registers—the Imaginary, the Symbolic, and the Real—and founded upon an unfillable lack.',
    literaryTheory:
      'Declaring "the unconscious is structured like a language," Lacan maps Freud’s condensation and displacement onto metaphor and metonymy. His celebrated seminar on Poe’s "The Purloined Letter" demonstrates how a circulating signifier determines the subjects who think they possess it.',
    pullQuote: {
      text: 'The unconscious is structured like a language.',
      source: 'Seminar XI / Écrits (1966)',
    },
    concepts: [
      {
        term: 'The Mirror Stage',
        gloss: 'The infant’s jubilant misrecognition of an ideal unified image—founding the ego as an illusion.',
      },
      {
        term: 'Imaginary, Symbolic & Real',
        gloss: 'The triadic order of mirror images, linguistic/cultural law, and the unrepresentable trauma resisting words.',
      },
      {
        term: 'Sliding Signifier',
        gloss: 'Meaning never locks permanently to a signified; desire moves endlessly from signifier to signifier.',
      },
    ],
    majorWorks: [
      {
        title: 'Seminar on "The Purloined Letter"',
        year: '1956',
        sortYear: 1956,
        significance: 'Reads Poe’s detective tale as an allegory of the signifier’s power over human subjects.',
      },
      {
        title: 'Écrits',
        year: '1966',
        sortYear: 1966,
        significance: 'Landmark collection fusing psychoanalysis, structural linguistics, and literature.',
      },
    ],
    influences: [
      {
        fromId: 'freud',
        relation: 'reframes',
        note: 'Translates Freud’s biological drives and dream-work into linguistic signifiers, metaphor, and metonymy.',
      },
      {
        fromId: 'saussure',
        relation: 'ruptures',
        note: 'Inverts Saussure’s balanced sign, elevating the restless signifier over an ever-elusive signified.',
      },
    ],
  },
  {
    id: 'barthes',
    catalogueNo: '16',
    name: 'Roland Barthes',
    lifespan: '1915–1980',
    sortYear: 1915,
    origin: 'Cherbourg / Paris',
    eraId: 'poststructuralism',
    movement: 'Semiotics & Poststructuralism',
    threads: ['form-sign', 'reader-play', 'power-history'],
    coreQuestion: 'If a text is a woven tissue of cultural quotations, what dies so that the reader may be born?',
    philosophicalFoundation:
      'Barthes begins by exposing how bourgeois culture disguises historical ideology as "natural" myth via semiology, then pivots from scientific structuralism toward sensual, plural, poststructuralist textuality.',
    literaryTheory:
      'In "The Death of the Author," Barthes dismantles the author-god as the final guarantor of textual meaning. Shifting from closed "Work" to open "Text"—and distinguishing passive "readerly" books from participatory "writerly" ones—he turns reading into playful, erotic co-creation.',
    pullQuote: {
      text: 'The birth of the reader must be at the cost of the death of the Author.',
      source: 'The Death of the Author (1967)',
    },
    concepts: [
      {
        term: 'Death of the Author',
        gloss: 'Liberating the text from biographical authority so its plural cultural codes remain open to the reader.',
      },
      {
        term: 'Readerly vs. Writerly Text',
        gloss: 'Conventional texts consumed passively versus open texts that invite the reader to co-produce meaning.',
      },
      {
        term: 'Mythologies',
        gloss: 'Second-order semiotic codes that turn everyday objects—wrestling, steak, film faces—into naturalised ideology.',
      },
    ],
    majorWorks: [
      {
        title: 'Mythologies',
        year: '1957',
        sortYear: 1957,
        significance: 'Applies semiotic close reading to everyday French pop culture, advertising, and civic myths.',
      },
      {
        title: 'The Death of the Author',
        year: '1967',
        sortYear: 1967,
        significance: 'Iconic essay shifting literary authority decisively from creator to intertextual reading.',
      },
      {
        title: 'S/Z',
        year: '1970',
        sortYear: 1970,
        significance: 'Dissects Balzac’s novella Sarrasine into 561 lexias across five braided narrative codes.',
      },
      {
        title: 'The Pleasure of the Text',
        year: '1973',
        sortYear: 1973,
        significance: 'Celebrates textual bliss (jouissance) and the bodily rapture of reading beyond rigid method.',
      },
    ],
    influences: [
      {
        fromId: 'saussure',
        relation: 'extends',
        note: 'Expands Saussurean linguistics into a panoramic semiology of fashion, photography, myth, and narrative.',
      },
      {
        fromId: 'sartre',
        relation: 'ruptures',
        note: 'Challenges Sartre’s transparent committed prose, arguing literary style itself is a historical, opaque form.',
      },
    ],
  },
  {
    id: 'foucault',
    catalogueNo: '17',
    name: 'Michel Foucault',
    lifespan: '1926–1984',
    sortYear: 1926,
    origin: 'Poitiers / Paris',
    eraId: 'poststructuralism',
    movement: 'Archaeology & Genealogy of Discourse',
    threads: ['power-history', 'body-media', 'psyche-subject'],
    coreQuestion: 'How do historical rules of discourse decide who may speak as an "author," what counts as truth, and how bodies are disciplined?',
    philosophicalFoundation:
      'Foucault investigates the historical conditions of possibility (epistemes) governing knowledge. Power is not merely a monarch’s sword saying "no"—it is a capillary, productive network (power/knowledge) that creates disciplines, institutions, and subjects.',
    literaryTheory:
      'In "What Is an Author?", Foucault historicizes authorship not as a romantic soul but as an "author-function" regulating legal ownership, classification, and acceptable meaning. His histories of madness, prisons, and sexuality reshape criticism into New Historicism and cultural discourse analysis.',
    pullQuote: {
      text: 'Power is everywhere; not because it embraces everything, but because it comes from everywhere.',
      source: 'The History of Sexuality, Vol. 1 (1976)',
    },
    concepts: [
      {
        term: 'Discourse & Episteme',
        gloss: 'The historically bounded archive of rules determining what can be thought, spoken, and verified in an era.',
      },
      {
        term: 'Power / Knowledge',
        gloss: 'The indivisible loop in which institutional power produces fields of knowledge—and knowledge extends power.',
      },
      {
        term: 'The Author-Function',
        gloss: 'A legal and classificatory mechanism used by culture to police textual proliferation and ownership.',
      },
    ],
    majorWorks: [
      {
        title: 'The Order of Things',
        year: '1966',
        sortYear: 1966,
        significance: 'Maps sudden historical ruptures in how Western epistemes link words, classification, and "Man."',
      },
      {
        title: 'The Archaeology of Knowledge & What Is an Author?',
        year: '1969',
        sortYear: 1969,
        significance: 'Defines discourse analysis and reframes authorship as a socio-historical regulatory function.',
      },
      {
        title: 'Discipline and Punish',
        year: '1975',
        sortYear: 1975,
        significance: 'Introduces Panopticism and disciplinary surveillance—transforming how novels and institutions are read.',
      },
      {
        title: 'The History of Sexuality, Vol. 1',
        year: '1976',
        sortYear: 1976,
        significance: 'Refutes the "repressive hypothesis," showing how confession and discourse actively produce sexual identities.',
      },
    ],
    influences: [
      {
        fromId: 'nietzsche',
        relation: 'extends',
        note: 'Adapts Nietzschean genealogy to excavate the institutional histories of madness, clinics, prisons, and truth.',
      },
      {
        fromId: 'barthes',
        relation: 'reframes',
        note: 'Replies to "The Death of the Author" by asking what institutional power still circulates in the author’s empty place.',
      },
    ],
  },
  {
    id: 'derrida',
    catalogueNo: '18',
    name: 'Jacques Derrida',
    lifespan: '1930–2004',
    sortYear: 1930,
    origin: 'El Biar, Algeria / Paris',
    eraId: 'poststructuralism',
    movement: 'Deconstruction',
    threads: ['form-sign', 'reader-play', 'mimesis'],
    coreQuestion: 'Why does Western philosophy privilege living speech over writing—and how do texts quietly undo their own hierarchies?',
    philosophicalFoundation:
      'Derrida diagnoses Western metaphysics as logocentrism: a longing for a stable, self-present center (God, Reason, Speech, Origin). Through deconstruction, he shows how every binary opposition secretly depends on the marginalized term it tries to exclude.',
    literaryTheory:
      'By coining différance (simultaneously differing and deferring), Derrida shows that meaning is never fully present—it leaves only traces across chains of signifiers. Reading closely for aporias, margins, and supplements (such as Plato’s pharmakon), deconstruction reveals texts as radically open and self-exceeding.',
    pullQuote: {
      text: 'There is no outside-text (Il n’y a pas de hors-texte).',
      source: 'Of Grammatology (1967)',
    },
    concepts: [
      {
        term: 'Différance',
        gloss: 'The double movement of spatial difference and temporal deferral that makes meaning possible yet never final.',
      },
      {
        term: 'Logocentrism & Supplement',
        gloss: 'The bias privileging presence/speech over writing, undone by the "supplement" that reveals an original lack.',
      },
      {
        term: 'Aporia & Trace',
        gloss: 'The moment of logical impasse inside a text where its guiding assumptions contradict themselves.',
      },
    ],
    majorWorks: [
      {
        title: 'Of Grammatology',
        year: '1967',
        sortYear: 1967,
        significance: 'Deconstructs Rousseau, Saussure, and Lévi-Strauss to expose the metaphysics of presence and speech.',
      },
      {
        title: 'Writing and Difference',
        year: '1967',
        sortYear: 1967,
        significance: 'Includes "Structure, Sign, and Play," dismantling the stable center of structuralist systems.',
      },
      {
        title: 'Dissemination',
        year: '1972',
        sortYear: 1972,
        significance: 'Contains "Plato’s Pharmacy," demonstrating how Plato’s own metaphor of writing undoes his argument.',
      },
      {
        title: 'Specters of Marx',
        year: '1993',
        sortYear: 1993,
        significance: 'Coins "hauntology" through Hamlet and Marx to think justice, inheritance, and ghosts of history.',
      },
    ],
    influences: [
      {
        fromId: 'plato',
        relation: 'ruptures',
        note: 'Deconstructs Plato’s condemnation of writing in Phaedrus, showing speech itself already behaves like writing.',
      },
      {
        fromId: 'saussure',
        relation: 'reframes',
        note: 'Pushes Saussure’s differential sign to its logical limit, dissolving the illusion of a stable, anchored signified.',
      },
      {
        fromId: 'nietzsche',
        relation: 'extends',
        note: 'Inherits Nietzsche’s joyful affirmation of play and suspicion of fixed metaphysical origins.',
      },
      {
        fromId: 'freud',
        relation: 'reframes',
        note: 'Reads Freud’s "Mystic Writing Pad" as an early model of psychic inscription, deferral, and trace.',
      },
    ],
  },
  {
    id: 'said',
    catalogueNo: '19',
    name: 'Edward Said',
    lifespan: '1935–2003',
    sortYear: 1935,
    origin: 'Jerusalem / New York',
    eraId: 'contemporary',
    movement: 'Postcolonial Theory',
    threads: ['power-history', 'mimesis'],
    coreQuestion: 'How did European novels, travelogues, and scholarship invent "the Orient" to administer empire?',
    philosophicalFoundation:
      'Synthesizing Foucault’s discourse theory with Antonio Gramsci’s cultural hegemony and secular humanism, Said insists that texts are worldly—inseparable from geography, imperial power, and material history.',
    literaryTheory:
      'Orientalism establishes Postcolonial Studies by demonstrating that Western representations of the East were not innocent art, but a corporate archive authorizing colonial rule. Through "contrapuntal reading," Said reveals the colonial plantations silently sustaining canonical novels like Jane Austen’s Mansfield Park.',
    pullQuote: {
      text: 'The power to narrate, or to block other narratives from forming and emerging, is very important to culture and imperialism.',
      source: 'Culture and Imperialism (1993)',
    },
    concepts: [
      {
        term: 'Orientalism',
        gloss: 'The Western discursive style of dominating, restructuring, and holding authority over a constructed "East."',
      },
      {
        term: 'Contrapuntal Reading',
        gloss: 'Reading canonical imperial texts alongside the colonized histories and resistances muted within them.',
      },
      {
        term: 'Worldliness of the Text',
        gloss: 'Criticism’s duty to locate every book in its real geographical, political, and historical circumstances.',
      },
    ],
    majorWorks: [
      {
        title: 'Orientalism',
        year: '1978',
        sortYear: 1978,
        significance: 'Foundational text of postcolonial theory exposing the alliance between representation and empire.',
      },
      {
        title: 'The World, the Text, and the Critic',
        year: '1983',
        sortYear: 1983,
        significance: 'Defends secular, politically engaged criticism against purely hermetic textualism.',
      },
      {
        title: 'Culture and Imperialism',
        year: '1993',
        sortYear: 1993,
        significance: 'Introduces contrapuntal reading across Austen, Conrad, Camus, and anti-colonial counter-narratives.',
      },
    ],
    influences: [
      {
        fromId: 'foucault',
        relation: 'extends',
        note: 'Applies Foucault’s discourse and power/knowledge directly to the global archive of European imperialism.',
      },
      {
        fromId: 'adorno',
        relation: 'extends',
        note: 'Adopts Adorno’s exilic intellectual independence and contrapuntal musical sensibility.',
      },
    ],
  },
  {
    id: 'spivak',
    catalogueNo: '20',
    name: 'Gayatri Chakravorty Spivak',
    lifespan: 'b. 1942',
    sortYear: 1942,
    origin: 'Calcutta / New York',
    eraId: 'contemporary',
    movement: 'Postcolonial Deconstruction',
    threads: ['power-history', 'form-sign', 'reader-play'],
    coreQuestion: 'When global archives and even radical intellectuals speak for the marginalized, can the subaltern actually be heard?',
    philosophicalFoundation:
      'Braiding Marxism, feminism, and Derridean deconstruction (she translated Of Grammatology into English), Spivak interrogates epistemic violence—the erasure of colonized subjects’ ways of knowing by imperial and patriarchal frameworks.',
    literaryTheory:
      'In "Can the Subaltern Speak?", Spivak warns that well-meaning theory can silence subaltern women by assuming transparent representation. She advocates close planetary reading across languages and "strategic essentialism" without losing deconstructive vigilance.',
    pullQuote: {
      text: 'The subaltern as female is even more deeply in shadow.',
      source: 'Can the Subaltern Speak? (1988)',
    },
    concepts: [
      {
        term: 'The Subaltern',
        gloss: 'Populations socially and discursively excluded from lines of institutional representation and audibility.',
      },
      {
        term: 'Epistemic Violence',
        gloss: 'The systematic dismantling of marginalized groups’ knowledge systems to establish colonial authority.',
      },
      {
        term: 'Planetarity',
        gloss: 'An ethical reimagining of comparative literature beyond homogenizing globalization.',
      },
    ],
    majorWorks: [
      {
        title: 'Translator’s Preface to Of Grammatology',
        year: '1976',
        sortYear: 1976,
        significance: 'Introduced Derridean deconstruction to the Anglophone humanities with rigorous philosophical clarity.',
      },
      {
        title: 'Can the Subaltern Speak?',
        year: '1988',
        sortYear: 1988,
        significance: 'Critiques Western theory’s blind spots toward gender, colonial archives, and representational silence.',
      },
      {
        title: 'A Critique of Postcolonial Reason',
        year: '1999',
        sortYear: 1999,
        significance: 'Tracks the figure of the "native informant" haunting Kant, Hegel, Marx, and canonical fiction.',
      },
    ],
    influences: [
      {
        fromId: 'derrida',
        relation: 'extends',
        note: 'Turns deconstructive close reading into a political instrument against colonial and patriarchal erasure.',
      },
      {
        fromId: 'marx',
        relation: 'extends',
        note: 'Keeps global division of labor and subaltern women’s work central to postcolonial literary analysis.',
      },
      {
        fromId: 'said',
        relation: 'reframes',
        note: 'Complicates Orientalism by emphasizing gender, class stratification, and the limits of recovering lost voices.',
      },
    ],
  },
  {
    id: 'hooks',
    catalogueNo: '23',
    name: 'bell hooks',
    lifespan: '1952–2021',
    sortYear: 1952,
    origin: 'Hopkinsville, Kentucky / New York',
    eraId: 'contemporary',
    movement: 'Black Feminist Cultural Criticism & Critical Pedagogy',
    threads: ['power-history', 'body-media', 'reader-play'],
    coreQuestion:
      'How can looking back with an "oppositional gaze" and speaking from the margins dismantle interlocking systems of race, gender, and class domination—and turn theory into a practice of freedom?',
    philosophicalFoundation:
      'Born Gloria Jean Watkins and writing under her great-grandmother’s name in lowercase to shift focus from ego to ideas, bell hooks built an ethics and epistemology centered on what she named "imperialist white-supremacist capitalist patriarchy." Rather than treating race, gender, class, and empire as separate silos, she insisted they operate as one interlocking matrix of domination—and drew on Paulo Freire’s critical pedagogy and Buddhist-inflected ethics to argue that love, self-recovery, and community dialogue are radical political forces, not private sentiments.',
    literaryTheory:
      'hooks transformed literary, film, and cultural criticism by refusing the split between high theory and lived struggle. Through "the oppositional gaze," she demonstrated that Black spectators and readers are never merely passive victims of stereotypical imagery—they actively interrogate, resist, and rewrite texts from the margins. In Talking Back and Teaching to Transgress, she argued that the margin is not solely a site of deprivation but a "space of radical openness," insisting that literary criticism must demystify power in plain, passionate prose that liberates rather than excludes.',
    pullQuote: {
      text: 'I came to theory because I was hurting—the pain within me was so intense that I could not go on living. I came to theory desperate, wanting to comprehend—to grasp what was happening around and within me.',
      source: 'Theory as Liberatory Practice, Teaching to Transgress (1994)',
    },
    concepts: [
      {
        term: 'The Oppositional Gaze',
        gloss:
          'A defiant, critical way of looking back at film, literature, and visual media—refusing passive identification with white patriarchal framing to claim agency and pleasure.',
      },
      {
        term: 'Imperialist White-Supremacist Capitalist Patriarchy',
        gloss:
          'hooks’s signature structural formula naming how empire, racism, economic exploitation, and sexism reinforce one another simultaneously inside culture and everyday life.',
      },
      {
        term: 'Margin as Space of Radical Openness',
        gloss:
          'Reclaiming marginality not simply as exclusion imposed from above, but as a chosen vantage point of clarity, counter-memory, and creative resistance.',
      },
      {
        term: 'Theory as Liberatory Practice',
        gloss:
          'The demand that philosophical and literary theory heal, clarify lived experience, and remain accessible beyond elite academic jargon.',
      },
    ],
    majorWorks: [
      {
        title: 'Ain’t I a Woman? Black Women and Feminism',
        year: '1981',
        sortYear: 1981,
        significance:
          'Landmark foundational study showing how mainstream feminism centered white women while civil rights discourse centered Black men, erasing Black women’s historical voice.',
      },
      {
        title: 'Talking Back: Thinking Feminist, Thinking Black',
        year: '1989',
        sortYear: 1989,
        significance:
          'Reclaims the Southern childhood taboo of "talking back" as a courageous literary and political act of moving from silence into speech.',
      },
      {
        title: 'Yearning: Race, Gender, and Cultural Politics',
        year: '1990',
        sortYear: 1990,
        significance:
          'Introduces "Choosing the Margin as a Space of Radical Openness" and reads postmodernism, cinema, and literature through Black cultural longing.',
      },
      {
        title: 'Black Looks: Race and Representation',
        year: '1992',
        sortYear: 1992,
        significance:
          'Formulates "The Oppositional Gaze" and "Eating the Other," revolutionizing film criticism and cultural studies of race and desire.',
      },
      {
        title: 'Teaching to Transgress: Education as the Practice of Freedom',
        year: '1994',
        sortYear: 1994,
        significance:
          'Unites Paulo Freire, feminist pedagogy, and literary theory to argue that classrooms and theory itself must be living, engaged practices of liberation.',
      },
      {
        title: 'All About Love: New Visions',
        year: '2000',
        sortYear: 2000,
        significance:
          'Defines love as an active, ethical practice of care, justice, and truth—countering cultural cynicism and domination.',
      },
    ],
    influences: [
      {
        fromId: 'marx',
        relation: 'reframes',
        note: 'Retains sharp materialist critique of class and capitalism while insisting class analysis fails unless braided inseparably with race and patriarchy.',
      },
      {
        fromId: 'foucault',
        relation: 'reframes',
        note: 'Engages Foucault’s analysis of power and the gaze, grounding it in lived Black female spectatorship and active resistance rather than abstract discourse alone.',
      },
      {
        fromId: 'said',
        relation: 'extends',
        note: 'Expands postcolonial critique of imperial representation into everyday American cinema, advertising, literature, and the commodification of "the Other."',
      },
      {
        fromId: 'spivak',
        relation: 'extends',
        note: 'Shares urgent commitment to colonized and marginalized women’s voices while pushing theory toward accessible, communal prose that speaks directly to everyday readers.',
      },
    ],
  },
  {
    id: 'butler',
    catalogueNo: '24',
    name: 'Judith Butler',
    lifespan: 'b. 1956',
    sortYear: 1956,
    origin: 'Cleveland / Berkeley',
    eraId: 'contemporary',
    movement: 'Gender & Queer Theory',
    threads: ['body-media', 'psyche-subject', 'power-history'],
    coreQuestion: 'What if gender is not an inner essence expressed by the body, but a stylized script repeated until it looks natural?',
    philosophicalFoundation:
      'Weaving Foucault’s power, Derrida’s iterability, Hegel’s recognition, and speech-act theory, Butler argues that social norms produce the very "natural" identities they claim merely to describe—yet repetition always carries the chance of subversion.',
    literaryTheory:
      'Gender Trouble revolutionizes literary, performance, and queer theory by framing identity as performative citation. Reading tragedy (Antigone), novels, and cultural scripts, Butler examines which lives and bodies are rendered culturally intelligible and grievable.',
    pullQuote: {
      text: 'Gender is the repeated stylization of the body, a set of repeated acts within a highly rigid regulatory frame.',
      source: 'Gender Trouble (1990)',
    },
    concepts: [
      {
        term: 'Performativity',
        gloss: 'Identity produced through repeated, ritualized cultural acts and citations rather than an innate core.',
      },
      {
        term: 'Subversive Repetition',
        gloss: 'Because norms must be endlessly re-cited, parody and drag expose their fragility and open space for change.',
      },
      {
        term: 'Grievability & Precarity',
        gloss: 'How discursive frames determine whose vulnerability and loss are recognized as fully human.',
      },
    ],
    majorWorks: [
      {
        title: 'Gender Trouble',
        year: '1990',
        sortYear: 1990,
        significance: 'Foundational text of queer theory introducing gender performativity and destabilizing binary categories.',
      },
      {
        title: 'Bodies That Matter',
        year: '1993',
        sortYear: 1993,
        significance: 'Clarifies how linguistic citation materializes bodily norms over time.',
      },
      {
        title: 'Antigone’s Claim',
        year: '2000',
        sortYear: 2000,
        significance: 'Re-reads Sophocles against Hegel and Lacan to rethink kinship, sovereignty, and defiance.',
      },
    ],
    influences: [
      {
        fromId: 'foucault',
        relation: 'extends',
        note: 'Develops Foucault’s productive power to show how regulatory discourse fashions sexed and gendered subjects.',
      },
      {
        fromId: 'derrida',
        relation: 'extends',
        note: 'Borrows Derridean citationality/iterability to explain why performative norms can misfire and transform.',
      },
      {
        fromId: 'lacan',
        relation: 'ruptures',
        note: 'Contests the immutability of Lacan’s Symbolic Law, insisting kinship and gender structures remain historically contestable.',
      },
    ],
  },
  {
    id: 'hayles',
    catalogueNo: '21',
    name: 'N. Katherine Hayles',
    lifespan: 'b. 1943',
    sortYear: 1943,
    origin: 'St. Louis / Los Angeles',
    eraId: 'contemporary',
    movement: 'Posthumanism & Media Theory',
    threads: ['body-media', 'form-sign'],
    coreQuestion: 'How do silicon hardware, hypertext, and machine cognition transform embodiment and the materiality of writing?',
    philosophicalFoundation:
      'Trained in both chemistry and literary criticism, Hayles critiques the cybernetic fantasy that information can be severed from flesh. Cognition is always embodied, distributed across humans, technical artifacts, and media substrates.',
    literaryTheory:
      'Pioneering electronic literature and media-specific analysis, Hayles shows that a text’s physical medium—codex, screen, code, or neural architecture—shapes meaning just as profoundly as its words, expanding reading into human-machine "cognitive assemblages."',
    pullQuote: {
      text: 'Information, like humanity, cannot exist apart from the embodiment that brings it into being as a material entity in the world.',
      source: 'How We Became Posthuman (1999)',
    },
    concepts: [
      {
        term: 'Embodied Posthumanism',
        gloss: 'A vision of human-machine entanglement that rejects disembodied mind-uploading fantasies.',
      },
      {
        term: 'Media-Specific Analysis',
        gloss: 'Attending to how print pages, screens, interfaces, and executable code physically shape literary meaning.',
      },
      {
        term: 'Technotext',
        gloss: 'Literary works that reflexively interrogate the material inscriptions and technologies producing them.',
      },
    ],
    majorWorks: [
      {
        title: 'How We Became Posthuman',
        year: '1999',
        sortYear: 1999,
        significance: 'Traces cybernetics and science fiction to insist that information never loses its material body.',
      },
      {
        title: 'Writing Machines',
        year: '2002',
        sortYear: 2002,
        significance: 'Formulates media-specific analysis across print artists’ books and digital hypertext.',
      },
      {
        title: 'Unthought: The Power of the Cognitive Nonconscious',
        year: '2017',
        sortYear: 2017,
        significance: 'Examines biological and computational nonconscious cognition reshaping contemporary narrative.',
      },
    ],
    influences: [
      {
        fromId: 'benjamin',
        relation: 'extends',
        note: 'Carries Benjamin’s analysis of mechanical media into computational networks, screens, and code.',
      },
      {
        fromId: 'derrida',
        relation: 'reframes',
        note: 'Grounds poststructuralist textuality in physical media substrates, flickering signifiers, and bodily materiality.',
      },
    ],
  },
  {
    id: 'moretti',
    catalogueNo: '22',
    name: 'Franco Moretti',
    lifespan: 'b. 1950',
    sortYear: 1950,
    origin: 'Sondrio / Stanford',
    eraId: 'contemporary',
    movement: 'Digital Humanities & World Systems',
    threads: ['form-sign', 'body-media', 'power-history'],
    coreQuestion: 'If 99% of published books go unread by close criticism, what hidden laws emerge when we read tens of thousands at once?',
    philosophicalFoundation:
      'Combining evolutionary morphology, Immanuel Wallerstein’s world-systems history, and quantitative modeling, Moretti treats literary history as a vast ecological archive whose large-scale patterns exceed individual reading.',
    literaryTheory:
      'Coined "distant reading": instead of magnifying a handful of canonical masterpieces, critics build graphs, maps, and trees across thousands of novels to chart how genres rise, mutate, travel across empires, and vanish.',
    pullQuote: {
      text: 'Distant reading is a condition of knowledge: it allows you to focus on units that are much smaller or much larger than the text.',
      source: 'Conjectures on World Literature (2000)',
    },
    concepts: [
      {
        term: 'Distant Reading',
        gloss: 'Analyzing vast literary corpora via data visualization, computational linguistics, and genre maps.',
      },
      {
        term: 'The Great Unread',
        gloss: 'The overwhelming majority of forgotten historical books excluded by narrow canonical close reading.',
      },
      {
        term: 'Graphs, Maps, Trees',
        gloss: 'Quantitative, geographic, and evolutionary models revealing deep structural rhythms in literary history.',
      },
    ],
    majorWorks: [
      {
        title: 'Atlas of the European Novel, 1800–1900',
        year: '1998',
        sortYear: 1998,
        significance: 'Maps the geography of fiction to demonstrate how space actively governs narrative form.',
      },
      {
        title: 'Graphs, Maps, Trees',
        year: '2005',
        sortYear: 2005,
        significance: 'Abstract models of literary history charting genre cycles, borders, and stylistic divergence.',
      },
      {
        title: 'Distant Reading',
        year: '2013',
        sortYear: 2013,
        significance: 'Landmark essays establishing computational literary studies and world-literature morphology.',
      },
    ],
    influences: [
      {
        fromId: 'shklovsky',
        relation: 'extends',
        note: 'Scales formalist device analysis from individual novels up to evolutionary populations of genres.',
      },
      {
        fromId: 'marx',
        relation: 'extends',
        note: 'Connects literary form to global market circulation and uneven center-periphery world systems.',
      },
    ],
  },
  {
    id: 'felski',
    catalogueNo: '25',
    name: 'Rita Felski',
    lifespan: 'b. 1956',
    sortYear: 1956,
    origin: 'Birmingham / Charlottesville',
    eraId: 'contemporary',
    movement: 'Postcritique & Affect Studies',
    threads: ['reader-play', 'body-media'],
    coreQuestion: 'After a century of suspicious unmasking, how can criticism honor why literature actually moves, enchants, and attaches us?',
    philosophicalFoundation:
      'Drawing on Bruno Latour’s Actor-Network Theory and phenomenology, Felski challenges the automatic assumption that the critic’s sole task is standing above texts like a detective exposing hidden guilt.',
    literaryTheory:
      'In The Limits of Critique, Felski names "postcritique": rather than discarding ideological inquiry, she widens reading to account for recognition, enchantment, shock, and attachment—treating books as lively nonhuman actors that co-create worlds with their readers.',
    pullQuote: {
      text: 'Rather than looking behind the text—for its hidden causes, determining conditions, and noxious motives—we might place ourselves in front of the text.',
      source: 'The Limits of Critique (2015)',
    },
    concepts: [
      {
        term: 'Postcritique',
        gloss: 'Moving beyond habitual suspicious unmasking toward plural, receptive, and relational modes of reading.',
      },
      {
        term: 'Uses of Literature',
        gloss: 'Four everyday readerly engagements: recognition, enchantment, knowledge, and shock.',
      },
      {
        term: 'Aesthetic Attachment',
        gloss: 'The affective ties through which artworks hook us, alter our perception, and weave social networks.',
      },
    ],
    majorWorks: [
      {
        title: 'Uses of Literature',
        year: '2008',
        sortYear: 2008,
        significance: 'Reclaims enchantment, recognition, and shock as serious objects of literary theory.',
      },
      {
        title: 'The Limits of Critique',
        year: '2015',
        sortYear: 2015,
        significance: 'Diagnoses the "hermeneutics of suspicion" as a dominant scholarly mood and opens postcritical horizons.',
      },
      {
        title: 'Hooked: Art and Attachment',
        year: '2020',
        sortYear: 2020,
        significance: 'Explores how readers and viewers form unpredictable, enduring bonds with aesthetic works.',
      },
    ],
    influences: [
      {
        fromId: 'freud',
        relation: 'ruptures',
        note: 'Questions the monopoly of the "hermeneutics of suspicion" pioneered by Marx, Nietzsche, and Freud.',
      },
      {
        fromId: 'barthes',
        relation: 'extends',
        note: 'Revives Barthes’s late attention to readerly pleasure, affect, and personal attachment to texts.',
      },
      {
        fromId: 'longinus',
        relation: 'reframes',
        note: 'Reconnects contemporary theory with Longinus’s ancient wonder at how literature enchants and transports.',
      },
      {
        fromId: 'hooks',
        relation: 'extends',
        note: 'Echoes bell hooks’s insistence that criticism must speak to why literature moves, heals, and matters to everyday readers beyond detached academic suspicion.',
      },
    ],
  },
];

// Connect foundational 25 theorists into the newly expanded 7 strands (including central Reality axis)
const CORE_EXTRA_THREADS: Partial<Record<string, ThreadId[]>> = {
  plato: ['reality-hyperreality', 'ethics-value'],
  aristotle: ['reality-hyperreality', 'ethics-value', 'aesthetics-sublime'],
  longinus: ['aesthetics-sublime'],
  kant: ['aesthetics-sublime', 'reality-hyperreality', 'ethics-value'],
  hegel: ['aesthetics-sublime'],
  nietzsche: ['reality-hyperreality', 'aesthetics-sublime'],
  bakhtin: ['world-translation'],
  benjamin: ['world-translation', 'aesthetics-sublime'],
  adorno: ['aesthetics-sublime'],
  sartre: ['ethics-value'],
  lacan: ['reality-hyperreality'],
  barthes: ['reality-hyperreality'],
  foucault: ['reality-hyperreality'],
  derrida: ['reality-hyperreality', 'world-translation'],
  said: ['race-empire', 'world-translation'],
  spivak: ['race-empire', 'gender-identity', 'world-translation'],
  hayles: ['nature-ecology', 'reality-hyperreality'],
  moretti: ['world-translation'],
  hooks: ['gender-identity', 'race-empire', 'ethics-value'],
  butler: ['gender-identity'],
  felski: ['ethics-value', 'aesthetics-sublime'],
};

const ENRICHED_CORE_THEORISTS: Theorist[] = CORE_THEORISTS.map((t) => {
  const extras = CORE_EXTRA_THREADS[t.id];
  if (!extras) return t;
  const merged = Array.from(new Set<ThreadId>([...t.threads, ...extras]));
  return { ...t, threads: merged };
});

function parseBirthYear(lifespan: string, fallback: number): number {
  const match = lifespan.match(/\d{3,4}/);
  if (!match) return fallback;
  const year = Number(match[0]);
  return lifespan.includes('BCE') ? -year : year;
}

const NORMALIZED_EXPANDED_THEORISTS: Theorist[] = EXPANDED_THEORISTS.map((t) => ({
  ...t,
  sortYear: parseBirthYear(t.lifespan, t.sortYear),
}));

export const THEORISTS: Theorist[] = [...ENRICHED_CORE_THEORISTS, ...NORMALIZED_EXPANDED_THEORISTS]
  .sort((a, b) => a.sortYear - b.sortYear || a.name.localeCompare(b.name))
  .map((t, index) => ({
    ...t,
    catalogueNo: String(index + 1).padStart(2, '0'),
  }));

