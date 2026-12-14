import type {
  EmbeddedTradition,
  MimesisRealityContrast,
  NucleusDomain,
  RealityInquiryMode,
  RealityStage,
  ThreadDefinition,
} from '../types/theory';

export const THREADS_CATALOG: ThreadDefinition[] = [
  {
    id: 'reality-hyperreality',
    number: 0,
    name: 'The Philosophical Nucleus: Reality, Truth & Existence',
    shortName: 'Philosophical Nucleus',
    color: '#F3E3B1',
    group: 'central',
    isCentral: true,
    description:
      'Encompassing ontology, epistemology, metaphysics, phenomenology, axiology, and hyperreality, the Nucleus explores how reality is perceived, understood, represented, constructed, and simulated across competing philosophical traditions.',
    guidingQuestion:
      'How is reality perceived, understood, represented, constructed, and simulated—and what counts as truth or existence?',
  },
  {
    id: 'mimesis',
    number: 1,
    name: 'Mimesis & Representation',
    shortName: 'Mimesis',
    color: '#6495ED',
    group: 'foundational',
    description:
      'From Platonic shadows to realism and contemporary media, how art imitates, distorts, or builds convincing worlds.',
    guidingQuestion: 'How does art represent life, and what makes fiction feel real?',
  },
  {
    id: 'form-sign',
    number: 2,
    name: 'Form, Structure & Sign',
    shortName: 'Form & Sign',
    color: '#4CC9A0',
    group: 'foundational',
    description:
      'How poetic devices, narrative architecture, linguistic difference, and sign systems generate meaning from within.',
    guidingQuestion: 'How do language, form, and narrative structure produce literary effects?',
  },
  {
    id: 'power-history',
    number: 3,
    name: 'Power, Ideology & History',
    shortName: 'Power & History',
    color: '#E06D5A',
    group: 'foundational',
    description:
      'How material conditions, class conflict, institutions, and regimes of discourse shape what can be spoken or canonized.',
    guidingQuestion: 'Whose interests, classes, and histories speak through a text?',
  },
  {
    id: 'psyche-subject',
    number: 4,
    name: 'Subject, Psyche & Desire',
    shortName: 'Psyche & Subject',
    color: '#B388EB',
    group: 'foundational',
    description:
      'How the unconscious, trauma, memory, myth, and symbolic language fracture the autonomous self.',
    guidingQuestion: 'Who is the "I" who writes, remembers, desires, and reads?',
  },
  {
    id: 'reader-play',
    number: 5,
    name: 'Reader, Meaning & Play',
    shortName: 'Reader & Play',
    color: '#E5B454',
    group: 'foundational',
    description:
      'How hermeneutics, phenomenology, reception theory, and deconstruction shift authority from authorial intent to active reading.',
    guidingQuestion: 'Is meaning anchored in the author, or co-created in the event of reading?',
  },
  {
    id: 'body-media',
    number: 6,
    name: 'Body, Media & Beyond',
    shortName: 'Body & Media',
    color: '#4DB8C4',
    group: 'foundational',
    description:
      'How embodiment, affect, print and digital media ecologies, and algorithmic systems reshape reading and subjectivity.',
    guidingQuestion: 'How do bodies, senses, and media infrastructures alter what texts do?',
  },
  {
    id: 'gender-identity',
    number: 7,
    name: 'Gender, Identity & Difference',
    shortName: 'Gender & Identity',
    color: '#F27EA9',
    group: 'expanded',
    description:
      'How literature constructs, polices, and transforms gender, sexuality, intersectional identity, disability, and social norms.',
    guidingQuestion: 'How do texts shape who we are allowed to be?',
  },
  {
    id: 'race-empire',
    number: 8,
    name: 'Race, Empire & Decolonization',
    shortName: 'Race & Empire',
    color: '#F0935B',
    group: 'expanded',
    description:
      'How colonialism, racial hierarchies, cultural displacement, Indigenous resurgence, and imperial archives shape language and knowledge.',
    guidingQuestion: 'Who has the authority to represent whom, and whose stories have been erased?',
  },
  {
    id: 'nature-ecology',
    number: 9,
    name: 'Nature, Ecology & the Nonhuman',
    shortName: 'Ecology & Nonhuman',
    color: '#6FD17A',
    group: 'expanded',
    description:
      'How literature reimagines humanity’s entanglement with ecosystems, animals, vibrant matter, climate, and nonhuman agency.',
    guidingQuestion: 'What happens when humanity is no longer the center of the story?',
  },
  {
    id: 'ethics-value',
    number: 10,
    name: 'Ethics, Value & Human Experience',
    shortName: 'Ethics & Value',
    color: '#C7A97B',
    group: 'expanded',
    description:
      'How literature cultivates moral imagination, empathy, responsibility to the Other, civic judgment, and ways of living.',
    guidingQuestion: 'Does literature simply describe human life, or teach us how to live?',
  },
  {
    id: 'aesthetics-sublime',
    number: 11,
    name: 'Aesthetics, Imagination & the Sublime',
    shortName: 'Aesthetics & Sublime',
    color: '#A7A6F5',
    group: 'expanded',
    description:
      'How beauty, artistic judgment, creative imagination, awe, and aesthetic autonomy establish the singular power of art.',
    guidingQuestion: 'What makes literature art, and why does art move us?',
  },
  {
    id: 'world-translation',
    number: 12,
    name: 'Culture, Translation & World Literature',
    shortName: 'World & Translation',
    color: '#5CC9E6',
    group: 'expanded',
    description:
      'How texts circulate across languages, civilizations, translation practices, and uneven global literary markets.',
    guidingQuestion: 'What happens to literature when it crosses the boundaries of language and culture?',
  },
];

