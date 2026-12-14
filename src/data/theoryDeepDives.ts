import type {
  AnalyticalMechanism,
  DeepAnalysis,
  DeepTheoryExpansion,
  ScholarlyMonograph,
  TheoreticalAxiom,
  TheoreticalPolarity,
  Theorist,
  ThreadId,
} from '../types/theory';
import {
  getTheoryEncyclopediaSupplement,
  type TheoryEncyclopediaSupplement,
} from './theoryEncyclopedia';

type BaseDeepTheory = Omit<DeepTheoryExpansion, keyof TheoryEncyclopediaSupplement>;

/**
 * Hand-authored graduate-seminar theoretical architectures for pivotal thinkers across
 * every era and conceptual strand. All remaining theorists receive a deeply individualized
 * synthesis built from their unique philosophical pillars, extended concepts, annotated
 * works, case studies, and intellectual lineages.
 */
const CURATED_DEEP_THEORY: Record<string, BaseDeepTheory> = {
  plato: {
    axioms: [
      {
        title: 'The Ontological Hierarchy of Being and Copy',
        statement:
          'Only the eternal, intelligible Form possesses full reality; sensory particulars are secondary imitations, and poetic or painterly images are copies of copies standing at a third remove from truth.',
        implication:
          'Literary representation can never be judged purely by surface vividness or emotional persuasiveness; every text must be interrogated for its epistemic distance from real knowledge.',
      },
      {
        title: 'The Psychic Division of Reason and Appetite',
        statement:
          'Mimetic poetry bypasses the rational faculty (logistikon) and feeds the grieving, appetitive, and passionate parts of the soul, training citizens to indulge emotions they would restrain in civic life.',
        implication:
          'Aesthetic pleasure is never politically or ethically neutral: dramatic identification actively restructures moral character and civic judgment.',
      },
      {
        title: 'Inspiration Without Epistemic Mastery',
        statement:
          'As argued in Ion, poets and rhapsodes do not compose through systematic craft (techne) or true knowledge (episteme), but through magnetic divine enthusiasm that cannot account for what it says.',
        implication:
          'Authorial prestige does not guarantee interpretive truth; the critic must distinguish lyrical authority from verifiable understanding.',
      },
      {
        title: 'Writing as an Ambivalent Pharmakon',
        statement:
          'In Phaedrus, the written text functions simultaneously as remedy and poison: it preserves speech across time yet detaches words from living dialectical cross-examination, repeating the same syllables when questioned.',
        implication:
          'Written literature is structurally orphan-like, vulnerable to drift, misreading, and ideological capture once severed from spoken philosophical dialogue.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Mimesis, Diegesis, and the Architecture of Illusion',
        body:
          'Plato inaugurates Western literary theory by distinguishing between diegesis (narrating events in the speaker’s own voice) and mimesis (impersonating another character’s voice, gesture, and affect). In Books II and III of The Republic, his concern is not merely that Homer tells false stories about quarreling gods, but that impersonation fractures the unity of the self: to perform base, cowardly, or deceptive characters repeatedly is to imprint their habits upon the soul. By Book X, this ethical critique hardens into a full metaphysical indictment via the famous allegory of the three beds—the Form of Bed crafted by God, the physical bed built by the carpenter, and the painted or poetic bed rendered by the imitator from a single perspective. Because mimesis reproduces only how an object appears from one angle rather than its functional essence, literature creates an illusion of omniscience while remaining epistemologically hollow.',
      },
      {
        heading: 'Authorship, Censorship, and the Civic Soul',
        body:
          'In Plato’s framework, the poet is neither an autonomous romantic genius nor an innocuous entertainer, but a rival educator competing with philosophy for custody of the polis. In fifth- and fourth-century Athens, Homeric epic and tragic theater served as the primary archive of theology, law, courage, and grief. Plato recognizes that rhythm, meter, and musical mode penetrate the psyche before rational reflection can intervene—hence his insistence that the state must audit myths, musical harmonies, and narrative meters. Yet Plato himself writes exquisite dramatic dialogues filled with myths (the Cave, the Charioteer, the Myth of Er), revealing an enduring paradox: he uses poetic form to stage the triumph of dialectical philosophy over unexamined poetry, challenging defenders of literature to mount a reasoned apology showing that art benefits both the soul and the commonwealth.',
      },
      {
        heading: 'From Platonic Metaphysics to Critical Method',
        body:
          'Plato’s larger dualism between the intelligible realm of immutable Forms and the mutable realm of sensory shadows engineers every move in his literary criticism. Whenever a Platonic critic approaches a text, the decisive question is never "How pleasing is this metaphor?" but "What ontology does this representation assume, what psychic faculties does it cultivate, and does it lead the listener toward the Good or trap them in spectral appearances?" This vertical axis—measuring signs against an ultimate ground of truth—established the template that Aristotle reformed, Kant aestheticized, Nietzsche inverted, Derrida deconstructed via the pharmakon, and Baudrillard exploded into simulation without an original.',
      },
    ],
    mechanisms: [
      {
        name: 'Ontological Remove Audit',
        formula: 'Textual Image -> Sensory Particular -> Intelligible Form (measure epistemic distance)',
        textualApplication:
          'Examine whether a literary scene trades on persuasive sensory surfaces (spectacle, rhetorical ornament, emotional pathos) while obscuring the ethical or conceptual reality it claims to depict.',
        blindSpot:
          'Treats fiction exclusively as a deficient mirror of pre-existing truth, underestimating art’s capacity to invent new cognitive models or illuminate particulars through metaphor.',
      },
      {
        name: 'Diegesis vs. Mimesis Split',
        formula: 'Direct Impersonation (mimetic absorption) vs. Framed Narration (critical distance)',
        textualApplication:
          'Track where a narrative shifts from third-person summary into unmediated dramatic voice, asking how direct impersonation pulls readers into uncritical identification with flawed speakers.',
        blindSpot:
          'Underestimates the ethical value of imaginative empathy and polyphonic perspective-taking later championed by Aristotle, Bakhtin, and Martha Nussbaum.',
      },
      {
        name: 'Psychic Faculty Mapping',
        formula: 'Rational (Logistikon) / Spirited (Thymoeides) / Appetitive (Epithymetikon)',
        textualApplication:
          'Diagnose which part of the audience’s psyche a work’s cadence, imagery, and plot resolution reward, and whether aesthetic pleasure strengthens or undermines self-governance.',
        blindSpot:
          'Presumes a strict hierarchy in which emotion must always subordinate to reason, neglecting how grief, wonder, and desire can themselves be forms of moral intelligence.',
      },
      {
        name: 'Elenctic Interrogation of the Written Text',
        formula: 'Question the Orphan Text -> Expose Silence / Contradiction -> Demand Account (Logos)',
        textualApplication:
          'Press an authoritative maxim or poetic trope with Socratic counter-examples to reveal where lyrical beauty masks conceptual inconsistency.',
        blindSpot:
          'Can flatten poetic ambiguity, irony, and symbolic richness into propositions that fail literal logical tests.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Transcendent intelligible Forms outside the text; language is meaningful only insofar as it points upward toward eternal truth.',
        contrast: 'Opposes Sophistic relativism and later poststructuralist theories of self-referential signifiers.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Derivative copy at a third remove from true Being; poetry imitates fleeting appearances rather than essence.',
        contrast: 'Directly countered by Aristotle’s claim that poetry grasps universal probabilities and by Baudrillard’s simulacra.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Divinely inspired vessel or deceptive shadow-maker lacking genuine craft knowledge (techne) of the subjects depicted.',
        contrast: 'Anticipates critiques of authorial sovereignty while opposing Romantic exaltation of creative genius.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Vulnerable civic soul shaped by rhythm and imitation, requiring philosophical guardianship and dialectical vigilance.',
        contrast: 'Contrasts with Barthesian liberated readership and Iser’s active co-creator of meaning.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Morally perilous unless strictly disciplined into hymns to the gods and encomia of virtuous citizens serving the just polis.',
        contrast: 'Challenged by aesthetic autonomy (Kant, Wilde) and Aristotle’s therapeutic katharsis.',
      },
    ],
  },

  aristotle: {
    axioms: [
      {
        title: 'Mimesis as Cognitive Action, Not Passive Copying',
        statement:
          'Imitation is an innate human mode of learning; poetry does not mirror inert objects but represents human action (praxis) arranged into an intelligible causal structure.',
        implication:
          'Literary analysis begins with structural engineering—how plot events generate necessity and probability—rather than comparing images to transcendent Forms.',
      },
      {
        title: 'The Primacy of Plot (Mythos) as the Soul of Tragedy',
        statement:
          'Plot—the structured arrangement of incidents with beginning, middle, and end—is the governing principle of narrative art, subordinating character, diction, thought, spectacle, and melody.',
        implication:
          'A critic must first reconstruct the causal engine linking reversal (peripeteia) and recognition (anagnorisis) before interpreting isolated speeches or psychological portraits.',
      },
      {
        title: 'Poetry as More Philosophical Than History',
        statement:
          'Whereas history records the contingent particulars of what actually happened, poetry articulates universal patterns of what a certain kind of person will probably or necessarily do.',
        implication:
          'Fiction earns philosophical dignity precisely because it abstracts structural laws of human conduct out of messy historical contingency.',
      },
      {
        title: 'Katharsis as Emotional Clarification and Calibration',
        statement:
          'Tragedy arouses pity (eleos) and fear (phobos) through tightly plotted error (hamartia) in order to accomplish the clarification, purging, or ethical refinement (katharsis) of those very emotions.',
        implication:
          'Rather than corrupting the soul as Plato feared, aesthetic emotion trains moral perception and restores psychic equilibrium.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Hylomorphic Form and the Craft of Plot Construction',
        body:
          'Aristotle rescues literature from Plato’s banishment by replacing transcendent Forms with immanent hylomorphism: form does not float above matter in a separate heaven, but organizes living beings and artworks from within. Just as a biologist studies an organism’s anatomy and telos (purpose), the Poetics treats tragedy and epic as species with observable internal laws. Plot (mythos) operates as the animating soul of the work, unifying disparate actions into a single causal arc where removing or transposing any episode disrupts the whole. Through the double hinge of peripeteia (a reversal in which an action produces the exact opposite of its intended effect) and anagnorisis (a sudden passage from ignorance to knowledge), complex plots bind cognitive insight directly to emotional intensity.',
      },
      {
        heading: 'Hamartia, Character, and the Ethics of Audience Response',
        body:
          'Aristotle anchors tragic pleasure in a precise calibration of moral sympathy. If a flawless saint falls into ruin, the audience feels mere outrage; if a pure villain falls, the audience feels simple satisfaction; neither arouses pity and fear. Tragedy requires a figure "like ourselves" who falls not through depravity but through hamartia—an intellectual miscalculation, blind spot, or tragic error of judgment. Pity is elicited by undeserved misfortune, while fear arises because we recognize our own vulnerability in the protagonist’s finite knowledge. In this way, the audience is neither seduced into irrational frenzy nor detached in clinical apathy: spectators experience emotionally charged ethical learning.',
      },
      {
        heading: 'From Empirical Metaphysics to Structural Formalism',
        body:
          'Because Aristotle’s broader philosophy relies on classification, fourfold causality (material, formal, efficient, final), and empirical observation of flourishing (eudaimonia), his literary theory inaugurates both genre criticism and structural narratology. By separating poetic craft from direct moralizing—insisting that a poetic error in zoology differs from a structural error in plot—he grants literature a bounded aesthetic autonomy while keeping it deeply woven into civic ethics. Over two millennia later, Russian Formalists, Chicago Neo-Aristotelians, French narratologists like Genette, and ethical critics like Martha Nussbaum all continue to debate and revise the structural vocabulary forged in the Poetics.',
      },
    ],
    mechanisms: [
      {
        name: 'Causal Necessity vs. Episodic Sequence Test',
        formula: 'Propter hoc ("because of this") vs. Post hoc ("merely after this")',
        textualApplication:
          'Audit every turn in a narrative to verify whether scenes follow by causal probability or by arbitrary coincidence, locating the structural seam where tension builds or collapses.',
        blindSpot:
          'Privileges tightly unified classical plotting over modernist stream-of-consciousness, picaresque drift, or postmodern anti-narrative.',
      },
      {
        name: 'Peripeteia–Anagnorisis Convergence Mapping',
        formula: 'Intended Action -> Ironized Reversal -> Sudden Recognition -> Ethical Restructuring',
        textualApplication:
          'Pinpoint the exact textual moment where a protagonist’s attempt to avert disaster triggers the disaster itself and forces a devastating shift from ignorance to insight.',
        blindSpot:
          'Fits tragedy and detective fiction cleanly, yet struggles with lyrical, cyclical, or deliberately unresolved contemporary narratives.',
      },
      {
        name: 'Hamartia & Ethos Calibration',
        formula: 'Character Habit (Ethos) + Epistemic Blind Spot (Hamartia) -> Pity & Fear',
        textualApplication:
          'Analyze how a protagonist’s virtues and blind spots intersect so that catastrophe feels both shockingly contingent and retroactively inevitable.',
        blindSpot:
          'Can individualize structural or systemic injustice into personal tragic error when applied uncritically to political literature.',
      },
      {
        name: 'Six-Element Formal Decomposition',
        formula: 'Mythos > Ethos > Dianoia (Thought) > Lexis (Diction) > Melos > Opsis (Spectacle)',
        textualApplication:
          'Dissect a play, novel, or film across all six Aristotelian strata to test whether visual spectacle or ornamental diction is compensating for weak structural causality.',
        blindSpot:
          'Subordinates visuality, soundscape, and material medium to narrative plot, an inversion directly challenged by McLuhan and Hayles.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Immanent within the artwork’s organic formal unity and causal plot architecture.',
        contrast: 'Rejects Plato’s transcendent realm of Forms and anticipates formalist close reading.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Probable and universal reconstruction of human action—more philosophical than empirical chronology.',
        contrast: 'Reframes Platonic mimesis from deceptive shadow into structured cognitive modeling.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Skilled craftsperson (poietes = maker) exercising teachable structural techne over plot and metaphor.',
        contrast: 'Demystifies Plato’s "possessed" bard while retaining intentional architectural mastery.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Cognitively and emotionally engaged witness whose pity and fear undergo ethical clarification (katharsis).',
        contrast: 'Opposes both Platonic moral panic and Brechtian anti-cathartic alienation.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Generates intellectual pleasure through recognition and refines civic emotional intelligence.',
        contrast: 'Bridges aesthetic delight and ethical education without reducing art to didactic propaganda.',
      },
    ],
  },

  kant: {
    axioms: [
      {
        title: 'Disinterestedness of Pure Aesthetic Judgment',
        statement:
          'A judgment of taste ("this is beautiful") is strictly disinterested: it takes pleasure in the pure form of a representation without desiring to possess, consume, or instrumentally use the object.',
        implication:
          'Literary value cannot be collapsed into moral propaganda, economic utility, or sensual appetite; aesthetic experience opens a distinct, autonomous sphere of freedom.',
      },
      {
        title: 'Purposiveness Without a Purpose',
        statement:
          'A work of beauty exhibits internal formal coherence and intentional design (Zweckmäßigkeit) without subordinating itself to any external utilitarian goal or determinate conceptual rule.',
        implication:
          'Criticism attends to the intricate interplay of formal patterning that invites endless reflection rather than extracting a single paraphrasable "message."',
      },
      {
        title: 'Free Play of Imagination and Understanding',
        statement:
          'In aesthetic pleasure, the imagination’s creative synthesis harmonizes freely with the understanding’s lawfulness without locking the artwork under a rigid logical concept, generating subjective universality.',
        implication:
          'Because every human shares these cognitive faculties, aesthetic claims rightly appeal to a "sensus communis" even though no logical proof can compel agreement.',
      },
      {
        title: 'The Sublime as Supersensible Transcendence',
        statement:
          'Whereas beauty calms through bounded form, the sublime erupts where magnitude or natural power overwhelms sensory imagination, paradoxically awakening reason’s consciousness of its own infinite moral dignity.',
        implication:
          'Extreme formal rupture, vastness, and terror in literature are not aesthetic failures; they stage the mind discovering its independence from mere nature.',
      },
    ],
    treatiseSections: [
      {
        heading: 'The Critique of Judgment and the Birth of Aesthetic Autonomy',
        body:
          'Before Kant, literary art was continually drafted into service by external masters: moral instruction (Horace, Johnson), metaphysical truth (Plato), or emotional persuasion (rhetoric). In the Critique of Judgment (1790), Kant builds the crucial bridge between his first Critique (deterministic nature governed by understanding) and his second Critique (moral freedom governed by practical reason). Taste becomes the mediating faculty: when we encounter a poem or painting, our cognitive powers enter a "free play" unchained from both empirical appetite and strict conceptual subsumption. By defining beauty through four famous moments—disinterested quality, universal quantity without concepts, purposiveness without purpose, and exemplary necessity—Kant establishes the philosophical charter of modern aesthetic autonomy.',
      },
      {
        heading: 'Genius, Aesthetic Ideas, and the Inexhaustibility of Metaphor',
        body:
          'Kant rescues artistic creation from mechanical rule-following through his theory of genius: the innate talent through which "nature gives the rule to art." Fine art cannot be produced by memorizing classical handbooks; instead, genius invents "aesthetic ideas"—presentations of the imagination that provoke far more thought than any single determinate concept or literal paraphrase can ever exhaust. A poetic metaphor therefore works as a cognitive catalyst, expanding the mind beyond empirical boundaries toward ideas of reason (infinity, eternity, moral freedom) without pretending to deliver dogmatic metaphysics. The reader, in turn, is invited into reflective rather than determinant judgment, actively searching for unstated harmonies.',
      },
      {
        heading: 'From Transcendental Idealism to Formalism and Its Discontents',
        body:
          'Kant’s transcendental turn—asking not what things are in themselves, but what conditions of the human subject make experience and judgment possible—revolutionized literary theory. Romanticism seized his sublime and his doctrine of genius; New Criticism and Russian Formalism inherited his insistence on autonomous formal coherence; Adorno radicalized his "purposiveness without purpose" into art’s refusal of capitalist commodification. Yet Kant’s claim of universal, disinterested taste also became the prime target of twentieth-century sociology and ideology critique: Pierre Bourdieu, Marxists, and feminist theorists exposed how "disinterested" taste frequently conceals class privilege, gendered exclusion, and historical power.',
      },
    ],
    mechanisms: [
      {
        name: 'Reflective vs. Determinant Judgment Analysis',
        formula: 'Particular Textual Form -> Open Search for Unstated Principle (never pre-stamped rule)',
        textualApplication:
          'Read a dense poem by resisting immediate ideological or biographical labeling; trace how its formal patterns generate "aesthetic ideas" that outstrip any single conceptual paraphrase.',
        blindSpot:
          'Can insulate literature from urgent material, political, and historical struggles by treating form as floating above social conflict.',
      },
      {
        name: 'Mathematical & Dynamical Sublime Diagnosis',
        formula: 'Sensory Overwhelm (Vastness / Terror) -> Imaginative Breakdown -> Rational Elevation',
        textualApplication:
          'Locate moments in Romantic, Gothic, or ecological texts where scale or catastrophe shatters comprehension, then examine how the speaker’s consciousness reasserts—or fails to reassert—moral agency.',
        blindSpot:
          'Historically coded the sublime as masculine heroic mastery while relegating the "beautiful" to diminutive, domesticated femininity.',
      },
      {
        name: 'Disinterestedness & Commodity Audit',
        formula: 'Formal Contemplation vs. Appetitive Consumption or Didactic Propaganda',
        textualApplication:
          'Distinguish passages where a work manipulates readers toward immediate sentimental compliance from moments where formal restraint opens space for autonomous reflection.',
        blindSpot:
          'Risks dismissing explicitly activist, abolitionist, or anticolonial literatures whose political urgency refuses cool detachment.',
      },
      {
        name: 'Sensus Communis Universalizability Test',
        formula: 'Singular Subjective Pleasure -> Appeal to Shared Human Communicability',
        textualApplication:
          'Examine how a text’s rhetorical structure implicitly constructs an ideal community of judges—and ask whose cultural sensibilities are silently excluded from that "universal" public.',
        blindSpot:
          'Universal claims of taste often mask Eurocentric or bourgeois norms under the banner of neutral humanity.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'In the reflective harmony between the artwork’s purposive form and the universal structure of human faculties.',
        contrast: 'Avoids both naive empirical realism (Hume) and dogmatic objective rules (Neoclassicism).',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Art does not copy things-in-themselves; it presents aesthetic ideas that bridge sensory appearance and moral freedom.',
        contrast: 'Replaces Platonic copying with transcendental mediation.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Exemplary genius through whom nature gives original, non-mechanical rules to art.',
        contrast: 'Breaks with Aristotelian craft handbooks while remaining disciplined by taste and communicability.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Disinterested, reflective judge participating in a communicable sensus communis.',
        contrast: 'Challenged by Marxist ideology critique, Bourdieu’s sociology of taste, and Felski’s passionate attachment.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Purposiveness without external purpose: symbolizes morality and exercises human freedom without preaching.',
        contrast: 'Opposes utilitarian didacticism (Tolstoy, Johnson) while inspiring Adorno’s negative aesthetics.',
      },
    ],
  },

  hegel: {
    axioms: [
      {
        title: 'Art as the Sensuous Shining of the Idea',
        statement:
          'Beauty is not a subjective feeling alone, but the sensuous appearance (das sinnliche Scheinen) of Absolute Spirit coming to self-consciousness through material form.',
        implication:
          'Every literary style, meter, and genre encodes a specific historical stage in humanity’s evolving understanding of freedom and reality.',
      },
      {
        title: 'Dialectical Contradiction as the Engine of Form',
        statement:
          'History and narrative advance not through smooth accumulation, but through determinate negation—the collision of partial truths whose tension is canceled, preserved, and elevated (Aufhebung).',
        implication:
          'Authentic tragedy is never simple good versus evil, but the collision of two genuinely justified ethical powers (as in Antigone’s clash of family and state).',
      },
      {
        title: 'The Three Historical Forms of Art',
        statement:
          'Spirit unfolds through Symbolic art (matter overwhelms meaning), Classical art (perfect equilibrium of Greek form and idea), and Romantic art (inward subjectivity bursts outward form).',
        implication:
          'Modern literature’s irony, fragmentation, and psychological interiority are not decadence, but the necessary consequence of Spirit outgrowing classical sculptural harmony.',
      },
      {
        title: 'The End of Art as Supreme Vehicle of Truth',
        statement:
          'In modernity, reflective philosophy surpasses sensuous art as the highest mode of self-knowledge; art persists, but it now invites philosophical criticism rather than unreflective religious veneration.',
        implication:
          'Literary criticism is no longer optional commentary—it becomes the essential historical partner of modern art.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Historicizing Aesthetics: Spirit, Genre, and Dialectical Form',
        body:
          'Hegel shatters Kant’s timeless, formalist aesthetics by injecting history directly into the marrow of artistic form. For Hegel, a literary genre is never an arbitrary container you can swap at will: the Homeric epic requires a heroic world where individual agency and collective destiny have not yet split apart; modern prose fiction—the novel, which Hegel memorably calls the "modern bourgeois epic"—arises precisely when the prosaic machinery of civil society, law, and bureaucracy collides with the poetry of the individual heart. Form and content are therefore dialectically inseparable: defective content produces strained form, and every transformation in literary style registers a deeper mutation in collective self-consciousness.',
      },
      {
        heading: 'Collision, Recognition, and the Architecture of Tragedy',
        body:
          'Hegel’s reading of Sophocles’ Antigone remains one of the most influential analyses in Western literary criticism. Rejecting simplistic moralizing, Hegel insists that both Antigone (championing divine kinship law) and Creon (defending civic state law) embody legitimate ethical substance—and both commit tragic error by treating their half-truth as absolute. Through catastrophe, each one-sidedness shatters, reconciling the divided ethical order at a higher plane. Meanwhile, his Phenomenology of Spirit supplies the Master–Slave (Lordship and Bondage) dialectic, proving that self-consciousness exists only through mutual recognition—a conceptual engine later revolutionized by Marx, Kojève, Beauvoir, Fanon, and Judith Butler to analyze class, gender, and colonial domination.',
      },
      {
        heading: 'From Absolute Idealism to Materialist and Postcolonial Critique',
        body:
          'Because Hegel insists that truth is "the whole" unfolding across time through contradiction, his system laid the bedrock for virtually every historical school of literary theory. Lukács adopted Hegel’s epic-to-novel arc to diagnose capitalist alienation; Marx inverted Hegel’s Spirit into material modes of production; Adorno rejected Hegel’s final harmonious synthesis in favor of "negative dialectics"; and Derrida interrogated Aufhebung as Western metaphysics’ master machine for digesting difference into sameness. Even thinkers who violently reject Hegelian totality still think with and against his dialectical grammar.',
      },
    ],
    mechanisms: [
      {
        name: 'Ethical Collision (Kollision) Analysis',
        formula: 'Legitimate Power A vs. Legitimate Power B -> Mutual One-Sidedness -> Dialectical Resolution',
        textualApplication:
          'Refuse hero-versus-villain binaries in tragic or political texts; reconstruct the strongest ethical justification behind both warring positions to uncover the deeper historical contradiction.',
        blindSpot:
          'Can falsely symmetrize radical power asymmetries—such as enslaver and enslaved—where one side holds no legitimate moral claim.',
      },
      {
        name: 'Genre-as-Historical-World Mapping',
        formula: 'Social Totality (Heroic / Bourgeois / Alienated) <-> Literary Form (Epic / Novel / Lyric)',
        textualApplication:
          'Ask why a particular historical moment demands a specific narrative structure (e.g., realist novel vs. fragmented lyric) to mediate between individual freedom and social institutions.',
        blindSpot:
          'Risk of Eurocentric teleology that ranks non-Western or ancient symbolic forms as merely "preparatory" stages.',
      },
      {
        name: 'Master–Slave Recognition Circuit',
        formula: 'Domination -> Dependent Master / Laboring Subject -> Reversal of Self-Consciousness',
        textualApplication:
          'Trace how apparently dominant characters depend psychologically and materially on the gaze and labor of the subordinates they dehumanize.',
        blindSpot:
          'As Fanon demonstrated, colonial racial hierarchies often block reciprocal recognition altogether rather than naturally flipping into liberation.',
      },
      {
        name: 'Determinate Negation Tracking',
        formula: 'Initial Claim -> Internal Self-Contradiction -> Preserved-and-Transformed Insight (Aufhebung)',
        textualApplication:
          'Follow how a novel’s protagonist sheds illusions step by step, showing how each failed worldview leaves a necessary residue inside the next stage of maturity.',
        blindSpot:
          'Tends to force open-ended ambiguity or unresolved trauma into neat teleological closure.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Historical and dialectical: meaning emerges where sensuous form embodies evolving collective Spirit.',
        contrast: 'Rejects both ahistorical Kantian formalism and purely private Romantic subjectivism.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Art reveals the rational essence of historical reality more clearly than raw empirical confusion.',
        contrast: 'Reverses Plato’s exile of art while subordinating art’s sensuous truth to conceptual philosophy.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Conduit of epochal Spirit whose individual genius succeeds when attuned to historical necessity.',
        contrast: 'Tempers Romantic individualism with historical collectivism.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Reflective philosophical interpreter tasked with translating sensuous beauty into conceptual comprehension.',
        contrast: 'Marks the modern shift from ritual immersion to institutional literary criticism.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Articulates humanity’s deepest cultural self-understanding across historical epochs.',
        contrast: 'Opposes purely ornamental "art for art’s sake" (Wilde, Pater) as historically weightless.',
      },
    ],
  },

  marx: {
    axioms: [
      {
        title: 'Social Being Determines Consciousness',
        statement:
          'It is not abstract consciousness that produces material life, but concrete social relations of production—who owns, labors, and extracts surplus—that shape law, philosophy, and literature.',
        implication:
          'No literary text floats in an ethereal realm of timeless ideas; every work bears the structural imprint of its economic epoch and class contradictions.',
      },
      {
        title: 'Ideology as Inverted Representation (Camera Obscura)',
        statement:
          'Ruling-class ideas present historically contingent hierarchies as natural, eternal, and universal truths, inverting material reality like an optical camera obscura.',
        implication:
          'Literary criticism must read both what a text explicitly declares and what its narrative closures, silences, and "common sense" work hard to naturalize.',
      },
      {
        title: 'Commodity Fetishism and Reification',
        statement:
          'Under capitalism, living social relations between human laborers appear as ghostly, autonomous relations between exchangeable objects—a mystification that penetrates language and perception itself.',
        implication:
          'Critics examine how plots, metaphors, and character psychology either mystify labor into magic objects or expose the hidden human suffering embedded inside wealth.',
      },
      {
        title: 'Uneven Development of Art and Material Base',
        statement:
          'Artistic flourishing does not mechanically mirror economic progress; older works like Greek epic retain enduring aesthetic force because they mediate lost historical forms of social wholeness.',
        implication:
          'Sophisticated Marxist criticism rejects crude economic determinism, attending closely to relative formal autonomy and ideological tension within texts.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Base, Superstructure, and the Ideological Work of Narrative',
        body:
          'Marx never authored a systematic treatise on poetics, yet his historical materialism permanently transformed how critics read literature. Rather than treating novels, plays, and poems as pure expressions of individual genius, Marxist theory situates them within the contested superstructure anchored to a society’s material mode of production. Ideology here is not simply a deliberate lie told by cynical elites; it is the lived imaginary grid through which people experience their actual conditions of existence. A Victorian marriage plot, for example, does ideological work when it resolves structural class antagonism through a lucky inheritance or romantic union—offering an imaginary aesthetic resolution to a real material contradiction that society cannot solve.',
      },
      {
        heading: 'Alienation, Labor, and the Materiality of Authorship',
        body:
          'From the 1844 Manuscripts through Capital, Marx diagnoses how industrial capitalism estranges workers from their product, their creative activity, their species-being, and one another. This framework radically reframes both literary representation and the author’s own position. The writer is no longer a disembodied prophet, but a cultural producer operating inside publishing markets, copyright regimes, patronage networks, and class loyalties. Crucially, Marx and Engels admired Honoré de Balzac—an outspoken royalist—precisely because his relentless realist attention to money, debt, and aristocratic decay revealed the inner truth of bourgeois capitalism far more sharply than his explicit political opinions intended. Textual form can therefore outsmart authorial ideology.',
      },
      {
        heading: 'From Historical Materialism to Symptomatic Reading',
        body:
          'Marx’s analytical method in Capital—peeling back the smooth, glowing surface of the commodity to uncover the hidden abode of production—became the prototype for twentieth-century "symptomatic reading" (Lukács, Benjamin, Adorno, Althusser, Jameson). A Marxist critic treats formal ruptures, unexplained debts, marginalized servants, and sudden shifts in genre not as artistic accidents, but as fault lines where repressed class struggles break through the narrative surface. Even when contemporary postcritique (Felski, Latour) questions the "hermeneutics of suspicion," it is debating the monumental critical legacy Marx forged.',
      },
    ],
    mechanisms: [
      {
        name: 'Ideological Resolution Unmasking',
        formula: 'Real Material Contradiction -> Imaginary Narrative Closure (Marriage / Fate / Inheritance)',
        textualApplication:
          'Inspect a text’s ending to see whether a structural social conflict (poverty, empire, class exploitation) is magically patched over by private romance or individual moral reform.',
        blindSpot:
          'Can flatten genuine emotional or formal achievement by reducing every narrative resolution to mere ideological camouflage.',
      },
      {
        name: 'Commodity Fetishism & Hidden Labor Audit',
        formula: 'Glittering Textual Object -> Trace Erased Labor & Extraction Relations Behind It',
        textualApplication:
          'Follow the money, estates, luxuries, and unnamed domestic or colonial laborers hovering at the margins of a novel to reconstruct the economic engine sustaining the protagonists.',
        blindSpot:
          'If applied narrowly around class alone, can under-read gender, race, and ecological relations unless integrated with intersectional and postcolonial critique.',
      },
      {
        name: 'Form-Against-Author-Ideology Reading',
        formula: 'Explicit Authorial Politics vs. Immanent Realist / Formal Exposure',
        textualApplication:
          'Test where a writer’s meticulous depiction of social life inadvertently exposes the cruelty or fragility of the very social order the author consciously endorses.',
        blindSpot:
          'Historically favored nineteenth-century realism (Lukács) at the expense of experimental modernism and speculative genres.',
      },
      {
        name: 'Reification & Estrangement Tracking',
        formula: 'Living Human Relations -> Turned into Exchangeable Things / Quantified Metrics',
        textualApplication:
          'Analyze metaphors that convert love, time, bodies, or artistic creativity into financial ledgers, machinery, or market transactions.',
        blindSpot:
          'May treat all institutional mediation as alienation, overlooking generative social structures and non-economic desires.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Anchored in historical class struggle and material social relations mediating literary form.',
        contrast: 'Overturns Hegelian idealism and rejects purely intrinsic, context-free formalism.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Literature simultaneously reflects, mystifies, and critically illuminates material social totality.',
        contrast: 'Transforms mimesis into ideological mediation rather than neutral mirroring.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Historically situated cultural producer whose form can exceed or contradict conscious class allegiance.',
        contrast: 'Dismantles Romantic myths of transcendent, market-free inspiration.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Critical demystifier decoding ideological illusions and reconnecting art to collective emancipation.',
        contrast: 'Opposes Kantian disinterested spectatorship as bourgeois detachment.',
      },
      {
        axis: 'Function of Literature',
        stance: 'A contested ideological battleground capable of both naturalizing domination and awakening revolutionary consciousness.',
        contrast: 'Challenges aesthetic autonomy while resisting crude utilitarian reduction.',
      },
    ],
  },

  nietzsche: {
    axioms: [
      {
        title: 'Truth as a Mobile Army of Forgotten Metaphors',
        statement:
          'What societies honor as objective "truth" is an anthropocentric web of metaphors, metonymies, and illusions whose figurative origins have simply worn smooth through habit and social utility.',
        implication:
          'Philosophy and science are themselves genres of rhetoric; literary analysis of trope and figure becomes the master key to dismantling metaphysical dogmas.',
      },
      {
        title: 'Perspectivism Against the "View from Nowhere"',
        statement:
          'There are no bare, interpretation-free facts—only interpretations generated by embodied drives, affects, and wills to power; fuller objectivity comes from multiplying perspectives, not erasing them.',
        implication:
          'Reading never uncovers a single final meaning buried under the text; every reading is an active, interested force-field.',
      },
      {
        title: 'The Apollonian–Dionysian Aesthetic Tension',
        statement:
          'Great art springs from the volatile marriage of Apollonian dream-form (clarity, individuation, measure) and Dionysian intoxication (ecstatic dissolution of boundaries and tragic affirmation of suffering).',
        implication:
          'Rationalist criticism that demands neat moral lessons suffocates tragic vitality by severing aesthetic form from visceral, pre-rational force.',
      },
      {
        title: 'Genealogy as Anti-Origin Critique',
        statement:
          'Moral and aesthetic values do not descend from eternal heaven; they emerge from bloody historical struggles, reversals of rank, and psychological ressentiment.',
        implication:
          'To analyze a concept in literature—such as "guilt," "virtue," or "nature"—is to trace whose power it serves and what rival instincts it suppresses.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Pan-Rhetorical Language and the Collapse of Literal Truth',
        body:
          'In his explosive 1873 essay On Truth and Lies in a Nonmoral Sense, Nietzsche performs a linguistic coup that directly inaugurates twentieth-century poststructuralism. Every concept, he argues, is born through a double leap of metaphor: a nerve stimulus is translated into an image, an image into a vocal sound, and countless utterly unique leaves are forcibly flattened into the single concept "leaf." Truth is therefore not correspondence with things-in-themselves, but coins that have lost their embossed faces and now circulate merely as blank metal. By inverting Plato’s ancient verdict—insisting that art is "worth more than truth" because art candidly affirms illusion rather than disguising its fictions as eternal dogma—Nietzsche turns literary rhetoric from ornament into the very fabric of thought.',
      },
      {
        heading: 'Style, Masks, and the Anti-Systematic Author',
        body:
          'Nietzsche’s literary theory is inseparable from his radical formal experimentation: aphorisms, parables, polemics, songs, and shifting philosophical masks. Because every prose style embodies an underlying physiological rhythm and hierarchy of drives, he treats grammar itself as a stealth metaphysician ("I am afraid we are not rid of God because we still have faith in grammar"). The subject–predicate structure tricks us into inventing a phantom "doer" behind every deed—a linguistic illusion that generates guilt, fixed identity, and authoritarian authorship. Reading Nietzscheanly means listening to tone, tempo, irony, and rhetorical ambush rather than hunting for solemn doctrinal consistency.',
      },
      {
        heading: 'From Genealogical Hammer to Foucault and Derrida',
        body:
          'Nietzsche’s twin legacies—genealogy and rhetorical deconstruction—split into the two dominant wings of late-twentieth-century theory. Michel Foucault forged Nietzschean genealogy into historical analyses of madness, prisons, and sexuality, showing how regimes of "truth" are engineered by power. Jacques Derrida and Paul de Man extended Nietzsche’s assault on literal versus figurative language into deconstruction, proving that philosophical treatises inevitably unravel through their own metaphors. Across both wings, Nietzsche remains the supreme patron saint of suspicion toward timeless canons, comforting morals, and sovereign egos.',
      },
    ],
    mechanisms: [
      {
        name: 'Metaphorical Fossil Excavation',
        formula: 'Dead "Literal" Concept -> Uncover Buried Sensory Metaphor -> Expose Hidden Value Hierarchy',
        textualApplication:
          'Take an ostensibly neutral term in a text ("debt," "purity," "order," "nature") and reactivate its forgotten bodily or economic metaphor to expose the concealed power claim inside it.',
        blindSpot:
          'Can slide into corrosive skepticism that struggles to distinguish liberatory truth-telling from cynical propaganda.',
      },
      {
        name: 'Genealogical Value Inversion',
        formula: 'Universal Moral Claim -> Ask "Who Speaks?" -> Diagnose Drive, Rank, or Ressentiment',
        textualApplication:
          'Interrogate self-effacing or pious narrators not on their stated virtues, but on the subtle vengeance, envy, or hunger for moral dominance animating their rhetoric.',
        blindSpot:
          'Risks pathologizing genuine solidarity, compassion, and justice struggles by reflexively labeling them "slave morality."',
      },
      {
        name: 'Apollonian / Dionysian Force Mapping',
        formula: 'Bounded Illusion & Measure (Apollo) <-> Ecstatic Rupture & Abyss (Dionysus)',
        textualApplication:
          'Chart where a text’s pristine formal symmetry holds back—and barely contains—chaotic desire, mortality, or rhythmic excess.',
        blindSpot:
          'Tends to romanticize heroic aesthetic intensity while remaining indifferent to everyday civic or domestic ethics.',
      },
      {
        name: 'Grammar-as-Metaphysics Critique',
        formula: 'Subject–Verb Syntax ("Lightning flashes") -> Phantom "Doer" Invented Behind Deed',
        textualApplication:
          'Inspect how a text’s pronouns and syntactic agency fabricate stable, guilty, or sovereign selves out of fluid flows of action and affect.',
        blindSpot:
          'Dissolving agency entirely can make accountability for real historical harm harder to articulate.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Active interpretation forged by competing perspectives and wills to power—never a fixed essence inside the text.',
        contrast: 'Destroys Platonic transcendent Forms, philological positivism, and stable authorial intention.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Reality is flux without pre-given order; art and metaphor heroically construct habitable horizons of value.',
        contrast: 'Inverts Plato by celebrating creative illusion as life-affirming.',
      },
      {
        axis: 'Status of the Author',
        stance: 'A multiplicity of competing drives and stylizing masks rather than a unified Cartesian ego.',
        contrast: 'Paves the direct path to Barthes’s "Death of the Author" and Foucault’s author-function.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Ruminative, courageous "philologist of slow reading" who interprets actively and tests values with a hammer.',
        contrast: 'Rejects passive sentimental consumption and dogmatic moralistic reading.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Renders existence aesthetically bearable and affirms life—including suffering—without metaphysical crutches.',
        contrast: 'Directly opposes both Aristotelian moral moderation and Tolstoy’s Christian didacticism.',
      },
    ],
  },

  freud: {
    axioms: [
      {
        title: 'The Split Subject and the Unconscious',
        statement:
          'The conscious ego is not master in its own house: repressed wishes, primal traumas, and forbidden drives operate dynamically beneath awareness, constantly returning in disguised symptomatic forms.',
        implication:
          'A literary text always says more—and other—than its author consciously intended; slips, repetitions, and inexplicable dread are prime interpretive evidence.',
      },
      {
        title: 'Dream-Work as Rhetorical Grammar',
        statement:
          'The unconscious transforms forbidden latent thoughts into acceptable manifest images via condensation (overdetermination), displacement (shifting emotional charge), and secondary revision.',
        implication:
          'Freud’s dream-work maps directly onto poetic figure—metaphor (condensation) and metonymy (displacement)—turning literary analysis into rigorous decryption of psychic syntax.',
      },
      {
        title: 'The Uncanny (Das Unheimliche) as the Return of the Familiar',
        statement:
          'Uncanny dread erupts not from the purely alien, but from what was once intimately familiar (heimlich) and subsequently repressed, returning through doubles, automata, and eerie repetition.',
        implication:
          'Gothic, fantastic, and realist texts generate haunting power precisely by destabilizing the border between home and strangeness, living and mechanical.',
      },
      {
        title: 'Literature as Sublimated Wish-Fulfillment and Repetition Compulsion',
        statement:
          'Creative writing reshapes private phantasy through aesthetic "fore-pleasure" so audiences can enjoy forbidden desires without guilt—yet later Freud adds the death drive (Thanatos), explaining why narratives obsessively replay trauma.',
        implication:
          'Plot itself operates as an economy of tension, detour, and return to quiescence—a structural insight Peter Brooks later forged into psychoanalytic narratology.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Latent Meaning, Manifest Text, and the Mechanics of Dream-Work',
        body:
          'Sigmund Freud permanently altered literary criticism by treating texts as psychic compromise-formations rather than transparent vessels of conscious craft. In The Interpretation of Dreams (1899), he demonstrated that dreams are neither random noise nor divine prophecies, but tightly encoded rebuses structured by censorship. Every element in a dream—and by extension, every overdetermined motif in a poem or novel—can carry multiple converging emotional currents (condensation) or divert forbidden anxiety onto a seemingly trivial prop (displacement). Crucially, Freud’s method is deeply textual: like a meticulous philologist, the analyst attends to puns, verbal slips, marginal details, and narrative gaps rather than imposing sweeping clichés.',
      },
      {
        heading: 'Oedipal Dynamics, Authorship, and the Economics of Pleasure',
        body:
          'Freud’s famous claim that Sophocles’ Oedipus Rex and Shakespeare’s Hamlet grip audiences across millennia because they dramatize universal infantile desires and ambivalences toward parental authority sparked a century of intense debate. In Creative Writers and Day-Dreaming (1908), Freud compares the novelist to a child at play, arguing that literary technique acts as an "incentive bonus" (fore-pleasure) lowering our defenses so deeper repressed phantasies can discharge safely. Yet after World War I, observing shell-shocked soldiers reliving battlefield horrors in nightmares, Freud revised his pleasure principle in Beyond the Pleasure Principle (1920): narratives are equally driven by the compulsion to repeat unmastered trauma, binding overwhelming shock into repeatable symbolic form.',
      },
      {
        heading: 'From Clinical Psychoanalysis to Structural and Feminist Theory',
        body:
          'Early psychoanalytic criticism sometimes fell into reductive "psychobiography," diagnosing authors as neurotics from textual symptoms. The enduring power of Freudian literary theory emerged when later theorists shifted focus from the author’s couch to textual dynamics and reader desire: Jacques Lacan fused Freudian dream-work with Saussurean linguistics; Harold Bloom mapped poetic influence as Oedipal anxiety; Laura Mulvey and Juliet Mitchell turned psychoanalytic concepts against patriarchal visual and narrative pleasure; and Eve Kosofsky Sedgwick and Judith Butler mined Freud’s own insights into melancholia and polymorphic desire to dismantle rigid gender binaries.',
      },
    ],
    mechanisms: [
      {
        name: 'Manifest vs. Latent Subtext Decryption',
        formula: 'Surface Plot (Manifest) -> Track Condensation, Displacement & Gaps -> Repressed Conflict (Latent)',
        textualApplication:
          'Notice where a character’s emotional reaction seems wildly disproportionate to the apparent trigger—this excess signals a displaced psychic conflict operating beneath the plot.',
        blindSpot:
          'Risks ignoring historical, socioeconomic, or conscious artistic irony by forcing every textual detail into universalized family dramas.',
      },
      {
        name: 'Uncanny (Unheimlich) Boundary Audit',
        formula: 'Domestic Familiarity -> Repression -> Return via Doubles, Automata, or Repetition',
        textualApplication:
          'Analyze mirrors, doppelgängers, haunted houses, and eerie coincidences to expose what foundational identity boundary the narrative struggles to keep repressed.',
        blindSpot:
          'Can universalize culturally specific fears into ahistorical archetypes unless grounded in the text’s social world.',
      },
      {
        name: 'Compulsion to Repeat & Plot Detour Mapping',
        formula: 'Initial Equilibrium -> Arousal / Desire -> Traumatic Loops -> Discharge / Ending',
        textualApplication:
          'Trace recurring motifs, failed escapes, and echoing scenes across a novel to see how narrative middle-sections bind unmastered tension before allowing closure.',
        blindSpot:
          'Over-emphasizes drive mechanics and closure, sometimes missing playful, collective, or non-teleological narrative pleasures.',
      },
      {
        name: 'Defense Mechanism & Symptom Profiling',
        formula: 'Projection / Denial / Screen Memory / Sublimation in Narrative Voice',
        textualApplication:
          'Examine an unreliable narrator’s obsessive denials ("I am not jealous," "She meant nothing to me") as classic Freudian negation (Verneinung) that confesses the repressed truth.',
        blindSpot:
          'Treats characters as if they were living clinical patients, potentially flattening their deliberate structural role within genre conventions.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Divided between manifest textual surface and unconscious latent desire encoded through condensation and displacement.',
        contrast: 'Shatters intentionalist criticism and transparent rationalist hermeneutics.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Literature mediates psychic reality—phantasy, trauma, and wish-fulfillment—which obeys laws distinct from empirical fact.',
        contrast: 'Shifts realism from external social documentation to internal psychic truth.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Decentered subject whose conscious intentions are constantly shadowed and outwitted by unconscious drives.',
        contrast: 'Overturns Enlightenment autonomous reason and Victorian moral authorship.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Both seduced participant experiencing sublimated wish-fulfillment and analytic detective decoding textual symptoms.',
        contrast: 'Replaces Kantian disinterested contemplation with libidinal investment.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Offers socially sanctioned sublimation, cathartic play, and symbolic binding of unmastered trauma.',
        contrast: 'Challenges purely didactic ethics while affirming art’s profound psychological necessity.',
      },
    ],
  },

  saussure: {
    axioms: [
      {
        title: 'The Arbitrariness of the Linguistic Sign',
        statement:
          'The bond uniting the sound-image (signifier) and the mental concept (signified) is radically unmotivated and conventional; nothing in the sound "tree" naturally resembles timber or leaves.',
        implication:
          'Meaning is never grounded in natural essences or divine naming; language constructs conceptual worlds through shared social convention.',
      },
      {
        title: 'Differential Identity Without Positive Terms',
        statement:
          'In language there are only differences without positive terms: a sign acquires its value solely through what it is not within the wider relational network of the system.',
        implication:
          'No word, character, or literary motif carries meaning in isolation; a critic must map the entire system of oppositions and contrasts that generates its value.',
      },
      {
        title: 'Langue vs. Parole',
        statement:
          'Criticism must distinguish langue (the underlying, collective, rule-governed system of language) from parole (any individual spoken or written utterance produced within that system).',
        implication:
          'Structuralist literary theory shifts focus from explaining an individual author’s biography to uncovering the underlying grammar of genres, narratives, and cultural codes.',
      },
      {
        title: 'Synchronic System Over Diachronic Etymology',
        statement:
          'Just as a chess player needs the current arrangement of pieces on the board rather than the entire history of previous moves, meaning operates primarily through simultaneous synchronic relations.',
        implication:
          'Literary criticism can rigorously analyze how a text’s internal sign-system functions right now without being trapped in nineteenth-century biographical or etymological antiquarianism.',
      },
    ],
    treatiseSections: [
      {
        heading: 'The Signifier–Signified Split and Semiological Revolution',
        body:
          'Ferdinand de Saussure’s posthumously compiled Course in General Linguistics (1916) detonated a quiet Copernican revolution across the humanities. Rejecting the ancient "nomenclaturist" myth that language is simply a list of labels pasted onto pre-existing objects in the world, Saussure showed that language actively carves continuous sound and nebulous thought into distinct concepts simultaneously—like two sides of a single sheet of paper. Crucially, he envisioned linguistics as just one branch of a vast general science of signs ("semiology") studying myths, fashions, rituals, and literary conventions. Once literature is seen as a second-order semiological system built atop natural language, every narrative convention reveals itself as a structured code rather than a transparent window onto nature.',
      },
      {
        heading: 'Syntagmatic Chains and Paradigmatic Choices',
        body:
          'Saussure demonstrated that meaning is generated along two intersecting structural axes. The syntagmatic axis governs horizontal combination—how words, scenes, or narrative clauses follow one another sequentially in time. The paradigmatic (associative) axis governs vertical selection—the absent warehouse of alternative words or plot choices the text could have selected at that exact slot ("king" instead of "tyrant," "monarch," or "usurper"). Roman Jakobson later linked these two axes directly to metonymy and metaphor, while Roland Barthes and Gérard Genette forged them into structuralist poetics: every literary sentence is charged not only by the words printed on the page, but by the ghost-paradigm of everything it chose not to say.',
      },
      {
        heading: 'From Structuralist Science to Poststructuralist Unraveling',
        body:
          'Saussure’s structural paradigm dominated mid-twentieth-century theory: Lévi-Strauss decoded kinship and myth through binary oppositions; Barthes exposed bourgeois advertising as semiotic myth; Lacan mapped the unconscious as a sliding chain of signifiers. Yet Saussure’s own radical principle of difference contained the explosive seed of its own undoing. When Jacques Derrida read the Course in Of Grammatology, he showed that Saussure still smuggled Western "phonocentrism" into linguistics by privileging live speech over written marks—and pushed Saussure’s differential logic to its limit: if signifiers only refer to other signifiers, then no stable signified ever halts the play of différance.',
      },
    ],
    mechanisms: [
      {
        name: 'Binary Opposition & Value Grid Mapping',
        formula: 'Identify Core Textual Contrasts (Nature/Culture, Light/Dark) -> Map Relational Value',
        textualApplication:
          'Chart the organizing semantic oppositions structuring a novel or poem, demonstrating how characters and spaces acquire meaning purely by occupying poles within that grid.',
        blindSpot:
          'Can impose overly tidy structural symmetries onto messy texts while neglecting historical power struggles that privilege one pole over the other.',
      },
      {
        name: 'Syntagm vs. Paradigm Substitution Test',
        formula: 'Horizontal Sequence (Combination) x Vertical Absent Alternatives (Selection)',
        textualApplication:
          'Swap a key word or narrative event with plausible paradigmatic synonyms to measure the exact ideological, tonal, and stylistic charge created by the text’s actual choice.',
        blindSpot:
          'Focuses heavily on linguistic code at the expense of embodied voice, historical reception, and affective experience.',
      },
      {
        name: 'Langue-of-Genre Extraction',
        formula: 'Individual Text (Parole) -> Underlying Genre Grammar & Convention System (Langue)',
        textualApplication:
          'Read a detective story, sonnet, or gothic tale as an instance activating—or strategically violating—the unspoken rule-system shared by readers of that genre.',
        blindSpot:
          'Risks treating individual literary innovation merely as a predictable permutation of pre-existing rules.',
      },
      {
        name: 'Naturalization / Arbitrariness Audit',
        formula: 'Apparent "Natural" Meaning -> Expose Conventional Code Sustaining It',
        textualApplication:
          'Locate moments where a text presents gendered, racial, or class symbols as self-evident nature, and reveal the arbitrary cultural sign-system manufacturing that illusion.',
        blindSpot:
          'Saussure’s strict synchronic focus brackets out how historical violence and class struggle actively rewrite sign systems over time (later corrected by Bakhtin and Barthes).',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Strictly relational: produced by systematic differences within the collective code (langue).',
        contrast: 'Rejects essentialist naming, romantic self-expression, and referent-bound realism.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Language does not mirror a pre-segmented reality; it articulates and categorizes conceptual reality through differential signs.',
        contrast: 'Breaks decisively with classical mimesis and naive empirical reflection.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Individual speaker of parole who can only signify by submitting to the collective, pre-existing code of langue.',
        contrast: 'Directly prepares the structuralist displacement of the sovereign author.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Competent semiotic decoder sharing the linguistic and cultural grammar required to register differences.',
        contrast: 'Precedes reader-response freedom by emphasizing shared systemic competence.',
      },
      {
        axis: 'Function of Literature',
        stance: 'A complex cultural sign-system revealing the hidden architecture of human meaning-making.',
        contrast: 'Shifts criticism from moral evaluation toward rigorous semiotic poetics.',
      },
    ],
  },

  dubois: {
    axioms: [
      {
        title: 'Double Consciousness and the Veil',
        statement:
          'African Americans inhabit a fractured epistemic space behind "the Veil"—possessing "second-sight" that forces constant awareness of both one’s own interior humanity and the distorting gaze of a racist white world.',
        implication:
          'Literature written across the color line is inherently multi-layered, speaking simultaneously to insiders and against the white gaze that misreads it.',
      },
      {
        title: 'All Art Is Propaganda—and Must Remain Art',
        statement:
          'In Criteria of Negro Art (1926), Du Bois rejects the hypocrisy of "disinterested" white aesthetics: all canonical art advances cultural power, so Black art must unflinchingly champion truth, beauty, and freedom.',
        implication:
          'Aesthetic autonomy is never politically innocent; criticism must judge both formal beauty and the liberation work a text performs.',
      },
      {
        title: 'The Sorrow Songs as Foundational Cultural Archive',
        statement:
          'Enslaved spirituals constitute the singular original American art form—fusing theological grief, coded resistance, and sonic innovation into a philosophical testimony of survival.',
        implication:
          'Vernacular, oral, and musical forms are not sub-literary folklore; they are high theoretical and poetic achievements demanding canonical rigor.',
      },
      {
        title: 'The Global Color Line as Modernity’s Structural Axis',
        statement:
          'The problem of the twentieth century is the problem of the color line—linking American Jim Crow directly to European imperial extraction across Africa, Asia, and the Caribbean.',
        implication:
          'Literary history cannot be segregated into innocent national canons; racial empire is constitutive of modern literature itself.',
      },
    ],
    treatiseSections: [
      {
        heading: 'The Veil, Second-Sight, and Double-Voiced Poetics',
        body:
          'W. E. B. Du Bois’s The Souls of Black Folk (1903) is simultaneously a work of sociology, historical critique, philosophy, and modernist literary form. By pairing each chapter’s European poetic epigraph with a bar of musical notation from the Sorrow Songs, Du Bois visually stages the dialogue—and structural clash—between Western high print culture and Black vernacular genius. His foundational concept of "double consciousness" transforms Hegel’s dialectic of recognition under conditions of racial caste: forced to see oneself through the contemptuous eyes of white supremacy, the Black subject endures painful "two-ness," yet also gains "second-sight"—an acute epistemological clarity about the hypocrisies of American democracy invisible from the dominant side of the Veil.',
      },
      {
        heading: 'Propaganda, Beauty, and the Politics of Aesthetic Judgment',
        body:
          'During the Harlem Renaissance, Du Bois famously clashed with younger writers over artistic respectability and political responsibility, declaring in Criteria of Negro Art that "all art is propaganda and ever must be, despite the wailing of the purists." Far from reducing literature to crude slogans, Du Bois makes a sharp Kantian-critical countermove: when white critics celebrate "pure art," they quietly universalize white bourgeois experience while dismissing Black political truth as "tendentious." Beauty, Truth, and Goodness are inseparable weapons in the struggle to shatter racist caricature and claim full historical humanity—an argument that directly foreshadows Black Arts aesthetics, postcolonial critique, and bell hooks’s cultural criticism.',
      },
      {
        heading: 'From Sociological Humanism to Critical Race Literary Theory',
        body:
          'Because Du Bois fused empirical historical sociology with lyrical rhetoric and Hegelian phenomenology, his work supplies literary theory with a double optic: critics must read both the intimate psychic interiority of racialized subjects and the macroeconomic architecture of the global color line. His insight into the "psychological wage" of whiteness in Black Reconstruction (1935) further demonstrates how racial narratives bind working-class solidarity into white supremacy—offering a powerful lens for analyzing how literature constructs, polices, or dismantles racial identity across the Atlantic world.',
      },
    ],
    mechanisms: [
      {
        name: 'Veil & Double-Address Analysis',
        formula: 'Interior Self-Knowledge <-> Distorting Dominant Gaze -> Coded / Dual-Audience Rhetoric',
        textualApplication:
          'Identify moments where a narrator speaks with double irony—reassuring or parrying a dominant audience while transmitting urgent counter-knowledge to readers inside the Veil.',
        blindSpot:
          'When applied rigidly, can over-focus on reactivity to the white gaze at the expense of autonomous intra-communal Black joy and vernacular play.',
      },
      {
        name: 'Disinterestedness Unmasking (Propaganda Audit)',
        formula: 'Claimed "Universal" Aesthetic Norm -> Expose Implicit Racial / Imperial Ideology',
        textualApplication:
          'Inspect canonical texts praised as "timeless" or "apolitical" to demonstrate whose cultural authority they silently normalize and whose voices they render peripheral.',
        blindSpot:
          'Du Bois’s own insistence on dignified representation sometimes risked sidelining transgressive, queer, or working-class aesthetics (later challenged by Hughes, Hurston, and hooks).',
      },
      {
        name: 'Counter-Archive Sonic & Vernacular Pairing',
        formula: 'Print Canon Epigraph <-> Oral / Musical Counter-Text (Sorrow Songs)',
        textualApplication:
          'Read oral cadence, musical refrains, sermonic rhythms, and folk archives alongside written prose as co-equal theoretical instruments rather than mere local color.',
        blindSpot:
          'Requires deep contextual literacy in vernacular traditions so oral forms are not romanticized as pre-modern nostalgia.',
      },
      {
        name: 'Global Color Line Contextualization',
        formula: 'Local Domestic Narrative -> Map Transatlantic Empire & Racial Capital Connections',
        textualApplication:
          'Connect seemingly domestic racial or class conflicts in a novel to the wider colonial geographies of labor, cotton, sugar, and empire.',
        blindSpot:
          'Must be balanced with close formal attention to voice and texture so literature is not collapsed into historical macro-summary.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Forged at the friction point between lived cultural expression, vernacular archive, and structural racial history.',
        contrast: 'Rejects color-blind formalism and Kantian claims of socially neutral aesthetic taste.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Literature exposes realities concealed by the Veil and testifies to erased historical humanity.',
        contrast: 'Counters racist caricature and imperial historiography with counter-memory.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Public intellectual and cultural witness carrying ethical responsibility to truth, beauty, and collective freedom.',
        contrast: 'Refuses ivory-tower detachment while elevating Black artistic mastery.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Called to pierce the Veil, hear double-voiced testimony, and confront complicity in the color line.',
        contrast: 'Disrupts passive aesthetic tourism and voyeuristic consumption.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Simultaneously aesthetic triumph and emancipatory truth-telling capable of remaking democratic consciousness.',
        contrast: 'Directly challenges "art for art’s sake" while preserving beauty as vital to justice.',
      },
    ],
  },

  woolf: {
    axioms: [
      {
        title: 'Material Conditions of Literary Production',
        statement:
          'Intellectual and artistic freedom depends on material autonomy—symbolized by "five hundred a year and a room with a lock on the door"—rather than mystical disembodied genius.',
        implication:
          'Literary canons cannot be evaluated without auditing who possessed leisure, education, income, and freedom from interruption to write.',
      },
      {
        title: 'The Luminous Halo of Modern Consciousness',
        statement:
          'Life is not a series of neatly arranged gig-lamps, but "a luminous halo, a semi-transparent envelope surrounding us from the beginning of consciousness to the end."',
        implication:
          'External realist cataloging of furniture and plots misses the actual texture of lived experience; modernist form must register the myriad impressions striking an ordinary mind on an ordinary day.',
      },
      {
        title: 'The Gendered Sentence and the Androgynous Mind',
        statement:
          'Inherited prose rhythms were shaped by masculine institutional authority; women writers must break and remake the sentence itself while striving toward a resonant, creatively integrated ("androgynous") consciousness free from bitter grievance.',
        implication:
          'Syntax, rhythm, and narrative perspective are themselves gendered political terrains, not neutral tools.',
      },
      {
        title: 'Thinking Back Through Our Mothers',
        statement:
          'Because patriarchal historiography erased women’s achievements (exemplified by the tragic fable of "Shakespeare’s sister"), feminist criticism must recover matrilineal literary lineages and overlooked domestic archives.',
        implication:
          'Canon formation is an active historical rescue operation that reshapes how all literature—male and female—is read.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Materialist Feminism and the Architecture of the Canon',
        body:
          'In A Room of One’s Own (1929), Virginia Woolf invents a dazzling hybrid genre—part lecture, part fictional persona ("call me Mary Beton"), part archival investigation—to dismantle the myth that women simply lacked innate literary genius. Walking through the locked libraries of "Oxbridge" and dining on plain prunes at a starved women’s college, Woolf links aesthetic form directly to economic history: Jane Austen wrote in the common sitting room hiding manuscripts under blotting paper, which steered women toward the novel rather than epic tragedy. By inventing "Judith Shakespeare"—an equally gifted sister who is denied schooling, mocked by theater managers, and driven to suicide—Woolf turns counterfactual literary history into a devastating materialist critique of canon formation.',
      },
      {
        heading: 'Modernist Epistemology: Atoms of Perception and the Elastic Sentence',
        body:
          'Woolf’s feminist theory is inseparable from her modernist revolution in narrative form. In Modern Fiction (1919) and Mr. Bennett and Mrs. Brown (1924), she attacks Edwardian "materialist" novelists for mistaking external social trappings for human interiority. Real perception moves through sudden associative leaps, sensory flickers, temporal echoes, and unspoken silences between people. To capture this, Woolf invents fluid free indirect discourse and "tunnelling" consciousness, replacing authoritarian omniscient narration—which she associates in Three Guineas (1938) with patriarchal egoism and fascist mastery—with porous, polyphonic attention to multiple minds sharing a single moment.',
      },
      {
        heading: 'From Bloomsbury Modernism to Contemporary Feminist Poetics',
        body:
          'Woolf bridges nineteenth-century liberal feminism (Wollstonecraft) and late-twentieth-century French and Anglo-American feminist theory. Elaine Showalter built "gynocriticism" on Woolf’s call to reconstruct female literary traditions; Hélène Cixous and Luce Irigaray radicalized her call for a non-linear "woman’s sentence" into écriture féminine; and Alice Walker famously expanded Woolf’s thesis in In Search of Our Mothers’ Gardens by asking what happens when a woman is not merely denied a room of her own, but enslaved and barred from literacy itself—turning quilts and gardens into vital counter-archives.',
      },
    ],
    mechanisms: [
      {
        name: 'Material Conditions & Archive Absence Audit',
        formula: 'Missing Voices / Genres -> Trace Income, Privacy, Education & Domestic Labor Barriers',
        textualApplication:
          'Examine both who is permitted to narrate within a text and what hidden domestic or economic structures subsidize the leisure of its contemplative protagonists.',
        blindSpot:
          'Woolf’s "five hundred a year" frame primarily reflects British middle-class women’s conditions unless expanded for race, class, and colonial labor (as Alice Walker and bell hooks demonstrated).',
      },
      {
        name: 'Magnifying-Glass Patriarchy Critique',
        formula: 'Inflated Male Ego -> Requires Female Subordination as "Looking-Glass" Twice Natural Size',
        textualApplication:
          'Analyze how male protagonists rely on women characters to flatter, mirror, and stabilize their fragile authority—and notice what happens to the plot when a woman refuses to reflect.',
        blindSpot:
          'Can overlook women’s own complicity in class or imperial hierarchies when focusing exclusively on gender mirroring.',
      },
      {
        name: 'Sentence-Structure & Temporal Impression Analysis',
        formula: 'Linear Clock-Time / Authoritarian Syntax vs. Elastic Rhythm / Perceptual Flux',
        textualApplication:
          'Track punctuation, parenthetical asides, and shifting focalization to show how prose syntax itself resists dogmatic mastery and registers fleeting emotional truth.',
        blindSpot:
          'High modernist experimentation can seem formally elusive to readers seeking overt documentary realism.',
      },
      {
        name: 'Counter-Canonicity ("Chloe Liked Olivia") Test',
        formula: 'Women Defined Solely Through Men -> Shift to Autonomous Female Relations & Work',
        textualApplication:
          'Inspect whether women characters in a text exist solely as romantic prizes or foils for male plots, or whether the narrative imagines rich intellectual and affective bonds among women.',
        blindSpot:
          'Must be coupled with queer and intersectional lenses to capture full relational complexity beyond binary gender categories.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Shimmering inside relational consciousness, rhythmic prose form, and the unspoken spaces between minds.',
        contrast: 'Rejects heavy-handed Edwardian external realism and dogmatic didacticism.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'True reality is the ephemeral, multi-perspectival "luminous halo" of lived perception rather than cataloged objects.',
        contrast: 'Redefines realism from outward inventory to phenomenological fidelity.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Materially situated artist whose voice is never pure "I" but shaped by money, gender, and collective matrilineal heritage.',
        contrast: 'Dismantles both romantic solitary genius and rigid patriarchal omniscience.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'The "common reader"—curious, unpretentious, actively weaving impressions into living meaning.',
        contrast: 'Resists pompous academic gatekeeping and authoritarian lecturing.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Expands perceptual intimacy, preserves erased lives, and dissolves the authoritarian ego that breeds war.',
        contrast: 'Unites formal modernist beauty with urgent anti-patriarchal, anti-fascist ethics.',
      },
    ],
  },

  heidegger: {
    axioms: [
      {
        title: 'Language as the House of Being',
        statement:
          'Language is not a neutral tool humans wield to label pre-existing objects; rather, language speaks first, opening the clearing (Lichtung) in which beings can appear as intelligible at all.',
        implication:
          'Poetic language is not decorative speech layered over literal facts—it is the primal event that brings a historical world into unconcealment.',
      },
      {
        title: 'Truth as Unconcealment (Aletheia)',
        statement:
          'Before truth can mean propositional correctness between statement and fact, it operates as Greek aletheia—an ongoing wrestling of beings out of concealment that always preserves a shadow of mystery.',
        implication:
          'Great artworks do not simply mirror facts; they "set truth to work," revealing a world while simultaneously honoring the unmasterable opacity of matter.',
      },
      {
        title: 'The Strife of World and Earth',
        statement:
          'In The Origin of the Work of Art, an artwork stages an enduring productive strife between World (the open horizon of historical meaning and human decisions) and Earth (the self-secluding, stubborn physical material—stone, ink, vocal timbre).',
        implication:
          'Criticism must never evaporate a poem’s sound, materiality, and resistance into abstract paraphrase; meaning lives in the tension between disclosure and withdrawal.',
      },
      {
        title: 'Dasein, Being-in-the-World, and the Hermeneutic Circle',
        statement:
          'Humans are never detached Cartesian spectators staring at objects across a void; we are always already immersed in moods, tools, mortality, and pre-understandings that constitute a productive hermeneutic circle.',
        implication:
          'Interpretation is not a defect to overcome in pursuit of sterile objectivity, but the fundamental mode of human existence.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Breaking the Subject–Object Split: Equipment, Breakdown, and Art',
        body:
          'Martin Heidegger’s Being and Time (1927) dismantled three centuries of Cartesian epistemology by demonstrating that our primary relationship to things is engaged practical dwelling ("ready-to-hand"), not theoretical staring ("present-at-hand"). Only when a hammer breaks does its silent network of purposes flash into visibility. In his monumental 1935 essay The Origin of the Work of Art, Heidegger extends this ontological insight to art and literature: a Greek temple does not "represent" anything outside itself; it gathers sky, storm, rock, birth, and death into a unified historical World while letting the sheer heaviness of granite shine forth as Earth. Poetry is the foundational art precisely because it names and opens the historical clearing within which every other cultural practice becomes legible.',
      },
      {
        heading: 'Poetic Dwelling Against Technological Enframing (Gestell)',
        body:
          'In his later essays on Hölderlin, Rilke, and Trakl, Heidegger contrasts authentic poetic listening with modern technological "Enframing" (Gestell)—the worldview that reduces forests, rivers, language, and humans themselves into quantifiable "standing-reserve" waiting to be optimized and consumed. Against instrumental communication that uses up words like disposable currency, poetry slows language down until its primordial strangeness resounds again. Crucially, the author is no longer a commanding subject stamping personal feelings onto paper; the poet is a receptive listener attending to the call of Being—a radical decentering of authorship that profoundly shaped Gadamer’s hermeneutics, Blanchot, and Derrida.',
      },
      {
        heading: 'From Fundamental Ontology to Deconstruction and Eco-Phenomenology',
        body:
          'Heidegger’s legacy in literary theory is immense and fiercely contested—shadowed by his deeply troubling 1933–34 alignment with Nazism and his later silence on the Holocaust, which Levinas, Adorno, and Derrida rigorously confronted. Yet his conceptual architecture remains indispensable: Hans-Georg Gadamer transformed Heidegger’s hermeneutic circle into philosophical hermeneutics; Derrida forged deconstruction directly out of Heidegger’s Destruktion of Western metaphysics of presence; Graham Harman built Object-Oriented Ontology from his tool-analysis; and ecocritics draw on his critique of technological Enframing and World/Earth strife to rethink human dwelling on a damaged planet.',
      },
    ],
    mechanisms: [
      {
        name: 'World vs. Earth Strife Analysis',
        formula: 'Open Cultural Horizon (World) <-> Material / Sonic Resistance (Earth)',
        textualApplication:
          'Read a poem by tracking both the historical worldview it opens and the stubborn rhythmic, phonetic, or imagistic density that refuses complete rational paraphrase.',
        blindSpot:
          'Can romanticize archaic rural permanence and mysticism while neglecting urban modernity, hybridity, and political power.',
      },
      {
        name: 'Aletheia (Disclosure / Concealment) Tracking',
        formula: 'What the Text Brings into Clearing <-> What Simultaneously Withdraws into Silence',
        textualApplication:
          'Ask not only what a narrative reveals about its world, but what structural silence or mystery must remain hidden for that disclosure to occur.',
        blindSpot:
          'Tends to elevate ontological mystery over concrete social, racial, or economic exclusions that are politically engineered rather than metaphysically inevitable.',
      },
      {
        name: 'Gestell (Enframing) vs. Poetic Dwelling Critique',
        formula: 'Instrumental Reduction to Resource (Standing-Reserve) vs. Receptive Letting-Be',
        textualApplication:
          'Diagnose how bureaucratic, algorithmic, or industrial vocabularies inside a text flatten living beings into data, contrasted with moments of poetic attentiveness.',
        blindSpot:
          'Risk of sweeping anti-modern nostalgia that treats all technology uniformly without distinguishing oppressive from emancipatory uses.',
      },
      {
        name: 'Etymological & Metaphysical Destruktion',
        formula: 'Sedimented Philosophical Word -> Peel Back Historical Layers -> Recover Primal Experience',
        textualApplication:
          'Unpack foundational words in a text ("home," "care," "thing," "truth") to expose the hidden ontological assumptions calcified inside everyday usage.',
        blindSpot:
          'Prone to idiosyncratic or mythic etymologies that can substitute linguistic aura for rigorous historical argument.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'In the event of language opening an ontological clearing (Lichtung) where World and Earth contend.',
        contrast: 'Rejects both psychological authorial expression and purely formalist sign-mechanics.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Art does not copy pre-existing reality; it inaugurates truth as unconcealment (aletheia).',
        contrast: 'Overturns Platonic mimesis and scientific correspondence theories of truth.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Decentered listener and shepherd of Being rather than sovereign ego expressing private feelings.',
        contrast: 'Dismantles Romantic ego-genius and Cartesian mastery.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Preserver (Bewahrende) who stands within the open clearing of the artwork rather than consuming it as entertainment.',
        contrast: 'Opposes aesthetic consumerism and detached positivist measurement.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Founds historical worlds and shelters poetic dwelling against technological reduction.',
        contrast: 'Opposes utilitarian rhetoric while carrying heavy ontological stakes far beyond aesthetic play.',
      },
    ],
  },

  benjamin: {
    axioms: [
      {
        title: 'The Decay of Aura Under Mechanical Reproduction',
        statement:
          'Photography and film shatter the traditional artwork’s "aura"—its unique hic et nunc presence rooted in cult ritual—replacing sacred distance with mass reproducibility, distraction, and shock.',
        implication:
          'Technological media do not merely distribute old literature faster; they fundamentally rewire human sensory perception and turn aesthetics into an arena of mass politics.',
      },
      {
        title: 'Every Document of Civilization Is Simultaneously a Document of Barbarism',
        statement:
          'Cultural treasures pass down through history stained by the anonymous toil and suffering of the vanquished; the historical materialist must therefore "brush history against the grain."',
        implication:
          'Canonized masterpieces cannot be venerated as neutral heritage; critics must excavate the repressed ruins, exclusions, and counter-histories embedded inside them.',
      },
      {
        title: 'Allegory Over Harmonious Symbol',
        statement:
          'Whereas Romantic symbolism promises seamless organic unity between image and eternity, Baroque and modernist allegory dwells in fragments, ruins, and arbitrary signs—telling the truth of historical catastrophe.',
        implication:
          'Montage, citation, and textual fragmentation are cognitively superior to smooth realist illusions because they honor historical rupture.',
      },
      {
        title: 'Translation as the Afterlife (Fortleben) of the Original',
        statement:
          'In The Task of the Translator, translation does not aim to faithfully duplicate literal information; like matching shattered pieces of a vessel, it lets foreign syntax reshape the target language toward "pure language."',
        implication:
          'A literary work is never sealed at its moment of composition; its meaning matures and mutates across translations and historical afterlives.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Dialectical Images, Montage, and the Ruins of Modernity',
        body:
          'Walter Benjamin fuses Jewish messianism, Marxist historical materialism, and avant-garde literary montage into a criticism of extraordinary visual brilliance. Rejecting smooth evolutionary narratives of progress, he constructs "dialectical images"—flashpoints where the "What-has-been" collides violently with the "Now," blasting a forgotten historical moment out of the continuum of ruling-class triumph. In his unfinished masterpiece The Arcades Project, nineteenth-century Paris glass shopping arcades, Baudelaire’s flâneur, iron architecture, and discarded fashion catalogs become readable literary texts encoding capitalism’s collective dream-sleep. The critic’s job is to arrange these citations like a surrealist montage so the dream awakens into revolutionary clarity.',
      },
      {
        heading: 'Media Apparatus, Shock Experience, and the Politicization of Art',
        body:
          'Unlike his Frankfurt School colleague Theodor Adorno, who feared mass culture as total ideological pacification, Benjamin saw ambivalent emancipatory potential inside modern media. In The Work of Art in the Age of Mechanical Reproduction (1935), he argues that cinema’s camera cuts, close-ups, and slow motion function as an "optical unconscious," training urban masses to navigate industrial shock while stripping art of its elitist cultic aura. Yet this liberation carries mortal danger: fascism responds by "aestheticizing politics" (turning war and mass rallies into grandiose spectacles), to which critical theory must counter by "politicizing art"—democratizing authorship so readers become active collaborators rather than hushed worshippers.',
      },
      {
        heading: 'From Constellational Philosophy to Cultural Studies and World Literature',
        body:
          'Benjamin’s philosophical refusal to reduce particulars to abstract systems—favoring "constellations" where ideas relate to phenomena as stars relate to geometric figures—reshaped four distinct fields of modern theory: media studies (anticipating McLuhan and Hayles), translation studies (inspiring Derrida and Lawrence Venuti), urban cultural studies (flânerie and material culture), and trauma/memory studies (rescuing lost voices from historicist amnesia). His work teaches readers to look where official canons refuse to look: in footnotes, dust, shop windows, children’s toys, and interrupted fragments.',
      },
    ],
    mechanisms: [
      {
        name: 'Brushing the Canon Against the Grain',
        formula: 'Venerated Cultural Monument -> Excavate Anonymous Labor & Vanquished Counter-History',
        textualApplication:
          'Read a celebratory national epic or museum-piece novel by attending to its unacknowledged laborers, colonial margins, and silenced historical losers.',
        blindSpot:
          'Can become melancholic if redemption is deferred indefinitely into messianic rupture without concrete institutional politics.',
      },
      {
        name: 'Aura & Media Reproduction Audit',
        formula: 'Cult Value (Unique Distance) -> Exhibition Value (Mass Reproducibility & Distraction)',
        textualApplication:
          'Analyze how print serialization, photography, cinema, or digital screens alter a text’s rhythm, pacing, intimacy, and relationship to collective audiences.',
        blindSpot:
          'Aura never simply vanished; digital capitalism continually re-manufactures artificial scarcity and celebrity aura.',
      },
      {
        name: 'Allegorical Fragment & Montage Reading',
        formula: 'Shattered Detail / Ruin -> Juxtapose With Present Moment -> Dialectical Flash',
        textualApplication:
          'Isolate jarring juxtapositions, quotations, or obsolete objects in a text and read them as historical ciphers decoding modern alienation.',
        blindSpot:
          'Privileges modernist fragmentation and Baroque allegory over sustained organic narrative arcs.',
      },
      {
        name: 'Foreignizing Translation Trace',
        formula: 'Source Text -> Syntactic Friction in Target Language -> Expanded Afterlife (Fortleben)',
        textualApplication:
          'Compare translations of a canonical passage not for smooth English domestication, but for where the translator lets the source text’s strangeness stretch the receiving tongue.',
        blindSpot:
          'Can mystify practical cross-cultural communication behind the elusive theological horizon of "pure language."',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Flashes forth in historical constellations where past fragments collide with the urgent present.',
        contrast: 'Rejects timeless monumental canons and mechanical historicist cause-and-effect.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Literature encodes capitalism’s collective dream-images and historical ruins awaiting critical awakening.',
        contrast: 'Replaces smooth realist reflection with allegorical shock and montage.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Historical producer (The Author as Producer) who must transform the technical apparatus of writing, not merely supply progressive opinions.',
        contrast: 'Dismantles cultic genius in favor of collaborative technical intervention.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Distracted yet alert modern critic and ragpicker assembling revolutionary constellations out of ruins.',
        contrast: 'Opposes hushed museum reverence and passive bourgeois absorption.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Blasts open the continuum of catastrophe, rescues forgotten struggles, and politicizes aesthetic perception.',
        contrast: 'Directly opposes fascist aestheticization of politics and escapist nostalgia.',
      },
    ],
  },

  shklovsky: {
    axioms: [
      {
        title: 'Habitualization Devours Perception',
        statement:
          'Everyday routine automates human consciousness into algebraic shorthand: we "recognize" objects by bare labels without truly seeing, feeling, or living through them.',
        implication:
          'The baseline enemy of literature is not immorality or ignorance, but perceptual numbness.',
      },
      {
        title: 'Art as Device: Defamiliarization (Ostranenie)',
        statement:
          'The defining technique of art is making the familiar strange (ostranenie)—increasing the difficulty and duration of perception so that a stone becomes "stony" again.',
        implication:
          'Literary criticism must examine the exact formal devices—unusual vantage points, slowed pacing, tangled syntax—that wrench perception out of autopilot.',
      },
      {
        title: 'Fabula vs. Syuzhet',
        statement:
          'Every narrative splits cleanly between fabula (the raw chronological sequence of events) and syuzhet (the artistic arrangement, reordering, digression, and retardation of those events on the page).',
        implication:
          'Artistry lies not in "what happened," but in the calculated deformations of syuzhet—why the narrator withholds, loops, or interrupts.',
      },
      {
        title: 'Baring the Device',
        statement:
          'Self-conscious masterpieces like Sterne’s Tristram Shandy openly expose their own mechanical construction rather than pretending to be transparent mirrors of real life.',
        implication:
          'Literature evolves through internal formal parodies and innovations—a "knight’s move" jumping from uncle to nephew—rather than simply reflecting external biographies.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Ostranenie and the Autonomy of Literariness',
        body:
          'In his electric 1917 manifesto Art as Device, twenty-four-year-old Viktor Shklovsky launched Russian Formalism by asking a razor-sharp question: what makes a verbal text literature rather than a newspaper report or legal contract? Rejecting both nineteenth-century biographical gossip and Symbolist mysticism, Shklovsky located "literariness" (literaturnost) in concrete, observable technical operations. Using Tolstoy’s story Kholstomer—narrated from the bewildered perspective of a horse who cannot comprehend human "private property"—Shklovsky showed how stripping an institution of its familiar label forces the reader to confront its absurdity afresh. Form is not an ornamental wrapper around a pre-existing message; form is the perceptual machine itself.',
      },
      {
        heading: 'Narrative Architecture: Retardation, Digression, and Syuzhet',
        body:
          'Shklovsky’s distinction between fabula and syuzhet laid the permanent cornerstone of twentieth-century narratology. In everyday speech, we want information delivered as swiftly and effortlessly as possible; in poetic and narrative art, the writer deliberately builds obstacles—staircase plots, framed stories, riddles, delayed revelations, and ironic digressions—to prolong aesthetic attention. Calling Laurence Sterne’s radically chaotic Tristram Shandy "the most typical novel in world literature," Shklovsky inverted traditional realist priorities: a novel’s plot is not a transparent glass window onto society, but an intricate clockwork whose gears become most illuminating precisely when the author bares the device.',
      },
      {
        heading: 'From Formalist Laboratory to Bakhtin, Brecht, and Narratology',
        body:
          'Though Soviet authorities later crushed Russian Formalism as "bourgeois" escapism, Shklovsky’s toolkit became universal currency across modern literary theory. Bertolt Brecht politicized ostranenie into theatrical Verfremdungseffekt (alienation effect) to jolt audiences into critiquing capitalism; Mikhail Bakhtin critiqued Formalism’s indifference to social ideology while honoring its rigor; Gérard Genette expanded fabula/syuzhet into structuralist narratology; and cognitive literary theorists still invoke defamiliarization to explain how metaphors refresh neural and conceptual habits.',
      },
    ],
    mechanisms: [
      {
        name: 'Ostranenie (Defamiliarization) Device Scan',
        formula: 'Automatized Cultural Object -> Alienated Vantage / Slowed Syntax -> Renewed Sensation',
        textualApplication:
          'Locate moments where a text refuses conventional names for ordinary rituals (war, money, marriage, death) and describes them from an innocent, animal, or sensory-literal angle.',
        blindSpot:
          'Can neglect the political and historical stakes of why certain institutions are made strange—treating social critique purely as sensory refreshment.',
      },
      {
        name: 'Fabula–Syuzhet Deformation Map',
        formula: 'Reconstruct Chronological Timeline (Fabula) -> Compare Against Textual Ordering (Syuzhet)',
        textualApplication:
          'Diagram flashbacks, withheld secrets, and narrative detours to uncover exactly how structural retardation generates suspense, irony, or thematic friction.',
        blindSpot:
          'Focuses intensely on compositional mechanics while bracketing off reader emotion, class ideology, and institutional history.',
      },
      {
        name: 'Baring-the-Device Inspection',
        formula: 'Realist Illusion -> Metafictional Interruption -> Exposure of Narrative Machinery',
        textualApplication:
          'Spot where an author addresses the reader directly, mocks genre clichés, or leaves structural seams visible, asking how this breaks passive immersion.',
        blindSpot:
          'Privileges playful, avant-garde, or metafictional prose over sincere realist and testimonial narratives.',
      },
      {
        name: 'Impeded Form & Acoustic Friction Audit',
        formula: 'Smooth Utilitarian Prose vs. Deliberately Rough, Slowed, Textured Language',
        textualApplication:
          'Analyze consonant clusters, disrupted meter, and syntactic inversions as deliberate speed-bumps forcing the eye and ear to linger over linguistic texture.',
        blindSpot:
          'Over time, avant-garde devices themselves become familiar clichés, requiring historical context to know what actually shocked original readers.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Strictly immanent in observable verbal devices and compositional structures.',
        contrast: 'Rejects biographical intent, metaphysical symbolism, and sociological reduction.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Art does not passively reflect reality; it shatters habitualized perception so reality can be experienced freshly.',
        contrast: 'Replaces mirror-mimesis with perceptual renewal.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Technician and engineer of literary devices working within an evolving system of forms.',
        contrast: 'Demystifies Romantic prophet-genius into craftsman of textual mechanics.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Perceptual subject jolted out of automatic recognition into heightened, effortful sensation.',
        contrast: 'Contrasts with passive escapist reading and purely moralistic reception.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Restores the sensation of life—making the stone stony—by fighting cognitive automatization.',
        contrast: 'Defends intrinsic artistic specificity against crude ideological instrumentalism.',
      },
    ],
  },

  bakhtin: {
    axioms: [
      {
        title: 'Language Is Inherently Dialogic and Populated by Others',
        statement:
          'No word enters a speaker’s mouth neutral or dictionary-pure; every utterance is "half someone else’s," already saturated with prior accents, social intentions, and anticipated replies.',
        implication:
          'Every sentence in a novel is a miniature social arena where competing historical voices collide, mock, echo, or wrestle with one another.',
      },
      {
        title: 'Heteroglossia and the Polyphonic Novel',
        statement:
          'National languages are never monolithic; they stratify into heteroglossia—class dialects, professional jargons, generational idioms—which the polyphonic novel (epitomized by Dostoevsky) orchestrates as mutually unmerged, autonomous consciousnesses.',
        implication:
          'Unlike monologic epic or authoritarian treatise, the novel refuses to allow a single omniscient authorial voice to monopolize truth.',
      },
      {
        title: 'The Chronotope as Materialized Time-Space',
        statement:
          'Every literary genre organizes reality through a distinct chronotope—an intrinsic fusion of temporal rhythm and spatial geometry (the road, the parlor, the threshold, the castle) that determines what kinds of human transformation can occur.',
        implication:
          'Setting is never inert backdrop; time-space architecture encodes a genre’s entire anthropology and historical horizon.',
      },
      {
        title: 'Carnivalesque Subversion and Grotesque Realism',
        statement:
          'Folk carnival temporarily suspends official hierarchy through laughter, parody, crowned fools, and the open, regenerative grotesque body—renewing official culture from below.',
        implication:
          'Comedy, bawdiness, and bodily excess in literature are profound philosophical engines that unmask pompous institutional dogmatism.',
      },
    ],
    treatiseSections: [
      {
        heading: 'From Abstract Linguistics to Living Utterance and Heteroglossia',
        body:
          'Writing from Soviet internal exile and obscurity, Mikhail Bakhtin forged a social poetics that demolished both Saussure’s static abstract code (langue) and Russian Formalism’s bloodless mechanics. For Bakhtin, the real unit of language is never the dictionary sentence, but the concrete, living utterance addressed to someone in a specific historical moment. Every society is torn between "centripetal" forces (state, academy, official canon trying to enforce one unified, authoritative language) and "centrifugal" forces (street slang, regional dialects, irreverent parody pulling language apart into heteroglossia). The novel is modernity’s supreme anti-authoritarian genre precisely because it drinks in this multi-voiced chaos and puts official discourses on trial against vernacular speech.',
      },
      {
        heading: 'Polyphony, Unfinalizability, and the Author’s Surrender of Mastery',
        body:
          'In Problems of Dostoevsky’s Poetics (1929), Bakhtin articulates an extraordinary ethical theory of authorship. In a monologic text, characters are merely puppets or objects illustrating the author’s pre-cooked thesis; the author holds a "surplus of vision" that seals each character’s final verdict. Dostoevsky, Bakhtin argues, invents the polyphonic novel: characters become full ideological subjects standing on equal footing beside their creator, capable of talking back, resisting definition, and remaining "unfinalizable." To read dialogically is to listen for "double-voiced discourse"—irony, hidden polemic, stylization, and parody—where two conflicting worldviews vibrate inside a single phrase.',
      },
      {
        heading: 'From Dialogism to Intertextuality and Postcolonial Theory',
        body:
          'When Julia Kristeva introduced Bakhtin to Paris in the late 1960s, she coined the term "intertextuality" directly from his dialogism, catalyzing poststructuralist textual theory. Yet Bakhtin’s influence reaches far wider: postcolonial and African American theorists (including Henry Louis Gates Jr.’s "Signifyin(g)" and Homi Bhabha’s hybridity) drew on his double-voiced discourse and carnival subversion to analyze how colonized and marginalized speakers parody, hijack, and decenter imperial languages from within.',
      },
    ],
    mechanisms: [
      {
        name: 'Heteroglossic Voice Stratification',
        formula: 'Single Passage -> Separate Competing Sociolects (Legal / Clerical / Street / Intimate)',
        textualApplication:
          'Dissect a single paragraph of prose to show how multiple social jargons collide inside free indirect discourse, exposing ideological tension without explicit authorial commentary.',
        blindSpot:
          'Celebrates the novel so fiercely that lyric poetry is sometimes unfairly stereotyped as monologic and closed.',
      },
      {
        name: 'Chronotope Geometry Mapping',
        formula: 'Spatial Locus (Threshold / Road / Salon) x Temporal Mode (Crisis / Biographical / Cyclical)',
        textualApplication:
          'Identify the governing time-space arenas of a narrative and analyze how crossing a physical threshold simultaneously triggers existential or historical transformation.',
        blindSpot:
          'Can become overly typological if chronotopes are cataloged as static containers rather than evolving historical tensions.',
      },
      {
        name: 'Centripetal vs. Centrifugal Discourse Audit',
        formula: 'Authoritative Monologic Word (Fixed Dogma) <-> Internally Persuasive Word (Open Dialogue)',
        textualApplication:
          'Locate moments where solemn institutional language (decrees, sermons, bureaucratic reports) is punctured by vernacular irony, laughter, or contradictory voices.',
        blindSpot:
          'Carnivalesque laughter can sometimes function as a state-sanctioned "safety valve" that restores order rather than genuinely toppling power.',
      },
      {
        name: 'Unfinalizability & Monologic Closure Check',
        formula: 'Does the Narrative Seal Characters into Final Verdicts or Leave Them Open to Reply?',
        textualApplication:
          'Test whether the narrator’s closing summary respectfully leaves a character’s consciousness open-ended or flattens them into a moral specimen.',
        blindSpot:
          'Equating polyphony automatically with democratic virtue can underestimate how bad-faith or supremacist voices exploit "open dialogue."',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Emerges solely in the living dialogic boundary between speakers, social idioms, and anticipated listeners.',
        contrast: 'Rejects both Saussure’s static abstract langue and isolated subjective individualism.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Literature refracts historical social reality through competing languages and materialized time-spaces (chronotopes).',
        contrast: 'Refines passive mirroring into active linguistic refraction.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Orchestrator of polyphonic dialogue who relinquishes monologic dictatorship over characters’ consciousness.',
        contrast: 'Counters both authoritarian omniscience and total erasure of ethical voice.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Active interlocutor entering an unfinished conversation across centuries ("great time").',
        contrast: 'Refuses passive decoding in favor of responsive answerability.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Tests ideologies in living speech, punctures dogmatic authority through carnival laughter, and preserves human unfinalizability.',
        contrast: 'Opposes monologic propaganda and sterile, socially sealed formalism.',
      },
    ],
  },

  lacan: {
    axioms: [
      {
        title: 'The Unconscious Is Structured Like a Language',
        statement:
          'Far from being a chaotic cauldron of raw biological instincts, the Freudian unconscious obeys precise linguistic laws: condensation is metaphor (substitution), and displacement is metonymy (endless sliding along the signifying chain).',
        implication:
          'Psychoanalytic reading analyzes the syntax, puns, gaps, and sliding signifiers of the text itself—never guessing hidden biographical traumas behind the author’s back.',
      },
      {
        title: 'The Mirror Stage and Misrecognition (Méconnaissance)',
        statement:
          'The infant achieves an illusory sense of bodily wholeness by identifying with an external reflection, inaugurating the ego as a permanent fictional armor built on alienation and misrecognition.',
        implication:
          'Literary characters—and readers seeking tidy unified identities—are structured around Imaginary narcissism constantly threatened by fragmentation.',
      },
      {
        title: 'The Triadic Knot: Imaginary, Symbolic, and Real',
        statement:
          'Human subjectivity is braided across three registers: the Imaginary (visual images, wholeness, rivalry), the Symbolic (language, law, kinship, the big Other), and the Real (the traumatic, unassimilable remainder that resists all symbolization).',
        implication:
          'Critics trace how a text’s smooth Imaginary identifications and Symbolic codes crack open whenever the unrepresentable Real intrudes.',
      },
      {
        title: 'Desire as Lack and Objet Petit a',
        statement:
          'Entering language splits the subject forever from mythical fullness; desire is therefore never satisfied by any real object, but circles endlessly around objet petit a—the elusive object-cause of desire.',
        implication:
          'Narrative momentum depends on lack: plots move because signifiers and desired objects perpetually slip out of reach, like Poe’s circulating purloined letter.',
      },
    ],
    treatiseSections: [
      {
        heading: 'The Supremacy of the Signifier and the Split Subject ($)',
        body:
          'Jacques Lacan radicalized both Freud and Saussure by inverting Saussure’s famous sign diagram: instead of the signified resting smoothly beneath the signifier, Lacan placed the uppercase Signifier over an impenetrable bar (S/s), arguing that signifiers slide incessantly beneath our feet, producing meaning only retroactively through "quilting points" (points de capiton). Because we are born into a pre-existing Symbolic Order of names, laws, and pronouns that precede our birth, we become subjects only by submitting to linguistic alienation. In his landmark Seminar on "The Purloined Letter," Lacan reads Edgar Allan Poe’s detective tale not by hunting for Poe’s neuroses, but by showing that the unread letter itself acts as a pure signifier: whoever possesses it is automatically repositioned into blindness, mastery, or vulnerability by the structural circuit of the signifier.',
      },
      {
        heading: 'The Gaze, Desire, and Narrative Capture',
        body:
          'Lacan’s distinction between the eye (the subject’s illusion of visual mastery) and the Gaze (the unsettling point in the visual field from which the world seems to look back at us, exemplified by the anamorphic skull slashed across Holbein’s The Ambassadors) revolutionized both literary and film theory. A text is never merely an object we inspect from a safe distance; it anticipates our desire, traps us in Imaginary identifications, and occasionally confronts us with an anamorphic stain where our comforting worldview disintegrates. Because "desire is the desire of the Other," characters obsessively read the enigmatic wishes of lovers, parents, and institutions—turning literature into an infinite labyrinth of misread signs.',
      },
      {
        heading: 'From Structuralist Psychoanalysis to Feminist, Queer, and Ideology Critique',
        body:
          'Lacan’s conceptual architecture became an indispensable—if fiercely contested—engine across late-twentieth-century critical theory. Louis Althusser drew directly on the Mirror Stage to explain ideological interpellation; Slavoj Žižek fused Lacanian Real and fantasy with Marxist ideology critique; Laura Mulvey applied the split gaze to cinema; and French feminists (Hélène Cixous, Luce Irigaray, Julia Kristeva) both harnessed and rebelled against Lacan’s "phallogocentric" Symbolic Order, searching for rhythmic, bodily, maternal modes of signification capable of rupturing paternal law.',
      },
    ],
    mechanisms: [
      {
        name: 'Triadic Register Mapping (Imaginary / Symbolic / Real)',
        formula: 'Narcissistic Image (Imaginary) <-> Law & Language (Symbolic) <-> Traumatic Rupture (Real)',
        textualApplication:
          'Classify a text’s central conflict across all three registers—showing how a character’s cherished self-image collides with institutional law and breaks against an unnamable Real.',
        blindSpot:
          'Can treat historically mutable patriarchal laws as an immutable transcendental Symbolic Order (a sharp critique leveled by Judith Butler and Luce Irigaray).',
      },
      {
        name: 'Signifier Circuit Tracking (Purloined Letter Move)',
        formula: 'Circulating Text / Secret / Object -> Track How It Repositions Every Subject Who Holds It',
        textualApplication:
          'Follow an unread letter, inheritance, rumor, or relic across a novel to reveal how structural positions—not fixed character traits—determine blindness and power.',
        blindSpot:
          'Risks turning richly realized human characters into algebraic slots moving along a predetermined structural track.',
      },
      {
        name: 'Objet Petit a & Narrative Lack Audit',
        formula: 'Elusive Desired Object -> Endless Metonymic Detour -> Fantasy Covering Structural Lack',
        textualApplication:
          'Inspect what mysterious, impossible object keeps a plot turning—and demonstrate how achieving or unmasking it collapses the character’s fantasy screen.',
        blindSpot:
          'Framing all human attachment solely through lack and impossibility can overlook joy, care, and positive material solidarity.',
      },
      {
        name: 'Anamorphic Stain / Gaze Disruption',
        formula: 'Smooth Perspective -> Oblique Disturbing Detail -> Collapse of Reader’s Mastery',
        textualApplication:
          'Locate the seemingly awkward or uncanny textual detail that refuses to fit the narrative’s official frame, reading it as the exact point from which the text looks back at us.',
        blindSpot:
          'Dense jargon can obscure concrete textual evidence if not anchored carefully to exact prose details.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'In the retroactive movement of the signifying chain and the structural gaps where the Real punctures language.',
        contrast: 'Dismantles ego-psychology, transparent intentionalism, and stable Saussurean signifieds.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'What we call "reality" is a fantasy-stabilized Symbolic construction haunted by the unrepresentable Real.',
        contrast: 'Splits empirical realism sharply from traumatic, unassimilable Truth.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Spoken by language rather than mastering it—subjected to the same signifying chain as every character.',
        contrast: 'Replaces authorial intention with structural textual symptom.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Implicated in transferential desire; never an objective outside observer, always caught inside the circuit of the letter.',
        contrast: 'Refuses clinical detachment and Kantian disinterest.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Stages fantasy, exposes the fragility of Imaginary wholeness, and circles the unbearable Real.',
        contrast: 'Rejects moral uplift or therapeutic adjustment in favor of traversing illusions.',
      },
    ],
  },

  adorno: {
    axioms: [
      {
        title: 'The Culture Industry as Mass Deception',
        statement:
          'Under late capitalism, standardized entertainment is not harmless escapism or folk culture, but an industrial factory manufacturing passive obedience, pseudo-individuality, and pre-digested emotional reflexes.',
        implication:
          'Criticism must rigorously distinguish formulaic commodities that confirm the status quo from demanding artworks that resist effortless consumption.',
      },
      {
        title: 'Negative Dialectics and the Non-Identical',
        statement:
          'Against Hegel’s harmonious synthesis, every conceptual system commits violence by forcing unique particulars into identical categories; critical thought must champion the "non-identical" remainder that refuses assimilation.',
        implication:
          'Authentic literature preserves jagged particularity, dissonance, and unresolved contradiction rather than soothing readers with false harmony.',
      },
      {
        title: 'Autonomous Form as Sedimented Social Suffering',
        statement:
          'Paradoxically, art becomes most politically subversive not when it shouts didactic slogans, but when its uncompromising internal form refuses market utility—encoding social antagonism inside syntax, dissonance, and silence.',
        implication:
          'Formal difficulty (Beckett, Kafka, Celan) is not elitist withdrawal; it is a refusal to collaborate with administered society’s smooth lies.',
      },
      {
        title: 'Immanent Critique and the Shudder of Truth Content',
        statement:
          'Criticism must enter an artwork’s own formal logic to measure it against its own promises, decoding its hidden "truth content" (Wahrheitsgehalt) where beauty simultaneously testifies to suffering and holds open a faint utopian promise of reconciliation.',
        implication:
          'True art is "the social antithesis of society"—pointing beyond damaged life solely by refusing to pretend life is already whole.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Form as Negation: Why Difficulty Is Political',
        body:
          'Theodor W. Adorno’s posthumous Aesthetic Theory (1970) represents the high-water mark of Frankfurt School negative aesthetics. Caught between Stalinist socialist realism on one side and commercial Hollywood escapism on the other, Adorno fiercely rejected both "committed" propaganda art and smug aesthetic escapism. A political play that preaches humanitarian platitudes in reassuring, easy-to-digest prose unwittingly adopts the very smooth communication style of advertising and bureaucracy. By contrast, Samuel Beckett’s sparse, broken dialogues or Franz Kafka’s claustrophobic parables refuse to offer fake consolation: their fractured form registers the objective horror of an administered, post-Auschwitz world far more truthfully than any slogan could. Form itself is "sedimented content"—crystallized history embedded in rhythm, syntax, and structural tension.',
      },
      {
        heading: 'Enlightenment’s Dialectic and the Culture Industry',
        body:
          'Writing with Max Horkheimer in Dialectic of Enlightenment (1944) from wartime exile in California, Adorno traced how Enlightenment reason—originally meant to free humanity from myth and fear—mutated into instrumental rationality dominating both external nature and human interiority. In their celebrated reading of Homer’s Odyssey, Odysseus tying himself to the mast to hear the Sirens while plugging his rowers’ ears with wax becomes the primal allegory of bourgeois art: aesthetic pleasure is purchased through self-repression and the division of labor. In late modernity, the Culture Industry completes this catastrophe by pre-chewing pleasure into predictable tropes, extinguishing the imagination’s capacity to imagine that reality could be otherwise.',
      },
      {
        heading: 'From Negative Aesthetics to Postmodern Debates',
        body:
          'Adorno’s austere, razor-sharp dialectics remain an indispensable counterweight in contemporary theory. Critics from Stuart Hall to bell hooks rightly challenged Adorno’s sweeping dismissal of jazz and popular culture, demonstrating how marginalized audiences actively subvert, remix, and find emancipatory meaning inside mass media. Yet in an era of algorithmic content feeds, frictionless recommendation engines, and total commodification of attention, Adorno’s core diagnosis—that aesthetic friction, slowness, and refusal of easy consumption are vital acts of intellectual resistance—rings with uncanny contemporary urgency.',
      },
    ],
    mechanisms: [
      {
        name: 'Immanent Formal Contradiction Critique',
        formula: 'Enter Artwork’s Own Rules -> Locate Structural Dissonance -> Decode Sedimented Social Conflict',
        textualApplication:
          'Rather than judging a text by external political checklists, inspect where its own aesthetic form cracks under pressure—reading those formal scars as historical truth.',
        blindSpot:
          'Strongly favors austere European high modernism (Beckett, Kafka, Schoenberg) while undervaluing popular, comic, and vernacular literatures.',
      },
      {
        name: 'Culture Industry Standardization Audit',
        formula: 'Apparent Novelty (Pseudo-Individuality) -> Expose Identical Underlying Formula & Compliance',
        textualApplication:
          'Examine commercial genres or sentimental resolutions to see where superficial stylistic quirks mask a rigid emotional script that reconciles audiences to the status quo.',
        blindSpot:
          'Treats audiences as overly passive victims, underestimating active oppositional decoding (Stuart Hall, bell hooks).',
      },
      {
        name: 'Non-Identical Remainder Retrieval',
        formula: 'Totalizing System / Concept -> Isolate Stubborn Particular That Refuses Classification',
        textualApplication:
          'Highlight awkward, unassimilable details or silences in a narrative that disrupt tidy moral summaries and keep ethical unease alive.',
        blindSpot:
          'Relentless negativity can leave little room for constructive collective joy, repair, or practical solidarity.',
      },
      {
        name: 'Instrumental Reason vs. Mimesis Diagnosis',
        formula: 'Calculative Mastery of Nature -> Repressed Sensuous Affinity Returning in Art',
        textualApplication:
          'Read metaphors of calculation, measurement, and mastery alongside moments of vulnerable sensory wonder to uncover the hidden cost of modern progress.',
        blindSpot:
          'Sweeping critique of Enlightenment rationality can blur distinctions between democratic rights and authoritarian administration.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'In the artwork’s tense formal "truth content," decoded through philosophical immanent critique.',
        contrast: 'Rejects both naive biographical expression and mindless consumer enjoyment.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Art is the negative mirror of a damaged world: by refusing to replicate society’s illusions, it tells the truth about reality.',
        contrast: 'Overturns Lukácsian socialist realism in favor of modernist formal dissonance.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Subjective craftsperson who achieves objectivity only by surrendering ego to the historical demands of artistic material.',
        contrast: 'Rejects both romantic vanity and party-line propagandist authorship.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Vigilant, unpacified philosophical interpreter resisting effortless consumption and emotional manipulation.',
        contrast: 'Opposes Culture Industry distraction and cozy sentimental identification.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Preserves memory of suffering and keeps alive a fragile negative promise of happiness (promesse de bonheur).',
        contrast: 'Opposes utilitarian propaganda and commercial entertainment alike.',
      },
    ],
  },

  beauvoir: {
    axioms: [
      {
        title: 'One Is Not Born, But Rather Becomes, a Woman',
        statement:
          'No biological, psychological, or economic destiny determines the figure the female human assumes in society; civilization as a whole produces the intermediate creature labeled "feminine."',
        implication:
          'Literary portraits of "eternal feminine nature" are never neutral observations—they are cultural scripts actively manufacturing gendered subjectivity.',
      },
      {
        title: 'Woman as Absolute Other',
        statement:
          'Inverting Hegel’s reciprocal Master–Slave struggle, patriarchy casts man as the unmarked Subject (the Absolute) and woman as the inessential, permanent Other defined solely in relation to him.',
        implication:
          'Critics must expose how canonical literature uses women as symbolic mirrors, muses, monsters, or landscapes rather than autonomous projects.',
      },
      {
        title: 'Transcendence vs. Immanence',
        statement:
          'Existential freedom requires transcendence—open-ended creative projects into the future—whereas patriarchal institutions confine women to immanence: repetitive maintenance, passivity, and objecthood.',
        implication:
          'Narrative structure itself is gendered: male protagonists embark on quests of becoming, while female characters are routinely trapped in domestic stasis or decorative waiting.',
      },
      {
        title: 'Situated Freedom and Ambiguity',
        statement:
          'Against Sartre’s overly absolute freedom, human liberty is always embodied and historically situated; liberation is never solitary because one’s own freedom depends on willing the freedom of others.',
        implication:
          'Literature uniquely illuminates existential ethics because novels stage concrete, ambiguous, embodied situations that abstract philosophical treatises flatten.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Myth-Criticism and the Manufacture of the Eternal Feminine',
        body:
          'Long before Roland Barthes’s Mythologies, Simone de Beauvoir devoted a monumental section of The Second Sex (1949) to literary myth-criticism—dissecting Montherlant, D. H. Lawrence, Claudel, Breton, and Stendhal to expose how male literary genius constructs the "Myth of Woman." Because Woman is denied reciprocal subjectivity, male writers can project every contradictory desire and dread onto her: she is simultaneously Mother Earth and devouring abyss, pure Virgin and treacherous seductress, silent nature and enigmatic Sphinx. Beauvoir demonstrates that these archetypal literary tropes are not tributes to women; they are ideological cages replacing living, messy, finite individuals with static masculine fantasies.',
      },
      {
        heading: 'The Metaphysical Novel and Situated Embodiment',
        body:
          'In her essays on literature and her own novels (She Came to Stay, The Mandarins), Beauvoir articulated a philosophy of the "metaphysical novel." Unlike a philosophical system that dissolves lived ambiguity into clean abstractions, fiction plunges the reader into the temporal, bodily, uncertain unfolding of concrete choices where no god or moral rulebook guarantees innocence. Crucially, Beauvoir insists that the body is not an inert biological fate, but a "situation"—the lived interface through which we grasp the world and are grasped by social gazes. Literary analysis must therefore trace how gendered embodiment, legal dependency, and internalized bad faith collide inside a character’s struggle for voice.',
      },
      {
        heading: 'From Existential Feminism to Gender Performativity and Intersectionality',
        body:
          'Beauvoir’s distinction between biological sex and culturally constructed gender became the single most generative premise of twentieth-century feminist literary theory. Kate Millett and Sandra Gilbert & Susan Gubar extended her critique of male literary myths; Hélène Cixous and Luce Irigaray debated her view of female embodiment; and Judith Butler famously radicalized "one becomes a woman" in Gender Trouble—arguing that even "sex" itself is discursively framed through repeated performative acts. Across every wave of feminism, Beauvoir remains the foundational architect who turned existential phenomenology into liberation criticism.',
      },
    ],
    mechanisms: [
      {
        name: 'Subject / Absolute Other Asymmetry Audit',
        formula: 'Unmarked Universal Subject (Self) vs. Relational Mirror / Muse / Threat (Other)',
        textualApplication:
          'Examine whose consciousness anchors a text’s universal human dilemmas and whether female characters exist as autonomous subjects or purely as catalysts for male self-discovery.',
        blindSpot:
          'Early existential vocabulary can sometimes undervalue caregiving labor by classifying domestic maintenance too quickly under "immanence."',
      },
      {
        name: 'Myth of the Eternal Feminine Deconstruction',
        formula: 'Contradictory Archetypes (Angel / Temptress / Nature) -> Expose Male Fantasy Projection',
        textualApplication:
          'Catalog contradictory feminine metaphors applied to a single character to prove the text is staging a projection of masculine anxiety rather than depicting a real person.',
        blindSpot:
          'Requires intersectional expansion (hooks, Crenshaw) because racialized women face distinct, historically specific myths beyond white European femininity.',
      },
      {
        name: 'Transcendence vs. Immanence Plot Mapping',
        formula: 'Future-Oriented Quest & Creation (Transcendence) vs. Repetitive Stasis & Waiting (Immanence)',
        textualApplication:
          'Compare the temporal trajectories granted to male and female characters in a novel: who is permitted to act upon the world, and who is confined to preserving or waiting?',
        blindSpot:
          'Must avoid assuming masculine models of heroic conquest are the sole valid definition of human transcendence.',
      },
      {
        name: 'Situated Freedom & Complicity Diagnosis',
        formula: 'Structural Constraint (Situation) <-> Choice, Resistance, or Bad Faith',
        textualApplication:
          'Analyze how a character navigates genuine oppression without stripping her of moral agency or blaming her for systemic barriers.',
        blindSpot:
          'Balancing structural determinism and existential agency demands careful historical sensitivity to each text’s epoch.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Forged in situated, embodied existential projects colliding with cultural myths and social gazes.',
        contrast: 'Rejects biological essentialism and disembodied formalist abstraction.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Literature exposes lived ambiguity and demystifies patriarchal myths masquerading as eternal nature.',
        contrast: 'Reframes realism into existential disclosure of situated freedom.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Historically situated witness and creator whose literary forms either perpetuate or shatter cultural mythologies.',
        contrast: 'Counters claims of gender-neutral "universal" male authorship.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Active existential interlocutor invited into concrete ethical ambiguity and reciprocal recognition.',
        contrast: 'Rejects passive acceptance of naturalized gender roles.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Communicates the irreducible ambiguity of lived existence and opens horizons of mutual human freedom.',
        contrast: 'Opposes both patriarchal propaganda and sterile, apolitical formalism.',
      },
    ],
  },

  barthes: {
    axioms: [
      {
        title: 'Myth as Depoliticized Speech',
        statement:
          'Myth is a second-order semiological system that hijacks ordinary cultural signs—wrestling, wine, magazine covers—and transforms contingent bourgeois history into seemingly eternal, innocent "Nature."',
        implication:
          'Every everyday cultural artifact can be read with the same semiotic precision once reserved for canonical poetry.',
      },
      {
        title: 'The Death of the Author and Birth of the Reader',
        statement:
          'A text is not a line of words releasing a single "theological" message from an Author-God, but a multidimensional tissue of quotations drawn from innumerable centers of culture; its unity lies not in its origin, but in its destination—the reader.',
        implication:
          'Hunting for "what the author really meant" artificially arrests the play of language; criticism becomes active plural reading rather than detective biography.',
      },
      {
        title: 'Readerly (Lisible) vs. Writerly (Scriptible) Texts',
        statement:
          'In S/Z, Barthes contrasts "readerly" texts—which invite passive consumption of fixed meanings—with "writerly" texts that make the reader a co-producer actively weaving meaning across five interlocking codes.',
        implication:
          'Even a classic realist novella like Balzac’s Sarrasine can be unlocked as a plural, braided network rather than a single linear plot.',
      },
      {
        title: 'Plaisir vs. Jouissance (Bliss)',
        statement:
          'In his late turn toward the body and affect, Barthes distinguishes comfortable cultural pleasure (plaisir) from ecstatic bliss (jouissance)—the unsettling textual rupture that shatters our stable ego and linguistic habits.',
        implication:
          'Reading is not purely cold semiotic calculation; it is an erotic, bodily encounter with grain, rhythm, and sudden punctum.',
      },
    ],
    treatiseSections: [
      {
        heading: 'From Structuralist Semiology to the Plural Galaxy of Signifiers',
        body:
          'Roland Barthes’s career traces—and actively propelled—the decisive bridge from high Structuralism to Poststructuralism. In Mythologies (1957), he applied Saussure’s signifier/signified model to mass culture, demonstrating how a Paris-Match cover showing a young Black soldier saluting the French flag converts brutal imperial reality into a supposedly natural image of happy French universality. By 1970, in S/Z, Barthes exploded structuralism’s dream of a single master narrative grammar: slicing Balzac’s novella Sarrasine into 561 microscopic "lexias," he mapped five braided voices—Hermeneutic (enigma), Proairetic (action), Semic (connotation), Symbolic (antithesis), and Cultural (shared reference)—proving that a classic text is not a closed box with one bottom, but a starry sky of plural codes.',
      },
      {
        heading: 'From Work to Text: Dismantling the Author-God',
        body:
          'In his iconic twin manifestos The Death of the Author (1967) and From Work to Text (1971), Barthes performed the most famous conceptual reclassification in modern literary theory. The "Work" is a physical book held in the hand, owned by a father-author, housed on a library shelf, and sealed with a definitive biographical meaning. The "Text" is a methodological field of play—irreducibly plural, woven from anonymous intertextual threads, experienced only in an activity of production. Far from celebrating nihilistic randomness, Barthes liberated reading from institutional obedience: once the Author-God exits the stage, the reader steps into creative, ethical, and joyful responsibility for meaning.',
      },
      {
        heading: 'The Late Barthes: Grain of the Voice, Punctum, and Intimate Criticism',
        body:
          'Refusing to harden into a grim doctrinaire theorist, late Barthes turned toward love, grief, photography, and bodily sensation (The Pleasure of the Text, A Lover’s Discourse, Camera Lucida). His distinction between studium (polite cultural interest in an image) and punctum (the accidental, piercing detail that wounds the viewer personally) anticipated twenty-first-century affect theory and postcritique (Sedgwick, Felski). Barthes proves that piercing ideology critique and tender, passionate aesthetic love need not be enemies.',
      },
    ],
    mechanisms: [
      {
        name: 'Second-Order Myth Demystification',
        formula: 'Denotative Sign -> Hijacked as Signifier -> Connotative Ideological Myth ("Nature")',
        textualApplication:
          'Take an iconic cultural scene, advertisement, or literary trope and peel apart its literal surface from the naturalized ideological worldview it silently smuggles in.',
        blindSpot:
          'Early semiotic demystification can position the critic as an isolated ironist hovering smugly above everyday enjoyment (a trap late Barthes himself acknowledged).',
      },
      {
        name: 'Five-Code Lexia Braiding (S/Z Method)',
        formula: 'Hermeneutic (Enigma) + Action + Semic + Symbolic + Cultural Codes',
        textualApplication:
          'Break a dense paragraph into brief reading units (lexias) and tag which of the five codes fire simultaneously, exposing how "simple realism" is actually a dense polyphonic weave.',
        blindSpot:
          'Extremely granular; best used on pivotal passages rather than sustained mechanically across a 500-page novel.',
      },
      {
        name: 'Intertextual Tissue Tracing',
        formula: 'Apparent Authorial Originality -> Uncover Anonymous Echoes, Quotations & Cultural Codes',
        textualApplication:
          'Read a protagonist’s "spontaneous" confession of love or grief as an assemblage of inherited literary scripts, proverbs, and cultural citations.',
        blindSpot:
          'Dissolving the author entirely can erase the political urgency of marginalized authors fighting for historical visibility and voice (a vital critique from feminist and Black theorists).',
      },
      {
        name: 'Studium vs. Punctum / Plaisir vs. Jouissance Check',
        formula: 'Expected Cultural Code (Studium / Plaisir) <-> Disruptive Piercing Detail (Punctum / Jouissance)',
        textualApplication:
          'Distinguish the smoothly coded passages that confirm a reader’s cultural comfort from the jagged, eccentric textual moment that pierces complacency.',
        blindSpot:
          'Highly subjective; requires careful writing so personal punctum becomes intersubjectively illuminating.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Woven dynamically at the destination—in the plural intertextual space activated by the reader.',
        contrast: 'Overturns intentionalism, biographical criticism, and closed structuralist certainty.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Realism is itself a rhetorical code ("the reality effect") manufacturing the illusion of direct reference.',
        contrast: 'Exposes realistic "detail" as semiotic convention rather than transparent window.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Modern "scriptor" born simultaneously with the text, mixing pre-existing cultural writings rather than originating ex nihilo.',
        contrast: 'Iconic rupture with Romantic genius and authoritative biographical criticism.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Co-producer of the writerly text and passionate participant in textual pleasure and bliss.',
        contrast: 'Transforms reading from passive consumerism into active creative play.',
      },
      {
        axis: 'Function of Literature',
        stance: 'De-naturalizes bourgeois mythologies while opening spaces of linguistic play, erotic bliss, and perceptual freedom.',
        contrast: 'Bridges sharp semiotic critique with sensuous aesthetic love.',
      },
    ],
  },

  fanon: {
    axioms: [
      {
        title: 'Colonialism as Epidermalization and Psychic Alienation',
        statement:
          'Racist empire does not merely occupy territory; it colonizes the interior psyche, forcing Black subjects to inhabit an imposed "epidermal racial schema" ("Look, a Negro!") that shatters bodily ease into alienated white-masked mimicry.',
        implication:
          'Literary analysis of colonial texts must diagnose both geopolitical violence and the intimate psychic wounds etched into language, desire, and self-perception.',
      },
      {
        title: 'Language Is Taking On a World',
        statement:
          'To speak a language is to assume a culture and support the weight of a civilization; mastering the colonizer’s immaculate French promises honorary humanity while secretly reinforcing imperial hierarchy.',
        implication:
          'Grammar, accent, translation, and literary style in colonial settings are frontline arenas of domination and insurgency.',
      },
      {
        title: 'The Manichean Architecture of the Colonial World',
        statement:
          'Unlike European class societies mediated by schools and ideology, the colonial world is cut rigidly in two—the gleaming settler town and the starved native quarter—sustained directly by naked police force and dehumanizing zoology.',
        implication:
          'Postcolonial criticism refuses polite universalism that masks structural colonial violence; spatial geography in literature encodes imperial power.',
      },
      {
        title: 'From Assimilation to Fighting National Culture',
        statement:
          'Colonized intellectuals pass through three phases—imitative assimilation, nostalgic celebration of a frozen past, and finally a revolutionary "fighting literature" forged alongside living popular struggle to birth a genuinely new humanism.',
        implication:
          'Decolonial literature is neither imitation of Europe nor museum folklore; it invents new forms, rhythms, and solidarities in the crucible of liberation.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Sociogeny, Psychoanalysis, and the Shattered Mirror',
        body:
          'Trained as a psychiatrist in Martinique and France before joining the Algerian Revolution, Frantz Fanon radically reinvented psychoanalysis, Marxism, and existential phenomenology simultaneously. In Black Skin, White Masks (1952), he proves that Freud’s family-centered Oedipus complex and Hegel’s reciprocal Master–Slave dialectic both collapse in the colony: here, the white gaze refuses reciprocity altogether, fixing the colonized subject as an object among objects before a single word is spoken. To explain this, Fanon introduces "sociogeny" alongside phylogeny and ontogeny—demonstrating that psychic neurosis under racism is socially manufactured by imperial institutions, novels, comic books, and adventure tales that train colonized children to identify with white explorers against "savages."',
      },
      {
        heading: 'Colonial Spatiality, Narrative Form, and Decolonial Culture',
        body:
          'In The Wretched of the Earth (1961), dictated while dying of leukemia at thirty-six, Fanon widens his lens from individual alienation to global decolonization. His chapter "On National Culture" offers one of the twentieth century’s sharpest theories of literary history: imperialism does not merely conquer the present; it turns back upon the colonized people’s past to distort, disfigure, and empty it. Yet Fanon warns equally against romanticizing a static pre-colonial essence (which risks mirroring colonial exoticism) and against post-independence national elites who merely swap skins while preserving neocolonial exploitation. Authentic decolonial art transforms storytelling itself—turning hushed oral legends into living collective urgency.',
      },
      {
        heading: 'From Revolutionary Psychiatry to Global Postcolonial Theory',
        body:
          'Fanon stands as the indispensable crossroads of twentieth- and twenty-first-century critical theory. Edward Said drew on Fanon’s analysis of imperial representation; Homi Bhabha reread Black Skin, White Masks through Lacanian ambivalence and mimicry; Sylvia Wynter radicalized his "sociogenic principle" to rethink what it means to be human; Ngũgĩ wa Thiong’o extended his linguistic critique into Decolonising the Mind; and Achille Mbembe and bell hooks continually return to Fanon’s fierce demand for a new, non-Eurocentric humanism.',
      },
    ],
    mechanisms: [
      {
        name: 'Epidermal Gaze & Sociogenic Diagnosis',
        formula: 'External Racist Naming -> Shattered Bodily Schema -> Internalized Alienation vs. Resistance',
        textualApplication:
          'Track moments in a narrative where a racialized character is abruptly objectified by an external gaze, examining how syntax and interior monologue register psychic fracture or counter-assertion.',
        blindSpot:
          'Fanon’s mid-century gender analyses (especially regarding Black women’s desire in Black Skin, White Masks) carry patriarchal blind spots rigorously critiqued by feminist and queer scholars.',
      },
      {
        name: 'Manichean Spatial Geography Audit',
        formula: 'Settler Space (Lit, Paved, Humanized) <-> Native Quarter (Crowded, Policed, Animalized)',
        textualApplication:
          'Map physical borders, checkpoints, architecture, and animalizing metaphors across a novel to uncover the spatial logic of colonial or racialized power.',
        blindSpot:
          'Can under-emphasize hybrid borderlands and ambiguous contact zones unless paired with Bhabha’s or Gloria Anzaldúa’s lenses.',
      },
      {
        name: 'Three-Phase Colonial Intellectual Arc',
        formula: '1. Assimilation / Mimicry -> 2. Nostalgic Immersion -> 3. Revolutionary Fighting Literature',
        textualApplication:
          'Locate where a colonial or postcolonial text sits along Fanon’s trajectory, testing whether it merely echoes imperial canons, exoticizes the past, or invents transformative form.',
        blindSpot:
          'Works that are intimate, lyrical, or experimental without overt national revolution can be misjudged if the schema is applied dogmatically.',
      },
      {
        name: 'Colonial Cultural Archive Interrogation',
        formula: 'Children’s Stories / Popular Tropes -> Uncover How Texts Train Identification With Empire',
        textualApplication:
          'Analyze seemingly innocent adventure fiction, textbooks, or travel narratives to reveal how they coerce colonized readers into identifying against themselves.',
        blindSpot:
          'Needs pairing with active audience reception studies to capture how readers also mock and subvert imperial texts.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Forged in the sociogenic clash between colonial domination, language, and insurgent collective liberation.',
        contrast: 'Breaks with both Eurocentric universalism and ahistorical clinical psychoanalysis.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Colonial narratives actively fabricate dehumanizing realities; decolonial literature shatters those illusions to remake human possibility.',
        contrast: 'Refuses neutral mimesis under conditions of imperial violence.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Engaged witness and cultural combatant shedding alienated assimilation to think alongside popular struggle.',
        contrast: 'Rejects detached cosmopolitan elitism and exoticizing self-display.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Summoned out of passive complicity or internalized inferiority into critical awakening and solidarity.',
        contrast: 'Disrupts voyeuristic consumption of suffering.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Decolonizes consciousness, dismantles Manichean myths, and invents the language of a new planetary humanism.',
        contrast: 'Opposes both aesthetic escapism and stagnant museum nationalism.',
      },
    ],
  },

  foucault: {
    axioms: [
      {
        title: 'Power/Knowledge (Pouvoir-Savoir) Is Productive, Not Merely Repressive',
        statement:
          'Power does not operate simply by saying "no" from a king’s throne; it circulates capillarically through clinics, schools, prisons, and books—actively producing truths, disciplines, and types of human subjects.',
        implication:
          'Literature is never merely censored by external power; genres like the confession, novel, and case study actively help manufacture modern subjectivity.',
      },
      {
        title: 'Discourse and Historical Epistemes',
        statement:
          'Every historical epoch is governed by an underlying episteme—an unconscious archive of rules determining what statements can even count as true, rational, or thinkable within that era.',
        implication:
          'Criticism performs "archaeology" and "genealogy": rather than hunting timeless human nature in old texts, it maps the discontinuous historical grids that made certain thoughts possible.',
      },
      {
        title: 'The Author-Function Over the Biographical Author',
        statement:
          'In What Is an Author? (1969), Foucault replaces the living writer with the "author-function"—a legal, institutional, and classificatory mechanism created by copyright, censorship, and scholarship to police and limit the proliferation of meaning.',
        implication:
          'Instead of asking "Who really wrote this from their soul?", ask: "What modes of circulation, prestige, and control does this author-name enforce?"',
      },
      {
        title: 'Panopticism, Discipline, and Biopower',
        statement:
          'Modern societies govern less through public spectacle of torture than through internalized surveillance (the Panopticon), normalizing judgment, and biopolitical management of populations and sexuality.',
        implication:
          'Nineteenth- and twentieth-century narrative forms—especially omniscient realist policing and confessional autobiography—mirror and contest disciplinary surveillance.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Archaeology, Genealogy, and the Discursive Construction of Truth',
        body:
          'Michel Foucault permanently reoriented literary and cultural criticism away from "What does this text mean?" toward "How does this discourse function, and what power relations make it sayable?" In his early "archaeological" phase (The Order of Things, The Archaeology of Knowledge), he uncovered abrupt historical ruptures separating Renaissance resemblance, Classical representation, and Modern "Man"—predicting famously that the figure of Man could be erased "like a face drawn in sand at the edge of the sea." In his Nietzschean "genealogical" turn (Discipline and Punish, The History of Sexuality), Foucault demolished the comforting "repressive hypothesis": Victorian society did not silence sex; it incited an obsessive explosion of medical, legal, literary, and confessional discourses that sorted bodies into "normal" and "perverse" species.',
      },
      {
        heading: 'The Author-Function, Confession, and Disciplinary Narrative',
        body:
          'Responding obliquely to Barthes’s Death of the Author, Foucault argued that simply declaring the author dead is not enough—we must study the empty space left behind and trace the institutional work performed by the "author-function." Scientific treatises dropped the necessity of an author-name in the seventeenth century, whereas literary texts simultaneously demanded one as copyright law and penal liability crystallized. Meanwhile, D. A. Miller and New Historicists (Stephen Greenblatt) extended Foucault’s panoptic model directly into literary form: omniscient third-person realism acts like a benevolent surveillance tower monitoring characters’ inner secrets, while modern autobiography inherits the religious and psychiatric compulsion to confess one’s "deepest truth."',
      },
      {
        heading: 'From Power/Knowledge to Postcolonial, Queer, and Surveillance Studies',
        body:
          'Few twentieth-century thinkers reshaped more subfields simultaneously. Edward Said built Orientalism directly upon Foucauldian discourse analysis to expose how Western scholarship fabricated "the Orient" as an object of imperial mastery; Judith Butler and Eve Kosofsky Sedgwick harnessed Foucault’s History of Sexuality to launch queer theory; and bell hooks engaged his analysis of discourse while insisting that lived resistance and embodied voices from the margin remain vital. Wherever there is power, Foucault insists, there is resistance—and late in life he turned to ancient practices of "care of the self" and fearless truth-telling (parrhesia) to explore ethics as creative self-fashioning.',
      },
    ],
    mechanisms: [
      {
        name: 'Discursive Regime & Exclusion Audit',
        formula: 'What Counts as Sayable / True <-> What Is Banished as Mad, Deviant, or Unthinkable',
        textualApplication:
          'Read a novel alongside contemporaneous medical, legal, or pedagogical texts to map the shared institutional discourse governing how characters judge sanity, gender, or crime.',
        blindSpot:
          'Can downplay individual aesthetic uniqueness by dissolving literary masterpieces into vast anonymous archives of institutional discourse.',
      },
      {
        name: 'Author-Function Institutional Trace',
        formula: 'Proper Name of Author -> Track Legal Liability, Canon Grouping & Meaning Policing',
        textualApplication:
          'Examine how invoking an author’s biography or prestige is used to smooth away contradictions inside a text or exclude rival interpretations.',
        blindSpot:
          'As feminist and postcolonial critics note, erasing authorial identity hits differently for historically silenced writers newly claiming public authority.',
      },
      {
        name: 'Panoptic Surveillance & Confessional Form Analysis',
        formula: 'Omniscient Gaze / Self-Monitoring -> Internalized Normality & Compelled Truth-Telling',
        textualApplication:
          'Analyze third-person omniscience, diaries, and interrogation scenes as technologies of visibility that train characters to police their own thoughts.',
        blindSpot:
          'Over-generalizing panopticism can make power look inescapable, minimizing collective solidarity and overt political rebellion.',
      },
      {
        name: 'Reverse Discourse & Parrhesia Mapping',
        formula: 'Imposed Stigmatizing Label -> Appropriated & Subverted as Site of Counter-Truth',
        textualApplication:
          'Trace how marginalized speakers hijack the very vocabulary originally invented to classify and control them, turning stigma into fearless truth-telling.',
        blindSpot:
          'Requires historical anchoring so aesthetic self-fashioning is not mistaken for structural material emancipation.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Inside historically specific discursive formations and power/knowledge regimes governing what can be stated.',
        contrast: 'Rejects deep interior psychological essence, timeless canons, and sovereign authorial intent.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Discourses do not merely describe pre-existing realities; they systematically form the objects and subjects of which they speak.',
        contrast: 'Transforms mimesis into historical production of truth-regimes.',
      },
      {
        axis: 'Status of the Author',
        stance: 'An institutional "author-function" indexing legal ownership, taxonomy, and boundaries of interpretation.',
        contrast: 'Historicizes both Romantic genius and Barthes’s abstract textual play.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Genealogical analyst exposing the contingent historical rules behind seemingly natural "truths."',
        contrast: 'Opposes reverent monument-worship and naive empathetic identification.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Simultaneously participates in disciplinary normalization and opens transgressive "limit-experiences" that fracture existing epistemes.',
        contrast: 'Refuses both pure aesthetic innocence and simplistic hero-versus-power binaries.',
      },
    ],
  },

  baudrillard: {
    axioms: [
      {
        title: 'The Precession of Simulacra',
        statement:
          'In postmodern media culture, the map no longer copies the territory: the model precedes and generates the real, inaugurating "hyperreality"—copies without originals that feel more vivid than empirical life.',
        implication:
          'Classical literary mimesis collapses completely when there is no untouched original reality left outside mediation for a text to mirror.',
      },
      {
        title: 'The Four Successive Orders of the Image',
        statement:
          'Representation mutates through four historical phases: (1) faithful reflection of reality, (2) masking/perverting reality, (3) masking the absence of reality, and (4) pure simulacrum bearing zero relation to any reality whatsoever.',
        implication:
          'Critics can diagnose exactly which semiotic regime a text inhabits—from realist mirror to ideological mask to full hyperreal simulation.',
      },
      {
        title: 'Sign-Exchange Value Over Use Value',
        statement:
          'Extending Marx and Saussure, late capitalism shifts from material utility (use value) and labor equivalence (exchange value) to sign value—where commodities, brands, and texts circulate primarily as prestige codes.',
        implication:
          'Postmodern narratives, consumer aesthetics, and digital feeds operate as closed circuits of sign-differentiation detached from material need.',
      },
      {
        title: 'The Implosion of Meaning and the Desert of the Real',
        statement:
          'Hyper-saturation of information and media spectacles destroys genuine meaning rather than expanding it, inducing nostalgic panic-production of "authenticity" (like Disneyland concealing that all of America is already simulated).',
        implication:
          'Hyper-realistic media, reality TV, and nostalgic retro-fiction often function as deterrence machines disguising the disappearance of shared historical reality.',
      },
    ],
    treatiseSections: [
      {
        heading: 'From Plato’s Third Remove to Simulation Without Original',
        body:
          'Jean Baudrillard delivers the ultimate postmodern plot twist to the 2,400-year drama begun in Plato’s Republic. Plato worried that poetic images were degraded third-hand copies of eternal Forms; Marx worried that ideology distorted material reality; Baudrillard announces a far stranger condition: simulation. To dissimulate is to pretend not to have what you have; to simulate is to feign to have what you don’t—threatening the very distinction between "true" and "false," "real" and "imaginary." Opening Simulacra and Simulation (1981) with Borges’s fable of imperial cartographers whose empire-sized map rots away over the actual land, Baudrillard flips the allegory: today it is the real territory whose shreds slowly rot across the vast expanse of the digital and televisual map.',
      },
      {
        heading: 'Hyperreal Poetics, Media Events, and Literary Postmodernism',
        body:
          'Baudrillard’s theory became the decisive interpretive key for postmodern fiction, cyberpunk, and media literature—from Don DeLillo’s White Noise ("the most photographed barn in America") to Thomas Pynchon, Kathy Acker, and The Matrix (which literally hides a hollowed-out copy of Simulacra and Simulation on screen). In his infamous 1991 essays The Gulf War Did Not Take Place, Baudrillard did not deny that bombs killed real people; he argued that the war was pre-scripted, sanitized, and experienced globally as a real-time video-game simulation whose media model overruled traditional military reality. Literary criticism after Baudrillard must read texts not as windows onto "life," but as interfaces navigating competing layers of simulation, retro-nostalgia, and mediated spectacle.',
      },
      {
        heading: 'From Hyperreality to Virtual Realism and AI Culture',
        body:
          'Situated at the heart of the Philosophical Nucleus, Baudrillard marks the radical inversion point between classical ontology and twenty-first-century virtuality. Critics rightly challenge his sweeping fatalism and cynical tone—pointing out that material hunger, climate collapse, and embodied violence stubbornly refuse to dissolve into pure sign-play, while philosophers like David Chalmers counter him directly by arguing that virtual worlds are genuinely real rather than fake illusions. Yet in an age of generative media, algorithmic feeds, deepfakes, and synthetic personas, Baudrillard’s diagnostic taxonomy of the four orders of the image has never been more urgent.',
      },
    ],
    mechanisms: [
      {
        name: 'Four Orders of the Image Diagnostic',
        formula: '1. Faithful Reflection -> 2. Ideological Mask -> 3. Masking Absence -> 4. Pure Simulacrum',
        textualApplication:
          'Locate where a text’s representations sit across Baudrillard’s four phases—asking whether a scene still hides a suppressed truth or circulates as self-contained simulation.',
        blindSpot:
          'Can prematurely declare material reality "dead," underestimating embodied suffering, ecological limits, and grassroots political agency.',
      },
      {
        name: 'Deterrence & Nostalgia Machine Audit',
        formula: 'Explicitly "Fake" Zone (Theme Park / Satire) -> Conceals That Surrounding "Normal" World Is Simulated',
        textualApplication:
          'Examine overtly artificial spaces or nostalgic revivals in a novel to see how they reassuringly manufacture an illusion of "realness" for the rest of the fictional world.',
        blindSpot:
          'Sweeping irony can overlook sincere cultural memory and communities reclaiming heritage against erasure.',
      },
      {
        name: 'Sign-Value & Brand Code Reading',
        formula: 'Object / Setting -> Strip Practical Utility -> Decode Prestige & Lifestyle Sign-System',
        textualApplication:
          'Analyze consumer objects, media buzzwords, and stylized identities in contemporary fiction as pure relational status signifiers disconnected from use.',
        blindSpot:
          'Can blur real material scarcity and class exploitation into generalized consumer spectacle.',
      },
      {
        name: 'Information Implosion Trace',
        formula: 'Total Media Saturation -> Collapse of Critical Distance & Authentic Event',
        textualApplication:
          'Track how constant live coverage, screens, or gossip loops within a narrative drain tragic events of shock and convert catastrophe into ambient entertainment.',
        blindSpot:
          'Fatalistic tone offers few constructive tools for democratic media literacy or counter-public organizing.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Imploded inside self-referential circuits of signifiers and media models where depth disappears into surface.',
        contrast: 'Radicalizes Saussure and Barthes until even ideological "hidden depth" (Marx, Freud) vanishes.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Hyperreality: models precede, generate, and displace the real into copies without originals.',
        contrast: 'Ultimate inversion of Plato’s Form-to-copy hierarchy and direct foil to David Chalmers’s virtual realism.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Remix node inside an already-simulated media matrix rather than an original witness of unmediated life.',
        contrast: 'Dissolves both Romantic originality and classic realist documentation.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Saturated media spectator—alternately seduced by hyperreal screens or practicing ironic fatal strategies.',
        contrast: 'Challenges traditional Enlightenment faith in sober, rational ideological awakening.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Exposes the mechanics of simulation, stages the uncanny vertigo of hyperreality, and resists smooth algorithmic capture through enigma.',
        contrast: 'Replaces moral realism with diagnostic media-ontology.',
      },
    ],
  },

  derrida: {
    axioms: [
      {
        title: 'Critique of Logocentrism and the Metaphysics of Presence',
        statement:
          'From Plato to Saussure, Western philosophy has privileged live speech (assumed immediate self-presence of thought) while demoting writing as a secondary, dangerous, derivative supplement.',
        implication:
          'Whenever a text appeals to an untouched origin, pure nature, or self-evident voice outside language, deconstruction reveals that "writing" (absence, spacing, mediation) was already operating inside it.',
      },
      {
        title: 'Différance: To Differ and to Defer',
        statement:
          'Meaning is never fully present in any single sign; it is produced by différance—the endless spatial differentiation between signs coupled with the perpetual temporal deferral of final presence.',
        implication:
          'No reading ever locks down an exhaustive, sealed meaning; every sign carries the ghost-trace of absent signs that both enable and destabilize it.',
      },
      {
        title: 'Il n’y a pas de hors-texte ("There Is No Outside-Text")',
        statement:
          'Far from claiming the physical world does not exist, Derrida argues that nothing can be accessed without context, framing, trace, and interpretive mediation—there is no raw, context-free ground halting reading.',
        implication:
          'Literary criticism cannot appeal to authorial intention or "pure history" as an unmediated tribunal; history and biography are themselves complex texts requiring rigorous reading.',
      },
      {
        title: 'Double Gesture: Inversion and Displacement of Binaries',
        statement:
          'Deconstruction does not merely smash concepts into rubble; it carefully inhabits a text’s ruling binary (speech/writing, nature/culture, masculine/feminine), exposes the dominant term’s hidden dependence on the subordinated term, and displaces the hierarchy through undecidables (pharmakon, supplement, specter).',
        implication:
          'A deconstructive close reading is extraordinarily patient and textually faithful—finding the exact aporia where a text’s rhetoric unravels its own declared logic.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Grammatology, the Supplement, and the Logic of the Undecidable',
        body:
          'Jacques Derrida’s explosive 1967 trilogy—Of Grammatology, Writing and Difference, and Speech and Phenomena—dismantled the structuralist quest for a stable scientific "center" organizing language and literature. Reading Jean-Jacques Rousseau’s Confessions and Plato’s Phaedrus with microscopic philological precision, Derrida uncovered the paradoxical logic of the "supplement" and the "pharmakon." Rousseau insists that writing is merely an unnatural supplement added onto pure natural speech—yet Rousseau simultaneously confesses that he must write in order to restore the very presence speech fails to secure. The supposedly secondary outsider turns out to be structurally indispensable to the pure insider. Likewise, Plato’s pharmakon signifies both "remedy" and "poison" simultaneously—an undecidable hinge that translators forcibly split apart to keep Plato’s binary tidy.',
      },
      {
        heading: 'Iterability, Signature, and the Philosophy of Literature',
        body:
          'For Derrida, literature is not a quaint aesthetic pastime on the margins of philosophy; it is the "strange institution" that allows one to say anything in any way, laying bare the radical iterability of all language. Every sign—even a legal signature or spoken promise—can only function because it is repeatable in the absence of its original author and original context (a point famously debated with speech-act theorist John Searle). Consequently, literature is neither pure fiction cut off from reality nor a transparent vessel for a master thesis: it is the haunted threshold where philosophy’s dream of literal mastery inevitably collides with metaphor, citation, and unmasterable drift.',
      },
      {
        heading: 'From Deconstructive Close Reading to Postcolonial, Queer, and Ethical Turns',
        body:
          'Far from retreating into sterile wordplay, Derrida’s later work—Specters of Marx (1993), Of Hospitality, The Gift of Death—turned deconstruction explicitly toward justice, mourning, hauntology, democracy-to-come, and animal ethics ("The Animal That Therefore I Am"). Gayatri Spivak translated Of Grammatology and wielded deconstruction to dismantle colonial archives; Judith Butler adapted Derridean iterability to theorize gender performativity; Hélène Cixous and Barbara Johnson forged feminist deconstruction; and contemporary hauntology and animal studies continue to unfold the ethical stakes of welcoming the unassimilable Other.',
      },
    ],
    mechanisms: [
      {
        name: 'Binary Inversion & Undecidable Hinge',
        formula: 'Dominant Pole (A) / Subordinated Pole (B) -> Prove A Secretly Depends on B -> Displace System',
        textualApplication:
          'Locate a text’s central opposition (civilized/savage, original/copy, reason/passion) and find the exact passage where the privileged term collapses into what it claims to exclude.',
        blindSpot:
          'When imitated mechanically without Derrida’s historical and philosophical rigor, can degenerate into predictable claims that "every text simply contradicts itself."',
      },
      {
        name: 'Margin, Footnote & Parergon Excavation',
        formula: 'Apparent Ornamental Frame / Digression -> Show It Structurally Constitutes the Center',
        textualApplication:
          'Focus on a preface, footnote, throwaway metaphor, or "minor" detail that the text tries to brush aside, demonstrating that the main argument silently rests upon it.',
        blindSpot:
          'Can spend so much energy on peripheral aporias that urgent macro-political structures recede into the background.',
      },
      {
        name: 'Undecidable Lexeme (Pharmakon / Supplement) Trace',
        formula: 'Single Key Word Carrying Contradictory Senses -> Expose Translation / Ideological Smoothing',
        textualApplication:
          'Track a recurring pivot-word (such as "host/guest," "gift/poison," "save/spend") whose dual meanings split the text’s logic open from inside.',
        blindSpot:
          'Demands exceptional linguistic and etymological care so genuine textual tension is not confused with clever punning.',
      },
      {
        name: 'Hauntological Trace & Archive Listening',
        formula: 'Absent / Silenced Specter -> Track How It Disrupts Linear Present Presence',
        textualApplication:
          'Read ghosts, inheritances, and unfinished mourning in literature as ethical demands from the past and future that refuse smooth historical closure.',
        blindSpot:
          'Messianic "justice-to-come" can feel abstract when paired against immediate material demands for political redress.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Endlessly generated and deferred along differential traces (différance) across open, unsealable contexts.',
        contrast: 'Overturns Platonic presence, authorial sovereignty, and closed structuralist systems.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'No raw unmediated reality exists outside framing, trace, and context; textual mediation is constitutive of experience.',
        contrast: 'Dismantles naive empirical immediacy without denying ethical accountability to the Other.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Never fully present behind the signature; every text is structurally iterable in the author’s radical absence.',
        contrast: 'Refines Barthes’s Death of the Author through rigorous philosophy of writing and signature.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Patient, double-reading countersigner who honors the text’s exact letter while opening its silenced aporias.',
        contrast: 'Rejects both obedient paraphrase and sloppy "anything-goes" relativism.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Tests the limits of philosophy, law, and identity—safeguarding the radical openness of justice and hospitality to the Other.',
        contrast: 'Defends literature’s singular, irreducible right to say everything against dogmatic closure.',
      },
    ],
  },

  said: {
    axioms: [
      {
        title: 'Orientalism as an Imperial Corporate Institution',
        statement:
          'The "Orient" is not a neutral geographic fact, but a vast Western discursive archive—spanning novels, travelogues, philology, and colonial administration—that manufactures an exotic, backward, sensual East to define a rational, masculine, sovereign West.',
        implication:
          'Canonical European literature is deeply entangled with imperial power; aesthetic beauty never grants immunity from geopolitical complicity.',
      },
      {
        title: 'Worldliness of Texts and Critics',
        statement:
          'In The World, the Text, and the Critic (1983), Said rejects airless textual play: every literary text is "worldly"—produced in specific historical places, circulating through real institutions, and exerting material force.',
        implication:
          'Criticism must reconnect close textual analysis to geography, empire, exile, and human suffering without collapsing into reductive propaganda.',
      },
      {
        title: 'Contrapuntal Reading',
        statement:
          'Borrowing from polyphonic music, contrapuntal reading reads canonical metropolitan novels and repressed colonial histories simultaneously—making audible the silenced plantations, rebellions, and extractions sustaining European domesticity.',
        implication:
          'Jane Austen’s Mansfield Park cannot be fully understood without tracing Sir Thomas Bertram’s Antiguan sugar plantation that funds every English parlor conversation.',
      },
      {
        title: 'Secular Criticism and the Exilic Vantage',
        statement:
          'The critic’s calling is "secular" and oppositional—refusing tribal orthodoxy, nationalist piety, and academic guild jargon in order to speak truth to power from the unsettled perspective of the exile.',
        implication:
          'Literary humanism is rescued not by clinging to Eurocentric canons, but by opening them to planetary, democratic, and anti-imperial accountability.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Foucault Meets Gramsci: The Discursive Architecture of Empire',
        body:
          'Edward Said’s Orientalism (1978) inaugurated modern postcolonial literary studies by fusing Michel Foucault’s discourse analysis with Antonio Gramsci’s cultural hegemony and Erich Auerbach’s philological humanism. Whereas Foucault often treated discourse as an anonymous machine, Said insisted on tracking the decisive imprint of individual writers—Flaubert, Conrad, Nerval, Kipling—within the overarching imperial archive. Orientalism operates through "textual attitude": European travelers and administrators routinely trusted centuries of Western books about the East over the living voices of actual Egyptians, Indians, or Palestinians standing before them. By distinguishing "latent Orientalism" (unconscious, durable stereotypes of Eastern passivity and timelessness) from "manifest Orientalism" (shifting scholarly doctrines), Said showed how imperial fantasy survived across vastly different eras and literary styles.',
      },
      {
        heading: 'Contrapuntal Poetics and the Geography of the Novel',
        body:
          'In Culture and Imperialism (1993), Said refined his method to avoid simplistic villainization of canonical authors. The point of reading Mansfield Park, Great Expectations, or Heart of Darkness contrapuntally is not to ban Jane Austen or Charles Dickens from the syllabus; it is to read them far more richly and truthfully. Just as musical counterpoint weaves distinct melodic lines into a complex whole without erasing either voice, contrapuntal criticism traces both the metropolitan narrative of domestic courtship and the submerged imperial geography—Caribbean slavery, Australian penal colonies, Congo ivory extraction—that silently subsidizes the plot, while pairing canonical European texts directly with anticolonial writers (Césaire, Fanon, Ngũgĩ, Salih) who write back.',
      },
      {
        heading: 'From Secular Humanism to Global Postcolonial and World Literature',
        body:
          'Said’s steadfast commitment to philological care, musical elegance, and public intellectual courage set him apart from both bloodless poststructuralist jargon and dogmatic identity policing. While scholars like Aijaz Ahmad and Gayatri Spivak constructively debated his selective focus on elite male texts and his tension between Foucauldian determinism and humanist agency, Said’s conceptual triad—Orientalism, worldliness, and contrapuntal reading—remains the foundational bedrock for analyzing how narrative, geography, and empire construct one another across the modern globe.',
      },
    ],
    mechanisms: [
      {
        name: 'Contrapuntal Polyphony Reading',
        formula: 'Metropolitan Domestic Plot <-> Submerged Colonial Economy & Resistance Counter-Voice',
        textualApplication:
          'Locate brief, casual references to colonies, sugar, tea, military postings, or distant estates in a classic novel, then expand them to show how empire structures the core domestic drama.',
        blindSpot:
          'If focused exclusively on canonical European novels, can inadvertently re-center the West unless genuinely paired with colonized writers’ own aesthetic traditions.',
      },
      {
        name: 'Orientalist Binary & Textual Attitude Audit',
        formula: 'Western Rational Subject vs. Exotic / Timeless / Mute Eastern Object',
        textualApplication:
          'Expose where a narrative represents non-Western cultures as static, hyper-sensual, irrational, or incapable of self-representation—relying on inherited literary clichés rather than historical specificity.',
        blindSpot:
          'Early Orientalism models sometimes under-examined internal gendered and class differences within both colonizing and colonized societies.',
      },
      {
        name: 'Filiation vs. Affiliation Mapping',
        formula: 'Natural Biological / National Inheritance (Filiation) -> Chosen Cultural & Institutional Bonds (Affiliation)',
        textualApplication:
          'Analyze how modernist and exiled authors lose inherited organic belonging and forge new, critical institutional or aesthetic communities.',
        blindSpot:
          'Exilic detachment can sometimes feel like a privileged cosmopolitan stance unavailable to displaced refugees lacking institutional mobility.',
      },
      {
        name: 'Worldliness & Institutional Circulation Trace',
        formula: 'Printed Text -> Concrete Historical Site, Empire, Censorship & Political Stakes',
        textualApplication:
          'Reconnect seemingly abstract formal choices to the concrete historical conflict, readership, and material geography in which the work intervened.',
        blindSpot:
          'Demands careful formal sensitivity so aesthetic nuance is illuminated rather than reduced to geopolitical biography.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'In the worldly intersection between textual form, historical geography, and competing imperial and resistant discourses.',
        contrast: 'Rejects both sealed New Critical autonomy and airless, purely textual poststructuralism.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Representations are not mirrors of geographic reality; imperial archives actively fabricate and govern territories.',
        contrast: 'Exposes "objective" realism and ethnography as historically entangled with power.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Worldly historical agent whose individual style leaves an indelible mark within—or against—collective discourse.',
        contrast: 'Preserves accountable human agency against Foucault’s purely anonymous author-function.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Secular, contrapuntal critic holding multiple geographies and silenced voices simultaneously in mind.',
        contrast: 'Opposes both nationalist orthodoxy and apolitical museum reverence.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Shapes the imaginative geography of empire—yet equally serves as a vital weapon of counter-memory, decolonization, and democratic humanism.',
        contrast: 'Rejects cynical dismissal of the humanities while demanding relentless anti-imperial accountability.',
      },
    ],
  },

  spivak: {
    axioms: [
      {
        title: 'The Structural Silence of the Subaltern',
        statement:
          'In Can the Subaltern Speak? (1988), Spivak shows that the most disenfranchised subjects—especially poor colonized women caught between imperial "rescue" and patriarchal tradition—are not merely voiceless; dominant institutional grids make their speech structurally unhearable.',
        implication:
          'Criticism must resist the self-congratulatory illusion of "giving voice" to the marginalized; instead, it must diagnose the epistemic machinery that blocks hearing.',
      },
      {
        title: 'Epistemic Violence and the Two Senses of Representation',
        statement:
          'Western intellectuals routinely conflate political representation (vertreten: speaking for) with aesthetic portrait-making (darstellen: re-presenting), masking their own institutional privilege while claiming marginalized people "speak for themselves."',
        implication:
          'Every act of scholarly, literary, or documentary representation carries ethical risk and must relentlessly interrogate its own vantage point.',
      },
      {
        title: 'Strategic Essentialism and Catachresis',
        statement:
          'While deconstruction exposes all fixed identities ("woman," "nation," "native") as unstable constructs, marginalized groups may tactically deploy unified identities for urgent political struggle—or wrench imperial concepts ("rights," "democracy") out of proper context (catachresis) for liberation.',
        implication:
          'Poststructuralist rigor and militant political solidarity are not mutually exclusive when wielded with constant critical self-vigilance.',
      },
      {
        title: 'Planetarity Against Homogenizing Globalization',
        statement:
          'Whereas globalization stamps identical financial and digital grids across the earth, "planetarity" imagines humans as uncanny, non-sovereign guests of an alterity we can never fully master—cultivated through deep, untranslatable literary training.',
        implication:
          'World literature must learn the idiomatic languages of the Global South rather than consuming everything flattened into English translation.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Deconstruction, Marxism, and Feminism at the Colonial Fault Line',
        body:
          'Gayatri Chakravorty Spivak occupies a singular crossroads in contemporary theory, persistently forcing three monumental frameworks—Derridean deconstruction, Marxist critique of the international division of labor, and transnational feminism—to interrupt and correct one another. After introducing Derrida to the English-speaking world via her landmark 1976 translation and preface to Of Grammatology, Spivak turned deconstruction sharply against Western radicalism itself. In Can the Subaltern Speak?, she catches even Foucault and Deleuze unconsciously reinstating a transparent Western Subject while ignoring the global capitalist division of labor. Reading British colonial abolition of sati ("white men saving brown women from brown men") alongside the suicide of young anti-colonial activist Bhuvaneswari Bhaduri—whose careful bodily message was misread even by her own family—Spivak demonstrates that subalternity is precisely a position without lines of institutional mobility.',
      },
      {
        heading: 'Reading the Imperial Archive Against Its Own Silences',
        body:
          'In her celebrated essay Three Women’s Texts and a Critique of Imperialism (1985) and A Critique of Postcolonial Reason (1999), Spivak revolutionized feminist literary criticism. Reading Charlotte Brontë’s Jane Eyre—long celebrated as a triumph of Victorian female individualism—she exposes how Jane’s heroic emergence as an autonomous Englishwoman is structurally purchased through the dehumanization and fiery destruction of Bertha Mason, the Jamaican Creole "madwoman in the attic." Pairing Jane Eyre with Jean Rhys’s counter-novel Wide Sargasso Sea, Spivak reveals the "native informant" haunting Western philosophy (Kant, Hegel, Marx) and literature alike: the non-European figure whose presence is simultaneously needed to define European civilization and foreclosed from full human subjectivity.',
      },
      {
        heading: 'From Subaltern Critique to Ethical Translation and Aesthetic Education',
        body:
          'Spivak’s later writings (Death of a Discipline, An Aesthetic Education in the Era of Globalization) defend close literary reading with fierce passion. Literature is not a data source for rapid cultural tourism; it is "the uncoercive rearrangement of desires" that trains the imagination to endure strangeness, slow down, and respect what resists easy mastery. Her insistence on ethical translation—surrendering to the rhetorical textures of colonized languages rather than domesticating them into effortless global English—has reshaped comparative literature, translation studies, and transnational feminism worldwide.',
      },
    ],
    mechanisms: [
      {
        name: 'Vertreten vs. Darstellen Representation Split',
        formula: 'Political Proxy (Speaking For) vs. Aesthetic Portrait (Depicting As) -> Expose Hidden Conflation',
        textualApplication:
          'Examine where a benevolent narrator, journalist, or critic claims to let marginalized characters "speak transparently," exposing how the framing medium actively edits and governs their speech.',
        blindSpot:
          'Intense theoretical density and relentless self-questioning can sometimes feel paralyzing to readers seeking direct activist clarity.',
      },
      {
        name: 'Foreclosed Native Informant Excavation',
        formula: 'Heroic Western Self-Actualization -> Locate Marginalized Colonial Figure Subsidizing It',
        textualApplication:
          'Read Western feminist or realist classics by tracing the silenced colonized, enslaved, or domestic figures whose erasure makes the protagonist’s freedom possible.',
        blindSpot:
          'Must be balanced with direct study of Global South literatures so subaltern agency is not defined purely through European canonical absences.',
      },
      {
        name: 'Epistemic Violence & Double-Bind Audit',
        formula: 'Imperial "Rescue" Narrative <-> Patriarchal Traditionalism -> Unhearable Female Subject',
        textualApplication:
          'Map how women or marginalized figures in colonial/postcolonial texts are trapped between two warring patriarchies, looking closely at bodily, oblique, or non-verbal acts of refusal.',
        blindSpot:
          'Critics (such as Benita Parry) warn that over-emphasizing subaltern silence can overlook historical records of insurgent anti-colonial speech.',
      },
      {
        name: 'Planetarity & Untranslatable Idiom Check',
        formula: 'Smooth Global English Translation -> Recover Local Rhetorical Friction & Alterity',
        textualApplication:
          'Inspect translated world literature for idioms, syntax, and cultural registers that resist effortless global consumption.',
        blindSpot:
          'High linguistic demands can narrow classroom accessibility unless paired with collaborative multilingual pedagogy.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'At the aporetic fault lines where global capital, colonial archives, and untranslatable textual idioms collide.',
        contrast: 'Disrupts transparent humanist empathy, Eurocentric Marxism, and naive identity-politics realism.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Imperial archives enact real epistemic violence; literature exposes the limits of knowing and trains ethical response to alterity.',
        contrast: 'Refuses both naive empirical transparency and apolitical textual relativism.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Historically and geopolitically marked producer whose blindnesses often reveal as much as conscious intentions.',
        contrast: 'Insists on locating the speaker’s position inside the international division of labor.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Self-critical ethical learner working to unlearn institutional privilege and listen for structural silences.',
        contrast: 'Opposes both tourist consumption of "diverse" texts and arrogant savior-criticism.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Provides an "uncoercive rearrangement of desires," preparing the planetary imagination for ethical encounter without mastery.',
        contrast: 'Defends slow aesthetic education against both corporate globalization and crude instrumentalism.',
      },
    ],
  },

  hooks: {
    axioms: [
      {
        title: 'Imperialist White-Supremacist Capitalist Patriarchy as Interlocking System',
        statement:
          'Race, gender, class, and imperial domination are never separate ladders stacked beside one another; they operate as a single interlocking "politic of domination" that must be confronted simultaneously.',
        implication:
          'A literary reading that isolates gender while ignoring race and class—or analyzes class while erasing Black womanhood—misreads the actual architecture of power in the text.',
      },
      {
        title: 'The Oppositional Gaze as Critical Agency',
        statement:
          'Looking is never passive or innocent: historically denied the right to look back under slavery and segregation, Black spectators and readers cultivate an "oppositional gaze" that interrogates, resists, and remakes visual and literary representation.',
        implication:
          'Readers are never helpless victims of ideological manipulation; critical spectatorship is an active, pleasurable, and rebellious practice of meaning-making.',
      },
      {
        title: 'The Margin as Site of Radical Possibility',
        statement:
          'While dominant culture treats marginality strictly as deprivation and pain, hooks reclaims the margin as a chosen space of counter-hegemonic memory, homeplace, and creative resistance—refusing assimilation into oppressive centers.',
        implication:
          'Literature written from marginalized locations does not beg for validation from the center; it invents new epistemologies, vernaculars, and visions of freedom.',
      },
      {
        title: 'Theory as Liberatory Healing Practice and Love Ethic',
        statement:
          'Theory must never become elitist academic gatekeeping designed to intimidate everyday readers; grounded in accessible language, critical pedagogy ("engaged pedagogy"), and a radical ethic of love, theory exists to heal wounds and transform lived reality.',
        implication:
          'Clarity, passionate engagement, and accountability to communities outside the university are virtues of rigorous criticism, not compromises of intellect.',
      },
    ],
    treatiseSections: [
      {
        heading: 'From Pain to Theory: Vernacular Clarity and Interlocking Domination',
        body:
          'Across more than thirty books—beginning with Ain’t I a Woman? (1981), written while still an undergraduate—bell hooks reshaped cultural and literary theory by refusing the false divorce between rigorous intellectual work and accessible, everyday human language. Adopting her maternal great-grandmother’s name in lowercase to direct attention away from ego toward ideas, hooks confronted two simultaneous erasures: mainstream white feminism that treated middle-class white women’s experience as universal womanhood, and masculinist Black nationalism that marginalized Black women’s voices. Her signature phrase "imperialist white-supremacist capitalist patriarchy" functions as a precise analytical compass: in every novel, film, essay, or pop song, these four forces cross-wire one another to distribute visibility, desire, labor, and dignity.',
      },
      {
        heading: 'The Oppositional Gaze, Talking Back, and Cultural Politics of Representation',
        body:
          'In Talking Back (1989), Yearning (1990), and Black Looks (1992), hooks pioneered a transformative methodology for reading literature, cinema, and mass culture. Directly revising Laura Mulvey’s psychoanalytic film theory—which presumed a universal white spectator—hooks showed that Black women spectators historically developed a defiant "oppositional gaze": refusing to identify passively with films that erased or demeaned them, they created critical pleasure out of seeing through the apparatus itself. Equally potent is her essay "Eating the Other," which dissects how late-capitalist consumer culture commodifies racial difference as spicy seasoning for jaded mainstream palettes without relinquishing structural power. "Talking back" shifts the marginalized subject from silent object of study to fearless speaking subject.',
      },
      {
        heading: 'Engaged Pedagogy, Homeplace, and the Radical Ethic of Love',
        body:
          'Bridging Paulo Freire’s liberatory pedagogy, Toni Morrison’s literary vision, and Buddhist mindfulness, hooks moved beyond purely negative suspicion in Teaching to Transgress (1994) and All About Love (2000). Critique alone can diagnose domination, yet without a positive ethic of love—defined not as sentimental romance, but as the active will to nurture spiritual and collective growth—resistance risks replicating the very cruelty it opposes. In literary classrooms and public cultural criticism alike, hooks insists that texts are living sites where readers practice vulnerability, unlearn domination, build "homeplace" against dehumanization, and rehearse freedom.',
      },
    ],
    mechanisms: [
      {
        name: 'Oppositional Gaze Spectatorship Audit',
        formula: 'Dominant Visual / Narrative Frame -> Refusal of Passive Identification -> Counter-Reading',
        textualApplication:
          'Examine who holds the right to look, judge, and narrate in a text—and reconstruct how a defiant, historically marginalized reader sees through and subverts that gaze.',
        blindSpot:
          'Requires distinguishing genuine systemic resistance from individualized consumer irony that leaves institutions intact.',
      },
      {
        name: 'Interlocking Domination Matrix Check',
        formula: 'Race x Gender x Class x Empire -> Trace How One Axis Conceals or Amplifies Another',
        textualApplication:
          'Test a text’s emancipatory claim along all four vectors: does a character’s feminist breakthrough rely on erasing working-class or racialized labor?',
        blindSpot:
          'Broad systemic naming must always be grounded in close formal attention to specific language, metaphor, and genre so readings remain nuanced.',
      },
      {
        name: '"Eating the Other" Commodification Critique',
        formula: 'Celebrated "Diversity" or Exotic Desire -> Test Whether Structural Power Actually Shifts',
        textualApplication:
          'Analyze narratives where privileged protagonists pursue erotic or cultural encounters with "the exotic" to spice up bourgeois routine while keeping hierarchy intact.',
        blindSpot:
          'Needs careful calibration to distinguish exploitative commodification from genuine reciprocal cross-cultural solidarity and desire.',
      },
      {
        name: 'Margin-as-Homeplace & Liberatory Pedagogy Lens',
        formula: 'Site of Exclusion -> Counter-Memory, Care & Insurgent Subjectivity',
        textualApplication:
          'Read vernacular speech, kitchen-table dialogues, and community rituals not as minor background details, but as theoretical spaces generating healing and resistance.',
        blindSpot:
          'Romanticizing marginality must be avoided—hooks herself always stresses keeping both the pain of oppression and the power of resistance in view.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Activated in the lived, political, and affective encounter between text, interlocking power structures, and oppositional readers.',
        contrast: 'Rejects elitist academic jargon, color-blind formalism, and passive spectator models.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Representations actively shape who is loved, seen, or exploited—and counter-representations can heal and transform lived reality.',
        contrast: 'Unites sharp ideology critique with constructive visionary realism.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Accountable cultural worker and truth-teller "talking back" from situated community rather than isolated genius.',
        contrast: 'Resists erasing marginalized authorship while demanding political responsibility from writers.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Defiant, engaged, oppositional critic and learner turning reading into a daily practice of freedom.',
        contrast: 'Directly counters Adorno’s helpless mass consumer and Kant’s detached spectator.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Breaks silence, confronts domination across race/gender/class, nurtures homeplace, and cultivates a radical ethic of love.',
        contrast: 'Refuses both apolitical art-for-art’s-sake and joyless, purely punitive critique.',
      },
    ],
  },

  butler: {
    axioms: [
      {
        title: 'Gender as Stylized Performativity, Not Inner Essence',
        statement:
          'Gender is not an innate biological core that expresses itself outward through behavior; it is the retroactive illusion produced by a "stylized repetition of acts" regulated by compulsory social norms.',
        implication:
          'Literary characters do not simply "reveal" fixed masculine or feminine natures; texts stage the fragile, repetitive citations through which gendered identity is fabricated—and disrupted.',
      },
      {
        title: 'The Discursive Framing of Material Bodies and Sex',
        statement:
          'In Bodies That Matter (1993), Butler demonstrates that even "biological sex" is never accessed outside cultural norms that demarcate which bodies count as intelligible, livable, and fully human versus "abject."',
        implication:
          'Criticism must trace the constitutive outside—the excluded, unintelligible, or monstrous figures that a text requires in order to police its borders of "normal" humanity.',
      },
      {
        title: 'Subversive Resignification and Iterability',
        statement:
          'Because norms only endure by being cited again and again (Derridean iterability), every repetition introduces a risk of misfire, parody, drag, or queer resignification that exposes the "original" as itself a copy.',
        implication:
          'Political and literary subversion happens not by escaping power into an imaginary pure outside, but by repeating inherited scripts with a destabilizing difference.',
      },
      {
        title: 'Precarity, Grievability, and Vulnerable Relationality',
        statement:
          'In their later ethical turn (Precarious Life, Frames of War), Butler argues that media and literary frames distribute "grievability"—deciding whose lives count as worthy of mourning and whose deaths pass unremarked.',
        implication:
          'Narrative framing is literally a matter of life and death: ethical literature shatters war-frames and exposes our shared bodily vulnerability and interdependence.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Performativity, Austin, Derrida, and the Illusion of the "Doer"',
        body:
          'Judith Butler’s Gender Trouble (1990) detonated a paradigm shift across feminist, queer, and literary theory by synthesizing Nietzsche ("there is no doer behind the deed"), Foucault’s genealogy of sexuality, Beauvoir’s becoming, and J. L. Austin’s speech-act theory via Derrida. A performative utterance ("I pronounce you married") does not describe a pre-existing reality—it brings a social reality into being by citing an authorized convention. Gender operates identically: from the medical pronouncement "It’s a girl!" onward, bodies are continuously hailed into performing scripts of gesture, dress, voice, and heterosexual desire. Drag performance becomes Butler’s famous diagnostic allegory—not because everyone casually picks a gender from a closet each morning, but because drag’s hyper-visible imitation exposes that "natural" heteronormative gender is itself an imitation without an original.',
      },
      {
        heading: 'Kinship, Tragedy, and Abjection in Literary Reading',
        body:
          'Butler’s own close readings—especially Antigone’s Claim (2000) and readings of Willa Cather, Nella Larsen’s Passing, and Franz Kafka—demonstrate the surgical power of performative criticism. Revisiting Sophocles’ Antigone against both Hegel and Lacan, Butler rejects the claim that Antigone neatly represents "pre-political family law" opposed to Creon’s state. Born of incest, refusing silence, and claiming Creon’s own public sovereignty in speech, Antigone embodies a queer crisis inside kinship itself—exposing how law defines intelligible family ties only by rendering alternative intimacies unlivable. Likewise, reading Nella Larsen’s Passing reveals how racial and sexual norms cross-pollinate, making "passing" a site of both mortal peril and subversive undecidability.',
      },
      {
        heading: 'From Queer Performativity to Ethics of Grievability',
        body:
          'While early critics (including Martha Nussbaum) faulted Butler’s dense philosophical prose and questioned whether parody alone could alter material law, Butler’s twenty-first-century works decisively expanded performativity into global ethics, assembly, and nonviolence. By asking "What makes for a grievable life?" in Precarious Life (2004) and Frames of War (2009), Butler offers literary and media scholars a piercing framework for studying testimony, war reporting, photography, and elegy: every narrative frame silently edits who appears as a recognizable human face and who vanishes into collateral abstraction.',
      },
    ],
    mechanisms: [
      {
        name: 'Performative Citation & Misfire Audit',
        formula: 'Repeated Identity Script -> Locate Parodic Slip, Drag, or Failure -> Expose Constructedness',
        textualApplication:
          'Track the exact gestures, costumes, pronouns, and social rituals a character must continually repeat to maintain "normal" identity, noting moments where the performance cracks.',
        blindSpot:
          'Often misread as implying effortless voluntarism ("choosing gender like clothes"), though Butler explicitly stresses coercive constraint.',
      },
      {
        name: 'Constitutive Outside & Abjection Mapping',
        formula: 'Intelligible "Normal" Subject <-> Excluded Abject / Unnamable Zone Sustaining the Border',
        textualApplication:
          'Identify the stigmatized, ghostly, or "unnatural" figures pushed to the edges of a narrative, proving that the protagonist’s normality depends entirely on keeping them banished.',
        blindSpot:
          'Can remain heavily focused on discursive intelligibility unless paired with material political-economic analysis.',
      },
      {
        name: 'Frames of Grievability Inspection',
        formula: 'Narrative Framing -> Who Receives Interiority, Name & Mourning vs. Who Remains Unmournable',
        textualApplication:
          'Analyze elegies, war fiction, or news narratives to measure whose pain is rendered intimate and grievable and whose loss is structurally cropped out of the frame.',
        blindSpot:
          'Universalized bodily vulnerability can flatten concrete historical asymmetries between oppressor and oppressed unless sharply contextualized.',
      },
      {
        name: 'Heterosexual Matrix & Kinship Interrogation',
        formula: 'Sex -> Gender -> Desire Alignment -> Expose Compulsory Coherence & Queer Excess',
        textualApplication:
          'Test where a novel’s marriage plot or family tree enforces compulsory alignment of sex, gender, and desire—and trace the melancholic or queer attachments haunting that symmetry.',
        blindSpot:
          'Abstract philosophical vocabulary requires careful grounding in specific historical cultures of sexuality and kinship.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Produced through iterative performative citations governed by—and capable of subverting—regulatory norms.',
        contrast: 'Dismantles biological essentialism, stable humanist identity, and transparent intention.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Discursive frames actively materialize which bodies and lives count as real, intelligible, and grievable.',
        contrast: 'Replaces raw biological or empirical givenness with regulated materialization.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Subject constituted within language who exercises agency only through critical re-citation of inherited norms.',
        contrast: 'Rejects autonomous sovereign authorship while preserving subversive linguistic agency.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Critical witness attuned to normative frames, performative fissures, and excluded grievability.',
        contrast: 'Disrupts comforting naturalization of gender, kinship, and national belonging.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Troubles compulsory norms, expands the horizon of livable life, and breaks open exclusionary frames of mourning.',
        contrast: 'Bridges radical poststructuralist critique with urgent queer and anti-war ethics.',
      },
    ],
  },

  haraway: {
    axioms: [
      {
        title: 'The Cyborg as Post-Dualist Ontology',
        statement:
          'We are already cyborgs—cybernetic organisms fusing flesh, code, prosthetics, and ecological networks—shattering Western metaphysics’ sacred boundary walls between human/animal, organism/machine, and physical/non-physical.',
        implication:
          'Literary criticism must abandon nostalgic yearnings for pure "Nature" or untouched human essence, reading texts as hybrid material-semiotic knots.',
      },
      {
        title: 'Situated Knowledges Against the "God Trick"',
        statement:
          'Objective truth never comes from an unlocatable, disembodied "view from nowhere" (the patriarchal God Trick); stronger objectivity arises from partial, embodied, accountable, situated perspectives linked in solidarity.',
        implication:
          'Every narrator, scientific report, and critical essay speaks from a specific bodily and technological apparatus whose partiality must be made visible.',
      },
      {
        title: 'Material-Semiotic Actors and Naturecultures',
        statement:
          'Meaning and matter never exist in separate realms: genes, companion animals, software protocols, and poems are all "material-semiotic" hybrids woven inside indivisible naturecultures.',
        implication:
          'Reading science, fiction, and ecological history together exposes how metaphors physically reshape laboratories, ecosystems, and bodies.',
      },
      {
        title: 'Staying with the Trouble and Making Oddkin (Chthulucene)',
        statement:
          'Refusing both techno-utopian salvation and paralyzed apocalyptic despair, Haraway urges multispecies "response-ability"—cultivating collaborative survival and non-genealogical kinship ("oddkin") across human and nonhuman worlds.',
        implication:
          'Speculative fiction ("SF": science fiction, speculative fabulation, string figures) becomes an indispensable ethical laboratory for rehearsing multispecies futures.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Irony, Blasphemy, and the Material-Semiotic Text',
        body:
          'Trained as a developmental biologist and historian of science, Donna Haraway revolutionized feminist theory, ecocriticism, and posthumanism with her electrifying 1985 essay A Cyborg Manifesto. Refusing both technophobic ecofeminism (which idealized women as pure, organic Earth Mothers) and uncritical corporate technophilia, Haraway claimed the military-industrial figure of the cyborg as an ironic, blasphemous feminist myth. Because language, DNA code, global electronics labor, and literary narrative all operate as intertwined information-and-flesh networks, the critic can no longer patrol clean borders between literary studies and biology. As she writes in her famous closing salvo—"I would rather be a cyborg than a goddess"—liberation lies in accountable hybrid affinity rather than lost Edenic innocence.',
      },
      {
        heading: 'Situated Knowledges and the Re-Visioning of Objectivity',
        body:
          'In Situated Knowledges (1988), Haraway charted a brilliant third path between arrogant positivist realism (claiming neutral, god-like omniscience) and cynical postmodern relativism (claiming every viewpoint is equally groundless). Both, she observes, are actually twin forms of the "God Trick": claiming to be everywhere and claiming to be nowhere both dodge concrete responsibility. By reclaiming vision as an embodied, prosthetic practice—mediated through lenses, eyes, sensors, and literary genres—Haraway transforms how critics read point-of-view: instead of pretending omniscience is neutral, we ask with what eyes, instruments, and multispecies companions a text builds its world.',
      },
      {
        heading: 'From Companion Species to Multispecies Speculative Fabulation',
        body:
          'In her twenty-first-century works (When Species Meet, Staying with the Trouble), Haraway expanded her cyborg ontology into deep multispecies storytelling, championing writers like Ursula K. Le Guin and Octavia Butler alongside pigeon-racers, coral biologists, and Indigenous weavers. Her motto "It matters what stories tell stories; it matters what thoughts think thoughts" crystallizes why literature stands at the center of ecological survival: narratives are not passive commentary on climate crisis—they are worlding practices that determine which species flourish, which are rendered disposable, and how we learn "response-ability" together.',
      },
    ],
    mechanisms: [
      {
        name: 'Boundary-Breakdown (Cyborg) Mapping',
        formula: 'Human/Animal + Organism/Machine + Nature/Culture -> Trace Hybrid Entanglements',
        textualApplication:
          'Locate where a text’s plot depends on policing pure human boundaries, then trace the prosthetics, animals, microbes, and machines quietly co-authoring human agency.',
        blindSpot:
          'Playful cyborg celebration can sometimes underplay the brutal material inequalities of who bears toxic e-waste and factory labor.',
      },
      {
        name: 'God-Trick vs. Situated Apparatus Audit',
        formula: 'Claimed Neutral Omniscience -> Expose Embodied Vantage, Prosthetic Lens & Accountability',
        textualApplication:
          'Interrogate scientific, journalistic, or omniscient narrators to reveal the hidden bodily, technological, and institutional standpoints enabling their gaze.',
        blindSpot:
          'Requires care so situated partiality builds verifiable coalitions rather than fragmenting into isolated silos.',
      },
      {
        name: 'Material-Semiotic Metaphor Trace',
        formula: 'Literary / Scientific Trope -> Track How Metaphor Physically Remakes Bodies & Worlds',
        textualApplication:
          'Read metaphors of immunity, programming, kinship, or invasion across fiction and science writing to show how stories steer real material practices.',
        blindSpot:
          'Dense neologisms ("sympoiesis," "Chthulucene") can create stylistic barriers for non-specialist readers.',
      },
      {
        name: 'String-Figure (SF) Worlding Analysis',
        formula: 'Anthropocentric Hero Plot -> Reframe via Carrier-Bag / Multispecies Collaborative Web',
        textualApplication:
          'Evaluate whether a narrative follows a lone heroic conqueror or invents collective, multispecies patterns of tangled survival and oddkin.',
        blindSpot:
          'Speculative playfulness must remain tethered to urgent political and economic redistribution.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Knotted inside material-semiotic naturecultures where words, flesh, tools, and companion species co-produce worlds.',
        contrast: 'Dissolves Cartesian mind/body dualism and purely linguistic social constructivism.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Stories are active "worlding" instruments participating materially in reality rather than standing outside mirroring it.',
        contrast: 'Counters both naive positivist objectivity and hyperreal cynicism.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Situated, entangled storyteller collaborating with human and nonhuman archives, idioms, and companion worlds.',
        contrast: 'Replaces isolated humanist mastery with accountable sympoiesis ("making-with").',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Response-able partner inheriting string figures and passing on more livable stories.',
        contrast: 'Rejects detached God-trick spectatorship and paralyzed apocalyptic fatalism.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Speculatively rehearses multispecies justice, dismantles purity myths, and teaches how to stay with the trouble.',
        contrast: 'Unites feminist science critique, ecocriticism, and imaginative fabulation.',
      },
    ],
  },

  latour: {
    axioms: [
      {
        title: 'We Have Never Been Modern',
        statement:
          'Modernity’s proud "Constitution" claims to cleanly separate pure Nature (governed by silent scientific facts) from pure Society (governed by human politics and language)—yet in practice we constantly proliferate tangled Nature–Culture hybrids.',
        implication:
          'Literary theory cannot exile science and material objects to one department while trapping texts inside pure human language.',
      },
      {
        title: 'Actor-Network Theory (ANT) and Nonhuman Actants',
        statement:
          'Agency is never the exclusive monopoly of conscious human minds: any entity—a microbe, a door closer, a printing press, a poem, a storm—that modifies a state of affairs by making a difference is an "actant" inside a shifting network.',
        implication:
          'Critics trace flat, empirical networks of mediators connecting ink, paper, characters, weather, institutions, and readers without prejudging what counts as "context."',
      },
      {
        title: 'From Matters of Fact to Matters of Concern',
        statement:
          'In Why Has Critique Run out of Steam? (2004), Latour warns that reflexive "debunking" critique now mimics conspiracy theorists; true realism moves from cold "matters of fact" toward richly assembled, fragile "matters of concern" requiring care.',
        implication:
          'The critic’s job is no longer smashing illusions from a smug pedestal, but assembling, protecting, and carefully describing the networks that sustain shared worlds.',
      },
      {
        title: 'Mediators Over Passive Intermediaries',
        statement:
          'Whereas an intermediary transmits force without altering it, a mediator translates, bends, amplifies, and transforms every signal passing through it—making literary texts supreme mediators.',
        implication:
          'Texts are never passive mirrors reflecting society; they actively compose, rewire, and mobilize alliances between actors.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Symmetrical Anthropology and the Flat Ontology of Actants',
        body:
          'Trained in philosophy and science studies, Bruno Latour entered literary theory like a friendly earthquake—borrowing the very concept of the "actant" from French narratologist A. J. Greimas and returning it transformed. In We Have Never Been Modern (1991) and Reassembling the Social (2005), Latour argues that traditional sociology and ideology critique commit the same mistake: they invent vast invisible puppet-masters ("Capitalism," "Patriarchy," "Society," "The Unconscious") hovering behind texts to explain everything away in advance. Instead, Actor-Network Theory urges critics to "follow the actors themselves"—tracking every concrete material link (manuscripts, publishers, letters, railroads, oceans, translations, human readers) through which a literary work gathers allies and acquires real-world force.',
      },
      {
        heading: 'The Critique of Critique and the Birth of Postcritique',
        body:
          'Latour’s landmark 2004 essay Why Has Critique Run out of Steam? triggered one of the twenty-first century’s liveliest debates in literary studies. Watching climate-change deniers weaponize the exact same "social constructionist" skepticism once championed by radical humanities professors, Latour diagnosed a crisis in the "hermeneutics of suspicion." When critics treat every beloved text or scientific finding as a naive fetish to be unmasked—while quietly exempting their own favorite explanatory forces from skepticism—critique becomes a destructive machine that only knows how to subtract reality rather than add to it. Rita Felski directly built her landmark postcritical manifesto The Limits of Critique upon Latour’s call to treat texts as lively collaborators and mediators rather than guilty suspects under interrogation.',
      },
      {
        heading: 'From Actor-Networks to Gaia and Terrestrial Poetics',
        body:
          'In his final decade (Facing Gaia, Down to Earth), Latour confronted the Anthropocene as the ultimate collapse of the Modern Constitution: the Earth is no longer a silent passive stage behind human history, but a reactive, volcanic, climatic actor responding directly to human industry. Literature, theater, and narrative arts become indispensable because scientific graphs alone cannot make humans feel terrestrial belonging: we need new stories capable of composing a livable common world with rivers, soils, atmospheres, and fellow creatures.',
      },
    ],
    mechanisms: [
      {
        name: 'Actant Network Tracing (Follow the Mediators)',
        formula: 'Human Protagonists + Nonhuman Objects + Technologies + Environments -> Map Agency Web',
        textualApplication:
          'List every nonhuman object, animal, document, weather system, and infrastructure that alters the plot of a novel, treating them as active co-protagonists rather than inert scenery.',
        blindSpot:
          'Strict "flat ontology" can obscure entrenched structural asymmetries of racial, colonial, and capitalist power that pre-tilt networks before actors meet.',
      },
      {
        name: 'Matters of Concern Assembly Reading',
        formula: 'Suspicious Debunking (Subtracting Reality) -> Caring Description (Adding Attachments & Links)',
        textualApplication:
          'Instead of asking "What hidden ideological lie is this poem disguising?", ask "What fragile worlds, attachments, and alliances does this poem assemble and make perceptible?"',
        blindSpot:
          'Can under-diagnose deliberate disinformation, systemic exploitation, or ideological coercion where sharp unmasking remains vital.',
      },
      {
        name: 'Purification vs. Hybridization Audit',
        formula: 'Official Textual Border (Pure Nature / Pure Culture) <-> Proliferating Hybrids Crossing It',
        textualApplication:
          'Spot where a text tries to separate scientific truth cleanly from political passion or human nature from technology, exposing the hidden hybrids holding both sides together.',
        blindSpot:
          'Descriptive networks can grow endlessly sprawling without clear normative criteria for political judgment.',
      },
      {
        name: 'Translation & Enrollment Trajectory',
        formula: 'Literary Artifact -> Trace How Publishers, Critics, Adaptations & Readers Translate Its Force',
        textualApplication:
          'Follow how a work mutates across editions, translations, classrooms, and adaptations—treating reception history as continuous material co-creation.',
        blindSpot:
          'Focus on external circulation networks can occasionally overshadow intimate interior formal close reading.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Distributed across shifting networks of human and nonhuman mediators rather than hidden beneath textual surfaces.',
        contrast: 'Rejects deep-surface symptomatic suspicion (Marx, Freud) and isolated linguistic textualism.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Reality is real and constructed simultaneously: texts actively mediate, compose, and sustain matters of concern.',
        contrast: 'Overturns the false battle between naive realism and anti-realist social constructivism.',
      },
      {
        axis: 'Status of the Author',
        stance: 'One vital mediator embedded inside a sprawling network of tools, archives, editors, and nonhuman prompts.',
        contrast: 'Distributes creative agency across socio-material networks without erasing craft.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Attentive assembler and collaborator tracing attachments rather than suspicious detective unmasking dupes.',
        contrast: 'Directly catalyzes Rita Felski’s postcritique against the hermeneutics of suspicion.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Mobilizes sensibilities, renders nonhuman actants audible, and helps compose a shared terrestrial world.',
        contrast: 'Shifts humanities from purely negative unmasking toward constructive ecological world-building.',
      },
    ],
  },

  nussbaum: {
    axioms: [
      {
        title: 'Style Makes a Philosophical Statement',
        statement:
          'Literary form is never a decorative wrapper for pre-existing ethical rules; certain truths about human vulnerability, luck, and moral complexity can only be articulated accurately through the nuanced, concrete form of the novel.',
        implication:
          'Philosophy needs literature as a partner: abstract utilitarian or Kantian treatises miss vital ethical particulars that Henry James or Charles Dickens render visible.',
      },
      {
        title: 'Emotions as Cognitive Upheavals of Thought',
        statement:
          'Rejecting the ancient split between cold reason and blind passion, Nussbaum argues that compassion, grief, and love are intelligent, value-laden judgments about things we care deeply for yet cannot fully control.',
        implication:
          'Emotional engagement with fictional characters is not sentimental distraction—it is rigorous moral cognition.',
      },
      {
        title: 'Narrative Imagination as Democratic Necessity',
        statement:
          'In Poetic Justice (1995), the literary imagination equips judges, citizens, and policymakers to inhabit the inner lives of strangers across class, race, and gender—serving as an indispensable counterweight to cold economic cost-benefit calculation.',
        implication:
          'Cutting literature and the humanities from public education directly erodes democratic empathy and civic judgment.',
      },
      {
        title: 'Finely Aware and Richly Responsible Perception',
        statement:
          'Echoing Aristotle and Henry James, ethical wisdom consists not in mechanically applying rigid rules, but in cultivating acute, improvisational perception of each singular human situation.',
        implication:
          'Close reading trains the exact moral faculty—patient attention to tone, nuance, and vulnerability—required to live justly.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Aristotelian Ethics Reborn Inside the Modern Novel',
        body:
          'Martha Nussbaum revitalized ethical literary criticism at the height of poststructuralist skepticism by insisting that great literature asks the oldest and most urgent philosophical question: "How should a human being live?" In Love’s Knowledge (1990), she stages a meticulous philosophical alliance between Aristotle’s practical wisdom (phronesis) and the dense psychological realism of Henry James, Marcel Proust, and Charles Dickens. Abstract moral philosophy tends to treat human beings as interchangeable rational calculators governed by universal laws; novels insist upon irreducible singularity, temporal fragility, conflicting loyalties, and the messy "fragility of goodness" under moral luck. Consequently, literary syntax, metaphor, and point-of-view are themselves irreplaceable instruments of ethical philosophy.',
      },
      {
        heading: 'Poetic Justice, Fancy, and the Critique of Utilitarian Reduction',
        body:
          'In Poetic Justice (1995), Nussbaum reads Charles Dickens’s Hard Times as a devastating philosophical indictment of dry economic utilitarianism (embodied by Thomas Gradgrind, who reduces human lives to statistical averages). Against Gradgrind’s cold metrics, Dickens champions "fancy"—the imaginative capacity to see inside another person’s interior life, suffering, and aspirations. Extending this insight into constitutional law and public policy, Nussbaum constructs the ideal of the "judicious spectator" (adapted from Adam Smith): a reader or judge who combines vivid empathetic immersion in particular stories with fair, reflective impartiality. Literature thus forms the emotional immune system of a pluralistic democracy.',
      },
      {
        heading: 'Debates Over Empathy, Form, and Ideological Blind Spots',
        body:
          'Nussbaum’s Neo-Aristotelian humanism provoked vigorous and productive debates across contemporary theory. Poststructuralists and queer theorists (especially Judith Butler, whom Nussbaum famously criticized in a sharp 1999 polemic) challenged her strong preference for nineteenth-century psychological realism over experimental avant-garde writing, while postcolonial and critical race theorists cautioned that unchecked empathy can sometimes flatter privileged readers without dismantling structural injustice. Yet Nussbaum’s defense of emotional intelligence, moral particularity, and democratic imagination remains one of the most compelling modern justifications for why reading literature deeply matters.',
      },
    ],
    mechanisms: [
      {
        name: 'Ethical Perception & Moral Luck Audit',
        formula: 'Universal Abstract Rule vs. Singular Narrative Context -> Locate Irreducible Moral Dilemma',
        textualApplication:
          'Examine a pivotal choice in a novel where no tidy moral rule suffices, showing how minute details of tone, timing, and vulnerability reshape ethical judgment.',
        blindSpot:
          'Strongly privileges richly psychological realist fiction (James, Dickens, Eliot) while struggling with experimental, anti-humanist, or non-mimetic forms.',
      },
      {
        name: 'Cognitive Emotion Mapping',
        formula: 'Character’s Grief / Anger / Compassion -> Decode Underlying Value Judgment & Vulnerability',
        textualApplication:
          'Treat intense emotional scenes not as irrational lapses, but as precise cognitive evaluations revealing what a character stakes their flourishing upon.',
        blindSpot:
          'Can over-intellectualize messy, contradictory, or unconscious affects that resist clear moral alignment.',
      },
      {
        name: 'Judicious Spectator Perspective Test',
        formula: 'Empathetic Immersion in Particular Life + Reflective Impartiality -> Democratic Judgment',
        textualApplication:
          'Track how a novel invites readers across social boundaries into a marginalized perspective while maintaining reflective distance to weigh competing claims fairly.',
        blindSpot:
          'Empathy alone does not automatically translate into structural political redistribution (as critics like Lauren Berlant and Saidiya Hartman note).',
      },
      {
        name: 'Form-as-Ethical-Commitment Analysis',
        formula: 'Prose Rhythm, Point of View & Metaphor -> Show How Style Enacts Moral Philosophy',
        textualApplication:
          'Demonstrate how an author’s concrete stylistic habits—e.g., Dickensian caricatures vs. Jamesian hesitations—embody distinct theories of human dignity.',
        blindSpot:
          'Risk of evaluating complex aesthetic works primarily by whether they model virtuous liberal civic habits.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'In the living ethical dialogue between literary form, human vulnerability, and reflective reader imagination.',
        contrast: 'Counters both purely formalist detachment and poststructuralist erasure of human agency.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Realistic fiction illuminates concrete moral realities and emotional truths invisible to abstract quantitative metrics.',
        contrast: 'Revives Aristotelian cognitive mimesis for modern pluralistic democracy.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Perceptive ethical craftsperson inviting readers into "finely aware and richly responsible" moral attention.',
        contrast: 'Preserves authorial ethical accountability against the Death of the Author.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Empathetic yet reflective "judicious spectator" practicing democratic imagination.',
        contrast: 'Opposes both cold suspicious unmasking and unthinking sentimental escapism.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Cultivates compassion, deepens practical wisdom, and sustains the moral imagination essential to democratic justice.',
        contrast: 'Directly challenges aestheticism ("art for art’s sake") and cynical utilitarianism alike.',
      },
    ],
  },

  felski: {
    axioms: [
      {
        title: 'Critique Is a Mood and Rhetoric, Not the Sole Form of Intelligence',
        statement:
          'In The Limits of Critique (2015), Felski shows that suspicious, adversarial "unmasking" is one specific stylistic posture—rooted in detective-like vigilance—rather than a synonym for rigorous critical thought.',
        implication:
          'Literary scholars need a richer repertoire of interpretive moods—including curiosity, admiration, repair, and wonder—alongside ideological suspicion.',
      },
      {
        title: 'The Four Everyday Uses of Literature',
        statement:
          'In Uses of Literature (2008), Felski identifies four fundamental ways real readers engage texts—recognition, enchantment, knowledge, and shock—refusing to dismiss ordinary readers’ attachments as naive delusion.',
        implication:
          'Academic criticism reconnects with living literary culture when it studies why books genuinely move, unsettle, and transform people.',
      },
      {
        title: 'Texts as Nonhuman Actors and Relational Mediators',
        statement:
          'Drawing on Bruno Latour’s Actor-Network Theory, artworks are neither inert passive mirrors nor omnipotent ideological traps; they are lively "nonhuman actors" that forge unexpected cross-temporal networks with readers.',
        implication:
          'Instead of digging "behind" or "beneath" a text to catch it lying, postcritique looks "beside" and "in front of" the text to trace what it enables, connects, and co-creates.',
      },
      {
        title: 'Attachment and Being Hooked',
        statement:
          'In Hooked: Art and Attachment (2020), aesthetic experience is fundamentally relational: being "hooked" by a novel, song, or poem is an active, evolving tie of attunement and identification rather than ideological hypnosis.',
        implication:
          'Identification is complex, multi-layered, and politically vital—spanning alignment, allegiance, recognition, and ironic play.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Diagnosing the Hermeneutics of Suspicion',
        body:
          'Rita Felski crystallized the twenty-first-century "postcritical turn" by turning the tools of literary analysis back onto literary criticism itself. Building on Paul Ricoeur’s phrase "the hermeneutics of suspicion" (originally naming Marx, Nietzsche, and Freud) and Eve Kosofsky Sedgwick’s critique of "paranoid reading," Felski observes in The Limits of Critique that academic criticism had hardened into a predictable thriller script: the text is treated as a cunning criminal concealing ideological guilt, ordinary readers are patronized as gullible dupes, and the heroic critic arrives with a magnifying glass to expose complicity. Felski never calls for banning political or ideological critique; instead, she dismantles its monopoly—showing that skepticism is an affective habit with its own blind spots, notably an inability to explain why anyone falls in love with art in the first place.',
      },
      {
        heading: 'Recognition, Enchantment, Knowledge, and Shock',
        body:
          'In Uses of Literature (2008), Felski bridges the chasm between everyday passionate reading and sophisticated theory by rehabilitating four experiences routinely scorned by high theory. "Recognition" is not smug narcissism, but the jolting moment a book crystallizes something previously half-felt about oneself or one’s world; "enchantment" is the immersive absorption that temporarily suspends cynical armor; "knowledge" affirms that fiction genuinely teaches social and psychological insight; and "shock" honors art’s power to rattle our equilibrium. By analyzing these four modes rigorously, Felski demonstrates that passionate attachment and sharp intellectual discernment strengthen rather than cancel one another.',
      },
      {
        heading: 'Cross-Temporal Networks and the Future of Literary Studies',
        body:
          'Integrating Latour’s actor-networks with phenomenology and feminist pragmatism, Felski reimagines literary history itself. Traditional historicism often traps a poem inside the sealed coffin of its original publication year ("context stinks!"), struggling to explain how Sappho or Sophocles can electrify a reader thousands of years later. Seeing texts as cross-temporal mediators explains their uncanny vitality: artworks travel across centuries by forging new alliances with translators, classrooms, readers, and social movements. Critics from Marxist and historicist camps debate whether postcritique softens political teeth during crises of inequality—making the dialogue between critique and postcritique one of contemporary theory’s most vital fault lines.',
      },
    ],
    mechanisms: [
      {
        name: 'Four-Mode Attachment Audit',
        formula: 'Recognition + Enchantment + Social Knowledge + Shock -> Map How a Text Hooks Readers',
        textualApplication:
          'Analyze a work’s emotional grip by distinguishing which of Felski’s four modes it activates—and how formal devices engineer that exact relational tie.',
        blindSpot:
          'Can under-emphasize urgent ideological unmasking if a text’s enchanting attachment actively reinforces harmful racial or authoritarian myths.',
      },
      {
        name: 'Cross-Temporal Actor-Network Trace',
        formula: 'Original Context -> Follow Text’s Shifting Alliances Across Centuries & Readers',
        textualApplication:
          'Refuse to lock a work inside its birth year; trace how it becomes a lively companion and catalyst in new historical and personal constellations.',
        blindSpot:
          'Must maintain historical rigor so transhistorical resonance does not erase concrete historical difference.',
      },
      {
        name: 'Four-Strand Identification Breakdown',
        formula: 'Alignment (Point of View) / Allegiance (Ethical Pull) / Recognition / Ironic Detachment',
        textualApplication:
          'Replace crude "relatability" talk by dissecting how a text splits these four strands—making us aligned with a villain while ethically allied with their victim.',
        blindSpot:
          'Pragmatic pluralism can occasionally feel non-committal when sharp normative disagreement is needed.',
      },
      {
        name: 'Critical Mood & Rhetoric Reflexivity Check',
        formula: 'Inspect the Critic’s Own Tone (Suspicious / Reparative / Attuned) -> Widen Interpretive Range',
        textualApplication:
          'Ask what a suspicious reading of a text reveals—and what vital aesthetic or ethical dimensions only become visible through a reparative, curious lens.',
        blindSpot:
          'Meta-reflection on critical mood should illuminate literary texts rather than turning criticism inward solely onto academic habits.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Co-composed in relational attachment between lively textual actors and situated, responsive readers.',
        contrast: 'Rejects both "hidden-depth" detective suspicion and sealed formalist objects.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Literature actively mediates, illuminates, and reshapes real-world attachments and social knowledge.',
        contrast: 'Refuses both naive mirroring and cynical claims that all attachment is ideological illusion.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Creative initiator whose work enters living, unpredicted cross-temporal collaborations with readers.',
        contrast: 'Avoids both Author-God dictatorship and total erasure of creative craft.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Passionate, discerning co-actor whose recognition, enchantment, and shock merit serious philosophical respect.',
        contrast: 'Overturns high theory’s condescension toward ordinary readers.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Builds relational attachments, renews perception, conveys knowledge, and expands affective and social worlds.',
        contrast: 'Offers a constructive postcritical counterpart to purely negative ideology critique.',
      },
    ],
  },

  chalmers: {
    axioms: [
      {
        title: 'Virtual Realism: Virtual Worlds Are Genuine Realities',
        statement:
          'In Reality+ (2022), Chalmers defends "virtual realism": virtual objects are real digital objects made of bits, virtual events really happen, and experiences inside virtual worlds are non-illusory and can sustain genuinely meaningful lives.',
        implication:
          'Digital fiction, interactive simulations, and virtual storyworlds cannot be dismissed as fake second-class shadows—overturning both Plato’s Cave and Baudrillard’s cynical hyperreality.',
      },
      {
        title: 'Structuralism About Physical and Digital Reality',
        statement:
          'What makes a table or universe real is its causal and structural profile ("it from bit"), not whether its underlying micro-substrate consists of quarks or computational processes.',
        implication:
          'Literary world-building and simulated narratives gain ontological weight through internal causal consistency and interactive depth rather than material carbon alone.',
      },
      {
        title: 'The Hard Problem of Consciousness',
        statement:
          'Explaining brain mechanics and cognitive functions ("easy problems") still leaves untouched the "hard problem": why and how physical processes give rise to subjective, first-person felt experience (qualia).',
        implication:
          'First-person literary interiority, lyric sensation, and stream of consciousness explore an irreducible dimension of reality that third-person mechanistic accounts cannot exhaust.',
      },
      {
        title: 'The Extended Mind Thesis',
        statement:
          'Developed with Andy Clark, cognition is not locked inside the skull: notebooks, books, smartphones, and symbolic systems actively couple with the brain as genuine parts of the human mind.',
        implication:
          'Literature, writing technologies, and digital archives are not mere external records of thought—they are cognitive prostheses physically extending consciousness.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Answering Plato, Descartes, and Baudrillard: The Case for Virtual Realism',
        body:
          'David Chalmers completes the grand 2,400-year ontological arc at the core of the Philosophical Nucleus. Where Plato condemned mimetic shadows as third-remove illusions, Descartes feared a deceiving demon fabricating fake sensory worlds, and Baudrillard mourned the death of the real inside hyperreal simulation, Chalmers executes a breathtaking analytical reversal in Reality+ (2022). Even if we lived inside a seamless simulation, our world would still be genuinely real—not an illusion, simply a reality implemented on digital rather than biological hardware. Applying this to contemporary virtual reality, video games, and interactive fictions, Chalmers distinguishes sharply between "virtual" (real digital structures) and "fictional" (imagined scenarios), proving that virtual environments offer authentic spaces for friendship, grief, art, and flourishing.',
      },
      {
        heading: 'The Extended Mind and the Cognitive Materiality of Writing',
        body:
          'Long before Reality+, Chalmers and Andy Clark’s landmark 1998 paper The Extended Mind quietly revolutionized cognitive literary studies and media theory. Through the celebrated thought experiment of Otto—a man with memory loss whose meticulously kept notebook plays the exact same functional role as another person’s biological memory—they proved that the boundary of "skin and skull" is philosophically arbitrary. Texts, libraries, hypertext networks, and AI interfaces do not merely represent pre-formed mental thoughts; they co-constitute thinking itself. Literary form is therefore an externalized cognitive architecture that enables thoughts impossible inside an unassisted skull.',
      },
      {
        heading: 'Consciousness, Qualia, and Twenty-First-Century Storyworlds',
        body:
          'By keeping first-person subjective experience (the Hard Problem) at the center of philosophy of mind while embracing computational and virtual realities, Chalmers gives contemporary literary theory a uniquely lucid conceptual bridge between phenomenology, possible-worlds theory (Lubomír Doležel), and digital posthumanism (N. Katherine Hayles). Critics debate whether virtual realism underestimates corporate platform ownership, surveillance capitalism, and bodily ecological vulnerability—reminding us to read Chalmers in lively dialogue with Marx, Haraway, and Morton.',
      },
    ],
    mechanisms: [
      {
        name: 'Virtual vs. Fictional Ontology Distinction',
        formula: 'Imagined Representation (Fictional) <-> Interactive Digital Object (Virtual Real)',
        textualApplication:
          'Analyze digital narratives, games, or VR fictions by separating what is purely imagined story-content from what operates as a genuinely interactive, causally real digital structure.',
        blindSpot:
          'Analytical focus on ontological reality can downplay political-economic control over who owns, monetizes, and polices virtual platforms.',
      },
      {
        name: 'Extended Mind Prosthesis Audit',
        formula: 'Character’s Mind + Notebooks / Archives / Screens -> Map Distributed Cognitive Loop',
        textualApplication:
          'Trace how diaries, maps, letters, databases, and algorithmic feeds inside a narrative actively function as external organs of characters’ memory, identity, and desire.',
        blindSpot:
          'Functional equivalence risks smoothing over qualitative emotional differences between embodied memory and corporate-hosted data.',
      },
      {
        name: 'Hard Problem / Qualia Interiority Lens',
        formula: 'Third-Person Functional Description vs. Irreducible First-Person Felt Experience',
        textualApplication:
          'Read lyrical and modernist renderings of sensation, pain, or AI sentience to examine what subjective "what-it-is-like-ness" escapes purely behavioral or algorithmic accounts.',
        blindSpot:
          'Heavy emphasis on individual consciousness can under-read collective historical and linguistic mediation.',
      },
      {
        name: 'Simulation Skepticism Reversal',
        formula: 'Cartesian Doubt ("Is This Fake?") -> Structural Reality Test ("Does It Causally Coexist?")',
        textualApplication:
          'Re-read classic simulation and cyberpunk narratives (Matrix, Philip K. Dick, Borges) by asking whether virtual worlds are actually prisons of deceit or newly real habitats of value.',
        blindSpot:
          'Can under-value irreplaceable biological ecosystems and finite earthly materiality when treating substrates as interchangeable.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Co-produced across conscious subjective experience, extended textual prostheses, and interactive causal structures.',
        contrast: 'Rejects both reductive brain-materialism and cynical Baudrillardian nihilism.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Virtual and simulated worlds are genuine digital realities capable of authentic value, not third-remove fakes.',
        contrast: 'Directly overturns Plato’s Cave allegory and Baudrillard’s "desert of the real."',
      },
      {
        axis: 'Status of the Author',
        stance: 'Architect of interactive cognitive and virtual worlds coupled with external symbolic media.',
        contrast: 'Expands classical authorship into computational and extended-mind design.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Conscious participant whose mind extends actively through textual and virtual interfaces.',
        contrast: 'Replaces passive deceived spectator with engaged cognitive explorer.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Extends human cognition, illuminates first-person qualia, and builds inhabitable virtual and possible worlds.',
        contrast: 'Reconciles rigorous analytic philosophy with speculative imagination and digital aesthetics.',
      },
    ],
  },

  morton: {
    axioms: [
      {
        title: 'Ecology Without "Nature"',
        statement:
          'The romanticized concept of "Nature" as a pristine, distant scenic backdrop "over there" actually impedes genuine ecological thought by keeping humans artificially severed from the biosphere.',
        implication:
          'Ecocriticism must dismantle pastoral nostalgia and examine how aesthetic "nature writing" often reproduces the very consumer distance driving ecological collapse.',
      },
      {
        title: 'Hyperobjects Shatter Human Scale',
        statement:
          'Global warming, nuclear plutonium, plastic polymers, and the biosphere are "hyperobjects"—entities so massively distributed across space and deep time that humans can never see them whole, only feel their viscous local footprints.',
        implication:
          'Traditional realist plots built around human-sized heroes and neat local endings break apart when confronting planetary phenomena that outlast civilizations.',
      },
      {
        title: 'The Mesh and Dark Ecology',
        statement:
          'All living and nonliving entities are radically entangled inside "the mesh"—an interconnected web with no center and no edge; "dark ecology" embraces uncanny intimacy, grief, irony, and weirdness rather than sunny environmentalism.',
        implication:
          'Gothic horror, noir detective fiction, and uncanny poetry often register ecological entanglement far more truthfully than sentimental nature essays.',
      },
      {
        title: 'Object-Oriented Aesthetics as First Philosophy',
        statement:
          'Drawing on Graham Harman’s Object-Oriented Ontology, every entity partially withdraws from total comprehension; aesthetic encounter—the shimmering, uncanny gap between appearance and withdrawn essence—is how all objects interact.',
        implication:
          'Literary aesthetics is not an optional decorative supplement to ecological science; art is the primary arena where humans attune to withdrawn nonhuman beings.',
      },
    ],
    treatiseSections: [
      {
        heading: 'Dismantling Pastoral Nature: Ecomimesis and Ambient Poetics',
        body:
          'Timothy Morton transformed twenty-first-century ecocriticism by turning deconstructive close reading sharply against traditional nature writing. In Ecology without Nature (2007), Morton dissects "ecomimesis"—the familiar literary gesture ("As I sit writing this, snow falls outside my cabin window...") meant to authenticate unmediated contact with the wild. Far from dissolving the barrier between text and earth, ecomimesis puts Nature up on a pristine museum pedestal, quietly reinforcing the capitalist fantasy that untouched wilderness exists neatly outside our polluted cities and supply chains. True ecological thinking begins only when the scenic backdrop collapses and we confront that there is no "away" where trash, carbon, or toxins vanish.',
      },
      {
        heading: 'Hyperobjects and the Crisis of Anthropocentric Narrative',
        body:
          'In Hyperobjects (2013), Morton gives literary and cultural theory one of its most resonant contemporary vocabularies. Hyperobjects exhibit five uncanny properties: they are viscous (sticking to everything we touch), nonlocal (rain today is a local manifestation of planetary climate), temporally undulated (plutonium half-lives dwarf human history), phased (we only glimpse partial slices), and interobjective (registered through traces etched onto coral reefs, lungs, and ice cores). This directly explains why Anthropocene literature frequently turns toward noir, horror, fragmentation, and weird fiction: like a classic noir detective discovering they are themselves the culprit they have been hunting, humanity realizes it is caught inside the ecological crime scene.',
      },
      {
        heading: 'From Romanticism to Dark Ecology and Speculative Realism',
        body:
          'Rooted originally in scholarship on Percy Bysshe Shelley and British Romanticism, Morton bridges Derridean deconstruction, Graham Harman’s Object-Oriented Ontology, and urgent climate aesthetics. Critics from Marxist eco-socialism (Andreas Malm) rightly push back against flat object-oriented ontologies that risk blurring corporate fossil-capital responsibility into generalized human "weirdness." Yet Morton’s vocabulary—the mesh, hyperobjects, dark ecology—has irreversibly reshaped how readers interpret weather, landscapes, toxicity, and nonhuman presence across every era of literary history.',
      },
    ],
    mechanisms: [
      {
        name: 'Ecomimesis & Pastoral Pedestal Critique',
        formula: 'Scenic "Pure Nature" Description -> Expose Framing Distance & Erased Infrastructure',
        textualApplication:
          'Examine lyrical nature descriptions to reveal how framing wilderness as untouched scenery quietly reproduces consumer distance and erases industrial or Indigenous histories.',
        blindSpot:
          'Can sometimes undervalue the genuine protective love inspired by classic conservation writing (like Rachel Carson).',
      },
      {
        name: 'Five-Trait Hyperobject Trace',
        formula: 'Viscosity + Nonlocality + Deep Time + Phasing + Interobjectivity',
        textualApplication:
          'Read weather anomalies, lingering plastics, nuclear fallout, or planetary grief in a text as local imprints of a vast hyperobject exceeding human narrative closure.',
        blindSpot:
          'Abstract ontological scale can divert attention from concrete corporate and colonial agents driving extraction.',
      },
      {
        name: 'Dark Ecology Noir Loop Diagnosis',
        formula: 'Detached Observer -> Discovers Complicity Inside Ecological Mesh -> Uncanny Intimacy',
        textualApplication:
          'Track the turning point where a narrator’s cool observational distance collapses into unsettling realization of bodily entanglement with pollution, microbes, or nonhuman life.',
        blindSpot:
          'Celebration of irony and "weirdness" can feel emotionally remote from communities facing immediate environmental devastation.',
      },
      {
        name: 'Anthropocentric Scale Disruption Check',
        formula: 'Human Protagonist Time <-> Geological / Evolutionary / Nonhuman Temporalities',
        textualApplication:
          'Analyze how a poem or novel stretches narrative duration beyond human lifespans, decentralizing the individual hero.',
        blindSpot:
          'Needs pairing with environmental justice frameworks so "humanity" is not blamed uniformly for unequal emissions.',
      },
    ],
    polarities: [
      {
        axis: 'Locus of Meaning',
        stance: 'Emerges in uncanny aesthetic attunement between withdrawn human and nonhuman entities inside the mesh.',
        contrast: 'Rejects anthropocentric humanism and naive romantic nature worship.',
      },
      {
        axis: 'Relation to Reality',
        stance: 'Hyperobjects and withdrawn objects are radically real—shattering human illusions of total mastery or pristine backdrop.',
        contrast: 'Refutes both purely linguistic constructivism and pastoral realism.',
      },
      {
        axis: 'Status of the Author',
        stance: 'Entangled ecological participant attuning to nonhuman forces rather than detached painter of scenery.',
        contrast: 'Dissolves solitary Romantic observer standing on a mountaintop above nature.',
      },
      {
        axis: 'Role of the Reader',
        stance: 'Noir investigator discovering complicity and strange intimacy with all coexisting beings.',
        contrast: 'Replaces cozy pastoral appreciation with unsettling, tender ecological awareness.',
      },
      {
        axis: 'Function of Literature',
        stance: 'Trains humans to perceive hyperobjects, mourn ecological loss honestly, and coexist without domination.',
        contrast: 'Turns aesthetics from escapist decoration into frontline ecological philosophy.',
      },
    ],
  },
};

