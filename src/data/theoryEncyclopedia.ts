import { THEORISTS } from './literaryTheoryData';
import type {
  ConceptualDistinction,
  DeepAnalysis,
  GenreApplication,
  ScholarlyMonograph,
  TextualMarker,
  TheoreticalDialogue,
  TheoreticalPhase,
  TheoreticalSystemBlueprint,
  Theorist,
  ThreadId,
} from '../types/theory';
import { getDirectConnections } from '../utils/theoryGraph';

export interface TheoryEncyclopediaSupplement {
  systemBlueprint: TheoreticalSystemBlueprint;
  conceptualDistinctions: ConceptualDistinction[];
  genreApplications: GenreApplication[];
  theoreticalEvolution: TheoreticalPhase[];
  theoreticalDialogues: TheoreticalDialogue[];
  textualMarkers: TextualMarker[];
}

/**
 * Hand-crafted encyclopedia-grade theoretical dossiers for pivotal thinkers across
 * antiquity, modernity, structuralism, poststructuralism, feminist/race/ecological
 * theory, and 21st-century philosophy.
 */
const CURATED_ENCYCLOPEDIA: Record<string, TheoryEncyclopediaSupplement> = {
  plato: {
    systemBlueprint: {
      epistemicPremise:
        'True knowledge (epistēmē) can only grasp immutable, intelligible Forms; sensory particulars belong to unstable opinion (doxa), and artistic imitations operate at a third remove from Being.',
      engineOfAnalysis:
        'Measure the ontological distance between textual image and intelligible Form -> audit whether direct impersonation (mimesis) bypasses reason to feed appetitive passion -> interrogate the text dialectically until its ethical consequences for the civic soul are exposed.',
      textualOntology:
        'A written or performed literary text is an orphan image (eidōlon) and ambivalent pharmakon—capable of preserving cultural memory yet powerless to answer cross-examination or guarantee wisdom on its own.',
      interpretiveHorizon:
        'A truthful reading refuses to be hypnotized by meter, pathos, or rhetorical beauty; it tests every poetic image against justice, rational coherence, and the ultimate orientation of the soul toward the Good.',
    },
    conceptualDistinctions: [
      {
        leftTerm: 'Diegesis (Framed Narration)',
        rightTerm: 'Mimesis (Direct Impersonation)',
        tension:
          'In Book III of The Republic, Plato draws the earliest formal distinction in narratology: speaking in the narrator’s own voice maintains critical distance, whereas stepping directly into a character’s persona fractures psychic unity by habituating the speaker and audience to lower traits.',
        literaryPayoff:
          'Reveals how point-of-view shifts between indirect summary and direct dramatic speech regulate emotional contagion and moral distance.',
      },
      {
        leftTerm: 'Eikastikē (Proportional Likeness)',
        rightTerm: 'Phantastikē (Deceptive Illusion)',
        tension:
          'In the Sophist, Plato distinguishes faithful proportion-preserving images from perspectival "phantastic" distortions deliberately warped to fool spectators standing at a distance.',
        literaryPayoff:
          'Equips critics to distinguish honest cognitive modeling in fiction from manipulative spectacle designed solely to counterfeit authority.',
      },
      {
        leftTerm: 'Epistēmē (Dialectical Knowledge)',
        rightTerm: 'Doxa (Persuasive Opinion)',
        tension:
          'Rhetoric and poetry trade in vivid plausibility rather than demonstrable truth—making an ignorant speaker sound wiser to an uncritical crowd than an actual craftsperson.',
        literaryPayoff:
          'Exposes where stylistic eloquence, rhyme, or emotional cadence disguises conceptual contradiction or unethical claims.',
      },
      {
        leftTerm: 'Living Dialectic (Logos)',
        rightTerm: 'Written Pharmakon (Text)',
        tension:
          'In Phaedrus, spoken philosophy adapts dynamically to each listener’s soul, whereas written marks repeat the exact same phrase endlessly and drift into hands that misread or weaponize them.',
        literaryPayoff:
          'Highlights the structural vulnerability of print and digital texts once detached from living communities of debate.',
      },
    ],
    genreApplications: [
      {
        genre: 'Epic & Narrative Fiction',
        focus: 'Theological models, heroic exemplarity, and narrative framing',
        analysis:
          'Plato scrutinizes epic plots not merely for artistry, but as civic textbooks teaching citizens how gods, grief, and mortality work. Because Homer mixes diegetic summary with direct impersonation of weeping or deceitful heroes, epic trains listeners to identify passionately with unstable models.',
        canonicalExample:
          'Homer’s Iliad: Achilles’ uncontrolled rage and lamentation in Books XVIII–XXIV become Plato’s prime exhibit of how poetic beauty normalizes psychic disorder.',
      },
      {
        genre: 'Tragic & Comic Drama',
        focus: 'Unmediated impersonation and collective affective contagion',
        analysis:
          'Because drama consists 100% of direct mimesis with zero mediating narrator, theater is the most dangerous medium in Plato’s taxonomy. Spectators weep freely at staged misfortunes they would stoically resist in real life, silently weakening rational self-command.',
        canonicalExample:
          'Attic tragedy at the City Dionysia: the weeping audience experiences sympathetic surrender that Plato warns seeps directly back into civic judgment.',
      },
      {
        genre: 'Lyric, Meter & Musical Mode',
        focus: 'Pre-rational somatic entrainment through rhythm and harmony',
        analysis:
          'Plato treats rhythm, meter, and musical scale as architectural forces that sink straight into the soul before concepts arrive. Strip Homer’s verse of meter and musical aura, he argues in Book X, and its bare propositional claims look startlingly thin.',
        canonicalExample:
          'Republic Book III’s audit of Mixolydian (dirge-like) versus Dorian (steadfast) musical modes tied to lyric verse.',
      },
      {
        genre: 'Philosophical Dialogue & Myth',
        focus: 'Dialectical irony, elenchus, and noble counter-mythology',
        analysis:
          'Paradoxically, Plato invents his own supreme literary genre: the dramatic philosophical dialogue. By staging Socrates refuting sophists and framing myths like the Cave explicitly as allegories rather than literal scripture, Plato harnesses poetic form in service of dialectical awakening.',
        canonicalExample:
          'The Allegory of the Cave (Republic VII) and the Myth of the Charioteer (Phaedrus).',
      },
    ],
    theoreticalEvolution: [
      {
        phase: 'Early Socratic Dialogues (Ion, Apology)',
        period: 'c. 399–387 BCE',
        centralShift:
          'Targets poetic authority via epistemology: poets and rhapsodes operate through divine inspiration (enthousiasmos), not teachable craft (techne), and cannot explain their own verses.',
        impactOnCriticism:
          'Inaugurated the enduring split between authorial intention and critical interpretation—proving a critic can understand a text better than its inspired creator.',
      },
      {
        phase: 'Middle Metaphysical System (Republic, Symposium)',
        period: 'c. 380–370 BCE',
        centralShift:
          'Codifies the Theory of Forms and the tripartite soul, escalating from ethical censorship of myths (Books II–III) to the sweeping ontological indictment of mimesis as third-remove copy (Book X).',
        impactOnCriticism:
          'Established the foundational challenge—the "ancient quarrel between philosophy and poetry"—that forced Aristotle, Sidney, Shelley, and modern theorists to defend literature’s truth-value.',
      },
      {
        phase: 'Late Dialectical Revision (Phaedrus, Sophist, Laws)',
        period: 'c. 365–348 BCE',
        centralShift:
          'Refines image-making into faithful likeness versus deceptive phantasm, interrogates writing as pharmakon, and reimagines philosophical lawmaking itself as "the truest tragedy."',
        impactOnCriticism:
          'Supplied Derrida’s deconstruction of speech/writing and Baudrillard’s critique of simulacra with their exact classical vocabulary.',
      },
    ],
    theoreticalDialogues: [
      {
        interlocutorId: 'aristotle',
        interlocutorName: 'Aristotle',
        pointOfConvergence:
          'Both treat mimesis as the central concept of literary theory and agree that tragedy exerts immense emotional power over civic audiences.',
        pointOfRupture:
          'Aristotle collapses Plato’s transcendent Forms into immanent structural universals and reclaims emotional arousal as therapeutic katharsis rather than psychic corruption.',
        analyticalStakes:
          'Decides whether a tragic novel is diagnosed as morally destabilizing illusion (Plato) or defended as philosophically clarifying cognition (Aristotle).',
      },
      {
        interlocutorId: 'derrida',
        interlocutorName: 'Jacques Derrida',
        pointOfConvergence:
          'Both recognize that writing disrupts living presence and circulates beyond its author’s control like an orphan sign.',
        pointOfRupture:
          'Derrida reads Plato’s Phaedrus against itself ("Plato’s Pharmacy"), proving that the "remedy/poison" undecidability of writing already inhabits spoken logos.',
        analyticalStakes:
          'Flips Plato’s vertical hierarchy of pure origin over degraded copy into poststructuralist textual play without a master origin.',
      },
      {
        interlocutorId: 'baudrillard',
        interlocutorName: 'Jean Baudrillard',
        pointOfConvergence:
          'Both diagnose how seductive visual and media shadows can captivate an entire society into mistaking appearances for reality.',
        pointOfRupture:
          'Plato insists a blazing Sun of eternal Forms waits outside the Cave; Baudrillard argues hyperreality has erased the exit, leaving simulacra without any original.',
        analyticalStakes:
          'Determines whether ideological critique can still appeal to an unmediated ground of truth outside media simulation.',
      },
    ],
    textualMarkers: [
      {
        marker: 'Abrupt shift from narrator summary into unframed direct speech',
        whatItSignals:
          'Transition from diegesis to mimetic impersonation, lowering the audience’s rational defenses.',
        analyticalMove:
          'Examine how direct vocal mimicry invites readers to internalize a character’s appetites or illusions uncritically.',
      },
      {
        marker: 'Hypnotic meter, acoustic refrain, or ornamental pathos',
        whatItSignals:
          'Aesthetic enchantment masking thin or contradictory ethical propositions.',
        analyticalMove:
          'Paraphrase the passage into plain prose ("stripping the colors of music") to audit the bare conceptual claim beneath the charm.',
      },
      {
        marker: 'Mirrors, shadows, reflections, or spectacles of surface mastery',
        whatItSignals:
          'Phantastic imitation trading on single-angle appearance rather than functional truth.',
        analyticalMove:
          'Test whether the narrator truly understands the craft, justice, or reality depicted—or merely mimics its vocabulary.',
      },
      {
        marker: 'Authoritative maxim delivered without dialectical testing',
        whatItSignals:
          'Orphan written dogma repeating itself without surviving cross-examination.',
        analyticalMove:
          'Stage a Socratic counter-example against the text’s truism to expose its unspoken exclusions.',
      },
      {
        marker: 'Celebration of grief, rage, or envy in admired heroes',
        whatItSignals:
          'Civic pedagogy covertly authorizing appetitive dominance over rational self-governance.',
        analyticalMove:
          'Ask what psychic habits the text rewards audiences for enjoying in private fantasy.',
      },
    ],
  },

  aristotle: {
    systemBlueprint: {
      epistemicPremise:
        'Form is immanent inside living and crafted wholes (hylomorphism); humans learn naturally through structured imitation (mimesis) and recognize universal patterns through tightly organized particulars.',
      engineOfAnalysis:
        'Deconstruct the work into its six hierarchical elements -> isolate the causal plot engine (mythos) linking complication, reversal (peripeteia), and recognition (anagnorisis) -> evaluate how hamartia calibrates pity and fear into cognitive-emotional katharsis.',
      textualOntology:
        'A literary work is an organic, rule-governed artifact (poiesis) possessing its own bounded structural unity, probability laws, and teleological effect upon an audience.',
      interpretiveHorizon:
        'A sound interpretation accounts for how every incident serves causal necessity or probability within the whole; a bad reading judges poetic design by irrelevant literal factualism or detached moral preaching.',
    },
    conceptualDistinctions: [
      {
        leftTerm: 'Mythos (Plot / Action)',
        rightTerm: 'Ethos (Character Trait)',
        tension:
          'Aristotle controversially insists tragedy is an imitation of action and life, not of static personalities—tragedy can exist without rich character psychology, never without structured action.',
        literaryPayoff:
          'Prevents critics from psychoanalyzing characters as isolated real people while ignoring the causal plot architecture shaping their choices.',
      },
      {
        leftTerm: 'Universal Poetry (What Might Happen)',
        rightTerm: 'Particular History (What Happened)',
        tension:
          'History records messy chronological particulars ("what Alcibiades did"), whereas poetry distills probable human laws, making fiction philosophically deeper than raw chronicle.',
        literaryPayoff:
          'Justifies why an "impossible probability" in fiction convinces more deeply than an "improbable possibility" copied from real news.',
      },
      {
        leftTerm: 'Peripeteia (Reversal of Intent)',
        rightTerm: 'Anagnorisis (Ignorance to Knowledge)',
        tension:
          'The finest complex plots fuse both hinges in one devastating instant—where the very messenger trying to comfort Oedipus unveils his true parentage.',
        literaryPayoff:
          'Pinpoints the exact structural climax where cognitive revelation and emotional catastrophe interlock.',
      },
      {
        leftTerm: 'Hamartia (Error of Judgment)',
        rightTerm: 'Kakia (Moral Depravity)',
        tension:
          'Tragic fall must stem from epistemic blind spot or miscalculation rather than sheer villainy; otherwise the audience feels moral smugness instead of pity and fear.',
        literaryPayoff:
          'Keeps tragic criticism focused on human finitude and tragic irony rather than reductive hero-versus-monster moralism.',
      },
    ],
    genreApplications: [
      {
        genre: 'Tragic & Dramatic Literature',
        focus: 'Single unified action, recognition–reversal hinge, and cathartic calibration',
        analysis:
          'Tragedy is Aristotle’s supreme laboratory because its compressed temporal span forces maximum causal density. Every speech, choral ode, and messenger scene must tighten the noose of probability until pity and fear clarify together.',
        canonicalExample:
          'Sophocles’ Oedipus Rex: Aristotle’s gold standard where the Corinthian messenger’s reassuring news simultaneously triggers peripeteia and anagnorisis.',
      },
      {
        genre: 'Epic & Long-Form Narrative',
        focus: 'Expanded scope, simultaneous plot threads, and controlled wonder',
        analysis:
          'Unlike stage drama, epic can weave multiple simultaneous actions and leverage the "marvelous" (to thaumaston) without visual absurdity on stage—yet Aristotle still praises Homer for focusing the Iliad around one unified dramatic arc (Achilles’ wrath) rather than a sprawling biography.',
        canonicalExample:
          'Homer’s Odyssey: praised for framing a vast ten-year voyage around a single unified homecoming structure.',
      },
      {
        genre: 'Poetic Diction & Metaphor',
        focus: 'Clarity balanced with strangeness; metaphor as cognitive genius',
        analysis:
          'In Chapters 21–22 of the Poetics and Book III of the Rhetoric, Aristotle elevates metaphor as the highest mark of poetic intelligence that cannot be borrowed from others—because coining an apt metaphor requires intuiting hidden structural likenesses across dissimilar domains.',
        canonicalExample:
          'Proportional metaphor ("old age is the evening of life") combining lucidity with fresh cognitive surprise.',
      },
      {
        genre: 'Rhetoric, Civic Prose & Nonfiction',
        focus: 'Ethos (speaker credibility), pathos (audience emotion), and logos (argument)',
        analysis:
          'Aristotle’s Rhetoric extends formal poetics into legal, political, and essayistic texts, analyzing how enthymemes (compressed syllogisms), pacing, and stylistic decorum persuade real public audiences.',
        canonicalExample:
          'Forensic and deliberative oratory—and by extension modern investigative essays and political manifestos.',
      },
    ],
    theoreticalEvolution: [
      {
        phase: 'Academic Break from Plato’s Academy',
        period: 'c. 367–347 BCE',
        centralShift:
          'Replaces Plato’s dualistic sky of transcendent Forms with empirical biology and hylomorphism, treating artworks as observable species with internal structural laws.',
        impactOnCriticism:
          'Transformed criticism from metaphysical censorship into systematic poetics and genre taxonomy.',
      },
      {
        phase: 'Lyceum Lecture Treatises (Poetics & Rhetoric)',
        period: 'c. 335–322 BCE',
        centralShift:
          'Synthesizes ethical philosophy (Nicomachean Ethics) with formal craft—linking narrative probability, metaphor, civic persuasion, and emotional katharsis.',
        impactOnCriticism:
          'Became the single most influential handbook in Western, Arabic (Averroes/Ibn Rushd), Renaissance, Neoclassical, and modern narrative theory.',
      },
      {
        phase: 'Modern Structuralist & Ethical Revivals',
        period: '20th–21st Centuries',
        centralShift:
          'Split into two towering modern branches: formal narratology (Chicago Neo-Aristotelians, Genette, screenwriting poetics) and cognitive-ethical criticism (Martha Nussbaum).',
        impactOnCriticism:
          'Proved that rigorous formal analysis and deep ethical humanism can reinforce one another seamlessly.',
      },
    ],
    theoreticalDialogues: [
      {
        interlocutorId: 'plato',
        interlocutorName: 'Plato',
        pointOfConvergence:
          'Both recognize mimesis as central to human learning and acknowledge poetry’s deep imprint on civic emotions.',
        pointOfRupture:
          'Aristotle rejects the banishment of poets, proving imitation produces universal insight and emotional clarification rather than third-remove corruption.',
        analyticalStakes:
          'Decides whether literature earns autonomous epistemic dignity alongside philosophy and science.',
      },
      {
        interlocutorId: 'shklovsky',
        interlocutorName: 'Viktor Shklovsky',
        pointOfConvergence:
          'Both analyze literature as an engineered formal structure governed by observable compositional techniques rather than biography.',
        pointOfRupture:
          'Aristotle prizes organic unity, seamless probability, and cathartic resolution; Shklovsky prizes bared devices, deliberate retardation, and jarring defamiliarization.',
        analyticalStakes:
          'Pits classical unified storytelling against modernist fragmentation and avant-garde disruption.',
      },
      {
        interlocutorId: 'nussbaum',
        interlocutorName: 'Martha Nussbaum',
        pointOfConvergence:
          'Both view literary emotions (pity, grief, fear) as intelligent ethical perceptions illuminating human vulnerability and moral luck.',
        pointOfRupture:
          'Nussbaum expands Aristotle’s tragic drama focus into the dense psychological interiority of the modern realist novel and pluralistic democracy.',
        analyticalStakes:
          'Bridges classical tragic poetics directly to modern legal, civic, and human-rights imagination.',
      },
    ],
    textualMarkers: [
      {
        marker: 'Coincidental rescue (deus ex machina) or unmotivated twist',
        whatItSignals:
          'Breakdown of internal causal probability (post hoc replacing propter hoc).',
        analyticalMove:
          'Audit whether the ending emerges organically from earlier premises or cheats its own causal logic.',
      },
      {
        marker: 'Ironized triumph that immediately triggers downfall',
        whatItSignals:
          'Peripeteia—action producing the precise inverse of the protagonist’s intention.',
        analyticalMove:
          'Trace how the character’s own strengths and partial knowledge engineer the reversal.',
      },
      {
        marker: 'Sudden unmasking of kinship, identity, or hidden deed',
        whatItSignals:
          'Anagnorisis shifting the protagonist from ignorance into devastating self-knowledge.',
        analyticalMove:
          'Measure whether recognition relies on crude external tokens (scars) or emerges naturally from the plot’s own reasoning.',
      },
      {
        marker: 'Fresh proportional metaphor bridging two distant domains',
        whatItSignals:
          'Aristotelian cognitive brilliance revealing real structural affinity.',
        analyticalMove:
          'Unpack the hidden conceptual equation inside the metaphor and test how it illuminates the work’s central action.',
      },
      {
        marker: 'Scene removable without altering downstream events',
        whatItSignals:
          'Episodic looseness violating organic formal unity.',
        analyticalMove:
          'Ask whether the digression serves thematic counterpoint or weakens structural necessity.',
      },
    ],
  },

  kant: {
    systemBlueprint: {
      epistemicPremise:
        'We never encounter unmediated things-in-themselves; human experience is synthesized by universal mental faculties, and aesthetic judgment operates as an autonomous bridge between deterministic nature and moral freedom.',
      engineOfAnalysis:
        'Bracket off personal appetite, economic utility, and rigid doctrinal messages -> attend to pure formal purposiveness -> track how the artwork’s "aesthetic ideas" spark an inexhaustible free play between imagination and understanding (or shatter sensory scale in the sublime).',
      textualOntology:
        'A fine literary work is an exemplary product of genius exhibiting "purposiveness without a purpose"—an autonomous formal constellation that invites reflective judgment without submitting to mechanical rules.',
      interpretiveHorizon:
        'A valid critical judgment claims "subjective universality" grounded in communicable formal reflection (sensus communis); a flawed reading collapses beauty into private sensory gratification ("agreeable") or didactic preaching.',
    },
    conceptualDistinctions: [
      {
        leftTerm: 'The Beautiful (Bounded Form)',
        rightTerm: 'The Sublime (Boundless Overwhelm)',
        tension:
          'Beauty arises from harmonious limits that delight imagination and understanding in calm free play; the sublime erupts from terrifying vastness or power that breaks sensory grasp while awakening reason’s supersensible freedom.',
        literaryPayoff:
          'Explains the profound tonal divide between classical formal elegance and Romantic/Gothic terror, abyss, and excess.',
      },
      {
        leftTerm: 'Reflective Judgment',
        rightTerm: 'Determinant Judgment',
        tension:
          'Determinant judgment stamps a pre-existing concept onto a particular object; reflective judgment begins with a singular artwork and searches openly for a law that no concept can ever finish formulating.',
        literaryPayoff:
          'Defends close reading against cookie-cutter ideological labeling—insisting each singular poem generates its own internal logic.',
      },
      {
        leftTerm: 'Disinterested Pleasure (Beauty)',
        rightTerm: 'Interested Gratification (Agreeable / Good)',
        tension:
          'Wanting to eat a peach or profit from a palace involves interest in the object’s real existence; pure aesthetic delight contemplates form freely without possession or utility.',
        literaryPayoff:
          'Forges the core defense of artistic autonomy against both market commodification and heavy-handed moral censorship.',
      },
      {
        leftTerm: 'Aesthetic Idea (Poetic Excess)',
        rightTerm: 'Logical Concept (Exhaustive Rule)',
        tension:
          'Poetic imagination creates figures that stimulate far more thought than any prose definition can exhaust, expanding conceptual life without lapsing into nonsense.',
        literaryPayoff:
          'Articulates why great literary metaphors remain inexhaustible across centuries of re-reading.',
      },
    ],
    genreApplications: [
      {
        genre: 'Lyric Poetry & Metaphor',
        focus: 'Aesthetic ideas, formal harmony, and non-paraphrasable resonance',
        analysis:
          'Kant ranks poetry highest among all fine arts because it liberates the imagination most completely from material weight—using rhythm and figure to spark endless reflective play that stretches the mind toward moral ideas without lecturing.',
        canonicalExample:
          'Romantic nature lyrics (Wordsworth, Coleridge, Schiller) staging the harmony of form and imaginative freedom.',
      },
      {
        genre: 'Gothic, Epic & Catastrophe Literature',
        focus: 'Mathematical and dynamical sublime at the edge of sensory collapse',
        analysis:
          'Vast oceans, alpine storms, abyssal architectures, and cosmic terror embody the Kantian sublime—provided the reader contemplates the overwhelming magnitude from a vantage of aesthetic safety where moral dignity rises above physical vulnerability.',
        canonicalExample:
          'Mary Shelley’s Frankenstein (Arctic ice fields and alpine glaciers) and Milton’s Paradise Lost.',
      },
      {
        genre: 'Narrative Fiction & Realism',
        focus: 'Purposive formal design versus didactic utility',
        analysis:
          'Under a Kantian lens, a novel fails aesthetically the moment it degenerates into a thinly veiled sermon or sensational wish-fulfillment; its artistry resides in the autonomous structural interplay of motifs, perspectives, and pacing.',
        canonicalExample:
          'Henry James’s architectural novels and Flaubert’s pursuit of pure formal necessity.',
      },
      {
        genre: 'Criticism & Public Essay',
        focus: 'Communicability, taste, and the sensus communis',
        analysis:
          'Because no mathematical proof can force someone to find a poem beautiful, critical writing operates through persuasion, example, and shared public reasoning—inviting readers into an enlarged mentality that thinks from the standpoint of others.',
        canonicalExample:
          'Modern museum criticism, close-reading essays, and debates over canonical judgment.',
      },
    ],
    theoreticalEvolution: [
      {
        phase: 'Pre-Critical Empirical Aesthetics (Observations)',
        period: '1764',
        centralShift:
          'Still close to Edmund Burke’s psychological empiricism, categorizing beauty and the sublime through cultural temperaments and sensory feelings.',
        impactOnCriticism:
          'Revealed early Enlightenment aesthetic biases that later feminist and race critics rigorously audited.',
      },
      {
        phase: 'Transcendental Turn (Critique of Pure & Practical Reason)',
        period: '1781–1788',
        centralShift:
          'Executes the "Copernican Revolution" in philosophy—proving mind actively structures space, time, and causality while opening a deep gulf between deterministic nature and autonomous moral freedom.',
        impactOnCriticism:
          'Destroyed naive reflection-realism forever: perception itself is always mediated by mental architecture.',
      },
      {
        phase: 'The Third Critique (Critique of Judgment)',
        period: '1790',
        centralShift:
          'Bridges nature and freedom through reflective aesthetic judgment, formal autonomy, genius, and the sublime.',
        impactOnCriticism:
          'Became the foundational charter of Romanticism, New Criticism, Formalism, and Adorno’s negative aesthetics—and the prime target of sociological critique (Bourdieu, Marxists).',
      },
    ],
    theoreticalDialogues: [
      {
        interlocutorId: 'hegel',
        interlocutorName: 'G. W. F. Hegel',
        pointOfConvergence:
          'Both elevate art far above mere entertainment or mechanical imitation, linking aesthetic experience to human freedom.',
        pointOfRupture:
          'Hegel demolishes Kant’s ahistorical, subjective formalism—arguing beauty is the objective historical manifestation of Spirit unfolding through concrete epochs and genres.',
        analyticalStakes:
          'Determines whether criticism prioritizes timeless formal play (Kant) or epochal historical contradiction (Hegel).',
      },
      {
        interlocutorId: 'adorno',
        interlocutorName: 'Theodor W. Adorno',
        pointOfConvergence:
          'Both fiercely defend art’s "purposiveness without a purpose" against instrumental market utility and didactic propaganda.',
        pointOfRupture:
          'Adorno rejects Kant’s serene disinterested harmony, insisting authentic modern art absorbs historical suffering into jagged, painful formal dissonance.',
        analyticalStakes:
          'Tests whether aesthetic autonomy shelters utopian resistance or retreats into comfortable bourgeois neutrality.',
      },
      {
        interlocutorId: 'dubois',
        interlocutorName: 'W. E. B. Du Bois',
        pointOfConvergence:
          'Both recognize that Beauty stands beside Truth and Goodness as a vital pillar of human dignity.',
        pointOfRupture:
          'Du Bois directly challenges Kantian disinterestedness in Criteria of Negro Art, exposing how "pure art" silently universalizes white bourgeois power while policing Black political expression.',
        analyticalStakes:
          'Forces every aesthetic critic to ask whose sensibilities are normalized inside any claimed "sensus communis."',
      },
    ],
    textualMarkers: [
      {
        marker: 'Rich poetic figure that resists any single literal paraphrase',
        whatItSignals:
          'A genuine Kantian "aesthetic idea" sparking inexhaustible free play of faculties.',
        analyticalMove:
          'Map the multiple conceptual threads the image activates without collapsing them into one flat thesis.',
      },
      {
        marker: 'Collision with infinite scale, storm, mountain, or cosmic abyss',
        whatItSignals:
          'Activation of the mathematical or dynamical sublime.',
        analyticalMove:
          'Track the two-beat rhythm: sensory humiliation followed by rational or ethical elevation (or modernist breakdown).',
      },
      {
        marker: 'Heavy-handed moralizing sermon or blatant wish-fulfillment fantasy',
        whatItSignals:
          'Collapse of disinterested aesthetic form into interested appetite or determinant dogma.',
        analyticalMove:
          'Contrast passages where the text commands emotional compliance against moments where formal restraint opens free reflection.',
      },
      {
        marker: 'Appeals to "universal taste" or "every cultivated reader"',
        whatItSignals:
          'Invocation of sensus communis—both a democratic hope and a potential gatekeeping mask.',
        analyticalMove:
          'Examine who the text implicitly includes and excludes from its imagined community of judges.',
      },
      {
        marker: 'Original formal pattern breaking inherited neoclassical handbooks',
        whatItSignals:
          'Kantian genius—nature giving a new, exemplary rule to art.',
        analyticalMove:
          'Show how the text invents internal coherence without imitating mechanical formulas.',
      },
    ],
  },

  derrida: {
    systemBlueprint: {
      epistemicPremise:
        'Western metaphysics rests on "logocentrism"—the longing for a pure, self-present origin (Voice, God, Being, Author) outside mediation—yet every sign functions only through spacing, trace, and perpetual deferral (différance).',
      engineOfAnalysis:
        'Perform a faithful, patient "double reading": first reconstruct the text’s declared logical hierarchy -> locate the exact margin, footnote, or undecidable word (pharmakon, supplement, hymen) where the privileged pole secretly depends on what it excludes -> invert and displace the binary.',
      textualOntology:
        'A literary work is a singular, iterable trace-structure operating inside "the strange institution called literature"—an open contextual weave with no sealed boundary separating "inside text" from "outside world."',
      interpretiveHorizon:
        'A rigorous deconstructive reading is extraordinarily disciplined and attentive to exact syntax, translation, and etymology; sloppy "anything-goes" relativism is a misunderstanding of Derrida’s ethical accountability to the text’s letter.',
    },
    conceptualDistinctions: [
      {
        leftTerm: 'Presence / Logocentrism',
        rightTerm: 'Différance (Differ + Defer)',
        tension:
          'Traditional philosophy assumes meaning is instantaneously present in thought before words taint it; différance proves meaning is always already split by spatial difference from other signs and temporal deferral of final closure.',
        literaryPayoff:
          'Reveals why every attempt to pin down a text’s "original intended meaning" generates further chains of traces rather than a final bottom.',
      },
      {
        leftTerm: 'Natural Origin / Essence',
        rightTerm: 'Dangerous Supplement',
        tension:
          'A "supplement" claims to be an unnecessary extra added onto an already complete whole—yet simultaneously supplies a missing lack inside that very origin (like writing completing speech in Rousseau).',
        literaryPayoff:
          'Uncovers how prefaces, appendices, footnotes, and "secondary" characters secretly prop up a narrative’s supposedly self-sufficient center.',
      },
      {
        leftTerm: 'Singularity (Unique Event)',
        rightTerm: 'Iterability (Repeatability in Absence)',
        tension:
          'Even the most intimate signature or singular poem can only be recognized as meaningful because its code can be repeated, cited, and grafted into entirely new contexts after its author vanishes.',
        literaryPayoff:
          'Explains how literary texts outlive their authors while remaining forever vulnerable to ironic citation, parody, and reinvention.',
      },
      {
        leftTerm: 'Calculable Law (Droit)',
        rightTerm: 'Undeconstructible Justice & Hospitality',
        tension:
          'In late Derrida, institutional laws are always deconstructible texts—precisely in the name of an infinite, unconditional justice and hospitality toward the singular Other that no statute ever finishes.',
        literaryPayoff:
          'Anchors deconstruction in deep ethical urgency—reading ghosts, exiles, and outsiders as calls to justice-to-come.',
      },
    ],
    genreApplications: [
      {
        genre: 'Philosophy Read as Literature',
        focus: 'Suppressed metaphors, framing prefaces, and rhetorical aporias',
        analysis:
          'Derrida reads Plato, Rousseau, Kant, Hegel, and Saussure with the microscopic attention normally reserved for lyric poetry—showing how philosophical systems depend on the exact literary tropes and "ornamental" examples they claim to banish.',
        canonicalExample:
          'Plato’s Phaedrus ("Plato’s Pharmacy") and Kant’s Critique of Judgment (the "parergon" frame in The Truth in Painting).',
      },
      {
        genre: 'Modernist & Experimental Fiction',
        focus: 'Dissemination, polyphonic punning, and unsealable framing',
        analysis:
          'Writers like James Joyce, Franz Kafka, and Maurice Blanchot explicitly stage the labyrinth of iterability, endless deferral before the Law, and multilingual dissemination—rendering literature itself a self-deconstructing machine.',
        canonicalExample:
          'Kafka’s "Before the Law" (read in Acts of Literature) and Joyce’s Ulysses / Finnegans Wake.',
      },
      {
        genre: 'Lyric Poetry & Translation',
        focus: 'Idiomatic singularity, double-bind of translation, and the "hedgehog" poem',
        analysis:
          'For Derrida, a poem is like a fragile hedgehog curled on a highway—an intensely singular verbal event that begs to be learned "by heart" and translated, even though something in its sonic body always resists translation.',
        canonicalExample:
          'Paul Celan’s Holocaust poetry (Sovereignties in Question) and Mallarmé’s spatial white margins.',
      },
      {
        genre: 'Tragedy, Ghosts & Political Archives',
        focus: 'Hauntology, mourning, inheritance, and spectral time "out of joint"',
        analysis:
          'In Specters of Marx and Archive Fever, Derrida reads theatrical ghosts and historical archives to show that the present is never self-contained: we are always summoned by unfinished debts to the dead and the not-yet-born.',
        canonicalExample:
          'Shakespeare’s Hamlet ("The time is out of joint") and Romeo and Juliet ("Aphorism Countertime").',
      },
    ],
    theoreticalEvolution: [
      {
        phase: 'Classical Deconstruction of Structuralism & Metaphysics',
        period: '1967–1972',
        centralShift:
          'Publishes Of Grammatology, Writing and Difference, Speech and Phenomena, and Dissemination—shattering structuralism’s fixed center and exposing logocentrism from Plato to Saussure.',
        impactOnCriticism:
          'Launched poststructuralist close reading worldwide (Yale School, comparative literature, feminist deconstruction).',
      },
      {
        phase: 'Iterability, Speech Acts, Frames & Postcards',
        period: '1975–1988',
        centralShift:
          'Engages J. L. Austin’s speech-act theory (Limited Inc), Kantian aesthetic framing (parergon), psychoanalysis (The Post Card), and experimental typographic form (Glas).',
        impactOnCriticism:
          'Supplied Judith Butler’s theory of performative citationality and revolutionized institutional/paratextual criticism.',
      },
      {
        phase: 'The Ethical, Political, Spectral & Animal Turn',
        period: '1990–2004',
        centralShift:
          'Pivots explicitly toward justice, hauntology (Specters of Marx), unconditional hospitality, democracy-to-come, sovereignty, and the gaze of the animal.',
        impactOnCriticism:
          'Refuted caricatures of deconstruction as apolitical wordplay, catalyzing hauntology, postcolonial ethics (Spivak), and critical animal studies.',
      },
    ],
    theoreticalDialogues: [
      {
        interlocutorId: 'saussure',
        interlocutorName: 'Ferdinand de Saussure',
        pointOfConvergence:
          'Both reject essentialist naming and ground meaning strictly in differential relations between signs.',
        pointOfRupture:
          'Derrida catches Saussure preserving Western phonocentrism by treating writing as a mere secondary clothing of live speech, and dissolves Saussure’s tidy signifier/signified bond.',
        analyticalStakes:
          'Marks the exact fault line separating closed scientific Structuralism from open-ended Poststructuralism.',
      },
      {
        interlocutorId: 'foucault',
        interlocutorName: 'Michel Foucault',
        pointOfConvergence:
          'Both dismantle the sovereign Cartesian subject and historicize seemingly eternal Western truths.',
        pointOfRupture:
          'In their famous debate over Descartes and madness, Derrida questioned whether Foucault could write a history of madness from "outside" reason, while Foucault accused Derrida of reducing discursive power to textual pedagogy.',
        analyticalStakes:
          'Defines the two rival wings of late-20th-century theory: microscopic textual aporia (Derrida) versus institutional power/knowledge archives (Foucault).',
      },
      {
        interlocutorId: 'spivak',
        interlocutorName: 'Gayatri Chakravorty Spivak',
        pointOfConvergence:
          'Both practice relentless deconstructive vigilance against transparent representation, binary mastery, and closed canons.',
        pointOfRupture:
          'Spivak pushes Derridean deconstruction directly into Marxist international labor analysis and subaltern colonial archives, insisting on "strategic essentialism" when survival demands solidarity.',
        analyticalStakes:
          'Demonstrates how deconstruction becomes a sharp anti-imperial instrument rather than a purely European philosophical exercise.',
      },
    ],
    textualMarkers: [
      {
        marker: 'A term that carries two opposite senses simultaneously',
        whatItSignals:
          'An undecidable hinge (pharmakon, supplement, host/guest, gift/poison) destabilizing the text’s ruling binary.',
        analyticalMove:
          'Show how the text’s declared logic tries—and fails—to suppress one half of the word’s double meaning.',
      },
      {
        marker: 'An anxious preface, footnote, or "merely illustrative" digression',
        whatItSignals:
          'Parergonal supplementarity where the supposed outside frame secretly structures the core thesis.',
        analyticalMove:
          'Move the footnote to the center of your reading and demonstrate that the main argument collapses without it.',
      },
      {
        marker: 'Appeals to "pure nature," "direct voice," or "unmediated origin"',
        whatItSignals:
          'Logocentric metaphysics attempting to halt différance by positing an untouched ground.',
        analyticalMove:
          'Find the exact sentence where the text admits this "pure origin" already needs mediation, memory, or writing.',
      },
      {
        marker: 'Ghosts, inheritances, broken vows, or anachronistic echoes',
        whatItSignals:
          'Hauntological rupture refusing smooth chronological closure.',
        analyticalMove:
          'Read the specter as an ethical trace demanding hospitality and accountability from the present.',
      },
      {
        marker: 'Smooth English translation ironing out awkward source-language friction',
        whatItSignals:
          'Logocentric domestication concealing semantic undecidability.',
        analyticalMove:
          'Compare alternative renderings of pivotal terms to reopen the double meanings erased in translation.',
      },
    ],
  },

  foucault: {
    systemBlueprint: {
      epistemicPremise:
        'Truth is neither timeless Platonic essence nor private consciousness—every epoch constructs historically discontinuous "regimes of truth" forged by productive networks of power/knowledge (pouvoir-savoir).',
      engineOfAnalysis:
        'Suspend hunting for deep hidden psychological meanings -> reconstruct the institutional archive and episteme governing what statements count as rational or deviant -> track how literary forms (confession, omniscience, taxonomy) circulate disciplinary visibility and incite counter-discourses.',
      textualOntology:
        'A literary text is a historical discursive event regulated by the legal-institutional "author-function," embedded alongside clinics, courts, prisons, and grammars—yet uniquely capable of staging limit-experiences that fracture dominant epistemes.',
      interpretiveHorizon:
        'An incisive Foucauldian reading maps how discourse produces subjects, norms, and exclusions; a weak reading treats power as a cartoon tyrant operating solely through top-down censorship.',
    },
    conceptualDistinctions: [
      {
        leftTerm: 'Archaeology (Synchronic Episteme)',
        rightTerm: 'Genealogy (Struggle & Contingency)',
        tension:
          'Early archaeological method uncovers the unconscious rule-grid (episteme) of an era; mature Nietzschean genealogy traces the messy, contingent battles of power/knowledge that forged institutions like prisons and sexuality.',
        literaryPayoff:
          'Allows critics both to decode an era’s unspoken rules of intelligibility and to dismantle myths of inevitable historical progress.',
      },
      {
        leftTerm: 'Biographical Author',
        rightTerm: 'Institutional Author-Function',
        tension:
          'The living person vanishes behind an institutional sorting device born of copyright, censorship, and scholarly classification—used to unify messy texts and police interpretation.',
        literaryPayoff:
          'Shifts research from author gossip toward publishing laws, canon-building, and "founders of discursivity" (Marx, Freud).',
      },
      {
        leftTerm: 'Sovereign Power (Spectacle of Death)',
        rightTerm: 'Disciplinary & Biopower (Management of Life)',
        tension:
          'Pre-modern kings exercised sporadic public violence; modern institutions govern continuously via panoptic surveillance, examinations, medical norms, and demographic control.',
        literaryPayoff:
          'Explains why modern novels obsess over interior monitoring, diaries, detective observation, and social "normality."',
      },
      {
        leftTerm: 'Compelled Confession (Subjection)',
        rightTerm: 'Parrhesia (Fearless Truth-Telling)',
        tension:
          'Modern subjects are trained to confess hidden desires to priests, doctors, and therapists who classify them; ancient parrhesia speaks risky truth upward to power as an ethical practice of freedom.',
        literaryPayoff:
          'Distinguishes self-policing autobiographical exposure from genuinely insurgent literary testimony.',
      },
    ],
    genreApplications: [
      {
        genre: 'Nineteenth-Century Realist & Detective Novel',
        focus: 'Panoptic omniscience, domestic policing, and character taxonomy',
        analysis:
          'Foucauldian critics (notably D. A. Miller) reveal how Victorian realism operates like a literary Panopticon: the omniscient narrator penetrates locked bedrooms and private guilt, training readers to internalize middle-class discipline voluntarily.',
        canonicalExample:
          'Charles Dickens’s Bleak House and Wilkie Collins’s The Moonstone (domestic interiors braided with detective surveillance).',
      },
      {
        genre: 'Autobiography, Memoir & Confessional Fiction',
        focus: 'The confessional apparatus manufacturing "deep inner truth"',
        analysis:
          'Rejecting the myth that confession simply liberates a repressed natural self, Foucault shows that the confessional genre actively fabricates the interiority it claims to uncover, binding identity to institutional norms of health and morality.',
        canonicalExample:
          'Rousseau’s Confessions and nineteenth-century medical/psychiatric case-study narratives.',
      },
      {
        genre: 'Modernist Avant-Garde & Limit-Experience Writing',
        focus: 'Language escaping humanistic "Man" into radical exteriority',
        analysis:
          'Early Foucault celebrated writers like Sade, Hölderlin, Mallarmé, Bataille, and Blanchot precisely because their texts push language beyond rational classification, staging a mad or anonymous outside where the sovereign ego dissolves.',
        canonicalExample:
          'Jorge Luis Borges’s "Chinese encyclopedia" (opening The Order of Things) shattering Western taxonomy through sheer laughter.',
      },
      {
        genre: 'Archival Nonfiction, Medicine & Colonial Law',
        focus: 'Cross-reading literary works alongside non-literary institutional archives',
        analysis:
          'Foucault dissolves the museum wall separating "high literature" from prison blueprints, psychiatric records, parliamentary reports, and etiquette manuals—reading them side by side as parts of a single discursive field.',
        canonicalExample:
          'Jeremy Bentham’s Panopticon architectural plans read alongside nineteenth-century penal fiction and New Historicist Renaissance archives.',
      },
    ],
    theoreticalEvolution: [
      {
        phase: 'Archaeology of Knowledge & Epistemes',
        period: '1961–1969',
        centralShift:
          'Maps abrupt historical ruptures governing madness, clinical medicine, and the human sciences (The Order of Things), culminating in "What Is an Author?"',
        impactOnCriticism:
          'Transformed historicist criticism from linear influence-hunting into structural analysis of era-specific grids of intelligibility.',
      },
      {
        phase: 'Genealogy of Power/Knowledge, Discipline & Biopolitics',
        period: '1970–1979',
        centralShift:
          'Turns to Nietzschean genealogy in Discipline and Punish and History of Sexuality Vol. 1—dismantling the "repressive hypothesis" and proving power produces subjects and desires.',
        impactOnCriticism:
          'Catalyzed New Historicism, Edward Said’s Orientalism, queer theory (Butler, Sedgwick), and surveillance studies.',
      },
      {
        phase: 'Ethics, Aesthetics of Existence & Parrhesia',
        period: '1980–1984',
        centralShift:
          'Investigates Greco-Roman "technologies of the self," ethical self-fashioning, and courageous truth-telling (parrhesia), proving subjects are never merely passive puppets of discipline.',
        impactOnCriticism:
          'Opened constructive queer, ethical, and aesthetic readings of self-care, counter-conduct, and literary courage.',
      },
    ],
    theoreticalDialogues: [
      {
        interlocutorId: 'marx',
        interlocutorName: 'Karl Marx',
        pointOfConvergence:
          'Both expose how seemingly neutral truths and institutions are thoroughly saturated with historical power and domination.',
        pointOfRupture:
          'Foucault rejects a single economic "base" explaining everything from above, mapping decentralized micro-powers across clinics, schools, and sexuality.',
        analyticalStakes:
          'Decides whether criticism anchors texts primarily to class/capital (Marx) or to dispersed institutional biopower and discourse (Foucault).',
      },
      {
        interlocutorId: 'said',
        interlocutorName: 'Edward Said',
        pointOfConvergence:
          'Said builds Orientalism directly on Foucauldian discourse analysis to expose how Western archives fabricated "the Orient."',
        pointOfRupture:
          'Said breaks with Foucault’s anti-humanism and Eurocentric silence on empire, insisting individual writers retain moral agency and worldly accountability.',
        analyticalStakes:
          'Tests how far anonymous discursive systems reach before human authorship and anti-imperial resistance push back.',
      },
      {
        interlocutorId: 'butler',
        interlocutorName: 'Judith Butler',
        pointOfConvergence:
          'Both prove that gender and sexuality are not natural pre-discursive essences repressed by law, but categories actively produced by regulatory power.',
        pointOfRupture:
          'Butler fuses Foucauldian genealogy with psychoanalysis and Derridean performativity to account for psychic melancholia and subversive gender drag.',
        analyticalStakes:
          'Connects macro-institutional power/knowledge directly to intimate bodily performance and queer subversion.',
      },
    ],
    textualMarkers: [
      {
        marker: 'Clinical, legal, or psychiatric taxonomy applied to a character',
        whatItSignals:
          'Power/knowledge converting messy human behavior into a fixed "species" (delinquent, hysteric, deviant).',
        analyticalMove:
          'Trace how the label produces the exact self-monitoring or resistance it claims merely to diagnose.',
      },
      {
        marker: 'Architectural sightlines, glass walls, diaries, or all-seeing narrators',
        whatItSignals:
          'Panoptic visibility training subjects to police their own interiors.',
        analyticalMove:
          'Ask who holds unreciprocated vision in the scene—and where blind spots allow counter-conduct.',
      },
      {
        marker: 'Urgent scene of confession promising "the real truth inside me"',
        whatItSignals:
          'Disciplinary incitement to discourse rather than pure spontaneous liberation.',
        analyticalMove:
          'Identify the institutional listener (judge, doctor, reader) extracting and categorizing the confession.',
      },
      {
        marker: 'Invoking an author’s biography to seal a text’s contradictions',
        whatItSignals:
          'The author-function policing dangerous plural meanings.',
        analyticalMove:
          'Watch what unsettling discourses re-emerge when you stop forcing the text into biographical consistency.',
      },
      {
        marker: 'Stigmatized group reclaiming a hostile medical or legal label',
        whatItSignals:
          'Foucauldian "reverse discourse"—power unintentionally supplying the vocabulary for its own subversion.',
        analyticalMove:
          'Map how the character turns an imposed classification into defiant solidarity and parrhesia.',
      },
    ],
  },

  hooks: {
    systemBlueprint: {
      epistemicPremise:
        'Knowledge and aesthetic pleasure are never politically innocent: race, gender, class, and empire interlock as a single matrix of domination ("imperialist white-supremacist capitalist patriarchy"), yet lived experience and critical consciousness from the margin generate vital counter-epistemologies.',
      engineOfAnalysis:
        'Name all interlocking power axes active in the text -> trace who holds the gaze and who is commodified as "Other" -> activate the oppositional gaze to uncover sites of "talking back," homeplace, and liberatory transformation -> evaluate whether the work advances domination or a radical ethic of love.',
      textualOntology:
        'A literary, visual, or popular text is a living cultural classroom and political battleground—capable of either normalizing dehumanization or serving as an instrument of collective healing, witness, and freedom.',
      interpretiveHorizon:
        'Rigorous criticism speaks in clear, fearless, accessible prose accountable to communities beyond the ivory tower; academic obscurity that shuts out working-class and Black readers replicates the very elitism theory claims to oppose.',
    },
    conceptualDistinctions: [
      {
        leftTerm: 'Passive Consumption',
        rightTerm: 'The Oppositional Gaze',
        tension:
          'Mainstream film and literary theories often presumed audiences passively absorb dominant ideology; hooks demonstrates that historically silenced Black spectators cultivated defiant, discerning looking as an active site of critical agency and pleasure.',
        literaryPayoff:
          'Reclaims the reader/viewer as an active, rebellious cultural theorist capable of reading canonical works against their white-patriarchal grain.',
      },
      {
        leftTerm: 'Margin as Deprivation',
        rightTerm: 'Margin as Radical Openness',
        tension:
          'Dominant institutions see marginality only as lack or pathology to be escaped via assimilation; hooks reclaims chosen marginality as a vital space of counter-memory, solidarity, and visionary critique.',
        literaryPayoff:
          'Prevents critics from reading marginalized literatures merely as sad "victim narratives," foregrounding their creative epistemic sovereignty.',
      },
      {
        leftTerm: 'Eating the Other (Commodifying Difference)',
        rightTerm: 'Reciprocal Solidarity & Love Ethic',
        tension:
          'Consumer multiculturalism eagerly devours racial and cultural difference as exotic "spice" without surrendering structural privilege; genuine love requires mutual accountability, justice, and dismantling domination.',
        literaryPayoff:
          'Sharpens readings of superficially "diverse" novels and media to distinguish authentic transformation from exoticizing consumption.',
      },
      {
        leftTerm: 'Banking Pedagogy / Elitist Jargon',
        rightTerm: 'Engaged Pedagogy & Healing Theory',
        tension:
          'Dry, intimidating academic theory protects institutional status while alienating everyday readers; engaged pedagogy unites mind, body, and vulnerability so theory heals real wounds.',
        literaryPayoff:
          'Models critical writing that combines deep philosophical rigor with lyrical warmth, clarity, and lived urgency.',
      },
    ],
    genreApplications: [
      {
        genre: 'African American & Feminist Fiction',
        focus: 'Homeplace, vernacular voice, healing trauma, and Black female subjectivity',
        analysis:
          'Reading Toni Morrison, Alice Walker, James Baldwin, and Zora Neale Hurston, hooks examines how intimate domestic spaces, intergenerational dialogue, and Black vernacular speech construct "homeplace"—sanctuaries where humanity is restored against racist hostility.',
        canonicalExample:
          'Toni Morrison’s Beloved and The Bluest Eye (read for internalized racial gaze, maternal love, and communal self-recovery).',
      },
      {
        genre: 'Cinema, Visual Culture & Mass Media',
        focus: 'Spectatorship, racialized gaze, and commodification of Blackness',
        analysis:
          'Extending and revising Laura Mulvey’s gaze theory, hooks dissects Hollywood cinema, independent Black film (Julie Dash, Spike Lee), photography, and advertising to show how camera framing polices desire—and how Black women viewers resist it.',
        canonicalExample:
          'Julie Dash’s Daughters of the Dust (celebrated in Black Looks for inventing a decolonized visual grammar centering Black women’s interiority).',
      },
      {
        genre: 'Personal Essay, Autobiography & Critical Memoir',
        focus: 'Confessional truth-telling as political witness ("talking back")',
        analysis:
          'hooks elevates the intimate personal essay into a high theoretical genre: weaving childhood memories from segregated Kentucky directly into dialogues with Paulo Freire, Frantz Fanon, and Michel Foucault, proving personal voice and structural critique intensify each other.',
        canonicalExample:
          'Bone Black: Memories of Girlhood and the essay "Theory as Liberatory Practice" in Teaching to Transgress.',
      },
      {
        genre: 'Pedagogy, Pop Music & Public Culture',
        focus: 'Everyday cultural literacy, classrooms, and radical love ethics',
        analysis:
          'Refusing Frankfurt School contempt for popular culture, hooks treats pop music, television, children’s books, and seminar classrooms as serious philosophical sites where ethics of domination or mutual love are rehearsed daily.',
        canonicalExample:
          'Public cultural essays in Outlaw Culture and All About Love critiquing hyper-capitalist masculinity and consumer romance.',
      },
    ],
    theoreticalEvolution: [
      {
        phase: 'Foundational Black Feminist Critique',
        period: '1981–1989',
        centralShift:
          'Publishes Ain’t I a Woman?, Feminist Theory: From Margin to Center, and Talking Back—confronting both white bourgeois feminism and masculinist Black nationalism to recenter Black women’s interlocking struggles.',
        impactOnCriticism:
          'Helped forge intersectional feminist literary theory and dismantled false universalisms in women’s studies.',
      },
      {
        phase: 'Visual Culture, Postmodernism & The Oppositional Gaze',
        period: '1990–1995',
        centralShift:
          'Turns sharply toward cinema, art, postmodern theory, and education in Yearning, Black Looks, Outlaw Culture, and Teaching to Transgress—forging the "oppositional gaze" and "engaged pedagogy."',
        impactOnCriticism:
          'Became a cornerstone of media studies, film theory, cultural studies, and critical pedagogy worldwide.',
      },
      {
        phase: 'The Love Ethic, Masculinity & Spiritual Liberation',
        period: '1996–2021',
        centralShift:
          'Moves beyond purely negative critique in All About Love, Salvation, The Will to Change, and Belonging—synthesizing feminist critique, Buddhist mindfulness, and agrarian place-making into a constructive ethic of love.',
        impactOnCriticism:
          'Anticipated contemporary reparative and postcritical turns while keeping structural anti-racist and anti-capitalist politics razor-sharp.',
      },
    ],
    theoreticalDialogues: [
      {
        interlocutorId: 'foucault',
        interlocutorName: 'Michel Foucault',
        pointOfConvergence:
          'Both analyze how visuality, institutions, and cultural discourses construct racialized and gendered bodies and invite resistant counter-conduct.',
        pointOfRupture:
          'hooks pushes back against poststructuralist tendencies to declare the "death of the subject" right as marginalized Black women are claiming voice, insisting on embodied lived experience and accessible speech.',
        analyticalStakes:
          'Tests whether theory serves abstract institutional prestige or living collective emancipation.',
      },
      {
        interlocutorId: 'crenshaw',
        interlocutorName: 'Kimberlé Crenshaw',
        pointOfConvergence:
          'Both demonstrate that race and gender cannot be analyzed as separate additive layers without erasing Black women’s concrete reality.',
        pointOfRupture:
          'Crenshaw anchors intersectionality in legal doctrine and anti-discrimination jurisprudence, while hooks expands interlocking domination across aesthetics, cinema, intimacy, pedagogy, and spiritual healing.',
        analyticalStakes:
          'Pairs structural legal precision (Crenshaw) with cultural, affective, and pedagogical criticism (hooks).',
      },
      {
        interlocutorId: 'adorno',
        interlocutorName: 'Theodor W. Adorno',
        pointOfConvergence:
          'Both fiercely diagnose how late-capitalist mass media commodifies desire and manufactures passive consent.',
        pointOfRupture:
          'Adorno dismisses popular culture as total deception; hooks proves marginalized audiences practice active, pleasurable, oppositional decoding and build counter-publics inside everyday culture.',
        analyticalStakes:
          'Decides whether criticism despairs over mass audiences or empowers everyday readers as critical agents.',
      },
    ],
    textualMarkers: [
      {
        marker: 'Female empowerment plot that erases Black, working-class, or colonized women',
        whatItSignals:
          'Single-axis feminism blind to interlocking race, class, and imperial domination.',
        analyticalMove:
          'Apply the full four-axis matrix to uncover whose labor or silence funds the protagonist’s liberation.',
      },
      {
        marker: 'Privileged character seeking renewal through an "exotic" racialized body or culture',
        whatItSignals:
          '"Eating the Other"—commodifying difference as spice while preserving structural hierarchy.',
        analyticalMove:
          'Ask whether the encounter transforms power relations or merely refreshes the dominant subject’s appetite.',
      },
      {
        marker: 'Marginalized character returning the stare, interrupting, or speaking uninvited',
        whatItSignals:
          'Activation of the oppositional gaze and "talking back" as epistemic rupture.',
        analyticalMove:
          'Trace how seizing visual or vocal agency fractures the text’s dominant narrative frame.',
      },
      {
        marker: 'Domestic sanctuary, kitchen-table dialogue, or vernacular community ritual',
        whatItSignals:
          '"Homeplace"—an active site of counter-memory, care, and political resistance.',
        analyticalMove:
          'Read domestic care work not as passive background, but as foundational theoretical and ethical labor.',
      },
      {
        marker: 'Confusion of romantic possession or control with "love"',
        whatItSignals:
          'Patriarchal domination disguised as intimacy.',
        analyticalMove:
          'Measure the relationship against hooks’s love ethic—care, commitment, trust, responsibility, respect, and knowledge.',
      },
    ],
  },

  marx: {
    systemBlueprint: {
      epistemicPremise:
        'Consciousness, aesthetics, and law grow out of concrete historical modes of material production and class struggle—never out of autonomous Spirit floating above human labor.',
      engineOfAnalysis:
        'Situate the text inside its historical mode of production -> strip away the glowing commodity surface to locate hidden labor, property, and class antagonisms -> diagnose how narrative form either mystifies contradictions into imaginary resolutions or exposes capitalism’s inner fractures.',
      textualOntology:
        'A literary work is a socially symbolic act and ideological battlefield—simultaneously shaped by publishing markets and class allegiance, yet capable through formal realism or estrangement of exposing truths its own author refused to admit.',
      interpretiveHorizon:
        'A rigorous materialist reading respects formal mediation and "uneven development" (never reducing poems crudely to bank balances) while refusing to pretend literature floats innocently above exploitation.',
    },
    conceptualDistinctions: [
      {
        leftTerm: 'Material Base (Forces & Relations of Production)',
        rightTerm: 'Ideological Superstructure (Culture, Law, Art)',
        tension:
          'Art does not mechanically copy economic statistics; rather, material class relations set the structural limits, pressures, and contradictions that literary genres symbolically negotiate.',
        literaryPayoff:
          'Prevents both ahistorical formalism (ignoring money and labor) and crude determinism (reducing novels to simple propaganda).',
      },
      {
        leftTerm: 'Use Value (Sensuous Utility)',
        rightTerm: 'Exchange Value & Commodity Fetishism',
        tension:
          'Capitalism replaces concrete human qualities and living labor with abstract monetary equivalence, making manufactured objects look magically alive while human workers become expendable things.',
        literaryPayoff:
          'Decodes how novels register reification—turning love, art, and family ties into ledgers, dowries, and haunted objects.',
      },
      {
        leftTerm: 'Explicit Authorial Ideology',
        rightTerm: 'Immanent Realist Exposure',
        tension:
          'Marx and Engels’s celebrated "triumph of realism" thesis (on Balzac) shows that deep formal fidelity to social life can shatter a conservative author’s own political prejudices.',
        literaryPayoff:
          'Liberates Marxist criticism from simply praising left-wing writers and dismissing canonical classics.',
      },
      {
        leftTerm: 'Species-Being (Unalienated Creation)',
        rightTerm: 'Fourfold Alienation (Estranged Labor)',
        tension:
          'Under industrial capitalism, workers are severed from their product, creative process, shared humanity, and fellow beings—making authentic artistic creation a vivid counter-image of unalienated labor.',
        literaryPayoff:
          'Explains why literature continually mourns mechanized time and longs for wholeness, craft, and solidarity.',
      },
    ],
    genreApplications: [
      {
        genre: 'Realist Social Novel',
        focus: 'Class totality, inheritance plots, debt, and hidden labor',
        analysis:
          'Realism is the classic proving ground of Marxist criticism (Lukács, Jameson): marriage plots, estate inheritances, and urban panoramas register how bourgeois society tries—and fails—to harmonize private happiness with capitalist property.',
        canonicalExample:
          'Honoré de Balzac’s La Comédie humaine and Charles Dickens’s Great Expectations (money and convict labor funding gentlemanly elegance).',
      },
      {
        genre: 'Tragedy, Gothic & Supernatural Fiction',
        focus: 'Vampires, ghosts, and monsters as figures of dead labor and capital',
        analysis:
          'Marx’s own prose in Capital swarms with gothic literary metaphors—capital is "dead labor, that, vampire-like, only lives by sucking living labor." Gothic monsters and haunted houses materialize historical guilt and economic parasitism.',
        canonicalExample:
          'Bram Stoker’s Dracula and Mary Shelley’s Frankenstein (monstrous creations turning on their bourgeois makers).',
      },
      {
        genre: 'Modernist Lyric & Avant-Garde Drama',
        focus: 'Fragmentation, shock, and Brechtian estrangement',
        analysis:
          'While Lukács defended critical realism, Benjamin, Adorno, and Brecht showed how fractured modernist verse and epic theater shatter comforting bourgeois illusions, exposing reified industrial perception.',
        canonicalExample:
          'Charles Baudelaire’s urban lyricism (commodity shock in Paris) and Bertolt Brecht’s Mother Courage.',
      },
      {
        genre: 'Mass Media, Publishing & Cultural History',
        focus: 'Material print economies, patronage, copyright, and cultural hegemony',
        analysis:
          'Historical materialism examines how books themselves are produced—from serialized Victorian magazines and circulating libraries to contemporary corporate streaming platforms—shaping plot length, cliffhangers, and audience access.',
        canonicalExample:
          'Nineteenth-century serialized fiction structured around monthly installment sales and modern algorithmic publishing.',
      },
    ],
    theoreticalEvolution: [
      {
        phase: 'Humanist Alienation & Aesthetics (1844 Manuscripts)',
        period: '1843–1845',
        centralShift:
          'Diagnoses fourfold alienation and celebrates unalienated human senses—including aesthetic appreciation ("a musical ear, an eye for beauty of form")—as central to human flourishing.',
        impactOnCriticism:
          'Grounded Western Marxist humanism (Lukács, Raymond Williams) and aesthetic critiques of commodified perception.',
      },
      {
        phase: 'Historical Materialism & Ideology Critique (German Ideology)',
        period: '1846–1859',
        centralShift:
          'Formulates the base/superstructure framework, ideology as inverted camera obscura, and the famous Grundrisse notes on the "uneven development" of Greek art.',
        impactOnCriticism:
          'Created the blueprint for ideology critique and symptomatic reading across literature, film, and history.',
      },
      {
        phase: 'Critique of Political Economy (Capital Vol. I)',
        period: '1867–1883',
        centralShift:
          'Unpacks commodity fetishism with dazzling literary allusions to Shakespeare’s Timon of Athens, Goethe’s Faust, and Dante—revealing capitalism itself as a ghostly semiotic system.',
        impactOnCriticism:
          'Inspired Frankfurt School critical theory (Benjamin, Adorno), Althusserian structural Marxism, and Fredric Jameson’s Political Unconscious.',
      },
    ],
    theoreticalDialogues: [
      {
        interlocutorId: 'hegel',
        interlocutorName: 'G. W. F. Hegel',
        pointOfConvergence:
          'Both view history and literary genres as dialectical totalities driven forward by internal contradiction.',
        pointOfRupture:
          'Marx turns Hegel "right side up," replacing idealist World Spirit with material labor, class struggle, and concrete modes of production.',
        analyticalStakes:
          'Determines whether literary shifts are read as evolutions of philosophical ideas or symbolic responses to material economic crisis.',
      },
      {
        interlocutorId: 'baudrillard',
        interlocutorName: 'Jean Baudrillard',
        pointOfConvergence:
          'Both trace how capitalism turns lived human relations into abstracted, fetishized commodities.',
        pointOfRupture:
          'Baudrillard argues postmodern media eclipsed material production and use value entirely, replacing Marxist class labor with pure sign-exchange simulation.',
        analyticalStakes:
          'Tests whether material labor and exploitation remain the bedrock of digital-age culture or dissolve into hyperreal spectacle.',
      },
      {
        interlocutorId: 'latour',
        interlocutorName: 'Bruno Latour',
        pointOfConvergence:
          'Both insist on tracing concrete material objects, technologies, and infrastructures rather than pure disembodied ideas.',
        pointOfRupture:
          'Latour challenges Marxist "hermeneutics of suspicion" for treating everyday actors as ideological dupes manipulated by invisible macro-forces.',
        analyticalStakes:
          'Defines the contemporary clash between Marxist ideology critique and Latourian/Felskian postcritique.',
      },
    ],
    textualMarkers: [
      {
        marker: 'Sudden inheritance, lucky marriage, or benevolent rich uncle resolving the plot',
        whatItSignals:
          'An imaginary aesthetic closure papering over an unsolvable structural class contradiction.',
        analyticalMove:
          'Show what material poverty or exploitation the fairytale ending quietly sweeps offstage.',
      },
      {
        marker: 'Silent servants, unnamed factory hands, or offstage colonial plantations',
        whatItSignals:
          'Repressed labor sustaining the leisure and refined moral dilemmas of bourgeois protagonists.',
        analyticalMove:
          'Invert the foreground/background hierarchy to reconstruct the hidden economic engine of the narrative.',
      },
      {
        marker: 'Money, jewels, estates, or commodities described as having eerie personal agency',
        whatItSignals:
          'Commodity fetishism—living human social relations reified into magical things.',
        analyticalMove:
          'Trace every point where human worth is priced, mortgaged, or swapped for objects.',
      },
      {
        marker: 'Claim that a social hierarchy is "just human nature" or "timeless fate"',
        whatItSignals:
          'Camera-obscura ideology naturalizing a historically contingent class arrangement.',
        analyticalMove:
          'Historicize the "eternal" norm by locating the exact economic winners it protects.',
      },
      {
        marker: 'Clash between an author’s conservative commentary and mercilessly detailed social scenes',
        whatItSignals:
          'The "triumph of realism"—formal observation outsmarting conscious ideology.',
        analyticalMove:
          'Read the text’s concrete material descriptions against its narrator’s stated moral conclusions.',
      },
    ],
  },

  barthes: {
    systemBlueprint: {
      epistemicPremise:
        'Culture is a dense web of overlapping sign-systems; no text delivers a single natural truth or authoritative Author-God message—meaning is plural, intertextual, and dynamically produced at the destination of reading.',
      engineOfAnalysis:
        'Peel back naturalized bourgeois "myths" to expose second-order connotations -> fracture the smooth narrative surface into reading units (lexias) -> trace the five braided codes and intertextual quotations -> attend finally to bodily grain, pleasure (plaisir), and piercing bliss (jouissance/punctum).',
      textualOntology:
        'Unlike the physical "Work" shelved under an author’s surname, the "Text" is a living methodological field of play—a multidimensional tissue of anonymous cultural citations woven anew each time it is read.',
      interpretiveHorizon:
        'A vital reading refuses to seal the text with a final biographical verdict; it opens the text’s plurality, exposes hidden ideological codes, and honors the affective jolt of language.',
    },
    conceptualDistinctions: [
      {
        leftTerm: 'The Work (Closed Object)',
        rightTerm: 'The Text (Open Field of Play)',
        tension:
          'The Work is a physical book owned by an author and policed by literary history; the Text is an irreducible network of signifiers experienced only in active production.',
        literaryPayoff:
          'Reorients criticism from reverent monument-preservation to energetic intertextual weaving.',
      },
      {
        leftTerm: 'Readerly (Lisible) Text',
        rightTerm: 'Writerly (Scriptible) Text',
        tension:
          'Readerly texts lull consumers into passively absorbing pre-packaged realism; writerly texts recruit the reader as co-author constructing plural meanings across open gaps.',
        literaryPayoff:
          'Shows how critical reading can even "de-naturalize" classic nineteenth-century realism into writerly plurality (as in S/Z).',
      },
      {
        leftTerm: 'Plaisir (Comfortable Pleasure)',
        rightTerm: 'Jouissance (Shattering Bliss)',
        tension:
          'Plaisir confirms our cultural identity and reads smoothly; jouissance unsettles our historical, linguistic, and psychological footing through textual rupture.',
        literaryPayoff:
          'Separates reassuring genre comfort from transformative aesthetic shock.',
      },
      {
        leftTerm: 'Studium (Coded Cultural Interest)',
        rightTerm: 'Punctum (Piercing Personal Detail)',
        tension:
          'In Camera Lucida, studium is polite, decipherable socio-historical meaning; punctum is the accidental, uncoded detail that pricks and wounds the viewer unexpectedly.',
        literaryPayoff:
          'Bridges rigorous semiotic decoding with deeply personal, affective literary criticism.',
      },
    ],
    genreApplications: [
      {
        genre: 'Classic Realist Fiction',
        focus: 'The "Reality Effect" and five braided narrative codes',
        analysis:
          'Barthes famously revealed that "useless" realistic details—like Flaubert’s barometer sitting on a piano—don’t advance plot at all: their sole semiotic function is to whisper "we are the real!" Realism is therefore an intricate rhetorical illusion built from five interwoven codes.',
        canonicalExample:
          'Honoré de Balzac’s Sarrasine (dissected into 561 lexias in S/Z) and Flaubert’s "A Simple Heart."',
      },
      {
        genre: 'Popular Culture, Advertising & Everyday Myth',
        focus: 'Second-order connotative mythologies posing as innocent Nature',
        analysis:
          'In Mythologies, Barthes applied high literary close reading to wrestling matches, Citroën cars, detergent ads, steak-and-fries, and magazine covers—proving bourgeois ideology operates most powerfully inside seemingly trivial everyday signs.',
        canonicalExample:
          'The Paris-Match cover of a young Black soldier saluting the French tricolor (naturalizing French imperial universality).',
      },
      {
        genre: 'Modernist Fragment & Lyric Autobiography',
        focus: 'Anti-linear fragments, lover’s figures, and bodily voice',
        analysis:
          'In Roland Barthes by Roland Barthes and A Lover’s Discourse, Barthes abandoned continuous academic treatise for alphabetical fragments—treating love and selfhood as assembled scrapbooks of inherited literary gestures rather than unified egos.',
        canonicalExample:
          'Goethe’s Sorrows of Young Werther and Proust’s In Search of Lost Time mined for the coded figures of erotic longing.',
      },
      {
        genre: 'Photography, Music & Visual Media',
        focus: 'Grain of the voice, third meaning, and photographic mortality',
        analysis:
          'Late Barthes pushed semiotics to its bodily limit: listening for the physical "grain" of a singer’s throat inside music and contemplating photography’s uncanny "that-has-been" tie to grief and time.',
        canonicalExample:
          'The unseen "Winter Garden Photograph" of Barthes’s mother at the heart of Camera Lucida (1980).',
      },
    ],
    theoreticalEvolution: [
      {
        phase: 'Semiology & Ideology Critique (Mythologies, Elements of Semiology)',
        period: '1953–1966',
        centralShift:
          'Fuses Saussurean linguistics with Marxist critique to expose bourgeois "writing degree zero" and everyday cultural myths, aiming for a rigorous science of signs.',
        impactOnCriticism:
          'Founded modern cultural studies and semiotic media analysis.',
      },
      {
        phase: 'Poststructuralist Rupture (Death of the Author, S/Z)',
        period: '1967–1971',
        centralShift:
          'Abandons structuralism’s dream of a single master narrative formula—dethroning the Author-God and unlocking the plural, braided writerly text.',
        impactOnCriticism:
          'Delivered the single most cited manifesto of reader liberation and intertextuality in modern literary studies.',
      },
      {
        phase: 'Affect, Erotics, Grief & Fragment (Pleasure of the Text, Camera Lucida)',
        period: '1973–1980',
        centralShift:
          'Turns away from cold scientific grids toward the erotic body of reading, fragments of love, studium/punctum, and intimate mourning.',
        impactOnCriticism:
          'Foreshadowed twenty-first-century affect theory, autotheory, and postcritique (Sedgwick, Felski).',
      },
    ],
    theoreticalDialogues: [
      {
        interlocutorId: 'saussure',
        interlocutorName: 'Ferdinand de Saussure',
        pointOfConvergence:
          'Both treat language and culture as differential sign-systems governed by arbitrary convention rather than natural essence.',
        pointOfRupture:
          'Barthes politicizes Saussurean signs into ideological myths and then shatters structuralist stability altogether in S/Z.',
        analyticalStakes:
          'Shows how semiology matures from static linguistics into sharp cultural critique and open textual play.',
      },
      {
        interlocutorId: 'foucault',
        interlocutorName: 'Michel Foucault',
        pointOfConvergence:
          'Both dismantle the romantic myth of the sovereign Author originating timeless meaning from private genius.',
        pointOfRupture:
          'Where Barthes celebrates the celebratory liberation of the Reader upon the Author’s death, Foucault dryly warns that an institutional "author-function" continues policing texts legally and culturally.',
        analyticalStakes:
          'Balances joyful readerly freedom (Barthes) against institutional power and accountability (Foucault).',
      },
      {
        interlocutorId: 'felski',
        interlocutorName: 'Rita Felski',
        pointOfConvergence:
          'Late Barthes (plaisir, punctum, love of texts) and Felski both refuse to reduce passionate reading to naive ideological delusion.',
        pointOfRupture:
          'Felski critiques early Barthes’s Mythologies posture for casting the semiotician as a solitary suspicious demystifier standing above ordinary enjoyment.',
        analyticalStakes:
          'Illuminates how a single critic can bridge suspicious ideology critique and tender aesthetic attachment.',
      },
    ],
    textualMarkers: [
      {
        marker: 'Seemingly trivial descriptive object (a barometer, cracked teacup, wallpaper)',
        whatItSignals:
          'The "Reality Effect"—a semiotic signal manufactured specifically to connote authentic realism.',
        analyticalMove:
          'Ask how the "irrelevant" detail coerces readers into trusting the narrative’s wider ideological worldview.',
      },
      {
        marker: 'Delayed secret, cryptic question, or misleading clue',
        whatItSignals:
          'Barthes’s Hermeneutic Code (HER) regulating suspense and desire.',
        analyticalMove:
          'Map every snare, equivocation, and partial answer stalling disclosure across the plot.',
      },
      {
        marker: 'Cliché, proverb, or "everyone knows that..." cultural appeal',
        whatItSignals:
          'The Cultural/Referential Code (REF) smuggling ideological myth in as timeless common sense.',
        analyticalMove:
          'Expose the historical class, gender, or national myth hidden inside the "self-evident" maxim.',
      },
      {
        marker: 'Sudden syntactic jolt, eccentric image, or haunting uncoded detail',
        whatItSignals:
          'Punctum or jouissance—momentarily piercing the smooth studium of polite culture.',
        analyticalMove:
          'Pause on the detail that resists neat thematic summary and trace why it wounds or electrifies the reading.',
      },
      {
        marker: 'Critical footnote insisting "what the author truly meant here..."',
        whatItSignals:
          'Attempt to resurrect the Author-God to shut down textual plurality.',
        analyticalMove:
          'Reopen the passage’s competing intertextual echoes rather than locking it to a single biographical alibi.',
      },
    ],
  },

  baudrillard: {
    systemBlueprint: {
      epistemicPremise:
        'Late-modern media, advertising, and digital models have severed signs from material referents—ushering in the "precession of simulacra," where models generate hyperreality rather than copying a prior world.',
      engineOfAnalysis:
        'Diagnose which of the Four Orders of the Image governs the text -> strip away practical use value to decode prestige sign-exchange codes -> identify "deterrence machines" (hyper-fake zones designed to make the rest of simulated society feel real) -> trace how media saturation causes meaning to implode.',
      textualOntology:
        'A postmodern text is an interface inside an already-simulated semiotic circuit—never a transparent window onto untouched nature, always negotiating copies without originals, retro-nostalgia, and mediated spectacle.',
      interpretiveHorizon:
        'A sharp Baudrillardian reading refuses nostalgic appeals to "authentic reality" that are themselves manufactured by media; instead, it maps simulation’s architecture and tracks radical enigma.',
    },
    conceptualDistinctions: [
      {
        leftTerm: 'Dissimulation (Hiding Reality)',
        rightTerm: 'Simulation (Generating Hyperreality)',
        tension:
          'Pretending not to be sick (dissimulation) leaves the reality principle intact; feigning illness so well that real symptoms appear (simulation) shatters the border between true and false.',
        literaryPayoff:
          'Distinguishes classical ideological deception (unmaskable lies) from postmodern hyperreal fictions where no untouched "real" waits underneath.',
      },
      {
        leftTerm: 'Use Value & Exchange Value',
        rightTerm: 'Sign-Exchange Value',
        tension:
          'Beyond Marx’s utility and labor-equivalence, late capitalism circulates objects, books, and identities purely as differential status codes.',
        literaryPayoff:
          'Unlocks satirical consumer fiction where brand names, logos, and lifestyle scripts replace traditional character psychology.',
      },
      {
        leftTerm: 'Information Saturation',
        rightTerm: 'Implosion of Meaning',
        tension:
          'Contrary to naive cybernetic optimism, flooding culture with nonstop live feeds, polls, and commentary annihilates genuine social meaning and historical shock.',
        literaryPayoff:
          'Explains the numb, deadpan tone of postmodern disaster fiction where catastrophe plays out like ambient TV.',
      },
      {
        leftTerm: 'Banal Strategy (Rational Critique)',
        rightTerm: 'Fatal Strategy & Seduction',
        tension:
          'Late Baudrillard argues sober rational debunking is easily absorbed by the system; only ironic excess, enigma, and seductive reversibility unsettle total simulation.',
        literaryPayoff:
          'Illuminates deadpan postmodern parody and speculative fabulation that out-simulate the spectacle itself.',
      },
    ],
    genreApplications: [
      {
        genre: 'Postmodern & Consumer Satire Fiction',
        focus: 'Brand-saturated consciousness, media echoes, and photographed reality',
        analysis:
          'Baudrillard provides the supreme interpretive map for postmodern American and European fiction—where characters literally experience love, death, and natural disaster through the filter of television scripts, supermarkets, and pre-packaged clichés.',
        canonicalExample:
          'Don DeLillo’s White Noise ("the most photographed barn in America") and Bret Easton Ellis’s brand-name catalogs.',
      },
      {
        genre: 'Cyberpunk, Sci-Fi & Virtual Worlds',
        focus: 'Simulated worlds, synthetic bodies, and "the desert of the real"',
        analysis:
          'From Philip K. Dick’s counterfeit memories to The Matrix, science fiction literalizes Baudrillard’s fourth-order simulacrum—staging characters terrified that even their rebellion is pre-programmed by the simulation.',
        canonicalExample:
          'Philip K. Dick’s Do Androids Dream of Electric Sheep? and The Matrix (which explicitly cites Simulacra and Simulation).',
      },
      {
        genre: 'Media Events, News & Reality Television',
        focus: 'Pre-scripted spectacles replacing unmediated historical events',
        analysis:
          'Baudrillard reads televised wars, opinion polls, and reality shows as closed feedback loops where media coverage does not report the event—it engineers and substitutes for it.',
        canonicalExample:
          'The Gulf War Did Not Take Place (1991) and twenty-first-century algorithmic social-media performance.',
      },
      {
        genre: 'Historical Nostalgia & Retro Pastiche',
        focus: 'Panic-production of "authenticity" after the real disappears',
        analysis:
          'When shared historical memory fades, culture obsessively manufactures museum-grade period reconstructions, theme parks, and heritage dramas—desperately counterfeiting a golden age of "realness."',
        canonicalExample:
          'Disneyland (Baudrillard’s famous deterrence allegory) and hyper-polished retro-nostalgia media franchises.',
      },
    ],
    theoreticalEvolution: [
      {
        phase: 'Semiotic Political Economy (System of Objects, Consumer Society)',
        period: '1968–1973',
        centralShift:
          'Synthesizes Marx and Saussure to theorize sign-exchange value, proving consumption operates as a linguistic code of social differentiation rather than biological need.',
        impactOnCriticism:
          'Launched critical studies of consumer aesthetics, advertising semiotics, and lifestyle branding.',
      },
      {
        phase: 'Simulacra, Hyperreality & Implosion (Simulacra and Simulation)',
        period: '1976–1985',
        centralShift:
          'Breaks sharply with Marxism and psychoanalysis—formulating the four orders of the image, hyperreality, and the precession of simulacra.',
        impactOnCriticism:
          'Became the signature theoretical reference of postmodern literary studies, cyberpunk, and visual culture.',
      },
      {
        phase: 'Media War, Fatal Strategies & Integral Reality',
        period: '1990–2007',
        centralShift:
          'Analyzes real-time televised war, terrorism, virtual reality, and genetic cloning as the triumph of "integral reality"—a world with zero shadow or illusion left.',
        impactOnCriticism:
          'Anticipated contemporary debates over deepfakes, AI-generated media, and post-truth algorithmic ecosystems.',
      },
    ],
    theoreticalDialogues: [
      {
        interlocutorId: 'plato',
        interlocutorName: 'Plato',
        pointOfConvergence:
          'Both obsess over the ontological danger of copies and illusory shadows captivating human perception.',
        pointOfRupture:
          'Plato anchors truth in an eternal realm of untouched Forms outside the Cave; Baudrillard declares the original extinct, leaving endless copies of copies.',
        analyticalStakes:
          'Frames the complete 2,400-year arc of Western representation from transcendent Form to groundless simulation.',
      },
      {
        interlocutorId: 'chalmers',
        interlocutorName: 'David Chalmers',
        pointOfConvergence:
          'Both place virtual and simulated worlds at the very center of contemporary philosophy of reality.',
        pointOfRupture:
          'Baudrillard diagnoses simulation as a tragic/ironic loss of the real; Chalmers counters with "virtual realism," proving digital worlds are genuinely real habitats capable of authentic value.',
        analyticalStakes:
          'Defines the decisive twenty-first-century debate over digital literature, virtual spaces, and synthetic media.',
      },
      {
        interlocutorId: 'mcluhan',
        interlocutorName: 'Marshall McLuhan',
        pointOfConvergence:
          'Both recognize that electronic media infrastructures ("the medium is the message") completely reorganize human reality rather than neutrally delivering content.',
        pointOfRupture:
          'Baudrillard strips away McLuhan’s optimistic "global village" humanism, arguing electronic mediation produces numb implosion rather than warm tribal community.',
        analyticalStakes:
          'Tests whether digital connectivity creates participatory community or hyperreal isolation.',
      },
    ],
    textualMarkers: [
      {
        marker: 'Characters describing a crisis as "just like a movie"',
        whatItSignals:
          'Precession of simulacra—the media model governs perception before the lived event can register.',
        analyticalMove:
          'Trace how cinematic or algorithmic scripts dictate characters’ supposedly "spontaneous" grief or passion.',
      },
      {
        marker: 'Overtly fake theme park, museum replica, or satire embedded inside a story',
        whatItSignals:
          'A Baudrillardian deterrence machine disguising that the surrounding "normal" world is equally simulated.',
        analyticalMove:
          'Show how mocking the obvious fake tricks readers into trusting the artificial normality outside it.',
      },
      {
        marker: 'Relentless catalogs of brand names, screen feeds, and metrics',
        whatItSignals:
          'Triumph of sign-exchange value over sensuous utility and interior depth.',
        analyticalMove:
          'Read consumer props as the actual grammar constructing character identity.',
      },
      {
        marker: 'Obsessive retro-nostalgia for an untouched, authentic past',
        whatItSignals:
          'Panic-production of hyperreal heritage masking historical amnesia.',
        analyticalMove:
          'Expose how the "authentic past" being mourned is itself a polished cinematic myth.',
      },
      {
        marker: 'Nonstop live commentary draining a disaster of emotional shock',
        whatItSignals:
          'Information implosion—more data producing less meaning.',
        analyticalMove:
          'Contrast raw bodily vulnerability against the smooth anesthesia of mediated spectacle.',
      },
    ],
  },
};

