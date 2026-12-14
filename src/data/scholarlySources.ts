import type {
  BibliographicSource,
  ScholarlyMonograph,
  Theorist,
  TheoristBibliography,
  ThreadId,
} from '../types/theory';

/**
 * Authoritative primary English editions and respected translations for major theorists.
 * Remaining thinkers automatically synthesize accurate primary editions directly from
 * their canonical works metadata plus strand-matched scholarly companions.
 */
const CURATED_PRIMARY_SOURCES: Record<string, BibliographicSource[]> = {
  plato: [
    {
      id: 'plato-republic',
      category: 'primary',
      authors: ['Plato'],
      editorsOrTranslators: 'G. M. A. Grube & C. D. C. Reeve, Trans.',
      translatorFull: 'G. M. A. Grube and C. D. C. Reeve',
      title: 'Republic',
      edition: '2nd ed.',
      year: '1992',
      originalYear: 'c. 375 BCE',
      publisher: 'Hackett Publishing',
      annotation:
        'Primary source for Books II, III, and X on diegesis vs. mimesis, the allegory of the Cave, the three beds, and the expulsion of imitative poetry.',
    },
    {
      id: 'plato-complete',
      category: 'primary',
      authors: ['Plato'],
      editorsOrTranslators: 'J. M. Cooper, Ed.',
      editorFull: 'John M. Cooper',
      title: 'Complete Works',
      year: '1997',
      originalYear: 'c. 399–348 BCE',
      publisher: 'Hackett Publishing',
      annotation:
        'Standard English scholarly edition containing Ion (on poetic inspiration) and Phaedrus (on rhetoric and writing as pharmakon).',
    },
  ],
  aristotle: [
    {
      id: 'aristotle-poetics',
      category: 'primary',
      authors: ['Aristotle'],
      editorsOrTranslators: 'M. Heath, Trans.',
      translatorFull: 'Malcolm Heath',
      title: 'Poetics',
      year: '1996',
      originalYear: 'c. 335 BCE',
      publisher: 'Penguin Classics',
      annotation:
        'Primary source for Aristotelian mimesis, plot (mythos), peripeteia, anagnorisis, hamartia, and tragic katharsis.',
    },
    {
      id: 'aristotle-rhetoric',
      category: 'primary',
      authors: ['Aristotle'],
      editorsOrTranslators: 'G. A. Kennedy, Trans.',
      translatorFull: 'George A. Kennedy',
      title: 'On Rhetoric: A Theory of Civic Discourse',
      edition: '2nd ed.',
      year: '2007',
      originalYear: 'c. 330 BCE',
      publisher: 'Oxford University Press',
      annotation:
        'Foundational treatise establishing ethos, pathos, logos, metaphor, and persuasive civic style.',
    },
  ],
  longinus: [
    {
      id: 'longinus-sublime',
      category: 'primary',
      authors: ['Longinus'],
      editorsOrTranslators: 'W. H. Fyfe & D. A. Russell, Trans.',
      translatorFull: 'W. H. Fyfe and Donald A. Russell',
      title: 'On the Sublime',
      containerTitle: 'Aristotle: Poetics; Longinus: On the Sublime; Demetrius: On Style',
      year: '1995',
      originalYear: 'c. 50 CE',
      publisher: 'Harvard University Press',
      pages: '159–307',
      annotation:
        'Loeb Classical Library edition of Peri Hypsous detailing the five sources of literary sublimity and aesthetic transport (ekstasis).',
    },
  ],
  descartes: [
    {
      id: 'descartes-meditations',
      category: 'primary',
      authors: ['Descartes, René'],
      editorsOrTranslators: 'J. Cottingham, Trans.',
      translatorFull: 'John Cottingham',
      title: 'Meditations on First Philosophy',
      edition: 'Rev. ed.',
      year: '1996',
      originalYear: '1641',
      publisher: 'Cambridge University Press',
      annotation:
        'Primary text for methodical doubt, the evil demon hypothesis, the cogito, and mind–body dualism.',
    },
  ],
  hume: [
    {
      id: 'hume-taste',
      category: 'primary',
      authors: ['Hume, David'],
      editorsOrTranslators: 'E. F. Miller, Ed.',
      editorFull: 'Eugene F. Miller',
      title: 'Of the Standard of Taste',
      containerTitle: 'Essays: Moral, Political, and Literary',
      year: '1985',
      originalYear: '1757',
      publisher: 'Liberty Fund',
      pages: '226–249',
      annotation:
        'Key Enlightenment essay anchoring aesthetic judgment in empirical sentiment, delicacy of imagination, and the consensus of ideal critics.',
    },
  ],
  kant: [
    {
      id: 'kant-judgment',
      category: 'primary',
      authors: ['Kant, Immanuel'],
      editorsOrTranslators: 'W. S. Pluhar, Trans.',
      translatorFull: 'Werner S. Pluhar',
      title: 'Critique of Judgment',
      year: '1987',
      originalYear: '1790',
      publisher: 'Hackett Publishing',
      annotation:
        'Primary text establishing disinterested aesthetic judgment, purposiveness without purpose, free play of faculties, genius, and the sublime.',
    },
    {
      id: 'kant-pure-reason',
      category: 'primary',
      authors: ['Kant, Immanuel'],
      editorsOrTranslators: 'P. Guyer & A. W. Wood, Trans.',
      translatorFull: 'Paul Guyer and Allen W. Wood',
      title: 'Critique of Pure Reason',
      year: '1998',
      originalYear: '1781',
      publisher: 'Cambridge University Press',
      annotation:
        'Foundational work on transcendental idealism, phenomena versus noumena, and the active mental synthesis of experience.',
    },
  ],
  wollstonecraft: [
    {
      id: 'wollstonecraft-vindication',
      category: 'primary',
      authors: ['Wollstonecraft, Mary'],
      editorsOrTranslators: 'M. Brody, Ed.',
      editorFull: 'Miriam Brody',
      title: 'A Vindication of the Rights of Woman',
      year: '2004',
      originalYear: '1792',
      publisher: 'Penguin Classics',
      annotation:
        'Landmark feminist critique exposing how sentimental novels, conduct literature, and gendered aesthetics enforce female subordination.',
    },
  ],
  hegel: [
    {
      id: 'hegel-aesthetics',
      category: 'primary',
      authors: ['Hegel, Georg Wilhelm Friedrich'],
      editorsOrTranslators: 'T. M. Knox, Trans.',
      translatorFull: 'T. M. Knox',
      title: 'Aesthetics: Lectures on Fine Art',
      year: '1975',
      originalYear: '1835',
      publisher: 'Oxford University Press',
      annotation:
        'Primary source for symbolic, classical, and romantic art forms, dialectical tragedy (Antigone), and the historical evolution of Spirit in art.',
    },
    {
      id: 'hegel-phenomenology',
      category: 'primary',
      authors: ['Hegel, Georg Wilhelm Friedrich'],
      editorsOrTranslators: 'A. V. Miller, Trans.',
      translatorFull: 'A. V. Miller',
      title: 'Phenomenology of Spirit',
      year: '1977',
      originalYear: '1807',
      publisher: 'Oxford University Press',
      annotation:
        'Source of the Master–Slave dialectic of recognition that shaped Marxist, existential feminist, and postcolonial literary theory.',
    },
  ],
  marx: [
    {
      id: 'marx-german-ideology',
      category: 'primary',
      authors: ['Marx, Karl', 'Engels, Friedrich'],
      editorsOrTranslators: 'C. J. Arthur, Ed.',
      editorFull: 'C. J. Arthur',
      title: 'The German Ideology',
      year: '1970',
      originalYear: '1846',
      publisher: 'International Publishers',
      annotation:
        'Primary text formulating historical materialism, the ruling ideas of each epoch, and ideology as camera obscura.',
    },
    {
      id: 'marx-capital-1',
      category: 'primary',
      authors: ['Marx, Karl'],
      editorsOrTranslators: 'B. Fowkes, Trans.',
      translatorFull: 'Ben Fowkes',
      title: 'Capital: A Critique of Political Economy, Volume I',
      year: '1976',
      originalYear: '1867',
      publisher: 'Penguin Classics',
      annotation:
        'Essential source for commodity fetishism, reification, and symptomatic analysis of hidden labor behind social surfaces.',
    },
  ],
  nietzsche: [
    {
      id: 'nietzsche-tragedy-truth',
      category: 'primary',
      authors: ['Nietzsche, Friedrich'],
      editorsOrTranslators: 'R. Speirs, Trans.',
      translatorFull: 'Ronald Speirs',
      title: 'The Birth of Tragedy and Other Writings',
      year: '1999',
      originalYear: '1872–1873',
      publisher: 'Cambridge University Press',
      annotation:
        'Contains both The Birth of Tragedy (Apollonian/Dionysian aesthetics) and On Truth and Lies in a Nonmoral Sense (truth as forgotten metaphor).',
    },
    {
      id: 'nietzsche-genealogy',
      category: 'primary',
      authors: ['Nietzsche, Friedrich'],
      editorsOrTranslators: 'W. Kaufmann & R. J. Hollingdale, Trans.',
      translatorFull: 'Walter Kaufmann and R. J. Hollingdale',
      title: 'On the Genealogy of Morals',
      year: '1989',
      originalYear: '1887',
      publisher: 'Vintage Books',
      annotation:
        'Foundational model for genealogical critique of moral values, perspectivism, and ressentiment.',
    },
  ],
  freud: [
    {
      id: 'freud-dreams',
      category: 'primary',
      authors: ['Freud, Sigmund'],
      editorsOrTranslators: 'J. Strachey, Trans.',
      translatorFull: 'James Strachey',
      title: 'The Interpretation of Dreams',
      year: '2010',
      originalYear: '1899',
      publisher: 'Basic Books',
      annotation:
        'Primary source for manifest vs. latent content, condensation, displacement, and the Oedipus reading of Sophocles and Hamlet.',
    },
    {
      id: 'freud-uncanny',
      category: 'primary',
      authors: ['Freud, Sigmund'],
      editorsOrTranslators: 'D. McLintock, Trans.',
      translatorFull: 'David McLintock',
      title: 'The Uncanny',
      year: '2003',
      originalYear: '1919',
      publisher: 'Penguin Classics',
      annotation:
        'Landmark literary-psychoanalytic essay analyzing E. T. A. Hoffmann’s The Sandman, doubling, repression, and das Unheimliche.',
    },
  ],
  saussure: [
    {
      id: 'saussure-course',
      category: 'primary',
      authors: ['Saussure, Ferdinand de'],
      editorsOrTranslators: 'W. Baskin, Trans.; P. Meisel & H. Saussy, Eds.',
      translatorFull: 'Wade Baskin',
      editorFull: 'Perry Meisel and Haun Saussy',
      title: 'Course in General Linguistics',
      year: '2011',
      originalYear: '1916',
      publisher: 'Columbia University Press',
      annotation:
        'Foundational semiological text defining signifier/signified, arbitrariness, differential value, langue/parole, and synchronic linguistics.',
    },
  ],
  dubois: [
    {
      id: 'dubois-souls',
      category: 'primary',
      authors: ['Du Bois, W. E. B.'],
      editorsOrTranslators: 'H. L. Gates Jr. & T. H. Oliver, Eds.',
      editorFull: 'Henry Louis Gates Jr. and Terri Hume Oliver',
      title: 'The Souls of Black Folk',
      year: '1999',
      originalYear: '1903',
      publisher: 'W. W. Norton',
      annotation:
        'Norton Critical Edition containing Du Bois’s foundational theories of double consciousness, the Veil, the color line, and the Sorrow Songs.',
    },
    {
      id: 'dubois-criteria',
      category: 'primary',
      authors: ['Du Bois, W. E. B.'],
      title: 'Criteria of Negro Art',
      containerTitle: 'The Crisis',
      year: '1926',
      pages: '290–297',
      annotation:
        'Decisive Harlem Renaissance manifesto challenging "disinterested" aesthetics and declaring all art intertwined with truth, beauty, and justice.',
    },
  ],
  woolf: [
    {
      id: 'woolf-room',
      category: 'primary',
      authors: ['Woolf, Virginia'],
      title: 'A Room of One’s Own',
      year: '2005',
      originalYear: '1929',
      publisher: 'Harcourt',
      annotation:
        'Foundational feminist literary treatise on material conditions of authorship, Judith Shakespeare, the gendered sentence, and matrilineal canons.',
    },
    {
      id: 'woolf-common-reader',
      category: 'primary',
      authors: ['Woolf, Virginia'],
      title: 'The Common Reader: First Series',
      year: '1984',
      originalYear: '1925',
      publisher: 'Harcourt',
      annotation:
        'Includes "Modern Fiction" (1919), articulating Woolf’s celebrated "luminous halo" manifesto of modernist interiority.',
    },
  ],
  heidegger: [
    {
      id: 'heidegger-being-time',
      category: 'primary',
      authors: ['Heidegger, Martin'],
      editorsOrTranslators: 'J. Macquarrie & E. Robinson, Trans.',
      translatorFull: 'John Macquarrie and Edward Robinson',
      title: 'Being and Time',
      year: '1962',
      originalYear: '1927',
      publisher: 'Harper & Row',
      annotation:
        'Foundational work of fundamental ontology introducing Dasein, ready-to-hand equipment, and the ontological hermeneutic circle.',
    },
    {
      id: 'heidegger-poetry-language',
      category: 'primary',
      authors: ['Heidegger, Martin'],
      editorsOrTranslators: 'A. Hofstadter, Trans.',
      translatorFull: 'Albert Hofstadter',
      title: 'Poetry, Language, Thought',
      year: '1971',
      originalYear: '1935–1959',
      publisher: 'Harper & Row',
      annotation:
        'Includes "The Origin of the Work of Art" (World vs. Earth strife and truth as aletheia) and late essays on poetic dwelling.',
    },
  ],
  benjamin: [
    {
      id: 'benjamin-illuminations',
      category: 'primary',
      authors: ['Benjamin, Walter'],
      editorsOrTranslators: 'H. Zohn, Trans.; H. Arendt, Ed.',
      translatorFull: 'Harry Zohn',
      editorFull: 'Hannah Arendt',
      title: 'Illuminations: Essays and Reflections',
      year: '1968',
      originalYear: '1923–1940',
      publisher: 'Schocken Books',
      annotation:
        'Landmark collection housing "The Task of the Translator," "The Work of Art in the Age of Mechanical Reproduction," and "Theses on the Philosophy of History."',
    },
    {
      id: 'benjamin-arcades',
      category: 'primary',
      authors: ['Benjamin, Walter'],
      editorsOrTranslators: 'H. Eiland & K. McLaughlin, Trans.',
      translatorFull: 'Howard Eiland and Kevin McLaughlin',
      title: 'The Arcades Project',
      year: '1999',
      originalYear: '1982',
      publisher: 'Belknap Press of Harvard University Press',
      annotation:
        'Monumental unfinished montage excavating nineteenth-century Parisian commodity culture, flânerie, and dialectical images.',
    },
  ],
  shklovsky: [
    {
      id: 'shklovsky-prose',
      category: 'primary',
      authors: ['Shklovsky, Viktor'],
      editorsOrTranslators: 'B. Sher, Trans.',
      translatorFull: 'Benjamin Sher',
      title: 'Theory of Prose',
      year: '1990',
      originalYear: '1925',
      publisher: 'Dalkey Archive Press',
      annotation:
        'Definitive Russian Formalist volume containing "Art as Device" (ostranenie), fabula vs. syuzhet, and the landmark study of Tristram Shandy.',
    },
  ],
  bakhtin: [
    {
      id: 'bakhtin-dialogic',
      category: 'primary',
      authors: ['Bakhtin, Mikhail'],
      editorsOrTranslators: 'C. Emerson & M. Holquist, Trans.; M. Holquist, Ed.',
      translatorFull: 'Caryl Emerson and Michael Holquist',
      editorFull: 'Michael Holquist',
      title: 'The Dialogic Imagination: Four Essays',
      year: '1981',
      originalYear: '1975',
      publisher: 'University of Texas Press',
      annotation:
        'Primary source for heteroglossia, dialogism, epic versus novel, and forms of time and of the chronotope.',
    },
    {
      id: 'bakhtin-dostoevsky',
      category: 'primary',
      authors: ['Bakhtin, Mikhail'],
      editorsOrTranslators: 'C. Emerson, Trans.',
      translatorFull: 'Caryl Emerson',
      title: 'Problems of Dostoevsky’s Poetics',
      year: '1984',
      originalYear: '1929',
      publisher: 'University of Minnesota Press',
      annotation:
        'Seminal treatise defining the polyphonic novel, unfinalizability, double-voiced discourse, and carnivalesque menippean satire.',
    },
  ],
  lacan: [
    {
      id: 'lacan-ecrits',
      category: 'primary',
      authors: ['Lacan, Jacques'],
      editorsOrTranslators: 'B. Fink, Trans.',
      translatorFull: 'Bruce Fink',
      title: 'Écrits: The First Complete Edition in English',
      year: '2006',
      originalYear: '1966',
      publisher: 'W. W. Norton',
      annotation:
        'Complete English edition featuring "Seminar on ‘The Purloined Letter,’" "The Mirror Stage," and "The Instance of the Letter in the Unconscious."',
    },
  ],
  adorno: [
    {
      id: 'adorno-aesthetic-theory',
      category: 'primary',
      authors: ['Adorno, Theodor W.'],
      editorsOrTranslators: 'R. Hullot-Kentor, Trans.',
      translatorFull: 'Robert Hullot-Kentor',
      title: 'Aesthetic Theory',
      year: '1997',
      originalYear: '1970',
      publisher: 'University of Minnesota Press',
      annotation:
        'Posthumous magnum opus articulating autonomous form as sedimented social history, truth content, and negative aesthetics.',
    },
    {
      id: 'adorno-dialectic',
      category: 'primary',
      authors: ['Horkheimer, Max', 'Adorno, Theodor W.'],
      editorsOrTranslators: 'E. Jephcott, Trans.',
      translatorFull: 'Edmund Jephcott',
      title: 'Dialectic of Enlightenment: Philosophical Fragments',
      year: '2002',
      originalYear: '1944',
      publisher: 'Stanford University Press',
      annotation:
        'Foundational Frankfurt School critique of instrumental reason, Odysseus and the Sirens, and "The Culture Industry: Enlightenment as Mass Deception."',
    },
  ],
  beauvoir: [
    {
      id: 'beauvoir-second-sex',
      category: 'primary',
      authors: ['Beauvoir, Simone de'],
      editorsOrTranslators: 'C. Borde & S. Malovany-Chevallier, Trans.',
      translatorFull: 'Constance Borde and Sheila Malovany-Chevallier',
      title: 'The Second Sex',
      year: '2010',
      originalYear: '1949',
      publisher: 'Alfred A. Knopf',
      annotation:
        'Unabridged scholarly translation containing Beauvoir’s existential feminism, "Woman as Other," transcendence vs. immanence, and myth-criticism of canonical male authors.',
    },
  ],
  barthes: [
    {
      id: 'barthes-image-music-text',
      category: 'primary',
      authors: ['Barthes, Roland'],
      editorsOrTranslators: 'S. Heath, Trans.',
      translatorFull: 'Stephen Heath',
      title: 'Image–Music–Text',
      year: '1977',
      originalYear: '1961–1973',
      publisher: 'Hill and Wang',
      annotation:
        'Contains "The Death of the Author," "From Work to Text," "Introduction to the Structural Analysis of Narratives," and "The Grain of the Voice."',
    },
    {
      id: 'barthes-sz',
      category: 'primary',
      authors: ['Barthes, Roland'],
      editorsOrTranslators: 'R. Miller, Trans.',
      translatorFull: 'Richard Miller',
      title: 'S/Z: An Essay',
      year: '1974',
      originalYear: '1970',
      publisher: 'Hill and Wang',
      annotation:
        'Landmark transition from structuralism to poststructuralism introducing readerly vs. writerly texts and the five braided narrative codes.',
    },
  ],
  fanon: [
    {
      id: 'fanon-black-skin',
      category: 'primary',
      authors: ['Fanon, Frantz'],
      editorsOrTranslators: 'R. Philcox, Trans.',
      translatorFull: 'Richard Philcox',
      title: 'Black Skin, White Masks',
      year: '2008',
      originalYear: '1952',
      publisher: 'Grove Press',
      annotation:
        'Foundational study of colonial linguistic alienation, sociogeny, the epidermal racial schema, and the breakdown of Hegelian recognition.',
    },
    {
      id: 'fanon-wretched',
      category: 'primary',
      authors: ['Fanon, Frantz'],
      editorsOrTranslators: 'R. Philcox, Trans.',
      translatorFull: 'Richard Philcox',
      title: 'The Wretched of the Earth',
      year: '2004',
      originalYear: '1961',
      publisher: 'Grove Press',
      annotation:
        'Includes "On National Culture," mapping the Manichean colonial world and the three phases of colonized literary consciousness.',
    },
  ],
  foucault: [
    {
      id: 'foucault-discipline',
      category: 'primary',
      authors: ['Foucault, Michel'],
      editorsOrTranslators: 'A. Sheridan, Trans.',
      translatorFull: 'Alan Sheridan',
      title: 'Discipline and Punish: The Birth of the Prison',
      year: '1977',
      originalYear: '1975',
      publisher: 'Pantheon Books',
      annotation:
        'Primary text for disciplinary power, panopticism, normalizing surveillance, and power/knowledge.',
    },
    {
      id: 'foucault-language-countermemory',
      category: 'primary',
      authors: ['Foucault, Michel'],
      editorsOrTranslators: 'D. F. Bouchard, Ed. & Trans.',
      editorFull: 'Donald F. Bouchard',
      translatorFull: 'Donald F. Bouchard and Sherry Simon',
      title: 'Language, Counter-Memory, Practice: Selected Essays and Interviews',
      year: '1977',
      originalYear: '1963–1972',
      publisher: 'Cornell University Press',
      annotation:
        'Contains the canonical essay "What Is an Author?" (1969) alongside "Nietzsche, Genealogy, History."',
    },
  ],
  baudrillard: [
    {
      id: 'baudrillard-simulacra',
      category: 'primary',
      authors: ['Baudrillard, Jean'],
      editorsOrTranslators: 'S. F. Glaser, Trans.',
      translatorFull: 'Sheila Faria Glaser',
      title: 'Simulacra and Simulation',
      year: '1994',
      originalYear: '1981',
      publisher: 'University of Michigan Press',
      annotation:
        'Definitive text on the precession of simulacra, the four orders of the image, hyperreality, and deterrence machines.',
    },
  ],
  derrida: [
    {
      id: 'derrida-grammatology',
      category: 'primary',
      authors: ['Derrida, Jacques'],
      editorsOrTranslators: 'G. C. Spivak, Trans.',
      translatorFull: 'Gayatri Chakravorty Spivak',
      title: 'Of Grammatology',
      edition: '40th anniversary ed.',
      year: '2016',
      originalYear: '1967',
      publisher: 'Johns Hopkins University Press',
      annotation:
        'Foundational work of deconstruction critiquing Saussurean phonocentrism, logocentrism, the supplement, and "there is no outside-text."',
    },
    {
      id: 'derrida-writing-difference',
      category: 'primary',
      authors: ['Derrida, Jacques'],
      editorsOrTranslators: 'A. Bass, Trans.',
      translatorFull: 'Alan Bass',
      title: 'Writing and Difference',
      year: '1978',
      originalYear: '1967',
      publisher: 'University of Chicago Press',
      annotation:
        'Contains "Structure, Sign, and Play in the Discourse of the Human Sciences," marking the inaugural rupture of poststructuralism.',
    },
  ],
  said: [
    {
      id: 'said-orientalism',
      category: 'primary',
      authors: ['Said, Edward W.'],
      title: 'Orientalism',
      year: '1978',
      publisher: 'Pantheon Books',
      annotation:
        'Landmark study exposing how Western literary, philological, and travel archives discursively manufactured "the Orient" for imperial domination.',
    },
    {
      id: 'said-culture-imperialism',
      category: 'primary',
      authors: ['Said, Edward W.'],
      title: 'Culture and Imperialism',
      year: '1993',
      publisher: 'Alfred A. Knopf',
      annotation:
        'Develops contrapuntal reading across Jane Austen, Joseph Conrad, Albert Camus, and anticolonial resistance literature.',
    },
  ],
  spivak: [
    {
      id: 'spivak-subaltern',
      category: 'primary',
      authors: ['Spivak, Gayatri Chakravorty'],
      editorsOrTranslators: 'C. Nelson & L. Grossberg, Eds.',
      editorFull: 'Cary Nelson and Lawrence Grossberg',
      title: 'Can the Subaltern Speak?',
      containerTitle: 'Marxism and the Interpretation of Culture',
      year: '1988',
      publisher: 'University of Illinois Press',
      pages: '271–313',
      annotation:
        'Canonical postcolonial-feminist essay distinguishing vertreten vs. darstellen and diagnosing epistemic violence against subaltern women.',
    },
    {
      id: 'spivak-critique',
      category: 'primary',
      authors: ['Spivak, Gayatri Chakravorty'],
      title: 'A Critique of Postcolonial Reason: Toward a History of the Vanishing Present',
      year: '1999',
      publisher: 'Harvard University Press',
      annotation:
        'Traces the foreclosed "native informant" across Kant, Hegel, Marx, Charlotte Brontë, Jean Rhys, and globalized culture.',
    },
  ],
  hooks: [
    {
      id: 'hooks-black-looks',
      category: 'primary',
      authors: ['hooks, bell'],
      title: 'Black Looks: Race and Representation',
      year: '1992',
      publisher: 'South End Press',
      annotation:
        'Contains "The Oppositional Gaze: Black Female Spectators" and "Eating the Other," foundational texts in Black feminist cultural criticism.',
    },
    {
      id: 'hooks-teaching',
      category: 'primary',
      authors: ['hooks, bell'],
      title: 'Teaching to Transgress: Education as the Practice of Freedom',
      year: '1994',
      publisher: 'Routledge',
      annotation:
        'Articulates "Theory as Liberatory Practice" and engaged pedagogy bridging feminist critique, accessibility, and collective healing.',
    },
    {
      id: 'hooks-yearning',
      category: 'primary',
      authors: ['hooks, bell'],
      title: 'Yearning: Race, Gender, and Cultural Politics',
      year: '1990',
      publisher: 'South End Press',
      annotation:
        'Introduces "Choosing the Margin as a Space of Radical Openness" and "Homeplace: A Site of Resistance."',
    },
  ],
  butler: [
    {
      id: 'butler-gender-trouble',
      category: 'primary',
      authors: ['Butler, Judith'],
      title: 'Gender Trouble: Feminism and the Subversion of Identity',
      year: '1990',
      publisher: 'Routledge',
      annotation:
        'Foundational treatise formulating gender performativity, the heterosexual matrix, and subversive parody.',
    },
    {
      id: 'butler-bodies',
      category: 'primary',
      authors: ['Butler, Judith'],
      title: 'Bodies That Matter: On the Discursive Limits of "Sex"',
      year: '1993',
      publisher: 'Routledge',
      annotation:
        'Clarifies discursive materialization, Derridean citationality, abjection, and close readings of Willa Cather and Nella Larsen.',
    },
  ],
  haraway: [
    {
      id: 'haraway-simians',
      category: 'primary',
      authors: ['Haraway, Donna J.'],
      title: 'Simians, Cyborgs, and Women: The Reinvention of Nature',
      year: '1991',
      publisher: 'Routledge',
      annotation:
        'Collects "A Cyborg Manifesto" (1985) and "Situated Knowledges" (1988), foundational texts of feminist science studies and posthumanism.',
    },
    {
      id: 'haraway-trouble',
      category: 'primary',
      authors: ['Haraway, Donna J.'],
      title: 'Staying with the Trouble: Making Kin in the Chthulucene',
      year: '2016',
      publisher: 'Duke University Press',
      annotation:
        'Articulates sympoiesis, response-ability, oddkin, and multispecies speculative fabulation (SF).',
    },
  ],
  latour: [
    {
      id: 'latour-modern',
      category: 'primary',
      authors: ['Latour, Bruno'],
      editorsOrTranslators: 'C. Porter, Trans.',
      translatorFull: 'Catherine Porter',
      title: 'We Have Never Been Modern',
      year: '1993',
      originalYear: '1991',
      publisher: 'Harvard University Press',
      annotation:
        'Exposes the Modern Constitution’s false separation of Nature and Society and maps proliferating hybrid actor-networks.',
    },
    {
      id: 'latour-steam',
      category: 'primary',
      authors: ['Latour, Bruno'],
      title: 'Why Has Critique Run out of Steam? From Matters of Fact to Matters of Concern',
      containerTitle: 'Critical Inquiry',
      year: '2004',
      pages: '225–248',
      annotation:
        'Catalytic essay questioning reflexive suspicious debunking and proposing constructive assembly of matters of concern.',
    },
  ],
  nussbaum: [
    {
      id: 'nussbaum-loves-knowledge',
      category: 'primary',
      authors: ['Nussbaum, Martha C.'],
      title: 'Love’s Knowledge: Essays on Philosophy and Literature',
      year: '1990',
      publisher: 'Oxford University Press',
      annotation:
        'Argues that literary form is indispensable to ethical philosophy through Aristotelian readings of Henry James, Dickens, and Proust.',
    },
    {
      id: 'nussbaum-poetic-justice',
      category: 'primary',
      authors: ['Nussbaum, Martha C.'],
      title: 'Poetic Justice: The Literary Imagination and Public Life',
      year: '1995',
      publisher: 'Beacon Press',
      annotation:
        'Defends narrative imagination and "fancy" in democratic citizenship and legal judgment against utilitarian reduction.',
    },
  ],
  felski: [
    {
      id: 'felski-limits',
      category: 'primary',
      authors: ['Felski, Rita'],
      title: 'The Limits of Critique',
      year: '2015',
      publisher: 'University of Chicago Press',
      annotation:
        'Landmark manifesto of postcritique diagnosing the mood and rhetoric of suspicious reading and proposing Latourian attachment.',
    },
    {
      id: 'felski-uses',
      category: 'primary',
      authors: ['Felski, Rita'],
      title: 'Uses of Literature',
      year: '2008',
      publisher: 'Blackwell Publishing',
      annotation:
        'Rehabilitates four foundational modes of literary engagement: recognition, enchantment, knowledge, and shock.',
    },
  ],
  chalmers: [
    {
      id: 'chalmers-reality-plus',
      category: 'primary',
      authors: ['Chalmers, David J.'],
      title: 'Reality+: Virtual Worlds and the Problems of Philosophy',
      year: '2022',
      publisher: 'W. W. Norton',
      annotation:
        'Defends virtual realism, arguing that digital and simulated worlds are genuinely real habitats capable of authentic meaning and value.',
    },
    {
      id: 'chalmers-conscious-mind',
      category: 'primary',
      authors: ['Chalmers, David J.'],
      title: 'The Conscious Mind: In Search of a Fundamental Theory',
      year: '1996',
      publisher: 'Oxford University Press',
      annotation:
        'Formulates the Hard Problem of consciousness and the irreducibility of first-person subjective qualia.',
    },
  ],
  morton: [
    {
      id: 'morton-hyperobjects',
      category: 'primary',
      authors: ['Morton, Timothy'],
      title: 'Hyperobjects: Philosophy and Ecology after the End of the World',
      year: '2013',
      publisher: 'University of Minnesota Press',
      annotation:
        'Defines hyperobjects across five traits (viscosity, nonlocality, temporal undulation, phasing, interobjectivity) and dark ecology.',
    },
    {
      id: 'morton-ecology',
      category: 'primary',
      authors: ['Morton, Timothy'],
      title: 'Ecology without Nature: Rethinking Environmental Aesthetics',
      year: '2007',
      publisher: 'Harvard University Press',
      annotation:
        'Deconstructs pastoral "Nature" and ecomimesis as aesthetic barriers to authentic ecological coexistence.',
    },
  ],
  rosenblatt: [
    {
      id: 'rosenblatt-reader-text-poem',
      category: 'primary',
      authors: ['Rosenblatt, Louise M.'],
      title: 'The Reader, the Text, the Poem: The Transactional Theory of the Literary Work',
      year: '1978',
      publisher: 'Southern Illinois University Press',
      annotation:
        'Foundational formulation of transactional reader-response theory, separating the physical text from the evoked poem and distinguishing efferent from aesthetic reading.',
    },
    {
      id: 'rosenblatt-literature-exploration',
      category: 'primary',
      authors: ['Rosenblatt, Louise M.'],
      title: 'Literature as Exploration',
      edition: '5th ed.',
      year: '1995',
      originalYear: '1938',
      publisher: 'Modern Language Association',
      annotation:
        'Landmark democratic defense of active, experiential reading decades before 1970s reception theory.',
    },
    {
      id: 'rosenblatt-making-meaning',
      category: 'primary',
      authors: ['Rosenblatt, Louise M.'],
      title: 'Making Meaning with Texts: Selected Essays',
      year: '2005',
      publisher: 'Heinemann',
      annotation:
        'Collects seven decades of essays bridging pragmatism, transactional reading theory, and literary pedagogy.',
    },
  ],
  morrison: [
    {
      id: 'morrison-playing-in-the-dark',
      category: 'primary',
      authors: ['Morrison, Toni'],
      title: 'Playing in the Dark: Whiteness and the Literary Imagination',
      year: '1992',
      publisher: 'Harvard University Press',
      annotation:
        'Watershed work of literary criticism exposing how a fabricated "Africanist presence" structures canonical white American literature.',
    },
    {
      id: 'morrison-unspeakable',
      category: 'primary',
      authors: ['Morrison, Toni'],
      title: 'Unspeakable Things Unspoken: The Afro-American Presence in American Literature',
      containerTitle: 'Michigan Quarterly Review',
      year: '1989',
      pages: '1–34',
      annotation:
        'Seminal lecture challenging Eurocentric canon-formation and modeling close structural reading of racial subtext.',
    },
    {
      id: 'morrison-origin-of-others',
      category: 'primary',
      authors: ['Morrison, Toni'],
      title: 'The Origin of Others',
      year: '2017',
      publisher: 'Harvard University Press',
      annotation:
        'Charles Eliot Norton Lectures examining race, literary othering, colorism, and the moral work of narrative.',
    },
  ],
  jameson: [
    {
      id: 'jameson-political-unconscious',
      category: 'primary',
      authors: ['Jameson, Fredric'],
      title: 'The Political Unconscious: Narrative as a Socially Symbolic Act',
      year: '1981',
      publisher: 'Cornell University Press',
      annotation:
        'Landmark Marxist literary treatise formulating the three interpretive horizons, ideologemes, and "Always historicize!"',
    },
    {
      id: 'jameson-marxism-form',
      category: 'primary',
      authors: ['Jameson, Fredric'],
      title: 'Marxism and Form: Twentieth-Century Dialectical Theories of Literature',
      year: '1971',
      publisher: 'Princeton University Press',
      annotation:
        'Pathbreaking synthesis introducing Adorno, Benjamin, Marcuse, Lukács, and Sartre’s dialectical criticism to English-language theory.',
    },
    {
      id: 'jameson-postmodernism',
      category: 'primary',
      authors: ['Jameson, Fredric'],
      title: 'Postmodernism, or, The Cultural Logic of Late Capitalism',
      year: '1991',
      publisher: 'Duke University Press',
      annotation:
        'Foundational analysis of pastiche, depthlessness, the waning of affect, architecture, and cognitive mapping in multinational capital.',
    },
  ],
  fish: [
    {
      id: 'fish-text-in-class',
      category: 'primary',
      authors: ['Fish, Stanley'],
      title: 'Is There a Text in This Class? The Authority of Interpretive Communities',
      year: '1980',
      publisher: 'Harvard University Press',
      annotation:
        'Watershed reader-response collection introducing interpretive communities and dismantling rigid splits between objective text and subjective reader.',
    },
    {
      id: 'fish-surprised-by-sin',
      category: 'primary',
      authors: ['Fish, Stanley'],
      title: 'Surprised by Sin: The Reader in Paradise Lost',
      edition: '2nd ed.',
      year: '1997',
      originalYear: '1967',
      publisher: 'Harvard University Press',
      annotation:
        'Pioneering temporal reading of Milton demonstrating how syntactic traps educate the reader’s fallen judgment.',
    },
    {
      id: 'fish-self-consuming',
      category: 'primary',
      authors: ['Fish, Stanley'],
      title: 'Self-Consuming Artifacts: The Experience of Seventeenth-Century Literature',
      year: '1972',
      publisher: 'University of California Press',
      annotation:
        'Formulates "affective stylistics" to trace the temporal experience of reading across Donne, Herbert, Bunyan, and Bacon.',
    },
  ],
  christian: [
    {
      id: 'christian-race-for-theory',
      category: 'primary',
      authors: ['Christian, Barbara'],
      title: 'The Race for Theory',
      containerTitle: 'Cultural Critique',
      year: '1987',
      pages: '51–63',
      annotation:
        'Landmark polemic challenging hegemonic 1980s high-theory jargon and affirming that people of color theorize through narrative, metaphor, and dynamic form.',
    },
    {
      id: 'christian-black-feminist-criticism',
      category: 'primary',
      authors: ['Christian, Barbara'],
      title: 'Black Feminist Criticism: Perspectives on Black Women Writers',
      year: '1985',
      publisher: 'Pergamon Press',
      annotation:
        'Pioneering critical collection reading Paule Marshall, Audre Lorde, Alice Walker, and Toni Morrison as theoretical and aesthetic innovators.',
    },
    {
      id: 'christian-black-women-novelists',
      category: 'primary',
      authors: ['Christian, Barbara'],
      title: 'Black Women Novelists: The Development of a Tradition, 1892–1976',
      year: '1980',
      publisher: 'Greenwood Press',
      annotation:
        'First comprehensive literary history tracing Black women’s fiction from Frances Harper and Nella Larsen to Toni Morrison and Alice Walker.',
    },
  ],
  hartman: [
    {
      id: 'hartman-venus-two-acts',
      category: 'primary',
      authors: ['Hartman, Saidiya'],
      title: 'Venus in Two Acts',
      containerTitle: 'Small Axe',
      year: '2008',
      pages: '1–14',
      annotation:
        'Defining methodological essay confronting archival violence and formulating "critical fabulation" to honor obscured enslaved lives without false consolation.',
    },
    {
      id: 'hartman-scenes-subjection',
      category: 'primary',
      authors: ['Hartman, Saidiya'],
      title: 'Scenes of Subjection: Terror, Slavery, and Self-Making in Nineteenth-Century America',
      year: '1997',
      publisher: 'Oxford University Press',
      annotation:
        'Foundational study critiquing sentimental empathy and uncovering everyday racial terror across slavery and emancipation.',
    },
    {
      id: 'hartman-lose-your-mother',
      category: 'primary',
      authors: ['Hartman, Saidiya'],
      title: 'Lose Your Mother: A Journey Along the Atlantic Slave Route',
      year: '2007',
      publisher: 'Farrar, Straus and Giroux',
      annotation:
        'Blends historical investigation and memoir to conceptualize the enduring "afterlife of slavery."',
    },
    {
      id: 'hartman-wayward-lives',
      category: 'primary',
      authors: ['Hartman, Saidiya'],
      title: 'Wayward Lives, Beautiful Experiments: Intimate Histories of Riotous Black Girls, Troublesome Women, and Queer Radicals',
      year: '2019',
      publisher: 'W. W. Norton',
      annotation:
        'Applies close critical fabulation to archival fragments of early twentieth-century Black women’s intimate freedom struggles.',
    },
  ],
  sharpe: [
    {
      id: 'sharpe-in-the-wake',
      category: 'primary',
      authors: ['Sharpe, Christina'],
      title: 'In the Wake: On Blackness and Being',
      year: '2016',
      publisher: 'Duke University Press',
      annotation:
        'Seminal study organizing Black literary, visual, and archival theory around the Wake, the Ship, the Hold, the Weather, wake work, and redaction/annotation.',
    },
    {
      id: 'sharpe-monstrous-intimacies',
      category: 'primary',
      authors: ['Sharpe, Christina'],
      title: 'Monstrous Intimacies: Making Post-Slavery Subjects',
      year: '2010',
      publisher: 'Duke University Press',
      annotation:
        'Examines how post-slavery violence, sexuality, and visual culture shape ongoing Black subject formation.',
    },
    {
      id: 'sharpe-ordinary-notes',
      category: 'primary',
      authors: ['Sharpe, Christina'],
      title: 'Ordinary Notes',
      year: '2023',
      publisher: 'Farrar, Straus and Giroux',
      annotation:
        'Experimental archive of 248 linked reflections reading Black literature, photography, beauty, and survival.',
    },
  ],
  'ruha-benjamin': [
    {
      id: 'benjamin-race-after-tech',
      category: 'primary',
      authors: ['Benjamin, Ruha'],
      title: 'Race After Technology: Abolitionist Tools for the New Jim Code',
      year: '2019',
      publisher: 'Polity Press',
      annotation:
        'Field-defining investigation showing how automated algorithms, datasets, and AI systems encode racial hierarchy behind claims of neutral objectivity.',
    },
    {
      id: 'benjamin-viral-justice',
      category: 'primary',
      authors: ['Benjamin, Ruha'],
      title: 'Viral Justice: How We Grow the World We Want',
      year: '2022',
      publisher: 'Princeton University Press',
      annotation:
        'Connects algorithmic harm, healthcare inequity, and grassroots solidarity into an abolitionist framework of everyday repair.',
    },
    {
      id: 'benjamin-imagination',
      category: 'primary',
      authors: ['Benjamin, Ruha'],
      title: 'Imagination: A Manifesto',
      year: '2024',
      publisher: 'W. W. Norton',
      annotation:
        'Reclaims collective imagination as a material counterweight to technocratic fatalism and automated inequity.',
    },
  ],
};