/**
 * Thread-specific polarity anchors used to synthesize deeply individualized, accurate
 * theoretical polarities for any theorist not listed verbatim in CURATED_DEEP_THEORY.
 */
const THREAD_THEORY_ANCHORS: Record<
  ThreadId,
  {
    locus: string;
    reality: string;
    author: string;
    reader: string;
    functionOfLit: string;
    contrastTradition: string;
  }
> = {
  'reality-hyperreality': {
    locus: 'At the ontological threshold where perception, language, and truth-claims test what counts as real.',
    reality: 'Interrogates whether representation discovers, constructs, distorts, or simulates reality itself.',
    author: 'Epistemic architect framing the boundary between appearance, knowledge, and world-making.',
    reader: 'Philosophical witness testing the reliability of appearances and conceptual frames.',
    functionOfLit: 'Stages foundational experiments in ontology, perception, and the boundaries of the real.',
    contrastTradition: 'naive common-sense empiricism and unexamined surface literalism',
  },
  mimesis: {
    locus: 'In the representational tension between artistic patterning and the lived world it models.',
    reality: 'Measures how literary form abstracts, mirrors, or reconfigures historical and human reality.',
    author: 'Craftsperson of representation balancing fidelity to experience with structural invention.',
    reader: 'Discerning witness comparing fictional models against lived human conduct and probability.',
    functionOfLit: 'Clarifies reality by condensing chaotic experience into intelligible aesthetic form.',
    contrastTradition: 'purely self-referential sign-play severed from lived reference',
  },
  'form-sign': {
    locus: 'Immanent within linguistic codes, narrative structures, and relational formal devices.',
    reality: 'Reality becomes legible only through the semiotic and compositional structures that organize it.',
    author: 'Arranger operating inside—and strategically bending—shared linguistic and generic systems.',
    reader: 'Attentive structural analyst decoding formal oppositions, rhythms, and compositional rules.',
    functionOfLit: 'Reveals the hidden architecture of language and renews perception through formal craft.',
    contrastTradition: 'biographical reductionism and content-only moral paraphrase',
  },
  'power-history': {
    locus: 'Anchored in concrete historical struggles, institutional power, and material social conditions.',
    reality: 'Literature simultaneously mediates, mystifies, and exposes entrenched social and economic hierarchies.',
    author: 'Historically embedded cultural producer shaped by—and intervening within—institutional power.',
    reader: 'Critical analyst tracing ideological fault lines, exclusions, and historical contradictions.',
    functionOfLit: 'Contests dominant ideologies and illuminates the material forces structuring collective life.',
    contrastTradition: 'ahistorical aesthetic autonomy and timeless universalist formalism',
  },
  'psyche-subject': {
    locus: 'Inside the split, desiring, and haunted interiority negotiated between conscious text and repressed subtext.',
    reality: 'Psychic reality—desire, memory, trauma, and fantasy—shapes perception as forcefully as external fact.',
    author: 'Divided subject whose textual form encodes deeper currents than conscious intention commands.',
    reader: 'Transferential interpreter attuned to verbal slips, affective intensity, and psychic subtext.',
    functionOfLit: 'Gives symbolic shelter and legibility to desire, trauma, and the fractured self.',
    contrastTradition: 'transparent rationalist psychology and surface-only literalism',
  },
  'reader-play': {
    locus: 'Activated dynamically in the encounter between textual gaps, interpretive communities, and active readers.',
    reality: 'Meaning is never finished on the printed page; it comes into being through temporal acts of reading.',
    author: 'Initiator of an open score whose textual invitations require reader co-creation.',
    reader: 'Active co-producer filling indeterminacies, testing horizons, and animating plural meanings.',
    functionOfLit: 'Transforms reading into participatory play, dialogue, and self-reflexive discovery.',
    contrastTradition: 'authoritarian single-meaning dogma and passive textual consumption',
  },
  'body-media': {
    locus: 'Embedded in the material substrates, sensory apparatuses, and embodied technologies carrying signs.',
    reality: 'Media infrastructures and bodily interfaces actively reshape cognition, perception, and social life.',
    author: 'Material fabricator collaborating with print, sound, code, and bodily rhythms.',
    reader: 'Embodied sensorium whose attention and cognition couple directly with textual media.',
    functionOfLit: 'Makes visible the hidden sensory and technological infrastructures governing modern life.',
    contrastTradition: 'disembodied idealism that treats texts as pure immaterial ideas',
  },
  'gender-identity': {
    locus: 'Forged where language, embodiment, desire, and social scripts construct or contest identity.',
    reality: 'Literary representation actively produces—or dismantles—compulsory norms of gender and sexuality.',
    author: 'Situated speaking subject challenging patriarchal erasures and inventing counter-vocabularies.',
    reader: 'Critical and resistant witness questioning naturalized norms of gender, kinship, and desire.',
    functionOfLit: 'Breaks silence, exposes constructed hierarchies, and widens the space of livable identity.',
    contrastTradition: 'gender-blind universalism and biological essentialism',
  },
  'race-empire': {
    locus: 'At the contested intersection of language, colonial archives, racial hierarchy, and insurgent counter-memory.',
    reality: 'Imperial discourse fabricates dehumanizing geographies; decolonial writing reclaims historical truth.',
    author: 'Witness and cultural strategist confronting imperial erasure and rewriting inherited canons.',
    reader: 'Accountable contrapuntal interpreter reading metropolitan texts alongside silenced colonial histories.',
    functionOfLit: 'Decolonizes imagination, dismantles racial mythologies, and affirms planetary human dignity.',
    contrastTradition: 'Eurocentric universalism and sanitized colonial historiography',
  },
  'nature-ecology': {
    locus: 'Entangled across human words, living ecosystems, geological time, and nonhuman agencies.',
    reality: 'Material environments and nonhuman beings actively co-author human history rather than serving as passive scenery.',
    author: 'Situated earthbound witness attuning language to multispecies interdependence and ecological crisis.',
    reader: 'Ecologically alert participant unlearning human supremacy and tracing planetary entanglements.',
    functionOfLit: 'Decenters human hubris and cultivates imaginative responsibility toward the more-than-human world.',
    contrastTradition: 'anthropocentric mastery and romanticized pastoral escapism',
  },
  'ethics-value': {
    locus: 'In the moral encounter between singular textual situations, human vulnerability, and reflective judgment.',
    reality: 'Literature illuminates irreducible ethical complexities that abstract rules and statistics flatten.',
    author: 'Morally accountable craftsperson shaping attention, empathy, and ethical discernment.',
    reader: 'Reflective witness whose moral imagination and sense of responsibility are tested by reading.',
    functionOfLit: 'Deepens moral perception, fosters empathy across difference, and interrogates how we ought to live.',
    contrastTradition: 'amoral aesthetic indifference and cold technocratic calculation',
  },
  'aesthetics-sublime': {
    locus: 'In the singular formal intensity, sensory elevation, and imaginative power of artistic craft.',
    reality: 'Art transcends routine utility by opening experiences of beauty, terror, and imaginative freedom.',
    author: 'Visionary maker pushing artistic form beyond conventional rules toward transformative intensity.',
    reader: 'Receptive aesthetic judge experiencing contemplative delight, awe, and perceptual elevation.',
    functionOfLit: 'Preserves imaginative freedom and reveals extraordinary intensities of beauty and the sublime.',
    contrastTradition: 'utilitarian philistinism and reductive didactic moralizing',
  },
  'world-translation': {
    locus: 'In the cross-linguistic movement, translation friction, and global circulation connecting distant traditions.',
    reality: 'Literature mutates and gains fresh vitality as it crosses borders, empires, and vernaculars.',
    author: 'Cosmopolitan mediator weaving local particularity into planetary literary dialogue.',
    reader: 'Comparative traveler attuned to linguistic difference, translation choices, and world-system inequalities.',
    functionOfLit: 'Builds cross-cultural hospitality while preserving the irreducible strangeness of foreign idioms.',
    contrastTradition: 'insular literary nationalism and homogenizing global erasure',
  },
};