export const REALITY_INQUIRY_MODES: RealityInquiryMode[] = [
  {
    mode: 'Perceived',
    question: 'How do senses, mind, and lived consciousness encounter a world?',
  },
  {
    mode: 'Understood',
    question: 'What justifies knowledge, truth claims, and interpretive certainty?',
  },
  {
    mode: 'Represented',
    question: 'How do words, narratives, and images figure or transform what exists?',
  },
  {
    mode: 'Constructed',
    question: 'How do language, institutions, and power produce shared realities?',
  },
  {
    mode: 'Simulated',
    question: 'What happens when models, media, and virtual worlds rival or replace the real?',
  },
];

export const NUCLEUS_DOMAINS: NucleusDomain[] = [
  {
    id: 'ontology',
    name: 'Ontology',
    realityLens: 'Being & Existence',
    coreQuestion: 'What kinds of entities exist—and what mode of being do texts, minds, and nonhuman worlds possess?',
    description:
      'Ontology investigates the fundamental categories of being: whether reality consists of eternal Forms, material substances, relational networks, or autonomous objects that withdraw from full human grasp.',
    competingViews: [
      'Substance & Essence (Plato, Aristotle): enduring Forms or hylomorphic natures anchor what things truly are.',
      'Relational & Situated Being (Heidegger, Latour): entities exist through disclosure, assemblages, and networks of translation.',
      'Object-Oriented & Nonhuman Realism (Harman, Morton): nonhuman objects and hyperobjects possess real being independent of human correlation.',
    ],
    featuredTheoristIds: ['plato', 'aristotle', 'heidegger', 'sartre', 'latour', 'haraway', 'morton', 'harman'],
  },
  {
    id: 'epistemology',
    name: 'Epistemology',
    realityLens: 'Knowledge & Truth',
    coreQuestion: 'How can we know reality—and where do perception, skepticism, discourse, and interpretation set its limits?',
    description:
      'Epistemology examines the conditions, warrants, and crises of knowing: from rationalist certainty and empiricist doubt to historical regimes of truth and perspectival interpretation.',
    competingViews: [
      'Rationalism vs. Empiricism (Descartes, Hume): does reliable knowledge originate in clear innate reason or in sensory custom and experience?',
      'Transcendental Limits (Kant): the mind structures appearances (phenomena) while things-in-themselves remain beyond direct access.',
      'Historical & Discursive Truth (Nietzsche, Foucault): every epoch organizes what counts as true through metaphors, archives, and power-knowledge.',
    ],
    featuredTheoristIds: ['descartes', 'hume', 'kant', 'nietzsche', 'wittgenstein', 'foucault', 'fish', 'christian', 'hartman'],
  },
  {
    id: 'metaphysics',
    name: 'Metaphysics',
    realityLens: 'First Principles & Worlds',
    coreQuestion: 'What grounds appearance, time, causality, and presence—and can metaphysics itself be deconstructed?',
    description:
      'Metaphysics reaches toward first principles, totality, and the architecture of possible worlds—while modern critical and deconstructive thought interrogates the "metaphysics of presence."',
    competingViews: [
      'Classical & Dialectical Foundations (Plato, Hegel): reality unfolds through intelligible order or historical dialectical realization.',
      'Deconstruction of Presence (Derrida): no self-identical origin escapes writing, trace, and différance.',
      'Plural & Possible Worlds (Doležel, Chalmers): fictional heterocosms and virtual worlds possess genuine, internally coherent world-structures.',
    ],
    featuredTheoristIds: ['plato', 'hegel', 'marx', 'derrida', 'dolezel', 'jameson', 'chalmers'],
  },
  {
    id: 'phenomenology',
    name: 'Phenomenology',
    realityLens: 'Lived Experience & Disclosure',
    coreQuestion: 'How does reality appear to consciousness, embodied perception, and the temporal act of reading?',
    description:
      'Phenomenology suspends detached abstractions to study how phenomena give themselves in lived awareness, horizon-shifting interpretation, and aesthetic encounter.',
    competingViews: [
      'Intentional Consciousness (Husserl): consciousness is always consciousness-of something, bracketing naive assumptions to study lived givenness.',
      'Being-in-the-World & Hermeneutics (Heidegger, Gadamer): understanding happens inside historical horizons and language rather than from outside them.',
      'Readerly Concretization (Iser, Barthes): a literary world comes alive only as readers bridge textual blanks and sensory details.',
    ],
    featuredTheoristIds: ['husserl', 'heidegger', 'gadamer', 'beauvoir', 'barthes', 'iser', 'rosenblatt', 'felski'],
  },
  {
    id: 'axiology',
    name: 'Axiology',
    realityLens: 'Value, Beauty & Ethics',
    coreQuestion: 'Are moral and aesthetic values discovered in reality, forged in judgment, or demanded by the Other?',
    description:
      'Axiology unites ethics and aesthetics—asking how beauty, the sublime, moral responsibility, and critical solidarity determine what matters in human and literary existence.',
    competingViews: [
      'Aesthetic Judgment & Autonomy (Kant, Adorno): artistic form and the sublime challenge instrumental reason and disclose non-utilitarian value.',
      'Ethical Responsibility (Levinas, Nussbaum): literature trains moral attention and answers the irreducible face of the Other.',
      'Liberatory Critique (hooks): aesthetic and cultural values are inseparable from justice, love, and naming interlocking systems of domination.',
    ],
    featuredTheoristIds: ['longinus', 'burke', 'kant', 'wollstonecraft', 'arnold', 'wilde', 'adorno', 'levinas', 'nussbaum', 'hooks', 'morrison', 'sharpe'],
  },
  {
    id: 'hyperreality',
    name: 'Hyperreality',
    realityLens: 'Simulation & Synthetic Worlds',
    coreQuestion: 'What happens when signs, media environments, and digital simulations precede or supersede physical reality?',
    description:
      'Hyperreality confronts the late-modern and algorithmic condition in which media infrastructures, simulacra, virtual environments, and generative systems actively reshape what feels most real.',
    competingViews: [
      'Media as Environment (McLuhan): technological media restructure human perception long before any individual message is read.',
      'Precession of Simulacra (Baudrillard): models and signs generate a hyperreal order without a recoverable physical original.',
      'Virtual Realism & Algorithmic Power (Chalmers, Hayles, Ruha Benjamin): synthetic worlds can be genuinely real spaces while automated code encodes social hierarchies.',
    ],
    featuredTheoristIds: ['benjamin', 'mcluhan', 'baudrillard', 'hayles', 'chalmers', 'ruha-benjamin'],
  },
];

