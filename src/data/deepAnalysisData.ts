import type { DeepAnalysis } from '../types/theory';
import { EXPANDED_DEEP_ANALYSIS } from './expandedDeepAnalysis';

/**
 * Deep progressive-disclosure scholarship for all 71 theorists across all 13 conceptual strands.
 * Keeps initial glance calm while letting curious readers click into
 * substantial philosophical rigor, historical stakes, and practical reading methods.
 */
export const DEEP_ANALYSIS: Record<string, DeepAnalysis> = {
  plato: {
    historicalStakes:
      'In fifth- and fourth-century BCE Athens, Homer and the tragic poets were not mere entertainment—they functioned as the city’s moral curriculum, theology, and political memory. Plato’s challenge to poetry was a struggle over who holds authority to educate citizens: inspired mythmakers or disciplined philosophical reason.',
    philosophicalDepth:
      'Plato divides reality into the mutable world of sensory appearances and the eternal realm of unchanging Forms (Justice, Beauty, Good). Because a craftsman’s bed imitates the eternal Form of Bed, and a painter or poet imitates the craftsman’s bed, artistic mimesis sits "at a third remove from truth." Worse still, tragic verse bypasses the rational part of the soul to feed grief, rage, and appetite—threatening the civic self-mastery required for a just polis.',
    literaryMethod:
      'Yet Plato is famously his own greatest adversary: he banishes poets using vivid dramatic dialogues, allegories (the Cave), and poetic myths. In Phaedrus, he adds a foundational critique of writing itself as a pharmakon—simultaneously medicine and poison—that weakens living memory and circulates orphan words without a speaker present to defend them.',
    readingPractice: [
      'Ask what worldview or moral habit a story secretly trains its audience to imitate and admire.',
      'Track where emotional spectacle or charisma persuades the reader faster than reasoned argument.',
      'Look for the tension between living speech, memory, and written text—where does representation claim to stand in for truth?',
    ],
    conceptExpansions: {
      Mimesis:
        'For Plato, imitation is never neutral mirroring: acting out ignoble passions reshapes the actor’s and audience’s character, turning illusion into ethical habit.',
      'Theory of Forms':
        'Truth resides in intelligible archetypes beyond sensory flux; any artwork that makes appearances feel self-sufficient lures the mind away from philosophical ascent.',
      'Pharmakon (Writing)':
        'In Phaedrus, King Thamus warns that writing offers only the "appearance of wisdom." Centuries later, Jacques Derrida seizes on this exact undecidable word to deconstruct Western metaphysics.',
    },
  },
  aristotle: {
    historicalStakes:
      'Writing a generation after Plato, Aristotle rescues literature from exile by treating poetry not as a failed rival to philosophy or history, but as a distinct human craft (techne) with its own internal laws, cognitive value, and civic healing power.',
    philosophicalDepth:
      'Where Plato places Forms in a transcendent heaven, Aristotle finds form embedded inside living organisms and human actions (hylomorphism). Humans are naturally imitative creatures who learn through pattern recognition. Because poetry depicts "what could happen" according to probability and necessity rather than raw chronicle ("what did happen"), Aristotle boldly declares poetry more philosophical than history.',
    literaryMethod:
      'The Poetics inaugurates formalist and narratological analysis: Aristotle dissects tragedy into six ranked parts—putting mythos (plot architecture) above spectacle—and studies how reversal (peripeteia) and recognition (anagnorisis) work together to transform pity and fear into emotional clarity.',
    readingPractice: [
      'Map the causal architecture of the plot: do events follow "because of" one another, or merely "after" one another?',
      'Locate the turning point of reversal (peripeteia) and the flash of recognition (anagnorisis) where ignorance turns into knowledge.',
      'Examine how the work’s structural unity transforms raw emotional disturbance into reflective catharsis.',
    ],
    conceptExpansions: {
      Catharsis:
        'Debated for two millennia as medical purgation, ethical purification, or intellectual clarification—Aristotle’s answer to Plato’s claim that tragic emotion ruins civic self-control.',
      'Mythos (Plot)':
        'More than a sequence of events: the "soul of tragedy," an artistic synthesis that turns chaotic human fortune into an intelligible whole with beginning, middle, and end.',
      'Hamartia & Anagnorisis':
        'Hamartia is less a simple moral sin than a tragic miscalculation or blind spot; anagnorisis is the devastating moment the protagonist finally sees the pattern too late.',
    },
  },
  longinus: {
    historicalStakes:
      'Written during the Roman Empire when rhetoric risked collapsing into pedantic rule-following, On the Sublime shifts criticism away from flawless technical correctness toward the electrifying instant a reader feels lifted outside themselves.',
    philosophicalDepth:
      'Longinus anticipates Romanticism and modern affect theory by insisting that human consciousness longs for scale, grandeur, and transcendence. Great style is "the echo of a great soul": rules can prevent trivial errors, but only fearless imagination and emotional intensity produce lasting wonder.',
    literaryMethod:
      'Rather than dissecting an entire book’s blueprint like Aristotle, Longinus invents close-reading of incandescent fragments—comparing Sappho’s lyric physiology of desire, Homer’s storms, and Genesis’s "Let there be light" to show how syntax, metaphor, and abrupt silence strike like lightning.',
    readingPractice: [
      'Pause on the exact sentence, line break, or image that arrests your breath—what makes it exceed ordinary persuasion?',
      'Notice how bold syntactic leaps, sudden compression, or silence create a sense of vast scale.',
      'Weigh technical polish against risk: where does an imperfect work achieve grandeur that a safe masterpiece cannot?',
    ],
    conceptExpansions: {
      'The Sublime (Hypsos)':
        'Unlike gentle beauty, the sublime overwhelms mastery—it produces awe, astonishment, and a sudden expansion of the reader’s mental horizon.',
      'Ekstasis (Transport)':
        'Literally "standing outside oneself": Longinus argues that great literature does not merely argue a point, it seizes and relocates the listener’s consciousness.',
      'Echo of Nobility':
        'Technique alone cannot fake grandeur; genuine intensity requires deep ethical and imaginative ambition carried through language.',
    },
  },
  kant: {
    historicalStakes:
      'In the wake of Newtonian science and Enlightenment rationalism, Kant confronted a crisis: if nature obeys mechanical laws and morality obeys duty, what kind of truth—if any—belongs to art and aesthetic taste?',
    philosophicalDepth:
      'Kant’s Critical Philosophy divides human faculties into Understanding (science), Reason (morality), and Judgment (aesthetics and teleology). Aesthetic judgment is neither private sensory whim ("I like sweet wine") nor objective scientific proof—it is "subjective universality," a claim that others ought to share our delight because beauty sparks a harmonious "free play" between imagination and understanding.',
    literaryMethod:
      'By defining aesthetic beauty as "purposiveness without purpose," Kant lays the cornerstone for modern aesthetic autonomy—influencing Romantic poetry, "art for art’s sake," New Criticism, and Adorno—while his Dynamic and Mathematical Sublime explains how art confronts vastness that defeats comprehension.',
    readingPractice: [
      'Separate practical or commercial utility from aesthetic form: how does the artwork invite disinterested contemplation?',
      'Trace moments where imagery stretches imagination past conceptual grasp (the Sublime) before reason recovers its footing.',
      'Notice how the text creates internal coherence ("purposiveness") without reducing itself to a moral slogan or sermon.',
    ],
    conceptExpansions: {
      'Disinterested Pleasure':
        'Not apathy or boredom, but delight free from possessive desire, appetite, or instrumental self-interest—loving the poem’s form rather than what it buys you.',
      'Purposiveness Without Purpose':
        'An artwork feels exquisitely designed as though for a clear end, yet refuses to be collapsed into a single utilitarian message.',
      'Free Play of Faculties':
        'Imagination and understanding dance without locking into a single rigid concept, generating the open-ended richness of aesthetic experience.',
    },
  },
  hegel: {
    historicalStakes:
      'Witnessing the French Revolution and Napoleon reshape Europe, Hegel rejected timeless, ahistorical rules of taste. Art, philosophy, and literature belong to unfolding human history—each epoch expresses a distinct stage of collective self-consciousness.',
    philosophicalDepth:
      'Hegel’s dialectical system traces Spirit (Geist) coming to know itself through contradiction, alienation, and sublation (Aufhebung—simultaneously canceling, preserving, and elevating). In the Master–Slave dialectic, identity is never solitary: consciousness requires recognition from another consciousness, generating struggle and historical transformation.',
    literaryMethod:
      'In his Aesthetics, Hegel reads literary genres historically—from Symbolic architecture to Classical sculpture to Romantic poetry—and redefines tragedy (above all Sophocles’s Antigone) not as good versus evil, but as the devastating collision of two legitimate ethical rights (family duty versus state law).',
    readingPractice: [
      'Identify the deepest structural contradiction driving the narrative—where do two valid ethical principles collide?',
      'Read the literary form as an expression of its historical moment rather than a timeless abstraction.',
      'Watch how characters struggle for mutual recognition, and ask what new consciousness emerges from their conflict.',
    ],
    conceptExpansions: {
      'Dialectic & Aufhebung':
        'History advances not by simple erasure, but by productive contradiction that negates an older form while preserving its core truth at a higher level.',
      'Master–Slave Dialectic':
        'Shows how domination traps the master in hollow dependence while labor and struggle forge self-consciousness in the subjugated—a template later radicalized by Marx, Fanon, and postcolonial theory.',
      'Historicized Aesthetics':
        'Links artistic media directly to epochs of human consciousness, paving the way for Marxist, historicist, and sociological literary criticism.',
    },
  },
  marx: {
    historicalStakes:
      'Writing amidst the brutal factories, urban poverty, and industrial revolutions of nineteenth-century Europe, Marx turned Hegel "right side up": ideas do not drive history from above—material labor, property relations, and class struggle shape how societies imagine reality.',
    philosophicalDepth:
      'Historical materialism distinguishes the economic Base (forces and relations of production) from the cultural Superstructure (law, religion, philosophy, and literature). Through commodity fetishism, capitalist markets disguise human labor and social relations as magical properties of objects—alienating workers from their craft, their communities, and themselves.',
    literaryMethod:
      'Marxist literary criticism refuses to treat books as isolated aesthetic jewels floating above money and power. It investigates how novels naturalize or expose class hierarchies, how publishing markets shape genres, and how ideology operates through silences and illusions as much as overt propaganda.',
    readingPractice: [
      'Follow the money and invisible labor: whose work makes the characters’ leisure, estates, or travels possible?',
      'Ask what social inequalities the text makes look "natural," inevitable, or merely personal rather than systemic.',
      'Examine the work’s own material conditions: who funded, printed, censored, or could afford to read it?',
    ],
    conceptExpansions: {
      'Base & Superstructure':
        'Culture does not mechanically copy economics, yet artistic forms always bear the imprint of class relations, property regimes, and material production.',
      Ideology:
        'Not merely deliberate lies, but the lived imaginary narratives through which a ruling class makes its partial interests appear universal common sense.',
      'Commodity Fetishism':
        'Objects appear to possess independent social allure while erasing the exploited human bodies who made them—a foundational insight for Adorno, Benjamin, and cultural studies.',
    },
  },
  nietzsche: {
    historicalStakes:
      'Confronting nineteenth-century scientific positivism and the erosion of religious certainty ("the death of God"), Nietzsche dismantled the comforting belief that truth, morality, or language rests on an impartial cosmic mirror.',
    philosophicalDepth:
      'Nietzsche’s genealogical perspectivism insists there are "no facts, only interpretations." What societies revere as timeless Truth or universal Morality began as historical power struggles, linguistic conventions, and forgotten metaphors. Philosophy must therefore become genealogy—excavating the messy, bodily origins of revered values.',
    literaryMethod:
      'In "On Truth and Lies in a Nonmoral Sense," Nietzsche anticipates the entire linguistic turn: truth is "a mobile army of metaphors, metonyms, and anthropomorphisms" worn smooth by habit. In The Birth of Tragedy, he stages art as the creative tension between Apollonian form/dream and Dionysian ecstasy/dissolution.',
    readingPractice: [
      'Unmask "dead metaphors" masquerading as literal facts—what figurative leaps hold an argument together?',
      'Ask whose interests or vitality a moral judgment serves, and what life-force it seeks to tame or elevate.',
      'Trace the dynamic interplay between Apollonian order/clarity and Dionysian disruption/excess inside the work’s style.',
    ],
    conceptExpansions: {
      'Apollonian vs. Dionysian':
        'Two braided aesthetic drives: sculptural boundary, dream, and proportion versus musical intoxication, collective rapture, and shattered ego.',
      'Genealogy & Perspectivism':
        'Instead of hunting pure origins, trace how concepts mutate through power, accident, and conflict—an approach directly inherited by Michel Foucault.',
      'Truth as Dead Metaphor':
        'Exposes the poetic, rhetorical roots of philosophy itself—directly fueling Derrida’s deconstruction of literal versus figurative language.',
    },
  },
  freud: {
    historicalStakes:
      'At the turn of the twentieth century, Freud delivered a decisive blow to Enlightenment confidence in the transparent, rational ego: "the ego is not master in its own house." Beneath polite speech lies a churning archive of repressed desire, childhood trauma, and symbolic compromise.',
    philosophicalDepth:
      'Freud’s metapsychology maps the psyche across the Id (instinctual drives), Ego (reality mediator), and Superego (internalized social authority), governed by repression and the return of the repressed. Dreams, slips of the tongue, and neurotic symptoms are disguised narratives—compromise formations allowing forbidden wishes to surface in coded form.',
    literaryMethod:
      'Psychoanalytic criticism treats literature like dream-work: images operate via condensation (fusing multiple meanings into one symbol) and displacement (shifting intense emotion onto a seemingly trivial detail). His essay "The Uncanny" (Das Unheimliche) explains why Gothic doubles, ghosts, and haunted homes terrify us: they expose what was once intimately familiar yet repressed.',
    readingPractice: [
      'Read against the narrator’s conscious explanations: look for obsessive repetitions, slips, sudden silences, and disproportionate anxieties.',
      'Decode symbolic condensation and displacement—what forbidden wish or trauma hides behind a seemingly minor object or double?',
      'Trace the Uncanny (Unheimliche): where does the familiar home or self turn eerily strange?',
    ],
    conceptExpansions: {
      'Condensation & Displacement':
        'The two primary engines of dream distortion—later translated directly by Jacques Lacan into the literary tropes of metaphor and metonymy.',
      'The Uncanny (Das Unheimliche)':
        'Not simply the alien or unknown, but the chilling return of something deeply familiar that ought to have stayed hidden.',
      'Repression & Symptom':
        'What consciousness banishes never vanishes; it returns obliquely through narrative detours, compulsions, and symbolic imagery.',
    },
  },
  saussure: {
    historicalStakes:
      'Before Saussure’s Geneva lectures (1906–1911), linguistics mostly traced historical word-origins (philology). Saussure revolutionized the humanities by asking how language functions right now as a complete, self-contained system of signs.',
    philosophicalDepth:
      'Saussure breaks the commonsense notion that words are simply name-tags stuck onto pre-existing things in nature. Every linguistic sign fuses a sound-image (signifier) and a mental concept (signified) through an arbitrary cultural convention. Meaning does not live inside any word in isolation: "in language there are only differences, without positive terms."',
    literaryMethod:
      'By distinguishing langue (the shared underlying grammar/rules) from parole (individual speech acts), Saussure launched Structuralism across anthropology (Lévi-Strauss), semiotics (Barthes), psychoanalysis (Lacan), and narratology—teaching critics to map the deep binary oppositions and relational codes generating any text.',
    readingPractice: [
      'Map the text’s organizing binary oppositions (nature/culture, light/dark, speech/writing) and see how meaning emerges from contrast.',
      'Distinguish the underlying genre conventions (langue) from the author’s specific variations (parole).',
      'Notice how shifting one term in a semantic network alters the value of every neighboring concept.',
    ],
    conceptExpansions: {
      'Signifier & Signified':
        'Two inseparable sides of a single sheet of paper—the acoustic/visual mark and the conceptual idea—bound by social convention rather than natural resemblance.',
      'Arbitrariness & Difference':
        'Because nothing in the sound "tree" resembles wood or leaves, signs signify only by differing from other signs ("cat" vs. "bat" vs. "hat").',
      'Langue vs. Parole':
        'Like the rules of chess versus a single game played on a board: structuralist critics study the invisible rulebook making every literary move legible.',
    },
  },
  shklovsky: {
    historicalStakes:
      'Amidst the avant-garde ferment of revolutionary Russia, Shklovsky and the Formalists rebelled against critics who treated poems solely as biographies, sociology, or moral lessons—demanding instead a rigorous science of "literariness" itself.',
    philosophicalDepth:
      'Shklovsky’s psychology of perception warns that daily habit turns life into numb autopilot: "Habitualization devours works, clothes, furniture, one’s wife, and the fear of war." Art exists to shatter perceptual anesthesia and restore the vivid texture of lived experience—"to make the stone stony."',
    literaryMethod:
      'Through ostranenie (defamiliarization), literature deliberately roughens, slows down, and twists ordinary language—like Tolstoy narrating an opera or flogging through the eyes of a horse. Shklovsky also forged narratology’s core distinction between fabula (raw chronological story) and syuzhet (the artful, out-of-order plot construction).',
    readingPractice: [
      'Spot the exact formal devices—unusual point of view, delayed pacing, strange metaphors—that force you to see a familiar scene anew.',
      'Separate the chronological timeline of events (fabula) from the sequence in which the text actually reveals them (syuzhet).',
      'Ask how "laying bare the device" (breaking the fourth wall or exposing storytelling mechanics) alters your relationship to illusion.',
    ],
    conceptExpansions: {
      'Defamiliarization (Ostranenie)':
        'Making the familiar strange so perception slows down and becomes conscious again—literature’s antidote to routine numbness.',
      'Fabula vs. Syuzhet':
        'The difference between raw chronological material and artistic narrative arrangement; detective novels and modernist fiction live in the gap between the two.',
      'Art as Device':
        'Shifts attention from "what the author felt" to the concrete verbal engineering—rhythm, framing, digression—that produces literary effect.',
    },
  },
  bakhtin: {
    historicalStakes:
      'Writing through Stalinist censorship, exile, and war—where the state enforced a single monologic official truth—Bakhtin celebrated the novel as a rebellious arena of clashing dialects, carnival laughter, and unfinalizable human voices.',
    philosophicalDepth:
      'For Bakhtin, language is never a neutral abstract code (against Saussure) nor a solitary inner possession. Every utterance is dialogic: it already carries the accents, histories, and social struggles of previous speakers and anticipates an active listener’s reply. Human beings are fundamentally relational and unfinalizable.',
    literaryMethod:
      'Studying Dostoevsky and Rabelais, Bakhtin coined heteroglossia (the stratified chorus of class, regional, and ideological languages inside a novel), polyphony (characters whose worldviews stand as equals beside the narrator’s), and the carnivalesque (festive inversion of official hierarchies).',
    readingPractice: [
      'Listen for competing social dialects, jargon, parody, and idioms colliding inside a single paragraph (heteroglossia).',
      'Ask whether the narrator suppresses other voices under one authoritative judgment (monologic) or lets rival perspectives breathe (polyphonic).',
      'Identify the text’s chronotope—how its specific blend of space and time (the open road, the parlor, the threshold) shapes character fate.',
    ],
    conceptExpansions: {
      'Dialogism & Heteroglossia':
        'A novel is not one language, but a living ecosystem of competing social speeches—street slang, legal decrees, prayers, and irony—pulling against one another.',
      'Polyphony & Carnivalesque':
        'Polyphony grants characters genuine ideological independence; the carnivalesque temporarily crowns the fool and mocks solemn power through bodily humor.',
      Chronotope:
        'Literally "time-space": the narrative matrix connecting geography and temporality (e.g., the gothic castle’s haunted past versus the highway’s chance encounters).',
    },
  },
  benjamin: {
    historicalStakes:
      'Writing as fascism harnessed radio, film, and mass rallies across 1930s Europe, Benjamin grasped earlier than almost anyone that technological media do not merely transmit old art—they fundamentally rewire human perception and politics.',
    philosophicalDepth:
      'Blending Marxist historical materialism with Jewish messianic theology, Benjamin rejected triumphant stories of linear "progress." History is a catastrophe piling wreckage at the feet of the Angel of History; true criticism brushes history "against the grain" to rescue forgotten fragments and revolutionary sparks.',
    literaryMethod:
      'In "The Work of Art in the Age of Mechanical Reproduction," Benjamin tracks the decay of "aura"—the singular, reverential presence of a unique ritual object—when photography and cinema multiply images for millions. In "The Task of the Translator," he argues translation releases a literary work’s evolving "afterlife" rather than slavishly copying an original.',
    readingPractice: [
      'Examine how the text’s media environment—print, photography, cinema, digital feeds—reshapes attention, shock, and memory.',
      'Read historical fragments, ruins, and overlooked details "against the grain" of official triumphalist narratives.',
      'Notice the tension between singular ritual "aura" and democratic reproducibility in how the artwork invites engagement.',
    ],
    conceptExpansions: {
      'Aura & Mechanical Reproduction':
        'Aura is "the unique phenomenon of a distance, however close it may be." Mass reproduction shatters elitist cult value, creating both emancipatory cinema and dangerous fascist spectacle.',
      'Dialectical Image':
        'A sudden flash where past and present collide—illuminating hidden historical truth like montage in cinema.',
      'Brushing History Against the Grain':
        'Every document of civilization is also a document of barbarism; critics must read for the unrecorded labor and suffering beneath cultural monuments.',
    },
  },
  adorno: {
    historicalStakes:
      'Exiled from Nazi Germany to Los Angeles—the heart of Hollywood—Adorno witnessed both totalitarian propaganda and smooth American consumer entertainment, leading him to ask how critical thought survives when even rebellion gets packaged and sold.',
    philosophicalDepth:
      'Adorno’s Negative Dialectics rejects Hegel’s reassuring final synthesis. "Identity thinking"—forcing unique particulars into standardized conceptual boxes—mirrors both capitalist exchange (making everything equivalent to money) and bureaucratic domination. Philosophy must protect the "non-identical" remainder that refuses tidy categorization.',
    literaryMethod:
      'Against both commercial entertainment ("the Culture Industry") and heavy-handed political realism, Adorno champions uncompromising modernist difficulty (Samuel Beckett, Franz Kafka, Paul Celan). By refusing smooth clichés and easy consolation, autonomous aesthetic dissonance acts as a negative mirror indicting a damaged society.',
    readingPractice: [
      'Resist easy emotional resolution: ask where a text’s jagged syntax, silence, or refusal to comfort actually exposes social pain.',
      'Analyze standardized genre formulas to see whether they lull the audience into passive conformity or provoke genuine discomfort.',
      'Attend closely to form itself—for Adorno, social contradictions live inside rhythm, fragmentation, and structure, not just plot slogans.',
    ],
    conceptExpansions: {
      'The Culture Industry':
        'Coined with Max Horkheimer to distinguish genuine grassroots folk culture from top-down, assembly-line entertainment engineered to keep consumers docile.',
      'Negative Dialectics':
        'A discipline of relentless critical vigilance that refuses false reconciliation when real suffering remains unresolved.',
      'Autonomous Dissonance':
        'Art stays politically truthful not by preaching slogans, but by preserving formal independence from market formulas.',
    },
  },
  sartre: {
    historicalStakes:
      'Emerging from the Nazi occupation of Paris and the French Resistance, Sartre rejected ivory-tower detachment: every writer lives inside history, and choosing silence is itself a political choice.',
    philosophicalDepth:
      'Existentialist phenomenology insists "existence precedes essence." Humans possess no pre-written nature or cosmic alibi; we are radically free and responsible for inventing ourselves through situated actions. Pretending social roles or fate leave us no choice is "bad faith" (mauvaise foi).',
    literaryMethod:
      'In What Is Literature?, Sartre distinguishes poetry (which treats words as opaque sensory objects) from committed prose (littérature engagée), where words act as transparent deeds unveiling injustice. Crucially, he pioneers reader-response theory: a book is merely black marks on paper until the reader’s free consciousness co-creates it in a "pact of generosity."',
    readingPractice: [
      'Ask what concrete historical situation the work discloses—and what responsibility it implicitly places on its audience.',
      'Look for characters trapped in "bad faith," hiding behind social roles or excuses to avoid choosing.',
      'Reflect on your own active role as reader: how does the text summon your freedom rather than manipulate you passively?',
    ],
    conceptExpansions: {
      'Committed Literature (Littérature Engagée)':
        'Writing that refuses to pretend neutrality, naming the world lucidly so readers can no longer claim ignorance.',
      'Pact of Generosity':
        'Writing and reading are reciprocal acts of freedom: the author appeals to the reader’s liberty, never to coercion.',
      'Bad Faith':
        'Self-deception in which a conscious person acts like an inert object bound by "just following orders" or fixed nature.',
    },
  },
  lacan: {
    historicalStakes:
      'In postwar Paris, Lacan rebelled against American ego-psychology’s goal of adapting patients to conformist normality—launching a radical "return to Freud" fused with Saussurean linguistics and Surrealist literary sensibility.',
    philosophicalDepth:
      'Human subjectivity is never whole or self-mastered; it is split from the start. In the Mirror Stage, an uncoordinated infant mistakes a unified mirror reflection for a solid "I," inaugurating lifelong alienation. Entering language (the Symbolic Order) severs us from raw immediacy (the Real), leaving an unfillable lack that drives endless desire.',
    literaryMethod:
      'Declaring "the unconscious is structured like a language," Lacan maps Freud’s condensation onto metaphor and displacement onto metonymy. His virtuoso reading of Edgar Allan Poe’s "The Purloined Letter" shows that a circulating signifier—whose actual message we never even read—positions every character like chess pieces.',
    readingPractice: [
      'Track circulating objects, letters, or repeated words (signifiers) that control characters’ destinies regardless of their intentions.',
      'Distinguish the Imaginary (narcissistic doubles, ideal images), the Symbolic (law, names, social codes), and ruptures of the Real (unassimilable trauma).',
      'Watch how desire constantly slides from one substitute object to the next, never fully satisfied by what it obtains.',
    ],
    conceptExpansions: {
      'The Mirror Stage':
        'The ego is born as a seductive misrecognition (méconnaissance)—explaining literature’s obsession with mirrors, rivals, and fractured doubles.',
      'Imaginary, Symbolic & Real':
        'Three Borromean rings knotted together: visual fantasy, linguistic/social law, and the traumatic void that resists symbolization.',
      'Sliding Signifier':
        'Unlike Saussure’s tidy sign, Lacan places the bar of repression between signifier and signified—meaning constantly slips beneath our grasp.',
    },
  },
  barthes: {
    historicalStakes:
      'Writing across France’s postwar consumer boom and the upheavals of May 1968, Barthes moved from exposing everyday bourgeois propaganda through scientific semiotics to liberating the text itself from authoritarian single-meaning interpretation.',
    philosophicalDepth:
      'Barthes’s intellectual arc traces the exact pivot from Structuralism to Poststructuralism. In Mythologies, he showed how advertising, wrestling, and magazine covers turn historical ideology into seemingly innocent "Nature." Later, he abandoned rigid scientific mastery in favor of pluralism, intertextuality, and bodily textual pleasure (jouissance).',
    literaryMethod:
      'In "The Death of the Author," Barthes dismantles biographical criticism: a text is not a single theological message from an "Author-God," but a multi-dimensional tissue of cultural quotations whose unity lies in its destination—the reader. In S/Z, he breaks a single Balzac novella into 561 fragments to reveal five interwoven narrative codes.',
    readingPractice: [
      'Read everyday cultural artifacts—ads, packaging, headlines, genres—as second-order "myths" disguising history as nature.',
      'Set aside "what did the author intend?" and trace the web of intertextual echoes and cultural codes intersecting on the page.',
      'Distinguish smooth, passive "readerly" passages from open, disruptive "writerly" moments that force you to co-author meaning.',
    ],
    conceptExpansions: {
      'Death of the Author':
        'Not claiming writers do not exist, but stripping away biographical tyranny so multiple readings can breathe freely.',
      'Readerly vs. Writerly Text':
        'Readerly (lisible) texts let you consume a settled plot; writerly (scriptible) texts turn you from passive consumer into active producer.',
      Mythologies:
        'Unmasks how everyday signs quietly preach ideological common sense without ever seeming political.',
    },
  },
  foucault: {
    historicalStakes:
      'Suspicious of both orthodox Marxism (which reduced all power to economics) and liberal humanism (which celebrated steady moral progress), Foucault excavated archives of asylums, hospitals, prisons, and confessionals to show how modern "freedom" and "science" invented new modes of discipline.',
    philosophicalDepth:
      'Foucault breaks with the sovereign model of power ("a king saying no"). Modern power is capillary, relational, and productive: paired inseparably with knowledge (power/knowledge), it categorizes, measures, and actually manufactures modern subjects ("the delinquent," "the madman," "the normal citizen"). Each historical era rests on an unconscious archive of rules—an episteme—that defines what even counts as a thinkable truth.',
    literaryMethod:
      'Replying to Barthes in "What Is an Author?", Foucault argues the author has not simply vanished—instead, an institutional "author-function" governs legal copyright, prestige, and how societies contain dangerous textual proliferation. His genealogical method sparked New Historicism, queer theory, and postcolonial discourse analysis.',
    readingPractice: [
      'Identify the invisible rules of discourse: what statements are treated as "rational," "mad," "natural," or unspeakable in this era?',
      'Trace mechanisms of surveillance, confession, classification, and self-policing (Panopticism) operating inside characters’ minds.',
      'Ask how the "author-function," censorship, or institutional archives regulate which voices gain authority.',
    ],
    conceptExpansions: {
      'Discourse & Episteme':
        'More than speech: institutional systems of language, architecture, and practice that produce the very objects they claim to study.',
      'Power / Knowledge':
        'Truth is never outside power; clinics, schools, and literary canons generate categories that simultaneously illuminate and govern human bodies.',
      'The Author-Function':
        'Shows how "the author" is a modern legal and classificatory tool invented to assign ownership, blame, and boundaries to texts.',
    },
  },
  derrida: {
    historicalStakes:
      'In 1966–1967, at the height of French Structuralism’s ambition to turn culture into an exact science, Derrida struck at the foundation of Western philosophy since Plato—revealing that every "centered" system secretly rests on instability it tries to hide.',
    philosophicalDepth:
      'Derrida diagnoses the Western tradition as logocentrism—a metaphysics of presence craving a fixed origin (God, Nature, Living Speech, Consciousness). Every philosophical hierarchy (speech/writing, presence/absence, nature/culture, inside/outside) relies on an excluded "supplement" that turns out to be necessary to the privileged term itself. Meaning emerges only through différance—both spatial difference and endless temporal deferral.',
    literaryMethod:
      'Deconstruction is not careless destruction; it is hyper-attentive, patient close reading. By dwelling on marginal footnotes, slippery metaphors (like Plato’s pharmakon), and logical impasses (aporias), Derrida demonstrates how texts quietly contradict and exceed their own stated doctrines—making literature the paradigmatic site where language refuses final closure.',
    readingPractice: [
      'Locate the text’s central binary hierarchy (e.g., authentic vs. artificial, natural vs. cultural) and test where the "inferior" term secretly enables the "superior" one.',
      'Dwell on a marginal metaphor, footnote, or double-meaning word where the text’s official argument unravels (aporia).',
      'Resist flattening ambiguity into a single moral summary; follow the sliding "trace" of deferred meanings across the work.',
    ],
    conceptExpansions: {
      Différance:
        'A deliberate misspelling in French (inaudible when spoken, visible only in writing!) uniting "to differ" and "to defer"—proving writing’s spacing already inhabits speech.',
      'Logocentrism & Supplement':
        'A supplement seems like a mere extra tacked onto something complete—yet why would a truly complete origin ever need a supplement?',
      'Aporia & Trace':
        'Every sign carries the ghost ("trace") of what it is not; reading for aporias reveals the productive unresolvable tensions driving thought.',
    },
  },
  said: {
    historicalStakes:
      'Writing as a Palestinian-American scholar of comparative literature in 1978, Said confronted a glaring silence in Western literary theory: brilliant European theorists analyzed texts with microscopic care while ignoring how empire shaped the very world those novels inhabited.',
    philosophicalDepth:
      'Fusing Foucault’s discourse analysis with Antonio Gramsci’s theory of cultural hegemony—yet preserving human agency and ethical responsibility—Said insisted on the "worldliness" of every text. Ideas, novels, and scholarly archives do not float in pure ether; they are bound to geography, state power, and imperial dominance.',
    literaryMethod:
      'Orientalism revealed how centuries of European fiction, painting, and scholarship fabricated a mystical, backward, exotic "East" as a foil confirming Western rationality and justifying colonial rule. In Culture and Imperialism, Said introduced "contrapuntal reading"—reading Jane Austen’s quiet English drawing rooms simultaneously alongside the Antigua sugar plantations funding them.',
    readingPractice: [
      'Practice contrapuntal reading: pair the central metropolitan plot with the colonial geographies, trade routes, or silences on its margins.',
      'Ask who holds "the power to narrate" and which peoples appear only as exotic backdrop, threat, or silent servants.',
      'Locate the text in its material worldliness—its imperial moment, audience, and contested political afterlife.',
    ],
    conceptExpansions: {
      Orientalism:
        'Not merely individual prejudice, but a vast self-reinforcing library of citations, styles, and institutional authority that manufactured "the Orient" for Western consumption.',
      'Contrapuntal Reading':
        'Borrowed from musical counterpoint: holding dominant imperial melodies and suppressed anti-colonial counter-melodies in mind at once without erasing either.',
      'Worldliness of the Text':
        'Refuses both escapist formalism and fatalistic determinism, calling critics to secular, historically accountable engagement.',
    },
  },
  spivak: {
    historicalStakes:
      'Even as postcolonial studies and French poststructuralism surged in the 1980s, Spivak noticed a dangerous blind spot: Western radical intellectuals often claimed to let the oppressed "speak for themselves" while remaining oblivious to global capitalism and colonized women’s double erasure.',
    philosophicalDepth:
      'Braiding Marxist critique of the international division of labor, feminist inquiry, and Derridean deconstruction (she translated Of Grammatology), Spivak anatomizes "epistemic violence"—how imperial and patriarchal archives destroy marginalized peoples’ frameworks of meaning so thoroughly that their speech cannot be registered as intelligible testimony.',
    literaryMethod:
      'In "Can the Subaltern Speak?", Spivak distinguishes speaking politically ("representing as proxy") from artistic depiction ("re-presenting as portrait"), warning critics not to confuse the two. In A Critique of Postcolonial Reason, she tracks how classic texts like Jane Eyre depend on the sacrificed colonial woman (Bertha Mason) to forge European feminist individualism.',
    readingPractice: [
      'Look for the marginalized figure—especially the colonized or working-class woman—whose silence or sacrifice secures the protagonist’s freedom.',
      'Question the critic’s own institutional position: who gets to translate, archive, or speak "on behalf of" others?',
      'Read across linguistic and cultural borders ("planetarity") without flattening local difference into Western universality.',
    ],
    conceptExpansions: {
      'The Subaltern':
        'Not simply any disadvantaged group, but those cut off from institutional lines of social mobility and representational audibility—so that even when they speak, dominant ears fail to hear.',
      'Epistemic Violence':
        'Colonial conquest worked not only through armies, but by invalidating indigenous law, language, and memory as "primitive."',
      Planetarity:
        'Proposes imagining ourselves as planetary stewards facing irreducible otherness rather than global consumers mastering a mapped globe.',
    },
  },
  hayles: {
    historicalStakes:
      'As cybernetics, Silicon Valley computing, and early internet culture surged in the 1990s, technocrats began imagining minds as pure disembodied software waiting to be uploaded out of "obsolete" flesh. Hayles intervened to reclaim materiality and embodiment for the digital age.',
    philosophicalDepth:
      'Bridging chemistry, systems theory, and humanities scholarship, Hayles argues that information is never weightless—it always requires a physical body, silicon substrate, energy grid, and sensory context. Human and machine cognition together form distributed "cognitive assemblages," including vast layers of biological and computational "nonconscious" processing.',
    literaryMethod:
      'Through Media-Specific Analysis (MSA), Hayles transformed textual studies: reading a printed codex, an interactive hypertext, an experimental artists’ book (like Mark Z. Danielewski’s House of Leaves), or algorithmic electronic literature produces fundamentally different temporalities, gestures, and meanings.',
    readingPractice: [
      'Treat the physical interface—page layout, typography, screen scroll, hyperlinks, or code—as an active producer of meaning, not a neutral wrapper.',
      'Notice where a story fantasizes about escaping bodily vulnerability into pure data, and ask what fleshly realities it erases.',
      'Map how human perception collaborates with technical tools and nonconscious networks in creating narrative.',
    ],
    conceptExpansions: {
      'Embodied Posthumanism':
        'Welcomes human-technological partnership while fiercely rejecting transhumanist fantasies of abandoning material bodies and ecological limits.',
      'Media-Specific Analysis':
        'Insists that moving a work from print to screen or interactive canvas changes its sensory grammar and interpretive possibilities.',
      Technotext:
        'Works that call explicit attention to the physical and computational machinery sustaining their own words.',
    },
  },
  moretti: {
    historicalStakes:
      'Traditional literary criticism built grand theories of "the Victorian novel" or "world literature" from fewer than 1% of published books. Moretti challenged the discipline to confront "the great unread"—tens of thousands of forgotten books that actually constituted literary history.',
    philosophicalDepth:
      'Blending Darwinian evolutionary morphology, Braudelian long-duration history, and Wallerstein’s uneven world-systems theory, Moretti approaches culture as a macro-scale ecosystem where forms migrate, hybridize, dominate markets, and go extinct according to structural laws invisible at close range.',
    literaryMethod:
      'Coined "distant reading": turning away from zooming in on individual metaphors to build quantitative graphs of genre cycles, geographic maps of narrative borders, and evolutionary trees of stylistic devices (such as detective clues)—launching modern Computational Literary Studies and Digital Humanities.',
    readingPractice: [
      'Zoom out from a single masterpiece to ask what broader genre wave, market boom, or historical trend it belongs to.',
      'Map the text’s actual geography—where do borders, cities, villages, and imperial margins structure the plot?',
      'Track recurring stylistic patterns, titles, or syntactic shifts across a whole corpus to uncover hidden literary evolution.',
    ],
    conceptExpansions: {
      'Distant Reading':
        'Not the enemy of close reading, but an intentional scale-shift—sacrificing microscopic detail to see macro-patterns across centuries and continents.',
      'The Great Unread':
        'Reminds critics that canonical syllabi represent a tiny elite slice of what historical audiences actually wrote and devoured.',
      'Graphs, Maps, Trees':
        'Three visual-analytical models borrowed from economics, geography, and biology to illuminate large-scale literary change.',
    },
  },
  hooks: {
    historicalStakes:
      'In the late 1970s and 1980s, mainstream second-wave feminism largely treated white middle-class women’s experience as universal, while Black liberation movements often marginalized Black women’s voices—and academic poststructuralism grew increasingly dense and inaccessible. bell hooks intervened across all three fronts at once, forging a fearless, deeply readable Black feminist cultural criticism.',
    philosophicalDepth:
      'Choosing lowercase "bell hooks" after her great-grandmother to place the substance of her ideas above personal celebrity, hooks built an integrated philosophy of liberation. She coined the unsparing phrase "imperialist white-supremacist capitalist patriarchy" to insist that racism, sexism, class exploitation, and empire are not separate problems stacked side-by-side—they are one interlocking system of domination. Drawing deeply on Paulo Freire’s Pedagogy of the Oppressed, Thich Nhat Hanh’s engaged mindfulness, and Martin Luther King Jr.’s beloved community, she argued that true intellectual work must be accountable to healing, community, and a radical ethic of love defined not as sentimental possession but as "the will to extend one’s self for the purpose of nurturing one’s own or another’s spiritual growth."',
    literaryMethod:
      'hooks reshaped literary, film, and visual culture theory with three transformative moves. First, in "The Oppositional Gaze" (Black Looks), she revised Laura Mulvey’s psychoanalytic film theory—which had left Black women out of its account of the male gaze—showing how Black women viewers actively look back, interrogate stereotypes, and build critical agency and pleasure from resistance. Second, in "Choosing the Margin as a Space of Radical Openness" (Yearning), she reimagined marginality not merely as a wound inflicted by the center, but as a hard-won standpoint of sharper vision and counter-memory. Third, in "Theory as Liberatory Practice" (Teaching to Transgress), she rejected elitist jargon that locks theory inside university seminars, insisting that sharp criticism belongs in kitchens, classrooms, and everyday conversations where people struggle to name and transform their lives.',
    readingPractice: [
      'Activate the Oppositional Gaze: do not merely ask how a text represents marginalized people—ask how a defiant viewer or reader looks back, refuses stereotypes, and claims critical agency.',
      'Read all axes of power together: trace how race, gender, class, and empire interlock simultaneously inside a character’s desires, speech, or silence.',
      'Test for "Eating the Other": notice when cultural difference is celebrated only as exotic spice for dominant consumption without shifting real power.',
      'Ask the liberatory question: does this work—or our interpretation of it—merely display clever detachment, or does it illuminate lived experience and open space for healing and justice?',
    ],
    conceptExpansions: {
      'The Oppositional Gaze':
        'Rooted in the history of enslaved people punished for looking white masters in the eye, hooks shows how reclaiming the right to look critically at cinema, television, and literature becomes an act of political defiance and self-definition—creating independent Black feminist film and literary criticism.',
      'Imperialist White-Supremacist Capitalist Patriarchy':
        'hooks deliberately kept all four words together so readers could never fix one axis of oppression while leaving the others intact—showing how Hollywood romance, literary canons, and consumer culture weave class, empire, race, and gender into a single fabric.',
      'Margin as Space of Radical Openness':
        'Growing up across the railroad tracks in segregated Kentucky, hooks learned that people on the margin must know both the center and the edge to survive—yielding a double vision that becomes a site of fearless creativity rather than mere victimhood.',
      'Theory as Liberatory Practice':
        'Challenging academic gatekeeping, hooks argued that children and everyday people theorize constantly to make sense of pain and injustice; when intellectuals hoard theory behind obscure jargon, they betray its emancipatory purpose.',
    },
  },
  butler: {
    historicalStakes:
      'In 1990, feminist theory risked trapping itself by assuming a fixed, universal category called "Woman" existed prior to language and politics—excluding queer, trans, and non-conforming lives. Butler shattered that biological essentialism and launched contemporary Queer Theory.',
    philosophicalDepth:
      'Synthesizing Foucault’s regulatory power, Derrida’s citationality, Hegel’s struggle for recognition, and J. L. Austin’s speech-act theory, Butler argues there is no "doer behind the deed": identity is not an inner essence expressed outward, but an effect consolidated through repeated cultural performances. Because norms must be endlessly re-enacted to look "natural," every repetition opens a fissure for parody, misfire, and transformation.',
    literaryMethod:
      'Reading Sophocles’s Antigone, Nella Larsen, Willa Cather, and drag performance, Butler analyzes how narrative scripts, legal speech, and cultural frames establish "intelligibility" and "grievability"—determining whose bodies and losses society recognizes as fully real and worthy of mourning.',
    readingPractice: [
      'Examine gender and identity not as fixed traits characters "have," but as repeated gestures, scripts, and costumes they continually perform.',
      'Locate moments of subversive repetition, parody, or awkward misfire that expose supposedly "natural" norms as fragile conventions.',
      'Ask whose lives, kinship bonds, and grief the text’s narrative frame renders legible—and whose it pushes outside recognition.',
    ],
    conceptExpansions: {
      Performativity:
        'Often misread as casually picking an outfit like theater: Butler emphasizes that performativity is compulsory, sedimented repetition enforced by social norms—yet never 100% airtight.',
      'Subversive Repetition':
        'Because even dominant norms are copies with no original, stylized re-citation (like drag) exposes heteronormativity itself as an anxious imitation.',
      'Grievability & Precarity':
        'Extends Butler’s theory of language into ethics and war: public narratives frame which human losses spark collective mourning and which go uncounted.',
    },
  },
  felski: {
    historicalStakes:
      'By the 2010s, decades of "suspicious reading" (treating every novel as a criminal suspect hiding ideological guilt) had hardened into an automatic scholarly reflex—leaving critics struggling to articulate why literature actually captivates, consoles, shocks, and transforms readers in the first place.',
    philosophicalDepth:
      'Drawing on Bruno Latour’s Actor-Network Theory, phenomenology, and Paul Ricoeur’s critique of suspicion, Felski argues that critique is not a neutral scientific baseline—it is a specific intellectual mood or ethos. Artworks are not passive screens onto which humans project ideology; they are lively "nonhuman actors" that form unpredictable alliances with readers across centuries.',
    literaryMethod:
      'In Uses of Literature, The Limits of Critique, and Hooked, Felski inaugurates "postcritique": keeping political alertness alive while welcoming four neglected modes of literary engagement—recognition, enchantment, knowledge, and shock—and studying how aesthetic attachment hooks us across books, music, and film.',
    readingPractice: [
      'Instead of digging only "behind" the text for hidden guilt, stand "in front" of the text and ask what new perceptions, moods, or attachments it generates.',
      'Track four active literary uses: Recognition (self-discovery), Enchantment (absorption), Knowledge (social insight), and Shock (jolt to complacency).',
      'Map the network of actors—translations, book clubs, screens, memories—through which a work stays alive across eras.',
    ],
    conceptExpansions: {
      Postcritique:
        'Not anti-political or naive, but an expansion of critical vocabulary beyond perpetual detective-like unmasking.',
      'Uses of Literature':
        'Rehabilitates everyday reader experiences—being spellbound, jolted, or deeply recognized by a book—as philosophically rich phenomena.',
      'Aesthetic Attachment':
        'Explores the mysterious, non-coercive ties that bind people to artworks and allow texts to reweave our social worlds.',
    },
  },
  ...EXPANDED_DEEP_ANALYSIS,
};

export function getDeepAnalysis(theoristId: string): DeepAnalysis {
  return (
    DEEP_ANALYSIS[theoristId] ?? {
      historicalStakes: 'A pivotal intervention reshaping how readers connect philosophy, language, and literature.',
      philosophicalDepth: 'Connects foundational questions of knowledge, language, and power directly to textual interpretation.',
      literaryMethod: 'Offers a distinctive lens for unpacking narrative form, representation, and readerly engagement.',
      readingPractice: [
        'Examine the text’s central philosophical assumptions.',
        'Trace how formal choices shape ethical and cultural meaning.',
      ],
      conceptExpansions: {},
    }
  );
}