/**
 * Authoritative scholarly reference companions mapped to conceptual strands.
 * Every citation is a real, standard academic monograph or reference work.
 */
const STRAND_SCHOLARLY_COMPANIONS: Record<ThreadId, BibliographicSource[]> = {
  'reality-hyperreality': [
    {
      id: 'ref-norton-3rd',
      category: 'reference',
      authors: ['Leitch, Vincent B.', 'Cain, William E.', 'Finke, Laurie A.', 'McGowan, John'],
      editorsOrTranslators: 'V. B. Leitch et al., Eds.',
      editorFull: 'Vincent B. Leitch et al.',
      title: 'The Norton Anthology of Theory and Criticism',
      edition: '3rd ed.',
      year: '2018',
      publisher: 'W. W. Norton',
      annotation:
        'Standard university reference anthology contextualizing ontology, mimesis, phenomenology, and postmodern theory across Western and global criticism.',
    },
    {
      id: 'sec-halliwell-mimesis',
      category: 'secondary',
      authors: ['Halliwell, Stephen'],
      title: 'The Aesthetics of Mimesis: Ancient Texts and Modern Problems',
      year: '2002',
      publisher: 'Princeton University Press',
      annotation:
        'Authoritative philosophical history tracing how theories of representation and reality evolved from Plato and Aristotle into modern criticism.',
    },
  ],
  mimesis: [
    {
      id: 'sec-auerbach-mimesis-ref',
      category: 'secondary',
      authors: ['Auerbach, Erich'],
      editorsOrTranslators: 'W. R. Trask, Trans.',
      translatorFull: 'Willard R. Trask',
      title: 'Mimesis: The Representation of Reality in Western Literature',
      edition: '50th anniversary ed.',
      year: '2003',
      originalYear: '1946',
      publisher: 'Princeton University Press',
      annotation:
        'Classic comparative study tracing literary realism and representational styles from Homer and Genesis to Virginia Woolf.',
    },
    {
      id: 'sec-abrams-mirror',
      category: 'secondary',
      authors: ['Abrams, M. H.'],
      title: 'The Mirror and the Lamp: Romantic Theory and the Critical Tradition',
      year: '1953',
      publisher: 'Oxford University Press',
      annotation:
        'Foundational taxonomy dividing literary theories into mimetic, pragmatic, expressive, and objective orientations.',
    },
  ],
  'form-sign': [
    {
      id: 'sec-culler-structuralist',
      category: 'secondary',
      authors: ['Culler, Jonathan'],
      title: 'Structuralist Poetics: Structuralism, Linguistics, and the Study of Literature',
      year: '1975',
      publisher: 'Cornell University Press',
      annotation:
        'Definitive critical exposition of Saussurean linguistics, Russian Formalism, Roland Barthes, and structuralist narrative theory.',
    },
    {
      id: 'sec-eagleton-theory',
      category: 'secondary',
      authors: ['Eagleton, Terry'],
      title: 'Literary Theory: An Introduction',
      edition: 'Anniversary ed.',
      year: '2008',
      originalYear: '1983',
      publisher: 'University of Minnesota Press',
      annotation:
        'Widely cited critical synthesis tracking formalism, structuralism, phenomenology, psychoanalysis, and poststructuralism.',
    },
  ],
  'power-history': [
    {
      id: 'sec-jameson-political',
      category: 'secondary',
      authors: ['Jameson, Fredric'],
      title: 'The Political Unconscious: Narrative as a Socially Symbolic Act',
      year: '1981',
      publisher: 'Cornell University Press',
      annotation:
        'Landmark synthesis of Marxist historical critique, structuralist form, and symptomatic ideological interpretation.',
    },
    {
      id: 'sec-williams-marxism',
      category: 'secondary',
      authors: ['Williams, Raymond'],
      title: 'Marxism and Literature',
      year: '1977',
      publisher: 'Oxford University Press',
      annotation:
        'Essential critical study refining base/superstructure, hegemony, dominant/residual/emergent cultures, and structures of feeling.',
    },
  ],
  'psyche-subject': [
    {
      id: 'sec-brooks-reading',
      category: 'secondary',
      authors: ['Brooks, Peter'],
      title: 'Reading for the Plot: Design and Intention in Narrative',
      year: '1984',
      publisher: 'Harvard University Press',
      annotation:
        'Seminal study uniting Freudian drive theory and narratology to explain narrative desire, repetition, and closure.',
    },
    {
      id: 'sec-felman-literature',
      category: 'secondary',
      authors: ['Felman, Shoshana'],
      editorsOrTranslators: 'S. Felman, Ed.',
      editorFull: 'Shoshana Felman',
      title: 'Literature and Psychoanalysis: The Question of Reading: Otherwise',
      year: '1982',
      publisher: 'Johns Hopkins University Press',
      annotation:
        'Influential collection modeling non-reductive dialogue between literary texts and Freudian/Lacanian psychoanalysis.',
    },
  ],
  'reader-play': [
    {
      id: 'sec-holub-reception',
      category: 'secondary',
      authors: ['Holub, Robert C.'],
      title: 'Reception Theory: A Critical Introduction',
      year: '1984',
      publisher: 'Methuen',
      annotation:
        'Clear scholarly guide to Constance School reception aesthetics (Wolfgang Iser, Hans Robert Jauss) and Gadamerian hermeneutics.',
    },
    {
      id: 'sec-culler-deconstruction',
      category: 'secondary',
      authors: ['Culler, Jonathan'],
      title: 'On Deconstruction: Theory and Criticism after Structuralism',
      year: '1982',
      publisher: 'Cornell University Press',
      annotation:
        'Authoritative exposition of Derridean reading, reader-response theory, and poststructuralist play.',
    },
  ],
  'body-media': [
    {
      id: 'sec-kittler-gramophone',
      category: 'secondary',
      authors: ['Kittler, Friedrich A.'],
      editorsOrTranslators: 'G. Winthrop-Young & M. Wutz, Trans.',
      translatorFull: 'Geoffrey Winthrop-Young and Michael Wutz',
      title: 'Gramophone, Film, Typewriter',
      year: '1999',
      originalYear: '1986',
      publisher: 'Stanford University Press',
      annotation:
        'Foundational media-archaeology text examining how technical storage media reshape literature, subjectivity, and sensory perception.',
    },
    {
      id: 'sec-peters-marvelous',
      category: 'secondary',
      authors: ['Peters, John Durham'],
      title: 'The Marvelous Clouds: Toward a Philosophy of Elemental Media',
      year: '2015',
      publisher: 'University of Chicago Press',
      annotation:
        'Expands McLuhanite and posthumanist media theory into infrastructural and ecological philosophy.',
    },
  ],
  'gender-identity': [
    {
      id: 'sec-moi-sexual',
      category: 'secondary',
      authors: ['Moi, Toril'],
      title: 'Sexual/Textual Politics: Feminist Literary Theory',
      edition: '2nd ed.',
      year: '2002',
      originalYear: '1985',
      publisher: 'Routledge',
      annotation:
        'Classic comparative study bridging Anglo-American feminist criticism (Woolf, Showalter) and French feminist theory (Cixous, Irigaray, Kristeva).',
    },
    {
      id: 'sec-collins-black-feminist',
      category: 'secondary',
      authors: ['Collins, Patricia Hill'],
      title: 'Black Feminist Thought: Knowledge, Consciousness, and the Politics of Empowerment',
      edition: '2nd ed.',
      year: '2000',
      originalYear: '1990',
      publisher: 'Routledge',
      annotation:
        'Foundational work contextualizing intersectionality, Black feminist epistemology, and bell hooks’s cultural criticism.',
    },
  ],
  'race-empire': [
    {
      id: 'sec-young-postcolonialism',
      category: 'secondary',
      authors: ['Young, Robert J. C.'],
      title: 'Postcolonialism: An Historical Introduction',
      year: '2001',
      publisher: 'Blackwell Publishing',
      annotation:
        'Comprehensive intellectual history situating Fanon, Said, Spivak, Bhabha, and anticolonial liberation movements.',
    },
    {
      id: 'sec-gates-signifying',
      category: 'secondary',
      authors: ['Gates, Henry Louis, Jr.'],
      title: 'The Signifying Monkey: A Theory of African-American Literary Criticism',
      year: '1988',
      publisher: 'Oxford University Press',
      annotation:
        'Landmark synthesis of African American vernacular theory, double-voiced discourse, and Du Boisian literary heritage.',
    },
  ],
  'nature-ecology': [
    {
      id: 'sec-garrard-ecocriticism',
      category: 'secondary',
      authors: ['Garrard, Greg'],
      title: 'Ecocriticism',
      edition: '3rd ed.',
      year: '2023',
      originalYear: '2004',
      publisher: 'Routledge',
      annotation:
        'Standard scholarly handbook mapping pastoral, wilderness, pollution, animal studies, and Anthropocene literary criticism.',
    },
    {
      id: 'sec-buell-future',
      category: 'secondary',
      authors: ['Buell, Lawrence'],
      title: 'The Future of Environmental Criticism: Environmental Crisis and Literary Imagination',
      year: '2005',
      publisher: 'Blackwell Publishing',
      annotation:
        'Authoritative survey charting first-wave conservation ecocriticism through second-wave environmental justice and global ecology.',
    },
  ],
  'ethics-value': [
    {
      id: 'sec-booth-company',
      category: 'secondary',
      authors: ['Booth, Wayne C.'],
      title: 'The Company We Keep: An Ethics of Fiction',
      year: '1988',
      publisher: 'University of California Press',
      annotation:
        'Classic defense of ethical literary criticism examining narrative friendship, implied authors, and moral responsibility.',
    },
    {
      id: 'sec-gibson-postmodernity',
      category: 'secondary',
      authors: ['Gibson, Andrew'],
      title: 'Postmodernity, Ethics and the Novel: From Leavis to Levinas',
      year: '1999',
      publisher: 'Routledge',
      annotation:
        'Traces the ethical turn in twentieth-century literary theory from humanist moral criticism to Levinasian alterity.',
    },
  ],
  'aesthetics-sublime': [
    {
      id: 'sec-eagleton-ideology-aesthetic',
      category: 'secondary',
      authors: ['Eagleton, Terry'],
      title: 'The Ideology of the Aesthetic',
      year: '1990',
      publisher: 'Blackwell Publishing',
      annotation:
        'Magisterial philosophical history of modern aesthetics from Burke and Kant through Hegel, Nietzsche, Benjamin, and Adorno.',
    },
    {
      id: 'sec-shaw-sublime',
      category: 'secondary',
      authors: ['Shaw, Philip'],
      title: 'The Sublime',
      edition: '2nd ed.',
      year: '2017',
      originalYear: '2006',
      publisher: 'Routledge',
      annotation:
        'Clear scholarly companion tracing the sublime from Longinus and Burke through Kantian transcendence and postmodern aesthetics.',
    },
  ],
  'world-translation': [
    {
      id: 'sec-damrosch-world',
      category: 'secondary',
      authors: ['Damrosch, David'],
      title: 'What Is World Literature?',
      year: '2003',
      publisher: 'Princeton University Press',
      annotation:
        'Foundational study defining world literature as circulation and translation across linguistic and cultural borders.',
    },
    {
      id: 'sec-venuti-invisibility',
      category: 'secondary',
      authors: ['Venuti, Lawrence'],
      title: 'The Translator’s Invisibility: A History of Translation',
      edition: '3rd ed.',
      year: '2018',
      originalYear: '1995',
      publisher: 'Routledge',
      annotation:
        'Essential theoretical work contrasting domesticating fluency against foreignizing translation ethics from Schleiermacher and Benjamin onward.',
    },
  ],
};

