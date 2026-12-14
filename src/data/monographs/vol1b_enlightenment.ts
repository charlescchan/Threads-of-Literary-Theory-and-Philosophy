import type { ScholarlyMonograph } from '../../types/theory';

export const VOL1B_MONOGRAPHS: Record<string, ScholarlyMonograph> = {
  kant: {
    biography: [
      'Born in Königsberg, East Prussia, into a devout Pietist artisan family, Immanuel Kant famously never traveled more than forty miles from home—yet remapped the entire architecture of modern philosophy, science, ethics, and aesthetics. After years as an underpaid lecturer in physics, logic, and geography, he won the Chair of Logic and Metaphysics at Königsberg in 1770.',
      'Awakened from his "dogmatic slumber" by David Hume’s skepticism, Kant spent a silent decade forging his monumental Critical Trilogy: Critique of Pure Reason (1781), Critique of Practical Reason (1788), and Critique of the Power of Judgment (1790). His "Copernican Revolution" demonstrated that human consciousness actively structures experienced reality rather than passively mirroring it.',
      'Championing Enlightenment autonomy ("Sapere aude! Dare to know!") and cosmopolitan peace, Kant transformed literary criticism through his Third Critique—establishing modern aesthetic autonomy, disinterested contemplation, artistic genius, and the Sublime.'
    ],
    chronology: [
      { year: '1724', event: 'Born in Königsberg, East Prussia, into a Pietist harness-maker’s household.' },
      { year: '1764', event: 'Publishes Observations on the Feeling of the Beautiful and Sublime.' },
      { year: '1770', event: 'Appointed Professor at Königsberg; begins his eleven-year silent decade.' },
      { year: '1781', event: 'Publishes Critique of Pure Reason, launching Transcendental Idealism.' },
      { year: '1784–1788', event: 'Publishes "What Is Enlightenment?", Groundwork, and Critique of Practical Reason.' },
      { year: '1790', event: 'Publishes Critique of the Power of Judgment; dies in Königsberg in 1804.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Transcendental idealism separates Phenomena (reality structured by space, time, and human cognitive categories) from Noumena (the unreachable thing-in-itself). Reality as known is always actively mediated by mind.',
      epistemologyAndTruth:
        'Uniting rationalism and empiricism ("thoughts without content are empty, intuitions without concepts are blind"), Kant limits theoretical proof to experience while preserving freedom and morality beyond deterministic physics.',
      languageAndForm:
        'Aesthetic judgment is neither private appetite nor conceptual proof: it exhibits four moments—disinterested delight, subjective universality, purposiveness without purpose, and exemplary necessity—through the "free play" of imagination and understanding.',
      ethicsAndPolitics:
        'Moral duty rests on the Categorical Imperative: treat humanity always as an end in itself, never merely as a means. Beauty acts as a "symbol of morality" because disinterested contemplation trains non-possessive respect.'
    },
    extendedLiteraryTheory: [
      'Kant’s Third Critique invented "the aesthetic" as an autonomous realm irreducible to utility, propaganda, or science. Declaring a poem beautiful claims a "universal voice" grounded in harmonious free play between imagination and understanding without locking into one rigid concept.',
      'In §49 Kant introduces "aesthetic ideas"—poetic images and metaphors that "induce much thought, yet without any definite concept being adequate to them," explaining philosophically why rich literature resists single-sentence paraphrase.',
      'Dividing the Sublime into Mathematical (unmeasurable vastness) and Dynamical (terrifying power witnessed safely), Kant turns aesthetic overwhelm into a revelation of rational human dignity standing above mechanical nature.'
    ],
    caseStudy: {
      textTitle: 'John Keats’s "Ode on a Grecian Urn" & Romantic Autonomy',
      authorAndContext: 'Keats (1819) read through Critique of Judgment (§1–17, §49)',
      thesis:
        'Keats’s frozen urn dramatizes Kant’s aesthetic autonomy: suspending utilitarian possession to spark inexhaustible free play between imagination and intellect.',
      closeReading: [
        'The unconsummated lovers ("never, never canst thou kiss") embody Kantian disinterestedness—aesthetic delight liberated from appetite and consumption.',
        'Calling the urn a "sylvan historian" that "dost tease us out of thought / As doth eternity" illustrates a Kantian aesthetic idea exceeding conceptual summary.',
        'The enigmatic finale ("Beauty is truth, truth beauty") preserves purposive formal coherence without collapsing the poem into a didactic slogan.'
      ],
      takeaway:
        'Reading with Kant defends literature’s formal autonomy against propaganda, market utility, and reductive paraphrase.'
    },
    extendedConcepts: [
      {
        term: 'Aesthetic Ideas',
        origin: 'Critique of the Power of Judgment, §49',
        definition: 'Imaginative figures and metaphors sparking inexhaustible reflection that no single logical concept can exhaust.',
        philosophicalStakes: 'Grounds literary polysemy and explains why poetry communicates differently from scientific prose.',
        textualExample: 'Melville’s white whale in Moby-Dick refuses any one allegorical key, operating as a classic Kantian aesthetic idea.'
      },
      {
        term: 'Mathematical & Dynamical Sublime',
        origin: 'Critique of the Power of Judgment, §23–29',
        definition: 'Two-stage encounter where vastness or terrifying force humbles sensory imagination before awakening rational moral freedom.',
        philosophicalStakes: 'Shapes Romantic poetry, Gothic fiction, and Lyotard’s postmodern aesthetics of the unrepresentable.',
        textualExample: 'Shelley’s "Mont Blanc" moves from sensory overwhelm before alpine immensity to quiet reflection on human mind.'
      },
      {
        term: 'Genius (Nature Giving the Rule to Art)',
        origin: 'Critique of Judgment, §46–50',
        definition: 'Innate originality producing exemplary artworks whose law cannot be mechanically copied from manuals.',
        philosophicalStakes: 'Separates creative art from mechanical craft while warning that genius without trained taste yields "original nonsense."',
        textualExample: 'Kant distinguishes Newton’s teachable scientific proofs from Homer’s unteachable poetic genius.'
      },
      {
        term: 'Sensus Communis',
        origin: 'Critique of Judgment, §20–22, §40',
        definition: 'Shared communicative judgment enabling us to think from the standpoint of others.',
        philosophicalStakes: 'Adapted by Hannah Arendt to link aesthetic taste directly to democratic public judgment.',
        textualExample: 'Debating a novel appeals implicitly to a shared community of readers rather than private whim.'
      }
    ],
    annotatedWorks: [
      {
        title: 'Critique of Pure Reason',
        year: '1781 / 1787',
        genreAndContext: 'Landmark epistemological treatise answering Hume and charting the limits of human reason.',
        centralArgument: 'Consciousness structures phenomena via space, time, and categories; things-in-themselves remain unknowable.',
        keyChaptersOrMoves: 'Transcendental Aesthetic, Analytic of Categories, and Antinomies of Pure Reason.',
        lastingLegacy: 'Foundation of modern epistemology and constructivist theories of reality.'
      },
      {
        title: 'Critique of Practical Reason',
        year: '1788',
        genreAndContext: 'Second Critique grounding universal moral autonomy beyond natural determinism.',
        centralArgument: 'True morality arises from self-legislated rational duty (Categorical Imperative), not pleasure or consequences.',
        keyChaptersOrMoves: 'Autonomy of the Will, Respect for Moral Law, Postulates of Freedom.',
        lastingLegacy: 'Touchstone of modern ethical philosophy and human-dignity criticism.'
      },
      {
        title: 'Critique of the Power of Judgment',
        year: '1790',
        genreAndContext: 'Third Critique bridging deterministic nature and free morality via aesthetics and teleology.',
        centralArgument: 'Reflective taste achieves disinterested, non-conceptual universality through free play, genius, and the Sublime.',
        keyChaptersOrMoves: 'Four Moments of Beauty, Analytic of the Sublime, Genius & Aesthetic Ideas (§46–49), Beauty as Symbol of Morality (§59).',
        lastingLegacy: 'Cornerstone of Romantic aesthetics, New Criticism, Adorno, Derrida, and Lyotard.'
      }
    ],
    primaryPassages: [
      {
        quote: 'Taste is the faculty for judging an object... through a satisfaction or dissatisfaction without any interest.',
        source: 'Critique of the Power of Judgment, §5',
        commentary: 'Founds modern aesthetic autonomy by separating contemplation from appetite and profit.'
      },
      {
        quote: 'Two things fill the mind with ever new and increasing admiration and awe... the starry heavens above me and the moral law within me.',
        source: 'Critique of Practical Reason, Conclusion',
        commentary: 'Joins the external Mathematical Sublime to internal ethical freedom.'
      },
      {
        quote: 'Enlightenment is man’s emergence from his self-incurred immaturity. Sapere aude!',
        source: 'What Is Enlightenment? (1784)',
        commentary: 'Revisited by Michel Foucault in 1984 to define critique as ongoing self-questioning.'
      }
    ],
    critiques: [
      {
        tradition: 'Sociological Critique',
        critics: 'Pierre Bourdieu (Distinction), Terry Eagleton',
        argument: 'Kantian "disinterestedness" masks upper-class leisure privilege as universal human taste, dismissing bodily and popular pleasures.'
      },
      {
        tradition: 'Deconstructive Critique',
        critics: 'Jacques Derrida (The Truth in Painting)',
        argument: 'Kant tries to wall off pure inner form from the outer frame (parergon), yet every context contaminates the work’s interior.'
      },
      {
        tradition: 'Historical & Postcolonial Critique',
        critics: 'Hegel, Gayatri Spivak, Charles Mills',
        argument: 'Kant treats mental categories as timeless while his anthropological writings betray glaring racial and gender exclusions.'
      }
    ],
    famousDebates:
      'Did Kant sever art from ethics ("art for art’s sake")? While Formalists claimed him for pure autonomy, modern scholars highlight §59 ("Beauty as the Symbol of Morality") showing Kant saw aesthetic freedom as training for ethical respect.',
    contemporaryRelevance:
      'Kant’s phenomenon/noumenon split shapes predictive-processing cognitive science and debates over whether generative AI produces true "aesthetic ideas" or merely recombines statistical rules.',
    diagnosticQuestions: [
      'What surfaces when you suspend utility and attend purely to the work’s formal "free play"?',
      'Which images operate as inexhaustible Kantian "aesthetic ideas" resisting paraphrase?',
      'Where does the text stage a Sublime encounter, and how does human agency respond?',
      'Does the narrative treat characters as autonomous ends or instrumental tools?',
      'Where do frames, borders, and contexts ("parerga") blur into the work’s interior?'
    ]
  },

  burke: {
    biography: [
      'Born in Dublin to a Protestant solicitor father and Roman Catholic mother, Edmund Burke grew up straddling Ireland’s colonial and sectarian divides. Educated at Trinity College Dublin before studying law in London, he burst onto European letters at twenty-eight with A Philosophical Enquiry into the Origin of Our Ideas of the Sublime and Beautiful (1757).',
      'Entering Parliament in 1765, Burke became England’s most celebrated orator—pleading for conciliation with America, exposing East India Company abuses in Bengal during the Warren Hastings impeachment, and championing Irish Catholic relief.',
      'His Reflections on the Revolution in France (1790) ignited the "Revolution Controversy" with Mary Wollstonecraft and Thomas Paine—revealing how his aesthetic philosophy of bodily awe, habit, and theatrical illusion structured his political conservatism.'
    ],
    chronology: [
      { year: '1729', event: 'Born in Dublin; attends Trinity College Dublin.' },
      { year: '1757', event: 'Publishes A Philosophical Enquiry into the Origin of Our Ideas of the Sublime and Beautiful.' },
      { year: '1765', event: 'Enters the British House of Commons.' },
      { year: '1775', event: 'Delivers Speech on Conciliation with America.' },
      { year: '1788–1795', event: 'Leads parliamentary impeachment of Warren Hastings over colonial misrule in India.' },
      { year: '1790', event: 'Publishes Reflections on the Revolution in France; dies in 1797.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Human encounter with reality is fundamentally somatic and nervous: tension, darkness, scale, and primal instincts of self-preservation and social love strike the body prior to cool geometry.',
      epistemologyAndTruth:
        'Following empiricism yet breaking with Enlightenment worship of clarity, Burke argues that obscurity, darkness, and uncertainty ignite human imagination far more powerfully than daylight transparency.',
      languageAndForm:
        'In Enquiry Part V, Burke breaks the doctrine that poetry paints clear mental pictures: words work through emotional acoustics, association, and productive vagueness—giving literature sublime power painting cannot match.',
      ethicsAndPolitics:
        'Society is a fragile organic partnership across generations held together by inherited affections and "moral imagination," endangered when abstract theory strips away "the decent drapery of life."'
    },
    extendedLiteraryTheory: [
      'Burke’s Enquiry cleaved Western aesthetics into a dramatic polarity: the Beautiful (small, smooth, delicate, relaxing, social) versus the Sublime (vast, dark, jagged, infinite, terrifying, tied to self-preservation).',
      'His breakthrough concept of "delightful horror" explains how terror held at safe aesthetic distance produces the strongest emotion the human mind can feel—laying the direct psychological blueprint for the Gothic novel, Romantic landscape poetry, and modern horror.',
      'Defending literary obscurity via Milton’s shadowy portrait of Death in Paradise Lost, Burke proved that leaving threats indistinct amplifies imaginative dread far beyond literal illustration.'
    ],
    caseStudy: {
      textTitle: 'Milton’s Paradise Lost (Book II: Death) & Mary Shelley’s Frankenstein',
      authorAndContext: 'Milton (1667) & Shelley (1818) read via Burke’s Enquiry (1757)',
      thesis:
        'Burke’s physiology of terror and productive obscurity forged the exact affective grammar of Gothic and Romantic fiction.',
      closeReading: [
        'Quoting Milton’s portrait of Death ("black it stood as Night... What seemed his head / The likeness of a kingly crown had on"), Burke notes that nothing is geometrically outlined—"all is dark, uncertain, confused, terrible, and sublime."',
        'Mary Shelley’s Alpine glaciers and Arctic ice in Frankenstein stage Burkean privation, vastness, and bodily shuddering.',
        'Simultaneously, Burke’s gendered coding of small yielding Beauty versus commanding masculine Sublimity exposes the ideological script Wollstonecraft and Shelley subvert.'
      ],
      takeaway:
        'Reading with Burke attunes you to how silence, darkness, vast scale, and verbal vagueness play directly on the reader’s nervous system.'
    },
    extendedConcepts: [
      {
        term: 'Delightful Horror',
        origin: 'Philosophical Enquiry, Part I, Sec. VII',
        definition: 'The electric thrill when mortal danger approaches close enough to jolt survival instincts yet stays mediated at safe aesthetic distance.',
        philosophicalStakes: 'Explains the enduring draw of Gothic literature, tragedy, and horror cinema.',
        textualExample: 'Poe’s "The Pit and the Pendulum" converts physical claustrophobia into taut aesthetic suspense.'
      },
      {
        term: 'Productive Obscurity',
        origin: 'Philosophical Enquiry, Part II, Sec. III–IV',
        definition: '"A clear idea is another name for a little idea"—shadow and ambiguity magnify dread more than daylight precision.',
        philosophicalStakes: 'Overturns neoclassical clarity and anticipates Symbolism and horror’s rule against showing the monster too soon.',
        textualExample: 'Henry James’s The Turn of the Screw achieves dread by refusing to resolve whether its ghosts are real.'
      },
      {
        term: 'Non-Pictorial Poetic Language',
        origin: 'Philosophical Enquiry, Part V ("Of Words")',
        definition: 'Words move readers through associative resonance and sonic contagion rather than crisp visual mental snapshots.',
        philosophicalStakes: 'Frees literature from visual mimesis, anticipating semiotics and affect theory.',
        textualExample: 'Terms like "abyss," "eternity," and "ruin" spark instant bodily charge without picturable outlines.'
      },
      {
        term: 'Sympathy vs. Real Spectacle',
        origin: 'Philosophical Enquiry, Part I, Sec. XIII–XV',
        definition: 'Sympathy draws us into others’ suffering—so strongly that Burke notes a theater audience would empty instantly to witness a real execution outside.',
        philosophicalStakes: 'Forces ethical reflection on voyeurism, spectacle, and tragic compassion.',
        textualExample: 'Modern disaster media and true-crime culture replay Burke’s uncomfortable insight into sympathetic fascination.'
      }
    ],
    annotatedWorks: [
      {
        title: 'A Philosophical Enquiry into the Origin of Our Ideas of the Sublime and Beautiful',
        year: '1757 / 1759',
        genreAndContext: 'Empirical somatic aesthetics manifesto revised with an "Introduction on Taste."',
        centralArgument: 'The Sublime (terror, obscurity, vastness) and Beautiful (smoothness, delicacy) arise from distinct nervous instincts.',
        keyChaptersOrMoves: 'Delight vs. Pleasure (Pt. I), Terror & Obscurity (Pt. II), Beauty (Pt. III), Physiology (Pt. IV), Words (Pt. V).',
        lastingLegacy: 'Catalyzed Gothic fiction, Romanticism, Kant’s Third Critique, and modern affect & horror theory.'
      },
      {
        title: 'Reflections on the Revolution in France',
        year: '1790',
        genreAndContext: 'Theatrical epistolary critique of French revolutionary rationalism.',
        centralArgument: 'Organic historical institutions and affective "drapery" protect civilization from abstract ideological terror.',
        keyChaptersOrMoves: 'Critique of abstract rights, Marie Antoinette tableau, defense of inherited habit.',
        lastingLegacy: 'Foundational text of conservatism and a prime case study in aestheticized political rhetoric.'
      }
    ],
    primaryPassages: [
      {
        quote: 'Whatever is fitted in any sort to excite the ideas of pain, and danger... is a source of the sublime; that is, it is productive of the strongest emotion which the mind is capable of feeling.',
        source: 'A Philosophical Enquiry, Part I, Section VII',
        commentary: 'Dethrones calm harmony and installs terror-edged intensity at the summit of aesthetic power.'
      },
      {
        quote: 'To make any thing very terrible, obscurity seems in general to be necessary.',
        source: 'A Philosophical Enquiry, Part II, Section III',
        commentary: 'The single foundational maxim of Gothic suspense and modern horror theory.'
      },
      {
        quote: 'All the pleasing illusions, which made power gentle and obedience liberal... are to be dissolved by this new conquering empire of light and reason.',
        source: 'Reflections on the Revolution in France (1790)',
        commentary: 'Links Burke’s aesthetic defense of shadow straight to his political defense of ceremony.'
      }
    ],
    critiques: [
      {
        tradition: 'Feminist Critique',
        critics: 'Mary Wollstonecraft, Anne Mellor',
        argument: 'Equating Beauty with lisping fragility and Sublimity with commanding power turns aesthetic taste into a patriarchal script.'
      },
      {
        tradition: 'Kantian Idealist Critique',
        critics: 'Immanuel Kant (Critique of Judgment, §29)',
        argument: 'Dismissed Burke as "mere empirical physiology," insisting true sublimity lies in rational moral elevation, not stretched nerves.'
      },
      {
        tradition: 'Radical Democratic Critique',
        critics: 'Thomas Paine (Rights of Man)',
        argument: 'Accused Burke of "pitying the plumage, and forgetting the dying bird"—dazzled by royal theater while ignoring peasant poverty.'
      }
    ],
    famousDebates:
      'The 1790 Revolution Controversy pitted Burke’s Gothic-theatrical prose against Mary Wollstonecraft and Thomas Paine—demonstrating that political revolutions are always simultaneously battles over literary style and aesthetic framing.',
    contemporaryRelevance:
      'Burke’s somatic sublime illuminates affect theory, horror cinema, ecological disaster aesthetics, and modern political media where visceral shock routinely eclipses calm analysis.',
    diagnosticQuestions: [
      'How does the text manipulate silence, shadow, scale, or privation to create "delightful horror"?',
      'What does the author deliberately withhold from clear sight to heighten dread?',
      'Does the text gender Beauty as fragile/yielding and Sublimity as commanding—or invert that script?',
      'Where do words act through associative shock and acoustics rather than crisp description?',
      'How are political authority or historical ruin framed through theatrical aesthetic illusions?'
    ]
  },

  goethe: {
    biography: [
      'Born in Frankfurt am Main into a patrician family, Johann Wolfgang von Goethe became German literature’s universal genius—poet, novelist, playwright, Weimar statesman, botanist, and color theorist. The Sorrows of Young Werther (1774) made him a European celebrity at twenty-five.',
      'Serving the Duchy of Saxe-Weimar before his transformative Italian Journey (1786–88), Goethe forged Weimar Classicism alongside Friedrich Schiller and invented the modern Bildungsroman in Wilhelm Meister. In his sixties, captivated by the Persian master Hafez, he authored West-Eastern Divan (1819) and studied Chinese novels, Serbian ballads, and Sanskrit drama.',
      'In January 1827, after reading a translated Chinese novel, Goethe told Eckermann that "national literature is now a rather unmeaning term; the epoch of World Literature (Weltliteratur) is at hand"—founding modern comparative and world literary studies.'
    ],
    chronology: [
      { year: '1749', event: 'Born in Frankfurt am Main; studies law in Leipzig and Strasbourg with Herder.' },
      { year: '1774', event: 'Publishes The Sorrows of Young Werther, sparking Sturm und Drang.' },
      { year: '1786–1788', event: 'Italian Journey transforms his aesthetics and botanical morphology.' },
      { year: '1795–1796', event: 'Publishes Wilhelm Meister’s Apprenticeship during partnership with Schiller.' },
      { year: '1819', event: 'Publishes West-Eastern Divan with essays on translation and Persian poetry.' },
      { year: '1827–1832', event: 'Coins Weltliteratur with Eckermann; completes Faust Part Two before dying in Weimar.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Rejecting static mechanism, Goethe’s Morphology sees living nature and culture as dynamic metamorphosis driven by polarity and intensification (Steigerung), where archetypes unfold inside living variation.',
      epistemologyAndTruth:
        '"Delicate empiricism" (zarte Empirie) practices patient, participatory observation that harmonizes observer and phenomenon—declaring that "every fact is already theory."',
      languageAndForm:
        'True literary Symbols reveal universal depth directly inside living particulars; literature stays alive through translational circulation across languages rather than sealed national museums.',
      ethicsAndPolitics:
        'Cosmopolitan Bildung cultivates the whole person through hospitable encounter with foreign perspectives, teaching nations to see themselves freshly in another culture’s mirror.'
    },
    extendedLiteraryTheory: [
      'Goethe’s Weltliteratur (1827) is not a static trophy shelf of "Great Books," but an active global circuit of translation, journals, and cross-border reading that revitalizes local traditions from outside.',
      'His distinction between Symbol and Allegory reshaped Romantic and Modernist criticism: Allegory exhausts an image once decoded into an abstract concept, whereas the Symbol embodies the universal inexhaustibly inside a concrete particular.',
      'His Notes to the West-Eastern Divan outline three stages of translation—culminating in a high third mode that bends the host language to honor foreign rhythms, anticipating Walter Benjamin and Lawrence Venuti.'
    ],
    caseStudy: {
      textTitle: 'West-Eastern Divan (1819) & Conversations on Translated Chinese Fiction (1827)',
      authorAndContext: 'Goethe’s dialogue with Hafez (14th-century Shiraz) and Chinese novels',
      thesis:
        'Goethe practices World Literature as creative self-estrangement—letting Persian ghazals and Chinese domestic realism refresh a war-weary Europe.',
      closeReading: [
        'Opening with "Hegire" ("Flight"), Goethe travels imaginatively East from Napoleonic chaos toward Hafez, treating cross-cultural reading as sanctuary and renewal.',
        'His Three Epochs of Translation essay argues that highest translation neither domesticates foreignness into clichés nor abandons clarity, creating a productive hybrid third space.',
        'Discussing the translated Chinese novel Yu Jiao Li with Eckermann, Goethe rejects exotic stereotyping and marvels at its lucid domestic realism—concluding poetry is humanity’s universal possession.'
      ],
      takeaway:
        'Reading with Goethe traces how texts mutate, gain new resonance, and uncover blind spots the moment they cross linguistic borders.'
    },
    extendedConcepts: [
      {
        term: 'Symbol vs. Allegory',
        origin: 'Maxims and Reflections (#279, #1112–1113)',
        definition: 'Allegory illustrates a pre-existing concept; the Symbol manifests the universal living inexhaustibly inside a concrete image.',
        philosophicalStakes: 'Guided Romantic/Modernist aesthetics until Walter Benjamin dramatically rehabilitated Allegory.',
        textualExample: 'The green light in The Great Gatsby functions as a Goethean symbol—simultaneously literal lamp, longing, class fantasy, and receding future.'
      },
      {
        term: 'Three Epochs of Translation',
        origin: 'Notes to the West-Eastern Divan (1819)',
        definition: 'Three translational tiers moving from plain prose introduction, through domesticating adaptation, to structural fidelity that stretches the host tongue.',
        philosophicalStakes: 'Direct foundation of modern translation studies (Benjamin, Venuti, Damrosch).',
        textualExample: 'Goethe bends German rhyme and refrain patterns to echo Persian ghazal music.'
      },
      {
        term: 'Bildung & the Bildungsroman',
        origin: 'Wilhelm Meister’s Apprenticeship (1795–96)',
        definition: 'Holistic aesthetic and civic self-formation through trial, error, art, and social entry.',
        philosophicalStakes: 'Read by Franco Moretti as European modernity’s defining symbolic narrative balancing freedom and social order.',
        textualExample: 'Wilhelm’s theatrical rehearsals of Hamlet turn literary criticism into the engine of maturation.'
      },
      {
        term: 'Morphology & Delicate Empiricism',
        origin: 'Metamorphosis of Plants (1790)',
        definition: 'Tracing diverse organic or literary forms back to transformations of one dynamic archetype (Urphänomen).',
        philosophicalStakes: 'Directly inspired Vladimir Propp’s Morphology of the Folktale and Wittgenstein’s family resemblances.',
        textualExample: 'Literary morphologists track how a single genre morphs across historical climates like leaves becoming petals.'
      }
    ],
    annotatedWorks: [
      {
        title: 'Wilhelm Meister’s Apprenticeship',
        year: '1795–1796',
        genreAndContext: 'Archetypal Bildungsroman linking theatrical illusion, Hamlet criticism, and civic maturation.',
        centralArgument: 'Self-cultivation emerges through artistic devotion, error, and engagement with wider community.',
        keyChaptersOrMoves: 'Puppet theater youth, embedded Hamlet analysis (Books IV–V), Tower Society.',
        lastingLegacy: 'Launched the modern novel of formation and Romantic theory of irony.'
      },
      {
        title: 'West-Eastern Divan',
        year: '1819',
        genreAndContext: 'Twelve-book lyric cycle with scholarly essays bridging German Romanticism and classical Persian poetry.',
        centralArgument: 'East and West belong to one creative conversation renewed by bold translation.',
        keyChaptersOrMoves: 'Book of Hafez, Book of Suleika (co-created with Marianne von Willemer), Three Epochs of Translation.',
        lastingLegacy: 'Keystone of comparative literature and translation theory.'
      },
      {
        title: 'Conversations with Eckermann',
        year: '1827 / 1836',
        genreAndContext: 'Late-life dialogues articulating Weltliteratur and reflections on European, Asian, and classical letters.',
        centralArgument: 'National literary isolation is yielding to an interactive global network of World Literature.',
        keyChaptersOrMoves: 'January 31, 1827 conversation on Chinese fiction, Serbian ballads, and French reception of German drama.',
        lastingLegacy: 'Catalyzed Auerbach, Casanova, Moretti, and Damrosch.'
      }
    ],
    primaryPassages: [
      {
        quote: 'National literature is now a rather unmeaning term; the epoch of world literature is at hand.',
        source: 'Conversations with Eckermann, January 31, 1827',
        commentary: 'Birth certificate of global comparative literary studies.'
      },
      {
        quote: 'True symbolism is where the particular represents the more general... as a living momentary revelation of the unfathomable.',
        source: 'Maxims and Reflections, #314',
        commentary: 'Captures Goethe’s belief that poetic concreteness unlocks universal depth.'
      },
      {
        quote: 'He who does not know foreign languages knows nothing of his own.',
        source: 'Maxims and Reflections, #91',
        commentary: 'Makes linguistic alterity the indispensable mirror of self-knowledge.'
      }
    ],
    critiques: [
      {
        tradition: 'World-Systems & Postcolonial Critique',
        critics: 'Edward Said, Pascale Casanova, Franco Moretti, Emily Apter',
        argument: 'Goethe’s hospitable Weltliteratur underestimates imperial asymmetries and publishing markets that assimilate non-Western texts on unequal terms.'
      },
      {
        tradition: 'Benjaminian Allegorical Critique',
        critics: 'Walter Benjamin',
        argument: 'Elevating the harmonious Symbol over fractured Allegory hides historical catastrophe behind classical wholeness.'
      },
      {
        tradition: 'Feminist Genre Critique',
        critics: 'Marianne Hirsch, Susan Fraiman',
        argument: 'The classic male Bildungsroman presupposes mobility and public vocation historically denied to women heroines.'
      }
    ],
    famousDebates:
      'World Literature scholars divide sharply over Goethe’s legacy: David Damrosch celebrates works "gaining in translation," whereas Emily Apter warns that smooth global translatability erases local "Untranslatables."',
    contemporaryRelevance:
      'As global streaming, translated fiction, manga, and neural translation accelerate cross-border circulation, Goethe’s question—how translation fosters creative hospitality without flattening difference—remains urgent.',
    diagnosticQuestions: [
      'How does this text gain or shift meaning when translated across linguistic borders?',
      'Which images act as inexhaustible Symbols versus fixed one-to-one Allegories?',
      'Does the narrative follow a Bildung arc of integration, or expose barriers blocking self-formation?',
      'What foreign genres or voices does the text absorb and answer?',
      'What morphological patterns evolve across the work’s chapters?'
    ]
  },

  wollstonecraft: {
    biography: [
      'Born in London to an abusive, financially reckless father, Mary Wollstonecraft experienced firsthand how legal dependency and miseducation trapped eighteenth-century women. Working successively as companion, school founder, and governess, she broke into London’s radical press as reviewer and translator for Joseph Johnson’s Analytical Review.',
      'Rebutting Edmund Burke within four weeks in A Vindication of the Rights of Men (1790), she published A Vindication of the Rights of Woman (1792)—extending Enlightenment reason directly to women and dismantling the literary and educational machinery that bred artificial fragility.',
      'Surviving revolutionary Paris and writing lyrical Letters Written in Sweden, she married radical philosopher William Godwin in 1797, dying eleven days after giving birth to Mary Shelley, author of Frankenstein.'
    ],
    chronology: [
      { year: '1759', event: 'Born in Spitalfields, London; largely self-educated.' },
      { year: '1787–1788', event: 'Publishes Thoughts on the Education of Daughters and joins Joseph Johnson’s radical circle.' },
      { year: '1790', event: 'Publishes A Vindication of the Rights of Men attacking Edmund Burke.' },
      { year: '1792', event: 'Publishes A Vindication of the Rights of Woman in six intense weeks.' },
      { year: '1792–1796', event: 'Witnesses the French Revolution in Paris; publishes Letters Written in Sweden.' },
      { year: '1797', event: 'Marries William Godwin; dies after giving birth to Mary Shelley; Maria published 1798.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Supposed "female nature"—delicate, vain, irrational—is an artificial product of legal subordination and miseducation, not biological essence.',
      epistemologyAndTruth:
        'Reason is ungendered: virtue demands independent judgment, and assigning intellect to men while restricting women to ornamental "sensibility" corrupts moral truth for both sexes.',
      languageAndForm:
        'Wollstonecraft inaugurates feminist ideological close reading—exposing how poetic flattery, conduct manuals, and sentimental novels script women’s desires into gilded cages.',
      ethicsAndPolitics:
        'Domestic tyranny and political tyranny share one root: arbitrary power without consent. Justice requires equal education, economic independence, and reciprocal friendship.'
    },
    extendedLiteraryTheory: [
      'Chapter 5 of Rights of Woman is the founding manifesto of feminist literary criticism: Wollstonecraft reads Rousseau, Milton, Pope, Fordyce, and Gregory against the grain to expose how literary gallantry turns women into perpetual minors.',
      'Her razor critique of the "cult of sensibility" and sentimental romance novels reveals how fiction trains young women to romanticize helplessness, blushing fragility, and rescue—colluding in their own disenfranchisement.',
      'In Maria: or, The Wrongs of Woman, she turns the Gothic novel into feminist legal realism, framing marriage under coverture as a "domestic Bastille" while imagining cross-class solidarity between bourgeois prisoner and working-class guard.'
    ],
    caseStudy: {
      textTitle: 'Rousseau’s Émile (Book V: "Sophie") & Milton’s Paradise Lost',
      authorAndContext: 'Rousseau (1762) and Milton (1667) analyzed in Rights of Woman, Ch. 2 & 5',
      thesis:
        'Wollstonecraft uncovers Enlightenment literature’s glaring contradiction: male champions of human liberty craft literary heroines educated solely to please male desire.',
      closeReading: [
        'Dissecting Rousseau’s Sophie—explicitly trained "to be pleasing to man"—Wollstonecraft shows how pastoral prose disguises domestic servitude as natural harmony.',
        'Catching Milton contradicting himself in Paradise Lost (Adam begging God for an equal partner while Eve is formed "for softness she and sweet attractive grace"), she exposes patriarchal bias inside canonical verse.',
        'Turning to conduct books and sentimental fiction, she proves flattering tropes ("angels," "fragile flowers") function as velvet gloves concealing legal erasure.'
      ],
      takeaway:
        'Reading with Wollstonecraft scrutinizes every flattering metaphor and romantic script to ask whether it enlarges autonomy or decorates a cage.'
    },
    extendedConcepts: [
      {
        term: 'Artificial Weakness (Social Construction of Gender)',
        origin: 'A Vindication of the Rights of Woman, Chapters 2–4',
        definition: 'Traits deemed "naturally feminine" are cultivated distortions produced by denying women exercise, education, and civic purpose.',
        philosophicalStakes: 'Direct foremother of Simone de Beauvoir and Judith Butler.',
        textualExample: 'Compares drawing-room women to "flowers planted in too rich a soil"—bred for fragile ornament at the expense of root strength.'
      },
      {
        term: 'Critique of the Cult of Sensibility',
        origin: 'Rights of Men (1790) & Rights of Woman (1792)',
        definition: 'Exposes how theatrical weeping and refined feeling substitute self-indulgent aesthetic thrills for structural justice.',
        philosophicalStakes: 'Launches feminist critique of escapist mass culture and sentimental ideology.',
        textualExample: 'Rebukes genteel readers who weep over romance novels while ignoring impoverished servants at their doors.'
      },
      {
        term: 'Gallantry as Disguised Subordination',
        origin: 'Rights of Woman, Chapter 4',
        definition: 'Chivalric flattery bribes women into accepting legal and financial dependency.',
        philosophicalStakes: 'Shows ideological power operates via seduction and praise, not just coercion.',
        textualExample: 'Crowning women "sovereigns of the heart" while stripping property rights.'
      },
      {
        term: 'The Domestic Bastille',
        origin: 'Maria: or, The Wrongs of Woman (1798)',
        definition: 'Equates patriarchal marriage law with political imprisonment—making the home a site of public justice.',
        philosophicalStakes: 'Anticipates "the personal is political" by nearly two centuries.',
        textualExample: 'Maria’s solidarity with her working-class asylum keeper Jemima bridges class divides via shared testimony.'
      }
    ],
    annotatedWorks: [
      {
        title: 'A Vindication of the Rights of Men',
        year: '1790',
        genreAndContext: 'Blistering reply to Burke’s Reflections on the Revolution in France.',
        centralArgument: 'Burke’s chivalric sublime masks hereditary cruelty; rights rest on reason, not picturesque antiquity.',
        keyChaptersOrMoves: 'Dismantling Burke’s gendered aesthetics and exposing rural poverty.',
        lastingLegacy: 'Fused feminist aesthetic critique with radical political journalism.'
      },
      {
        title: 'A Vindication of the Rights of Woman',
        year: '1792',
        genreAndContext: 'Landmark feminist treatise and literary-critical manifesto.',
        centralArgument: 'Women are rational moral agents stunted by miseducation; justice requires co-education and a "revolution in female manners."',
        keyChaptersOrMoves: 'Artificial weakness (Ch. 2–4), feminist close reading of Rousseau/Milton/conduct books (Ch. 5), critique of novels (Ch. 13).',
        lastingLegacy: 'Foundational pillar of modern feminist philosophy and literary criticism.'
      },
      {
        title: 'Maria: or, The Wrongs of Woman',
        year: '1798 (posthumous)',
        genreAndContext: 'Unfinished Gothic-realist novel dramatizing legal and economic traps across classes.',
        centralArgument: 'Patriarchal law turns marriage into prison; women’s testimonies indict systemic injustice.',
        keyChaptersOrMoves: 'Asylum opening, Jemima’s working-class narrative, Maria’s courtroom speech.',
        lastingLegacy: 'Pioneering feminist realist fiction.'
      }
    ],
    primaryPassages: [
      {
        quote: 'I do not wish them [women] to have power over men; but over themselves.',
        source: 'A Vindication of the Rights of Woman, Chapter 4',
        commentary: 'Defines feminist liberation as universal autonomy rather than inverted domination.'
      },
      {
        quote: 'Taught from their infancy that beauty is woman’s sceptre, the mind shapes itself to the body, and, roaming round its gilt cage, only seeks to adorn its prison.',
        source: 'A Vindication of the Rights of Woman, Chapter 3',
        commentary: 'Razor diagnosis of internalized aesthetic ideology.'
      },
      {
        quote: 'Was not the world a vast prison, and women born slaves?',
        source: 'Maria: or, The Wrongs of Woman, Chapter 1',
        commentary: 'Transforms Gothic tropes into legal-political realism.'
      }
    ],
    critiques: [
      {
        tradition: 'Intersectional & Black Feminist Critique',
        critics: 'Moira Ferguson, bell hooks',
        argument: 'Centers middle-class white European women and borrows "slavery" metaphorically in ways that risk eclipsing chattel slavery and colonized women.'
      },
      {
        tradition: 'Difference & Embodied Feminist Critique',
        critics: 'Virginia Woolf, Luce Irigaray',
        argument: 'Sometimes adopts austere Enlightenment rationalism so fiercely that it sounds wary of female erotic pleasure and affect.'
      },
      {
        tradition: 'Materialist Class Critique',
        critics: 'Barbara Taylor, Cora Kaplan',
        argument: 'Rights of Woman still largely frames working-class servants as secondary foils rather than autonomous agents.'
      }
    ],
    famousDebates:
      'William Godwin’s candid posthumous Memoirs exposed her unconventional love life, fueling a century of conservative smears until Virginia Woolf and modern feminists reclaimed her foundational stature.',
    contemporaryRelevance:
      'Her "gilt cage" critique directly illuminates algorithmic beauty culture, romance-trope conditioning, and tradwife nostalgia across modern media.',
    diagnosticQuestions: [
      'Do flattering metaphors or romantic ideals enlarge female autonomy or polish a cage?',
      'Which "natural" gender traits are actually engineered by education, law, or financial dependence?',
      'Does the text offer sentimental pity while leaving unjust institutions intact?',
      'Who holds rational public voice, and who is confined to decorative ornament?',
      'Where do characters forge solidarity across class or legal barriers?'
    ]
  },

  hegel: {
    biography: [
      'Born in Stuttgart, Georg Wilhelm Friedrich Hegel studied at the Tübingen seminary alongside poet Friedrich Hölderlin and philosopher Friedrich Schelling—planting a "Liberty Tree" for the French Revolution and forging a lifelong vision of history as the unfolding of human freedom.',
      'Finishing his monumental Phenomenology of Spirit in 1806 as Napoleon’s cannons roared outside Jena, Hegel rose from newspaper editor and school rector to the Chair of Philosophy in Berlin (1818), where his lectures on Aesthetics, History, and Law electrified Europe.',
      'After his death in 1831, his legacy split into conservative Right Hegelians and revolutionary Left Hegelians (including Karl Marx), while his Berlin Lectures on Aesthetics established historicized genre theory and dialectical tragic criticism.'
    ],
    chronology: [
      { year: '1770', event: 'Born in Stuttgart; attends Tübingen seminary with Hölderlin and Schelling.' },
      { year: '1806–1807', event: 'Publishes Phenomenology of Spirit amid the Battle of Jena.' },
      { year: '1812–1816', event: 'Publishes Science of Logic while rector in Nuremberg.' },
      { year: '1817', event: 'Publishes Encyclopedia of the Philosophical Sciences at Heidelberg.' },
      { year: '1818–1831', event: 'Holds Chair of Philosophy in Berlin; delivers Lectures on Aesthetics and Philosophy of Right.' },
      { year: '1831', event: 'Dies in Berlin cholera epidemic; Lectures on Fine Art published posthumously (1835).' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Reality is not static matter nor an unreachable thing-in-itself, but a dynamic relational historical process—Spirit (Geist) unfolding through contradiction, alienation, and rational self-knowledge. "The True is the whole."',
      epistemologyAndTruth:
        'Knowledge advances dialectically through Aufhebung (sublation)—canceling, preserving, and elevating one-sided concepts when their internal contradictions force transformation.',
      languageAndForm:
        'Art is "the sensuous shining of the Idea"—a concrete historical vehicle through which humanity recognizes its deepest truths in architecture, sculpture, music, and poetry.',
      ethicsAndPolitics:
        'Freedom requires Sittlichkeit (ethical life)—shared institutions grounded in mutual recognition (Anerkennung) among free equals rather than isolated egoism.'
    },
    extendedLiteraryTheory: [
      'Hegel historicized aesthetics completely across three dialectical stages: Symbolic art (ancient Near East, mystery exceeding massive form), Classical art (Greek sculpture achieving equilibrium of spirit and body), and Romantic art (modern inwardness overflowing material form into poetry and the novel).',
      'His famous "End of Art" thesis argues not that art stops, but that modern art yields supreme authority to reflective philosophy and criticism—explaining why modern literature becomes inherently ironic, self-conscious, and theoretical.',
      'Overturning Aristotle’s focus on personal hamartia, Hegel defines supreme tragedy as the collision of two equally justified, yet one-sided, ethical powers—until catastrophe vindicates ethical wholeness.'
    ],
    caseStudy: {
      textTitle: 'Sophocles’s Antigone (Phenomenology of Spirit & Lectures on Aesthetics)',
      authorAndContext: 'Sophocles (c. 441 BCE) — Hegel’s supreme tragic touchstone',
      thesis:
        'Antigone proves tragedy is never simple good-versus-evil melodrama, but a structural collision between two legitimate ethical laws tearing a community apart.',
      closeReading: [
        'Antigone embodies divine kinship duty (honoring her dead brother); Creon embodies civic law (defending Thebes against treason). Both uphold pillars essential to human life.',
        'Tragic guilt arises from blind one-sidedness: Antigone scorns civic order while Creon dismisses sacred family ties.',
        'Their mutual ruin demonstrates that historical consciousness advances only by confronting the contradictions buried inside its own noblest ideals.'
      ],
      takeaway:
        'Reading with Hegel looks beneath heroes-and-villains morality to diagnose the colliding historical forces and irreconcilable legitimate claims structuring a narrative.'
    },
    extendedConcepts: [
      {
        term: 'Master–Slave Dialectic (Lordship & Bondage)',
        origin: 'Phenomenology of Spirit (§178–196)',
        definition: 'Struggle for recognition leaves the Master hollowly dependent on coerced acknowledgment while the Bondsman gains real self-consciousness by transforming nature through labor.',
        philosophicalStakes: 'Direct template for Marx, Frantz Fanon, Simone de Beauvoir, and Judith Butler.',
        textualExample: 'Frederick Douglass’s Narrative and Toni Morrison’s Beloved radicalize Hegel’s struggle over recognition and labor.'
      },
      {
        term: 'The End of Art',
        origin: 'Lectures on Aesthetics, Introduction',
        definition: 'Art remains vital yet ceases to be modernity’s highest bearer of absolute truth, inviting philosophical criticism as its necessary partner.',
        philosophicalStakes: 'Illuminates modern conceptual art (Arthur Danto), metafiction, and the rise of literary theory.',
        textualExample: 'Self-reflexive novels and conceptual installations depend on critical discourse to complete their meaning.'
      },
      {
        term: 'The Novel as Modern Bourgeois Epic',
        origin: 'Lectures on Aesthetics, Part III',
        definition: 'The collision between "the poetry of the heart" and "the opposing prose of circumstances" in a disenchanted world without Homeric gods.',
        philosophicalStakes: 'Launches Georg Lukács’s Theory of the Novel and modern novel theory.',
        textualExample: 'Flaubert’s Madame Bovary pitilessly stages romantic heart-poetry colliding with provincial bourgeois debt.'
      },
      {
        term: 'Owl of Minerva',
        origin: 'Philosophy of Right, Preface (1820)',
        definition: '"The owl of Minerva spreads its wings only with the falling of the dusk"—philosophy grasps an epoch’s logic only as it grows old.',
        philosophicalStakes: 'Frames criticism as retrospective historical diagnosis rather than crystal-ball prophecy.',
        textualExample: 'High structuralism crystallized its map of print modernity just as digital media began transforming it.'
      }
    ],
    annotatedWorks: [
      {
        title: 'Phenomenology of Spirit',
        year: '1807',
        genreAndContext: 'Philosophical Bildungsroman tracing consciousness from naive sensation to historical self-knowing.',
        centralArgument: 'Truth unfolds through alienation, contradiction, labor, and struggles for mutual recognition.',
        keyChaptersOrMoves: 'Sense-Certainty, Master–Slave Dialectic, Antigone, Enlightenment & Terror, Absolute Knowing.',
        lastingLegacy: 'Reshaped Marxism, existentialism, Lacanian psychoanalysis, and postcolonial theory.'
      },
      {
        title: 'Lectures on Aesthetics',
        year: '1835 (posthumous)',
        genreAndContext: 'Three-volume synthesis of Hegel’s celebrated Berlin art lectures.',
        centralArgument: 'Art manifests Spirit sensuously across Symbolic, Classical, and Romantic epochs, culminating in reflective poetry and tragic dialectic.',
        keyChaptersOrMoves: 'Three Art Forms, System of Arts, Theory of Tragedy, Novel as Bourgeois Epic.',
        lastingLegacy: 'Bedrock of historicized aesthetics, genre sociology, Lukács, and Adorno.'
      },
      {
        title: 'Philosophy of Right',
        year: '1820',
        genreAndContext: 'Mature treatise on law, civil society, and ethical institutions.',
        centralArgument: 'Concrete freedom requires ethical institutions (family, civil society, constitutional state) rather than isolated abstract rights.',
        keyChaptersOrMoves: 'Abstract Right, critique of Kantian morality, Ethical Life (Sittlichkeit).',
        lastingLegacy: 'Provoked Marx’s critique of the state and contemporary recognition theory.'
      }
    ],
    primaryPassages: [
      {
        quote: 'Self-consciousness exists in and for itself when, and by the fact that, it so exists for another; that is, it exists only in being acknowledged.',
        source: 'Phenomenology of Spirit, §178',
        commentary: 'Launches modern identity theory: selfhood is forged relationally through recognition.'
      },
      {
        quote: 'Art invites us to intellectual consideration, and that not for the purpose of creating art again, but for knowing philosophically what art is.',
        source: 'Lectures on Aesthetics, Introduction',
        commentary: 'Explains why modernity birthed literary criticism as a central intellectual practice.'
      },
      {
        quote: 'The owl of Minerva spreads its wings only with the falling of the dusk.',
        source: 'Philosophy of Right, Preface',
        commentary: 'Emblem of retrospective historical understanding.'
      }
    ],
    critiques: [
      {
        tradition: 'Marxist Materialist Critique',
        critics: 'Karl Marx, Friedrich Engels',
        argument: 'Hegel stands dialectics on its head by putting Spirit above material labor, property, and class struggle.'
      },
      {
        tradition: 'Negative-Dialectical & Poststructuralist Critique',
        critics: 'Theodor Adorno, Jacques Derrida, Gilles Deleuze',
        argument: 'Hegel’s totalizing system forcibly absorbs difference, pain, and non-identity into triumphant synthesis.'
      },
      {
        tradition: 'Postcolonial & Decolonial Critique',
        critics: 'Susan Buck-Morss, Frantz Fanon, Achille Mbembe',
        argument: 'Eurocentric Lectures on World History placed Africa "outside history"—even as Buck-Morss showed Hegel drew on reports of the Haitian Revolution for the Master–Slave dialectic.'
      }
    ],
    famousDebates:
      'Susan Buck-Morss’s Hegel, Haiti, and Universal History revealed Hegel was reading vivid coverage of the Haitian Revolution while composing the Master–Slave dialectic—compelling scholars to re-read his most famous passage through anticolonial liberation.',
    contemporaryRelevance:
      'Hegel’s politics of recognition, tragic collision of legitimate rights, and "End of Art" thesis directly frame contemporary identity debates, conceptual/AI art, and democratic polarization.',
    diagnosticQuestions: [
      'What two genuinely legitimate—yet irreconcilable—ethical claims collide in this work?',
      'Where do characters battle for recognition, and how does domination entangle master and subordinate?',
      'How does the literary form reflect its specific historical epoch?',
      'Where does "poetry of the heart" clash with "the prose of modern social circumstances"?',
      'Does the ending synthesize contradiction or leave unresolved dialectical tensions?'
    ]
  }
};