function firstSentence(text: string): string {
  const cleaned = text.trim();
  // Match sentence-ending punctuation followed by whitespace and an uppercase letter,
  // ignoring single-letter initials (e.g., "W.", "N.") and common scholarly abbreviations.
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

function buildSynthesizedExpansion(
  theorist: Theorist,
  monograph: ScholarlyMonograph,
  deep: DeepAnalysis
): BaseDeepTheory {
  const primaryThread = theorist.threads[0] ?? 'mimesis';
  const secondaryThread = theorist.threads[1] ?? primaryThread;
  const primaryAnchor = THREAD_THEORY_ANCHORS[primaryThread];
  const secondaryAnchor = THREAD_THEORY_ANCHORS[secondaryThread];

  const [c1, c2, c3, c4] = monograph.extendedConcepts;
  const primaryWork = monograph.annotatedWorks[0] ?? {
    title: theorist.majorWorks[0]?.title ?? 'Major Works',
    year: theorist.majorWorks[0]?.year ?? '',
    centralArgument: theorist.literaryTheory,
    keyChaptersOrMoves: deep.literaryMethod,
    lastingLegacy: monograph.contemporaryRelevance,
  };

  const axioms: TheoreticalAxiom[] = [
    {
      title: `Ontological Ground: ${c1?.term ?? 'Foundational Principle'}`,
      statement: firstSentence(monograph.philosophicalPillars.ontologyAndReality),
      implication: c1
        ? `${c1.philosophicalStakes}`
        : `Reframes how readers evaluate reality and representation in ${theorist.movement}.`,
    },
    {
      title: `Epistemic Architecture: ${c2?.term ?? 'Knowledge & Reading'}`,
      statement: firstSentence(monograph.philosophicalPillars.epistemologyAndTruth),
      implication: c2
        ? `${c2.philosophicalStakes}`
        : `Guides critical reading away from surface literalism toward deeper conceptual inquiry.`,
    },
    {
      title: `Language, Form & Mediation: ${c3?.term ?? 'Textual Form'}`,
      statement: firstSentence(monograph.philosophicalPillars.languageAndForm),
      implication: c3
        ? `${c3.philosophicalStakes}`
        : `Demonstrates how stylistic and structural choices directly generate theoretical meaning.`,
    },
    {
      title: `Ethical & Political Horizon: ${c4?.term ?? 'Critical Stakes'}`,
      statement: firstSentence(monograph.philosophicalPillars.ethicsAndPolitics),
      implication: c4
        ? `${c4.philosophicalStakes}`
        : `Connects close textual practice directly to wider cultural, civic, and historical responsibility.`,
    },
  ];

  const treatiseSections = [
    {
      heading: 'Sign, Form, and the Production of Textual Meaning',
      body: `${monograph.philosophicalPillars.languageAndForm} In ${primaryWork.title} (${primaryWork.year}), ${theorist.name} translates this linguistic and formal commitment into a rigorous literary paradigm: ${primaryWork.centralArgument} ${primaryWork.keyChaptersOrMoves}`,
    },
    {
      heading: 'Subjectivity, Authorship, and the Act of Reading',
      body: `${monograph.philosophicalPillars.epistemologyAndTruth} Within ${theorist.movement}, this radically repositions both writer and audience: rather than treating the literary work as an inert vessel of static opinion, ${theorist.name} approaches reading through the central question—"${theorist.coreQuestion}"—revealing how textual form actively rewires perception, judgment, and social relation. ${monograph.philosophicalPillars.ethicsAndPolitics}`,
    },
    {
      heading: 'From Broader Philosophical System to Literary Method',
      body: `${monograph.philosophicalPillars.ontologyAndReality} ${deep.philosophicalDepth} Across contemporary literary criticism, the lasting force of this architecture endures: ${monograph.contemporaryRelevance}`,
    },
  ];

  const mechanisms: AnalyticalMechanism[] = monograph.extendedConcepts
    .slice(0, 4)
    .map((concept, idx) => {
      const critique = monograph.critiques[idx % monograph.critiques.length];
      return {
        name: `${concept.term} Analysis`,
        formula: `${concept.origin} -> ${firstSentence(concept.definition)}`,
        textualApplication: concept.textualExample,
        blindSpot: critique
          ? `${critique.tradition} critics (${critique.critics}) caution: ${firstSentence(critique.argument)}`
          : `Requires balancing ${concept.term} with historical and formal counter-lenses so a single framework does not flatten textual complexity.`,
      };
    });

  const firstCritique = monograph.critiques[0];
  const secondCritique = monograph.critiques[1] ?? firstCritique;

  const polarities: TheoreticalPolarity[] = [
    {
      axis: 'Locus of Meaning',
      stance: `${primaryAnchor.locus} (${theorist.name}: ${firstSentence(monograph.philosophicalPillars.languageAndForm)})`,
      contrast: `Pushes decisively against ${primaryAnchor.contrastTradition}.`,
    },
    {
      axis: 'Relation to Reality',
      stance: `${firstSentence(monograph.philosophicalPillars.ontologyAndReality)}`,
      contrast: `Reframes ${secondaryAnchor.reality.toLowerCase()}`,
    },
    {
      axis: 'Status of the Author',
      stance: `${primaryAnchor.author}`,
      contrast: firstCritique
        ? `Debated by ${firstCritique.tradition} (${firstCritique.critics}).`
        : `Resists unexamined biographical determinism.`,
    },
    {
      axis: 'Role of the Reader',
      stance: `${primaryAnchor.reader} ${deep.readingPractice[0] ?? ''}`.trim(),
      contrast: secondCritique
        ? `Tested against ${secondCritique.tradition} perspectives.`
        : `Rejects passive, unreflective consumption.`,
    },
    {
      axis: 'Function of Literature',
      stance: `${firstSentence(monograph.philosophicalPillars.ethicsAndPolitics)} ${primaryAnchor.functionOfLit}`,
      contrast: `Stands in creative tension with ${secondaryAnchor.contrastTradition}.`,
    },
  ];

  return {
    axioms,
    treatiseSections,
    mechanisms,
    polarities,
  };
}

/**
 * Returns the complete graduate-seminar DeepTheoryExpansion for any of the 71 theorists.
 */
export function getDeepTheoryExpansion(
  theorist: Theorist,
  monograph: ScholarlyMonograph,
  deep: DeepAnalysis
): DeepTheoryExpansion {
  const base =
    CURATED_DEEP_THEORY[theorist.id] ?? buildSynthesizedExpansion(theorist, monograph, deep);
  const supplement = getTheoryEncyclopediaSupplement(theorist, monograph, deep);
  return {
    ...base,
    ...supplement,
  };
}