const GENERAL_REFERENCE_COMPANION: BibliographicSource = {
  id: 'ref-johns-hopkins-guide',
  category: 'reference',
  authors: ['Groden, Michael', 'Kreiswirth, Martin', 'Szeman, Imre'],
  editorsOrTranslators: 'M. Groden, M. Kreiswirth, & I. Szeman, Eds.',
  editorFull: 'Michael Groden, Martin Kreiswirth, and Imre Szeman',
  title: 'The Johns Hopkins Guide to Literary Theory and Criticism',
  edition: '2nd ed.',
  year: '2005',
  publisher: 'Johns Hopkins University Press',
  annotation:
    'Comprehensive academic encyclopedia documenting key concepts, critical movements, and intellectual genealogies across literary theory.',
};

const STANFORD_ENCYCLOPEDIA_REF: BibliographicSource = {
  id: 'ref-sep',
  category: 'reference',
  authors: ['Zalta, Edward N.', 'Nodelman, Uri'],
  editorsOrTranslators: 'E. N. Zalta & U. Nodelman, Eds.',
  editorFull: 'Edward N. Zalta and Uri Nodelman',
  title: 'The Stanford Encyclopedia of Philosophy',
  year: '2024',
  publisher: 'Metaphysics Research Lab, Stanford University',
  annotation:
    'Peer-reviewed philosophical reference archive consulted for ontological, epistemological, aesthetic, and historical frameworks.',
};

