import type { Theorist } from '../types/theory';

export const EXPANDED_THEORISTS: Theorist[] = [
  {
    id: 'descartes',
    catalogueNo: '04',
    name: 'René Descartes',
    lifespan: '1596–1650',
    sortYear: 1641,
    origin: 'La Haye en Touraine / Amsterdam',
    eraId: 'enlightenment',
    movement: 'Rationalism & Methodic Doubt',
    threads: ['reality-hyperreality', 'psyche-subject'],
    coreQuestion: 'If our senses can deceive us like a dream, what foundation of reality can we know with absolute certainty?',
    philosophicalFoundation:
      'By subjecting all sensory impressions and inherited beliefs to hyperbolic doubt, Descartes anchors certainty in the thinking subject ("Cogito, ergo sum") and splits reality into thinking mind (res cogitans) and extended matter (res extensa).',
    literaryTheory:
      'Though not a literary critic by trade, Descartes inaugurated the modern skeptical subject whose inward consciousness, dream-versus-reality anxiety, and mind-body divide haunt modern narrative from Cervantes and Hamlet to science fiction and simulation theory.',
    pullQuote: {
      text: 'I noticed that while I was trying to think everything false, it must needs be that I, who was thinking this, was something.',
      source: 'Discourse on the Method (1637)',
    },
    concepts: [
      { term: 'Methodic Doubt', gloss: 'Systematically suspending belief in anything that admits even the slightest sensory or logical uncertainty.' },
      { term: 'Cogito & Dualism', gloss: 'The sharp metaphysical division between conscious interiority and the external physical world.' },
      { term: 'Evil Demon Hypothesis', gloss: 'The thought experiment asking whether an all-powerful deceiver could simulate our entire perceived world.' },
    ],
    majorWorks: [
      { title: 'Discourse on the Method', year: '1637', sortYear: 1637, significance: 'Establishes first-person philosophical autobiography and rational method.' },
      { title: 'Meditations on First Philosophy', year: '1641', sortYear: 1641, significance: 'Formulates radical skepticism, the dream argument, and the precursor to modern simulation hypotheses.' },
    ],
    influences: [
      { fromId: 'plato', relation: 'reframes', note: 'Relocates Plato’s distrust of sensory appearances inside the solitary doubting consciousness.' },
    ],
  },
  {
    id: 'hume',
    catalogueNo: '05',
    name: 'David Hume',
    lifespan: '1711–1776',
    sortYear: 1757,
    origin: 'Edinburgh',
    eraId: 'enlightenment',
    movement: 'Scottish Empiricism & Skepticism',
    threads: ['reality-hyperreality', 'aesthetics-sublime', 'ethics-value'],
    coreQuestion: 'If causality and selfhood are habits of perception rather than guaranteed laws, how do we judge reality or artistic taste?',
    philosophicalFoundation:
      'Hume reduces all knowledge to sensory impressions and their faint copies (ideas), arguing that necessity, cause-and-effect, and even personal identity are bundles of perceptions stitched together by custom and imagination.',
    literaryTheory:
      'In "Of the Standard of Taste," Hume confronts aesthetic relativism: beauty exists in the mind contemplating the work, yet delicacy of imagination, practice, and freedom from prejudice allow critics to converge on durable literary value.',
    pullQuote: {
      text: 'Beauty is no quality in things themselves: it exists merely in the mind which contemplates them.',
      source: 'Of the Standard of Taste (1757)',
    },
    concepts: [
      { term: 'Bundle Theory of Self', gloss: 'The claim that the self is not a fixed substance but a rapid succession of shifting perceptions.' },
      { term: 'Standard of Taste', gloss: 'The convergence of seasoned, unprejudiced judges that stabilizes aesthetic evaluation without rigid rules.' },
      { term: 'Problem of Induction', gloss: 'Recognizing that past regularity never logically guarantees future necessity—only custom binds them.' },
    ],
    majorWorks: [
      { title: 'A Treatise of Human Nature', year: '1739', sortYear: 1739, significance: 'Dismantles rationalist certainties about causality, reality, and the unified self.' },
      { title: 'Of the Standard of Taste', year: '1757', sortYear: 1757, significance: 'Landmark essay balancing subjective aesthetic feeling with shared critical authority.' },
    ],
    influences: [
      { fromId: 'descartes', relation: 'ruptures', note: 'Rejects Descartes’s innate rational certainties in favor of sensory impressions and imaginative habit.' },
    ],
  },
  {
    id: 'burke',
    catalogueNo: '06',
    name: 'Edmund Burke',
    lifespan: '1729–1797',
    sortYear: 1757,
    origin: 'Dublin / London',
    eraId: 'enlightenment',
    movement: 'Empirical Aesthetics & The Sublime',
    threads: ['aesthetics-sublime', 'psyche-subject'],
    coreQuestion: 'Why do terror, obscurity, and vastness in literature thrill us when beheld from a position of safety?',
    philosophicalFoundation:
      'Burke grounds aesthetics in bodily physiology and emotion rather than cool geometry, separating the gentle social pleasure of Beauty from the astonishing, self-preservative shock of the Sublime.',
    literaryTheory:
      'Burke argues that poetry surpasses painting in evoking the sublime precisely because words remain dark, suggestive, and non-visual—capable of summoning infinity, dread, and astonishment that clear pictures flatten.',
    pullQuote: {
      text: 'Whatever is fitted in any sort to excite the ideas of pain, and danger, is a source of the sublime.',
      source: 'A Philosophical Enquiry into the Origin of Our Ideas of the Sublime and Beautiful (1757)',
    },
    concepts: [
      { term: 'Delightful Horror', gloss: 'The sublime thrill produced when terror or vastness is experienced at an aesthetic distance.' },
      { term: 'Sublime Obscurity', gloss: 'Why verbal ambiguity and darkness stir deeper awe than crisp visual clarity.' },
    ],
    majorWorks: [
      { title: 'A Philosophical Enquiry into the Sublime and Beautiful', year: '1757', sortYear: 1757, significance: 'Codifies the sublime as a physiological, terror-tinged aesthetic category shaping Gothic and Romantic literature.' },
    ],
    influences: [
      { fromId: 'longinus', relation: 'extends', note: 'Transforms Longinus’s rhetorical ecstasy into an empirical psychology of awe, darkness, and terror.' },
    ],
  },
  {
    id: 'goethe',
    catalogueNo: '08',
    name: 'Johann Wolfgang von Goethe',
    lifespan: '1749–1832',
    sortYear: 1827,
    origin: 'Frankfurt / Weimar',
    eraId: 'enlightenment',
    movement: 'Weimar Classicism & World Literature',
    threads: ['world-translation', 'aesthetics-sublime'],
    coreQuestion: 'What happens to poetry and cultural imagination when national borders give way to an era of World Literature?',
    philosophicalFoundation:
      'Goethe sees nature, art, and culture through organic metamorphosis (Bildung): living forms grow through polarity, exchange, and cross-pollination rather than isolated purity.',
    literaryTheory:
      'Coining Weltliteratur in 1827 while reading Chinese, Persian, and Serbian works in translation, Goethe imagined a transnational literary network in which translation renews every domestic language rather than erasing difference.',
    pullQuote: {
      text: 'National literature is now a rather unmeaning term; the epoch of world literature is at hand.',
      source: 'Conversations with Eckermann (1827)',
    },
    concepts: [
      { term: 'Weltliteratur', gloss: 'A dynamic, planetary circulation of literary works, translations, and critical dialogue across nations.' },
      { term: 'Productive Translation', gloss: 'Treating translation not as mechanical copying but as a creative mirror that revitalizes native style.' },
    ],
    majorWorks: [
      { title: 'West-Eastern Divan', year: '1819', sortYear: 1819, significance: 'Poetic dialogue with Persian poet Hafez enacting cross-cultural literary exchange.' },
      { title: 'Conversations with Eckermann (on Weltliteratur)', year: '1827', sortYear: 1827, significance: 'Foundational formulation of world literature as global intellectual traffic.' },
    ],
    influences: [
      { fromId: 'kant', relation: 'reframes', note: 'Shifts Kantian aesthetic universality from abstract reason to living cross-cultural poetic circulation.' },
    ],
  },
  {
    id: 'wollstonecraft',
    catalogueNo: '09',
    name: 'Mary Wollstonecraft',
    lifespan: '1759–1797',
    sortYear: 1792,
    origin: 'London',
    eraId: 'enlightenment',
    movement: 'Enlightenment Feminist Criticism',
    threads: ['gender-identity', 'ethics-value', 'power-history'],
    coreQuestion: 'How do conduct manuals, novels, and Romantic myths train women into decorative submission—and how can reading liberate reason?',
    philosophicalFoundation:
      'Extending Enlightenment rights and rational autonomy across gender lines, Wollstonecraft argues that perceived "feminine weakness" is not natural biology but an engineered product of miseducation and cultural scripts.',
    literaryTheory:
      'One of the earliest feminist close readers, Wollstonecraft dissects Rousseau, Milton, and sentimental fiction to reveal how literary tropes of sensibility, beauty, and frailty manufacture gendered subordination.',
    pullQuote: {
      text: 'I do not wish them to have power over men; but over themselves.',
      source: 'A Vindication of the Rights of Woman (1792)',
    },
    concepts: [
      { term: 'Social Construction of Sensibility', gloss: 'Exposing how sentimental literature trains women to prize fragility over intellectual agency.' },
      { term: 'Rational Emancipation', gloss: 'Insisting that moral virtue and critical reading require equal education across gender.' },
    ],
    majorWorks: [
      { title: 'A Vindication of the Rights of Woman', year: '1792', sortYear: 1792, significance: 'Foundational feminist philosophical critique of patriarchal education and literary representation.' },
      { title: 'Maria: or, The Wrongs of Woman', year: '1798', sortYear: 1798, significance: 'Unfinished novel dramatizing how legal and textual conventions trap women.' },
    ],
    influences: [
      { fromId: 'kant', relation: 'reframes', note: 'Demands that Enlightenment autonomy and moral personhood apply fully to women.' },
      { fromId: 'burke', relation: 'ruptures', note: 'Challenges Burke’s aesthetic idealization of smallness and delicacy as patriarchal ideology.' },
    ],
  },
  {
    id: 'arnold',
    catalogueNo: '12',
    name: 'Matthew Arnold',
    lifespan: '1822–1888',
    sortYear: 1869,
    origin: 'London / Oxford',
    eraId: 'modernity',
    movement: 'Victorian Humanist Criticism',
    threads: ['ethics-value', 'aesthetics-sublime'],
    coreQuestion: 'As industrial capitalism and religious doubt fracture society, can literature become the moral compass of human life?',
    philosophicalFoundation:
      'Arnold views industrial modernity as spiritually impoverished by materialism ("Philistinism") and partisan dogma, proposing "Culture" as the disinterested pursuit of perfection and "sweetness and light."',
    literaryTheory:
      'Defining poetry as "a criticism of life," Arnold introduces the touchstone method—measuring new writing against brief supreme passages of Homer, Dante, and Shakespeare—and cements literature’s institutional role in modern education.',
    pullQuote: {
      text: 'Culture is the study of perfection... to know the best that has been thought and said in the world.',
      source: 'Culture and Anarchy (1869)',
    },
    concepts: [
      { term: 'Criticism of Life', gloss: 'The belief that great poetry offers moral seriousness and interpretive guidance for how to live.' },
      { term: 'Touchstones', gloss: 'Canonical lines of supreme poetic force used as intuitive benchmarks of literary excellence.' },
      { term: 'Disinterestedness', gloss: 'Critical independence from narrow commercial or partisan agendas.' },
    ],
    majorWorks: [
      { title: 'The Function of Criticism at the Present Time', year: '1864', sortYear: 1864, significance: 'Elevates criticism into a vital, independent intellectual vocation.' },
      { title: 'Culture and Anarchy', year: '1869', sortYear: 1869, significance: 'Frames literary culture as a civic antidote to industrial materialism and class division.' },
    ],
    influences: [
      { fromId: 'aristotle', relation: 'extends', note: 'Revives the ethical seriousness of poetics as a guide to human flourishing.' },
    ],
  },
  {
    id: 'wilde',
    catalogueNo: '14',
    name: 'Oscar Wilde',
    lifespan: '1854–1900',
    sortYear: 1891,
    origin: 'Dublin / London',
    eraId: 'modernity',
    movement: 'Aestheticism & Anti-Realist Wit',
    threads: ['aesthetics-sublime', 'mimesis', 'reality-hyperreality'],
    coreQuestion: 'Does art imitate nature, or does nature imitate art by teaching us how to see reality itself?',
    philosophicalFoundation:
      'A sparkling philosophical ironist influenced by Walter Pater, Wilde flips Victorian utilitarianism on its head: art serves no moral sermon, and surface, style, and mask reveal deeper truths than earnest sincerity.',
    literaryTheory:
      'In "The Decay of Lying" and "The Critic as Artist," Wilde declares criticism an autonomous creative art form and argues that London fogs only became visible once Impressionist painters invented them—anticipating Baudrillard and constructivism.',
    pullQuote: {
      text: 'Life imitates Art far more than Art imitates Life.',
      source: 'The Decay of Lying (1889)',
    },
    concepts: [
      { term: 'Anti-Mimesis', gloss: 'The provocative thesis that artistic style shapes our perception of nature rather than copying it.' },
      { term: 'The Critic as Artist', gloss: 'Treating literary criticism not as subordinate commentary but as an imaginative creation in its own right.' },
    ],
    majorWorks: [
      { title: 'The Decay of Lying', year: '1889', sortYear: 1889, significance: 'Brilliant dialogue overturning mimetic realism in favor of imaginative artifice.' },
      { title: 'Intentions (The Critic as Artist)', year: '1891', sortYear: 1891, significance: 'Manifesto for aesthetic autonomy and interpretive creativity.' },
    ],
    influences: [
      { fromId: 'arnold', relation: 'ruptures', note: 'Inverts Arnold’s "see the object as in itself it really is" into seeing the object as it really is NOT.' },
      { fromId: 'kant', relation: 'reframes', note: 'Pushes Kantian aesthetic autonomy into flamboyant "art for art’s sake."' },
    ],
  },
  {
    id: 'husserl',
    catalogueNo: '16',
    name: 'Edmund Husserl',
    lifespan: '1859–1938',
    sortYear: 1913,
    origin: 'Prostějov / Freiburg',
    eraId: 'formalism',
    movement: 'Transcendental Phenomenology',
    threads: ['reality-hyperreality', 'reader-play'],
    coreQuestion: 'If we bracket our everyday assumptions about the external world, how does reality actually appear to lived consciousness?',
    philosophicalFoundation:
      'Founder of phenomenology, Husserl insists that consciousness is always intentional—always directed toward an object—and introduces the epoché (bracketing) to study the pure structures of lived experience.',
    literaryTheory:
      'Husserl’s intentionality and temporal horizons laid the philosophical foundation for Roman Ingarden’s stratified artwork, Georges Poulet’s criticism of consciousness, and Wolfgang Iser’s reader-response phenomenology.',
    pullQuote: {
      text: 'We must go back to the "things themselves."',
      source: 'Logical Investigations (1900)',
    },
    concepts: [
      { term: 'Intentionality', gloss: 'The principle that consciousness is never an empty box; it is always consciousness OF something.' },
      { term: 'Epoché (Bracketing)', gloss: 'Suspending naive assumptions about objective existence to describe phenomena purely as experienced.' },
      { term: 'Lifeworld (Lebenswelt)', gloss: 'The pre-scientific, shared horizon of everyday lived experience grounding all abstract concepts.' },
    ],
    majorWorks: [
      { title: 'Logical Investigations', year: '1900', sortYear: 1900, significance: 'Launches phenomenology as a rigorous science of lived meaning and sign-consciousness.' },
      { title: 'Ideas Pertaining to a Pure Phenomenology', year: '1913', sortYear: 1913, significance: 'Codifies bracketing and intentional analysis that later shape literary phenomenology.' },
    ],
    influences: [
      { fromId: 'descartes', relation: 'reframes', note: 'Radicalizes Descartes’s turn to consciousness while rejecting his isolated mind-body dualism.' },
      { fromId: 'kant', relation: 'extends', note: 'Investigates the experiential structures through which any world becomes intelligible.' },
    ],
  },
  {
    id: 'dubois',
    catalogueNo: '17',
    name: 'W. E. B. Du Bois',
    lifespan: '1868–1963',
    sortYear: 1903,
    origin: 'Great Barrington / Atlanta / Accra',
    eraId: 'formalism',
    movement: 'African American Critical Theory & Sociology',
    threads: ['race-empire', 'power-history', 'psyche-subject', 'aesthetics-sublime'],
    coreQuestion: 'How does the color line split self-consciousness in two—and how can Black art turn aesthetic beauty into liberation?',
    philosophicalFoundation:
      'Synthesizing Hegelian dialectics, empirical sociology, and Pan-Africanism, Du Bois exposes race not as biological essence but as a global historical hierarchy ("the color line") structuring modern consciousness and capitalism.',
    literaryTheory:
      'In The Souls of Black Folk and "Criteria of Negro Art," Du Bois weaves lyric essay, spirituals, and history together, analyzing "double consciousness" and arguing that all art is political—tasked with truth, beauty, and freedom.',
    pullQuote: {
      text: 'One ever feels his twoness,—an American, a Negro; two souls, two thoughts, two unreconciled strivings.',
      source: 'The Souls of Black Folk (1903)',
    },
    concepts: [
      { term: 'Double Consciousness', gloss: 'The internal split of seeing oneself simultaneously through one’s own eyes and through the contemptuous gaze of a racist world.' },
      { term: 'The Veil', gloss: 'The structural racial barrier that obscures Black humanity from white perception while granting Black observers second-sight.' },
      { term: 'Art as Liberation', gloss: 'Rejecting sterile art-for-art’s-sake in favor of beauty bound to truth and racial justice.' },
    ],
    majorWorks: [
      { title: 'The Souls of Black Folk', year: '1903', sortYear: 1903, significance: 'Masterpiece blending literary criticism, musicology, and race theory to articulate double consciousness.' },
      { title: 'Criteria of Negro Art', year: '1926', sortYear: 1926, significance: 'Landmark manifesto linking aesthetic craft directly to emancipation and cultural self-definition.' },
    ],
    influences: [
      { fromId: 'hegel', relation: 'reframes', note: 'Transforms Hegel’s dialectic of recognition into a lived phenomenology of racialized twoness.' },
      { fromId: 'marx', relation: 'extends', note: 'Expands materialist critique to show how racial caste and global empire underwrite modern capitalism.' },
    ],
  },
  {
    id: 'woolf',
    catalogueNo: '18',
    name: 'Virginia Woolf',
    lifespan: '1882–1941',
    sortYear: 1929,
    origin: 'London',
    eraId: 'formalism',
    movement: 'Modernist Feminist Criticism',
    threads: ['gender-identity', 'aesthetics-sublime', 'power-history'],
    coreQuestion: 'Why did Shakespeare’s hypothetical gifted sister leave no plays—and what material and formal freedoms do women writers need?',
    philosophicalFoundation:
      'Woolf pairs acute materialist awareness (money, privacy, institutional exclusion) with a modernist vision of consciousness as a luminous halo of shifting impressions rather than a rigid linear sequence.',
    literaryTheory:
      'In A Room of One’s Own and "Modern Fiction," Woolf exposes how economic exclusion shaped the literary canon, calls for an "androgynous" creative mind, and pioneers feminist literary history ("we think back through our mothers").',
    pullQuote: {
      text: 'A woman must have money and a room of her own if she is to write fiction.',
      source: 'A Room of One’s Own (1929)',
    },
    concepts: [
      { term: 'Judith Shakespeare', gloss: 'The counterfactual thought experiment demonstrating how patriarchal barriers—not lack of genius—silenced women writers.' },
      { term: 'Material Conditions of Authorship', gloss: 'Connecting literary form and canonical survival directly to property, privacy, and leisure.' },
      { term: 'Thinking Back Through Our Mothers', gloss: 'Recovering a matrilineal tradition of women’s writing erased from male-dominated canons.' },
    ],
    majorWorks: [
      { title: 'Modern Fiction', year: '1919', sortYear: 1919, significance: 'Manifesto urging literature to capture the "myriad impressions" of lived consciousness.' },
      { title: 'A Room of One’s Own', year: '1929', sortYear: 1929, significance: 'Cornerstone of feminist literary criticism linking material independence, voice, and canon formation.' },
      { title: 'Three Guineas', year: '1938', sortYear: 1938, significance: 'Connects patriarchal institutions, war, and exclusion from universities.' },
    ],
    influences: [
      { fromId: 'wollstonecraft', relation: 'extends', note: 'Carries Wollstonecraft’s critique of gendered education into literary history and modernist aesthetics.' },
    ],
  },
  {
    id: 'lukacs',
    catalogueNo: '19',
    name: 'Georg Lukács',
    lifespan: '1885–1971',
    sortYear: 1923,
    origin: 'Budapest',
    eraId: 'formalism',
    movement: 'Western Marxism & Critical Realism',
    threads: ['reality-hyperreality', 'mimesis', 'power-history'],
    coreQuestion: 'How does the novel capture the hidden social totality of an era—and why does realism matter politically?',
    philosophicalFoundation:
      'Lukács combines Hegel’s concept of totality with Marx’s theory of commodity fetishism to diagnose "reification": how capitalism makes living human relations appear as frozen, natural things.',
    literaryTheory:
      'Lukács champions critical realism (Balzac, Tolstoy, Thomas Mann) over fragmented modernism, arguing that great realist novels create "typical" characters whose personal dramas lay bare the deep historical contradictions of society.',
    pullQuote: {
      text: 'The novel is the epic of a world that has been abandoned by God.',
      source: 'The Theory of the Novel (1916)',
    },
    concepts: [
      { term: 'Reification', gloss: 'The capitalist distortion in which social relations among people are experienced as static relations among objects.' },
      { term: 'Social Totality & Realism', gloss: 'Narrative art that connects private psychology to the wider historical forces shaping society.' },
      { term: 'The Typical Character', gloss: 'A vivid individual figure in fiction who crystallizes the defining contradictions of their historical moment.' },
    ],
    majorWorks: [
      { title: 'The Theory of the Novel', year: '1916', sortYear: 1916, significance: 'Classic historico-philosophical account of the novel as the form of modern homelessness.' },
      { title: 'History and Class Consciousness', year: '1923', sortYear: 1923, significance: 'Defines reification and sparks the entire tradition of Western Marxism.' },
      { title: 'The Historical Novel', year: '1937', sortYear: 1937, significance: 'Traces how nineteenth-century fiction made historical change felt in everyday life.' },
    ],
    influences: [
      { fromId: 'hegel', relation: 'extends', note: 'Adapts Hegelian totality and historical genres to the study of the modern novel.' },
      { fromId: 'marx', relation: 'extends', note: 'Develops commodity fetishism into a full theory of reification and literary realism.' },
    ],
  },
  {
    id: 'heidegger',
    catalogueNo: '21',
    name: 'Martin Heidegger',
    lifespan: '1889–1976',
    sortYear: 1927,
    origin: 'Meßkirch / Freiburg',
    eraId: 'formalism',
    movement: 'Hermeneutic Phenomenology & Ontology',
    threads: ['reality-hyperreality', 'reader-play', 'aesthetics-sublime'],
    coreQuestion: 'How does poetry open a clearing where Being and truth disclose themselves rather than merely representing objects?',
    philosophicalFoundation:
      'Breaking from Cartesian subjects gazing at detached objects, Heidegger analyzes Dasein (human being-in-the-world) and redefines truth as aletheia—an event of unconcealment rather than mere factual correspondence.',
    literaryTheory:
      'In "The Origin of the Work of Art," Heidegger argues that a painting or poem does not copy an already-finished reality; it sets up a "world" and lets the stubborn materiality of "earth" shine forth, calling language "the house of Being."',
    pullQuote: {
      text: 'Language is the house of Being. In its home human beings dwell.',
      source: 'Letter on Humanism (1947)',
    },
    concepts: [
      { term: 'Being-in-the-World (Dasein)', gloss: 'Human existence understood as always already immersed in practical, linguistic, and temporal meaning.' },
      { term: 'Aletheia (Unconcealment)', gloss: 'Truth experienced as a poetic clearing or disclosure rather than a static match between word and thing.' },
      { term: 'World vs. Earth', gloss: 'The creative tension in art between intelligible cultural meaning (world) and resistant material presence (earth).' },
    ],
    majorWorks: [
      { title: 'Being and Time', year: '1927', sortYear: 1927, significance: 'Reorients modern philosophy around temporality, interpretation, and lived existence.' },
      { title: 'The Origin of the Work of Art', year: '1935', sortYear: 1935, significance: 'Argues that art founds truth and historical worlds rather than passively imitating them.' },
    ],
    influences: [
      { fromId: 'husserl', relation: 'reframes', note: 'Shifts Husserl’s transcendental consciousness into historically situated, linguistic Being-in-the-world.' },
      { fromId: 'nietzsche', relation: 'reframes', note: 'Engages Nietzsche’s critique of Western metaphysics to ask what truth means after Platonism.' },
    ],
  },
  {
    id: 'wittgenstein',
    catalogueNo: '22',
    name: 'Ludwig Wittgenstein',
    lifespan: '1889–1951',
    sortYear: 1953,
    origin: 'Vienna / Cambridge',
    eraId: 'formalism',
    movement: 'Philosophy of Language & Ordinary Use',
    threads: ['reality-hyperreality', 'form-sign', 'reader-play'],
    coreQuestion: 'Does language picture a fixed logical reality, or do our shifting "language-games" constitute the very forms of life we inhabit?',
    philosophicalFoundation:
      'Wittgenstein lived two philosophical lives: his early Tractatus treated language as a logical picture of facts, while his later Philosophical Investigations dismantled that view—showing that meaning lives in shared social practice.',
    literaryTheory:
      'Wittgenstein’s "language-games," "family resemblances," and "seeing-as" revolutionized aesthetics and literary genre theory—proving that categories like "literature" or "tragedy" share overlapping kinships rather than one rigid essence.',
    pullQuote: {
      text: 'The limits of my language mean the limits of my world.',
      source: 'Tractatus Logico-Philosophicus (1921)',
    },
    concepts: [
      { term: 'Language-Games', gloss: 'Rule-governed social practices—praying, joking, storytelling, reporting—within which words gain meaning.' },
      { term: 'Family Resemblance', gloss: 'Why genres and concepts hold together through overlapping threads rather than one essential trait.' },
      { term: 'Seeing-As (Aspect Perception)', gloss: 'How the exact same mark or sentence shifts reality when perceived under a different interpretive aspect.' },
    ],
    majorWorks: [
      { title: 'Tractatus Logico-Philosophicus', year: '1921', sortYear: 1921, significance: 'Explores the logical boundaries of language, representation, and what must be passed over in silence.' },
      { title: 'Philosophical Investigations', year: '1953', sortYear: 1953, significance: 'Grounds meaning, truth, and reality in shared ordinary language-games and forms of life.' },
    ],
    influences: [
      { fromId: 'saussure', relation: 'reframes', note: 'Moves beyond abstract sign systems to anchor linguistic meaning in living, communal use.' },
    ],
  },
  {
    id: 'auerbach',
    catalogueNo: '23',
    name: 'Erich Auerbach',
    lifespan: '1892–1957',
    sortYear: 1946,
    origin: 'Berlin / Istanbul / New Haven',
    eraId: 'critical-theory',
    movement: 'Philology & Comparative World Literature',
    threads: ['reality-hyperreality', 'mimesis', 'world-translation'],
    coreQuestion: 'How did Western literature gradually learn to treat ordinary, everyday human lives with tragic seriousness?',
    philosophicalFoundation:
      'Writing in exile in Istanbul during World War II without a research library, Auerbach practiced "historical philology"—reading tiny stylistic passages as windows onto an entire civilization’s sense of reality.',
    literaryTheory:
      'In Mimesis, Auerbach contrasts Homeric foreground clarity with Biblical shadowed depth, traces the breakdown of classical "high" and "low" style separations, and calls for a post-national "philology of world literature."',
    pullQuote: {
      text: 'Our philological home is the earth: it can no longer be the nation.',
      source: 'Philology and Weltliteratur (1952)',
    },
    concepts: [
      { term: 'Stylistic Separation & Mixture', gloss: 'How breaking the classical rule that ordinary people belong only in comedy invented modern realism.' },
      { term: 'Figura', gloss: 'Typological reading in which historical events remain concrete while foreshadowing later fulfillment.' },
      { term: 'Ansatzpunkt (Point of Departure)', gloss: 'Using a single concrete textual detail to unlock a sweeping cultural history.' },
    ],
    majorWorks: [
      { title: 'Mimesis: The Representation of Reality in Western Literature', year: '1946', sortYear: 1946, significance: 'Monumental close-reading history of literary reality from Homer to Virginia Woolf.' },
      { title: 'Philology and Weltliteratur', year: '1952', sortYear: 1952, significance: 'Urges comparative scholars to preserve cultural diversity amid global standardization.' },
    ],
    influences: [
      { fromId: 'goethe', relation: 'extends', note: 'Renews Goethe’s vision of Weltliteratur for a fractured postwar world.' },
      { fromId: 'aristotle', relation: 'reframes', note: 'Turns mimesis from a static philosophical rule into an evolving historical history of literary style.' },
    ],
  },
  {
    id: 'gadamer',
    catalogueNo: '27',
    name: 'Hans-Georg Gadamer',
    lifespan: '1900–2002',
    sortYear: 1960,
    origin: 'Marburg / Heidelberg',
    eraId: 'critical-theory',
    movement: 'Philosophical Hermeneutics',
    threads: ['reader-play', 'ethics-value', 'reality-hyperreality'],
    coreQuestion: 'Can we ever strip away our own historical standpoint when reading—or is understanding a dialogue between past and present horizons?',
    philosophicalFoundation:
      'Extending Heidegger’s ontology of understanding, Gadamer argues against Enlightenment fantasies of "pure objectivity": our historical pre-understandings ("prejudices") are the very opening through which a text can speak to us.',
    literaryTheory:
      'In Truth and Method, Gadamer depicts reading as a living conversation ("play") resulting in a "fusion of horizons"—where neither the author’s original intent nor the reader’s bias dominates, and truth emerges in the encounter.',
    pullQuote: {
      text: 'Being that can be understood is language.',
      source: 'Truth and Method (1960)',
    },
    concepts: [
      { term: 'Fusion of Horizons', gloss: 'Understanding happens when the historical horizon of the text and the present horizon of the reader interpenetrate.' },
      { term: 'Hermeneutic Circle', gloss: 'We understand parts of a text only through a sense of the whole, and revise the whole through every part.' },
      { term: 'Effective History', gloss: 'A text arrives already shaped by the accumulated history of how past generations read it.' },
    ],
    majorWorks: [
      { title: 'Truth and Method', year: '1960', sortYear: 1960, significance: 'Masterwork of philosophical hermeneutics defending humanistic truth beyond scientific method.' },
    ],
    influences: [
      { fromId: 'heidegger', relation: 'extends', note: 'Develops Heidegger’s Being-in-the-world into a systematic philosophy of textual interpretation and dialogue.' },
    ],
  },
  {
    id: 'levinas',
    catalogueNo: '29',
    name: 'Emmanuel Levinas',
    lifespan: '1906–1995',
    sortYear: 1961,
    origin: 'Kaunas / Paris',
    eraId: 'critical-theory',
    movement: 'Ethics of Alterity',
    threads: ['ethics-value', 'psyche-subject'],
    coreQuestion: 'Before we try to master or categorize a text or person, what infinite ethical demand does the face of the Other place upon us?',
    philosophicalFoundation:
      'Haunted by the Holocaust, Levinas overturns Western philosophy’s obsession with knowledge and totality, declaring ethics—"responsibility for the Other"—to be "first philosophy" prior to ontology or self-interest.',
    literaryTheory:
      'Levinas distinguishes the frozen, already-mastered "Said" (le Dit) from the living, vulnerable address of the "Saying" (le Dire), inspiring ethical literary criticism that listens for irreducible alterity rather than reducing texts to familiar themes.',
    pullQuote: {
      text: 'The face speaks to me and thereby invites me to a relation incommensurate with a power exercised.',
      source: 'Totality and Infinity (1961)',
    },
    concepts: [
      { term: 'Face of the Other', gloss: 'The ethical encounter with another person whose irreducible singularity forbids violence or total comprehension.' },
      { term: 'The Saying vs. The Said', gloss: 'The contrast between living ethical exposure in speech (Saying) and fixed propositional statements (Said).' },
    ],
    majorWorks: [
      { title: 'Totality and Infinity', year: '1961', sortYear: 1961, significance: 'Challenges Western philosophies of totality with an ethics grounded in infinite responsibility.' },
      { title: 'Otherwise than Being', year: '1974', sortYear: 1974, significance: 'Reframes language itself as ethical vulnerability and address to the Other.' },
    ],
    influences: [
      { fromId: 'husserl', relation: 'reframes', note: 'Uses phenomenological attention to describe an encounter that shatters the ego’s mastery.' },
      { fromId: 'heidegger', relation: 'ruptures', note: 'Rejects Heidegger’s primacy of Being in favor of ethics as first philosophy.' },
    ],
  },
  {
    id: 'carson',
    catalogueNo: '30',
    name: 'Rachel Carson',
    lifespan: '1907–1964',
    sortYear: 1962,
    origin: 'Springdale, Pennsylvania',
    eraId: 'critical-theory',
    movement: 'Foundational Ecocriticism & Ecological Writing',
    threads: ['nature-ecology', 'ethics-value'],
    coreQuestion: 'How can literary narrative make invisible ecological violence felt—and restore wonder for a living more-than-human world?',
    philosophicalFoundation:
      'A marine biologist and lyric prose stylist, Carson shattered the postwar fantasy of human "control of nature," revealing humanity as an intimate biological participant inside fragile, interconnected ecological webs.',
    literaryTheory:
      'Opening Silent Spring with "A Fable for Tomorrow," Carson fused pastoral allegory, Gothic apocalypse, and scientific rigor—providing ecocriticism with its foundational model of how environmental storytelling reshapes public reality.',
    pullQuote: {
      text: 'In nature nothing exists alone.',
      source: 'Silent Spring (1962)',
    },
    concepts: [
      { term: 'Toxic Pastoral', gloss: 'Turning idyllic American nature writing upside down to reveal invisible chemical contamination.' },
      { term: 'Ecological Interdependence', gloss: 'Understanding human bodies and language as porous participants in planetary ecosystems.' },
    ],
    majorWorks: [
      { title: 'The Sea Around Us', year: '1951', sortYear: 1951, significance: 'Lyric nonfiction decentering terrestrial human history within deep oceanic time.' },
      { title: 'Silent Spring', year: '1962', sortYear: 1962, significance: 'Catalyzed modern environmentalism and became the ur-text of literary ecocriticism.' },
    ],
    influences: [
      { fromId: 'aristotle', relation: 'reframes', note: 'Brings empirical natural observation into urgent moral fable and public persuasion.' },
    ],
  },
  {
    id: 'beauvoir',
    catalogueNo: '31',
    name: 'Simone de Beauvoir',
    lifespan: '1908–1986',
    sortYear: 1949,
    origin: 'Paris',
    eraId: 'critical-theory',
    movement: 'Existentialist Feminism',
    threads: ['gender-identity', 'psyche-subject', 'ethics-value'],
    coreQuestion: 'How has literature cast man as the universal Subject and woman as the eternal, mythic "Other"—and how is womanhood made rather than born?',
    philosophicalFoundation:
      'Transforming Sartrean existentialism and Hegelian recognition, Beauvoir proves that freedom is never abstractly equal: patriarchal institutions and myths confine women to immanence while reserving transcendence for men.',
    literaryTheory:
      'In The Second Sex, Beauvoir performs groundbreaking ideological readings of Stendhal, Lawrence, Breton, and Montherlant, exposing how male literary myths—muse, temptress, mother, nature—substitute fantasy for women’s lived subjectivity.',
    pullQuote: {
      text: 'One is not born, but rather becomes, a woman.',
      source: 'The Second Sex (1949)',
    },
    concepts: [
      { term: 'Woman as the Other', gloss: 'How patriarchal culture defines man as the default human Subject and woman as relative difference.' },
      { term: 'Immanence vs. Transcendence', gloss: 'The tension between repetitive socially imposed maintenance and active, self-creating freedom.' },
      { term: 'Literary Myth of the Eternal Feminine', gloss: 'Deconstructing idealized or demonized female archetypes in canonical literature.' },
    ],
    majorWorks: [
      { title: 'The Ethics of Ambiguity', year: '1947', sortYear: 1947, significance: 'Grounds existential freedom in mutual recognition and responsibility for others’ liberation.' },
      { title: 'The Second Sex', year: '1949', sortYear: 1949, significance: 'Monumental foundation of modern feminist philosophy and literary myth-criticism.' },
    ],
    influences: [
      { fromId: 'hegel', relation: 'reframes', note: 'Applies the master-slave dialectic to gendered asymmetry where reciprocity has been denied.' },
      { fromId: 'sartre', relation: 'reframes', note: 'Corrects Sartre’s radical freedom by showing how embodied situation and gender constrain agency.' },
      { fromId: 'woolf', relation: 'extends', note: 'Systematizes Woolf’s material and cultural observations into an existential ontology of gender.' },
    ],
  },
  {
    id: 'mcluhan',
    catalogueNo: '32',
    name: 'Marshall McLuhan',
    lifespan: '1911–1980',
    sortYear: 1964,
    origin: 'Edmonton / Toronto',
    eraId: 'critical-theory',
    movement: 'Media Ecology & Communication Theory',
    threads: ['body-media', 'reality-hyperreality', 'form-sign'],
    coreQuestion: 'How do writing, print, television, and electronic networks reorganize human perception far more deeply than the messages they carry?',
    philosophicalFoundation:
      'Trained as a literary scholar of Joyce and Nashe, McLuhan treats media technologies as "extensions of man"—sensory prosthetics that silently recalibrate our ratios of sight, sound, time, and collective consciousness.',
    literaryTheory:
      'Coined "the medium is the message" and "the global village," showing how movable type created linear individualism and national canons, whereas electronic media revive simultaneous, acoustic, mythic participation.',
    pullQuote: {
      text: 'The medium is the message.',
      source: 'Understanding Media (1964)',
    },
    concepts: [
      { term: 'The Medium Is the Message', gloss: 'The structural scale and sensory pace of a medium transform society more profoundly than its surface content.' },
      { term: 'Hot vs. Cool Media', gloss: 'High-definition media requiring low participation (print, film) versus low-definition media demanding active completion.' },
      { term: 'Gutenberg Galaxy', gloss: 'How print culture reshaped Western consciousness around linearity, privacy, and visual uniformity.' },
    ],
    majorWorks: [
      { title: 'The Gutenberg Galaxy', year: '1962', sortYear: 1962, significance: 'Traces how typography forged modern literary subjectivity and nationalism.' },
      { title: 'Understanding Media', year: '1964', sortYear: 1964, significance: 'Foundational text of media ecology showing technologies as sensory environments.' },
    ],
    influences: [
      { fromId: 'benjamin', relation: 'extends', note: 'Expands Benjamin’s analysis of mechanical reproduction into a sweeping ecology of all media technologies.' },
    ],
  },
  {
    id: 'frye',
    catalogueNo: '33',
    name: 'Northrop Frye',
    lifespan: '1912–1991',
    sortYear: 1957,
    origin: 'Sherbrooke / Toronto',
    eraId: 'critical-theory',
    movement: 'Archetypal & Myth Criticism',
    threads: ['psyche-subject', 'form-sign'],
    coreQuestion: 'Does all of literature form one vast interconnected order of words built from recurring myths, seasons, and archetypes?',
    philosophicalFoundation:
      'Inspired by William Blake and Jungian symbolism, Frye treats literature not as an imitation of external nature but as an autonomous imaginative universe governed by deep structural myths.',
    literaryTheory:
      'In Anatomy of Criticism, Frye maps the four great narrative mythoi—Comedy (spring), Romance (summer), Tragedy (autumn), and Irony/Satire (winter)—offering a unifying poetic grammar before structuralism swept North America.',
    pullQuote: {
      text: 'Poetry can only be made out of other poems; novels out of other novels.',
      source: 'Anatomy of Criticism (1957)',
    },
    concepts: [
      { term: 'Four Mythoi (Seasonal Modes)', gloss: 'Mapping Comedy, Romance, Tragedy, and Irony as recurring archetypal phases of the imaginative year.' },
      { term: 'Order of Words', gloss: 'Viewing literature as a self-contained intertextual ecosystem rather than isolated biographies.' },
    ],
    majorWorks: [
      { title: 'Fearful Symmetry', year: '1947', sortYear: 1947, significance: 'Decodes William Blake’s prophetic mythology and launches Frye’s archetypal method.' },
      { title: 'Anatomy of Criticism', year: '1957', sortYear: 1957, significance: 'Landmark systematic taxonomy of literary modes, symbols, myths, and genres.' },
    ],
    influences: [
      { fromId: 'aristotle', relation: 'extends', note: 'Modernizes Aristotelian poetics into a comprehensive taxonomy of modes and narrative archetypes.' },
      { fromId: 'freud', relation: 'reframes', note: 'Replaces individual neurotic biography with collective mythic archetypes.' },
    ],
  },
  {
    id: 'dolezel',
    catalogueNo: '35',
    name: 'Lubomír Doležel',
    lifespan: '1922–2017',
    sortYear: 1998,
    origin: 'Lesnice / Prague / Toronto',
    eraId: 'poststructuralism',
    movement: 'Possible Worlds Theory & Fictional Semantics',
    threads: ['reality-hyperreality', 'form-sign', 'mimesis'],
    coreQuestion: 'How do fictional texts construct autonomous possible worlds with their own laws, gaps, and conditions of truth?',
    philosophicalFoundation:
      'Bridging Prague School structuralism and modal logic (Leibniz, Kripke, Goodman), Doležel rejects the idea that fiction is a flawed imitation of one single real world, treating reality instead as a constellation of possible worlds.',
    literaryTheory:
      'In Heterocosmica, Doležel explains how literary speech acts possess "authentication force": a narrator’s sentences do not describe a preexisting realm—they call a complete fictional heterocosm into being, complete with deliberate ontological gaps.',
    pullQuote: {
      text: 'Fictional worlds are possible worlds constructed by the creative activity of the human mind and language.',
      source: 'Heterocosmica (1998)',
    },
    concepts: [
      { term: 'Heterocosm (Fictional World)', gloss: 'An autonomous, constructed possible world with its own internal physics, norms, and truth conditions.' },
      { term: 'Authentication Force', gloss: 'The performative power of authoritative narrative statements to make fictional facts true within a storyworld.' },
      { term: 'Ontological Incompleteness', gloss: 'Unlike the actual world, fictional worlds contain strategic gaps that readers cannot empirically fill.' },
    ],
    majorWorks: [
      { title: 'Heterocosmica: Fiction and Possible Worlds', year: '1998', sortYear: 1998, significance: 'Definitive treatise on possible-worlds narratology and fictional semantics.' },
      { title: 'Possible Worlds of Fiction and History', year: '2010', sortYear: 2010, significance: 'Contrasts the epistemic rules of historical reconstruction with fictional worldmaking.' },
    ],
    influences: [
      { fromId: 'aristotle', relation: 'reframes', note: 'Expands Aristotle’s realm of "what might happen" into formal possible-worlds semantics.' },
      { fromId: 'shklovsky', relation: 'extends', note: 'Carries Central European formalist rigor into the logic of fictional world-construction.' },
    ],
  },
  {
    id: 'fanon',
    catalogueNo: '36',
    name: 'Frantz Fanon',
    lifespan: '1925–1961',
    sortYear: 1952,
    origin: 'Martinique / Lyon / Algiers',
    eraId: 'poststructuralism',
    movement: 'Anticolonial Psychiatry & Liberation Theory',
    threads: ['race-empire', 'psyche-subject', 'power-history'],
    coreQuestion: 'How does colonial domination invade the colonized psyche, language, and body—and what does genuine decolonization demand?',
    philosophicalFoundation:
      'A psychiatrist, revolutionary, and phenomenologist, Fanon fuses Marxism, psychoanalysis, and existentialism to expose racism as an epidermic and linguistic violence that alienates both colonized and colonizer.',
    literaryTheory:
      'Analyzing colonial novels, folktales, and the act of speaking the colonizer’s tongue ("to speak a language is to take on a world"), Fanon charts three phases of colonized literature culminating in a combative, national culture of liberation.',
    pullQuote: {
      text: 'To speak a language is to take on a world, a culture.',
      source: 'Black Skin, White Masks (1952)',
    },
    concepts: [
      { term: 'Epidermalization of Inferiority', gloss: 'How colonial visual culture and discourse force racialized subjects to internalize alienating gaze.' },
      { term: 'Zone of Nonbeing', gloss: 'The violent ontological exclusion beneath the human that colonialism imposes on colonized peoples.' },
      { term: 'Literature of Combat', gloss: 'Writing that moves past mimicking European norms to awaken new collective consciousness.' },
    ],
    majorWorks: [
      { title: 'Black Skin, White Masks', year: '1952', sortYear: 1952, significance: 'Piercing psycho-existential study of race, language, desire, and colonial alienation.' },
      { title: 'The Wretched of the Earth', year: '1961', sortYear: 1961, significance: 'Foundational manifesto of anticolonial struggle, national culture, and psychological decolonization.' },
    ],
    influences: [
      { fromId: 'dubois', relation: 'extends', note: 'Deepens Du Bois’s double consciousness into an urgent colonial psychiatry of the racial gaze.' },
      { fromId: 'sartre', relation: 'reframes', note: 'Confronts existential humanism with the violent racial limits of European universalism.' },
      { fromId: 'freud', relation: 'reframes', note: 'Insists that colonial neurosis stems from political and racial history, not merely private Oedipal family drama.' },
    ],
  },
  {
    id: 'iser',
    catalogueNo: '37',
    name: 'Wolfgang Iser',
    lifespan: '1926–2007',
    sortYear: 1978,
    origin: 'Marienberg / Konstanz',
    eraId: 'poststructuralism',
    movement: 'Constance School Reception Theory',
    threads: ['reader-play', 'form-sign'],
    coreQuestion: 'If a printed text is only a skeleton of words, how does the reader’s imagination assemble its living meaning?',
    philosophicalFoundation:
      'Drawing on Husserlian phenomenology and Roman Ingarden, Iser treats the literary work as neither the text alone nor the reader’s whim alone, but a dynamic virtual event unfolding between them.',
    literaryTheory:
      'Iser introduces the "implied reader" and textual "blanks" (Leerstellen): precisely what a novel leaves unsaid provokes the reader to project hypotheses, revise expectations, and experience self-transformation through reading.',
    pullQuote: {
      text: 'The convergence of text and reader brings the literary work into existence.',
      source: 'The Implied Reader (1974)',
    },
    concepts: [
      { term: 'Implied Reader', gloss: 'The network of response-inviting structures embedded inside a text that guides active participation.' },
      { term: 'Textual Blanks (Gaps)', gloss: 'Strategic omissions between scenes and perspectives that trigger the reader’s imaginative synthesis.' },
      { term: 'Wandering Viewpoint', gloss: 'The moving lens of reading that continuously revises memory in light of each new sentence.' },
    ],
    majorWorks: [
      { title: 'The Implied Reader', year: '1974', sortYear: 1974, significance: 'Traces how English novels from Bunyan to Beckett choreograph reader participation.' },
      { title: 'The Act of Reading', year: '1978', sortYear: 1978, significance: 'Systematic phenomenological theory of aesthetic response and reception.' },
    ],
    influences: [
      { fromId: 'husserl', relation: 'extends', note: 'Applies phenomenological intentionality and time-consciousness to the sentence-by-sentence act of reading.' },
      { fromId: 'gadamer', relation: 'extends', note: 'Translates hermeneutic dialogue into concrete narrative mechanics of gaps and anticipation.' },
    ],
  },
  {
    id: 'baudrillard',
    catalogueNo: '39',
    name: 'Jean Baudrillard',
    lifespan: '1929–2007',
    sortYear: 1981,
    origin: 'Reims / Paris',
    eraId: 'poststructuralism',
    movement: 'Postmodern Media Theory & Hyperreality',
    threads: ['reality-hyperreality', 'body-media', 'mimesis'],
    coreQuestion: 'What happens when signs, screens, and simulations no longer copy reality—but precede and replace it entirely?',
    philosophicalFoundation:
      'Moving beyond Marxist production and Saussurean signs, Baudrillard argues that late consumer and media capitalism operates through sign-value and simulation, severing images from any stable physical original.',
    literaryTheory:
      'Baudrillard’s "precession of simulacra" (borrowing Borges’s fable of a map as large as the empire) became the indispensable diagnostic lens for postmodern fiction, media saturation, virtual worlds, and today’s synthetic AI imagery.',
    pullQuote: {
      text: 'The territory no longer precedes the map, nor does it survive it. It is nevertheless the map that precedes the territory.',
      source: 'Simulacra and Simulation (1981)',
    },
    concepts: [
      { term: 'Simulacrum', gloss: 'A copy without an original—an image that bears no relation to any underlying physical reality.' },
      { term: 'Hyperreality', gloss: 'A mediated condition in which simulated models feel more vivid, coherent, and compelling than lived reality.' },
      { term: 'Precession of Simulacra', gloss: 'When models and media templates generate the very reality they claim merely to report.' },
    ],
    majorWorks: [
      { title: 'Simulacra and Simulation', year: '1981', sortYear: 1981, significance: 'Defines the four orders of the image culminating in pure simulation and hyperreality.' },
      { title: 'The Gulf War Did Not Take Place', year: '1991', sortYear: 1991, significance: 'Provocative critique of televised real-time spectacle replacing lived war experience.' },
    ],
    influences: [
      { fromId: 'plato', relation: 'ruptures', note: 'Pushes Plato’s anxiety over deceptive copies to a crisis where the "original" vanishes altogether.' },
      { fromId: 'mcluhan', relation: 'extends', note: 'Radicalizes "the medium is the message" into the implosion of meaning inside mass simulation.' },
      { fromId: 'barthes', relation: 'extends', note: 'Expands Barthes’s semiotic mythologies into a total media-generated hyperreality.' },
    ],
  },
  {
    id: 'genette',
    catalogueNo: '40',
    name: 'Gérard Genette',
    lifespan: '1930–2018',
    sortYear: 1972,
    origin: 'Paris',
    eraId: 'poststructuralism',
    movement: 'Structuralist Narratology',
    threads: ['form-sign', 'reader-play'],
    coreQuestion: 'What exact structural machinery—time, voice, perspective, and framing—turns raw events into a literary narrative?',
    philosophicalFoundation:
      'An architect of French structuralist poetics, Genette replaces impressionistic talk of "point of view" with razor-sharp analytical distinctions separating who sees from who speaks, and what happens from how it is sequenced.',
    literaryTheory:
      'Through Proust’s In Search of Lost Time, Genette built the universal vocabulary of modern narratology—focalization, analepsis/prolepsis, diegesis, and paratexts (titles, covers, prefaces)—still used across literature, cinema, and game studies.',
    pullQuote: {
      text: 'We must distinguish between the question "Who sees?" and the question "Who speaks?"',
      source: 'Narrative Discourse (1972)',
    },
    concepts: [
      { term: 'Focalization', gloss: 'The perceptual lens filtering story information, strictly separated from the narrator’s grammatical voice.' },
      { term: 'Paratext', gloss: 'Thresholds around a book—titles, epigraphs, covers, footnotes—that mediate how readers enter the text.' },
      { term: 'Order, Duration & Frequency', gloss: 'The temporal toolkit (flashback, foreshadowing, ellipsis, pause) by which discourse reshapes story time.' },
    ],
    majorWorks: [
      { title: 'Narrative Discourse: An Essay in Method', year: '1972', sortYear: 1972, significance: 'Foundational blueprint of modern narratology built through close analysis of Proust.' },
      { title: 'Paratexts: Thresholds of Interpretation', year: '1987', sortYear: 1987, significance: 'Reveals how editorial frames, titles, and blurbs actively govern textual meaning.' },
    ],
    influences: [
      { fromId: 'saussure', relation: 'extends', note: 'Applies structural linguistic precision to the grammar of extended narrative.' },
      { fromId: 'shklovsky', relation: 'extends', note: 'Refines the Russian Formalist split between fabula and syuzhet into a full taxonomy.' },
    ],
  },
  {
    id: 'hall',
    catalogueNo: '42',
    name: 'Stuart Hall',
    lifespan: '1932–2014',
    sortYear: 1973,
    origin: 'Kingston, Jamaica / Birmingham / London',
    eraId: 'poststructuralism',
    movement: 'Birmingham Cultural Studies & Representation Theory',
    threads: ['race-empire', 'power-history', 'body-media'],
    coreQuestion: 'Are audiences passive receivers of media ideology, or do they negotiate and resist how race, class, and nation are encoded?',
    philosophicalFoundation:
      'A Jamaican-born architect of British Cultural Studies, Hall fused Antonio Gramsci’s hegemony with semiotics to show that culture is never a passive mirror of economics—it is the primary battlefield where consent and identity are fought.',
    literaryTheory:
      'Hall’s "Encoding/Decoding" model transformed literary and media criticism by distinguishing dominant, negotiated, and oppositional readings, while his essays on diaspora showed cultural identity as ongoing "becoming" rather than fixed origin.',
    pullQuote: {
      text: 'Cultural identity is a matter of "becoming" as well as of "being."',
      source: 'Cultural Identity and Diaspora (1990)',
    },
    concepts: [
      { term: 'Encoding / Decoding', gloss: 'How media producers embed preferred ideologies while audiences interpret them dominantly, negotiably, or oppositionally.' },
      { term: 'Articulation & Hegemony', gloss: 'How cultural meanings and political alliances are contingently linked—and can always be unlinked and remade.' },
      { term: 'Diasporic Identity', gloss: 'Identity forged through displacement, hybridity, and history rather than timeless purity.' },
    ],
    majorWorks: [
      { title: 'Encoding and Decoding in the Television Discourse', year: '1973', sortYear: 1973, significance: 'Cornerstone essay empowering active, oppositional audience interpretation.' },
      { title: 'Cultural Identity and Diaspora', year: '1990', sortYear: 1990, significance: 'Redefines Black Caribbean and postcolonial identity through dynamic representation.' },
      { title: 'Representation: Cultural Representations and Signifying Practices', year: '1997', sortYear: 1997, significance: 'Essential synthesis of semiotics, discourse, and the politics of racialized imagery.' },
    ],
    influences: [
      { fromId: 'marx', relation: 'reframes', note: 'Rejects rigid economic determinism to treat culture and representation as decisive sites of struggle.' },
      { fromId: 'barthes', relation: 'extends', note: 'Connects semiotic myth-analysis to British working-class and postcolonial media publics.' },
      { fromId: 'fanon', relation: 'extends', note: 'Carries Fanon’s politics of racial representation into diaspora and mass media studies.' },
    ],
  },
  {
    id: 'cixous',
    catalogueNo: '44',
    name: 'Hélène Cixous',
    lifespan: 'b. 1937',
    sortYear: 1975,
    origin: 'Oran, Algeria / Paris',
    eraId: 'contemporary',
    movement: 'French Feminist Theory & Écriture Féminine',
    threads: ['gender-identity', 'psyche-subject', 'form-sign'],
    coreQuestion: 'If Western language is structured by patriarchal binaries, what happens when women write through the body and dismantle the rules?',
    philosophicalFoundation:
      'Born in French colonial Algeria and working alongside Derrida, Cixous exposes how Western thought stacks hierarchical pairs—active/passive, sun/moon, logos/pathos—always pinning the repressed side onto "woman."',
    literaryTheory:
      'In "The Laugh of the Medusa," Cixous calls for écriture féminine: fluid, rhythmic, polyphonic, embodied writing ("white ink") that laughs Medusa out of her monstrous patriarchal frame and ruptures linear phallogocentrism.',
    pullQuote: {
      text: 'You only have to look at the Medusa straight on to see her. And she’s not deadly. She’s beautiful and she’s laughing.',
      source: 'The Laugh of the Medusa (1975)',
    },
    concepts: [
      { term: 'Écriture Féminine', gloss: 'Experimental, rhythmic, non-linear writing that escapes phallogocentric mastery and binary logic.' },
      { term: 'Phallogocentrism', gloss: 'The interlocking privilege of masculine authority (phallus) and fixed singular truth (logos) in Western discourse.' },
      { term: 'Bisexual Writing', gloss: 'Refusing rigid gender confinement so writing stays open to multiplicity and difference.' },
    ],
    majorWorks: [
      { title: 'The Laugh of the Medusa', year: '1975', sortYear: 1975, significance: 'Electrifying feminist manifesto reclaiming voice, body, and mythic subversion.' },
      { title: 'The Newly Born Woman (with Catherine Clément)', year: '1975', sortYear: 1975, significance: 'Maps patriarchal binary oppositions and celebratory counter-poetics.' },
    ],
    influences: [
      { fromId: 'derrida', relation: 'extends', note: 'Brings deconstruction of hierarchical binaries directly into embodied feminist poetics.' },
      { fromId: 'lacan', relation: 'ruptures', note: 'Challenges the phallic Symbolic order by inventing disruptive, polyphonic language.' },
      { fromId: 'beauvoir', relation: 'reframes', note: 'Moves from existential equality to celebrating radical linguistic and bodily difference.' },
    ],
  },
  {
    id: 'ngugi',
    catalogueNo: '45',
    name: 'Ngũgĩ wa Thiong’o',
    lifespan: 'b. 1938',
    sortYear: 1986,
    origin: 'Kamiriithu, Kenya / Irvine',
    eraId: 'contemporary',
    movement: 'African Decolonial Criticism & Translation Theory',
    threads: ['race-empire', 'world-translation', 'power-history'],
    coreQuestion: 'Can a colonized culture truly free its imagination while still writing in the language of its former empire?',
    philosophicalFoundation:
      'Ngũgĩ argues that colonial education inflicted a "cultural bomb" far more lasting than military conquest—severing African children from their mother tongues, oral histories, and collective memory.',
    literaryTheory:
      'After famously renouncing English to write fiction and theater in Gĩkũyũ (and translating it himself), Ngũgĩ championed the "abolition of the English department" in favor of comparative, globalectical literature where translation acts as the common language of languages.',
    pullQuote: {
      text: 'Language carries culture, and culture carries, particularly through orature and literature, the entire body of values by which we come to perceive ourselves.',
      source: 'Decolonising the Mind (1986)',
    },
    concepts: [
      { term: 'Decolonising the Mind', gloss: 'Reclaiming indigenous mother tongues and oral traditions to heal epistemic alienation.' },
      { term: 'Orature', gloss: 'Recognizing oral performance, song, and storytelling as a rich, sovereign literary system equal to print.' },
      { term: 'Globalectics', gloss: 'Reading world literature non-hierarchically so any center on the globe can illuminate the whole.' },
    ],
    majorWorks: [
      { title: 'Decolonising the Mind: The Politics of Language in African Literature', year: '1986', sortYear: 1986, significance: 'Landmark manifesto on imperial language politics and literary sovereignty.' },
      { title: 'Globalectics: Theory and the Politics of Knowing', year: '2012', sortYear: 2012, significance: 'Reimagines world literature and translation beyond Eurocentric hierarchies.' },
    ],
    influences: [
      { fromId: 'fanon', relation: 'extends', note: 'Translates Fanon’s call for decolonized national culture into concrete linguistic and literary practice.' },
      { fromId: 'goethe', relation: 'reframes', note: 'Decenters Eurocentric Weltliteratur into a planetary, non-hierarchical "globalectics."' },
    ],
  },
  {
    id: 'haraway',
    catalogueNo: '48',
    name: 'Donna Haraway',
    lifespan: 'b. 1944',
    sortYear: 1985,
    origin: 'Denver / Santa Cruz',
    eraId: 'contemporary',
    movement: 'Feminist Science Studies & Multispecies Theory',
    threads: ['nature-ecology', 'gender-identity', 'body-media'],
    coreQuestion: 'When the boundaries between human, animal, and machine dissolve, how do we tell accountable stories with our nonhuman kin?',
    philosophicalFoundation:
      'A biologist and historian of consciousness, Haraway dismantles the "god trick" of supposedly neutral objectivity in favor of "situated knowledges" and replaces human exceptionalism with sympoiesis ("making-with" other species).',
    literaryTheory:
      'From "A Cyborg Manifesto" to Staying with the Trouble, Haraway treats storytelling ("string figures" / SF) as a material world-building practice—insisting that "it matters what stories tell stories" in an age of ecological crisis.',
    pullQuote: {
      text: 'It matters what stories we tell to tell other stories with; it matters what knots knot knots.',
      source: 'Staying with the Trouble (2016)',
    },
    concepts: [
      { term: 'The Cyborg', gloss: 'A hybrid creature of organism and machine that shatters rigid purity myths of nature, gender, and origin.' },
      { term: 'Situated Knowledges', gloss: 'Embodied, accountable perspectives that produce truer objectivity than a disembodied "view from nowhere."' },
      { term: 'Sympoiesis (Making-With)', gloss: 'Co-creating ecological and narrative worlds across human and nonhuman companion species.' },
    ],
    majorWorks: [
      { title: 'A Cyborg Manifesto', year: '1985', sortYear: 1985, significance: 'Iconic feminist-technoscientific essay dismantling boundaries of gender, nature, and machine.' },
      { title: 'Staying with the Trouble: Making Kin in the Chthulucene', year: '2016', sortYear: 2016, significance: 'Manifesto for multispecies storytelling and ecological co-existence.' },
    ],
    influences: [
      { fromId: 'carson', relation: 'extends', note: 'Carries ecological entanglement into feminist technoscience and multispecies kinship.' },
      { fromId: 'foucault', relation: 'reframes', note: 'Extends biopolitics beyond human populations to laboratories, animals, and cybernetic hybrids.' },
    ],
  },
  {
    id: 'latour',
    catalogueNo: '49',
    name: 'Bruno Latour',
    lifespan: '1947–2022',
    sortYear: 1993,
    origin: 'Beaune / Paris',
    eraId: 'contemporary',
    movement: 'Actor-Network Theory & Ecological Philosophy',
    threads: ['nature-ecology', 'reality-hyperreality', 'body-media'],
    coreQuestion: 'What if nonhumans—books, microbes, climates, algorithms—are genuine actors shaping our social and literary worlds?',
    philosophicalFoundation:
      'In We Have Never Been Modern, Latour challenges modernity’s sharp divorce between "Nature" (mute objects) and "Society" (human subjects), showing reality as hybrid networks of human and nonhuman "actants."',
    literaryTheory:
      'Latour’s landmark essay "Why Has Critique Run out of Steam?" catalyzed postcritique—urging scholars to move from paranoid debunking ("matters of fact") toward assembling, caring for, and tracing "matters of concern" across networks.',
    pullQuote: {
      text: 'The critic is not the one who debunks, but the one who assembles.',
      source: 'Why Has Critique Run out of Steam? (2004)',
    },
    concepts: [
      { term: 'Actant & Actor-Network', gloss: 'Any entity—human, book, river, algorithm—that modifies a state of affairs by making a difference.' },
      { term: 'Matters of Concern', gloss: 'Replacing detached debunking with careful tracing of the fragile networks that sustain real things.' },
      { term: 'The Terrestrial', gloss: 'Re-grounding politics and narrative in the reactive, living Critical Zone of Earth.' },
    ],
    majorWorks: [
      { title: 'We Have Never Been Modern', year: '1991', sortYear: 1991, significance: 'Dismantles the modern Great Divide between human culture and nonhuman nature.' },
      { title: 'Why Has Critique Run out of Steam?', year: '2004', sortYear: 2004, significance: 'Sparked contemporary postcritique by questioning purely suspicious modes of reading.' },
      { title: 'Facing Gaia', year: '2017', sortYear: 2017, significance: 'Reconceptualizes climate storytelling when Earth itself becomes an active protagonist.' },
    ],
    influences: [
      { fromId: 'carson', relation: 'extends', note: 'Formalizes ecological agency by granting nonhumans full standing as narrative and social actants.' },
      { fromId: 'foucault', relation: 'reframes', note: 'Moves from abstract discursive regimes to concrete material networks of instruments, texts, and things.' },
    ],
  },
  {
    id: 'nussbaum',
    catalogueNo: '50',
    name: 'Martha Nussbaum',
    lifespan: 'b. 1947',
    sortYear: 1990,
    origin: 'New York / Chicago',
    eraId: 'contemporary',
    movement: 'Ethical Criticism & Moral Imagination',
    threads: ['ethics-value', 'mimesis'],
    coreQuestion: 'Can novels cultivate forms of moral perception, empathy, and civic judgment that abstract philosophical treatises cannot teach?',
    philosophicalFoundation:
      'Combining neo-Aristotelian virtue ethics with the Capabilities Approach to global justice, Nussbaum argues that emotions are intelligent judgments of value essential to ethical reasoning.',
    literaryTheory:
      'In Love’s Knowledge and Poetic Justice, Nussbaum reads Henry James, Dickens, and Greek tragedy to demonstrate that literary form itself—its attention to particularity, vulnerability, and other minds—trains the "narrative imagination" vital to democracy.',
    pullQuote: {
      text: 'Narrative imagination is an essential preparation for moral interaction.',
      source: 'Cultivating Humanity (1997)',
    },
    concepts: [
      { term: 'Love’s Knowledge', gloss: 'The insight that certain ethical truths can only be articulated in the concrete, emotional texture of narrative form.' },
      { term: 'Narrative Imagination', gloss: 'The cultivated ability to enter the inner experience of a person markedly different from oneself.' },
      { term: 'Poetic Justice', gloss: 'Bringing literary empathy and particularity directly into public law and democratic citizenship.' },
    ],
    majorWorks: [
      { title: 'Love’s Knowledge: Essays on Philosophy and Literature', year: '1990', sortYear: 1990, significance: 'Landmark revival of ethical literary criticism linking narrative style to moral philosophy.' },
      { title: 'Poetic Justice: The Literary Imagination and Public Life', year: '1995', sortYear: 1995, significance: 'Defends the realist novel as an indispensable school for civic empathy and legal judgment.' },
    ],
    influences: [
      { fromId: 'aristotle', relation: 'extends', note: 'Revives Aristotelian practical wisdom (phronesis) and tragic pity as pillars of literary ethics.' },
      { fromId: 'arnold', relation: 'reframes', note: 'Replaces Victorian elitism with democratic, cosmopolitan moral imagination.' },
    ],
  },
  {
    id: 'bhabha',
    catalogueNo: '51',
    name: 'Homi K. Bhabha',
    lifespan: 'b. 1949',
    sortYear: 1994,
    origin: 'Mumbai / London / Cambridge, MA',
    eraId: 'contemporary',
    movement: 'Poststructuralist Postcolonial Theory',
    threads: ['race-empire', 'world-translation', 'form-sign'],
    coreQuestion: 'Why is colonial authority always anxious and unstable—and how do mimicry and hybridity turn imperial discourse against itself?',
    philosophicalFoundation:
      'Weaving Fanon, Derrida, and Lacan together, Bhabha refuses neat binary oppositions between an omnipotent colonizer and a passive colonized subject, locating agency inside the ambivalent fissures of colonial language.',
    literaryTheory:
      'In The Location of Culture, Bhabha shows how "colonial mimicry" ("almost the same, but not quite") menaces imperial authority, and names the "Third Space" of cultural translation where hybrid new meanings emerge.',
    pullQuote: {
      text: 'Colonial mimicry is the desire for a reformed, recognizable Other, as a subject of a difference that is almost the same, but not quite.',
      source: 'The Location of Culture (1994)',
    },
    concepts: [
      { term: 'Hybridity & The Third Space', gloss: 'The in-between zone of cultural translation where neither colonizer nor colonized remains pure or fixed.' },
      { term: 'Colonial Mimicry', gloss: 'Imitation that subtly mocks and destabilizes the master’s claim to original authority.' },
      { term: 'Ambivalence', gloss: 'The anxious oscillation between desire and fear at the heart of colonial stereotypes.' },
    ],
    majorWorks: [
      { title: 'The Location of Culture', year: '1994', sortYear: 1994, significance: 'Defines hybridity, mimicry, ambivalence, and the Third Space across postcolonial literary studies.' },
    ],
    influences: [
      { fromId: 'fanon', relation: 'extends', note: 'Reads Fanon’s psychic split as a site of subversive postcolonial ambivalence.' },
      { fromId: 'said', relation: 'reframes', note: 'Complicates Orientalism by highlighting the internal fractures and anxieties within colonial discourse.' },
      { fromId: 'derrida', relation: 'extends', note: 'Applies deconstructive iterability to colonial signs and cultural translation.' },
    ],
  },
  {
    id: 'sedgwick',
    catalogueNo: '53',
    name: 'Eve Kosofsky Sedgwick',
    lifespan: '1950–2009',
    sortYear: 1990,
    origin: 'Dayton / Durham / New York',
    eraId: 'contemporary',
    movement: 'Queer Theory & Reparative Reading',
    threads: ['gender-identity', 'psyche-subject', 'reader-play', 'body-media'],
    coreQuestion: 'How has the homo/heterosexual divide structured all modern knowledge—and what do we lose when criticism only reads with suspicion?',
    philosophicalFoundation:
      'A founding pillar of queer theory and affect studies, Sedgwick demonstrated that modern Western categories of secrecy, knowledge, and identity are thoroughly organized by the epistemology of the closet.',
    literaryTheory:
      'After landmark queer readings of Dickens, James, and Melville, Sedgwick transformed twenty-first-century criticism with "Paranoid Reading and Reparative Reading"—contrasting defensive exposure of hidden plots with loving, generative, surprise-welcoming interpretation.',
    pullQuote: {
      text: 'People are different from each other.',
      source: 'Epistemology of the Closet (1990)',
    },
    concepts: [
      { term: 'Epistemology of the Closet', gloss: 'How the binary of closeted/out structures modern concepts of truth, privacy, and identity far beyond sexuality.' },
      { term: 'Homosocial Desire', gloss: 'Tracing the continuum of male social bonding, rivalry, and triangle dynamics in literature.' },
      { term: 'Paranoid vs. Reparative Reading', gloss: 'Contrasting anticipatory, suspicious critique with open, sustaining, pleasure-attuned reading.' },
    ],
    majorWorks: [
      { title: 'Between Men: English Literature and Male Homosocial Desire', year: '1985', sortYear: 1985, significance: 'Uncovers gendered erotic triangles across canonical British fiction.' },
      { title: 'Epistemology of the Closet', year: '1990', sortYear: 1990, significance: 'Foundational work of queer literary theory and modern epistemology.' },
      { title: 'Touching Feeling: Affect, Pedagogy, Performativity', year: '2003', sortYear: 2003, significance: 'Introduces reparative reading and anchors contemporary affect studies.' },
    ],
    influences: [
      { fromId: 'foucault', relation: 'extends', note: 'Deepens Foucault’s history of sexuality into a literary epistemology of secrecy and disclosure.' },
      { fromId: 'derrida', relation: 'reframes', note: 'Deconstructs the modern binary of heterosexual/homosexual as mutually constitutive and unstable.' },
    ],
  },
  {
    id: 'crenshaw',
    catalogueNo: '57',
    name: 'Kimberlé Crenshaw',
    lifespan: 'b. 1959',
    sortYear: 1989,
    origin: 'Canton, Ohio / Los Angeles / New York',
    eraId: 'contemporary',
    movement: 'Critical Race Theory & Intersectionality',
    threads: ['gender-identity', 'race-empire', 'power-history'],
    coreQuestion: 'Why do single-axis frameworks of "race" or "gender" render Black women’s realities legally and narratively invisible?',
    philosophicalFoundation:
      'A pioneering legal scholar and co-founder of Critical Race Theory, Crenshaw exposed how law, institutions, and cultural discourse treat race and gender as separate lanes—erasing those standing at the intersection.',
    literaryTheory:
      'Crenshaw’s concept of intersectionality became a vital analytical tool across literary and cultural studies, training critics to read how race, gender, class, sexuality, and disability compound—rather than simply add—within narrative power structures.',
    pullQuote: {
      text: 'Because the intersectional experience is greater than the sum of racism and sexism, any analysis that does not take intersectionality into account cannot sufficiently address the particular manner in which Black women are subordinated.',
      source: 'Demarginalizing the Intersection of Race and Sex (1989)',
    },
    concepts: [
      { term: 'Intersectionality', gloss: 'An analytical prism showing how overlapping axes of power (race, gender, class, disability) mutually constitute lived experience.' },
      { term: 'Single-Axis Erasure', gloss: 'How analyzing race or gender alone systematically leaves multiply marginalized subjects unrepresented.' },
      { term: 'Representational Intersectionality', gloss: 'Critiquing how cultural imagery and stories reproduce compounded racialized and gendered hierarchies.' },
    ],
    majorWorks: [
      { title: 'Demarginalizing the Intersection of Race and Sex', year: '1989', sortYear: 1989, significance: 'Coins "intersectionality" through a landmark critique of single-axis legal and cultural frameworks.' },
      { title: 'Mapping the Margins', year: '1991', sortYear: 1991, significance: 'Expands structural, political, and representational intersectionality across public discourse.' },
    ],
    influences: [
      { fromId: 'hooks', relation: 'extends', note: 'Translates Black feminist interlocking critique into an indispensable legal, structural, and cultural prism.' },
      { fromId: 'dubois', relation: 'extends', note: 'Extends structural race analysis to account for the compounded realities of Black women.' },
    ],
  },
  {
    id: 'chalmers',
    catalogueNo: '58',
    name: 'David Chalmers',
    lifespan: 'b. 1966',
    sortYear: 2022,
    origin: 'Sydney / New York',
    eraId: 'contemporary',
    movement: 'Philosophy of Mind & Virtual Reality',
    threads: ['reality-hyperreality', 'body-media'],
    coreQuestion: 'Are virtual and digitally simulated worlds mere illusions—or can synthetic environments constitute genuine realities?',
    philosophicalFoundation:
      'Famous for formulating the "hard problem of consciousness" and the Extended Mind thesis (with Andy Clark), Chalmers argues that human cognition spills out into notebooks, screens, and networks—and that digital structures are genuinely real.',
    literaryTheory:
      'In Reality+, Chalmers overturns centuries of Platonic and Baudrillardian suspicion toward simulation: virtual worlds, interactive fiction, and synthetic media are not "fake" copies of physical life, but real, meaningful spaces where authentic value and narrative unfold.',
    pullQuote: {
      text: 'Virtual reality is genuine reality. Virtual objects are real objects, and what goes on in virtual reality is truly real.',
      source: 'Reality+ (2022)',
    },
    concepts: [
      { term: 'Virtual Realism', gloss: 'The philosophical thesis that digital and virtual objects, events, and lives are genuinely real rather than illusory.' },
      { term: 'The Extended Mind', gloss: 'Cognition does not stop at the skull; books, notebooks, and digital media are active parts of the thinking mind.' },
      { term: 'Simulation Hypothesis', gloss: 'Reimagining Descartes’s evil demon through computation to ask what grounds truth inside synthetic worlds.' },
    ],
    majorWorks: [
      { title: 'The Conscious Mind', year: '1996', sortYear: 1996, significance: 'Articulates the hard problem of subjective experience and consciousness.' },
      { title: 'Reality+: Virtual Worlds and the Problems of Philosophy', year: '2022', sortYear: 2022, significance: 'Comprehensive defense of virtual worlds as genuine sites of reality, value, and meaning.' },
    ],
    influences: [
      { fromId: 'descartes', relation: 'reframes', note: 'Reframes Descartes’s skeptical dream and evil demon into computational virtual worlds that remain real.' },
      { fromId: 'baudrillard', relation: 'ruptures', note: 'Challenges Baudrillard’s melancholic view of simulation by defending virtual environments as authentic reality.' },
      { fromId: 'hayles', relation: 'extends', note: 'Intersects with posthuman cognitive assemblages to analyze digital existence and synthetic reality.' },
    ],
  },
  {
    id: 'morton',
    catalogueNo: '59',
    name: 'Timothy Morton',
    lifespan: 'b. 1968',
    sortYear: 2013,
    origin: 'London / Houston',
    eraId: 'contemporary',
    movement: 'Dark Ecology & Ecocriticism',
    threads: ['nature-ecology', 'reality-hyperreality', 'aesthetics-sublime'],
    coreQuestion: 'How do we write or think about planetary entities like climate change and plastics that are too vast in space and time to ever point at directly?',
    philosophicalFoundation:
      'Blending Romantic scholarship, object-oriented ontology, and ecological theory, Morton urges us to abandon the idealized pedestal of "Nature" over there—recognizing instead "the mesh" of radical, uncanny coexistence.',
    literaryTheory:
      'Morton’s concept of the "hyperobject" (climate, radiation, Styrofoam, the biosphere) transformed twenty-first-century ecocriticism by revealing why traditional linear plots and cozy pastoral settings fracture under planetary scale.',
    pullQuote: {
      text: 'Hyperobjects are things that are massively distributed in time and space relative to humans.',
      source: 'Hyperobjects (2013)',
    },
    concepts: [
      { term: 'Hyperobjects', gloss: 'Viscous, nonlocal planetary phenomena (climate, plastics, nuclear waste) that outscale human perception and narrative.' },
      { term: 'Ecology Without Nature', gloss: 'Letting go of romanticized, pristine "Nature" because putting nature on a pedestal keeps humans falsely separate from it.' },
      { term: 'Dark Ecology', gloss: 'An ironic, melancholic, yet intimate awareness of our inescapable entanglement with nonhumans.' },
    ],
    majorWorks: [
      { title: 'Ecology without Nature', year: '2007', sortYear: 2007, significance: 'Critiques nostalgic environmental writing to rethink ecological aesthetics.' },
      { title: 'Hyperobjects: Philosophy and Ecology after the End of the World', year: '2013', sortYear: 2013, significance: 'Defines hyperobjects and reshapes contemporary climate criticism and aesthetics.' },
    ],
    influences: [
      { fromId: 'carson', relation: 'reframes', note: 'Moves from protective environmental alarm into uncanny planetary coexistence.' },
      { fromId: 'burke', relation: 'reframes', note: 'Updates the terrifying sublime for vast ecological hyperobjects that offer no safe distance.' },
    ],
  },
  {
    id: 'harman',
    catalogueNo: '60',
    name: 'Graham Harman',
    lifespan: 'b. 1968',
    sortYear: 2011,
    origin: 'Iowa City / Cairo / Los Angeles',
    eraId: 'contemporary',
    movement: 'Object-Oriented Ontology & Speculative Realism',
    threads: ['reality-hyperreality', 'nature-ecology', 'aesthetics-sublime'],
    coreQuestion: 'What withdraws inside every object, poem, and stone beyond both human perception and scientific reduction?',
    philosophicalFoundation:
      'A co-founder of Speculative Realism and architect of Object-Oriented Ontology (OOO), Harman opposes "correlationism" (reducing reality to human thought-world access), granting every entity—human, coral, fictional character, or tool—an autonomous withdrawn core.',
    literaryTheory:
      'In essays on metaphor, H. P. Lovecraft, and architectural aesthetics, Harman puts aesthetics at the heart of first philosophy: because real objects always withdraw from literal paraphrase, only indirect allure and metaphor can brush against reality.',
    pullQuote: {
      text: 'Aesthetics becomes first philosophy.',
      source: 'The Third Table / Object-Oriented Ontology (2018)',
    },
    concepts: [
      { term: 'Withdrawn Real Objects', gloss: 'Every entity harbors an inexhaustible depth that no human gaze, theory, or literal description can fully exhaust.' },
      { term: 'Flat Ontology', gloss: 'Treating humans, animals, artifacts, and literary creations as equally real objects without placing humanity on top.' },
      { term: 'Allure & Metaphor', gloss: 'Indirect aesthetic tension that lets us encounter a withdrawn reality that literal paraphrase destroys.' },
    ],
    majorWorks: [
      { title: 'Tool-Being: Heidegger and the Metaphysics of Objects', year: '2002', sortYear: 2002, significance: 'Reinterprets Heidegger’s broken hammer to launch Object-Oriented Ontology.' },
      { title: 'Weird Realism: Lovecraft and Philosophy', year: '2012', sortYear: 2012, significance: 'Reads weird fiction as a literary laboratory for reality exceeding human comprehension.' },
      { title: 'Object-Oriented Ontology: A New Theory of Everything', year: '2018', sortYear: 2018, significance: 'Accessible synthesis elevating aesthetics and metaphor to the core of ontology.' },
    ],
    influences: [
      { fromId: 'heidegger', relation: 'reframes', note: 'Extends Heidegger’s tool-analysis from human Dasein to every object-to-object encounter in the cosmos.' },
      { fromId: 'kant', relation: 'reframes', note: 'Keeps Kant’s unknowable thing-in-itself but applies it to every collision between nonhumans too.' },
      { fromId: 'latour', relation: 'reframes', note: 'Shares Latour’s nonhuman turn while insisting objects exceed their current network of relations.' },
    ],
  },
  {
    id: 'simpson',
    catalogueNo: '61',
    name: 'Leanne Betasamosake Simpson',
    lifespan: 'b. 1971',
    sortYear: 2017,
    origin: 'Michi Saagiig Nishnaabeg / Peterborough',
    eraId: 'contemporary',
    movement: 'Indigenous Literary Theory & Land-Based Resurgence',
    threads: ['race-empire', 'nature-ecology', 'gender-identity', 'ethics-value'],
    coreQuestion: 'How do Indigenous storytelling, language, and land-based pedagogy generate worlds of sovereignty beyond colonial recognition?',
    philosophicalFoundation:
      'A Michi Saagiig Nishnaabeg scholar, poet, and musician, Simpson articulates "land as pedagogy": knowledge is not extracted from nature or confined to Western universities, but practiced through reciprocal relationship with land, ancestors, and community.',
    literaryTheory:
      'Weaving Nishnaabeg creation stories, poetry, and radical theory together, Simpson challenges extractive colonial criticism, modeling Indigenous literary resurgence where storywork sustains sovereignty, queer kinship, and ecological reciprocity.',
    pullQuote: {
      text: 'Land is both context and process. The process of coming to know is learner-led and profoundly spiritual in nature.',
      source: 'Land as Pedagogy (2014)',
    },
    concepts: [
      { term: 'Land as Pedagogy', gloss: 'Understanding land itself—not merely classroom texts—as a living teacher, archive, and ethical interlocutor.' },
      { term: 'Radical Resurgence', gloss: 'Building Indigenous cultural, linguistic, and literary vitality from within rather than seeking settler-state validation.' },
      { term: 'Storywork & Reciprocity', gloss: 'Telling and listening to stories as relational acts of responsibility linking generations and ecosystems.' },
    ],
    majorWorks: [
      { title: 'Dancing on Our Turtle’s Back', year: '2011', sortYear: 2011, significance: 'Centers Nishnaabeg stories and language as living frameworks for political and cultural resurgence.' },
      { title: 'As We Have Always Done: Indigenous Freedom through Radical Resistance', year: '2017', sortYear: 2017, significance: 'Landmark work of Indigenous critical theory uniting sovereignty, gender, ecology, and story.' },
    ],
    influences: [
      { fromId: 'ngugi', relation: 'extends', note: 'Deepens linguistic decolonization through Indigenous land-based pedagogy and storywork.' },
      { fromId: 'hooks', relation: 'extends', note: 'Shares engaged, community-rooted pedagogy and love as a practice of freedom.' },
    ],
  },
  {
    id: 'rosenblatt',
    catalogueNo: '64',
    name: 'Louise Rosenblatt',
    lifespan: '1904–2005',
    sortYear: 1904,
    origin: 'Atlantic City / New York',
    eraId: 'critical-theory',
    movement: 'Transactional Reader-Response Theory',
    threads: ['reader-play', 'form-sign', 'ethics-value', 'aesthetics-sublime'],
    coreQuestion:
      'What happens when we stop treating a literary work as a static object on paper and see it as a living transaction between reader and text?',
    philosophicalFoundation:
      'Drawing on John Dewey and Arthur Bentley’s pragmatism alongside progressive democratic education, Rosenblatt rejects the sharp split between subjective reader and objective text: meaning emerges only in a situated, two-way "transaction" shaped by the reader’s lived experience and cultural moment.',
    literaryTheory:
      'Decades before Constance School reception theory, Rosenblatt distinguished the "text" (printed ink marks) from the "poem" (the aesthetic event evoked during reading) and separated "efferent" reading (extracting practical information) from "aesthetic" reading (living through images, rhythms, and feelings)—offering a vital pragmatic counterpoint to Wolfgang Iser’s phenomenological blanks.',
    pullQuote: {
      text: 'The poem comes into being in the live circuit set up between the reader and the text.',
      source: 'The Reader, the Text, the Poem (1978)',
    },
    concepts: [
      {
        term: 'Transactional Theory',
        gloss: 'Reading is neither passive absorption of a fixed message nor arbitrary invention, but a reciprocal event where text guides and reader actualizes.',
      },
      {
        term: 'Efferent vs. Aesthetic Stance',
        gloss: 'Reading to carry away factual residue ("efferent") versus attending to the lived emotional, sensory, and rhythmic experience ("aesthetic").',
      },
      {
        term: 'Text vs. Poem (Evocation)',
        gloss: 'Separates the physical ink symbols on the page ("text") from the active, temporal literary artwork experienced by a reader ("poem").',
      },
    ],
    majorWorks: [
      {
        title: 'The Reader, the Text, the Poem: The Transactional Theory of the Literary Work',
        year: '1978',
        sortYear: 1978,
        significance: 'Codifies transactional reader-response theory, aesthetic vs. efferent stances, and the poem as a lived event.',
      },
      {
        title: 'Literature as Exploration',
        year: '1938',
        sortYear: 1938,
        significance: 'Pioneering democratic manifesto centering the student reader’s active encounter decades before 1970s reception theory.',
      },
      {
        title: 'Making Meaning with Texts: Selected Essays',
        year: '2005',
        sortYear: 2005,
        significance: 'Synthesizes seven decades of transactional criticism, literacy, and democratic literary pedagogy.',
      },
    ],
    influences: [
      {
        fromId: 'kant',
        relation: 'reframes',
        note: 'Translates Kantian aesthetic experience out of detached universal contemplation into an embodied, democratic transaction.',
      },
      {
        fromId: 'shklovsky',
        relation: 'reframes',
        note: 'Shifts focus from formal textual devices alone to how a reader’s aesthetic stance awakens lived feeling.',
      },
      {
        fromId: 'husserl',
        relation: 'reframes',
        note: 'Parallels phenomenological intentionality through Deweyan pragmatism—grounding reading in concrete social life rather than pure consciousness.',
      },
    ],
  },
  {
    id: 'morrison',
    catalogueNo: '65',
    name: 'Toni Morrison',
    lifespan: '1931–2019',
    sortYear: 1931,
    origin: 'Lorain, Ohio / Princeton / New York',
    eraId: 'contemporary',
    movement: 'African American Literary Criticism & Poetics',
    threads: ['race-empire', 'mimesis', 'power-history', 'form-sign', 'ethics-value'],
    coreQuestion:
      'How has an unacknowledged "Africanist presence" silently shaped the grammar, freedom, and hauntings of white American literature?',
    philosophicalFoundation:
      'Both a Nobel Prize-winning novelist and a trenchant literary critic, Morrison dismantles the myth of a "raceless" literary canon. Language is never innocent transparency—it is a living, accountable medium carrying historical memory, silence, and the mutual constitution of whiteness and Blackness.',
    literaryTheory:
      'In Playing in the Dark, Morrison turns canonical criticism inside out: even white-authored American classics (Poe, Hawthorne, Melville, Twain, Cather, Hemingway) depend structurally on a shadowed "Africanist" figure to define white autonomy, terror, and innocence. Pairing this critique with "The Site of Memory" and her 1993 Nobel Lecture, she models criticism attuned to both structural erasure and language’s reparative power.',
    pullQuote: {
      text: 'The contemplation of this black presence is central to any understanding of our national literature and should not be permitted to hover at the margins of the literary imagination.',
      source: 'Playing in the Dark (1992)',
    },
    concepts: [
      {
        term: 'The Africanist Presence',
        gloss: 'The fabricated, shadowed Black figure haunting white American fiction as foil for white freedom, dread, and moral identity.',
      },
      {
        term: 'Playing in the Dark',
        gloss: 'Reading canonical texts for how racial ideology shapes metaphor, plot crisis, and silence even when race seems absent.',
      },
      {
        term: 'Rememory & Site of Memory',
        gloss: 'Literary imagination entering the gaps of historical silence to recover interior lives erased by slavery’s archive.',
      },
    ],
    majorWorks: [
      {
        title: 'Playing in the Dark: Whiteness and the Literary Imagination',
        year: '1992',
        sortYear: 1992,
        significance: 'Watershed critical study revealing how racialized Blackness anchors canonical white American literature.',
      },
      {
        title: 'Unspeakable Things Unspoken: The Afro-American Presence in American Literature',
        year: '1989',
        sortYear: 1989,
        significance: 'Challenges Eurocentric canon-formation and demonstrates close reading of opening sentences and racial subtext.',
      },
      {
        title: 'The Origin of Others',
        year: '2017',
        sortYear: 2017,
        significance: 'Charles Eliot Norton Lectures examining race, othering, skin color, and the moral work of storytelling.',
      },
    ],
    influences: [
      {
        fromId: 'dubois',
        relation: 'extends',
        note: 'Deepens Du Bois’s insight into the Veil and American double vision into the formal fabric of canonical novels.',
      },
      {
        fromId: 'woolf',
        relation: 'reframes',
        note: 'Extends Woolf’s critique of material exclusion in canons to expose racialized assumptions inside literary imagination.',
      },
      {
        fromId: 'fanon',
        relation: 'extends',
        note: 'Traces how colonial and racialized projections haunt the interior psychology of the dominant culture’s own literature.',
      },
    ],
  },
  {
    id: 'jameson',
    catalogueNo: '66',
    name: 'Fredric Jameson',
    lifespan: '1934–2024',
    sortYear: 1934,
    origin: 'Cleveland / Durham, North Carolina',
    eraId: 'contemporary',
    movement: 'Dialectical Marxism & Postmodern Critique',
    threads: ['power-history', 'form-sign', 'reality-hyperreality', 'aesthetics-sublime'],
    coreQuestion:
      'How do literary form, genre, and postmodern surfaces encode repressed historical contradictions—and how can we map late capitalism?',
    philosophicalFoundation:
      'Synthesizing Karl Marx, Georg Lukács, Theodor Adorno, Freudian repression, and French structuralism, Jameson elevates historicization to the supreme critical imperative ("Always historicize!"): every cultural artifact is a socially symbolic act attempting imaginary resolutions to real economic and class contradictions.',
    literaryTheory:
      'In The Political Unconscious, Jameson introduces three widening horizons of interpretation—political event, class ideologeme, and mode of production—treating genre itself as sedimented historical ideology. In Postmodernism, or, the Cultural Logic of Late Capitalism, he diagnoses pastiche, depthlessness, and the waning of affect while calling for "cognitive mapping" to reorient subjects inside global capital.',
    pullQuote: {
      text: 'Always historicize! This slogan—the one absolute and we may even say "transhistorical" imperative of all dialectical thought.',
      source: 'The Political Unconscious (1981)',
    },
    concepts: [
      {
        term: 'The Political Unconscious',
        gloss: 'Repressed historical and class contradictions buried beneath a narrative’s surface form that symptomatic reading uncovers.',
      },
      {
        term: 'Postmodernism & Late Capitalism',
        gloss: 'Treating pastiche, spatial disorientation, and waning historical depth not as random style, but the cultural logic of multinational capital.',
      },
      {
        term: 'Cognitive Mapping',
        gloss: 'An aesthetic and critical practice helping alienated subjects situate themselves inside vast, unreadable global systems.',
      },
    ],
    majorWorks: [
      {
        title: 'The Political Unconscious: Narrative as a Socially Symbolic Act',
        year: '1981',
        sortYear: 1981,
        significance: 'Masterwork uniting Marxist dialectics, structuralist narratology, and symptomatic reading across Balzac, Gissing, and Conrad.',
      },
      {
        title: 'Marxism and Form',
        year: '1971',
        sortYear: 1971,
        significance: 'Introduced Benjamin, Adorno, Marcuse, Lukács, and Sartre’s dialectical criticism systematically to Anglophone scholars.',
      },
      {
        title: 'Postmodernism, or, the Cultural Logic of Late Capitalism',
        year: '1991',
        sortYear: 1991,
        significance: 'Landmark diagnosis of postmodern culture, pastiche, architecture, hyperreality, and global capitalism.',
      },
    ],
    influences: [
      {
        fromId: 'marx',
        relation: 'extends',
        note: 'Turns historical materialism into a multi-horizon interpretive engine for narrative form and global postmodern culture.',
      },
      {
        fromId: 'lukacs',
        relation: 'extends',
        note: 'Reclaims Lukács’s concepts of reification and totality while expanding beyond realism to modernism, sci-fi, and postmodernism.',
      },
      {
        fromId: 'adorno',
        relation: 'extends',
        note: 'Inherits negative dialectics and the reading of historical pain inside formal structure, updating the Culture Industry for postmodernity.',
      },
      {
        fromId: 'baudrillard',
        relation: 'reframes',
        note: 'Grounds Baudrillard’s depthless simulacra back inside the material third stage of multinational late capitalism.',
      },
    ],
  },
  {
    id: 'fish',
    catalogueNo: '67',
    name: 'Stanley Fish',
    lifespan: 'b. 1938',
    sortYear: 1938,
    origin: 'Providence / Berkeley / Durham / Chicago',
    eraId: 'poststructuralism',
    movement: 'Reader-Response & Interpretive Communities',
    threads: ['reader-play', 'form-sign', 'power-history', 'reality-hyperreality'],
    coreQuestion:
      'Does a text possess stable meanings waiting to be found—or do shared "interpretive communities" produce the very features they claim to see?',
    philosophicalFoundation:
      'Moving from early "affective stylistics" toward anti-foundationalist neopragmatism, Fish argues that there is no neutral, theory-free vantage point outside situated belief and institutional convention. Even "literal" facts on a page become visible only through learned reading strategies.',
    literaryTheory:
      'In Is There a Text in This Class?, Fish sparks a decisive turn in reader-response theory: whereas Wolfgang Iser locates blanks inside the text and Louise Rosenblatt traces an individual reader-text transaction, Fish contends that "interpretive communities" author the text’s formal boundaries—demonstrated when students read a chalkboard list of linguists’ names as a seventeenth-century religious poem.',
    pullQuote: {
      text: 'Interpretive communities are made up of those who share interpretive strategies not for reading (in the conventional sense) but for writing texts, for constituting their properties.',
      source: 'Is There a Text in This Class? (1980)',
    },
    concepts: [
      {
        term: 'Interpretive Communities',
        gloss: 'Groups sharing tacit reading conventions and norms that simultaneously generate what counts as textual evidence and plausible meaning.',
      },
      {
        term: 'Affective Stylistics',
        gloss: 'Slow-motion analysis tracking how sentences trap, revise, and educate a reader’s expectations word by word in time.',
      },
      {
        term: 'Anti-Foundationalism',
        gloss: 'Rejection of any objective, rule-bound court of appeal standing outside historical institutions and shared interpretive habits.',
      },
    ],
    majorWorks: [
      {
        title: 'Is There a Text in This Class? The Authority of Interpretive Communities',
        year: '1980',
        sortYear: 1980,
        significance: 'Watershed collection formulating interpretive communities and dissolving the objective-text vs. subjective-reader divide.',
      },
      {
        title: 'Surprised by Sin: The Reader in Paradise Lost',
        year: '1967',
        sortYear: 1967,
        significance: 'Demonstrates how Milton’s syntax deliberately tempts readers into error so they experience the Fall firsthand.',
      },
      {
        title: 'Self-Consuming Artifacts: The Experience of Seventeenth-Century Literature',
        year: '1972',
        sortYear: 1972,
        significance: 'Develops affective stylistics across Donne, Herbert, Bunyan, and Bacon.',
      },
    ],
    influences: [
      {
        fromId: 'rosenblatt',
        relation: 'reframes',
        note: 'Radicalizes reader-response by arguing that social interpretive communities—not just individual transactions—constitute the text itself.',
      },
      {
        fromId: 'iser',
        relation: 'reframes',
        note: 'Debates Iser’s claim of fixed textual "determinacies" and gaps, arguing even perceived gaps depend on communal conventions.',
      },
      {
        fromId: 'barthes',
        relation: 'extends',
        note: 'Pushes "the birth of the reader" into institutional pragmatism and shared cultural codes.',
      },
      {
        fromId: 'wittgenstein',
        relation: 'extends',
        note: 'Adapts shared language-games and forms of life to explain how literary classrooms create stable agreement without timeless essences.',
      },
    ],
  },
  {
    id: 'christian',
    catalogueNo: '68',
    name: 'Barbara Christian',
    lifespan: '1943–2000',
    sortYear: 1943,
    origin: 'St. Thomas, USVI / New York / Berkeley',
    eraId: 'contemporary',
    movement: 'Black Feminist Literary Criticism',
    threads: ['race-empire', 'gender-identity', 'power-history', 'form-sign'],
    coreQuestion:
      'Who gets to decide what counts as "theory"—and why did academic high theory ignore the intellectual work embedded in Black women’s stories?',
    philosophicalFoundation:
      'Born in St. Thomas in the U.S. Virgin Islands and becoming the first Black woman tenured and promoted to full professor at UC Berkeley, Christian confronted the 1980s academic "theory boom." She rejected Western philosophy’s monopoly on abstraction, insisting that marginalized communities have always produced vibrant, embodied theory.',
    literaryTheory:
      'In her landmark essay "The Race for Theory," Christian exposed how Western poststructuralist jargon had turned into a commodified prestige race that marginalized Black, feminist, and Global South writers just as their canons began gaining recognition. Championing Alice Walker, Toni Morrison, Paule Marshall, and Zora Neale Hurston, she argued people of color theorize "in narrative forms, in the stories we create, in riddles and proverbs, in the play with language."',
    pullQuote: {
      text: 'For people of color have always theorized—but in forms quite different from the Western form of abstract logic.',
      source: 'The Race for Theory (1987)',
    },
    concepts: [
      {
        term: 'The Race for Theory',
        gloss: 'Critique of 1980s academic "high theory" as a hegemonic, jargon-driven marketplace silencing Black women and Third World voices.',
      },
      {
        term: 'Theorizing in Narrative Form',
        gloss: 'Recognizing stories, proverbs, riddles, and dynamic metaphor—not only dry philosophical treatises—as rigorous theoretical inquiry.',
      },
      {
        term: 'Black Feminist Literary Tradition',
        gloss: 'Tracing the autonomous historical lineage of Black women novelists and critics from Frances Harper and Hurston to Morrison and Walker.',
      },
    ],
    majorWorks: [
      {
        title: 'The Race for Theory',
        year: '1987',
        sortYear: 1987,
        significance: 'Iconic Cultural Critique essay challenging Eurocentric high-theory elitism and reclaiming narrative as theory.',
      },
      {
        title: 'Black Feminist Criticism: Perspectives on Black Women Writers',
        year: '1985',
        sortYear: 1985,
        significance: 'Foundational essay collection mapping Black feminist aesthetics across Paule Marshall, Audre Lorde, Alice Walker, and Toni Morrison.',
      },
      {
        title: 'Black Women Novelists: The Development of a Tradition, 1892–1976',
        year: '1980',
        sortYear: 1980,
        significance: 'First comprehensive literary-historical study establishing Black women’s fiction as a distinct theoretical tradition.',
      },
    ],
    influences: [
      {
        fromId: 'dubois',
        relation: 'extends',
        note: 'Continues Black critical self-definition while centering the erased gender and vernacular dimensions of Black women writers.',
      },
      {
        fromId: 'woolf',
        relation: 'reframes',
        note: 'Answers Woolf’s inquiry into women’s literary traditions by uncovering the silenced archive of Black women’s novels (like Alice Walker’s search for foremothers).',
      },
      {
        fromId: 'morrison',
        relation: 'extends',
        note: 'Reads Toni Morrison’s fiction and criticism as vital philosophical theorizing rooted in communal Black memory.',
      },
      {
        fromId: 'derrida',
        relation: 'ruptures',
        note: 'Directly challenges the 1980s hegemony of Eurocentric poststructuralist jargon that threatened to overwrite concrete feminist and anti-racist struggle.',
      },
    ],
  },
  {
    id: 'hartman',
    catalogueNo: '69',
    name: 'Saidiya Hartman',
    lifespan: 'b. 1961',
    sortYear: 1961,
    origin: 'Brooklyn / New York',
    eraId: 'contemporary',
    movement: 'Black Studies & Critical Archival Theory',
    threads: ['race-empire', 'power-history', 'gender-identity', 'ethics-value'],
    coreQuestion:
      'How can we write ethically about enslaved and marginalized lives obscured by violent historical archives without inventing false consolation?',
    philosophicalFoundation:
      'A MacArthur Fellow and Columbia University scholar, Hartman confronts the archive of Atlantic slavery as a "mortuary" of ledgers, ship logs, and court transcripts that record Black women only as property, numbers, or violated bodies. Rather than pretending neutral empiricism or romantic rescue, she theorizes "the afterlife of slavery" haunting modern life.',
    literaryTheory:
      'In "Venus in Two Acts," Hartman invents "critical fabulation": straining against archival silence by rearranging existing fragments and imagining what *might* have been felt or resisted—while marking every gap honestly so fiction never masks archival violence. Her method stages a powerful dialogue with Foucault’s archival power, Du Bois’s historical sociology, and Morrison’s literary rememory.',
    pullQuote: {
      text: 'How can narrative embody life in words and at the same time respect what we cannot know?',
      source: 'Venus in Two Acts (2008)',
    },
    concepts: [
      {
        term: 'Critical Fabulation',
        gloss: 'A literary-historical method braiding archival fact with disciplined counterfactual imagination while refusing to disguise what remains unknowable.',
      },
      {
        term: 'Violence of the Archive',
        gloss: 'Recognizing that colonial and slave archives do not passively preserve past lives—they actively enact erasure and distortion.',
      },
      {
        term: 'The Afterlife of Slavery',
        gloss: 'The ongoing structural racial calculus—skewed life chances, policing, and disposability—persisting long after formal emancipation.',
      },
    ],
    majorWorks: [
      {
        title: 'Venus in Two Acts',
        year: '2008',
        sortYear: 2008,
        significance: 'Watershed methodological essay in Small Axe introducing critical fabulation to confront slavery’s archival erasures.',
      },
      {
        title: 'Scenes of Subjection: Terror, Slavery, and Self-Making in Nineteenth-Century America',
        year: '1997',
        sortYear: 1997,
        significance: 'Critiques empathetic voyeurism and exposes everyday terror alongside the ambiguous limits of emancipation.',
      },
      {
        title: 'Lose Your Mother: A Journey Along the Atlantic Slave Route',
        year: '2007',
        sortYear: 2007,
        significance: 'Blends memoir and history to reckon with diaspora, kinship loss, and the afterlife of slavery.',
      },
      {
        title: 'Wayward Lives, Beautiful Experiments',
        year: '2019',
        sortYear: 2019,
        significance: 'Applies close critical fabulation to early 20th-century Black women’s radical intimacy and freedom dreams.',
      },
    ],
    influences: [
      {
        fromId: 'foucault',
        relation: 'reframes',
        note: 'Inherits Foucault’s interrogation of archival power/knowledge ("Lives of Infamous Men") while confronting racial slavery’s deeper erasure.',
      },
      {
        fromId: 'dubois',
        relation: 'extends',
        note: 'Continues Du Bois’s reckoning with Reconstruction’s unfinished promise and the ongoing color-line into the afterlife of slavery.',
      },
      {
        fromId: 'morrison',
        relation: 'extends',
        note: 'Bridges Morrison’s literary "Site of Memory" and Beloved with historiographical rigor to honor unrecorded lives without sentimental closure.',
      },
    ],
  },
  {
    id: 'sharpe',
    catalogueNo: '70',
    name: 'Christina Sharpe',
    lifespan: 'b. 1965',
    sortYear: 1965,
    origin: 'Pennsylvania / Toronto',
    eraId: 'contemporary',
    movement: 'Black Studies, Visual & Literary Theory',
    threads: ['race-empire', 'body-media', 'aesthetics-sublime', 'nature-ecology'],
    coreQuestion:
      'What does it mean to think, read, and create care "in the wake" of slavery when anti-Blackness surrounds us like the weather?',
    philosophicalFoundation:
      'Mobilizing the rich polysemy of "wake"—the churning track left behind a slave ship, watching beside the dead, and conscious awakening—Sharpe theorizes anti-Blackness not as a single past event, but as a total climate ("the weather") conditioning modern space, memory, and survival.',
    literaryTheory:
      'In In the Wake: On Blackness and Being, Sharpe reads literature, photography, redaction, and family memory through "wake work": an ethical aesthetic practice that refuses easy reconciliation, using blackout redaction and "annotation" to make room for Black life, grief, and beauty inside hostile archives.',
    pullQuote: {
      text: 'In the wake, the past that is not past reappears, always, to rupture the present.',
      source: 'In the Wake: On Blackness and Being (2016)',
    },
    concepts: [
      {
        term: 'The Wake & Wake Work',
        gloss: 'Living inside the ongoing reverberation of the slave ship while crafting aesthetic, archival, and communal practices of care and survival.',
      },
      {
        term: 'The Weather (Anti-Blackness as Climate)',
        gloss: 'The pervasive, breathable atmosphere of anti-Blackness shaping institutions, perception, and bodily vulnerability.',
      },
      {
        term: 'Annotation & Redaction',
        gloss: 'Black poetic and visual strategies that cross out colonial categories or add margin-notes to summon erased presence.',
      },
    ],
    majorWorks: [
      {
        title: 'In the Wake: On Blackness and Being',
        year: '2016',
        sortYear: 2016,
        significance: 'Seminal theoretical study structuring Black Studies around the Wake, the Ship, the Hold, and the Weather.',
      },
      {
        title: 'Monstrous Intimacies: Making Post-Slavery Subjects',
        year: '2010',
        sortYear: 2010,
        significance: 'Examines how post-slavery violence, intimacy, and visual representation continue to shape modern subjectivity.',
      },
      {
        title: 'Ordinary Notes',
        year: '2023',
        sortYear: 2023,
        significance: '248 fragmentary notes weaving Black literature, photography, beauty, and resistance into an experimental critical form.',
      },
    ],
    influences: [
      {
        fromId: 'morrison',
        relation: 'extends',
        note: 'Deepens Morrison’s "rememory" and Beloved into an atmospheric phenomenology of Black persistence and care.',
      },
      {
        fromId: 'hartman',
        relation: 'extends',
        note: 'Builds directly on Hartman’s afterlife of slavery and critical fabulation through wake work, redaction, and annotation.',
      },
      {
        fromId: 'fanon',
        relation: 'extends',
        note: 'Expands Fanon’s phenomenology of racialized corporeality and nonbeing into oceanic and atmospheric metaphors.',
      },
      {
        fromId: 'spivak',
        relation: 'reframes',
        note: 'Engages archival silence and subaltern representation through specifically Black diasporic aesthetics and care.',
      },
    ],
  },
  {
    id: 'ruha-benjamin',
    catalogueNo: '71',
    name: 'Ruha Benjamin',
    lifespan: 'b. 1978',
    sortYear: 1978,
    origin: 'Princeton, New Jersey',
    eraId: 'contemporary',
    movement: 'Critical Race & Technology Studies',
    threads: ['body-media', 'race-empire', 'reality-hyperreality', 'power-history'],
    coreQuestion:
      'When algorithms, datasets, and AI claim objective neutrality, how do automated systems encode racial hierarchy as "the New Jim Code"?',
    philosophicalFoundation:
      'A sociologist of science, medicine, and digital technology at Princeton University and founder of the Ida B. Wells Just Data Lab, Benjamin dismantles techno-determinism: code and AI models are never neutral math—they are cultural texts written inside stratified histories of race, capital, and carceral power.',
    literaryTheory:
      'Extending questions of representation, discourse, and hyperreality into the algorithmic age, Benjamin shows how automated hiring, predictive policing, healthcare triage, and generative media act as "imaginative infrastructures." In Race After Technology and Viral Justice, she treats algorithmic opacity as a narrative problem demanding abolitionist counter-storytelling and liberatory imagination.',
    pullQuote: {
      text: 'The New Jim Code: the employment of new technologies that reflect and reproduce existing inequities but that are promoted and perceived as more objective or progressive than the discriminatory systems of a previous era.',
      source: 'Race After Technology (2019)',
    },
    concepts: [
      {
        term: 'The New Jim Code',
        gloss: 'Algorithmic and AI systems that automate racial and social hierarchy while disguising bias behind glossy mathematical neutrality.',
      },
      {
        term: 'Techno-Benevolence',
        gloss: 'Quick-fix engineering solutions ("tech for good") that mask structural injustice and widen surveillance instead of redistributing power.',
      },
      {
        term: 'Abolitionist Tools & Liberatory Imagination',
        gloss: 'Refusing fatalism by designing technology, data practices, and civic narratives rooted in care, repair, and collective freedom.',
      },
    ],
    majorWorks: [
      {
        title: 'Race After Technology: Abolitionist Tools for the New Jim Code',
        year: '2019',
        sortYear: 2019,
        significance: 'Field-defining study exposing encoded bias across search engines, facial recognition, and AI governance.',
      },
      {
        title: 'Viral Justice: How We Grow the World We Want',
        year: '2022',
        sortYear: 2022,
        significance: 'Connects pandemic inequity, algorithms, and grassroots solidarity into a vision of small-scale transformative justice.',
      },
      {
        title: 'Imagination: A Manifesto',
        year: '2024',
        sortYear: 2024,
        significance: 'Argues imagination is a material political battleground against technocratic fatalism and carceral futures.',
      },
    ],
    influences: [
      {
        fromId: 'foucault',
        relation: 'extends',
        note: 'Tracks how modern power/knowledge and Panoptic classification migrate into opaque datasets, predictive algorithms, and automated risk scores.',
      },
      {
        fromId: 'crenshaw',
        relation: 'extends',
        note: 'Applies intersectional analysis to expose how algorithmic bias compounds race, gender, class, and disability simultaneously.',
      },
      {
        fromId: 'hayles',
        relation: 'reframes',
        note: 'Pushes posthumanist cognitive assemblages into racial capitalism, asking whose bodies bear the harms of machine nonconscious sorting.',
      },
      {
        fromId: 'baudrillard',
        relation: 'reframes',
        note: 'Shows how predictive models and synthetic AI simulations do not merely mirror society—they pre-emptively generate carceral social reality.',
      },
    ],
  },
];
