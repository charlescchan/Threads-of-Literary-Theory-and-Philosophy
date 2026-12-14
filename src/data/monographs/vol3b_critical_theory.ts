import type { ScholarlyMonograph } from '../../types/theory';

export const VOL3B_MONOGRAPHS: Record<string, ScholarlyMonograph> = {
  levinas: {
    biography: [
      'Born into a cultured Lithuanian-Jewish family in Kaunas (Kovno) where he grew up steeped in Russian classics (Dostoevsky, Pushkin, Tolstoy) and Hebrew scripture, Emmanuel Levinas studied philosophy in Strasbourg (forging a lifelong friendship with literary theorist Maurice Blanchot) and in Freiburg under Edmund Husserl and Martin Heidegger.',
      'Mobilized as a French military interpreter in World War II, Levinas spent five years in a German POW camp for Jewish officers (saved by Geneva Convention status while his entire Lithuanian family was murdered by Nazis and collaborators in the Shoah)—an unbearable historical trauma that permanently shattered his early admiration for Heidegger and compelled him to rebuild philosophy from ethics rather than ontology.',
      'After decades directing the École Normale Israélite Orientale in Paris and composing his towering masterpieces Totality and Infinity (1961) and Otherwise than Being (1974), Levinas became a professor at Nanterre and the Sorbonne, profoundly transforming Jacques Derrida, Judith Butler, and the late-twentieth-century "ethical turn" in literary criticism.'
    ],
    chronology: [
      { year: '1906', event: 'Born in Kaunas, Lithuania; moves to Strasbourg in 1923 to study philosophy and befriends Maurice Blanchot.' },
      { year: '1928–1930', event: 'Studies under Husserl and Heidegger in Freiburg; introduces phenomenology to France (inspiring Sartre).' },
      { year: '1940–1945', event: 'Captured as French POW in Stalag XIB; parents and brothers murdered in the Holocaust in Lithuania.' },
      { year: '1948', event: 'Publishes "Reality and Its Shadow," a provocative, Plato-inflected warning about aesthetic irresponsibility.' },
      { year: '1961', event: 'Publishes Totality and Infinity, establishing "Ethics as First Philosophy" and the epiphany of the Face.' },
      { year: '1974 / 1995', event: 'Publishes Otherwise than Being (distinguishing the Saying from the Said); dies in Paris in 1995.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Western philosophy from Parmenides to Heidegger has been an imperialism of "the Same"—reducing every strange other into graspable concepts ("Totality"). Breaking totality requires confronting "Infinity": the irreducible alterity of another human being.',
      epistemologyAndTruth:
        'Ethics is First Philosophy—prior to ontology, epistemology, or aesthetics. Before I know or categorize another person, their vulnerable "Face" (le Visage) commands me: "Thou shalt not kill."',
      languageAndForm:
        'In Otherwise than Being, Levinas splits language into "the Said" (le Dit: frozen propositions, fixed definitions, thematic summary) and "the Saying" (le Dire: the vulnerable, open-handed exposure of addressing another person).',
      ethicsAndPolitics:
        'Responsibility for the Other is asymmetric, infinite, and inescapable (echoing Dostoevsky’s Brothers Karamazov: "Each of us is guilty before everyone for everyone, and I more than all the others").'
    },
    extendedLiteraryTheory: [
      'Levinas’s relationship to literature is one of the richest, most dramatic paradoxes in twentieth-century thought. In his severe 1948 essay "Reality and Its Shadow," he sounded startlingly like Plato: art freezes living time into a ghostly "meanwhile" (like a statue caught forever in mid-stride), luring spectators into irresponsible evasion of ethical duty toward suffering neighbors.',
      'Yet even while distrusting seductive aesthetic escapism, Levinas’s entire philosophy is drenched in Shakespeare, Dostoevsky, Paul Celan, Marcel Proust, and Maurice Blanchot—and his later masterwork Otherwise than Being gave literary theory its most potent ethical vocabulary: "the Saying" vs. "the Said." Every finished literary text crystallizes into a "Said" (fixed plot, ideological system, consumable meaning), yet great writing continually "unsays" its own mastery, letting the trembling vulnerability of "the Saying"—the call of an unassimilable Other—break through syntax.',
      'Through Jacques Derrida ("Violence and Metaphysics"), Jill Robbins, Derek Attridge, Robert Eaglestone, and Judith Butler (Precarious Life), Levinas launched the "ethical turn" in contemporary literary criticism: reading is no longer dissecting an object from a sovereign height, but practicing hospitality toward radical strangeness that refuses to become a mirror of our ego.'
    ],
    caseStudy: {
      textTitle: 'Fyodor Dostoevsky’s The Brothers Karamazov & Paul Celan’s "The Meridian"',
      authorAndContext: 'Otherwise than Being (1974) & Proper Names (1976)',
      thesis:
        'Comparing Levinas’s relentless citation of Dostoevsky with his luminous essay on Paul Celan reveals how literature escapes frozen "shadow" when poetry becomes a "handshake" offered across the abyss toward the Other.',
      closeReading: [
        'Throughout his late writings, Levinas returns obsessively to Father Zosima’s brother Markel in The Brothers Karamazov ("Each of us is guilty before all, for all, and I more than the others")—finding in Dostoevsky’s fiction an ethical asymmetry far deeper than reciprocal social-contract philosophy.',
        'In his essay "Paul Celan: From Being to the Other," Levinas celebrates Celan’s famous remark that "I cannot see any basic difference between a handshake and a poem"—reversing his earlier distrust of art by recognizing Celan’s fractured lyrics as pure "Saying," an insomnia-like vigilance directed toward a wounded Thou.',
        'Rather than resolving suffering into beautiful catharsis (Aristotle) or heroic destiny (Heidegger), Celan’s hesitant, breathing syntax preserves the "interruption" of the Face, refusing to absorb the dead into smooth historical narratives.'
      ],
      takeaway:
        'Reading with Levinas shifts criticism from mastering a text ("what does it mean for me?") to ethical vulnerability ("how does this work’s Saying interrupt my complacency and summon my responsibility?").'
    },
    extendedConcepts: [
      {
        term: 'The Face (Le Visage) & Alterity',
        origin: 'Totality and Infinity (1961)',
        definition: 'Not a physical collection of eyes and nose to be photographed or categorized, but the immediate ethical epiphany of another person’s naked vulnerability and irreducible otherness.',
        philosophicalStakes: 'Overthrows Western philosophies of mastery (comprehension = "grasping"), grounding Judith Butler’s ethics of precariousness and trauma studies.',
        textualExample: 'The sudden moment in a war novel when an anonymous enemy soldier looks directly at the protagonist and shatters patriotic abstraction.'
      },
      {
        term: 'The Saying (Le Dire) vs. The Said (Le Dit)',
        origin: 'Otherwise than Being (1974)',
        definition: 'The "Said" is language frozen into propositional facts, themes, and closed systems; the "Saying" is the living ethical exposure of speaking to an Other prior to fixed statements.',
        philosophicalStakes: 'Gives literary theory a dazzling framework for how poetic fracture, hesitation, and interruption unsettle dogmatic ideology.',
        textualExample: 'Samuel Beckett’s stuttering, self-canceling monologues endlessly unsaying every neat philosophical conclusion.'
      },
      {
        term: 'Totality vs. Infinity',
        origin: 'Totality and Infinity (1961)',
        definition: 'Totality is any closed system (empire, Hegelian dialectic, rigid plot) that absorbs difference into Sameness; Infinity is the overflowing excess of the Other that shatters every closed frame.',
        philosophicalStakes: 'Provides an ethical critique of both totalitarian politics and reductive "master-key" literary theories that explain away every mystery.',
        textualExample: 'Melville’s Bartleby ("I would prefer not to") breaking the totalizing legal-commercial calculus of Wall Street.'
      },
      {
        term: 'Il y a ("There Is") & Aesthetic Shadow',
        origin: 'Existence and Existents (1947) & "Reality and Its Shadow" (1948)',
        definition: 'The anonymous, suffocating murmur of sheer unredeemed Being experienced in insomnia—which Levinas initially feared art mimics by trapping reality in a ghostly, unfree shadow-world.',
        philosophicalStakes: 'Connects directly to Maurice Blanchot’s "space of literature" and uncanny horror/modernist estrangement.',
        textualExample: 'Kafka’s endless bureaucratic corridors where time stalls in an eerie, inescapable "meanwhile."'
      }
    ],
    annotatedWorks: [
      {
        title: 'Totality and Infinity: An Essay on Exteriority',
        year: '1961 (Eng. 1969)',
        genreAndContext: 'Epochal French doctoral thesis overturning Heideggerian ontology with ethics.',
        centralArgument: 'Western thought’s obsession with Totality legitimizes war and domination; encountering the Face of the Other opens Infinity, hospitality, and peace as First Philosophy.',
        keyChaptersOrMoves: 'The Same and the Other, Enjoyment and Dwelling, Exteriority and the Face, Ethics and Desire, and Beyond the Face.',
        lastingLegacy: 'Foundation of contemporary continental ethics, post-Holocaust philosophy, and ethical literary criticism.'
      },
      {
        title: 'Otherwise than Being, or Beyond Essence',
        year: '1974 (Eng. 1981)',
        genreAndContext: 'Radical late masterwork partly replying to Jacques Derrida’s critique in "Violence and Metaphysics."',
        centralArgument: 'Ethical responsibility ("substitution"—being hostage for the Other) precedes conscious ego identity and breaks through language as the vulnerable "Saying" unsaying the "Said."',
        keyChaptersOrMoves: 'Saying and the Said, Proximity, Obsession, Substitution, and the entry of the "Third Party" (birth of justice and politics).',
        lastingLegacy: 'Transformed late-20th-century poetics, trauma studies, and deconstructive ethics.'
      },
      {
        title: 'Proper Names (Noms Propres) & "Reality and Its Shadow"',
        year: '1948 / 1976',
        genreAndContext: 'Key essays revealing Levinas’s evolving, ambivalent encounter with modern literature.',
        centralArgument: 'While self-enclosed aestheticism risks moral evasion ("shadow"), singular literary voices—Celan, Blanchot, Proust, Agnon—enact ethical proximity and rupture.',
        keyChaptersOrMoves: '1948 iconoclastic warning against art’s rhythm vs. 1970s luminous readings of Celan’s poem-as-handshake and Proust’s alterity.',
        lastingLegacy: 'Core archive for literary ethicists (Jill Robbins, Robert Eaglestone, Derek Attridge).'
      }
    ],
    primaryPassages: [
      {
        quote: 'Ethics is first philosophy.',
        source: 'Totality and Infinity (1961) / "Ethics as First Philosophy" (1984)',
        commentary: 'Reverses 2,500 years of metaphysics by declaring responsibility to the Other older and deeper than knowing or being.'
      },
      {
        quote: 'The face speaks to me and thereby invites me to a relation incommensurate with a power exercised... The first word of the face is "Thou shalt not kill."',
        source: 'Totality and Infinity (1961)',
        commentary: 'Explains why genuine ethical encounter disarms egoistic mastery—the core ethic behind Levinasian reading.'
      },
      {
        quote: 'Isn’t the whole of the West a story of reducing the Other to the Same?',
        source: 'Totality and Infinity (1961) (paraphrase of core thesis)',
        commentary: 'Inspired postcolonial and feminist theorists to diagnose canon formation and ethnography as imperial "totality."'
      }
    ],
    critiques: [
      {
        tradition: 'Deconstruction',
        critics: 'Jacques Derrida',
        argument: 'In "Violence and Metaphysics" (1964), Derrida showed that Levinas cannot speak of absolute non-violent exteriority without using the very Greek philosophical language ("Being," "Same") he seeks to escape—leading Levinas to write Otherwise than Being.'
      },
      {
        tradition: 'Feminist Philosophy',
        critics: 'Simone de Beauvoir, Luce Irigaray, Tina Chanter',
        argument: 'Beauvoir famously footnoted Levinas in The Second Sex for casting "the Feminine" as mysterious absolute Other to a tacitly male subject, and Irigaray criticized his domesticating portrayal of female passivity.'
      },
      {
        tradition: 'Political Theory & Postcolonial Critique',
        critics: 'Alain Badiou, Judith Butler (critical extension), Howard Caygill',
        argument: 'Badiou dismissed Levinasian ethics as disguised theology lacking political universality, while critics also challenged Levinas’s painful blind spots in a 1982 radio interview regarding Palestinian otherness after Sabra and Shatila.'
      }
    ],
    famousDebates:
      'Jacques Derrida’s affectionate yet razor-sharp philosophical dialogue with Levinas across forty years—from "Violence and Metaphysics" (1964) to Derrida’s moving funeral oration Adieu to Emmanuel Levinas (1997)—forged the ethical heart of late deconstruction, turning theory toward hospitality, mourning, and unconditional responsibility.',
    contemporaryRelevance:
      'Levinas’s ethics of the Face, hospitality, and precariousness anchor 21st-century refugee and migration literature, trauma witness narratives, Judith Butler’s anti-war philosophy, and bioethical/AI debates over what distinguishes a living vulnerable face from a simulated digital persona.',
    diagnosticQuestions: [
      'Where does this text stage an encounter with an irreducible "Other" who refuses to be reduced to the protagonist’s or reader’s "Same"?',
      'How does the work’s vulnerable "Saying" (interruption, silence, hesitation) unsettle its closed ideological "Said"?',
      'Does the narrative risk aesthetic evasion ("Reality and Its Shadow") by turning real human suffering into soothing spectacle?',
      'What impossible, asymmetric responsibility does the text lay upon its characters—and upon us as readers?',
      'How does the arrival of the "Third Party" force intimate one-to-one ethics into hard questions of social and political justice?'
    ]
  },

  carson: {
    biography: [
      'Born on a sixty-five-acre riverfront farm in Springdale, Pennsylvania—where her mother Maria instilled a reverent love of birds, insects, and woodland walks—Rachel Carson dreamed of becoming a writer before falling in love with marine biology at Pennsylvania College for Women and earning her master’s in zoology at Johns Hopkins University in 1932.',
      'Forced by the Great Depression and family financial obligations to leave her doctoral work, she became only the second woman hired as a full-time professional at the U.S. Bureau of Fisheries, writing luminous radio scripts and government conservation pamphlets before captivating millions worldwide with her poetic ocean trilogy: Under the Sea-Wind (1941), the runaway bestseller The Sea Around Us (1951), and The Edge of the Sea (1955).',
      'Alerted in 1958 by a Massachusetts friend’s letter describing songbirds dying after aerial DDT spraying, Carson spent four exhausting years—while secretly battling metastatic breast cancer and vicious smear campaigns from chemical corporations—writing Silent Spring (1962), a literary-scientific masterpiece that catalyzed modern environmental law and launched ecocritical literary theory.'
    ],
    chronology: [
      { year: '1907', event: 'Born in Springdale, Pennsylvania; publishes her first story in St. Nicholas magazine at age ten.' },
      { year: '1932–1936', event: 'Earns M.A. in zoology at Johns Hopkins; joins the U.S. Bureau of Fisheries as aquatic biologist and writer.' },
      { year: '1941', event: 'Publishes Under the Sea-Wind, narrating ocean life from the nonhuman viewpoints of birds, mackerel, and eels.' },
      { year: '1951–1955', event: 'The Sea Around Us wins the National Book Award; resigns government post to write full-time and publishes The Edge of the Sea.' },
      { year: '1962', event: 'Publishes Silent Spring, blending gothic pastoral fable with exhaustive toxicology to expose synthetic biocides.' },
      { year: '1963–1964', event: 'Testifies before U.S. Senate subcommittee despite terminal illness; dies in Silver Spring, Maryland in April 1964.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Humanity is not an external ruler standing over an inert mechanical globe; we are porous biological threads inside an intricate, interdependent planetary "web of life" where toxic disruptions ripple through soil, groundwater, birds, and human cells alike.',
      epistemologyAndTruth:
        'Scientific rigor and literary wonder are not enemies: "the aim of science is to discover and illuminate truth, and that, I take it, is the aim of literature." Ecological truth requires ecological synthesis across disciplines rather than narrow corporate reductionism.',
      languageAndForm:
        'Narrative framing shapes planetary survival: by opening Silent Spring with "A Fable for Tomorrow" (merging pastoral idyll with gothic apocalypse), Carson forged a modern literary genre—toxic discourse—capable of making invisible molecular slow violence emotionally legible.',
      ethicsAndPolitics:
        'The "control of nature" is a hubristic phrase conceived in Neanderthal arrogance; true environmental ethics calls for humility, "the right of the citizen to be secure in his own home against the intrusion of poisons," and intergenerational stewardship.'
    },
    extendedLiteraryTheory: [
      'Rachel Carson is the founding figure of modern ecocriticism—not merely because she wrote about nature, but because she revolutionized how scientific evidence and literary form work together to dismantle anthropocentrism. In Under the Sea-Wind (1941), Carson experimented with radical nonhuman focalization: decentering human protagonists entirely to narrate the epic migratory worlds of Scomber the mackerel, Silverbar the sanderling, and Anguilla the eel without cheap Disneyfied sentimentality.',
      'In Silent Spring (1962), Carson executed one of the most consequential rhetorical masterstrokes in modern literary history. Opening with "A Fable for Tomorrow"—"There was once a town in the heart of America where all life seemed to live in harmony with its surroundings"—she drew readers into the beloved American pastoral tradition only to unleash an eerie, ghostly silence ("no birds sing," echoing Keats’s "La Belle Dame sans Merci"). Then she snapped the fable shut: "This town does not actually exist, yet every one of these disasters has actually happened somewhere."',
      'Ecocritics like Lawrence Buell ("toxic discourse"), Cheryll Glotfelty, and Rob Nixon ("slow violence") trace their entire discipline back to Carson’s literary method: converting invisible chemical bioaccumulation, delayed timelines, and corporate euphemism ("pesticides" renamed honestly by Carson as "biocides") into gripping public narrative.'
    ],
    caseStudy: {
      textTitle: '"A Fable for Tomorrow" & Keats’s Ghost in Silent Spring',
      authorAndContext: 'Silent Spring (1962), Chapters 1, 2 & 8 ("And No Birds Sing")',
      thesis:
        'Carson weaponizes classical pastoral, Romantic lyric allusion, and military metaphor inversion to expose how Cold War "war on nature" rhetoric hides systemic ecological self-destruction.',
      closeReading: [
        'Chapter 1’s "A Fable for Tomorrow" deliberately deploys fairy-tale cadence ("There was once a town...") so suburban American readers recognize their own beloved landscapes before watching white granular powder fall like nuclear fallout onto roofs and streams.',
        'Chapter 8 borrows its haunting title—"And No Birds Sing"—directly from John Keats’s Romantic ballad "La Belle Dame sans Merci," turning a literary emblem of supernatural blight into forensic evidence of elm-tree DDT spraying killing robins across university campuses.',
        'Throughout Silent Spring, Carson performs fierce linguistic critique: dismantling chemical-industry euphemisms ("eradication," "pest control") and substituting "biocides" ("life-killers") and "elixirs of death" to restore moral clarity to scientific language.'
      ],
      takeaway:
        'Reading with Carson teaches ecocritical literacy: notice how pastoral tropes, scientific euphemisms, and nonhuman silences reveal hidden chains of ecological interdependence and slow violence.'
    },
    extendedConcepts: [
      {
        term: 'Toxic Discourse & Inverted Pastoral',
        origin: 'Silent Spring (1962), Ch. 1 (named by Lawrence Buell)',
        definition: 'A literary mode shattering idyllic pastoral innocence with the gothic realization that invisible industrial toxins have infiltrated home, body, soil, and sky.',
        philosophicalStakes: 'Became a master genre of late-20th and 21st-century ecological literature, from Don DeLillo’s White Noise to Indra Sinha’s Animal’s People.',
        textualExample: 'The silent spring morning where blossoms still open on apple boughs, yet zero bees drone among them—beauty hollowed out from within.'
      },
      {
        term: 'Nonhuman Focalization & The Web of Life',
        origin: 'Under the Sea-Wind (1941) & The Edge of the Sea (1955)',
        definition: 'Shifting narrative point of view away from human drama to inhabit the sensory scales, tides, and migratory rhythms of marine and avian beings.',
        philosophicalStakes: 'Directly anticipates posthumanism, animal studies, and Multispecies Ethnography (Donna Haraway, Anna Tsing).',
        textualExample: 'Following Anguilla the eel’s nocturnal descent down coastal rivers toward the abyssal Sargasso Sea without forcing human psychology onto her.'
      },
      {
        term: 'Biocide vs. Pesticide (Ecolinguistic Critique)',
        origin: 'Silent Spring (1962), Ch. 2 ("The Obligation to Endure")',
        definition: 'Exposing how corporate and bureaucratic naming ("pesticide," "weed control") conceals indiscriminate planetary poisoning by renaming chemicals accurately as "biocides."',
        philosophicalStakes: 'Demonstrates that ecological battles are always simultaneously battles over metaphor, vocabulary, and scientific authority.',
        textualExample: 'Comparing clean corporate labels like "resource extraction" or "collateral damage" against their concrete multispecies devastation.'
      },
      {
        term: 'The Sense of Wonder (Ecological Epistemology)',
        origin: '"Help Your Child to Wonder" (1956) / The Sense of Wonder (1965)',
        definition: 'An affective-cognitive stance of humble, sensory attentiveness to living mystery that inoculates humans against utilitarian arrogance and consumer boredom.',
        philosophicalStakes: 'Bridges aesthetics and ethics: "The more clearly we can focus our attention on the wonders and realities of the universe about us, the less taste we shall have for destruction."',
        textualExample: 'Standing with a child in pouring Atlantic rain listening to crashing surf and ghost crabs on the tidal margin.'
      }
    ],
    annotatedWorks: [
      {
        title: 'Silent Spring',
        year: '1962',
        genreAndContext: 'Serialized in The New Yorker; monumental fusion of literary fable, ecology, and investigative journalism.',
        centralArgument: 'Indiscriminate broadcasting of persistent synthetic chemicals (DDT, chlordane, dieldrin) poisons food chains, breeds resistant insects, damages human genetics, and silences Earth’s living chorus.',
        keyChaptersOrMoves: '"A Fable for Tomorrow," "Elixirs of Death," "Needless Havoc," "And No Birds Sing," "One in Every Four" (cancer), and "The Other Road" (biological alternatives).',
        lastingLegacy: 'Led directly to the U.S. DDT ban, the creation of the EPA, modern environmentalism, and the academic birth of Ecocriticism.'
      },
      {
        title: 'The Sea Around Us',
        year: '1951',
        genreAndContext: 'National Book Award-winning natural history blending oceanography with majestic lyric prose.',
        centralArgument: 'Earth’s oceans are the primeval cradle of life, shaping planetary climate, deep geological time, and human humility across billions of years.',
        keyChaptersOrMoves: '"The Gray Beginnings," "The Sunless Sea," "Hidden Lands," "The Global Thermostat," and "Wealth from the Salt Seas."',
        lastingLegacy: 'Proved rigorous scientific nonfiction could achieve classic literary stature and pioneered modern "blue humanities."'
      },
      {
        title: 'Under the Sea-Wind & The Edge of the Sea',
        year: '1941 / 1955',
        genreAndContext: 'Lyrical ecological portraits of coastal boundaries, intertidal zones, and marine migrations.',
        centralArgument: 'The shifting littoral margin where tide meets stone reveals life’s resilience, interdependence, and beauty outside human dominion.',
        keyChaptersOrMoves: 'Nonhuman narrative arcs (Blackfoot, Silverbar, Scomber, Anguilla) and micro-portraits of rocky coasts, sandbars, and coral reefs.',
        lastingLegacy: 'Touchstones for nature writing, ecofeminism, and multispecies narrative poetics.'
      }
    ],
    primaryPassages: [
      {
        quote: 'The "control of nature" is a phrase conceived in arrogance, born of the Neanderthal age of biology and philosophy, when it was supposed that nature exists for the convenience of man.',
        source: 'Silent Spring (1962), Ch. 17 ("The Other Road")',
        commentary: 'Directly overturns Francis Bacon’s and Descartes’s Enlightenment project of turning humans into "masters and possessors of nature."'
      },
      {
        quote: 'In nature nothing exists alone.',
        source: 'Silent Spring (1962), Ch. 4',
        commentary: 'Four plain words encapsulating ecological ontology—directly contesting atomistic individualism in both science and literary realism.'
      },
      {
        quote: 'Those who contemplate the beauty of the earth find reserves of strength that will endure as long as life lasts.',
        source: 'The Sense of Wonder (1965)',
        commentary: 'Unites aesthetic attentiveness with moral endurance against despair.'
      }
    ],
    critiques: [
      {
        tradition: 'Corporate & Neoliberal Backlash (Historically Debunked)',
        critics: 'Monsanto, Velsicol Chemical Corp., Free-Market Polemicists',
        argument: 'Initially attacked Carson with gendered slurs ("hysterical spinster," "nature mystic") and later falsely blamed her for malaria deaths—claims repeatedly refuted by historians, since Carson explicitly endorsed targeted anti-malaria spraying while warning against agricultural overuse that bred DDT-resistant mosquitoes.'
      },
      {
        tradition: 'Environmental Justice & Postcolonial Ecocriticism',
        critics: 'Rob Nixon, Ramachandra Guha, Dorceta Taylor',
        argument: 'While honoring Carson’s pioneering bravery, environmental justice scholars noted that "A Fable for Tomorrow" centered an idyllic white suburban American town, requiring later ecocritics to foreground how toxic sacrifice zones disproportionately target Black, Indigenous, and Global South communities.'
      },
      {
        tradition: 'Queer Ecology & Post-Pastoral Critique',
        critics: 'Timothy Morton, Catriona Sandilands',
        argument: 'Cautioned that appealing to a lost "harmonious balance of nature" can inadvertently idealize static pastoral norms, urging ecological literature to embrace messy, uncanny, non-equilibrium entanglements.'
      }
    ],
    famousDebates:
      'When Silent Spring ran in The New Yorker in 1962, chemical giant Monsanto printed a mocking parody brochure titled "The Desolate Year" imagining famine and plagues without pesticides—igniting a historic battle between literary truth-telling and corporate PR disinformation that prefigured modern climate-change denial campaigns.',
    contemporaryRelevance:
      'Carson’s fusion of rigorous science and lyrical narrative is the direct blueprint for contemporary climate fiction ("cli-fi"), PFAS/microplastics journalism, Rob Nixon’s "slow violence," and the Blue Humanities.',
    diagnosticQuestions: [
      'Does this text treat the nonhuman environment as passive scenic wallpaper, or as an active, vulnerable web of interrelated lives?',
      'How do euphemisms, pastoral clichés, or techno-optimist metaphors conceal ecological damage or "slow violence"?',
      'What happens to narrative perspective when the story decentralizes human protagonists to track nonhuman scales of time and sensation?',
      'Where do invisible boundaries between "inside" (the human body/home) and "outside" (soil, water, air) collapse in this text?',
      'How does the work mobilize wonder, grief, or gothic estrangement to awaken ecological responsibility?'
    ]
  },

  beauvoir: {
    biography: [
      'Born into a devoutly Catholic upper-middle-class Parisian family whose fortune collapsed after World War I, Simone de Beauvoir rebelled early against bourgeois marriage expectations, studying philosophy at the Sorbonne and passing the fiercely competitive agrégation in 1929 at age twenty-one—the youngest candidate ever, placing second just behind Jean-Paul Sartre (whom the jury noted was the older repeat candidate while remarking Beauvoir was "the real philosopher").',
      'Sustaining a legendary, unconventional open intellectual partnership with Sartre while authoring celebrated existentialist novels (She Came to Stay, The Mandarins—winner of the Prix Goncourt), memoirs, and philosophical treatises (The Ethics of Ambiguity), Beauvoir transformed the twentieth century in 1949 with The Second Sex—a staggering two-volume synthesis of biology, psychoanalysis, Marxism, history, literature, and lived phenomenology.',
      'Vilified by conservative critics and placed on the Vatican’s Index of Forbidden Books, The Second Sex catalyzed global second-wave feminism; in her later decades Beauvoir became a fierce activist for Algerian independence, reproductive rights (authoring the 1971 "Manifesto of the 343"), and elder dignity (The Coming of Age) before her death in Paris in 1986.'
    ],
    chronology: [
      { year: '1908', event: 'Born in Paris; passes philosophy agrégation at twenty-one (1929), forging lifelong pact with Sartre.' },
      { year: '1943–1945', event: 'Publishes philosophical novel She Came to Stay (1943) and co-founds Les Temps Modernes (1945).' },
      { year: '1947', event: 'Publishes The Ethics of Ambiguity, developing situated existential ethics of mutual freedom.' },
      { year: '1949', event: 'Publishes The Second Sex (Le Deuxième Sexe): "One is not born, but rather becomes, a woman."' },
      { year: '1954–1958', event: 'Wins Prix Goncourt for The Mandarins (1954); begins acclaimed four-volume autobiography Memoirs of a Dutiful Daughter.' },
      { year: '1970–1986', event: 'Publishes The Coming of Age (1970); champions French feminist liberation movement; dies in Paris (1986).' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Drawing on Hegel’s master-slave dialectic and existential phenomenology, Beauvoir shows that patriarchy splits humanity into the universal male Subject (associated with active "Transcendence") and Woman cast as the absolute, inessential "Other" (trapped in repetitive bodily "Immanence").',
      epistemologyAndTruth:
        'Gender is not biological destiny ("anatomy is not destiny") nor eternal metaphysical essence: it is a historical, cultural, and phenomenological process of "becoming" sustained by myth, law, and literature.',
      languageAndForm:
        'Literature is one of the primary engines fabricating "the Myth of the Eternal Feminine"—turning living women into contradictory male projections (Virgin/Whore, Muse/Monster, Nature/Sphinx) while blocking women’s own narrative transcendence.',
      ethicsAndPolitics:
        'Unlike early Sartre’s hyper-individualistic freedom, Beauvoir’s Ethics of Ambiguity insists that freedom is situated and reciprocal: "To will oneself free is also to will others free"—making feminist, anti-colonial, and economic emancipation inseparable.'
    },
    extendedLiteraryTheory: [
      'Simone de Beauvoir effectively invented modern feminist literary criticism twenty years before its academic institutionalization. In Volume I, Part 3 of The Second Sex ("Myths"), she dedicates five dazzling, surgically sharp critical chapters to reading five towering male authors—Henry de Montherlant, D. H. Lawrence, Paul Claudel, André Breton, and Stendhal—as diagnostic mirrors of patriarchal fantasy.',
      'Beauvoir exposes what she calls "the Myth of Woman": because men cannot reconcile their dread of mortality and flesh with their craving for absolute validation, male literature projects every contradiction onto Woman—simultaneously Angel and Demon, passive Earth and devouring Praying Mantis, silent Muse and treacherous Delilah. Even progressive Surrealist André Breton (celebrating Nadja as mystical inspiration) traps woman in the role of poetic mirror for male genius rather than autonomous creator. Only Stendhal earns Beauvoir’s praise for depicting women as free, flawed, unpredictable subjects.',
      'Crucially, Beauvoir also advanced a sophisticated theory of "the metaphysical novel" (in "Literature and Metaphysics," 1946): fiction is not a dressed-up illustration of pre-written philosophical theses, but an irreducibly ambiguous experimental theater where concrete, embodied human situations unfold in real time.'
    ],
    caseStudy: {
      textTitle: 'The Myth of Woman in D. H. Lawrence, André Breton & Stendhal',
      authorAndContext: 'The Second Sex (1949), Vol. I, Part 3 ("Myths")',
      thesis:
        'Reading five canonical male writers side by side, Beauvoir proves that literary "idealization" of women (as Goddess, Nature, or Muse) is just as oppressive as overt misogyny—both strip women of subjective transcendence.',
      closeReading: [
        'Dissecting D. H. Lawrence’s novels, Beauvoir shows that despite his rhetoric of cosmic sexual liberation, he always demands that women surrender active ego to become dark, submissive vessels affirming masculine vitality.',
        'Turning to André Breton’s Nadja, Beauvoir exposes the subtle trap of Romantic/Surrealist worship: elevating a real, suffering woman into an enigmatic poetic muse ("Poetry itself") denies her an ordinary, sovereign destiny of her own.',
        'By contrast, in Stendhal’s The Charterhouse of Parma and The Red and the Black (Gina Sanseverina, Mathilde de la Mole), Beauvoir highlights a rare literary breakthrough: women depicted not as mysterious mirrors or archetypes, but as passionate, politically astute, historically constrained fellow human beings.'
      ],
      takeaway:
        'Reading with Beauvoir tests every female character—and every "Othered" figure—against one piercing question: does the text grant her active transcendence as a Subject, or freeze her into a mythic mirror for someone else’s self-discovery?'
    },
    extendedConcepts: [
      {
        term: '"One Is Not Born, Rather Becomes, a Woman"',
        origin: 'The Second Sex (1949), Vol. II, Opening Sentence',
        definition: 'The foundational separation of biological sex from socially, linguistically, and culturally constructed gender—showing femininity is produced through upbringing, myth, and material constraint.',
        philosophicalStakes: 'Became the single most transformative sentence of modern gender theory, launching Judith Butler’s performativity and decades of feminist scholarship.',
        textualExample: 'Tracking how coming-of-age novels train boys toward open world-conquest (transcendence) while training girls toward waiting, ornament, and pleasing (immanence).'
      },
      {
        term: 'Woman as the Absolute Other',
        origin: 'The Second Sex (1949), Introduction',
        definition: 'Whereas reciprocal human encounters normally alternate who is Subject and who is Object, patriarchy establishes Man as the neutral universal Subject ("the One") and fixes Woman permanently as the derivative "Other."',
        philosophicalStakes: 'Fused Hegel and Sartre into a structural critique of domination later adapted by Edward Said (Orientalism) and disability/race theorists.',
        textualExample: 'The linguistic asymmetry where "man" means all humanity while "woman" marks a special, deviation-defined subset.'
      },
      {
        term: 'Immanence vs. Transcendence',
        origin: 'The Second Sex (1949) & The Ethics of Ambiguity (1947)',
        definition: 'Transcendence is active creative projection into an open future (art, politics, discovery); immanence is confinement to repetitive biological maintenance and passive existence without self-authored projects.',
        philosophicalStakes: 'Explains why domestic confinement, lack of financial autonomy, and exclusion from authorship are ontological harms—not mere personal inconveniences.',
        textualExample: 'Charlotte Perkins Gilman’s "The Yellow Wallpaper" dramatizing forced domestic immanence driving a creative woman into hallucination.'
      },
      {
        term: 'The Myth of the Eternal Feminine',
        origin: 'The Second Sex (1949), Vol. I, Part 3',
        definition: 'The vast literary and cultural archive of contradictory archetypes (Muse, Mother Earth, Femme Fatale, Virgin) invented by men to project their own fears of death, flesh, and freedom onto women.',
        philosophicalStakes: 'Exposes why flattering literary pedestals ("angel in the house," "enigmatic muse") imprison women just as tightly as misogynist caricatures.',
        textualExample: 'Poe’s famous claim that "the death of a beautiful woman is unquestionably the most poetical topic in the world"—silencing the woman so the male poet can sing.'
      }
    ],
    annotatedWorks: [
      {
        title: 'The Second Sex (Le Deuxième Sexe)',
        year: '1949 (first full unabridged Eng. 2009)',
        genreAndContext: 'Monumental two-volume philosophical, historical, literary, and phenomenological anatomy of women’s oppression.',
        centralArgument: 'Woman’s subordination is neither natural nor divinely ordained; civilization produces Woman as Man’s perpetual Other, requiring economic, legal, sexual, and cultural transformation to achieve reciprocal human freedom.',
        keyChaptersOrMoves: 'Vol. I: Facts and Myths (Biology, Psychoanalysis, Historical Materialism, History, Five Literary Myths); Vol. II: Lived Experience (Childhood, Girlhood, Marriage, Motherhood, The Independent Woman).',
        lastingLegacy: 'Arguably the most influential feminist book of the twentieth century—directly inspiring Kate Millett, Shulamith Firestone, Monique Wittig, Luce Irigaray, and Judith Butler.'
      },
      {
        title: 'The Ethics of Ambiguity (Pour une morale de l’ambiguïté)',
        year: '1947',
        genreAndContext: 'Incisive treatise answering critics who claimed existentialism had no ethics.',
        centralArgument: 'Human existence is irreducibly ambiguous—simultaneously free subject and vulnerable embodied object; authentic freedom requires actively fighting oppression so all others can exercise situated freedom.',
        keyChaptersOrMoves: 'Critique of the "serious man," "sub-man," "nihilist," and "adventurer"; analysis of situated oppression; and reciprocal freedom.',
        lastingLegacy: 'Reclaimed as a major original ethical system distinct from Sartre’s early existentialism.'
      },
      {
        title: 'She Came to Stay (1943) & The Mandarins (1954)',
        year: '1943 / 1954',
        genreAndContext: 'Philosophical novels exploring the terror of the Other’s consciousness and postwar intellectual politics.',
        centralArgument: 'Fictional narrative reveals the lived emotional fractures of freedom, jealousy, aging, and political compromise that abstract philosophical treatises smooth over.',
        keyChaptersOrMoves: 'Epigraph from Hegel ("Each consciousness pursues the death of the other") in She Came to Stay; postwar Cold War disillusionment in The Mandarins.',
        lastingLegacy: 'Masterworks of French existential fiction and models of Beauvoir’s theory of the "metaphysical novel."'
      }
    ],
    primaryPassages: [
      {
        quote: 'One is not born, but rather becomes, a woman.',
        source: 'The Second Sex (1949), Vol. II, Ch. 1',
        commentary: 'Laid the conceptual cornerstone of modern gender studies, distinguishing biological fact from social, narrative, and existential production.'
      },
      {
        quote: 'Representation of the world, like the world itself, is the work of men; they describe it from their own point of view, which they confuse with absolute truth.',
        source: 'The Second Sex (1949), Vol. I, Part 3 ("Myths")',
        commentary: 'Unmasks patriarchal "objectivity" in literature, history, and philosophy as a disguised gendered perspective.'
      },
      {
        quote: 'To make oneself free is also to will others free.',
        source: 'The Ethics of Ambiguity (1947)',
        commentary: 'Anchors existential ethics in concrete solidarity rather than solitary egoism.'
      }
    ],
    critiques: [
      {
        tradition: 'Difference Feminism & Maternal Ethics',
        critics: 'Luce Irigaray, Julia Kristeva, Carol Gilligan',
        argument: 'Critiqued Beauvoir for adopting masculine Sartrean disdain toward female embodiment, pregnancy, and care work ("immanence"), arguing women’s bodily specificity should be revalued rather than transcended.'
      },
      {
        tradition: 'Black & Intersectional Feminism',
        critics: 'bell hooks, Audre Lorde, Kathryn Sophia Belle',
        argument: 'Showed that Beauvoir’s analogies comparing white French women’s subordination to Black slavery risked erasing the distinct realities of Black women who face intersecting racial and gender domination simultaneously.'
      },
      {
        tradition: 'Translation & Reception History',
        critics: 'Margaret Simons, Toril Moi',
        argument: 'Uncovered how Howard Parshley’s heavily abridged 1953 English translation cut over 15% of The Second Sex and mistranslated key Hegelian/phenomenological terms—distorting Anglophone readings of Beauvoir’s philosophy until the 2009 restoration.'
      }
    ],
    famousDebates:
      'For decades historians mistakenly treated Beauvoir as "merely Sartre’s disciple," until scholars like Margaret Simons, Michèle Le Dœuff, and Kate Kirkpatrick proved from early diaries and letters that Beauvoir originated key insights on situated freedom, embodiment, and the problem of the Other before Sartre’s Being and Nothingness—triggering a major re-evaluation of twentieth-century philosophy’s canon.',
    contemporaryRelevance:
      'Beauvoir’s anatomy of the "Myth of Woman," her concept of situated freedom, and her late masterpiece The Coming of Age (on society’s erasure of elderly people) speak directly to modern gender performativity, media representation analysis, care-economy debates, and trans/queer theories of "becoming."',
    diagnosticQuestions: [
      'How does this text construct "Woman" (or another marginalized group) as an absolute Other mirroring the protagonist’s anxieties or desires?',
      'Which characters are granted active "transcendence" (open future projects), and which are confined to repetitive "immanence"?',
      'What versions of the "Myth of the Eternal Feminine" (Muse, Angel, Monster, Earth) appear—even disguised inside flattering praise?',
      'Where does the narrative confuse a specific masculine, colonial, or elite viewpoint with "neutral universal truth"?',
      'How does the story register the concrete material and social barriers shaping a character’s freedom to "become"?'
    ]
  },

  mcluhan: {
    biography: [
      'Born in Edmonton, Alberta and raised in Winnipeg, Herbert Marshall McLuhan trained originally in English literature at the University of Manitoba and Cambridge University—where he studied New Critical close reading under I. A. Richards and F. R. Leavis, wrote his doctoral dissertation on Thomas Nashe and the classical rhetorical Trivium, and converted to Catholicism.',
      'Teaching at the University of Toronto’s St. Michael’s College—where he absorbed economic historian Harold Innis’s insights on communication empires and co-founded the Explorations seminar—McLuhan startled traditional English departments by applying Joycean close reading to car advertisements, comic strips, radio, and television in The Mechanical Bride (1951), The Gutenberg Galaxy (1962), and Understanding Media (1964).',
      'Vaulted into dazzling 1960s pop-culture stardom—appearing in Playboy, inspiring Andy Warhol and David Cronenberg, and delivering his famous cameo line in Woody Allen’s Annie Hall ("You know nothing of my work!")—McLuhan predicted the "Global Village," hypertext, and the psychic upheaval of electronic networks decades before the World Wide Web existed.'
    ],
    chronology: [
      { year: '1911', event: 'Born in Edmonton, Alberta; earns PhD at Cambridge University (1943) on Renaissance rhetoric and Thomas Nashe.' },
      { year: '1951', event: 'Publishes The Mechanical Bride: Folklore of Industrial Man, applying literary close reading to modern advertising.' },
      { year: '1953–1959', event: 'Co-edits avant-garde media journal Explorations in Toronto with anthropologist Edmund Carpenter.' },
      { year: '1962', event: 'Publishes The Gutenberg Galaxy, tracing how movable print created linear thought, nationalism, and the modern ego.' },
      { year: '1964', event: 'Publishes Understanding Media: The Extensions of Man, coining "the medium is the message" and "hot vs. cool media."' },
      { year: '1967 / 1980', event: 'Publishes graphic-design manifesto The Medium Is the Massage with Quentin Fiore; dies in Toronto in December 1980.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Technologies and media are not passive neutral pipes carrying information; they are "extensions of man"—prosthetic amplifications of human eyes, ears, skin, and nervous systems that restructure our sensory ratios and build whole invisible perceptual environments.',
      epistemologyAndTruth:
        'Just as fish do not notice water, humans remain hypnotized ("Narcissus narcosis") by the dominant media environment they swim in—until a new medium arrives or an avant-garde artist builds an "anti-environment" that makes the old medium visible.',
      languageAndForm:
        'Every medium’s true "message" is not its surface plot or opinion ("content"), but the deep shift in scale, pace, and human association it introduces—with phonetic alphabet and Gutenberg print fostering linear privacy while electronic media restore simultaneous acoustic tribalism.',
      ethicsAndPolitics:
        'Because new media silently rewire collective perception, the artist acts as "the antennae of the race" (quoting Ezra Pound): an early-warning radar system training society to survive technological shocks without sleepwalking into numbness.'
    },
    extendedLiteraryTheory: [
      'McLuhan executed a dazzling Copernican revolution inside literary studies: he took the meticulous close-reading skills he learned from Cambridge New Criticism (Richards, Leavis) and James Joyce’s Finnegans Wake, and aimed them not just at poems, but at the material technologies of reading itself. In The Gutenberg Galaxy (1962), he argues that the printing press did far more than multiply copies of Shakespeare—its uniform, repeatable, silent, left-to-right lines invented linear causality, fixed perspective, silent private interiority, standardized national languages, and the modern isolated "author."',
      'His famous aphorism—"the medium is the message"—explodes content-obsessed literary criticism. Worrying only about whether a television show or novel has a "good" or "bad" moral message is like a watchdog distracted by the juicy piece of meat a burglar tosses it: the real transformation happens structurally in how the medium itself re-tunes our nervous system. Crucially, "the content of any medium is always another medium" (the content of writing is speech; print’s content is writing; film’s content is the novel; the internet’s content is all prior media).',
      'McLuhan’s distinction between "Hot Media" (high-definition, data-dense, low-participation—like print, radio, photographs, cinema) and "Cool Media" (low-definition, mosaic, requiring high audience participation to fill in the gaps—like comics, telephone, early TV, and interactive hypermedia) directly anticipated digital humanities, hypertext theory, and N. Katherine Hayles’s media-specific analysis.'
    ],
    caseStudy: {
      textTitle: 'Shakespeare’s King Lear & James Joyce’s Finnegans Wake',
      authorAndContext: 'The Gutenberg Galaxy (1962) & Understanding Media (1964)',
      thesis:
        'McLuhan reads King Lear’s opening map-division and Joyce’s punning "acoustic" Finnegans Wake as seismographs registering two epochal media earthquakes: the arrival of print fragmentation and the return of electronic simultaneity.',
      closeReading: [
        'In the opening chapter of The Gutenberg Galaxy, McLuhan reads King Lear’s fatal act of dividing his kingdom on a flat geometric map as a tragic allegory of Renaissance print-culture detachment: replacing holistic feudal interdependence with abstract, sliced-up visual space and individualist ambition (Edmund).',
        'Turning to Edgar guiding blind Gloucester on "Dover Cliff," McLuhan hears Shakespeare dramatizing the disorientation of a culture detaching visual perspective from tactile bodily reality.',
        'For McLuhan, James Joyce’s Finnegans Wake—a swirling, polyphonic dream-mosaic of puns, radio static, thunderclaps, and global languages—was the supreme prophecy of the electronic age: shattering linear print columns to capture the simultaneous "all-at-onceness" of the Global Village.'
      ],
      takeaway:
        'Reading with McLuhan looks past the plot summary to inspect the medium’s hidden architecture—asking how print pages, screens, feeds, or voice re-wire attention, memory, and community.'
    },
    extendedConcepts: [
      {
        term: 'The Medium Is the Message (and "Massage")',
        origin: 'Understanding Media (1964) & The Medium Is the Massage (1967)',
        definition: 'A medium’s deepest cultural impact lies not in its overt subject matter, but in how its structural form alters human scale, pace, sensory balance, and social organization ("massaging" our sensorium).',
        philosophicalStakes: 'Launched modern Media Ecology and shifted criticism from ideology-only content analysis to material platform analysis.',
        textualExample: 'Whether you post poetry or rage on an infinite-scroll algorithmic feed, the platform’s dopamine-loop speed shapes public consciousness far more than any individual post.'
      },
      {
        term: 'Hot vs. Cool Media',
        origin: 'Understanding Media (1964), Ch. 2',
        definition: 'Hot media extend one single sense in "high definition" filled with data (leaving little for the audience to complete: print, radio, film); Cool media offer low definition demanding active participant fill-in (speech, comics, seminars, interactive games).',
        philosophicalStakes: 'Explains why shifting a genre from a hot medium to a cool medium (or vice versa) radically transforms audience involvement and political charisma.',
        textualExample: 'Minimalist poetry or graphic novels whose gutter-blanks force readers to co-create meaning interactively.'
      },
      {
        term: 'The Global Village & Acoustic Space',
        origin: 'The Gutenberg Galaxy (1962) & Understanding Media (1964)',
        definition: 'Electronic instantaneity collapses print’s linear distances, re-tribalizing humanity into a resonant, hyper-involved "Global Village"—not a peaceful utopia, McLuhan warned, but a tense, rumor-charged arena of heightened tribal friction.',
        philosophicalStakes: 'Uncannily prophesied viral social media, global cultural polarization, and digital cancel/shame dynamics.',
        textualExample: 'Contemporary novels structured like simultaneous polyphonic chatrooms and real-time global feeds rather than sequential diaries.'
      },
      {
        term: 'Tetrad of Media Effects (Laws of Media)',
        origin: 'Laws of Media (1988, with Eric McLuhan)',
        definition: 'Four diagnostic questions for every technology or literary form: What does it Enhance? What does it Obsolesce? What older form does it Retrieve? And when pushed to extreme, what does it Reverse into?',
        philosophicalStakes: 'Offers an unmatched analytical workshop for examining any cultural medium—from the printed novel to generative AI.',
        textualExample: 'The smartphone Enhances instant connection, Obsolesces spatial solitude, Retrieves tribal oral gossip, and Reverses into chronic loneliness and surveillance.'
      }
    ],
    annotatedWorks: [
      {
        title: 'The Gutenberg Galaxy: The Making of Typographic Man',
        year: '1962',
        genreAndContext: 'Mosaic-structured cultural history tracing human consciousness from oral tribe to movable type to electric circuitry.',
        centralArgument: 'Phonetic literacy and Gutenberg’s printing press re-engineered the Western sensorium around isolated visual linearity—producing nationalism, industrial assembly lines, and detached objectivity.',
        keyChaptersOrMoves: 'King Lear’s map, oral vs. typographic memory, non-linear "mosaic" essay form, and the dawn of the "Global Village."',
        lastingLegacy: 'Foundation of book history, media archaeology, and digital humanities.'
      },
      {
        title: 'Understanding Media: The Extensions of Man',
        year: '1964',
        genreAndContext: 'Landmark manifesto analyzing twenty-six media—from speech, roads, and money to clocks, comics, movies, TV, and automation.',
        centralArgument: 'Every human artifact is a bodily extension whose true message is its restructuring of human perception and society; ignoring media form induces "Narcissus narcosis" (numbness).',
        keyChaptersOrMoves: '"The Medium Is the Message," "Media Hot and Cold," "The Gadget Lover: Narcissus as Narcosis," and dazzling micro-chapters on print, telegraph, photography, and television.',
        lastingLegacy: 'Bible of modern media theory, directly shaping Jean Baudrillard, Friedrich Kittler, Neil Postman, and N. Katherine Hayles.'
      },
      {
        title: 'The Mechanical Bride & The Medium Is the Massage',
        year: '1951 / 1967',
        genreAndContext: 'Two audacious visual-verbal experimental books applying literary irony to consumer ads and graphic typography.',
        centralArgument: 'Popular advertisements, headlines, and typographic layouts operate as modern folklore engineering collective desires—and require avant-garde artistic "probes" to break their spell.',
        keyChaptersOrMoves: 'Witty close readings of 1950s car/corset ads in Mechanical Bride; radical collage typography with designer Quentin Fiore in Massage.',
        lastingLegacy: 'Pioneered visual cultural studies (alongside Roland Barthes’s Mythologies) and experimental book design.'
      }
    ],
    primaryPassages: [
      {
        quote: 'The medium is the message. This is merely to say that the personal and social consequences of any medium... result from the new scale that is introduced into our affairs.',
        source: 'Understanding Media (1964), Ch. 1',
        commentary: 'Redirects critical intelligence from surface moralizing to structural technological form.'
      },
      {
        quote: 'We shape our tools, and thereafter our tools shape us.',
        source: 'Formulated in McLuhan’s circle (John Culkin summarizing McLuhan, 1967)',
        commentary: 'Crisply distills McLuhan’s feedback loop between human invention and cognitive transformation.'
      },
      {
        quote: 'We look at the present through a rear-view mirror. We march backwards into the future.',
        source: 'The Medium Is the Massage (1967)',
        commentary: 'Explains why every new medium first imitates the older medium it is destroying—like early films mimicking stage plays or e-books mimicking printed pages.'
      }
    ],
    critiques: [
      {
        tradition: 'Cultural Materialism & Marxism',
        critics: 'Raymond Williams, Jonathan Sterne, Vincent Mosco',
        argument: 'In Television: Technology and Cultural Form (1974), Raymond Williams famously charged McLuhan with "technological determinism"—treating media as autonomous magical forces while ignoring corporate ownership, state power, class struggle, and concrete human agency.'
      },
      {
        tradition: 'Empirical Media Sociology & Rigor',
        critics: 'Umberto Eco, Dwight Macdonald, Christopher Ricks',
        argument: 'Critiqued McLuhan’s playful, contradictory "probes," loose historical generalizations, and slippery "hot vs. cool" classifications as poetic provocation masquerading as science.'
      },
      {
        tradition: 'Postcolonial & Feminist Media Studies',
        critics: 'Lisa Nakamura, Wendy Hui Kyong Chun',
        argument: 'Pointed out that McLuhan’s romanticized tropes of "tribal" Africa vs. "literate" Europe leaned on colonial anthropology, and that digital "global villages" reproduce racialized and gendered power hierarchies.'
      }
    ],
    famousDebates:
      'Raymond Williams vs. Marshall McLuhan stands as the foundational debate of modern media studies: does technology itself structurally determine consciousness ("the medium is the message," McLuhan), or do specific economic, political, and social intentions shape how technologies are built and used ("cultural materialism," Williams)?',
    contemporaryRelevance:
      'In the era of smartphones, TikTok feeds, VR, and AI chatbots, McLuhan reads like a prophet from the future: his "Global Village" explains tribal online polarization, his "Narcissus narcosis" diagnoses algorithmic numbness, and his Tetrad remains the sharpest classroom tool for auditing emerging platforms.',
    diagnosticQuestions: [
      'How does the physical or digital medium carrying this text (manuscript, printed codex, serial magazine, screen, hypertext) shape its narrative form and tempo?',
      'Where does the text look at a new media upheaval through a "rear-view mirror" using older metaphors?',
      'Is this work structured as a "Hot" medium (immersive, data-saturated) or a "Cool" medium (fragmented, mosaic, demanding active reader assembly)?',
      'Applying McLuhan’s Tetrad to the dominant technology inside this story: what does it Enhance, Obsolesce, Retrieve, and Reverse into?',
      'How does the artwork act as an "anti-environment" making our own invisible media habits suddenly strange and visible?'
    ]
  },

  frye: {
    biography: [
      'Born in Sherbrooke, Quebec and raised in Moncton, New Brunswick in a devout Methodist household—where he won national typing championships and absorbed the King James Bible from cover to cover—Northrop Frye studied philosophy and English at Victoria College, University of Toronto, was ordained as a United Church minister, and completed graduate studies at Merton College, Oxford.',
      'In 1947 Frye electrified literary studies with Fearful Symmetry, a dazzling decoding of William Blake’s notoriously difficult prophetic books that proved Blake was neither mad nor obscure, but the architect of a unified symbolic mythology. Ten years later, Frye published Anatomy of Criticism (1957), launching a breathtaking systematic science of literature that dominated North American criticism for two decades.',
      'Spending his entire illustrious career teaching at Victoria College in Toronto—where he mentored Margaret Atwood and shaped Canadian literary identity while refusing lucrative Harvard and Yale offers—Frye crowned his work with massive studies of Shakespeare and the Bible (The Great Code, Words with Power), dying in 1991 as one of the twentieth century’s supreme visionary critics.'
    ],
    chronology: [
      { year: '1912', event: 'Born in Sherbrooke, Quebec; raised in Moncton, New Brunswick; attends University of Toronto (1929).' },
      { year: '1936–1939', event: 'Ordained as United Church minister; studies at Merton College, Oxford; joins Victoria College faculty.' },
      { year: '1947', event: 'Publishes Fearful Symmetry, revolutionizing William Blake scholarship and modern myth criticism.' },
      { year: '1957', event: 'Publishes Anatomy of Criticism: Four Essays, mapping all literature into modes, symbols, myths, and genres.' },
      { year: '1963–1971', event: 'Publishes The Educated Imagination (1963) and The Bush Garden (1971, shaping Canadian literary theory).' },
      { year: '1982–1991', event: 'Publishes The Great Code (1982) and Words with Power (1990) on the Bible and literature; dies in Toronto (1991).' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Literature is not a piecemeal imitation of scattered external facts; it is an autonomous, interconnected "order of words"—a vast human imaginative universe mirroring our collective desires, nightmares, and mythic cycles.',
      epistemologyAndTruth:
        'Literary criticism must cease being whimsical "taste-trading" (stock-market rankings of favorite authors) or subordinate gossip (biography/history) and become a genuine, progressive, coherent discipline discovering the recurring structural principles of literature itself.',
      languageAndForm:
        'Every literary work participates in deep recurring conventions—archetypes, seasonal mythoi (Comedy, Romance, Tragedy, Irony/Satire), and five historical hero-modes—which descend through "displacement" from pure myth into modern realism.',
      ethicsAndPolitics:
        'In The Educated Imagination, Frye argues literature is the indispensable gymnasium of human freedom: by showing us what humanity can imagine beyond present tyranny or dreary habit, literature keeps visionary hope alive.'
    },
    extendedLiteraryTheory: [
      'Northrop Frye stood at the grand hinge between New Criticism and French Structuralism, building the most comprehensive architectural map of literature since Aristotle’s Poetics. Where New Critics zoomed into isolated single lyrics like jewelers with magnifying glasses, Frye stepped back like an astronomer: just as you must step back from a Pointillist painting to see the figure, stepping back from individual books reveals that all literature forms one giant, interconnected mythic cosmos.',
      'In Anatomy of Criticism (1957), Frye organizes literature across four sweeping essays: (1) Historical Modes—tracking heroes from divine Myth and supernatural Romance down to High Mimetic tragedy, Low Mimetic realism, and Ironic anti-heroes (which then loop back into myth, as in Joyce’s Finnegans Wake); (2) Ethical Symbols—spanning literal, formal, archetypal, and "anagogic" (cosmic) phases; (3) Archetypal Mythoi—mapping Comedy (Spring), Romance (Summer), Tragedy (Autumn), and Irony/Satire (Winter) onto the turning solar year; and (4) Rhetorical Genres (epos, prose fiction, drama, lyric).',
      'Crucially, Frye’s concept of "displacement" explains how ancient myths survive inside gritty modern realism: a realist novelist cannot put a fire-breathing dragon in Victorian London, so the dragon is "displaced" into a ruthless industrial financier or corrupt law court—proving that realism and myth are opposite ends of a single imaginative spectrum.'
    ],
    caseStudy: {
      textTitle: 'Shakespeare’s Green World Comedies & The Cycle of Four Mythoi',
      authorAndContext: 'Anatomy of Criticism (1957), Essay 3 ("Archetypal Criticism: Theory of Myths") & A Natural Perspective',
      thesis:
        'Frye demonstrates that Shakespearean romantic comedy and modern novels alike follow deep seasonal, ritual, and archetypal rhythms—moving from blocking tyranny through a redemptive "Green World" toward renewed community.',
      closeReading: [
        'In A Midsummer Night’s Dream and As You Like It, Frye maps his iconic "Green World" structure: young lovers flee a harsh, law-bound winter court (blocking fathers, arbitrary edicts) into a dreamlike forest where identities scramble, illusions dissolve, and new festive society is reborn.',
        'At the level of the Four Mythoi, Frye connects Comedy (Spring: birth, reconciliation, wedding feast) to Romance (Summer: heroic quest, dragon-slaying), Tragedy (Autumn: hubris, sacrifice, isolation), and Irony/Satire (Winter: bondage, parody, Kafkaesque absurdity).',
        'Even in ultra-realistic fiction like Dickens’s Bleak House or Joyce’s Ulysses, Frye uncovers "displaced" mythic architecture: the labyrinthine Chancery court acts as a modern Minotaur’s maze, and Leopold Bloom’s single day in Dublin quietly replays Homer’s Odyssey in low-mimetic ironic key.'
      ],
      takeaway:
        'Reading with Frye zooms out from solitary micro-details to ask where a story sits in the grand seasonal wheel of archetypes, modes, and displaced myths connecting literature across millennia.'
    },
    extendedConcepts: [
      {
        term: 'The Four Seasonal Mythoi',
        origin: 'Anatomy of Criticism (1957), Essay 3',
        definition: 'The four master narrative archetypes cycling like the seasons: Spring/Comedy (integration & rebirth), Summer/Romance (quest & triumph), Autumn/Tragedy (fall & catastrophe), and Winter/Irony-Satire (bondage & disillusionment).',
        philosophicalStakes: 'Directly inspired Hayden White’s Metahistory (proving historians emplot history using Frye’s exact four mythoi) and Fredric Jameson’s Political Unconscious.',
        textualExample: 'The Great Gatsby moving tragically from Summer Romance (Gatsby’s green-light quest) into Autumnal Tragedy and Winter Irony.'
      },
      {
        term: 'Five Fictional Modes (Myth to Irony)',
        origin: 'Anatomy of Criticism (1957), Essay 1',
        definition: 'Classifies fictions by the hero’s power of action relative to us and natural law: Myth (divine), Romance (superior in degree), High Mimetic (tragic leader), Low Mimetic (ordinary equal), and Ironic (inferior in power or freedom).',
        philosophicalStakes: 'Maps two thousand years of Western narrative evolution without relying on crude notions of artistic "progress."',
        textualExample: 'Tracing heroes from Odysseus (Myth/Romance) to King Lear (High Mimetic) to Emma Bovary (Low Mimetic) to Gregor Samsa (Ironic).'
      },
      {
        term: 'Displacement',
        origin: 'Anatomy of Criticism (1957), Essay 3',
        definition: 'The technique by which realistic authors adapt stark, miraculous mythic patterns (resurrection, dragon-slaying, underworld descent) into socially plausible, everyday plots and symbols.',
        philosophicalStakes: 'Bridges myth criticism and realism, demonstrating that modern realistic novels remain secretly fueled by ancient narrative energies.',
        textualExample: 'A hardboiled detective descending into a corrupt city’s neon underbelly as a displaced Orphic descent into Hades.'
      },
      {
        term: 'Centripetal vs. Centrifugal Reading & The Great Code',
        origin: 'Anatomy of Criticism (1957) & The Great Code (1982)',
        definition: 'Reading moves both outward ("centrifugal," referencing external world facts) and inward ("centripetal," weaving verbal patterns inside the text and the wider mythological canon anchored in the West by the Bible).',
        philosophicalStakes: 'Defends literature’s autonomous structural coherence while illuminating how shared mythological grammars generate intertextual resonance.',
        textualExample: 'Hearing apocalyptic, Edenic, and Exodus resonances rippling through Toni Morrison’s Song of Solomon or Cormac McCarthy’s The Road.'
      }
    ],
    annotatedWorks: [
      {
        title: 'Anatomy of Criticism: Four Essays',
        year: '1957',
        genreAndContext: 'Monumental taxonomic synthesis attempting a unified Poetics for all of world literature.',
        centralArgument: 'Criticism can become an autonomous, systematic body of knowledge by mapping literature’s recurring historical modes, ethical symbols, seasonal archetypes, and rhetorical genres.',
        keyChaptersOrMoves: 'Polemical Introduction (against value-judgment elitism), Historical Criticism (Five Modes), Ethical Criticism (Symbols), Archetypal Criticism (Four Mythoi), Rhetorical Criticism (Genres).',
        lastingLegacy: 'One of the most influential works of 20th-century literary theory—bridging New Criticism, Structuralism, Hayden White, and Fredric Jameson.'
      },
      {
        title: 'Fearful Symmetry: A Study of William Blake',
        year: '1947',
        genreAndContext: 'Breakthrough debut decoding Blake’s entire poetic and prophetic mythology.',
        centralArgument: 'Blake was not an eccentric mystic but a rigorous visionary artist whose poetry reveals the imaginative grammar underlying all Western literature.',
        keyChaptersOrMoves: 'Decoding Orc, Urizen, Los, and Albion; dismantling Lockean empiricism; establishing the archetype of the human imagination.',
        lastingLegacy: 'Single-handedly elevated William Blake into the front rank of canonical English poets and launched Frye’s archetypal project.'
      },
      {
        title: 'The Great Code: The Bible and Literature',
        year: '1982',
        genreAndContext: 'Culmination of Frye’s decades of Toronto lectures on the Bible’s structural imprint on Western art.',
        centralArgument: 'Read imaginatively rather than as literal journalism or dogma, the Bible forms the "great code of art" (Blake’s phrase)—an overarching U-shaped comic myth of creation, fall, exile, and restoration.',
        keyChaptersOrMoves: 'Language phases (metaphorical, metonymic, descriptive), typology, imagery of garden/desert/city, and the U-shaped biblical narrative arc.',
        lastingLegacy: 'Foundational text for literary biblical studies and intertextual myth criticism.'
      }
    ],
    primaryPassages: [
      {
        quote: 'Poetry can only be made out of other poems; novels out of other novels.',
        source: 'Anatomy of Criticism (1957), Essay 2',
        commentary: 'Famous anti-mimetic axiom: literature’s deepest lineage is structural and intertextual—drawn from the living archive of prior literary forms.'
      },
      {
        quote: 'Literature is not a piled aggregate of "works," but an order of words.',
        source: 'Anatomy of Criticism (1957), Polemical Introduction',
        commentary: 'Defines Frye’s synoptic vision: every new text subtly reshapes the constellation of all texts before and after it.'
      },
      {
        quote: 'The fundamental job of the imagination in ordinary life, then, is to produce, out of the society we have to live in, a vision of the society we want to live in.',
        source: 'The Educated Imagination (1963)',
        commentary: 'Reveals the deeply utopian, democratic heart beating beneath Frye’s seemingly cool taxonomic diagrams.'
      }
    ],
    critiques: [
      {
        tradition: 'Deconstruction & Poststructuralism',
        critics: 'Frank Lentricchia, Jacques Derrida (indirectly), Paul de Man',
        argument: 'Attacked Frye’s grand symmetrical mandala of modes and seasons as an ahistorical, totalizing "order of words" that smooths over linguistic aporias, textual ruptures, and radical singularities.'
      },
      {
        tradition: 'Marxist, Feminist & Postcolonial Criticism',
        critics: 'Terry Eagleton, Fredric Jameson (critical appropriation), Feminist Critics',
        argument: 'Charged that Frye’s self-contained mythic cosmos brackets out class violence, colonial empire, gender hierarchy, and material production—and centered an overwhelmingly white, Christian-Western canon ("The Great Code").'
      },
      {
        tradition: 'Structuralist Narratology',
        critics: 'Tzvetan Todorov',
        argument: 'In The Fantastic (1970), Todorov praised Frye’s scientific ambition while critiquing his categories as intuitive, uneven, and overly tied to seasonal metaphors rather than rigorous linguistic laws.'
      }
    ],
    famousDebates:
      'In The Political Unconscious (1981), Marxist theorist Fredric Jameson staged a brilliant critical rescue of Northrop Frye—arguing that Frye’s "anagogic" dream of a unified human community should be turned inside out from mystical idealism into a political allegory of collective class emancipation.',
    contemporaryRelevance:
      'Frye’s Four Mythoi, hero modes, and concept of "displacement" remain foundational in screenwriting, transmedia world-building, fantasy/sci-fi genre studies, Hayden White’s historiography, and Margaret Atwood’s Canadian literary tradition.',
    diagnosticQuestions: [
      'Which of Frye’s four seasonal Mythoi (Spring Comedy, Summer Romance, Autumn Tragedy, Winter Irony/Satire) governs this work’s deep plot arc?',
      'What is the hero’s fictional "mode" relative to us and natural law—and does the text shift modes mid-story?',
      'Which ancient myths (underworld descent, dragon quest, scapegoat, Green World escape) appear here "displaced" into realistic modern costumes?',
      'What recurring archetypes (garden vs. wasteland, blocking father, trickster, labyrinth) link this text to the broader "order of words"?',
      'What utopian vision of "the society we want to live in"—or ironic nightmare of bondage—drives this text’s imaginative structure?'
    ]
  }
};