/**
 * Converts a display name ("Edward Said", "W. E. B. Du Bois", "Ngũgĩ wa Thiong’o", "bell hooks")
 * into bibliographic "Last, First" format for APA/MLA inversion.
 */
function toBibliographicAuthorName(displayName: string): string {
  const specialMap: Record<string, string> = {
    Plato: 'Plato',
    Aristotle: 'Aristotle',
    Longinus: 'Longinus',
    'bell hooks': 'hooks, bell',
    'Ferdinand de Saussure': 'Saussure, Ferdinand de',
    'Simone de Beauvoir': 'Beauvoir, Simone de',
    'Johann Wolfgang von Goethe': 'Goethe, Johann Wolfgang von',
    'W. E. B. Du Bois': 'Du Bois, W. E. B.',
    'Ngũgĩ wa Thiong’o': 'Ngũgĩ wa Thiong’o',
    'Leanne Betasamosake Simpson': 'Simpson, Leanne Betasamosake',
    'G. W. F. Hegel': 'Hegel, Georg Wilhelm Friedrich',
    'N. Katherine Hayles': 'Hayles, N. Katherine',
    'Eve Kosofsky Sedgwick': 'Sedgwick, Eve Kosofsky',
    'Gayatri Chakravorty Spivak': 'Spivak, Gayatri Chakravorty',
    'Homi K. Bhabha': 'Bhabha, Homi K.',
    'Theodor W. Adorno': 'Adorno, Theodor W.',
  };

  if (specialMap[displayName]) {
    return specialMap[displayName];
  }

  const parts = displayName.trim().split(/\s+/);
  if (parts.length <= 1) return displayName.trim();
  const last = parts[parts.length - 1];
  const first = parts.slice(0, -1).join(' ');
  return `${last}, ${first}`;
}

