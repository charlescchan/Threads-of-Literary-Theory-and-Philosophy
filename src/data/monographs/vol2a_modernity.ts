import type { ScholarlyMonograph } from '../../types/theory';

export const VOL2A_MONOGRAPHS: Record<string, ScholarlyMonograph> = {
  marx: {
    biography: [
      'Born in Trier in the Prussian Rhineland to a secularized Jewish lawyer’s family, Karl Marx studied law and philosophy in Bonn and Berlin, joining the radical Young Hegelians before earning a doctorate on Greek atomism. When Prussian censors shuttered his liberal newspaper Rheinische Zeitung in 1843, Marx moved into lifelong exile in Paris, Brussels, and finally London.',
      'Forging an extraordinary intellectual partnership with Friedrich Engels, Marx spent decades in the Reading Room of the British Museum dissecting industrial capitalism while living in chronic poverty in Soho—producing The German Ideology, The Communist Manifesto (1848), and Capital, Vol. I (1867).',
      'A passionate lifelong reader of Aeschylus, Shakespeare (whom he recited with his children), Cervantes, and Balzac, Marx transformed literary criticism into historical-materialist critique: revealing how economic relations, labor, and class ideology secretly animate poetic form and narrative worlds.'
    ],
    chronology: [
      { year: '1818', event: 'Born in Trier, Prussia; studies philosophy in Berlin with Young Hegelians.' },
      { year: '1844', event: 'Writes Economic and Philosophic Manuscripts in Paris; meets Friedrich Engels.' },
      { year: '1845–1846', event: 'Drafts The German Ideology, formulating historical materialism and ideology critique.' },
      { year: '1848', event: 'Publishes The Communist Manifesto on the eve of European revolutions.' },
      { year: '1859', event: 'Publishes A Contribution to the Critique of Political Economy (Base/Superstructure preface).' },
      { year: '1867', event: 'Publishes Capital, Vol. I (Commodity Fetishism); dies in London in 1883.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Historical materialism inverts Hegelian idealism: social being determines consciousness, not vice versa. Reality is shaped by material labor, modes of production, and class conflict unfolding through history.',
      epistemologyAndTruth:
        'Ideology functions like a camera obscura turning social reality upside down—presenting historically contingent capitalist relations as timeless "human nature." Critique demystifies appearances to uncover underlying material relations.',
      languageAndForm:
        'Literary forms belong to the cultural superstructure yet enjoy uneven development—as Marx marveled in the Grundrisse, Greek epic retains artistic charm long after the slave-holding world that produced it vanished.',
      ethicsAndPolitics:
        'Human emancipation requires overcoming alienation—where workers are estranged from their product, labor process, community, and creative species-being—toward a society of free associated producers.'
    },
    extendedLiteraryTheory: [
      'Marxist literary criticism treats texts neither as disembodied sparks of genius nor mere passive mirrors of economics, but as ideological battlegrounds where class contradictions are simultaneously masked, negotiated, and involuntarily exposed.',
      'Crucially, Marx and Engels prized realist complexity over crude propaganda: in famous letters on Honoré de Balzac, Engels argued that despite Balzac’s conservative royalist politics, his relentless realist honesty exposed the decay of the aristocracy and rise of finance capital far better than dry economic treatises ("triumph of realism").',
      'Marx’s analysis of Commodity Fetishism in Capital—where a simple wooden table "stands on its head" and dances with mystical value once entering the market—gave literary critics a razor-sharp lens for reading objects, money, property, and reified human relationships across modern fiction.'
    ],
    caseStudy: {
      textTitle: 'Shakespeare’s Timon of Athens & Balzac’s Comédie Humaine',
      authorAndContext: 'Shakespeare (c. 1606) & Balzac (1830s–40s) read in Marx’s 1844 Manuscripts & Capital',
      thesis:
        'Marx reads Timon’s curse on gold as the sharpest literary anatomy of money’s alchemy—turning every human quality into its purchasable opposite.',
      closeReading: [
        'Quoting Timon’s apostrophe to gold ("yellow, glittering, precious gold... will make black white, foul fair, wrong right, base noble"), Marx shows how money operates as a universal solvent replacing intrinsic human bonds with exchange value.',
        'In Balzac’s Parisian novels, inheritance, dowries, and debt drive romance plots beneath sentimental surface language—demonstrating how economic structures write characters’ most intimate desires.',
        'Across both texts, literary form captures lived alienation with sensory power that abstract statistics never reach.'
      ],
      takeaway:
        'Reading with Marx asks who works, who owns, what commodities conceal human labor, and what class contradictions a story tries to smooth over.'
    },
    extendedConcepts: [
      {
        term: 'Commodity Fetishism',
        origin: 'Capital, Vol. I, Chapter 1, Section 4 (1867)',
        definition: 'Under capitalism, social relations between human producers appear disguised as magical value-relations between inanimate commodities.',
        philosophicalStakes: 'Direct foundation for Georg Lukács’s reification, Walter Benjamin’s arcades, Adorno’s culture industry, and Baudrillard’s sign-value.',
        textualExample: 'Luxury objects in Fitzgerald’s The Great Gatsby radiate mystical aura while erasing the labor and violence that funded them.'
      },
      {
        term: 'Alienation (Entfremdung)',
        origin: 'Economic and Philosophic Manuscripts of 1844',
        definition: 'Fourfold estrangement of the worker from their product, creative labor, fellow humans, and own human potential.',
        philosophicalStakes: 'Shapes modernist fiction (Kafka, Beckett), existentialism, and Marxist humanism.',
        textualExample: 'Gregor Samsa’s transformation in Kafka’s Metamorphosis literalizes bureaucratic and wage-labor alienation.'
      },
      {
        term: 'Base and Superstructure',
        origin: 'Preface to Critique of Political Economy (1859)',
        definition: 'The economic mode of production (Base) conditions legal, political, and artistic institutions (Superstructure)—without reducing art mechanically.',
        philosophicalStakes: 'Refined by Gramsci (hegemony), Althusser (relative autonomy), and Raymond Williams (dominant/residual/emergent).',
        textualExample: 'Jane Austen’s marriage plots rest quietly on landed estates and colonial plantations like Mansfield Park’s Antigua.'
      },
      {
        term: 'Ideology & False Consciousness',
        origin: 'The German Ideology (1845–46)',
        definition: 'The ruling ideas of every epoch are the ideas of its ruling class, naturalized into invisible common sense.',
        philosophicalStakes: 'Inaugurates the "hermeneutics of suspicion" alongside Nietzsche and Freud.',
        textualExample: 'Rags-to-riches myths individualize systemic poverty as mere personal grit.'
      }
    ],
    annotatedWorks: [
      {
        title: 'Economic and Philosophic Manuscripts of 1844',
        year: '1844 (pub. 1932)',
        genreAndContext: 'Early humanist notebooks uniting Hegelian dialectics with critique of political economy.',
        centralArgument: 'Capitalist wage labor alienates humanity from creative species-being and reduces all senses to possession.',
        keyChaptersOrMoves: 'Estranged Labor, Private Property & Communism, and Shakespeare’s Timon on Money.',
        lastingLegacy: 'Transformed Western Marxism, Frankfurt School critical theory, and existentialist Marxism.'
      },
      {
        title: 'The German Ideology (with Engels)',
        year: '1845–1846',
        genreAndContext: 'Polemical break with Young Hegelian idealism establishing historical materialism.',
        centralArgument: 'Consciousness arises from material social practice; ruling ideology masks class domination as universal truth.',
        keyChaptersOrMoves: 'Feuerbach theses, camera obscura metaphor, division of mental and manual labor.',
        lastingLegacy: 'Foundational text for ideology critique and cultural studies.'
      },
      {
        title: 'Capital, Volume I',
        year: '1867',
        genreAndContext: 'Monumental critique of capitalist accumulation infused with Gothic and literary imagery (vampires, specters, fetishes).',
        centralArgument: 'Capital extracts surplus value from living labor while disguising exploitation behind free-market exchange.',
        keyChaptersOrMoves: 'Commodity Fetishism (Ch. 1), Working Day (Ch. 10), Primitive Accumulation (Part VIII).',
        lastingLegacy: 'Reshaped sociology, Lukács, Adorno, Jameson, and contemporary world-systems literary theory.'
      }
    ],
    primaryPassages: [
      {
        quote: 'It is not the consciousness of men that determines their being, but, on the contrary, their social being that determines their consciousness.',
        source: 'Preface to Critique of Political Economy (1859)',
        commentary: 'The concise thesis inverting Hegelian idealism into materialist literary history.'
      },
      {
        quote: 'The philosophers have only interpreted the world, in various ways; the point is to change it.',
        source: 'Theses on Feuerbach, Thesis XI (1845)',
        commentary: 'Reframes criticism as active social intervention rather than detached museum contemplation.'
      },
      {
        quote: 'All that is solid melts into air, all that is holy is profaned.',
        source: 'The Communist Manifesto (1848)',
        commentary: 'Captures the restless creative destruction of capitalist modernity later analyzed by Marshall Berman.'
      }
    ],
    critiques: [
      {
        tradition: 'Intersectional & Feminist Critique',
        critics: 'Silvia Federici, bell hooks, Nancy Fraser',
        argument: 'Classical Marxism centers waged factory labor while under-theorizing unpaid domestic/reproductive labor, patriarchy, and racial capitalism.'
      },
      {
        tradition: 'Formalist & Postcritique Critique',
        critics: 'Viktor Shklovsky, Rita Felski',
        argument: 'Vulgar Marxist readings risk reducing intricate aesthetic forms to predictable ideological allegories.'
      },
      {
        tradition: 'Poststructuralist & Ecological Critique',
        critics: 'Michel Foucault, Bruno Latour, Dipesh Chakrabarty',
        argument: 'Grand teleological narratives of industrial progress overlook non-economic micro-powers and ecological planetary limits.'
      }
    ],
    famousDebates:
      'The 1930s "Expressionism Debate" between Georg Lukács and Bertolt Brecht/Theodor Adorno split Marxist aesthetics wide open: does revolutionary art require classic realist wholeness (Lukács) or modernist shock and estrangement (Brecht/Adorno)?',
    contemporaryRelevance:
      'Platform capitalism, gig-economy alienation, AI scraping of creative labor, and intellectual property battles have revitalized Marxist literary and media theory across the globe.',
    diagnosticQuestions: [
      'Who performs the visible and invisible labor sustaining the lifestyles depicted in this text?',
      'Which social hierarchies does the work naturalize as timeless fate rather than historical construction?',
      'How do money, property, debt, or commodities mediate intimacy and desire?',
      'Where does the text’s formal tension involuntarily reveal a class contradiction its ideology tries to hide?',
      'What utopian longing or protest survives inside the work’s aesthetic form?'
    ]
  },

  arnold: {
    biography: [
      'Son of Thomas Arnold, the famous reforming headmaster of Rugby School, Matthew Arnold grew up steeped in Victorian moral seriousness and classical Greek literature. Studying at Balliol College, Oxford, he published melancholic lyric poetry ("Dover Beach") mourning receding religious faith before spending thirty-five years traveling Britain as Her Majesty’s Inspector of Schools.',
      'Appointed Professor of Poetry at Oxford (1857–1867)—the first to lecture in English rather than Latin—Arnold transformed literary criticism into a vital public vocation during Britain’s turbulent industrial democratization.',
      'Through Essays in Criticism (1865) and Culture and Anarchy (1869), Arnold defined culture as "the best which has been thought and said" and positioned literature as modern society’s spiritual, ethical, and civic anchor—establishing the model of liberal humanist English studies for over a century.'
    ],
    chronology: [
      { year: '1822', event: 'Born in Laleham, Middlesex; educated at Rugby and Balliol College, Oxford.' },
      { year: '1851–1886', event: 'Serves as Inspector of Schools across England, advocating universal public education.' },
      { year: '1857–1867', event: 'Professor of Poetry at Oxford; champions comparative European criticism.' },
      { year: '1865', event: 'Publishes Essays in Criticism ("The Function of Criticism at the Present Time").' },
      { year: '1869', event: 'Publishes Culture and Anarchy, introducing "sweetness and light" and "Philistines."' },
      { year: '1880', event: 'Publishes "The Study of Poetry" (Touchstone Method); dies in Liverpool in 1888.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'As dogmatic religion falters before industrial science and partisan chaos, enduring cultural value provides the moral center holding human civilization together.',
      epistemologyAndTruth:
        'Criticism requires "disinterestedness"—stepping outside narrow political, commercial, and sectarian interests to "see the object as in itself it really is."',
      languageAndForm:
        'Great poetry achieves "high seriousness" uniting profound moral truth with supreme stylistic beauty, tested comparatively against timeless "touchstone" passages.',
      ethicsAndPolitics:
        'Culture is a "study of perfection" balancing two forces: Hebraism (strict moral conscience) and Hellenism ("sweetness and light"—spontaneous beauty and open intelligence) to elevate society above class selfishness.'
    },
    extendedLiteraryTheory: [
      'In "The Function of Criticism at the Present Time" (1864), Arnold elevated literary criticism from petty book-reviewing into an independent creative-intellectual force that prepares the fresh "current of true and fresh ideas" needed for great literature and humane democracy.',
      'In "The Study of Poetry" (1880), Arnold famously prophesied that "most of what now passes with us for religion and philosophy will be replaced by poetry"—installing literature as secular modernity’s ethical compass and introducing the Touchstone Method: holding a few memorized supreme lines from Homer, Dante, Shakespeare, and Milton beside any new poem to test its true poetic gravity.',
      'Culture and Anarchy mapped Victorian England into three caricatured classes—Barbarians (aristocracy), Philistines (materialist middle class), and Populace (working class)—arguing that cultivated "best self" culture transcends narrow class egoism.'
    ],
    caseStudy: {
      textTitle: 'Arnold’s "Dover Beach" (1867) & The Touchstone Method ("The Study of Poetry")',
      authorAndContext: 'Victorian Crisis of Faith read through Arnold’s own lyric and critical essays',
      thesis:
        'Arnold’s poetry and criticism form two halves of one project: diagnosing the "melancholy, long, withdrawing roar" of traditional certainty while turning to poetic beauty and comparative taste as a moral lifeline.',
      closeReading: [
        'In "Dover Beach," the ebbing "Sea of Faith" leaves humanity on a "darkling plain / Swept with confused alarms of struggle and flight"—the exact spiritual anarchy Culture and Anarchy seeks to heal.',
        'In "The Study of Poetry," Arnold places Beatrice’s serene tercet from Dante’s Paradiso ("In la sua volontade è nostra pace") and Hamlet’s dying plea to Horatio beside contemporary verse, warning against both "historic estimate" (overpraising old relics) and "personal estimate" (confusing private nostalgia with greatness).',
        'Together they reveal Arnold’s urgent faith that close, comparative encounters with great language can steady ethical judgment amid modern noise.'
      ],
      takeaway:
        'Reading with Arnold tests works against high comparative standards while asking whether literature enlarges humane intelligence ("sweetness and light") rather than partisan noise.'
    },
    extendedConcepts: [
      {
        term: 'The Touchstone Method',
        origin: '"The Study of Poetry" (1880)',
        definition: 'Judging poetic quality by holding brief, unmistakably supreme lines from Homer, Dante, Shakespeare, and Milton in mind as qualitative benchmarks.',
        philosophicalStakes: 'Rejects mechanical checklists in favor of comparative aesthetic intuition—yet risks elitist canon circularity.',
        textualExample: 'Holding Shakespeare’s "Absent thee from felicity awhile" beside a sentimental Victorian ballad immediately exposes hollow phrasing.'
      },
      {
        term: 'Hellenism vs. Hebraism',
        origin: 'Culture and Anarchy, Chapter 4 (1869)',
        definition: 'Two rival drives of Western culture: Hellenism ("to see things as they really are"—beauty, curiosity, flexibility) and Hebraism ("strictness of conscience"—moral duty and obedience).',
        philosophicalStakes: 'Diagnoses Victorian Britain as unbalanced by rigid commercial Hebraism starving for Hellenic openness.',
        textualExample: 'Industrial utilitarian novels like Dickens’s Hard Times dramatize the suffocation of Hellenic play by rigid fact-worship.'
      },
      {
        term: 'Critical Disinterestedness',
        origin: '"The Function of Criticism at the Present Time" (1864)',
        definition: 'Keeping criticism free from immediate party politics, commercial hustle, and sectarian propaganda to pursue "a free play of the mind on all subjects."',
        philosophicalStakes: 'Directly inspired F. R. Leavis and New Criticism—and later became the chief target of Edward Said and Raymond Williams.',
        textualExample: 'Arnold rebuked British reviewers for praising or trashing books purely according to whether they served Whig or Tory newspapers.'
      },
      {
        term: 'Historic & Personal Fallacies',
        origin: '"The Study of Poetry" (1880)',
        definition: 'Two distortions of literary judgment: confusing a poem’s historical antiquity ("historic estimate") or private sentimental attachment ("personal estimate") with enduring artistic value.',
        philosophicalStakes: 'Anticipates Wimsatt & Beardsley’s Affective Fallacy in twentieth-century formalism.',
        textualExample: 'Overrating a clumsy pioneering novel simply because it was "the first of its kind" commits the historic estimate.'
      }
    ],
    annotatedWorks: [
      {
        title: 'Essays in Criticism (First & Second Series)',
        year: '1865 / 1888',
        genreAndContext: 'Landmark critical collection championing European comparative standards and intellectual openness.',
        centralArgument: 'Disinterested criticism creates the intellectual climate essential for both great art and humane society.',
        keyChaptersOrMoves: '"The Function of Criticism at the Present Time," essays on Heine, Joubert, Marcus Aurelius, and "The Study of Poetry."',
        lastingLegacy: 'Created modern English literary criticism as a prestigious public discipline.'
      },
      {
        title: 'Culture and Anarchy',
        year: '1869',
        genreAndContext: 'Social and political essays responding to Hyde Park working-class suffrage demonstrations.',
        centralArgument: 'Culture ("the best which has been thought and said") counteracts commercial Philistinism and social fragmentation.',
        keyChaptersOrMoves: '"Sweetness and Light," "Doing as One Likes," "Barbarians, Philistines, Populace," "Hebraism and Hellenism."',
        lastingLegacy: 'Defined liberal humanist cultural criticism—and provoked Raymond Williams’s Culture and Society and Edward Said’s postcolonial critique.'
      }
    ],
    primaryPassages: [
      {
        quote: 'Culture is the pursuit of our total perfection by means of getting to know... the best which has been thought and said in the world.',
        source: 'Culture and Anarchy, Preface (1869)',
        commentary: 'The most quoted—and most fiercely contested—definition of literary culture in the English language.'
      },
      {
        quote: 'Criticism is a disinterested endeavor to learn and propagate the best that is known and thought in the world.',
        source: 'The Function of Criticism at the Present Time (1864)',
        commentary: 'Elevated the critic from journalistic hack to public steward of ideas.'
      },
      {
        quote: 'The future of poetry is immense, because in poetry... our race, as time goes on, will find an ever surer and surer stay.',
        source: 'The Study of Poetry (1880)',
        commentary: 'Crowned literature as the ethical sanctuary of secular modernity.'
      }
    ],
    critiques: [
      {
        tradition: 'Cultural Studies & Materialist Critique',
        critics: 'Raymond Williams (Culture and Society), Terry Eagleton',
        argument: 'Arnold’s panic over working-class Hyde Park protests reveals how "Culture" served as an ideological tranquilizer to pacify class struggle while narrowing "culture" to elite high art.'
      },
      {
        tradition: 'Postcolonial & Canon Critique',
        critics: 'Edward Said (The World, the Text, and the Critic), bell hooks',
        argument: 'Who decides what counts as "the best which has been thought and said"? Arnold’s canon silently equates universal perfection with European male letters while overlooking imperial violence.'
      },
      {
        tradition: 'Aestheticist & Modernist Critique',
        critics: 'Oscar Wilde, T. S. Eliot',
        argument: 'Wilde mischievously inverted Arnold—arguing the critic’s aim is "to see the object as in itself it really is NOT"—while Eliot faulted Arnold for reducing religion to vague poetic uplift.'
      }
    ],
    famousDebates:
      'Oscar Wilde’s dialogue "The Critic as Artist" famously hijacked Arnold’s sacred maxim ("to see the object as in itself it really is") by turning it upside down—launching the modern clash between moral humanism and radical aestheticism.',
    contemporaryRelevance:
      'Every contemporary university debate over the humanities curriculum, "Great Books" vs. global canons, and the civic role of reading in a distracted algorithmic democracy echoes Arnold’s manifesto.',
    diagnosticQuestions: [
      'Does this work exhibit "high seriousness" and formal precision when placed beside enduring touchstones?',
      'What cultural anxieties or declining certainties is the text trying to heal or substitute for?',
      'Where does the text balance open intellectual curiosity (Hellenism) against strict moral duty (Hebraism)?',
      'Whose definition of "the best" is being assumed—and whose voices are treated as "anarchy"?',
      'Does my reaction reflect genuine textual craft or private nostalgia ("personal estimate")?'
    ]
  },

  nietzsche: {
    biography: [
      'Born in Röcken, Saxony, to a Lutheran pastor who died when Friedrich was four, Nietzsche was a classical philology prodigy appointed Professor at the University of Basel at just twenty-four—before even completing his doctorate. His electrifying first book, The Birth of Tragedy (1872), horrified conservative classicists by abandoning serene Greek marble to uncover ecstatic Dionysian terror beneath Attic drama.',
      'Plagued by crippling migraines and near-blindness, Nietzsche resigned his professorship in 1879 to wander as a solitary stateless thinker across Swiss alpine villages (Sils Maria) and Italian coastal towns, composing blistering aphoristic masterpieces—The Gay Science, Thus Spoke Zarathustra, Beyond Good and Evil, and On the Genealogy of Morality.',
      'Collapsing mentally in Turin in January 1889 (apocryphally weeping while embracing a flogged carriage horse), Nietzsche spent his final decade silent as his fame exploded worldwide—becoming the seismic philosophical earthquake beneath Foucault’s genealogy, Derrida’s deconstruction, and postmodern anti-foundationalism.'
    ],
    chronology: [
      { year: '1844', event: 'Born in Röcken, Prussia; studies classical philology at Bonn and Leipzig.' },
      { year: '1869', event: 'Appointed Professor of Classical Philology at Basel at age twenty-four.' },
      { year: '1872–1873', event: 'Publishes The Birth of Tragedy; writes "On Truth and Lies in a Nonmoral Sense."' },
      { year: '1879', event: 'Resigns professorship due to ill health; begins decade of solitary alpine writing.' },
      { year: '1882–1887', event: 'Publishes The Gay Science, Zarathustra, Beyond Good and Evil, and Genealogy of Morality.' },
      { year: '1889–1900', event: 'Mental collapse in Turin (1889); dies in Weimar in 1900.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Rejecting Plato’s transcendent "True World" beyond appearances, Nietzsche affirms one dynamic, becoming cosmos of competing forces and drives ("Will to Power"). When the "True World" collapses, the old "apparent world" vanishes too—leaving lived interpretation.',
      epistemologyAndTruth:
        'Perspectivism insists there is no God’s-eye "view from nowhere": "there are no facts, only interpretations." Truth itself is a "mobile army of metaphors, metonyms, and anthropomorphisms" whose fictional origins humans have forgotten.',
      languageAndForm:
        'Language is fundamentally figurative and rhetorical before it is logical; grammar secretly seduces philosophers into believing in substances, egos, and God ("I fear we are not rid of God because we still have faith in grammar").',
      ethicsAndPolitics:
        'Genealogy exposes moral values as historical inventions forged by power and ressentiment ("slave" vs. "master" morality), challenging modern nihilism ("God is dead") with life-affirming self-creation (Amor Fati, Eternal Recurrence).'
    },
    extendedLiteraryTheory: [
      'Nietzsche’s unpublished 1873 essay "On Truth and Lies in a Nonmoral Sense" became the single most quoted proto-poststructuralist text of the twentieth century: by revealing that every concept is a worn-out metaphor ("coins which have lost their embossing"), Nietzsche flipped Plato completely upside down—philosophy is a branch of rhetoric and literature, not its sovereign judge.',
      'In The Birth of Tragedy (1872), Nietzsche replaced neoclassical calm with the dynamic creative tension between two aesthetic impulses: the Apollonian (dream, luminous form, boundary, sculpture, individuation) and the Dionysian (intoxication, music, terror, dissolution of ego into primal unity). Greek tragedy flourished at their razor equilibrium—until Socratic rationalism strangled mythic instinct.',
      'Finally, Nietzsche’s genealogical method ("reading slowly, as a philologist") taught Foucault, Derrida, and queer/critical theorists to distrust noble origins, hunt for buried power struggles inside seemingly neutral vocabulary, and treat writing itself as performative style, irony, and mask.'
    ],
    caseStudy: {
      textTitle: 'Sophocles, Euripides & The Birth of Tragedy (1872)',
      authorAndContext: 'Greek Tragedy read through Nietzsche’s Apollonian/Dionysian dialectic',
      thesis:
        'Tragedy neither corrupts citizens (Plato) nor merely purges emotions (Aristotle)—it transfigures the unbearable abyss of existence into life-affirming aesthetic joy.',
      closeReading: [
        'Nietzsche listens first to the tragic Chorus—the primal Dionysian surge of music and ecstatic collective dance that shatters the spectator’s isolated bourgeois ego.',
        'Out of that musical abyss emerges the luminous Apollonian mask of the stage hero—giving bearable visual form and poetic speech to raw existential terror so we can stare into the void without turning to stone.',
        'When Euripides and Socrates demand that every character explain their motives logically on stage, Nietzsche argues the mythic equilibrium breaks—replacing tragic wisdom with shallow moralizing optimism.'
      ],
      takeaway:
        'Reading with Nietzsche unmasks worn-out metaphors posing as "objective truth" and tracks the creative clash between ordered Apollonian form and unruly Dionysian force.'
    },
    extendedConcepts: [
      {
        term: 'Apollonian vs. Dionysian',
        origin: 'The Birth of Tragedy, Sections 1–5 (1872)',
        definition: 'Twin artistic drives: Apollonian clarity, dream-image, and bounded form versus Dionysian music, ecstasy, dread, and ego-dissolution.',
        philosophicalStakes: 'Reinvents aesthetics as a clash of vital psychological drives rather than calm rules of taste.',
        textualExample: 'Thomas Mann’s Death in Venice dramatizes Aschenbach’s disciplined Apollonian artistry unraveling before Dionysian passion.'
      },
      {
        term: 'Genealogy & Ressentiment',
        origin: 'On the Genealogy of Morality (1887)',
        definition: 'Tracing revered moral absolutes back to messy historical struggles, showing how powerless resentment inverted aristocratic values into moralized guilt.',
        philosophicalStakes: 'Directly launches Michel Foucault’s genealogical archaeology of discourse, prisons, and sexuality.',
        textualExample: 'Exposing how a narrator’s pious moral condemnation masks concealed envy or hunger for control.'
      },
      {
        term: 'Truth as Mobile Army of Metaphors',
        origin: '"On Truth and Lies in a Nonmoral Sense" (1873)',
        definition: 'Concepts are metaphors hardened by habit until societies forget they were ever creative fictions.',
        philosophicalStakes: 'Foundation of Paul de Man’s rhetorical deconstruction and Jacques Derrida’s "White Mythology."',
        textualExample: 'Economic "markets," legal "bodies," and neural "networks" are dead metaphors actively steering how societies think.'
      },
      {
        term: 'Eternal Recurrence & Amor Fati',
        origin: 'The Gay Science (§341) & Ecce Homo',
        definition: 'The ultimate existential test: could you affirm your life so fiercely that you would joyfully will every joy and pain to recur eternally?',
        philosophicalStakes: 'Answers nihilism without retreating to otherworldly heavens—framing self-creation as an artistic masterpiece.',
        textualExample: 'Milan Kundera’s The Unbearable Lightness of Being opens directly by testing human weight against Nietzsche’s Eternal Return.'
      }
    ],
    annotatedWorks: [
      {
        title: 'The Birth of Tragedy',
        year: '1872',
        genreAndContext: 'Audacious philological-philosophical debut redefining ancient Greek culture.',
        centralArgument: 'Art—born from the tension of Apollonian form and Dionysian music—is the supreme justification of existence.',
        keyChaptersOrMoves: 'Apollonian/Dionysian duality, tragic chorus, Socratic rationalism killing tragedy.',
        lastingLegacy: 'Transformed modernist literature (Yeats, Mann, Lawrence, O’Neill) and aesthetic philosophy.'
      },
      {
        title: 'On Truth and Lies in a Nonmoral Sense',
        year: '1873 (pub. 1896)',
        genreAndContext: 'Short, explosive early essay on epistemology and rhetoric.',
        centralArgument: 'Human intellect invents figurative illusions for survival; truth is forgotten metaphor.',
        keyChaptersOrMoves: 'Clever beasts on a tiny star, leaf concept erasing uniqueness, mobile army of metaphors.',
        lastingLegacy: 'Keystone text for Derrida, de Man, Rorty, and postmodern Reality skepticism.'
      },
      {
        title: 'On the Genealogy of Morality',
        year: '1887',
        genreAndContext: 'Three polemical essays dissecting the historical origins of moral psychology.',
        centralArgument: 'Good/evil, guilt, and ascetic self-denial have contingent, power-laden histories rather than timeless divine origins.',
        keyChaptersOrMoves: 'Master vs. Slave morality, Bad Conscience & Debt, Ascetic Ideals & Perspectivism.',
        lastingLegacy: 'Direct blueprint for Foucault’s genealogies and critical ideology studies.'
      }
    ],
    primaryPassages: [
      {
        quote: 'What then is truth? A movable host of metaphors, metonymies, and anthropomorphisms... truths are illusions which we have forgotten are illusions.',
        source: 'On Truth and Lies in a Nonmoral Sense (1873)',
        commentary: 'Shatters literalist correspondence theories of language and places rhetoric at the core of Reality.'
      },
      {
        quote: 'We possess art lest we perish of the truth.',
        source: 'Notebooks / The Will to Power (§822)',
        commentary: 'Reverses Plato completely: aesthetic illusion is not a corrupting lie but a life-sustaining necessity.'
      },
      {
        quote: 'There is only a perspective seeing, only a perspective "knowing"; and the more affects we allow to speak about one thing... the more complete will our "concept" be.',
        source: 'On the Genealogy of Morality, Essay III, §12',
        commentary: 'Shows Nietzschean perspectivism is not lazy relativism—it demands multiplying active viewpoints.'
      }
    ],
    critiques: [
      {
        tradition: 'Democratic & Egalitarian Critique',
        critics: 'Jürgen Habermas, Martha Nussbaum, Georg Lukács',
        argument: 'Nietzsche’s aristocratic disdain for egalitarian democracy, compassion, and "herd morality" leaves his philosophy dangerously hostile to collective solidarity and vulnerable to authoritarian misuse.'
      },
      {
        tradition: 'Feminist Critique',
        critics: 'Luce Irigaray, Kelly Oliver (with nuanced readings by Derrida)',
        argument: 'Despite ironic plays with masks and "truth as a woman," Nietzsche frequently deploys biting misogynistic tropes dismissing feminist emancipation.'
      },
      {
        tradition: 'Epistemological Realist Critique',
        critics: 'Bernard Williams, Hilary Putnam',
        argument: 'Radical claims that "there are no facts, only interpretations" risk self-refutation—since Nietzsche’s own genealogical unmasking relies on historical truth-telling.'
      }
    ],
    famousDebates:
      'Nietzsche’s sister Elisabeth Förster-Nietzsche notoriously edited his unpublished notebooks (The Will to Power) to court Nazi ideology—a distortion painstakingly dismantled after WWII by Walter Kaufmann, Gilles Deleuze, and Jacques Derrida, who proved Nietzsche despised German nationalism and antisemitism.',
    contemporaryRelevance:
      'In a "post-truth" age of spin, memetic propaganda, and algorithmic echo chambers, Nietzsche’s perspectivism and genealogy sharpen our eye for disguised power—while reminding us that multiplying critical perspectives differs radically from cynical nihilism.',
    diagnosticQuestions: [
      'Which metaphors in this text have hardened into invisible "facts" or common sense?',
      'Where do Apollonian order/form and Dionysian excess/dissolution collide?',
      'What hidden resentment (ressentiment) or will to power lurks beneath characters’ moralizing speeches?',
      'How does the narrator’s grammar or stylistic mask manipulate perspective?',
      'Does the text flee painful reality into comforting illusions, or affirm life through creative form?'
    ]
  },

  wilde: {
    biography: [
      'Born in Dublin to Sir William Wilde (a renowned eye surgeon and folklorist) and Jane "Speranza" Wilde (an Irish nationalist poet), Oscar Wilde excelled in classics at Trinity College Dublin and Magdalen College, Oxford—where he absorbed Walter Pater’s aestheticism and John Ruskin’s social idealism.',
      'Conquering London’s literary scene as dandy, brilliant essayist (Intentions, 1891), novelist (The Picture of Dorian Gray, 1890), and supreme comic playwright (The Importance of Being Earnest, 1895), Wilde weaponized dazzling paradox to dismantle Victorian hypocrisy and dull literalism.',
      'At the pinnacle of his fame in 1895, Wilde was convicted of "gross indecency" for his relationship with Lord Alfred Douglas and sentenced to two years of hard labor in Reading Gaol—where he wrote his devastating epistle De Profundis before dying impoverished in Paris at forty-six, leaving an indelible legacy across aestheticism, postmodern anti-realism, and queer theory.'
    ],
    chronology: [
      { year: '1854', event: 'Born in Dublin; excels in classics at Trinity College Dublin and Oxford.' },
      { year: '1882', event: 'Tours the United States lecturing on Aestheticism ("I have nothing to declare except my genius").' },
      { year: '1890–1891', event: 'Publishes The Picture of Dorian Gray and Intentions ("The Decay of Lying," "The Critic as Artist").' },
      { year: '1895', event: 'The Importance of Being Earnest premieres to wild acclaim; tried and imprisoned for homosexuality.' },
      { year: '1897', event: 'Composes De Profundis in Reading Gaol; released into exile in France.' },
      { year: '1900', event: 'Dies in Paris at age forty-six; hailed posthumously as pioneer of queer aesthetics and postmodern theory.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Inverting two thousand years of mimetic realism, Wilde declares that "Life imitates Art far more than Art imitates Life"—our very perception of nature, fog, love, and identity is scripted in advance by artistic forms.',
      epistemologyAndTruth:
        'Mask and irony reveal deeper truths than earnest literalism ("Man is least himself when he talks in his own person. Give him a mask, and he will tell you the truth").',
      languageAndForm:
        'Criticism is not a subservient footnote to art—it is an autonomous, supreme creative art ("The Critic as Artist") that generates fresh worlds from existing texts, directly anticipating Barthes and Derrida.',
      ethicsAndPolitics:
        'In "The Soul of Man under Socialism" (1891), Wilde fuses radical individualism with anti-capitalist liberation: abolishing poverty frees every human being from dull drudgery to live artistically.'
    },
    extendedLiteraryTheory: [
      'Far from frivolous dinner-table wit, Wilde’s 1891 essay collection Intentions ("The Decay of Lying," "The Critic as Artist," "The Truth of Masks") stands as the missing bridge between nineteenth-century Aestheticism and twentieth-century Poststructuralism and Queer Theory.',
      'In "The Decay of Lying," staged as a sparkling Socratic dialogue that hilariously mocks Plato, Vivian argues that nineteenth-century realism and journalism are ruining imagination by worshiping crude "facts." Art never copies nature; rather, Impressionist painters invented London fogs by teaching human eyes how to see atmospheric beauty—proving representation constructs perceived reality.',
      'In "The Critic as Artist," Wilde boldly overturns Matthew Arnold’s call "to see the object as in itself it really is," countering that the highest criticism sees "the object as in itself it really is NOT"—liberating interpretation from authorial policing nearly eighty years before Roland Barthes announced the Death of the Author.'
    ],
    caseStudy: {
      textTitle: 'The Picture of Dorian Gray (1890/91) & "The Decay of Lying" (1891)',
      authorAndContext: 'Wilde’s own Aestheticist Gothic novel and critical dialogue',
      thesis:
        'Dorian Gray simultaneously celebrates and terrifyingly tests Aestheticism—staging what happens when a human life tries to become a pure artwork immune to time, conscience, and social consequence.',
      closeReading: [
        'In the famous Preface ("There is no such thing as a moral or an immoral book. Books are well written, or badly written"), Wilde shields art from Victorian censorship—yet the novel’s plot mercilessly explores the human wreckage left behind by Lord Henry’s detached aestheticism.',
        'Dorian’s hidden portrait inverts classical mimesis: instead of art remaining a static mirror of life, the canvas absorbs lived moral corruption while Dorian’s living body turns into a frozen marble statue—literalizing "Life imitates Art."',
        'Coded homoerotic longing, doubled identities ("Bunburying" in Earnest, Basil’s hidden devotion in Dorian), and theatrical camp turn surface style into a coded queer critique of Victorian earnestness.'
      ],
      takeaway:
        'Reading with Wilde revels in paradox, mask, camp, and surface—asking how artistic styles actively script how societies perceive "nature" and "authenticity."'
    },
    extendedConcepts: [
      {
        term: 'Life Imitates Art (Anti-Mimesis)',
        origin: '"The Decay of Lying" (1889/1891)',
        definition: 'Artistic styles, genres, and fictions supply the perceptual lenses through which humans experience nature, romance, and selfhood.',
        philosophicalStakes: 'Directly anticipates Jean Baudrillard’s "precession of simulacra" and constructivist Reality theory.',
        textualExample: 'Wilde quips that there were no fogs in London until Whistler and the Impressionists painted them—teaching citizens to see atmospheric poetry.'
      },
      {
        term: 'The Critic as Artist',
        origin: 'Intentions (1891)',
        definition: 'Criticism is not a parasitic servant explaining authorial intent, but an independent creative art using the artwork as starting material for new imaginative truth.',
        philosophicalStakes: 'Prefigures Roland Barthes’s "writerly text," Susan Sontag, and creative-critical writing.',
        textualExample: 'Walter Pater’s rhapsodic prose meditation on the Mona Lisa creates an aesthetic event richer than mere art-historical inventory.'
      },
      {
        term: 'The Truth of Masks & Camp Irony',
        origin: '"The Truth of Masks" & The Importance of Being Earnest',
        definition: 'Artificial poses, costumes, and epigrams expose the arbitrary theater behind solemn bourgeois "sincerity."',
        philosophicalStakes: 'Cornerstone of Susan Sontag’s "Notes on Camp" and Judith Butler’s performativity theory.',
        textualExample: 'In The Importance of Being Earnest, trivial cucumber sandwiches and fictional alter-egos unmask Victorian marriage and class as pure performance.'
      },
      {
        term: 'Aesthetic Socialism',
        origin: '"The Soul of Man under Socialism" (1891)',
        definition: 'Economic liberation from wage slavery and charity-guilt is necessary so every person can cultivate free artistic individuality.',
        philosophicalStakes: 'Refutes the stereotype of Wilde as an apolitical snob, linking aesthetic pleasure to radical egalitarianism.',
        textualExample: 'Wilde mocks bourgeois philanthropy for prolonging poverty with sentimental sympathy instead of abolishing its economic cause.'
      }
    ],
    annotatedWorks: [
      {
        title: 'Intentions ("The Decay of Lying" & "The Critic as Artist")',
        year: '1891',
        genreAndContext: 'Four sparkling critical dialogues demolishing Victorian literalism and utilitarianism.',
        centralArgument: 'Art creates reality rather than copying it; imaginative criticism is the highest creative mode.',
        keyChaptersOrMoves: 'Anti-mimesis ("Decay of Lying"), inverting Matthew Arnold ("Critic as Artist"), "The Truth of Masks."',
        lastingLegacy: 'Directly foreshadowed poststructuralism, reader-response, camp aesthetics, and Baudrillardian simulation.'
      },
      {
        title: 'The Picture of Dorian Gray',
        year: '1890 / 1891',
        genreAndContext: 'Aestheticist Gothic novel whose Preface ignited fierce British morality debates and was later used as prosecution evidence at Wilde’s trial.',
        centralArgument: 'Explores the seductive brilliance and fatal cost of severing beauty from empathy and time.',
        keyChaptersOrMoves: 'The anti-didactic Preface, Basil Hallward’s portrait, Lord Henry’s epigrams, the yellow book, final destruction of the canvas.',
        lastingLegacy: 'Foundational queer Gothic classic and touchstone for ethics-vs.-aesthetics debates.'
      },
      {
        title: 'The Importance of Being Earnest',
        year: '1895',
        genreAndContext: 'Subversive comedy of manners subtitled "A Trivial Comedy for Serious People."',
        centralArgument: 'Treats every solemn Victorian institution (class, baptism, marriage, honesty) as linguistic farce and dazzling surface performance.',
        keyChaptersOrMoves: 'Double lives ("Bunburying"), Lady Bracknell’s interrogation, the handbag origin story.',
        lastingLegacy: 'Supreme masterpiece of queer camp irony and linguistic play.'
      }
    ],
    primaryPassages: [
      {
        quote: 'Life imitates Art far more than Art imitates Life.',
        source: 'The Decay of Lying (1891)',
        commentary: 'Turns Plato and realism upside down in nine words—launching modern constructivist media theory.'
      },
      {
        quote: 'Man is least himself when he talks in his own person. Give him a mask, and he will tell you the truth.',
        source: 'The Critic as Artist (1891)',
        commentary: 'Celebrates theatrical persona and artifice as deeper vehicles of self-revelation than solemn confession.'
      },
      {
        quote: 'We are all in the gutter, but some of us are looking at the stars.',
        source: 'Lady Windermere’s Fan (1892)',
        commentary: 'Fuses unflinching realism about social cruelty with irrepressible imaginative longing.'
      }
    ],
    critiques: [
      {
        tradition: 'Ethical & Social Realist Critique',
        critics: 'Leo Tolstoy, Georg Lukács, Martha Nussbaum',
        argument: 'Radical aestheticism risks turning human suffering into detached aristocratic spectacle—a danger Wilde himself tragically confronted in Reading Gaol (De Profundis).'
      },
      {
        tradition: 'Materialist Critique',
        critics: 'Terry Eagleton, Regenia Gagnier',
        argument: 'Wilde’s dandyism brilliantly mocks bourgeois commerce yet depends on the very luxury consumer market and celebrity publicity machine it ironizes.'
      },
      {
        tradition: 'Literalist & Moralist Backlash',
        critics: 'Victorian press & 1895 prosecution',
        argument: 'Contemporary moralists misread Wilde’s ironic epigrams as literal endorsements of vice—illustrating the lethal risks of literalist censorship.'
      }
    ],
    famousDebates:
      'In Reading Gaol, Wilde’s long letter De Profundis dramatically shifted away from sparkling surface irony toward grief, sorrow, and spiritual vulnerability—prompting enduring debate over whether prison broke his aestheticism or deepened it into tragic humanism.',
    contemporaryRelevance:
      'In an Instagram/TikTok era where curated aesthetics literally sculpt real-world travel, faces, and desires, Wilde’s "Life imitates Art" reads like a prophecy—while his queer irony remains vital to contemporary performance and gender theory.',
    diagnosticQuestions: [
      'How do artistic genres, styles, or media tropes actively script what characters mistake for "natural" reality?',
      'Where do masks, irony, or theatrical surfaces tell deeper truths than solemn sincerity?',
      'Does the text reward playful camp subversion of stiff social institutions?',
      'How does the work test the boundary between aesthetic autonomy and ethical responsibility?',
      'Where can the reader act as a Wildean "Critic as Artist," co-creating fresh resonance from the text?'
    ]
  },

  freud: {
    biography: [
      'Born in Freiberg, Moravia, and raised in Vienna, Sigmund Freud trained as a neurologist and neuroanatomist before studying hypnosis and hysteria under Jean-Martin Charcot in Paris. Recognizing that patients’ physical paralysis and nightmares spoke a hidden symbolic language of repressed memory, Freud invented psychoanalysis—the "talking cure."',
      'Publishing The Interpretation of Dreams (1899/1900)—the book he called his greatest discovery—Freud spent nearly four decades at Berggasse 19 in Vienna mapping the Unconscious, repression, the Oedipus complex, narcissism, trauma, and the Death Drive, attracting and eventually clashing with disciples like Carl Jung and Alfred Adler.',
      'An obsessive reader of Sophocles, Shakespeare, Dostoevsky, and E. T. A. Hoffmann, Freud acknowledged "the poets and philosophers before me discovered the unconscious." Forced to flee Nazi-annexed Vienna for London in 1938 after the Gestapo interrogated his daughter Anna, he died in Hampstead in 1939.'
    ],
    chronology: [
      { year: '1856', event: 'Born in Freiberg (Příbor); moves to Vienna at age four.' },
      { year: '1885–1886', event: 'Studies hysteria under Charcot in Paris; opens Vienna medical practice.' },
      { year: '1899/1900', event: 'Publishes The Interpretation of Dreams, mapping dream-work and Oedipus/Hamlet.' },
      { year: '1908–1919', event: 'Publishes "Creative Writers and Day-Dreaming" and "The Uncanny" (Das Unheimliche).' },
      { year: '1920–1930', event: 'Publishes Beyond the Pleasure Principle (Death Drive) and Civilization and Its Discontents.' },
      { year: '1938–1939', event: 'Escapes Nazi Vienna to London; dies in Hampstead.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Human reality is split between the Pleasure Principle (unconscious drives seeking immediate discharge) and the Reality Principle (external limits demanding delay and sublimation). The ego is "not even master in its own house."',
      epistemologyAndTruth:
        'Conscious intentions systematically disguise forbidden wishes and trauma; truth surfaces obliquely through slips, symptoms, silences, repetitions, and dream-symbols requiring interpretive decoding.',
      languageAndForm:
        'The Unconscious operates via two supreme poetic mechanisms—Condensation (fusing multiple meanings into one image, like metaphor) and Displacement (shifting emotional charge onto a sideways detail, like metonymy).',
      ethicsAndPolitics:
        'Civilization demands the painful renunciation of aggressive and erotic drives, generating permanent guilt and "discontent" beneath polite social order.'
    },
    extendedLiteraryTheory: [
      'Freud transformed literary criticism into symptomatic reading: treating a text like a dream whose surface narrative ("manifest content") conceals repressed desires, anxieties, and traumas ("latent content") disguised through censorship, condensation, and displacement.',
      'In "The Uncanny" (1919), Freud contributed one of Gothic and horror criticism’s crown jewels: analyzing E. T. A. Hoffmann’s "The Sandman," he showed that the eerie shudder of das Unheimliche arises not from exotic monsters, but from the return of something intimately familiar (heimlich) that had been repressed—doubles, automata, severed eyes, and compulsive repetitions.',
      'In Beyond the Pleasure Principle (1920), observing shell-shocked WWI soldiers compulsively re-living battlefield nightmares and a child playing the "Fort-Da" spool game, Freud launched trauma theory and narratology’s "masterplot" (Peter Brooks)—arguing that narrative suspense itself oscillates between Eros (binding life) and Thanatos (the drive toward quiescence and ending).'
    ],
    caseStudy: {
      textTitle: 'E. T. A. Hoffmann’s "The Sandman" ("The Uncanny," 1919) & Shakespeare’s Hamlet',
      authorAndContext: 'Hoffmann (1816) & Shakespeare (1600) read in The Interpretation of Dreams & "The Uncanny"',
      thesis:
        'Freud proves literary terror and tragic hesitation spring from unconscious repression returning through uncanny doubles, displaced symbols, and unresolved Oedipal conflict.',
      closeReading: [
        'In "The Sandman," Nathaniel’s dread of the sandman stealing children’s eyes and his uncanny obsession with the lifelike doll Olympia dramatize castration anxiety and the blurred border between living human and mechanical double.',
        'Freud traces how the German word heimlich (cozy, homely, secret) flips semantically into its own opposite unheimlich (eerie, unhomely)—proving terror hides inside domestic intimacy.',
        'In The Interpretation of Dreams, Freud reads Hamlet’s agonizing paralysis beside Oedipus Rex: where Oedipus enacts repressed wishes openly, modern Hamlet hesitates because Claudius has enacted the exact forbidden desire buried inside Hamlet’s own unconscious.'
      ],
      takeaway:
        'Reading with Freud listens for slips, repetitions, doubles, uncanny returns, and what a story works hardest to repress.'
    },
    extendedConcepts: [
      {
        term: 'Condensation & Displacement (Dream-Work)',
        origin: 'The Interpretation of Dreams, Chapter VI (1900)',
        definition: 'Two unconscious editing operations—fusing multiple ideas into one dense symbol (Condensation) and deflecting taboo emotion onto a safe minor object (Displacement).',
        philosophicalStakes: 'Jacques Lacan later linked Condensation directly to Metaphor and Displacement to Metonymy.',
        textualExample: 'A character’s inexplicable terror of a small locked drawer displaces repressed grief over an unspoken family betrayal.'
      },
      {
        term: 'Fort-Da & Repetition Compulsion',
        origin: 'Beyond the Pleasure Principle, Chapter II (1920)',
        definition: 'Freud’s grandson tossing away a wooden spool ("Fort!"—gone) and reeling it back ("Da!"—here) to master his mother’s painful absence—revealing how trauma compels symbolic replay.',
        philosophicalStakes: 'Foundation of trauma studies (Cathy Caruth), Lacanian language acquisition, and narrative theory (Peter Brooks).',
        textualExample: 'Characters who compulsively recreate past losses enact repetition compulsion until narrative working-through breaks the loop.'
      },
      {
        term: 'Sublimation & Screen Memories',
        origin: 'Three Essays on Sexuality (1905) & "Screen Memories" (1899)',
        definition: 'Sublimation channels taboo libido into art and science; screen memories are vivid innocuous recollections masking painful repressed scenes.',
        philosophicalStakes: 'Explains how autobiographical fiction edits trauma into luminous poetic images.',
        textualExample: 'A narrator’s obsessive focus on wallpaper patterns during a childhood crisis acts as a classic screen memory.'
      },
      {
        term: 'Mourning vs. Melancholia',
        origin: '"Mourning and Melancholia" (1917)',
        definition: 'Mourning consciously grieves a known loss and eventually moves on; melancholia internalizes an unacknowledged loss into relentless self-reproach.',
        philosophicalStakes: 'Reshaped elegy studies, queer theory (Judith Butler on gender melancholia), and racial grief theory (Anne Anlin Cheng).',
        textualExample: 'Miss Havisham’s stopped clocks in Great Expectations embody melancholia refusing to surrender a lost object.'
      }
    ],
    annotatedWorks: [
      {
        title: 'The Interpretation of Dreams',
        year: '1899 / 1900',
        genreAndContext: 'Foundational text of psychoanalysis decoding dreams as disguised wish-fulfillments.',
        centralArgument: 'The unconscious speaks a structured figurative grammar (condensation, displacement, symbolization) decipherable through close interpretation.',
        keyChaptersOrMoves: 'Dream-Work (Ch. VI), Oedipus Rex & Hamlet analysis (Ch. V), Topography of the Psyche (Ch. VII).',
        lastingLegacy: 'Transformed modern literature, surrealism, film theory, and symptomatic reading.'
      },
      {
        title: 'The Uncanny (Das Unheimliche)',
        year: '1919',
        genreAndContext: 'Landmark aesthetic essay analyzing eerie terror in E. T. A. Hoffmann’s Gothic fiction.',
        centralArgument: 'The uncanny is the terrifying return of familiar desires, fears, or animistic beliefs that consciousness repressed.',
        keyChaptersOrMoves: 'Etymology of heimlich/unheimlich, close reading of "The Sandman," doubles, automata, and eerie coincidence.',
        lastingLegacy: 'Essential playbook for Gothic criticism, horror studies, and AI/robot "uncanny valley" theory.'
      },
      {
        title: 'Beyond the Pleasure Principle',
        year: '1920',
        genreAndContext: 'Speculative turning point confronting WWI shell-shock nightmares and compulsive suffering.',
        centralArgument: 'Human psyche is torn between Eros (life/binding) and Thanatos (death drive/return to stillness).',
        keyChaptersOrMoves: 'War trauma dreams, the Fort-Da spool game, repetition compulsion, and Death Drive.',
        lastingLegacy: 'Anchored trauma theory (Caruth), Lacanian jouissance, and narratology (Peter Brooks’s Reading for the Plot).'
      }
    ],
    primaryPassages: [
      {
        quote: 'The ego is not master in its own house.',
        source: 'A Difficulty in the Path of Psycho-Analysis (1917)',
        commentary: 'Places psychoanalysis alongside Copernicus and Darwin as the third blow to human narcissism.'
      },
      {
        quote: 'The uncanny is that class of the frightening which leads back to what is known of old and long familiar.',
        source: 'The Uncanny (1919)',
        commentary: 'Pinpoints why domestic hauntings, doubles, and lifelike machines unsettle us far more than alien monsters.'
      },
      {
        quote: 'The poets and philosophers before me discovered the unconscious; what I discovered was the scientific method by which the unconscious can be studied.',
        source: 'Remark on his 70th birthday (1926)',
        commentary: 'Acknowledges literature as psychoanalysis’s deepest lifelong teacher.'
      }
    ],
    critiques: [
      {
        tradition: 'Feminist & Queer Critique',
        critics: 'Simone de Beauvoir, Luce Irigaray, Hélène Cixous, Eve Kosofsky Sedgwick',
        argument: 'Freud’s phallocentric "penis envy" and rigid Oedipal family romance treat male anatomy as normative and pathologize female and queer desire.'
      },
      {
        tradition: 'Anti-Oedipal & Postcolonial Critique',
        critics: 'Frantz Fanon, Gilles Deleuze & Félix Guattari (Anti-Oedipus)',
        argument: 'Fanon showed Oedipal schemas fail to capture colonial racism, while Deleuze & Guattari argued psychoanalysis traps revolutionary desire inside a claustrophobic bourgeois mommy-daddy-me triangle.'
      },
      {
        tradition: 'Empirical & Postcritique Critique',
        critics: 'Karl Popper, Frederick Crews, Rita Felski',
        argument: 'Unfalsifiable symbolic decoding can turn criticism into paranoid "gotcha" hunting that forces every plot into the same sexual script.'
      }
    ],
    famousDebates:
      'Literary critics fiercely debate whether Freudian reading should psychoanalyze the author’s biography (early vulgar Freudians), the fictional characters, or—following Shoshana Felman and Jacques Lacan—the unconscious dynamics of the text’s language and the reader’s own transferences.',
    contemporaryRelevance:
      'Freud’s Uncanny directly names our "uncanny valley" unease with humanoid robots and deepfakes, while his mourning/melancholia and trauma models remain indispensable for memory studies, climate grief, and cinema analysis.',
    diagnosticQuestions: [
      'What taboo wish, loss, or conflict is the surface narrative working hardest to repress or disguise?',
      'Where do slips, sudden gaps, dreams, or compulsive repetitions betray hidden latent meaning?',
      'Which doubles, ghosts, or eerie domestic spaces trigger an uncanny return of the familiar?',
      'How do condensation (layered symbols) and displacement (shifted emotional charge) structure the imagery?',
      'Does the ending achieve working-through/mourning, or stay trapped in melancholic repetition?'
    ]
  },

  saussure: {
    biography: [
      'Born into a distinguished Genevan family of natural scientists, Ferdinand de Saussure dazzled European linguists at twenty-one with a landmark memoir reconstructing the Indo-European vowel system—predicting unheard "laryngeal" sounds verified decades later when Hittite tablets were deciphered.',
      'After teaching comparative philology in Paris, Saussure returned to the University of Geneva where, between 1907 and 1911, he delivered three revolutionary lecture courses on General Linguistics—never publishing the book himself out of restless perfectionism.',
      'Three years after his death in 1913, his students Charles Bally and Albert Sechehaye reconstructed his lecture notes into the Course in General Linguistics (1916)—a posthumous bombshell that launched Structuralism, Semiotics, Lacanian psychoanalysis, Barthes’s mythologies, and Derrida’s deconstruction.'
    ],
    chronology: [
      { year: '1857', event: 'Born in Geneva into a famed scientific dynasty.' },
      { year: '1878', event: 'Publishes brilliant Mémoire on Indo-European vowels at age twenty-one.' },
      { year: '1881–1891', event: 'Teaches Sanskrit and historical linguistics in Paris.' },
      { year: '1907–1911', event: 'Delivers three groundbreaking courses on General Linguistics in Geneva.' },
      { year: '1913', event: 'Dies in Vufflens-le-Château, Switzerland.' },
      { year: '1916', event: 'Students publish Course in General Linguistics, igniting twentieth-century Structuralism.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Language is not a transparent list of name-tags glued onto pre-existing objects ("nomenclature"); it is a relational system of differences that actively carves the seamless flux of thought and sound into intelligible reality.',
      epistemologyAndTruth:
        'Meaning arises structurally, not atomically: just as a chess knight’s identity comes solely from its differential rules relative to other pieces—never from being carved of ivory or plastic—signs signify purely through contrast within a system.',
      languageAndForm:
        'Every linguistic sign fuses an acoustic image (Signifier) with a mental concept (Signified) via an arbitrary social bond—governed by two axes: linear combination (Syntagmatic) and associative substitution (Paradigmatic).',
      ethicsAndPolitics:
        'Though Saussure remained apolitical, his proof that cultural sign systems are arbitrary social conventions handed later critics (Barthes, Hall, Derrida) the master key to denaturalize ideology.'
    },
    extendedLiteraryTheory: [
      'Saussure sparked the twentieth century’s "Linguistic Turn" by shifting study from diachronic etymology (tracing single word histories over time) to synchronic structure (mapping the complete living system of rules—langue—that makes any individual utterance—parole—possible).',
      'His most explosive dictum—"In language there are only differences, without positive terms"—demolished centuries of naive realism. The English word "sheep" differs from "mutton," whereas French "mouton" covers both; languages do not simply translate identical pre-labeled boxes, they carve the world differently.',
      'By envisioning a grand future science of Semiology ("the life of signs within society"), Saussure opened the floodgates for Claude Lévi-Strauss (myths), Roland Barthes (fashion, wrestling, literature), Gérard Genette (narratology), and Jacques Derrida (who radicalized Saussure’s differential play into différance).'
    ],
    caseStudy: {
      textTitle: 'The Chess Game Analogy & The 8:25 Geneva–Paris Express (Course in General Linguistics)',
      authorAndContext: 'Saussure’s own structural thought-experiments (1916)',
      thesis:
        'Saussure’s everyday analogies prove that identity in language and literature is purely relational—defined by structural position rather than physical substance.',
      closeReading: [
        'If a wooden chess knight is lost and replaced by a button or cork, the game continues identically: its value lies solely in its differential moves relative to kings, pawns, and squares.',
        'Similarly, the "8:25 Geneva-to-Paris express" remains "the same train" every evening even though the locomotive, carriages, and crew change daily—its identity exists purely in its timetable slot contrasting with the 7:15 and 9:40 trains.',
        'Applied to literature, a tragic hero, detective clue, or sonnet rhyme acquires meaning not in isolation, but through its contrasting position inside genre conventions and textual oppositions.'
      ],
      takeaway:
        'Reading with Saussure treats every word, character, and plot turn as a differential node whose meaning depends on what it contrasts with and substitutes for.'
    },
    extendedConcepts: [
      {
        term: 'Langue vs. Parole',
        origin: 'Course in General Linguistics, Introduction Ch. III',
        definition: 'Langue is the shared, underlying social grammar and code of a language; Parole is any individual spoken or written performance using that code.',
        philosophicalStakes: 'Structuralist narratology applies this split directly to literature: mapping the shared grammar of storytelling (langue) beneath individual novels (parole).',
        textualExample: 'Each individual Agatha Christie mystery (parole) plays variations on the shared structural rules of the whodunit genre (langue).'
      },
      {
        term: 'Syntagmatic vs. Paradigmatic Axes',
        origin: 'Course in General Linguistics, Part II, Ch. V',
        definition: 'Syntagmatic relations link words sequentially along a sentence ("the + cat + sat"); Paradigmatic relations link absent substitutes that could fill the same slot ("cat / tiger / ghost").',
        philosophicalStakes: 'Roman Jakobson famously fused this pair with Metaphor (paradigmatic) and Metonymy (syntagmatic) to define poetic language.',
        textualExample: 'Choosing "steed" instead of "nag" or "horse" makes a paradigmatic selection that instantly shifts tone from realism to epic.'
      },
      {
        term: 'Arbitrariness of the Sign',
        origin: 'Course in General Linguistics, Part I, Ch. I',
        definition: 'No natural or inherent bond links the sound "tree" (signifier) to the concept of a tree (signified)—only collective historical convention.',
        philosophicalStakes: 'Undercuts essentialism and shows why cultural myths must work hard to disguise conventional signs as "natural."',
        textualExample: 'Roland Barthes used Saussurean arbitrariness to unmask advertisements and national myths posing as timeless nature.'
      },
      {
        term: 'Synchronic vs. Diachronic Analysis',
        origin: 'Course in General Linguistics, Part I, Ch. III',
        definition: 'Synchronic study cuts a cross-section of a system functioning at one moment; Diachronic study tracks transformations across historical time.',
        philosophicalStakes: 'Empowered structuralist mapping—though later Bakhtin and Marxists faulted strict synchrony for freezing living historical struggle.',
        textualExample: 'Analyzing a novel’s internal system of binary contrasts (city/country, speech/silence) is synchronic; tracing how the novel genre evolved from 1700–1900 is diachronic.'
      }
    ],
    annotatedWorks: [
      {
        title: 'Course in General Linguistics',
        year: '1916 (posthumous)',
        genreAndContext: 'Reconstructed by students Charles Bally and Albert Sechehaye from Saussure’s 1907–1911 Geneva lectures.',
        centralArgument: 'Language is a self-contained differential system of arbitrary signs (langue), foundational to a broader science of Semiology.',
        keyChaptersOrMoves: 'Langue/Parole, Signifier/Signified & Arbitrariness, Synchronic/Diachronic, Linguistic Value, Syntagmatic/Associative axes.',
        lastingLegacy: 'Single most catalytic text behind Structuralism, Semiotics, Narratology, Lacan, Barthes, and Derrida.'
      },
      {
        title: 'Writings in General Linguistics (Orangery Manuscripts)',
        year: '2002 (discovered 1996)',
        genreAndContext: 'Saussure’s own long-lost handwritten notes discovered in his family’s Geneva conservatory.',
        centralArgument: 'Reveals Saussure was far more attentive to historical flux, nuance, and poetic anagrammatic play than the rigid 1916 textbook suggested.',
        keyChaptersOrMoves: 'Double essence of language, critiques of rigid binaries, notebooks on Latin Saturnian anagrams.',
        lastingLegacy: 'Nuanced modern understanding of Saussure beyond textbook caricatures.'
      }
    ],
    primaryPassages: [
      {
        quote: 'In language there are only differences. Even more important: a difference generally implies positive terms between which the difference is set up; but in language there are only differences without positive terms.',
        source: 'Course in General Linguistics, Part II, Ch. IV',
        commentary: 'The radical relational principle that dismantled naive realism and sparked poststructuralism.'
      },
      {
        quote: 'A science that studies the life of signs within society is conceivable... I shall call it semiology.',
        source: 'Course in General Linguistics, Introduction, Ch. III',
        commentary: 'Launched modern cultural semiotics across literature, cinema, advertising, and everyday life.'
      },
      {
        quote: 'Language is a form and not a substance.',
        source: 'Course in General Linguistics, Part II, Ch. IV',
        commentary: 'Explains why meaning persists across voice, print, Braille, and digital code.'
      }
    ],
    critiques: [
      {
        tradition: 'Deconstructive Critique',
        critics: 'Jacques Derrida (Of Grammatology)',
        argument: 'Despite inventing differential semiotics, Saussure fell back into "phonocentrism"—treating speech as authentic living presence and writing as a secondary, parasitic distortion—and assumed stable signifier-signified pairing.'
      },
      {
        tradition: 'Dialogic & Marxist Critique',
        critics: 'Mikhail Bakhtin / V. N. Voloshinov (Marxism and the Philosophy of Language)',
        argument: 'Abstracting a frozen, conflict-free system (langue) erases living dialogue, class accent, and the concrete historical struggle fought inside every spoken utterance.'
      },
      {
        tradition: 'Pragmatic & Referential Critique',
        critics: 'Paul Ricoeur, Raymond Tallis',
        argument: 'Focusing exclusively on internal sign differences risks trapping literature inside a "prison-house of language" severed from lived world reference and human agency.'
      }
    ],
    famousDebates:
      'For decades Saussure’s private notebooks on "Anagrams"—where he obsessively hunted hidden names of gods woven inside ancient Latin poetry before abandoning the project in self-doubt—fascinated Jean Starobinski and poststructuralists as evidence of a secret poetic Saussure beneath the cool scientist.',
    contemporaryRelevance:
      'Large language models—which represent word meanings entirely as high-dimensional relational distances to other tokens without external sensory referents—are an uncanny technological vindication of Saussure’s "differences without positive terms."',
    diagnosticQuestions: [
      'What binary oppositions and differential contrasts structure this text’s system of meaning?',
      'Which individual word choices (paradigmatic substitutions) silently steer tone and ideology?',
      'What underlying genre rules (langue) enable—or get bent by—this specific work (parole)?',
      'Where does the text disguise arbitrary cultural signs as timeless "nature"?',
      'How do signifiers slip, multiply, or refuse to lock neatly onto one stable signified?'
    ]
  },

  husserl: {
    biography: [
      'Born in Proßnitz, Moravia, into a German-speaking Jewish family, Edmund Husserl trained originally as a mathematician under Karl Weierstrass before Franz Brentano’s Vienna lectures on "intentionality" converted him to philosophy. Teaching at Halle, Göttingen, and finally Freiburg—where Martin Heidegger became his protégé and successor—Husserl founded Phenomenology, one of the twentieth century’s most influential philosophical movements.',
      'Horrified by both naive scientistic reductionism ("psychologism") and ungrounded speculative dogma, Husserl issued his famous battle cry: "Back to the things themselves!" (Zu den Sachen selbst!)—calling philosophers to describe lived conscious experience with rigorous precision.',
      'Stripped of university library privileges by the Nazi regime in the 1930s (with his former pupil Heidegger briefly serving as Nazi rector of Freiburg), the aging Husserl composed his impassioned final masterpiece, The Crisis of European Sciences (1936), defending the concrete human "Lifeworld" (Lebenswelt) before dying in 1938; his 40,000 shorthand manuscript pages were smuggled out of Germany to Leuven to escape destruction.'
    ],
    chronology: [
      { year: '1859', event: 'Born in Proßnitz, Moravia; earns doctorate in mathematics (1883).' },
      { year: '1900–1901', event: 'Publishes Logical Investigations, launching modern Phenomenology.' },
      { year: '1913', event: 'Publishes Ideas I, formalizing phenomenological reduction (epoché) and intentionality.' },
      { year: '1916–1928', event: 'Professor at Freiburg; mentors Martin Heidegger and Roman Ingarden.' },
      { year: '1933–1936', event: 'Persecuted under Nazi racial laws; lectures in Vienna and Prague on The Crisis of European Sciences.' },
      { year: '1938', event: 'Dies in Freiburg; Father Herman Van Breda rescues his archive to Belgium.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Phenomenology bypasses Cartesian skepticism by refusing to split isolated subject from distant object: reality is always given as phenomena appearing to an actively intending consciousness embedded in a shared Lifeworld (Lebenswelt).',
      epistemologyAndTruth:
        'Through the phenomenological Epoché ("bracketing"), we suspend naive assumptions about external physical causes to examine with crystal clarity how experience, time, memory, and meaning actually take shape inside consciousness.',
      languageAndForm:
        'Every act of consciousness is intentional—"consciousness is always consciousness of something"—divided into the mental act (noesis) and the intended object-as-meant (noema), laying the groundwork for phenomenological reading theory.',
      ethicsAndPolitics:
        'In The Crisis, Husserl warns that mathematical technoscience forgets its roots in the lived human Lifeworld, producing a profound cultural crisis of meaning that demands renewed philosophical responsibility.'
    },
    extendedLiteraryTheory: [
      'Husserl’s phenomenology transformed literary criticism through his Polish pupil Roman Ingarden (The Literary Work of Art, 1931), the Geneva School of Critics of Consciousness (Georges Poulet, Jean Starobinski), and Constance Reception Theory (Wolfgang Iser).',
      'Because a literary text is an "intentional object"—neither mere ink on paper nor purely private hallucination—it exists only in the encounter between textual structures and an active reading consciousness that fills in its "spots of indeterminacy" (Unbestimmtheitsstellen).',
      'Equally fertile is Husserl’s dazzling analysis of Internal Time-Consciousness (1905/1928): we never hear a melody or read a sentence as isolated point-like "nows." Every present instant seamlessly weaves together Retention (the echoing tail of just-past words) and Protention (active anticipation of what comes next)—explaining the felt temporal music of reading prose and poetry.'
    ],
    caseStudy: {
      textTitle: 'Virginia Woolf’s Mrs Dalloway & Musical Time-Consciousness',
      authorAndContext: 'Modernist stream of consciousness read via Husserl’s Intentionality & Time-Consciousness',
      thesis:
        'Husserl’s phenomenology illuminates how modernist novels render lived experience as a shifting horizon of perception, echoing memory (retention), and trembling anticipation (protention).',
      closeReading: [
        'When Big Ben strikes across London in Mrs Dalloway ("The leaden circles dissolved in the air"), each character’s consciousness receives the same physical sound through an utterly distinct noetic horizon of memory and dread.',
        'Rather than cataloging objective external furniture, reading phenomenologically brackets "naive realism" to attend to how objects appear—shaded, partial, always revealing one face (adumbration) while promising unseen depths.',
        'At the level of the sentence, Husserl’s retention–protention loop tracks how every clause modifies what we just read while casting an expectation forward across the paragraph.'
      ],
      takeaway:
        'Reading with Husserl slows interpretation down to examine the exact texture of how a text appears, unfolds in time, and builds a shared Lifeworld in the reader’s consciousness.'
    },
    extendedConcepts: [
      {
        term: 'Intentionality (Noesis & Noema)',
        origin: 'Ideas I, §§84–96 (1913)',
        definition: 'Every mental act (noesis—perceiving, imagining, reading) points toward a specific intended object-as-experienced (noema).',
        philosophicalStakes: 'Shatters the Cartesian prison of trapped inner pictures; consciousness is always already out in the world.',
        textualExample: 'A fictional unicorn has no physical body yet possesses a crisp, shareable noematic structure across readers’ minds.'
      },
      {
        term: 'Epoché (Phenomenological Bracketing)',
        origin: 'Ideas I, §§31–32 (1913)',
        definition: 'Deliberately suspending ("putting in brackets") our everyday "natural attitude" and theoretical prejudices to look freshly at how phenomena actually present themselves.',
        philosophicalStakes: 'Direct methodological kin to Viktor Shklovsky’s defamiliarization and attentive close reading.',
        textualExample: 'Bracketing an author’s biography or moral verdict lets a critic perceive the exact sensory architecture of a poem’s opening stanza.'
      },
      {
        term: 'Retention & Protention (Time-Consciousness)',
        origin: 'On the Phenomenology of the Consciousness of Internal Time (1928)',
        definition: 'The living present of reading or listening holds the echoing trail of the just-past (retention) alongside forward-leaning expectation (protention).',
        philosophicalStakes: 'Directly powers Wolfgang Iser’s "wandering viewpoint" and Stanley Fish’s temporal sentence-by-sentence affective stylistics.',
        textualExample: 'A twist in the final clause of a Henry James sentence retroactively reorganizes the retained meaning of every preceding phrase.'
      },
      {
        term: 'The Lifeworld (Lebenswelt)',
        origin: 'The Crisis of European Sciences (1936)',
        definition: 'The pre-scientific, everyday intersubjective world of lived bodies, seasons, stories, and practical meaning that abstract science presupposes yet forgets.',
        philosophicalStakes: 'Deeply influenced Habermas, Merleau-Ponty, Gadamer, and ecological phenomenology.',
        textualExample: 'Literature preserves the textured Lifeworld that algorithmic metrics and clinical abstractions flatten.'
      }
    ],
    annotatedWorks: [
      {
        title: 'Logical Investigations',
        year: '1900–1901',
        genreAndContext: 'Breakthrough two-volume treatise refuting psychologism and founding descriptive phenomenology.',
        centralArgument: 'Logical meaning cannot be reduced to brain chemistry or private psychology; philosophy must return "to the things themselves."',
        keyChaptersOrMoves: 'Prolegomena against Psychologism, Expression and Meaning (Inv. I), Intentional Experiences (Inv. V).',
        lastingLegacy: 'Sparked Heidegger, Sartre, Merleau-Ponty, Ingarden, and Jacques Derrida’s first major critique (Speech and Phenomena).'
      },
      {
        title: 'Ideas Pertaining to a Pure Phenomenology (Ideas I)',
        year: '1913',
        genreAndContext: 'Systematic exposition of transcendental phenomenology.',
        centralArgument: 'Suspending the natural attitude through epoché discloses pure intentional consciousness as the field where all meaning is constituted.',
        keyChaptersOrMoves: 'Natural Attitude, Phenomenological Epoché, Noesis and Noema, Horizon structures.',
        lastingLegacy: 'Gave literary phenomenology (Ingarden, Poulet, Iser) its core analytical vocabulary.'
      },
      {
        title: 'The Crisis of European Sciences and Transcendental Phenomenology',
        year: '1936 (complete 1954)',
        genreAndContext: 'Urgent late lectures written under Nazi persecution defending humane reason.',
        centralArgument: 'Galilean mathematization forgot the concrete Lifeworld (Lebenswelt), precipitating a spiritual crisis across modern civilization.',
        keyChaptersOrMoves: 'Galileo’s mathematization of nature, Lifeworld ontology, Crisis of European humanity.',
        lastingLegacy: 'Crucial link between phenomenology, Frankfurt School critique (Habermas), and ecocriticism.'
      }
    ],
    primaryPassages: [
      {
        quote: 'We must go back to the "things themselves."',
        source: 'Logical Investigations, Introduction (1901)',
        commentary: 'Phenomenology’s defining imperative: set aside stale preconceptions and attend rigorously to lived appearance.'
      },
      {
        quote: 'Merely fact-minded sciences make merely fact-minded people.',
        source: 'The Crisis of European Sciences, §2 (1936)',
        commentary: 'Diagnoses why quantitative data without humanistic meaning leaves societies ethically adrift.'
      },
      {
        quote: 'Every experience has its own horizon of what comes before and after.',
        source: 'Ideas I / Experience and Judgment',
        commentary: 'Directly inspired Gadamer’s "fusion of horizons" and Jauss’s "horizon of expectations."'
      }
    ],
    critiques: [
      {
        tradition: 'Heideggerian & Existential Critique',
        critics: 'Martin Heidegger, Maurice Merleau-Ponty, Jean-Paul Sartre',
        argument: 'Husserl’s "transcendental ego" remains too detached and Cartesian—ignoring that humans are already thrown into embodied history, practical tools, and mortality before calm bracketing begins.'
      },
      {
        tradition: 'Deconstructive Critique',
        critics: 'Jacques Derrida (Speech and Phenomena, 1967)',
        argument: 'Husserl relies on an impossible myth of pure inner "solitary speech" untouched by signs and temporal delay—yet Husserl’s own time-consciousness proves the present is already haunted by absence and trace.'
      },
      {
        tradition: 'Materialist & Postcolonial Critique',
        critics: 'Theodor Adorno, Sara Ahmed (Queer Phenomenology)',
        argument: 'Classical phenomenology treats consciousness as neutral and unmarked—whereas Sara Ahmed shows bodies are oriented unevenly in space by race, gender, and sexuality.'
      }
    ],
    famousDebates:
      'Jacques Derrida launched Deconstruction in 1967 with Speech and Phenomena—a surgical reading of Husserl’s First Logical Investigation proving that Husserl’s own theory of retention/protention quietly destroys his dream of pure, self-present meaning.',
    contemporaryRelevance:
      'Husserl’s Lifeworld, intentionality, and embodied horizon analysis directly inform VR presence design, cognitive literary studies, Sara Ahmed’s queer phenomenology, and debates over whether AI possesses genuine intentionality.',
    diagnosticQuestions: [
      'How does the text’s world appear moment-by-moment through characters’ perceptual horizons?',
      'What happens when you bracket external biographical assumptions (epoché) and describe purely how the text presents itself?',
      'How does the prose manipulate retention (echoing past clauses) and protention (readerly anticipation)?',
      'What "spots of indeterminacy" does the text leave open for the reader’s consciousness to co-create?',
      'How does the work’s sensory Lifeworld push back against cold scientific or bureaucratic abstraction?'
    ]
  }
};