/**
 * Strand-tuned genre lenses and conceptual binary seeds ensuring every one of the 71
 * theorists receives deeply individualized, accurate, zero-filler encyclopedia modules.
 */
const THREAD_ENCYCLOPEDIA_SEEDS: Record<
  ThreadId,
  {
    textualOntology: string;
    interpretiveHorizon: string;
    distinctionPair: [string, string, string];
    narrativeFocus: string;
    lyricFocus: string;
    dramaFocus: string;
    archiveFocus: string;
    markerLead: string;
  }
> = {
  'reality-hyperreality': {
    textualOntology:
      'an epistemic threshold where language, perception, and conceptual models actively test what counts as real versus simulated',
    interpretiveHorizon:
      'A rigorous reading refuses surface literalism and audits the ontological claims built into narrative framing, perception, and truth-making.',
    distinctionPair: [
      'Unmediated Reality',
      'Mediated Representation',
      'Tests whether words discover an independent world, construct intelligible phenomena, or spin self-enclosed simulations.',
    ],
    narrativeFocus: 'World-building rules, ontological reliability, and reality-testing crises',
    lyricFocus: 'Perceptual immediacy, qualia, and the limits of naming Being',
    dramaFocus: 'Illusion versus disclosure staged before witnessing spectators',
    archiveFocus: 'Scientific, philosophical, and virtual media frames competing for truth',
    markerLead: 'Ontological frame-break or explicit doubt about perception',
  },
  mimesis: {
    textualOntology:
      'a structured representational model condensing messy human action and history into intelligible aesthetic form',
    interpretiveHorizon:
      'A sound interpretation weighs both formal craftsmanship and how faithfully or provocatively the work illuminates lived human conduct.',
    distinctionPair: [
      'Empirical Surface Copy',
      'Structured Cognitive Mimesis',
      'Separates lifeless imitation of appearances from deep formal patterning that clarifies universal human dynamics.',
    ],
    narrativeFocus: 'Plot probability, realist detail, and representational fidelity',
    lyricFocus: 'Figurative likeness, sensory precision, and tonal decorum',
    dramaFocus: 'Embodied enactment, reversal, and audience recognition',
    archiveFocus: 'Historical chronicles, visual portraiture, and documentary realism',
    markerLead: 'Tension between literal chronicle and artistic compression',
  },
  'form-sign': {
    textualOntology:
      'an intricate relational system of signs, rhythms, and compositional devices generating meaning through internal difference',
    interpretiveHorizon:
      'A disciplined reading anchors every interpretive claim directly in observable syntax, structure, code, and formal tension rather than authorial guesswork.',
    distinctionPair: [
      'Surface Content / Paraphrase',
      'Immanent Formal Device',
      'Demonstrates that what a text "says" cannot be separated from the exact linguistic machinery saying it.',
    ],
    narrativeFocus: 'Chronological fabula versus deformed syuzhet, focalization, and narrative codes',
    lyricFocus: 'Acoustic friction, syntactic deferral, metaphor/metonymy, and prosody',
    dramaFocus: 'Dialogue structure, rhythmic pacing, and bared theatrical conventions',
    archiveFocus: 'Everyday cultural sign-systems, paratexts, and genre grammars',
    markerLead: 'Deliberate formal disruption, syntactic friction, or structural symmetry',
  },
  'power-history': {
    textualOntology:
      'a historically embedded ideological arena where social contradictions, institutional power, and class or imperial struggles become legible',
    interpretiveHorizon:
      'A sharp reading reconnects close formal detail to concrete historical institutions, exposing whose power a text naturalizes or contests.',
    distinctionPair: [
      'Naturalized "Common Sense"',
      'Historical Power Structure',
      'Peels back seemingly timeless norms to reveal the material and institutional struggles that forged them.',
    ],
    narrativeFocus: 'Class geographies, institutional surveillance, and ideological plot closures',
    lyricFocus: 'Sedimented social tension inside voice, silence, and formal difficulty',
    dramaFocus: 'Public power clashes, staged authority, and counter-hegemonic speech',
    archiveFocus: 'Legal decrees, economic ledgers, newspapers, and state archives',
    markerLead: 'Sudden ideological closure or silenced labor hovering at the margins',
  },
  'psyche-subject': {
    textualOntology:
      'a split compromise-formation where conscious craft continually negotiates unconscious desire, trauma, memory, and fractured subjectivity',
    interpretiveHorizon:
      'A perceptive reading listens between the lines—treating slips, repetitions, uncanny doubles, and affective excess as primary textual evidence.',
    distinctionPair: [
      'Manifest Conscious Surface',
      'Latent Psychic Subtext',
      'Tracks how repressed drives, losses, and anxieties bend narrative logic from beneath.',
    ],
    narrativeFocus: 'Unreliable narration, compulsion to repeat, and desire-driven detours',
    lyricFocus: 'Condensation, displacement, melancholic echo, and bodily rhythm',
    dramaFocus: 'Transferential conflict, uncanny doubling, and tragic self-blindness',
    archiveFocus: 'Case histories, dreams, diaries, and autobiographical confessions',
    markerLead: 'Disproportionate dread, obsessive denial, or uncanny repetition',
  },
  'reader-play': {
    textualOntology:
      'an open, unfinished score whose gaps, indeterminacies, and plural signifiers come alive only through active temporal reading',
    interpretiveHorizon:
      'A generous yet rigorous reading honors the text’s exact structural invitations while rejecting authoritarian claims to one sealed final meaning.',
    distinctionPair: [
      'Sealed Authorial Verdict',
      'Active Reader Co-Production',
      'Relocates interpretive vitality from origin to destination—inside the living encounter of reading.',
    ],
    narrativeFocus: 'Indeterminate blanks, shifting horizons of expectation, and plural endings',
    lyricFocus: 'Ambiguity, playful allusion, and participatory tonal resonance',
    dramaFocus: 'Audience implication, broken fourth walls, and communal response',
    archiveFocus: 'Reception histories, marginalia, translations, and interpretive communities',
    markerLead: 'Deliberate textual blank, enigma, or direct address to the reader',
  },
  'body-media': {
    textualOntology:
      'a material-semiotic artifact whose physical substrate—voice, paper, print, screen, code, and living body—actively shapes what can be thought and felt',
    interpretiveHorizon:
      'A grounded reading refuses disembodied idealism, tracing how technical media and embodied sensory interfaces co-author meaning.',
    distinctionPair: [
      'Immaterial "Message"',
      'Material Medium & Embodied Substrate',
      'Proves that changing the technical and bodily carrier fundamentally transforms the meaning carried.',
    ],
    narrativeFocus: 'Typography, hypertext structure, archival interfaces, and sensory pacing',
    lyricFocus: 'Breath, vocal grain, somatic pulse, and visual page architecture',
    dramaFocus: 'Corporeal presence, stage acoustics, lighting, and prosthetic mediation',
    archiveFocus: 'Print technologies, cinema, digital networks, and cognitive prostheses',
    markerLead: 'Visible media hardware, bodily sensation, or page/screen self-awareness',
  },
  'gender-identity': {
    textualOntology:
      'a contested cultural script that either polices compulsory norms of gender, kinship, and desire or invents rebellious counter-vocabularies of livable life',
    interpretiveHorizon:
      'A fearless reading audits whose bodies, desires, and voices are granted full subjectivity—and traces how syntax and genre themselves carry gendered power.',
    distinctionPair: [
      'Compulsory Essentialist Norm',
      'Constructed / Performative Agency',
      'Dismantles myths of "eternal nature" to reveal how identity scripts are cited, policed, and subverted.',
    ],
    narrativeFocus: 'Marriage plots, matrilineal traditions, interior agency, and queer kinship',
    lyricFocus: 'Gendered voice, bodily writing (écriture), and subversion of muse tropes',
    dramaFocus: 'Costume, performative role-play, public speech, and contested kinship law',
    archiveFocus: 'Conduct manuals, letters, feminist manifestos, and visual spectatorship',
    markerLead: 'Gendered double standard, "looking-glass" ego support, or performative misfire',
  },
  'race-empire': {
    textualOntology:
      'a worldly geopolitical archive shaped by racial hierarchies, colonial encounters, translation, and insurgent counter-memory',
    interpretiveHorizon:
      'An accountable reading reads contrapuntally—refusing color-blind universalism while centering colonized, diasporic, and Indigenous epistemic sovereignty.',
    distinctionPair: [
      'Imperial Metropolitan Archive',
      'Decolonial Counter-Memory',
      'Confronts how empire fabricates silent "Others" while amplifying vernacular, oral, and insurgent speech.',
    ],
    narrativeFocus: 'Colonial geographies, double-voiced address, and writing back to the canon',
    lyricFocus: 'Vernacular cadence, oral/musical archives, creolization, and rhythmic defiance',
    dramaFocus: 'Contact-zone mimicry, sovereign testimony, and anticolonial staging',
    archiveFocus: 'Travelogues, imperial treaties, oral histories, and diasporic press',
    markerLead: 'Casual reference to distant colonies, racialized gaze, or bilingual friction',
  },
  'nature-ecology': {
    textualOntology:
      'a planetary entanglement where human language negotiates living ecosystems, geological deep time, climate crisis, and nonhuman agencies',
    interpretiveHorizon:
      'An ecologically attuned reading dismantles human supremacy and pastoral illusion, tracing how stories actively shape multispecies survival.',
    distinctionPair: [
      'Pastoral Backdrop ("Nature Over There")',
      'Entangled Multispecies Mesh',
      'Shatters comforting consumer distance to expose human immersion inside fragile ecological networks.',
    ],
    narrativeFocus: 'More-than-human actants, geological scale, toxicity, and Anthropocene plots',
    lyricFocus: 'Eco-poetic attunement, creaturely witness, and anti-pastoral uncanny detail',
    dramaFocus: 'Land, weather, and nonhuman forces stepping out of background scenery',
    archiveFocus: 'Natural history, environmental science, Indigenous land-stories, and climate media',
    markerLead: 'Nonhuman agency breaking out of passive backdrop scenery',
  },
  'ethics-value': {
    textualOntology:
      'a singular moral laboratory that trains attentive perception, tests competing values, and confronts readers with irreducible human vulnerability',
    interpretiveHorizon:
      'A responsible reading resists both amoral detachment and rigid rule-book moralizing—attending closely to tone, singularity, and obligation toward the Other.',
    distinctionPair: [
      'Abstract Universal Rule',
      'Singular Situated Responsibility',
      'Shows why concrete narrative particularity illuminates moral dilemmas that cold metrics flatten.',
    ],
    narrativeFocus: 'Moral luck, competing loyalties, empathetic perspective, and ethical awakening',
    lyricFocus: 'Witness, elegiac mourning, hospitality, and precision of attention',
    dramaFocus: 'Irreconcilable ethical collisions, guilt, mercy, and civic judgment',
    archiveFocus: 'Legal opinions, public essays, testimony, and humanistic pedagogy',
    markerLead: 'Irreducible ethical bind where abstract rules fail a singular human face',
  },
  'aesthetics-sublime': {
    textualOntology:
      'an extraordinary formal event capable of lifting perception out of routine utility into contemplative beauty, awe, or transformative transport',
    interpretiveHorizon:
      'A discerning reading attends closely to formal craft, tonal elevation, and imaginative intensity—refusing to reduce artworks to crude sociological data.',
    distinctionPair: [
      'Routine Utilitarian Function',
      'Autonomous Aesthetic Intensity',
      'Defends the singular cognitive and emotional radiance that distinguishes art from everyday transactions.',
    ],
    narrativeFocus: 'Architectural beauty, atmospheric intensity, and moments of transcendent awe',
    lyricFocus: 'Sublime rupture, musical cadence, and inexhaustible figurative brilliance',
    dramaFocus: 'Heightened tragic elevation, spectacle, and cathartic grandeur',
    archiveFocus: 'Art criticism, treatises on taste, aesthetic manifestos, and museum essays',
    markerLead: 'Sudden stylistic elevation, sensory overwhelm, or formal radiance',
  },
  'world-translation': {
    textualOntology:
      'a traveling linguistic constellation that mutates, hybridizes, and gains fresh afterlives as it crosses borders, empires, and translations',
    interpretiveHorizon:
      'A comparative reading resists insular nationalism and effortless cultural domestication—listening closely to translational friction and planetary exchange.',
    distinctionPair: [
      'Domesticating Fluency',
      'Foreignizing Hospitality',
      'Tests whether translation erases cultural strangeness for easy comfort or lets the foreign tongue stretch the receiving language.',
    ],
    narrativeFocus: 'World-system genre circulation, border-crossing plots, and multilingual voices',
    lyricFocus: 'Untranslatable idioms, sonic echoes across tongues, and comparative poetics',
    dramaFocus: 'Cross-cultural adaptation, code-switching, and transnational staging',
    archiveFocus: 'Bilingual editions, translation prefaces, anthologies, and global literary markets',
    markerLead: 'Untranslated word, bilingual echo, or genre mutating across borders',
  },
};