function buildSynthesizedPrimarySources(
  theorist: Theorist,
  monograph: ScholarlyMonograph
): BibliographicSource[] {
  const bibAuthor = toBibliographicAuthorName(theorist.name);
  return theorist.majorWorks.slice(0, 3).map((work, idx) => {
    const annotated = monograph.annotatedWorks.find(
      (a) => a.title.toLowerCase() === work.title.toLowerCase()
    );
    return {
      id: `${theorist.id}-primary-${idx + 1}`,
      category: 'primary',
      authors: [bibAuthor],
      title: work.title,
      year: work.year,
      annotation: annotated
        ? `${annotated.centralArgument}`
        : `${work.significance}`,
    };
  });
}

/**
 * Returns a complete, deduplicated scholarly bibliography (Primary Editions + Secondary
 * Companions + Source Provenance Note) for any of the 71 theorists.
 */
export function getTheoristBibliography(
  theorist: Theorist,
  monograph: ScholarlyMonograph
): TheoristBibliography {
  const curatedPrimary = CURATED_PRIMARY_SOURCES[theorist.id];
  const primary: BibliographicSource[] =
    curatedPrimary && curatedPrimary.length > 0
      ? curatedPrimary
      : buildSynthesizedPrimarySources(theorist, monograph);

  // Assemble tailored secondary & reference companions from theorist's conceptual strands
  const secondaryMap = new Map<string, BibliographicSource>();
  for (const threadId of theorist.threads) {
    const companions = STRAND_SCHOLARLY_COMPANIONS[threadId] ?? [];
    for (const comp of companions) {
      // Avoid listing a theorist's own book as a "secondary" source on their own page
      if (
        comp.authors.some((a) =>
          a.toLowerCase().includes(theorist.name.split(' ').slice(-1)[0].toLowerCase())
        )
      ) {
        continue;
      }
      if (!secondaryMap.has(comp.id)) {
        secondaryMap.set(comp.id, comp);
      }
    }
  }

  // Always include Norton Anthology & Johns Hopkins / SEP reference anchors for provenance transparency
  const nortonRef = STRAND_SCHOLARLY_COMPANIONS['reality-hyperreality'][0];
  if (!secondaryMap.has(nortonRef.id)) {
    secondaryMap.set(nortonRef.id, nortonRef);
  }
  if (!secondaryMap.has(GENERAL_REFERENCE_COMPANION.id)) {
    secondaryMap.set(GENERAL_REFERENCE_COMPANION.id, GENERAL_REFERENCE_COMPANION);
  }
  if (!secondaryMap.has(STANFORD_ENCYCLOPEDIA_REF.id) && secondaryMap.size < 5) {
    secondaryMap.set(STANFORD_ENCYCLOPEDIA_REF.id, STANFORD_ENCYCLOPEDIA_REF);
  }

  const secondary = Array.from(secondaryMap.values()).slice(0, 5);

  return {
    primary,
    secondary,
    provenanceNote: `This scholarly monograph on ${theorist.name} synthesizes canonical primary editions and standard English translations alongside peer-reviewed reference companions in literary theory and philosophy (${theorist.movement}). Switch between APA 7th and MLA 9th above to copy formatted citations directly into research notes or syllabi.`,
  };
}
