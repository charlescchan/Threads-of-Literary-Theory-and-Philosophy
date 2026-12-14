import type { ScholarlyMonograph } from '../../types/theory';

export const VOL1A_MONOGRAPHS: Record<string, ScholarlyMonograph> = {
  plato: {
    biography: [
      'Born Aristocles into an aristocratic Athenian family during the Peloponnesian War, Plato grew up amid plague, military defeat, and oligarchic terror (the Thirty Tyrants, including his own relatives). Legend holds that he composed lyric and tragic verse before burning his manuscripts upon meeting Socrates—foreshadowing his lifelong struggle against poetic seduction.',
      'The execution of Socrates in 399 BCE convinced Plato that democratic rhetoric and Homeric myth alike could murder justice when untethered from truth. After traveling to Egypt, Cyrene, and Syracuse, he founded the Academy outside Athens around 387 BCE, teaching Aristotle for twenty years.',
      'Across more than twenty-five dramatic dialogues, Plato never wrote a dry textbook on literature; he invented a rival literary genre—the philosophical dialogue—to contest Homer’s cultural monopoly, leaving Western theory haunted by a supreme artist who proposed exiling poets from his ideal city.'
    ],
    chronology: [
      { year: 'c. 428 BCE', event: 'Born in Athens into a prominent family linked to the lawgiver Solon.' },
      { year: 'c. 407 BCE', event: 'Joins Socrates’s circle, turning from tragic verse and politics to philosophical dialectic.' },
      { year: '399 BCE', event: 'Execution of Socrates; writes early Socratic dialogues including Ion and Apology.' },
      { year: 'c. 387 BCE', event: 'Founds the Academy in Athens, establishing the West’s first enduring university.' },
      { year: 'c. 375 BCE', event: 'Composes The Republic: Theory of Forms, Divided Line, Cave, and critique of mimesis.' },
      { year: 'c. 370–347 BCE', event: 'Writes Phaedrus (critiquing writing as pharmakon), Symposium, Sophist, and Laws.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'A two-world metaphysics divides sensory becoming (flux, shadows, particulars) from intelligible Being (eternal Forms of Justice, Beauty, and the Good). Because art imitates physical particulars that merely copy Forms, poetic mimesis sits "at a third remove from truth."',
      epistemologyAndTruth:
        'Genuine knowledge (episteme) requires rational dialectic able to give an account of causes, whereas poetic hearsay yields shifting opinion (doxa) or illusion (eikasia). On the Divided Line, the mind must ascend from images through mathematics to philosophical noesis.',
      languageAndForm:
        'In Cratylus and Phaedrus, Plato warns that written marks detach speech from living breath and dialectical accountability. Yet his own dialogues deploy irony, characterization, and allegories like the Cave to awaken recollection (anamnesis).',
      ethicsAndPolitics:
        'A just soul mirrors a just polis: Reason must govern Spirit and Appetite. Because epic and tragedy train citizens’ desires through pleasurable identification with grieving or vengeful heroes, culture is the primary battleground of civic education (paideia).'
    },
    extendedLiteraryTheory: [
      'Plato’s critique of poetry strikes on two fronts. In Ion, Socrates argues that neither poet nor rhapsode holds rational craft-knowledge (techne): poetry works through divine possession (enthousiasmos), passing an irrational thrill from Muse to performer to audience like magnetized iron rings. Unable to verify the truths of medicine or statesmanship they recite, poets cannot serve as civic educators.',
      'In Republic Books II, III, and X, this epistemological challenge becomes psychological and political. Books II–III censor depictions of capricious gods and terrified heroes and split diegesis (narration in the poet’s voice) from mimesis (dramatic impersonation). Book X deploys the Three Beds analogy (Form, carpenter’s bed, painted bed) to warn that tragedy feeds the weeping, appetitive part of the soul.',
      'Crucially, Book X closes by inviting "lovers of poetry" to deliver a prose defense proving poetry is both sweet and beneficial to civic life—launching two millennia of literary defenses from Aristotle and Sidney to Shelley and Martha Nussbaum.'
    ],
    caseStudy: {
      textTitle: 'Homer’s Iliad (Books XXII–XXIV) & The Allegory of the Cave',
      authorAndContext: 'Homer (c. 8th century BCE) analyzed in Republic Books III, VII & X',
      thesis:
        'Plato reads Achilles’s uncontrolled grief and rage not as harmless aesthetic grandeur, but as a civic contagion training Athenian citizens to admire passions they would feel ashamed to display in real life.',
      closeReading: [
        'In Republic Book III, Socrates cites Achilles rolling in the dust, dragging Hector’s corpse, and defying the river god—showing how canonical poetry fuses heroism with emotional ungovernability.',
        'Analyzing Homer’s opening scene (Chryses begging Agamemnon), Plato distinguishes third-person narration (diegesis) from direct impersonation (mimesis): stepping into a character’s fury reshapes the performer’s and audience’s psychic habits from inside.',
        'Viewed beside Book VII’s Cave, tragic theater functions as a wall of projected shadows where spectators mistake visceral emotional intensity for wisdom instead of turning toward sunlit rational truth.'
      ],
      takeaway:
        'Reading with Plato asks what passions, loyalties, and metaphysical illusions a story makes feel pleasurable and inevitable.'
    },
    extendedConcepts: [
      {
        term: 'Diegesis vs. Mimesis',
        origin: 'Republic, Book III (392d–394c)',
        definition: 'The foundational narratological distinction between telling a story in the narrator’s own voice (diegesis) and dramatic impersonation of characters (mimesis).',
        philosophicalStakes: 'Plato fears impersonation fractures the citizen’s moral unity; twentieth-century narratologists like Genette revive this exact distinction to map narrative distance.',
        textualExample: 'Free indirect discourse slipping silently into a villain’s self-justifications lowers the reader’s critical guard through mimetic immersion.'
      },
      {
        term: 'Enthousiasmos (Divine Madness)',
        origin: 'Ion (533d–536d) & Phaedrus (245a)',
        definition: 'Poetic inspiration as ecstatic possession in which the poet acts as an unreasoned conduit for the Muses rather than a master of verifiable craft.',
        philosophicalStakes: 'Used by Socrates to undercut poetic authority, then inverted by Romanticism to celebrate inspired genius beyond mechanical rules.',
        textualExample: 'Ion weeps onstage while reciting Homer yet simultaneously calculates the audience’s tears for his cash prize.'
      },
      {
        term: 'Allegory of the Cave (Eikasia)',
        origin: 'Republic, Book VII (514a–520a)',
        definition: 'Shackled prisoners mistake projected puppet-shadows for total reality and resent anyone leading them toward daylight.',
        philosophicalStakes: 'Inaugurates the Reality, Truth & Hyperreality axis—echoing through Descartes’s Evil Demon, Marxist ideology critique, Baudrillard’s simulacra, and VR philosophy.',
        textualExample: 'Algorithmic feeds act like Cave walls where curated spectacles feel self-evident until an external rupture reveals the apparatus.'
      },
      {
        term: 'The Ancient Quarrel',
        origin: 'Republic, Book X (607b)',
        definition: 'Plato’s framing of the enduring rivalry between conceptual philosophy and mythic poetry for authority over human truth.',
        philosophicalStakes: 'Sets the disciplinary fault line repeatedly contested by Nietzsche, Heidegger, Derrida, and Nussbaum.',
        textualExample: 'Even while announcing the quarrel, Socrates quotes lyric poets mocking philosophy—revealing their deep mutual entanglement.'
      }
    ],
    annotatedWorks: [
      {
        title: 'Ion',
        year: 'c. 395 BCE',
        genreAndContext: 'Early Socratic dialogue staging an ironic encounter with a prized Homeric rhapsode.',
        centralArgument: 'Neither poetic composition nor rhapsodic interpretation is a rational craft (techne); both rely on magnetic inspiration lacking verifiable knowledge.',
        keyChaptersOrMoves: 'Socrates exposes Ion’s inability to interpret any poet besides Homer and introduces the Magnet metaphor of contagious inspiration.',
        lastingLegacy: 'Earliest surviving Western text devoted wholly to literary criticism, authorship, and interpretation.'
      },
      {
        title: 'The Republic (Books II, III, VII & X)',
        year: 'c. 375 BCE',
        genreAndContext: 'Monumental dialogue investigating justice across soul, state, epistemology, and civic culture.',
        centralArgument: 'Because poetic images sit three removes from eternal Forms and inflame irrational appetite, a just polity must regulate storytelling and exile mimetic tragedy.',
        keyChaptersOrMoves: 'Theological censorship (Book II), Diegesis vs. Mimesis (Book III), Sun/Line/Cave (Books VI–VII), Three Beds & Psychic Harm (Book X).',
        lastingLegacy: 'Framed censorship debates, political criticism, realism vs. idealism, and every subsequent defense of fiction.'
      },
      {
        title: 'Phaedrus',
        year: 'c. 370 BCE',
        genreAndContext: 'Lyrical dialogue outside Athens’s walls moving from erotic love to rhetoric and the technology of writing.',
        centralArgument: 'Written text is a pharmakon—simultaneously medicine and poison—that simulates living memory without dialectical accountability.',
        keyChaptersOrMoves: 'Charioteer myth of the soul, myth of Theuth and King Thamus, and the defense of living "writing in the soul."',
        lastingLegacy: 'Keystone text for Jacques Derrida’s deconstruction ("Plato’s Pharmacy") and modern media theory.'
      }
    ],
    primaryPassages: [
      {
        quote: 'For a poet is a light and winged thing, and holy, and never able to compose until he has become inspired, and is beside himself.',
        source: 'Ion, 534b',
        commentary: 'Simultaneously reverent and lethal: elevates poetry to divine trance precisely to strip it of rational authority.'
      },
      {
        quote: 'If you grant admission to the honeyed Muse in lyric or epic, pleasure and pain will be lords of your city instead of law and reason.',
        source: 'The Republic, Book X, 607a',
        commentary: 'Pinpoints Plato’s affective-political fear: aesthetic pleasure bypasses civic judgment and crowns emotion sovereign.'
      },
      {
        quote: 'Written words seem to talk to you as though they were intelligent, but if you ask them anything... they go on telling you just the same thing forever.',
        source: 'Phaedrus, 275d',
        commentary: 'Anticipates hermeneutics, reader-response theory, and modern debates over AI-generated text lacking an accountable speaker.'
      }
    ],
    critiques: [
      {
        tradition: 'Aristotelian & Formalist Critique',
        critics: 'Aristotle, Viktor Shklovsky, Chicago School',
        argument: 'Plato judges poetry by external literalism and civic policing instead of its own craft, missing how fictional structure generates universal insight and cathartic clarity.'
      },
      {
        tradition: 'Deconstructive Critique',
        critics: 'Jacques Derrida ("Plato’s Pharmacy")',
        argument: 'Plato attempts to separate pure speech from corrupted writing and truth from mimesis, yet his own philosophy depends on written myths and the undecidable pharmakon.'
      },
      {
        tradition: 'Ethical Pluralist Critique',
        critics: 'Martha Nussbaum, Iris Murdoch, Karl Popper',
        argument: 'Purging tragic vulnerability risks authoritarian cultural control and blinds citizens to how literature cultivates nuanced empathy for human fragility.'
      }
    ],
    famousDebates:
      'Scholars clash over whether Plato’s censorship in Republic was a literal authoritarian blueprint (Karl Popper) or a provocative thought-experiment warning against unexamined mass culture—compounded by the irony that Plato never speaks in his own voice anywhere in his dialogues.',
    contemporaryRelevance:
      'Plato’s Cave and pharmakon directly frame contemporary crises over generative AI, deepfakes, social-media outrage loops, and virtual worlds—asking whether algorithmic spectacles train civic appetite and simulate wisdom without understanding.',
    diagnosticQuestions: [
      'What unexamined model of the "good life" or heroic virtue does this text train its audience to imitate?',
      'Where does emotional spectacle or charisma persuade faster than verifiable argument?',
      'How does the work toggle between narrator distance (diegesis) and dramatic impersonation (mimesis)?',
      'What copies, simulations, or Cave shadows pass for reality inside the story’s world?',
      'How does the text treat writing and media—as transparent truth or an ambiguous pharmakon?'
    ]
  },

  aristotle: {
    biography: [
      'Born in Stagira in northern Greece as the son of Nicomachus, royal physician to King Amyntas of Macedon, Aristotle inherited an empirical naturalist’s drive to observe, dissect, and classify living systems. At seventeen he entered Plato’s Academy in Athens, studying and teaching there for twenty years.',
      'After Plato’s death in 347 BCE, Aristotle performed marine biology fieldwork in Lesbos before Philip II summoned him to tutor Alexander the Great. Returning to Athens in 335 BCE, he founded the Lyceum—the Peripatetic school named for its covered walkways—producing foundational treatises across logic, biology, ethics, politics, rhetoric, and poetics.',
      'Unlike Plato’s literary dialogues, Aristotle’s Poetics survives as compressed lecture notes (its second book on comedy famously lost). Yet this slim notebook became the West’s most enduring grammar of plot, drama, and narrative causality.'
    ],
    chronology: [
      { year: '384 BCE', event: 'Born in Stagira, Chalcidice, son of royal physician Nicomachus.' },
      { year: '367–347 BCE', event: 'Studies and teaches at Plato’s Academy in Athens for two decades.' },
      { year: '347–343 BCE', event: 'Conducts biological fieldwork in Assos and Lesbos.' },
      { year: '343–340 BCE', event: 'Tutors Alexander of Macedon at Mieza.' },
      { year: '335 BCE', event: 'Founds the Lyceum in Athens; drafts Poetics, Rhetoric, and Nicomachean Ethics.' },
      { year: '322 BCE', event: 'Leaves Athens amid anti-Macedonian hostility so Athens "might not sin twice against philosophy"; dies in Chalcis.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Through hylomorphism, Aristotle brings Plato’s Forms down to earth: form (morphe) resides immanently inside matter (hyle) as the organizing structure and purpose (telos) of living beings and human actions.',
      epistemologyAndTruth:
        'Knowledge starts in empirical observation and climbs to causal explanation via four causes (material, formal, efficient, final). Poetic truth is not factual chronicle but probability and necessity—universal patterns of human action.',
      languageAndForm:
        'Poetry is a disciplined craft (techne) analyzed by medium, object, and manner. Like a living organism, a tragedy requires organic unity where every scene serves the whole plot (mythos).',
      ethicsAndPolitics:
        'Human flourishing (eudaimonia) relies on practical wisdom (phronesis) and balanced emotional habits. Tragedy serves civic health through catharsis—calibrating pity and fear into lucid ethical perception rather than undermining reason.'
    },
    extendedLiteraryTheory: [
      'Aristotle’s Poetics rescues literature from Platonic exile by analyzing poetry on its own internal structural terms. Treating literary genres like biological species, he shows humans are naturally mimetic creatures who delight in recognizing patterned representations—even of frightening events.',
      'Chapter 9 delivers Aristotle’s boldest counter-stroke against Plato: poetry is "more philosophical and more serious than history" because history records particular accidents ("what Alcibiades did"), whereas poetry models universal causal structures ("what a certain kind of person will probably or necessarily do").',
      'Ranking tragedy’s six elements—Plot (mythos), Character (ethos), Thought (dianoia), Diction (lexis), Song (melos), and Spectacle (opsis)—Aristotle crowns the complex plot in which Reversal (peripeteia) and Recognition (anagnorisis) spring together from an intelligible error (hamartia), transforming raw distress into reflective catharsis.'
    ],
    caseStudy: {
      textTitle: 'Sophocles’s Oedipus Rex',
      authorAndContext: 'Sophocles (c. 429 BCE) — Aristotle’s supreme paradigm throughout the Poetics',
      thesis:
        'Oedipus Rex achieves tragic perfection because its shocking reversal of fortune and devastating moment of self-recognition erupt simultaneously from tight causal necessity rather than luck or cheap spectacle.',
      closeReading: [
        'Oedipus is neither a flawless saint (whose ruin would disgust) nor a cartoon villain (whose punishment would merely satisfy); his hamartia—rash pride at the crossroads and relentless inquiry blind to his own origin—calibrates pity and fear.',
        'When the Corinthian messenger arrives hoping to soothe Oedipus’s dread about his mother, the exact revelation triggers peripeteia (reversal) and anagnorisis (recognition) at the identical instant.',
        'Because every clue unfolds propter hoc ("because of" prior actions) rather than post hoc ("merely after"), the plot produces shuddering awe even when read aloud without theatrical scenery.'
      ],
      takeaway:
        'Reading with Aristotle reveals how a story’s causal skeleton engineers emotional force—separating inevitable architecture from episodic coincidence.'
    },
    extendedConcepts: [
      {
        term: 'Peripeteia (Reversal)',
        origin: 'Poetics, Chapter 11 (1452a22)',
        definition: 'An ironic pivot where an action aimed at one outcome directly produces its exact opposite.',
        philosophicalStakes: 'Shows tragic irony is structural: human intention collides with unforeseen causal necessity.',
        textualExample: 'Macbeth’s murder of Duncan to secure the throne sets in motion the paranoia and rebellion guaranteeing his fall.'
      },
      {
        term: 'Probability and Necessity',
        origin: 'Poetics, Chapters 9 & 15',
        definition: 'Internal causal coherence binding fictional events via "because of" (propter hoc) rather than mere chronological sequence (post hoc).',
        philosophicalStakes: 'Defends fiction as cognitive modeling of human possibility rather than falsehood.',
        textualExample: 'Aristotle insists a convincing impossibility in poetry outperforms an unconvincing factual possibility.'
      },
      {
        term: 'Organic Unity (Holon)',
        origin: 'Poetics, Chapters 7–8',
        definition: 'A complete structural whole with beginning, middle, and end so integrated that removing any episode dislocates the entire work.',
        philosophicalStakes: 'Direct foundation of Romantic organic form, New Criticism, and modern narrative design.',
        textualExample: 'Homer’s Odyssey selects one unified action (homecoming) rather than cataloging every episode of Odysseus’s life.'
      },
      {
        term: 'Ethos, Pathos, Logos',
        origin: 'Rhetoric, Book I, Chapter 2',
        definition: 'The three modes of persuasion: ethical credibility (ethos), emotional attunement (pathos), and reasoned argument (logos).',
        philosophicalStakes: 'Connects literary poetics with public rhetoric, audience psychology, and persuasion studies.',
        textualExample: 'Mark Antony’s funeral oration in Julius Caesar synchronizes humble ethos, calculated pathos, and ironic logos to flip Rome.'
      }
    ],
    annotatedWorks: [
      {
        title: 'Poetics',
        year: 'c. 335 BCE',
        genreAndContext: 'Surviving Lyceum lecture treatise on tragedy and epic (second book on comedy lost).',
        centralArgument: 'Literature is an autonomous mimetic craft whose causal plot unity yields universal insight and cathartic clarification.',
        keyChaptersOrMoves: 'Mimesis taxonomy (Ch. 1–5), six elements of tragedy (Ch. 6), universality over history (Ch. 9), complex plots & hamartia (Ch. 10–14), epic vs. tragedy (Ch. 23–26).',
        lastingLegacy: 'Bedrock of Western dramatic theory, Formalism, narratology, and modern screenwriting.'
      },
      {
        title: 'Rhetoric',
        year: 'c. 335 BCE',
        genreAndContext: 'Three-book treatise grounding public persuasion in psychology, ethics, and figurative style.',
        centralArgument: 'Rhetoric systematically observes the available means of persuasion across civic, legal, and ceremonial discourse.',
        keyChaptersOrMoves: 'Three proofs (Book I), anatomy of human emotions (Book II), prose rhythm, vividness, and metaphor (Book III).',
        lastingLegacy: 'Foundational for metaphor theory (Ricoeur), reader reception, and discourse criticism.'
      },
      {
        title: 'Nicomachean Ethics',
        year: 'c. 340 BCE',
        genreAndContext: 'Flagship treatise on virtue, character formation, practical wisdom, and flourishing.',
        centralArgument: 'Ethical excellence is cultivated through lived habit and situational judgment (phronesis), not abstract geometry.',
        keyChaptersOrMoves: 'Eudaimonia (Book I), Doctrine of the Mean (Book II), practical wisdom (Book VI), friendship (Books VIII–IX).',
        lastingLegacy: 'Core philosophical anchor for contemporary ethical literary criticism (Martha Nussbaum, Wayne Booth).'
      }
    ],
    primaryPassages: [
      {
        quote: 'Poetry is something more philosophical and more worthy of serious attention than history; for poetry tends to speak of universals, history of particulars.',
        source: 'Poetics, Chapter 9',
        commentary: 'Overturns Plato’s indictment in one stroke: fiction uncovers causal patterns that raw chronicle misses.'
      },
      {
        quote: 'The greatest thing by far is to be a master of metaphor... since a good metaphor implies an intuitive perception of the similarity in dissimilars.',
        source: 'Poetics, Chapter 22',
        commentary: 'Elevates metaphor from decorative ornament to an engine of cognitive discovery.'
      },
      {
        quote: 'There is a great difference between happening because of something and merely happening after it.',
        source: 'Poetics, Chapter 10',
        commentary: 'The concise gold standard separating dramatic inevitability from loose episodic plotting.'
      }
    ],
    critiques: [
      {
        tradition: 'Brechtian & Political Critique',
        critics: 'Bertolt Brecht, Walter Benjamin, Augusto Boal',
        argument: 'Cathartic empathy reconciles spectators to tragic suffering as unchangeable fate instead of provoking critical estrangement and political action.'
      },
      {
        tradition: 'Feminist & Postcolonial Critique',
        critics: 'Sue-Ellen Case, Page duBois',
        argument: 'Chapter 15’s ideal tragic agent ("noble" freeborn male) embeds Athenian gender and slavery hierarchies inside supposedly universal aesthetic laws.'
      },
      {
        tradition: 'Modernist & Avant-Garde Critique',
        critics: 'Virginia Woolf, Samuel Beckett, Alain Robbe-Grillet',
        argument: 'Neoclassical followers petrified Aristotle into rigid "Three Unities"; modern literature thrives on anti-plot fragmentation and unresolved endings.'
      }
    ],
    famousDebates:
      'Five centuries of scholarship still contest the single undefined word "catharsis"—medical purgation (flushing emotion), moral purification (refining passion), or cognitive clarification (grasping tragic patterns)—while Renaissance critics mistakenly attributed rigid Unities of Time and Place to Aristotle.',
    contemporaryRelevance:
      'Aristotle’s Poetics powers modern screenwriting, narrative game design, and computational narratology, while his Nicomachean Ethics anchors debates over whether fiction trains real-world moral perception.',
    diagnosticQuestions: [
      'What single unified action (mythos) binds this work, and do scenes happen "because of" or merely "after" one another?',
      'Where do reversal (peripeteia) and recognition (anagnorisis) intersect, and are they causally earned?',
      'What blind spot or miscalculation (hamartia) precipitates crisis without reducing the character to pure villainy?',
      'Which metaphors perform genuine cognitive insight by linking dissimilar realities?',
      'Does the ending deliver cathartic clarification or deliberately withhold it to unsettle the audience?'
    ]
  },

  longinus: {
    biography: [
      'The true identity of "Longinus"—author of the first-century CE Greek treatise Peri Hypsous (On the Sublime)—remains a celebrated scholarly mystery. Long misattributed to third-century Neoplatonist Cassius Longinus (executed by Emperor Aurelian for advising Queen Zenobia of Palmyra), internal evidence points to an anonymous first-century Greek critic living under Rome who knew both Hellenistic philosophy and Hebrew scripture.',
      'Structured as a lively critical letter to a Roman friend, Postumius Terentianus, the treatise rebukes Caecilius of Calacte’s pedantic rhetorical handbook. Instead of cataloging dry rules, Longinus investigates the thunderbolt instant when a single incandescent passage overwhelms cool persuasion and elevates the reader’s soul.',
      'Surviving in one tenth-century Byzantine manuscript missing a third of its leaves, On the Sublime exploded across Europe after Nicolas Boileau’s 1674 French translation—igniting Edmund Burke, Immanuel Kant, Romantic poetics, and modern affect theory.'
    ],
    chronology: [
      { year: '1st Century CE', event: 'Anonymous Greek critic composes Peri Hypsous under the early Roman Empire.' },
      { year: 'c. 10th Century', event: 'Sole surviving manuscript (Parisinus Graecus 2036) copied in Byzantium with missing sections.' },
      { year: '1554', event: 'First printed Greek edition issued by Francesco Robortello in Basel.' },
      { year: '1674', event: 'Nicolas Boileau’s French translation triggers Europe’s century-long fascination with the Sublime.' },
      { year: '1757–1790', event: 'Edmund Burke and Immanuel Kant recast Longinus’s rhetorical sublime into modern aesthetics.' },
      { year: '20th–21st Century', event: 'Revived by Neil Hertz, Jean-François Lyotard, and affect theorists studying aesthetic shock.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Nature implanted in humanity an unconquerable longing for vastness, grandeur, and transcendence—we marvel not at neat streams, but at the Nile, the ocean, and the starry vault. Aesthetic scale answers an ontological hunger for infinity.',
      epistemologyAndTruth:
        'While argument persuades slowly, sublimity strikes like lightning with immediate conviction—verified across time by what endures repeated testing among diverse peoples and eras.',
      languageAndForm:
        'Sublimity unites five sources: two innate (greatness of thought, vehement passion) and three crafted (rhetorical figures, noble diction, rhythmic synthesis). Form and passion ignite together; technique without soul stays hollow.',
      ethicsAndPolitics:
        'In the electrifying final surviving chapter (Ch. 44), Longinus diagnoses why imperial luxury and political servitude shrink great art: civic freedom is the "kind nurse of genius," while greed and servility cage the imagination.'
    },
    extendedLiteraryTheory: [
      'Breaking from both Platonic policing and Aristotelian plot blueprints, Longinus invents affective close reading of incandescent fragments—juxtaposing Sappho’s lyric physiology of desire, Homer’s storms, Ajax’s defiant Underworld silence, and Genesis’s "Let there be light."',
      'In doing so, he pioneers comparative world literature and canon durability: genuine greatness is not local fashion or faultless polish, but what strikes across linguistic and cultural borders and keeps growing richer on every re-reading.',
      'Daringly, Longinus champions flawed volcanic genius over timid correctness: better Homer’s occasional slips amid cosmic grandeur than a flawless minor versifier who never risks falling.'
    ],
    caseStudy: {
      textTitle: 'Sappho’s Fragment 31 ("He seems to me equal to the gods…")',
      authorAndContext: 'Sappho (c. 600 BCE) — preserved and dissected in On the Sublime, Chapter 10',
      thesis:
        'Longinus proves sublimity needs neither armies nor gods: Sappho generates thunderbolt grandeur by fusing contradictory physical sensations of desire and jealousy into one breathless instant.',
      closeReading: [
        'Rather than explaining love abstractly, Sappho tracks physiological breakdown—snapped tongue, delicate fire under skin, ringing ears, cold sweat, pallor greener than grass, near-death vertigo.',
        'Sublimity erupts from synthesis: she freezes and burns, loses control yet observes herself with surgical lucidity, turning private vulnerability into universal ekstasis.',
        'Crowding bodily shocks together without slack filler forces the reader’s own nervous system to experience the awe and danger of passion.'
      ],
      takeaway:
        'Reading with Longinus hunts for compressed moments of bodily electricity, daring risk, and sudden scale where language leaps beyond ordinary persuasion.'
    },
    extendedConcepts: [
      {
        term: 'The Five Sources of the Sublime',
        origin: 'On the Sublime, Chapter 8',
        definition: 'Two gifts of nature (grandeur of conception, intense passion) paired with three skills of craft (figures, noble diction, dignified arrangement).',
        philosophicalStakes: 'Reconciles genius and craft: inspiration needs method as a bridle, while craft without passion turns frigid.',
        textualExample: 'Abrupt shifts from third-person narration into direct apostrophe jolt a speech into live immediacy.'
      },
      {
        term: 'The Sublime of Silence',
        origin: 'On the Sublime, Chapter 9',
        definition: 'Grandeur expressed without words at all—exemplified by Ajax’s wordless, proud departure from Odysseus in the Odyssey’s Underworld.',
        philosophicalStakes: 'Proves sublimity resides in imaginative tension and scale, not verbal ornament.',
        textualExample: 'Cordelia’s stark "Nothing, my lord" in King Lear towers over her sisters’ inflated flattery.'
      },
      {
        term: 'Creative Emulation (Zelosis)',
        origin: 'On the Sublime, Chapters 13–14',
        definition: 'Imaginative wrestling with past masters—asking "How would Homer or Plato have written this?"—without slavish copying.',
        philosophicalStakes: 'Direct precursor to Harold Bloom’s "anxiety of influence" and intertextual agonistics.',
        textualExample: 'Longinus frames Plato’s rivalry with Homer as a noble athletic contest where even defeat brings glory.'
      },
      {
        term: 'Tumidity & Frigidity',
        origin: 'On the Sublime, Chapters 3–5',
        definition: 'Failed attempts at grandeur: bloated bombast (tumidity), forced cleverness (frigidity), and unearned melodrama (parenthyrsos).',
        philosophicalStakes: 'Demonstrates Longinus’s sharp ear separating authentic intensity from kitsch.',
        textualExample: 'Heaping apocalyptic adjectives onto trivial emotions collapses into unintended comedy.'
      }
    ],
    annotatedWorks: [
      {
        title: 'On the Sublime (Peri Hypsous)',
        year: '1st Century CE',
        genreAndContext: 'Epistolary Greek treatise of 44 surviving chapters bridging rhetoric, Stoic ethics, and cross-cultural close reading.',
        centralArgument: 'Literary greatness resides in ekstasis (overwhelming transport) rather than cool persuasion or faultless rule-keeping.',
        keyChaptersOrMoves: 'False sublimity (Ch. 3–5), Five Sources (Ch. 8), Ajax & Genesis (Ch. 9), Sappho Fragment 31 (Ch. 10), Creative Emulation (Ch. 13–14), Genius vs. Correctness (Ch. 33–36), Freedom & Decline (Ch. 44).',
        lastingLegacy: 'Catalyzed Burke, Kant, Romantic genius aesthetics, postmodern unrepresentability (Lyotard), and affect criticism.'
      }
    ],
    primaryPassages: [
      {
        quote: 'Sublimity is the echo of a noble mind.',
        source: 'On the Sublime, Chapter 9.2',
        commentary: 'Anchors stylistic greatness in imaginative and ethical breadth rather than mechanical tricks.'
      },
      {
        quote: 'Our soul is uplifted by the true sublime; it takes a proud flight, and is filled with joy, as though it had itself produced what it has heard.',
        source: 'On the Sublime, Chapter 7.2',
        commentary: 'Anticipates reader-response theory: the reader becomes an active co-creator sharing the text’s imaginative ascent.'
      },
      {
        quote: 'Democracy is the kind nurse of genius... for slavery, even when most just, is a cage of the soul.',
        source: 'On the Sublime, Chapter 44',
        commentary: 'A startling political finale linking fearless literary scale directly to civic liberty.'
      }
    ],
    critiques: [
      {
        tradition: 'Structuralist & Aristotelian Critique',
        critics: 'R. S. Crane, Gérard Genette',
        argument: 'Focusing on brief "lightning-bolt" moments neglects whole-work plot architecture and quieter genres like comedy or domestic realism.'
      },
      {
        tradition: 'Feminist Critique',
        critics: 'Barbara Freeman, Patricia Yaeger',
        argument: 'Language of "overwhelming mastery" often genders the sublime as masculine conquest—though Longinus’s own celebration of Sappho complicates this.'
      },
      {
        tradition: 'Sociological Critique',
        critics: 'Pierre Bourdieu, Terry Eagleton',
        argument: 'Appeals to "universal agreement across ages" risk disguising elite institutional taste as natural law.'
      }
    ],
    famousDebates:
      'Eighteenth-century Europe split over Longinus: French neoclassicists like Boileau read him as praising austere simplicity ("Let there be light"), while British pre-Romantics seized on his ecstatic terror and wild excess to overturn neoclassical restraint.',
    contemporaryRelevance:
      'Longinus speaks straight to affect theory, cinema aesthetics, the "technological/ecological sublime," and his eerie Chapter 44 warning that consumerist distraction quietly shrinks human imagination.',
    diagnosticQuestions: [
      'Which single line, image, or abrupt silence produces an unmistakable jolt of ekstasis?',
      'How does the writer fuse sensory bodily precision with sudden leaps in scale?',
      'Where does the work take bold creative risks instead of settling for safe correctness?',
      'Does any passage tip from true intensity into hollow bombast (tumidity)?',
      'How do the civic freedoms or cages of the text’s world expand or shrink its imaginative horizon?'
    ]
  },

  descartes: {
    biography: [
      'Born in La Haye en Touraine and educated at the elite Jesuit college of La Flèche, René Descartes mastered scholastic logic, optics, and mathematics yet longed for geometrical certainty. Enlisting as a volunteer in Thirty Years’ War armies to "read the great book of the world," he experienced three transformative dreams inside a stove-heated room in Bavaria on November 10, 1619, inspiring analytic geometry and his universal method.',
      'Spending two decades in the tolerant Dutch Republic to write freely, he published Discourse on the Method (1637) in vernacular French—explicitly addressing non-academics and women—followed by Meditations on First Philosophy (1641) alongside objections from Hobbes, Gassendi, and Arnauld.',
      'His radical split between thinking mind (res cogitans) and mechanistic matter (res extensa) inaugurated modern philosophy and subjectivity. Summoned to Stockholm in 1649 to tutor Queen Christina of Sweden at 5 a.m. in winter, he caught pneumonia and died in February 1650.'
    ],
    chronology: [
      { year: '1596', event: 'Born in La Haye en Touraine; educated at Jesuit College of La Flèche.' },
      { year: '1619', event: 'Three visionary dreams in Bavaria spark analytic geometry and universal method.' },
      { year: '1628–1649', event: 'Writes in the Dutch Republic; corresponds deeply with Princess Elisabeth of Bohemia.' },
      { year: '1637', event: 'Publishes Discourse on the Method in French, introducing "Je pense, donc je suis."' },
      { year: '1641', event: 'Publishes Meditations on First Philosophy with Objections and Replies.' },
      { year: '1649–1650', event: 'Publishes The Passions of the Soul; dies in Stockholm at Queen Christina’s court.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Substance dualism splits created reality into immaterial conscious mind (res cogitans) and spatially extended clockwork matter (res extensa)—turning animals and physical bodies into mechanisms while crowning the conscious ego.',
      epistemologyAndTruth:
        'Hyperbolic methodic doubt strips away senses, dreams, and even mathematics under the Evil Demon until reaching an unshakable bedrock: Cogito, ergo sum ("I think, therefore I am"), making clear and distinct ideas the test of truth.',
      languageAndForm:
        'Language proves uniquely human creative reason—no mechanical automaton could converse flexibly across novel situations—and the Meditations itself unfolds as an intimate six-day dramatic monologue.',
      ethicsAndPolitics:
        'Before certainty is secured, Descartes offers a "provisional morality" obeying local customs while mastering one’s own desires; in Passions of the Soul, supreme virtue is generosity—honoring free will in oneself and others.'
    },
    extendedLiteraryTheory: [
      'Though Descartes wrote no poetics, his philosophy remade modern literature by inventing the isolated, self-inspecting subject—catalyzing psychological realism, confessional autobiography, and unreliable first-person narration.',
      'The Meditations is itself a supreme work of speculative fiction. To test reality, Descartes invents the Dream Argument and the Evil Demon (malin génie)—an omnipotent deceiver engineering a counterfeit world—directly seeding Gothic paranoia, Borges, Philip K. Dick, and simulation cinema.',
      'Just as decisively, Descartes became the central foil of modern theory: psychoanalysis, phenomenology, feminist embodiment theory, poststructuralism, and ecocriticism all build themselves by dismantling the disembodied, sovereign "Cartesian subject."'
    ],
    caseStudy: {
      textTitle: 'Descartes’s First & Second Meditations (beside Calderón’s Life Is a Dream)',
      authorAndContext: 'Early Modern Skeptical Crisis (1635–1641)',
      thesis:
        'Read as dramatic literature, Meditations I–II reveal that modern subjectivity is born not in calm assurance, but in a theatrical nightmare of total sensory deception.',
      closeReading: [
        'Meditation I grounds us in vivid novelistic detail ("sitting by the fire, wearing a winter dressing-gown, holding this paper") so the sudden Dream Argument hits with disorienting vertigo.',
        'Summoning the "malicious demon of utmost cunning" turns sky, earth, and his own hands into seamless theater—converting epistemology into a horror story of total simulation.',
        'In Meditation II, the very act of being deceived becomes proof of existence ("let him deceive me as much as he can, he will never make me nothing while I think")—forcing the self to survive inside an inward fortress.'
      ],
      takeaway:
        'Reading with Descartes exposes the fragile seam between inner consciousness and external world—revealing every story of dreams, madness, or simulation as a Cartesian verification crisis.'
    },
    extendedConcepts: [
      {
        term: 'Dream Argument & Evil Demon',
        origin: 'Meditations on First Philosophy, Meditation I (1641)',
        definition: 'Escalating thought experiments asking whether all sensory reality could be a dream or total illusion crafted by an omnipotent deceiver.',
        philosophicalStakes: 'Launches the modern external-world problem and directly anticipates Brain-in-a-Vat, Baudrillard’s hyperreality, and Chalmers’s Simulation Hypothesis.',
        textualExample: 'Calderón’s Life Is a Dream and Nolan’s Inception dramatize characters testing waking texture against indistinguishable simulations.'
      },
      {
        term: 'The Wax Argument',
        origin: 'Meditations, Meditation II',
        definition: 'Melting honeycomb wax destroys every sensory trait (scent, shape, color), proving mind—not raw sense—grasps enduring identity.',
        philosophicalStakes: 'Privileges abstract conceptual structure over sensory flux, shaping rationalist aesthetics and structuralism.',
        textualExample: 'Just as wax endures beneath sensory change, structuralists look for invariant grammars beneath shifting surface stories.'
      },
      {
        term: 'Mind–Body Interaction Problem',
        origin: 'Correspondence with Princess Elisabeth of Bohemia (1643)',
        definition: 'Elisabeth’s sharp objection: if mind has no physical extension, how can an immaterial thought ever push a physical limb?',
        philosophicalStakes: 'Cracks open Cartesian dualism, fueling feminist, phenomenological, and affect-theory accounts of embodied consciousness.',
        textualExample: 'Descartes’s strained appeal to the pineal gland illustrates Western philosophy’s lasting struggle to reunite thought and flesh.'
      },
      {
        term: 'The Cartesian Subject (Res Cogitans)',
        origin: 'Discourse (1637) & Meditations (1641)',
        definition: 'The sovereign, self-transparent "I" standing outside language, history, and body as detached spectator of an objective world.',
        philosophicalStakes: 'Became the primary target of Marx, Nietzsche, Freud, Lacan ("I think where I am not"), and Derrida.',
        textualExample: 'Modernist stream-of-consciousness fractures the narrator’s voice precisely to shatter the myth of a unified Cartesian ego.'
      }
    ],
    annotatedWorks: [
      {
        title: 'Discourse on the Method',
        year: '1637',
        genreAndContext: 'Autobiographical philosophical manifesto written in lucid French for a wide public.',
        centralArgument: 'Doubting inherited dogma and dividing problems into clear elements allows any rational mind to rebuild certain knowledge.',
        keyChaptersOrMoves: 'Rejection of scholastic books (Pt. 1), Four Rules (Pt. 2), Provisional Morality (Pt. 3), Cogito (Pt. 4), Automata & Language Test (Pt. 5).',
        lastingLegacy: 'Inaugurated modern scientific method, philosophical autobiography, and the early precursor of the Turing Test.'
      },
      {
        title: 'Meditations on First Philosophy',
        year: '1641',
        genreAndContext: 'Six-day first-person contemplative drama published with contemporary critical Objections and Replies.',
        centralArgument: 'Radical doubt leads through the Cogito and a non-deceiving God to mathematical physics and mind–body dualism.',
        keyChaptersOrMoves: 'Evil Demon (Med. I), Cogito & Wax (Med. II), Proof of God (Med. III), Error & Free Will (Med. IV), Mind–Body Distinction (Med. VI).',
        lastingLegacy: 'Single most debated text in modern epistemology—and site of the legendary Foucault vs. Derrida debate over madness.'
      },
      {
        title: 'The Passions of the Soul',
        year: '1649',
        genreAndContext: 'Late treatise on emotions sparked by correspondence with Princess Elisabeth of Bohemia.',
        centralArgument: 'Passions are psycho-physiological events linking mind and body, starting from Wonder and guided ethically by Generosity.',
        keyChaptersOrMoves: 'Physiology of spirits (Pt. I), six primitive passions led by Wonder (Pt. II), ethics of Generosity (Pt. III).',
        lastingLegacy: 'Rediscovered by modern affect theory and literary historians of emotion.'
      }
    ],
    primaryPassages: [
      {
        quote: 'I will suppose then... that some malignant demon, exceedingly potent and deceitful, has employed all his artifice to deceive me.',
        source: 'Meditations on First Philosophy, Meditation I',
        commentary: 'Launches modern skeptical fiction and virtual-reality philosophy by imagining an entire cosmos as a counterfeit.'
      },
      {
        quote: 'Reading all the good books is like having a conversation with the finest people of past centuries.',
        source: 'Discourse on the Method, Part I',
        commentary: 'Articulates the humanist ideal of literature as trans-historical dialogue even while breaking with scholastic authority.'
      },
      {
        quote: 'Wonder is a sudden surprise of the soul which makes it tend to consider attentively those objects which seem to it rare and extraordinary.',
        source: 'The Passions of the Soul, Article 70',
        commentary: 'Crowns wonder as the primal cognitive passion bridging Cartesian science and aesthetic astonishment.'
      }
    ],
    critiques: [
      {
        tradition: 'Psychoanalytic & Poststructuralist Critique',
        critics: 'Freud, Lacan, Foucault, Derrida',
        argument: 'The conscious ego is never master in its own house; Descartes banishes madness and unconscious desire to fabricate transparent self-presence.'
      },
      {
        tradition: 'Feminist Embodiment Critique',
        critics: 'Princess Elisabeth, Simone de Beauvoir, Susan Bordo',
        argument: 'Severing rational mind from mechanical body historically aligned men with disembodied reason and women/colonized subjects with unruly matter.'
      },
      {
        tradition: 'Ecological & Animal-Studies Critique',
        critics: 'Bruno Latour, Jacques Derrida, Donna Haraway',
        argument: 'Treating animals and living nature as mindless machines ("bête-machines") legitimized industrial domination and ecological blindness.'
      }
    ],
    famousDebates:
      'In 1961–1963 Michel Foucault and Jacques Derrida clashed fiercely over one paragraph of Meditation I: Foucault argued Descartes excluded madness from reason by fiat, whereas Derrida countered that the Evil Demon imports madness directly inside hyperbolic thought.',
    contemporaryRelevance:
      'Descartes’s Evil Demon underpins simulation theory, VR ontology, and AI skepticism, while his Discourse Part V language test anticipates the Turing Test by three hundred years.',
    diagnosticQuestions: [
      'Does this text assume a unified, self-transparent "I," or expose fractures between mind, body, and desire?',
      'What dreams, deceptions, or simulations destabilize characters’ trust in sensory reality?',
      'How does the narrative treat bodies, animals, and environments—as passive mechanisms or living agents?',
      'Where does a narrator retreat into inward monologue to claim certainty against a hostile world?',
      'What forms of madness or bodily passion does the text exclude in order to sound "reasonable"?'
    ]
  },

  hume: {
    biography: [
      'Born in Edinburgh into modest Scottish gentry, David Hume became the radiant wit of the Scottish Enlightenment—philosopher, historian, diplomat, and beloved salon conversationalist ("le bon David"). Experiencing an intellectual breakthrough at eighteen, he withdrew to La Flèche in France (Descartes’s old town) to draft A Treatise of Human Nature by twenty-six.',
      'The Treatise "fell dead-born from the press" in 1739–40, and charges of atheism twice blocked Hume from university chairs in Edinburgh and Glasgow. Undeterred, he reinvented himself as a master essayist (Enquiry Concerning Human Understanding, "Of the Standard of Taste") and authored a wildly popular six-volume History of England.',
      'Hume’s skeptical dismantling of causation famously "awakened Immanuel Kant from his dogmatic slumber," while "Of the Standard of Taste" (1757) defined modern aesthetics: if beauty exists purely in perceiving minds, how can literary canons still command meaningful agreement?'
    ],
    chronology: [
      { year: '1711', event: 'Born in Edinburgh; enters University of Edinburgh at age twelve.' },
      { year: '1734–1737', event: 'Drafts A Treatise of Human Nature in France.' },
      { year: '1739–1740', event: 'Publishes A Treatise of Human Nature anonymously.' },
      { year: '1748', event: 'Publishes An Enquiry Concerning Human Understanding.' },
      { year: '1757', event: 'Publishes Four Dissertations, including "Of the Standard of Taste" and "Of Tragedy."' },
      { year: '1776', event: 'Dies serenely in Edinburgh; Dialogues Concerning Natural Religion published posthumously.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Radical empiricism rejects unseen metaphysical substances: we never perceive an invisible glue called "necessary causation" or a solid "soul"—only a rapid theater of impressions and ideas linked by habit and association.',
      epistemologyAndTruth:
        'Dividing knowledge into relations of ideas (logic/math) and matters of fact (experience), Hume exposes the Problem of Induction: no deductive proof guarantees tomorrow resembles yesterday; custom—not pure reason—is "the great guide of human life."',
      languageAndForm:
        'Beauty is not a measurable physical property of a poem; it is a sentiment evoked in perceiving minds—yet shared human constitution enables cultivated critics to establish intersubjective standards of judgment.',
      ethicsAndPolitics:
        '"Reason is, and ought only to be the slave of the passions": morality springs from sympathy (feeling with others), and Hume’s Guillotine warns against jumping illicitly from descriptive "is" to normative "ought."'
    },
    extendedLiteraryTheory: [
      '"Of the Standard of Taste" (1757) opens with a crisp paradox: common sense affirms both that "there is no disputing about taste" and that equating a minor versifier with Milton is absurd. Hume bridges the divide by shifting from rigid external rules to the discipline of the "True Judge."',
      'A True Judge unites five rare traits: strong sense, delicate sentiment (able to detect minute textual nuances), wide practice, frequent comparison across works, and freedom from prejudice. The convergent verdict of such judges across centuries forms the empirical "standard of taste."',
      'In "Of Tragedy," Hume solves the Paradox of Tragedy—why harrowing fictional suffering gives pleasure—through his conversion principle: poetic eloquence and artistic mastery absorb painful emotion and convert its energy into heightened aesthetic vitality.'
    ],
    caseStudy: {
      textTitle: 'Cervantes’s Don Quixote — The Wine-Tasting Parable ("Of the Standard of Taste")',
      authorAndContext: 'Cervantes (1605/1615) mobilized by Hume (1757)',
      thesis:
        'Sancho Panza’s comic tale of two wine-tasting relatives proves that cultivated "delicacy of taste" detects real subtle details in a work that coarser readers mock—until closer inspection vindicates them.',
      closeReading: [
        'Two kinsmen taste a prized hogshead of wine; one detects a faint trace of leather, the other iron. Bystanders laugh at their pretension until the emptied cask reveals an old iron key tied to a leather thong at the bottom.',
        'Hume maps this cask onto literary criticism: the key and leather correspond to minute formal choices—rhythm, irony, tonal shift—verifiably present inside the text.',
        'Yet Hume remains humbly skeptical even of his own standard, conceding two blameless sources of lasting disagreement: age/temperament and historical-moral distance across epochs.'
      ],
      takeaway:
        'Reading with Hume balances sharp empirical attention to subtle craft details with humane skepticism toward dogmatic absolutes.'
    },
    extendedConcepts: [
      {
        term: 'Bundle Theory of the Self',
        origin: 'A Treatise of Human Nature, Book I, Part IV, Sec. 6',
        definition: 'Introspection reveals no solid ego—only a rapidly shifting theater of perceptions bound by memory and association.',
        philosophicalStakes: 'Dismantles Descartes’s substantial self a century before Nietzsche and modernist stream-of-consciousness.',
        textualExample: 'Laurence Sterne’s Tristram Shandy and Virginia Woolf’s Mrs Dalloway enact identity as an associative stream.'
      },
      {
        term: 'Association of Ideas',
        origin: 'Enquiry Concerning Human Understanding, Section III',
        definition: 'Three psychological forces—Resemblance, Contiguity, and Causation—linking memories and images.',
        philosophicalStakes: 'Directly prefigures Roman Jakobson’s linguistic poles of metaphor (resemblance) and metonymy (contiguity).',
        textualExample: 'Proust’s madeleine resurrects Combray through sensory contiguity and resemblance rather than deliberate logic.'
      },
      {
        term: 'Paradox of Tragedy (Conversion Principle)',
        origin: '"Of Tragedy" (1757)',
        definition: 'Artistic eloquence and rhythmic form capture the emotional energy of sorrow and convert it into intensified aesthetic delight.',
        philosophicalStakes: 'Connects Enlightenment psychology to modern cognitive poetics and horror/tragedy reception theory.',
        textualExample: 'When writing is clumsy or violence gratuitous, conversion fails and raw pain collapses into disgust.'
      },
      {
        term: 'Hume’s Guillotine (Is–Ought Gap)',
        origin: 'A Treatise of Human Nature, Book III, Part I, Sec. 1',
        definition: 'One cannot logically deduce how things "ought" to be solely from descriptions of how things currently "are."',
        philosophicalStakes: 'Arms critical theory to expose texts disguising social conventions as natural moral laws.',
        textualExample: 'Whenever a novel treats existing hierarchy as "natural order," Hume’s Guillotine exposes the hidden normative leap.'
      }
    ],
    annotatedWorks: [
      {
        title: 'A Treatise of Human Nature',
        year: '1739–1740',
        genreAndContext: 'Three-volume empiricist revolution applying experimental observation to human mind and morals.',
        centralArgument: 'Causation, identity, and morality arise from sensory impression, custom, and sympathy rather than abstract rational proof.',
        keyChaptersOrMoves: 'Impressions & Causation (Book I), Passions & Sympathy (Book II), Moral Sentiments & Is–Ought (Book III).',
        lastingLegacy: 'Sparked Kant’s Critical Philosophy and shaped modern skepticism and cognitive theory.'
      },
      {
        title: 'An Enquiry Concerning Human Understanding',
        year: '1748',
        genreAndContext: 'Crisp, elegant recasting of Treatise Book I for broader readership.',
        centralArgument: 'Custom bridges empirical experience; miracles and metaphysical dogmas fail empirical scrutiny.',
        keyChaptersOrMoves: 'Association of Ideas (Sec. III), Skeptical Doubts (Sec. IV–V), Necessary Connection (Sec. VII), Of Miracles (Sec. X).',
        lastingLegacy: 'Cornerstone of analytic epistemology and philosophy of science.'
      },
      {
        title: 'Of the Standard of Taste',
        year: '1757',
        genreAndContext: 'Flagship aesthetic essay confronting subjective pleasure versus canonical literary endurance.',
        centralArgument: 'Though beauty lives in perceiving minds, the convergent judgment of practiced, delicate, unprejudiced True Judges establishes a durable standard.',
        keyChaptersOrMoves: 'Paradox of taste, Don Quixote wine parable, five criteria of the True Judge, and blameless divergence across age and culture.',
        lastingLegacy: 'Enduring anchor of canon debates, empirical aesthetics, and reception criticism.'
      }
    ],
    primaryPassages: [
      {
        quote: 'Beauty is no quality in things themselves: it exists merely in the mind which contemplates them; and each mind perceives a different beauty.',
        source: 'Of the Standard of Taste (1757)',
        commentary: 'Crystalizes empirical subjectivism right before Hume rebuilds shared judgment through practiced discernment.'
      },
      {
        quote: 'The mind is a kind of theatre, where several perceptions successively make their appearance; pass, re-pass, glide away, and mingle.',
        source: 'A Treatise of Human Nature, Book I, Part IV, Sec. 6',
        commentary: 'Dissolves the fixed Cartesian ego into fluid perceptual motion.'
      },
      {
        quote: 'Reason is, and ought only to be the slave of the passions.',
        source: 'A Treatise of Human Nature, Book II, Part III, Sec. 3',
        commentary: 'Overturns two millennia of rationalist hierarchy, placing feeling and sympathy at the center of reading and ethics.'
      }
    ],
    critiques: [
      {
        tradition: 'Kantian Transcendental Critique',
        critics: 'Immanuel Kant (Critique of Judgment)',
        argument: 'Hume reduces aesthetic judgment to empirical sociology of expert consensus, missing why judgments of beauty inherently demand universal assent.'
      },
      {
        tradition: 'Sociological & Feminist Canon Critique',
        critics: 'Pierre Bourdieu, Carolyn Korsmeyer',
        argument: 'Hume’s leisured "True Judge" universalizes elite European gentlemanly taste as "freedom from prejudice," masking class and gender exclusions.'
      },
      {
        tradition: 'Critical Race Critique',
        critics: 'Emmanuel Chukwudi Eze, Charles W. Mills',
        argument: 'An infamous 1753 footnote in "Of National Characters" reveals stark Eurocentric racial bias contradicting Enlightenment universalism.'
      }
    ],
    famousDebates:
      'Critics continually debate Hume’s "circularity problem": do we identify True Judges by their admiration of great works, or identify great works by the verdict of True Judges? Defenders argue Hume breaks the circle empirically via independent perceptual traits and cross-century endurance.',
    contemporaryRelevance:
      'In an age of algorithmic recommendations, Goodreads ratings, and canon wars, Hume poses the exact question dividing cultural criticism today: what separates viral consensus from cultivated discernment?',
    diagnosticQuestions: [
      'Does the text present character identity as a fixed essence or a shifting Humean bundle of impressions?',
      'Which subtle craft details ("iron key and leather thong") reward patient re-reading?',
      'How does the narrative distribute sympathy—pulling readers into some lives while distancing others?',
      'Where does artistic eloquence successfully convert painful subject matter into aesthetic vitality?',
      'What historical habits or personal temperaments color my judgment of this work?'
    ]
  }
};