export const REALITY_STAGES: RealityStage[] = [
  {
    step: 1,
    title: 'Reality beyond appearances',
    question: 'What exists beneath the world we observe?',
    summary:
      'Ancient metaphysics asks whether everyday sensory experience is merely a flickering shadow of eternal Forms (Plato) or whether poetic plots uncover universal patterns of human action beneath raw historical fact (Aristotle).',
    thinkerNames: ['Plato', 'Aristotle'],
    featuredTheoristIds: ['plato', 'aristotle'],
  },
  {
    step: 2,
    title: 'Reality as perceived',
    question: 'Can we know reality independently of our minds?',
    summary:
      'Early modern and Enlightenment philosophy turns inward: radical doubt isolates the thinking mind (Descartes), empiricism ties existence to perception and habit (Berkeley, Hume), and Kant separates appearances (phenomena) from unknowable things-in-themselves.',
    thinkerNames: ['René Descartes', 'George Berkeley', 'David Hume', 'Immanuel Kant'],
    featuredTheoristIds: ['descartes', 'hume', 'kant'],
  },
  {
    step: 3,
    title: 'Reality as experienced',
    question: 'How does consciousness encounter existence?',
    summary:
      'Phenomenology suspends naive assumptions to examine how objects appear directly to lived consciousness (Husserl) and how human beings are always already thrown into a world disclosed through language and art (Heidegger).',
    thinkerNames: ['Edmund Husserl', 'Martin Heidegger'],
    featuredTheoristIds: ['husserl', 'heidegger'],
  },
  {
    step: 4,
    title: 'Reality as represented',
    question: 'How does literature produce a convincing sense of reality?',
    summary:
      'Literary realism, historicism, and race critique analyze the craft of lifelikeness—how Erich Auerbach traces everyday reality from Homer to Woolf, Georg Lukács and Fredric Jameson tie narrative form to history and totality, Toni Morrison uncovers the racialized imagination anchoring American realism, and Roland Barthes exposes details generating the reality effect.',
    thinkerNames: ['Erich Auerbach', 'Georg Lukács', 'Fredric Jameson', 'Toni Morrison', 'Roland Barthes'],
    featuredTheoristIds: ['auerbach', 'lukacs', 'jameson', 'morrison', 'barthes'],
  },
  {
    step: 5,
    title: 'Reality as constructed',
    question: 'How do society, language, and power establish what counts as truth?',
    summary:
      'Truth is revealed as perspectival and institutional: Nietzsche calls truth a mobile army of metaphors, Wittgenstein embeds meaning in shared language-games, Berger & Luckmann trace the social construction of reality, and Foucault maps historical regimes of truth.',
    thinkerNames: [
      'Friedrich Nietzsche',
      'Ludwig Wittgenstein',
      'Peter Berger & Thomas Luckmann',
      'Michel Foucault',
    ],
    featuredTheoristIds: ['nietzsche', 'wittgenstein', 'foucault', 'derrida'],
  },
  {
    step: 6,
    title: 'Reality as simulated',
    question: 'What happens when representations displace the original reality?',
    summary:
      'Jean Baudrillard argues that mass media and consumer culture reach the precession of simulacra: maps precede territory, copies have no originals, and hyperreality feels more vivid and real than the vanished physical referent.',
    thinkerNames: ['Jean Baudrillard'],
    featuredTheoristIds: ['baudrillard', 'mcluhan'],
  },
  {
    step: 7,
    title: 'Reality as multiple or possible',
    question: 'Can literature create alternative worlds with their own truths?',
    summary:
      'Nelson Goodman’s ways of worldmaking, Lubomír Doležel’s fictional heterocosms, and Marie-Laure Ryan’s narrative possible-worlds theory treat fictional universes not as failed copies of ours, but as autonomous worlds with their own truth conditions.',
    thinkerNames: ['Nelson Goodman', 'Lubomír Doležel', 'Marie-Laure Ryan'],
    featuredTheoristIds: ['dolezel', 'genette'],
  },
  {
    step: 8,
    title: 'Reality beyond human perception',
    question: 'What exists independently of human consciousness?',
    summary:
      'Breaking with centuries of human-centered "correlationism," Roy Bhaskar’s critical realism, Quentin Meillassoux’s speculative realism, and Graham Harman’s object-oriented ontology insist that objects, ecosystems, and deep time possess real existence beyond human access.',
    thinkerNames: ['Roy Bhaskar', 'Quentin Meillassoux', 'Graham Harman'],
    featuredTheoristIds: ['harman', 'latour', 'morton'],
  },
  {
    step: 9,
    title: 'Reality as virtual and synthetic',
    question: 'Can digitally generated experiences constitute genuine realities—and whose power do algorithms encode?',
    summary:
      'In the era of virtual reality, generative AI, and algorithmic feeds, David Chalmers argues that virtual worlds are genuine, non-illusory realities, N. Katherine Hayles examines cognitive assemblages shared by humans and machines, and Ruha Benjamin exposes how "the New Jim Code" embeds racial and social hierarchies into automated reality.',
    thinkerNames: ['David Chalmers', 'N. Katherine Hayles', 'Ruha Benjamin'],
    featuredTheoristIds: ['chalmers', 'hayles', 'ruha-benjamin'],
  },
];