function firstFullSentence(text: string): string {
  const cleaned = text.trim();
  const regex = /(?<!\b(?:[A-Z]|c|vs|ed|vol|pp|St|Mr|Mrs|Dr|Jr|Sr))[.!?](?=\s+[A-Z“"‘']|$)/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(cleaned)) !== null) {
    const candidate = cleaned.slice(0, match.index + 1).trim();
    if (candidate.length >= 45) {
      return candidate;
    }
  }
  return cleaned;
}

function buildSynthesizedEncyclopedia(
  theorist: Theorist,
  monograph: ScholarlyMonograph,
  deep: DeepAnalysis
): TheoryEncyclopediaSupplement {
  const primaryThread = theorist.threads[0] ?? 'mimesis';
  const secondaryThread = theorist.threads[1] ?? primaryThread;
  const seed = THREAD_ENCYCLOPEDIA_SEEDS[primaryThread];
  const secondarySeed = THREAD_ENCYCLOPEDIA_SEEDS[secondaryThread];

  const [c1, c2, c3, c4] = monograph.extendedConcepts;
  const works = monograph.annotatedWorks;
  const chron = monograph.chronology;

  const systemBlueprint: TheoreticalSystemBlueprint = {
    epistemicPremise: `${firstFullSentence(monograph.philosophicalPillars.epistemologyAndTruth)} ${firstFullSentence(monograph.philosophicalPillars.ontologyAndReality)}`,
    engineOfAnalysis: deep.readingPractice
      .slice(0, 3)
      .map((step, i) => `(${i + 1}) ${step}`)
      .join(' '),
    textualOntology: `For ${theorist.name} (${theorist.movement}), a literary text is ${seed.textualOntology}. ${firstFullSentence(monograph.philosophicalPillars.languageAndForm)}`,
    interpretiveHorizon: `${seed.interpretiveHorizon} ${firstFullSentence(monograph.philosophicalPillars.ethicsAndPolitics)}`,
  };

  const conceptualDistinctions: ConceptualDistinction[] = [
    {
      leftTerm: seed.distinctionPair[0],
      rightTerm: seed.distinctionPair[1],
      tension: `${seed.distinctionPair[2]} Within ${theorist.name}’s framework, this tension centers directly on "${theorist.coreQuestion}"`,
      literaryPayoff: `Equips readers to move past surface summary and diagnose how ${theorist.name}’s concepts reorganize textual meaning.`,
    },
    ...(c1
      ? [
          {
            leftTerm: c1.term,
            rightTerm: 'Unexamined Conventional Reading',
            tension: `${c1.definition} ${c1.philosophicalStakes}`,
            literaryPayoff: c1.textualExample,
          },
        ]
      : []),
    ...(c2
      ? [
          {
            leftTerm: c2.term,
            rightTerm: c3 ? c3.term : secondarySeed.distinctionPair[1],
            tension: c3
              ? `${theorist.name} mobilizes ${c2.term} (${firstFullSentence(c2.definition)}) in productive tension with ${c3.term} (${firstFullSentence(c3.definition)}).`
              : `${c2.definition} ${c2.philosophicalStakes}`,
            literaryPayoff: c2.textualExample,
          },
        ]
      : []),
    ...(c4
      ? [
          {
            leftTerm: c4.term,
            rightTerm: secondarySeed.distinctionPair[0],
            tension: `${c4.definition} ${c4.philosophicalStakes}`,
            literaryPayoff: c4.textualExample,
          },
        ]
      : []),
  ];

  const genreApplications: GenreApplication[] = [
    {
      genre: 'Narrative & Long-Form Fiction',
      focus: seed.narrativeFocus,
      analysis: `Applied to novels and narrative prose, ${theorist.name}’s framework foregrounds ${seed.narrativeFocus.toLowerCase()}. ${firstFullSentence(monograph.extendedLiteraryTheory[0] ?? theorist.literaryTheory)}`,
      canonicalExample: `${monograph.caseStudy.textTitle} (${monograph.caseStudy.authorAndContext}): ${firstFullSentence(monograph.caseStudy.thesis)}`,
    },
    {
      genre: 'Lyric Poetry & Figurative Language',
      focus: seed.lyricFocus,
      analysis: `In poetic form and dense figurative language, ${theorist.name} attends to ${seed.lyricFocus.toLowerCase()}. ${firstFullSentence(monograph.philosophicalPillars.languageAndForm)}`,
      canonicalExample: c1
        ? `Applying ${c1.term}: ${c1.textualExample}`
        : `Close phonetic and figurative reading guided by ${theorist.name}’s core lexicon.`,
    },
    {
      genre: 'Drama, Voice & Public Performance',
      focus: seed.dramaFocus,
      analysis: `When staged through live voices and dramatic confrontation, ${theorist.name}’s theory highlights ${seed.dramaFocus.toLowerCase()}. ${firstFullSentence(monograph.extendedLiteraryTheory[1] ?? deep.literaryMethod)}`,
      canonicalExample: c2
        ? `Examining ${c2.term} in dialogue and staging: ${c2.textualExample}`
        : `Dramatic collision revealing how voice and audience positioning materialize ${theorist.movement}.`,
    },
    {
      genre: 'Nonfiction, Media & Cultural Archive',
      focus: seed.archiveFocus,
      analysis: `Beyond traditional belletristic genres, ${theorist.name}’s toolkit extends seamlessly to ${seed.archiveFocus.toLowerCase()}. ${firstFullSentence(monograph.contemporaryRelevance)}`,
      canonicalExample: works[0]
        ? `${works[0].title} (${works[0].year}): ${firstFullSentence(works[0].lastingLegacy)}`
        : `Contemporary media, essays, and public discourse examined through ${theorist.name}’s lens.`,
    },
  ];

  const earlyMilestone = chron[0];
  const midMilestone = chron[Math.floor(chron.length / 2)] ?? chron[1] ?? chron[0];
  const lateMilestone = chron[chron.length - 1] ?? midMilestone;
  const w1 = works[0];
  const w2 = works[1] ?? works[0];

  const theoreticalEvolution: TheoreticalPhase[] = [
    {
      phase: 'Foundational Crucible & Early Formulation',
      period: earlyMilestone ? earlyMilestone.year : theorist.lifespan.split('–')[0] ?? 'Early',
      centralShift: `${earlyMilestone ? `${earlyMilestone.event}. ` : ''}${firstFullSentence(deep.historicalStakes)}`,
      impactOnCriticism: `Established the initial philosophical break that distinguished ${theorist.name} within ${theorist.movement}.`,
    },
    {
      phase: w1 ? `Breakthrough Paradigm (${w1.title})` : 'Mature Theoretical Architecture',
      period: w1 ? w1.year : midMilestone?.year ?? 'Mature Period',
      centralShift: w1
        ? `${w1.centralArgument} ${w1.keyChaptersOrMoves}`
        : `${midMilestone?.event ?? ''}. ${firstFullSentence(theorist.literaryTheory)}`,
      impactOnCriticism: w1
        ? w1.lastingLegacy
        : `Codified the signature analytical vocabulary still taught across graduate literary theory.`,
    },
    {
      phase: w2 && w2.title !== w1?.title ? `Expansion & Critical Legacy (${w2.title})` : 'Late Synthesis & Contemporary Afterlife',
      period: lateMilestone ? `${lateMilestone.year} – Present` : 'Legacy',
      centralShift:
        w2 && w2.title !== w1?.title
          ? `${w2.centralArgument} ${firstFullSentence(monograph.famousDebates)}`
          : `${lateMilestone ? `${lateMilestone.event}. ` : ''}${firstFullSentence(monograph.famousDebates)}`,
      impactOnCriticism: monograph.contemporaryRelevance,
    },
  ];

  // Build real clickable cross-thinker theoretical dialogues directly from the verified 71-thinker graph
  const { ancestors, descendants } = getDirectConnections(THEORISTS, theorist.id);
  const dialogueMap = new Map<string, TheoreticalDialogue>();

  for (const edge of ancestors) {
    if (dialogueMap.size >= 2) break;
    const other = THEORISTS.find((t) => t.id === edge.sourceId);
    if (!other) continue;
    dialogueMap.set(other.id, {
      interlocutorId: other.id,
      interlocutorName: other.name,
      pointOfConvergence: `Both engage overlapping questions across ${theorist.movement} and ${other.movement}, treating literary interpretation as deeply tied to philosophy and truth.`,
      pointOfRupture: `${theorist.name} ${edge.relation} ${other.name}: ${edge.note}`,
      analyticalStakes: `Choosing ${theorist.name}’s lens over ${other.name}’s pivots reading from "${other.coreQuestion}" toward "${theorist.coreQuestion}"`,
    });
  }

  for (const edge of descendants) {
    if (dialogueMap.size >= 3) break;
    const other = THEORISTS.find((t) => t.id === edge.targetId);
    if (!other || dialogueMap.has(other.id)) continue;
    dialogueMap.set(other.id, {
      interlocutorId: other.id,
      interlocutorName: other.name,
      pointOfConvergence: `${other.name} inherits and tests key conceptual terrain opened by ${theorist.name}’s framework.`,
      pointOfRupture: `${other.name} ${edge.relation} ${theorist.name}: ${edge.note}`,
      analyticalStakes: `Reading a text through both thinkers exposes how ${theorist.name}’s foundational concepts mutate when challenged by ${other.movement}.`,
    });
  }

  // Ensure every single theorist always has 3 real clickable dialogues (using shared-strand peers if < 3 direct edges)
  if (dialogueMap.size < 3) {
    const peerCandidates = THEORISTS.filter(
      (t) =>
        t.id !== theorist.id &&
        !dialogueMap.has(t.id) &&
        t.threads.some((th) => theorist.threads.includes(th))
    );
    for (const peer of peerCandidates) {
      if (dialogueMap.size >= 3) break;
      dialogueMap.set(peer.id, {
        interlocutorId: peer.id,
        interlocutorName: peer.name,
        pointOfConvergence: `Both illuminate shared conceptual strands while working from distinct historical epochs (${theorist.lifespan} vs. ${peer.lifespan}).`,
        pointOfRupture: `Whereas ${theorist.name} centers "${theorist.coreQuestion}", ${peer.name} reframes the same literary terrain through ${peer.movement}.`,
        analyticalStakes: `Juxtaposing ${theorist.name} beside ${peer.name} sharpens what each lens brings into focus—and what it leaves in shadow.`,
      });
    }
  }

  const textualMarkers: TextualMarker[] = [
    {
      marker: seed.markerLead,
      whatItSignals: `Direct entry point for ${theorist.name}’s central inquiry into "${theorist.coreQuestion}"`,
      analyticalMove: deep.readingPractice[0] ?? `Apply ${theorist.name}’s primary formal lens to unpack the tension.`,
    },
    ...(c1
      ? [
          {
            marker: `Textual pattern activating ${c1.term}`,
            whatItSignals: firstFullSentence(c1.definition),
            analyticalMove: c1.textualExample,
          },
        ]
      : []),
    ...(c2
      ? [
          {
            marker: `Structural shift or motif exemplifying ${c2.term}`,
            whatItSignals: firstFullSentence(c2.definition),
            analyticalMove: c2.textualExample,
          },
        ]
      : []),
    ...(c3
      ? [
          {
            marker: `Rhetorical or thematic seam invoking ${c3.term}`,
            whatItSignals: firstFullSentence(c3.definition),
            analyticalMove: c3.textualExample,
          },
        ]
      : []),
    {
      marker: c4
        ? `Ethical, formal, or historical pressure point around ${c4.term}`
        : secondarySeed.markerLead,
      whatItSignals: c4
        ? firstFullSentence(c4.philosophicalStakes)
        : firstFullSentence(monograph.philosophicalPillars.ethicsAndPolitics),
      analyticalMove:
        deep.readingPractice[deep.readingPractice.length - 1] ??
        monograph.caseStudy.takeaway,
    },
  ];

  const curatedDialogues: Record<string, TheoreticalDialogue[]> = {
    rosenblatt: [
      {
        interlocutorId: 'iser',
        interlocutorName: 'Wolfgang Iser',
        pointOfConvergence:
          'Both reject viewing the literary text as a self-contained static artifact, insisting that meaning occurs as a temporal, participatory event realized in the act of reading.',
        pointOfRupture:
          'Whereas Iser models an idealized "implied reader" filling phenomenological textual blanks ("gaps"), Rosenblatt draws on Deweyan pragmatism to center living, socially situated readers shifting between efferent and aesthetic stances.',
        analyticalStakes:
          'Comparing Rosenblatt and Iser clarifies whether reader-response begins from textually pre-structured gaps (phenomenological reception) or from a reciprocal ecological circuit between real reader and page (transactional theory).',
      },
      {
        interlocutorId: 'fish',
        interlocutorName: 'Stanley Fish',
        pointOfConvergence:
          'Both pioneer American reader-response criticism by rejecting New Critical autonomy and treating reading as an active, experiential process unfolding in time.',
        pointOfRupture:
          'Fish dissolves the text entirely into shared institutional "interpretive communities," whereas Rosenblatt preserves the printed text as an objective constraint guiding—while never determining—the reader’s evoked poem.',
        analyticalStakes:
          'Pitting Rosenblatt against Fish sharpens the core classroom debate over whether textual evidence anchors interpretation or is itself produced by communal conventions.',
      },
      {
        interlocutorId: 'kant',
        interlocutorName: 'Immanuel Kant',
        pointOfConvergence:
          'Both distinguish disinterested aesthetic attention from practical, instrumental knowledge-extraction.',
        pointOfRupture:
          'Rosenblatt democratizes Kantian aesthetics out of universal formal contemplation into an embodied, historically specific transaction accessible to ordinary classrooms.',
        analyticalStakes:
          'Moving from Kant to Rosenblatt shows how aesthetic experience becomes socially participatory without collapsing into mere subjective whim.',
      },
    ],
    hartman: [
      {
        interlocutorId: 'foucault',
        interlocutorName: 'Michel Foucault',
        pointOfConvergence:
          'Both treat the archive not as a neutral repository of facts, but as a system of power that governs what can be recorded, spoken, and remembered.',
        pointOfRupture:
          'Where Foucault’s "Lives of Infamous Men" analyzes state registers of European marginality, Hartman confronts the Atlantic slave ship and plantation ledger—where Black women appear primarily as cargo or violated property—inventing critical fabulation to strain against archival violence.',
        analyticalStakes:
          'Reading Hartman alongside Foucault exposes the racialized limits of traditional archival archaeology and models an ethics of writing when the archive itself is a mortuary.',
      },
      {
        interlocutorId: 'dubois',
        interlocutorName: 'W. E. B. Du Bois',
        pointOfConvergence:
          'Both excavate the unfinished project of Reconstruction and trace how the structural violence of racial slavery persists long after legal emancipation.',
        pointOfRupture:
          'Building on Du Bois’s historical sociology of the color line and Black Reconstruction, Hartman shifts focus toward enslaved girls’ and early twentieth-century Black women’s intimate, unarchived struggles inside "the afterlife of slavery."',
        analyticalStakes:
          'Pairing Du Bois and Hartman connects macro-historical critique of racial capitalism to intimate micro-histories of gendered survival and archival loss.',
      },
      {
        interlocutorId: 'morrison',
        interlocutorName: 'Toni Morrison',
        pointOfConvergence:
          'Both reckon with the silences of slavery’s historical record—Morrison through "The Site of Memory" and Beloved, Hartman through "Venus in Two Acts" and Wayward Lives.',
        pointOfRupture:
          'Where Morrison’s fiction uses imaginative rememory to enter interior lives left unrecorded, Hartman’s critical fabulation deliberately preserves historical gaps and conditional grammar ("might have") so narrative never disguises what the archive destroyed.',
        analyticalStakes:
          'Juxtaposing Morrison and Hartman illuminates the crucial boundary—and fertile collaboration—between literary invention and ethical historical scholarship.',
      },
    ],
  };

  return {
    systemBlueprint,
    conceptualDistinctions,
    genreApplications,
    theoreticalEvolution,
    theoreticalDialogues: curatedDialogues[theorist.id] ?? Array.from(dialogueMap.values()).slice(0, 3),
    textualMarkers,
  };
}

/**
 * Returns the comprehensive encyclopedic theory supplement (System Blueprint,
 * Conceptual Distinctions, Genre Matrix, Theoretical Evolution, Cross-Thinker
 * Dialogues, and Textual Markers) for any of the 71 theorists.
 */
export function getTheoryEncyclopediaSupplement(
  theorist: Theorist,
  monograph: ScholarlyMonograph,
  deep: DeepAnalysis
): TheoryEncyclopediaSupplement {
  const curated = CURATED_ENCYCLOPEDIA[theorist.id];
  if (curated) {
    return curated;
  }
  return buildSynthesizedEncyclopedia(theorist, monograph, deep);
}