export const MIMESIS_VS_REALITY: MimesisRealityContrast[] = [
  {
    mimesisQuestion: 'How does art represent reality?',
    realityQuestion: 'What is reality itself?',
  },
  {
    mimesisQuestion: 'Can literature imitate life?',
    realityQuestion: 'Can we know life objectively?',
  },
  {
    mimesisQuestion: 'What makes fiction realistic?',
    realityQuestion: 'What makes something real?',
  },
  {
    mimesisQuestion: 'How does an author construct a world?',
    realityQuestion: 'What constitutes a world?',
  },
  {
    mimesisQuestion: 'How accurately do images represent reality?',
    realityQuestion: 'Can images replace reality?',
  },
];

export const EMBEDDED_TRADITIONS: EmbeddedTradition[] = [
  {
    id: 'hermeneutics',
    name: 'Hermeneutics',
    suggestedStrand: 'reader-play',
    majorThinkers: ['Hans-Georg Gadamer', 'Paul Ricoeur', 'Wilhelm Dilthey'],
    linkedTheoristIds: ['gadamer'],
    focus: 'The art and philosophy of interpretation, historical horizons, and the fusion of past text with present reader.',
  },
  {
    id: 'phenomenology',
    name: 'Phenomenology',
    suggestedStrand: 'reader-play',
    majorThinkers: ['Edmund Husserl', 'Martin Heidegger', 'Roman Ingarden'],
    linkedTheoristIds: ['husserl', 'heidegger'],
    focus: 'How consciousness intentionally experiences literary objects, temporal horizons, and the disclosure of Being.',
  },
  {
    id: 'archetypal-myth',
    name: 'Archetypal & Myth Criticism',
    suggestedStrand: 'psyche-subject',
    majorThinkers: ['Carl Jung', 'Northrop Frye', 'Joseph Campbell'],
    linkedTheoristIds: ['frye', 'freud'],
    focus: 'Recurring seasonal myths, genres, symbols, and deep narrative archetypes connecting literature across cultures.',
  },
  {
    id: 'narratology',
    name: 'Narratology',
    suggestedStrand: 'form-sign',
    majorThinkers: ['Gérard Genette', 'Tzvetan Todorov', 'Vladimir Propp', 'Mieke Bal'],
    linkedTheoristIds: ['genette', 'shklovsky', 'dolezel'],
    focus: 'Systematic analysis of narrative voice, focalization, plot order, pacing, and story-versus-discourse architecture.',
  },
  {
    id: 'reception-theory',
    name: 'Reception Theory & Reader-Response',
    suggestedStrand: 'reader-play',
    majorThinkers: ['Louise Rosenblatt', 'Wolfgang Iser', 'Hans Robert Jauss', 'Stanley Fish'],
    linkedTheoristIds: ['rosenblatt', 'iser', 'fish', 'barthes'],
    focus: 'How readers enter live transactions with texts, fill textual gaps ("blanks"), and interpret through shared interpretive communities.',
  },
  {
    id: 'trauma-memory',
    name: 'Trauma, Archive & Memory Studies',
    suggestedStrand: 'psyche-subject',
    majorThinkers: ['Cathy Caruth', 'Saidiya Hartman', 'Christina Sharpe', 'Marianne Hirsch'],
    linkedTheoristIds: ['freud', 'lacan', 'derrida', 'morrison', 'hartman', 'sharpe'],
    focus: 'How catastrophic history resists linear narration, returning through repetition, archival silence, critical fabulation, and wake work.',
  },
  {
    id: 'disability-studies',
    name: 'Disability Studies',
    suggestedStrand: 'gender-identity',
    majorThinkers: ['Rosemarie Garland-Thomson', 'David T. Mitchell', 'Sharon L. Snyder'],
    linkedTheoristIds: ['butler', 'hooks', 'crenshaw'],
    focus: 'Critiquing "narrative prosthesis" and normative ideals of the body to center disabled aesthetics, access, and agency.',
  },
  {
    id: 'affect-theory',
    name: 'Affect Theory',
    suggestedStrand: 'body-media',
    majorThinkers: ['Brian Massumi', 'Sara Ahmed', 'Lauren Berlant'],
    linkedTheoristIds: ['sedgwick', 'felski', 'hooks'],
    focus: 'Tracing pre-conscious bodily intensities, moods, attachment, cruel optimism, and the politics of public feeling.',
  },
  {
    id: 'cultural-studies',
    name: 'Cultural Studies',
    suggestedStrand: 'power-history',
    majorThinkers: ['Raymond Williams', 'Stuart Hall', 'Fredric Jameson'],
    linkedTheoristIds: ['hall', 'jameson', 'marx', 'adorno'],
    focus: 'Reading everyday media, popular culture, late capitalism, and encoding/decoding practices as sites of ideological struggle.',
  },
  {
    id: 'media-ecology',
    name: 'Media Ecology',
    suggestedStrand: 'body-media',
    majorThinkers: ['Marshall McLuhan', 'Walter Ong', 'Neil Postman', 'Robert K. Logan'],
    linkedTheoristIds: ['mcluhan', 'benjamin', 'baudrillard'],
    focus: 'How orality, print, television, and networked computation act as environments that reorganize human perception.',
  },
  {
    id: 'digital-humanities',
    name: 'Digital Humanities & Algorithmic Critique',
    suggestedStrand: 'body-media',
    majorThinkers: ['N. Katherine Hayles', 'Franco Moretti', 'Ruha Benjamin', 'Lev Manovich'],
    linkedTheoristIds: ['hayles', 'moretti', 'chalmers', 'ruha-benjamin'],
    focus: 'Combining distant reading, electronic literature, virtual realism, and critical interrogation of algorithmic bias and AI systems.',
  },
  {
    id: 'cognitive-literary',
    name: 'Cognitive Literary Theory',
    suggestedStrand: 'reader-play',
    majorThinkers: ['Lisa Zunshine', 'Peter Stockwell', 'Lisa Feldman Barrett'],
    linkedTheoristIds: ['iser', 'felski', 'nussbaum'],
    focus: 'Examining theory of mind, embodied simulation, metaphor, and constructed emotion in the neuroscience of reading.',
  },
  {
    id: 'indigenous-literary',
    name: 'Indigenous Literary Theory',
    suggestedStrand: 'race-empire',
    majorThinkers: ['Gerald Vizenor', 'Linda Tuhiwai Smith', 'Leanne Betasamosake Simpson'],
    linkedTheoristIds: ['simpson', 'ngugi', 'spivak'],
    focus: 'Centering Indigenous sovereignty, land-based pedagogy, survivance, oral storywork, and decolonizing research methods.',
  },
];
