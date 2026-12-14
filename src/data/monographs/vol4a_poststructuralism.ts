import type { ScholarlyMonograph } from '../../types/theory';

export const VOL4A_MONOGRAPHS: Record<string, ScholarlyMonograph> = {
  lacan: {
    biography: [
      'Born into a devout Catholic bourgeois family in Paris, Jacques Lacan trained as a psychiatrist specializing in paranoia, moved in the dazzling 1930s Parisian Surrealist circle alongside Salvador Dalí, Georges Bataille, and Pablo Picasso (whose personal physician he later became), and absorbed Alexandre Kojève’s legendary lectures on Hegel’s master-slave dialectic alongside Claude Lévi-Strauss’s structural anthropology.',
      'Launching his famous "return to Freud" against American ego-psychology (which tried to smooth neurotics into cheerful social conformity), Lacan was expelled from the International Psychoanalytic Association in 1963 over his unorthodox "variable-length sessions"—an "excommunication" he compared to Spinoza’s—and founded his own École Freudienne de Paris.',
      'For nearly three decades, Lacan’s weekly Parisian Seminar drew packed amphitheaters of philosophers, filmmakers, and writers (including Althusser, Barthes, Derrida, Irigaray, Kristeva, and Badiou), leaving behind his deliberately enigmatic Écrits (1966) and twenty-six volumes of Seminars that fused Freud with Saussurean linguistics and reshaped modern literary, film, and feminist theory.'
    ],
    chronology: [
      { year: '1901', event: 'Born in Paris; completes medical dissertation on paranoid psychosis ("Aimée") in 1932.' },
      { year: '1936 / 1949', event: 'Presents his breakthrough theory of "The Mirror Stage as Formative of the I Function."' },
      { year: '1953', event: 'Delivers the "Rome Discourse" ("Function and Field of Speech and Language") and begins his public Parisian Seminars.' },
      { year: '1955–1960', event: 'Delivers famous seminars on Edgar Allan Poe’s "The Purloined Letter" and Sophocles’s Antigone (The Ethics of Psychoanalysis).' },
      { year: '1964–1966', event: 'Delivers Seminar XI (The Four Fundamental Concepts, introducing the Gaze & objet petit a) and publishes Écrits (1966).' },
      { year: '1972–1981', event: 'Delivers Seminar XX (Encore, on feminine jouissance and Borromean knots); dissolves his school (1980) and dies in Paris (1981).' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Human psychic reality is braided like a Borromean knot from three interlocking registers: the Imaginary (mirror illusions of unified ego), the Symbolic (the trans-individual grid of language, law, and kinship—the "big Other"), and the Real (the traumatic, unrepresentable hard kernel that resists symbolization).',
      epistemologyAndTruth:
        'Overturning Descartes’s sovereign "I think, therefore I am," Lacan asserts: "I think where I am not, therefore I am where I do not think." The ego is not the master of its house, but a defensive mirage of misrecognition (méconnaissance).',
      languageAndForm:
        '"The unconscious is structured like a language." Merging Freud with Roman Jakobson and Saussure, Lacan maps condensation onto metaphor and displacement onto metonymy—showing that the signifier glides endlessly over the signified rather than anchoring neatly to things.',
      ethicsAndPolitics:
        'Desire is never simply a biological appetite for a tangible object; it is "the desire of the Other," propelled forever around an impossible lost object (objet petit a). Lacan’s austere ethical maxim—drawn from Antigone—is "do not give ground relative to your desire."'
    },
    extendedLiteraryTheory: [
      'Lacan transformed psychoanalytic literary criticism from crude "psychobiography" (diagnosing Hamlet’s or Poe’s private Oedipus complex) into high-wire structural and poststructuralist textual reading. Because "the unconscious is structured like a language," the analyst does not hunt behind the text for an author’s childhood trauma; instead, unconscious desire operates right across the surface of syntax, slips, puns, repetitions, and circulating signifiers.',
      'In his famous Seminar on Edgar Allan Poe’s "The Purloined Letter" (1955), Lacan demonstrates that the stolen letter—whose actual contents we never even learn—functions as a "pure signifier": whoever holds the letter automatically occupies a pre-scripted structural position of blindness and power within a repeating triangular drama (King/Queen/Minister, then Police/Minister/Dupin). Subjectivity is an effect of the signifier’s itinerary, not its master.',
      'Equally explosive for film theory, feminist theory, and ideology critique were Lacan’s theories of the Mirror Stage (which inspired Louis Althusser’s ideological "interpellation" and Laura Mulvey’s "male gaze"), the Gaze (which looks back at us from the screen/painting like the anamorphic skull in Holbein’s The Ambassadors), and Seminar VII’s majestic reading of Sophocles’s Antigone as a terrifying, radiant figure of ethical desire standing "between two deaths."'
    ],
    caseStudy: {
      textTitle: 'Edgar Allan Poe’s "The Purloined Letter" & Hans Holbein’s The Ambassadors',
      authorAndContext: 'Écrits (1966) & Seminar XI: The Four Fundamental Concepts of Psychoanalysis (1964)',
      thesis:
        'Through Poe’s detective tale and Holbein’s Renaissance painting, Lacan reveals how signifiers script human identity from outside and how the Real ruptures visual mastery through a blind spot that gazes back at the spectator.',
      closeReading: [
        'In Poe’s "The Purloined Letter," nobody ever reads what is written inside the Queen’s letter—proving its power lies not in hidden "meaning" (signified) but in its pure relational circulation (signifier) that flips the clever Minister into the exact blind, feminized trap he once exploited.',
        'Lacan identifies three structural glances in both scenes: the blind gaze that sees nothing (King / Parisian Police), the gaze that sees the first sees nothing and imagines itself safe (Queen / Minister), and the third gaze that steals what is hidden in plain sight (Minister / Detective Dupin).',
        'In Seminar XI, analyzing Hans Holbein’s painting The Ambassadors, Lacan points to the strange smeared blur floating at the diplomats’ feet: only when walking sideways out of the room does the stain snap into a grinning death’s-head skull—dramatizing the Lacanian Gaze (the Real rupturing our Imaginary illusion of visual mastery).'
      ],
      takeaway:
        'Reading with Lacan stops asking "what was the author secretly feeling?" and asks instead "how does a circulating signifier, desire-lack, or uncanny blind spot structure every character’s blindness and repetition?"'
    },
    extendedConcepts: [
      {
        term: 'The Imaginary, The Symbolic & The Real (Borromean Knot)',
        origin: 'Seminars I–XXIII (1953–1976)',
        definition: 'The three irreducible registers of human experience: Imaginary (specular ego-wholeness and rivalry), Symbolic (language, law, differential signifiers), and Real (the traumatic void or hard physical excess that escapes all words).',
        philosophicalStakes: 'Gives literary and film theory a razor-sharp triad separating narcissistic identification (Imaginary) from narrative code (Symbolic) and uncanny trauma (Real).',
        textualExample: 'In gothic horror, the monster often incarnates an eruption of the Real shattering the polite Symbolic order of bourgeois society.'
      },
      {
        term: 'The Mirror Stage & Méconnaissance',
        origin: 'Écrits (1949/1966)',
        definition: 'The infant’s jubilant identification with its coordinated mirror reflection—creating an Imaginary "I" grounded forever in alienation and misrecognition (méconnaissance) because unity actually lies outside in an image.',
        philosophicalStakes: 'Directly inspired Althusser’s theory of ideology and Mulvey’s psychoanalytic film theory (the cinema screen as an adult Mirror Stage).',
        textualExample: 'Characters obsessed with portraits, doubles, or curated social-media avatars trying to patch over an underlying sense of bodily fragmentation.'
      },
      {
        term: 'Objet petit a (Object-Cause of Desire)',
        origin: 'Seminar X (Anxiety) & Seminar XI (1964)',
        definition: 'Not an actual attainable thing you desire, but the elusive phantom remainder—a glint in the eye, a timbre of voice, a missing clue—that sets desire spinning endlessly around a foundational lack.',
        philosophicalStakes: 'Explains Hitchcock’s "MacGuffin," courtly love, capitalist consumer restlessness, and narrative suspense.',
        textualExample: 'The Maltese Falcon, Gatsby’s green light, or Citizen Kane’s "Rosebud"—objects whose real function is sustaining the chase rather than satisfying it.'
      },
      {
        term: 'Jouissance & The Split Subject ($)',
        origin: 'Seminar VII (Ethics) & Seminar XX (Encore)',
        definition: 'The subject is permanently divided ($) upon entering language; jouissance is an intense, painful-pleasurable excess beyond the Freudian pleasure principle that transgresses Symbolic limits.',
        philosophicalStakes: 'Explains why literature constantly returns to self-destructive obsession, sublime horror, and ecstatic transgression rather than cozy happiness.',
        textualExample: 'Heathcliff’s and Catherine’s lacerating passion in Wuthering Heights, exceeding every boundary of sensible comfort or social survival.'
      }
    ],
    annotatedWorks: [
      {
        title: 'Écrits (Writings)',
        year: '1966 (full Eng. 2006)',
        genreAndContext: 'Dense, baroque 900-page collection of Lacan’s major essays—intentionally styled to mimic unconscious syntax.',
        centralArgument: 'Freud’s discovery was not biological instinct theory, but the radical splitting of the human subject by the autonomous order of the signifier.',
        keyChaptersOrMoves: '"Seminar on The Purloined Letter," "The Mirror Stage," "The Instance of the Letter in the Unconscious," and "The Subversion of the Subject and the Dialectic of Desire."',
        lastingLegacy: 'Foundation of poststructuralist psychoanalysis, Screen film theory, and Slavoj Žižek’s cultural criticism.'
      },
      {
        title: 'Seminar XI: The Four Fundamental Concepts of Psychoanalysis',
        year: '1964 (pub. 1973)',
        genreAndContext: 'Lacan’s watershed lecture series after leaving the IPA, hosted at the École Normale Supérieure at Althusser’s invitation.',
        centralArgument: 'Reconstructs psychoanalysis around four pillars—Unconscious, Repetition, Transference, and Drive—while introducing the split between Eye and Gaze and the elusive objet petit a.',
        keyChaptersOrMoves: 'Holbein’s The Ambassadors (anamorphosis), the sardine-can anecdote, "the burning child" dream, and alienation vs. separation.',
        lastingLegacy: 'The single most widely taught Lacanian seminar in visual culture, cinema, and literary studies.'
      },
      {
        title: 'Seminar VII (The Ethics of Psychoanalysis) & Seminar XX (Encore)',
        year: '1959–60 / 1972–73',
        genreAndContext: 'Twin summits exploring tragic ethics (Antigone, courtly love) and sexual difference / feminine jouissance.',
        centralArgument: 'Ethical heroism rejects utilitarian comfort for radical fidelity to desire (Antigone), while sexual difference is not biological anatomy but distinct logical positions toward the Symbolic ("there is no sexual relationship").',
        keyChaptersOrMoves: 'Das Ding (The Thing), dazzling reading of Sophocles’s Antigone, Bernini’s Ecstasy of Saint Teresa, and formulas of sexuation.',
        lastingLegacy: 'Catalyzed intense feminist engagements (Luce Irigaray, Julia Kristeva, Joan Copjec, Judith Butler) and political theory.'
      }
    ],
    primaryPassages: [
      {
        quote: 'The unconscious is structured like a language.',
        source: 'Seminar XI (1964) / Écrits (1966)',
        commentary: 'Rewrites Freud through Saussure: unconscious symptoms operate like puns, metaphors, and displaced signifiers rather than buried animal instincts.'
      },
      {
        quote: 'A letter always arrives at its destination.',
        source: '"Seminar on The Purloined Letter" (1955)',
        commentary: 'Sparked one of the century’s greatest theoretical duels when Derrida countered that a letter can always fail to arrive.'
      },
      {
        quote: 'Man’s desire is the desire of the Other.',
        source: 'Seminar XI (1964)',
        commentary: 'Captures the double ambiguity: we both crave recognition from the Other and learn what to desire from the Symbolic order surrounding us.'
      }
    ],
    critiques: [
      {
        tradition: 'Deconstruction',
        critics: 'Jacques Derrida',
        argument: 'In "Le Facteur de la vérité" (1975), Derrida attacked Lacan’s Poe seminar as "phallogocentric"—arguing that claiming "a letter always arrives at its destination" smuggles back a guaranteed metaphysical truth and ignores Poe’s literary framing.'
      },
      {
        tradition: 'Schizoanalysis & Anti-Oedipal Philosophy',
        critics: 'Gilles Deleuze & Félix Guattari',
        argument: 'In Anti-Oedipus (1972), they attacked Lacanian psychoanalysis for defining desire negatively as eternal "Lack" trapped inside the familial Oedipal triangle rather than productive, creative social flow.'
      },
      {
        tradition: 'Feminist & Queer Theory',
        critics: 'Luce Irigaray, Judith Butler, Nancy Fraser',
        argument: 'Challenged the "Phallus" as master signifier and the rigid structuralism of the "Name-of-the-Father," arguing Lacan risked eternalizing patriarchal kinship norms as universal psychic law.'
      }
    ],
    famousDebates:
      'The legendary Lacan–Derrida Debate over Edgar Allan Poe’s "The Purloined Letter" (later mediated by Barbara Johnson in "The Frame of Reference") pitted structural psychoanalysis ("a letter always arrives") against deconstructive dissemination ("a letter can always NOT arrive")—becoming the quintessential duel of high French theory.',
    contemporaryRelevance:
      'Carried into the 21st century by Slavoj Žižek, Joan Copjec, Todd McGowan, and Lee Edelman, Lacanian theory remains essential for dissecting cinema, ideology’s hidden enjoyment ("jouissance"), algorithmic desire-loops, and political populism.',
    diagnosticQuestions: [
      'How do the Imaginary (narcissistic mirror illusions), Symbolic (language/law), and Real (traumatic breakdown) collide in this text?',
      'What circulating signifier or elusive objet petit a ("MacGuffin") sets the entire plot’s desires and repetitions in motion?',
      'Where does an uncanny "Gaze" or anamorphic stain look back at the characters or reader, shattering visual and narrative mastery?',
      'How do characters suffer from méconnaissance—mistaking an external image or social title for a unified true self?',
      'What painful-pleasurable excess (jouissance) drives characters beyond sensible self-interest or social survival?'
    ]
  },

  barthes: {
    biography: [
      'Born in Cherbourg and raised in Bayonne and Paris by his widowed Protestant mother after his naval-officer father died in World War I, Roland Barthes spent much of his twenties confined in French and Swiss tuberculosis sanatoriums—years of solitary, voracious reading of Michelet, Gide, Marx, and Sartre that forged his exquisitely sensitive ear for prose.',
      'Teaching outside France’s elite university track for years (in Bucharest, Alexandria, and then Paris’s École Pratique des Hautes Études), Barthes became the dazzling shape-shifter of modern criticism: launching ideological semiotics in Mythologies (1957), pioneering structuralist narratology, detonating Romantic authorship in "The Death of the Author" (1967), and inventing poststructuralist textual play in S/Z (1970) and The Pleasure of the Text (1973).',
      'Elected to a dedicated Chair of Literary Semiology at the Collège de France in 1976, Barthes turned in his luminous final years—deeply shaken by the death of his beloved mother Henriette—toward intimate fragmentary autobiography and photography (A Lover’s Discourse, Camera Lucida) shortly before being struck by a laundry van outside the Collège de France in 1980.'
    ],
    chronology: [
      { year: '1915', event: 'Born in Cherbourg; spends 1934–1946 battling pulmonary tuberculosis in sanatoriums while reading voraciously.' },
      { year: '1953–1957', event: 'Publishes Writing Degree Zero (1953) and Mythologies (1957), decoding wrestling, steak, cars, and colonial covers.' },
      { year: '1966–1967', event: 'Publishes "Introduction to the Structural Analysis of Narratives" (1966) and "The Death of the Author" (1967).' },
      { year: '1970–1973', event: 'Publishes S/Z (1970, dismantling Balzac into 561 lexias and 5 codes) and The Pleasure of the Text (1973).' },
      { year: '1977', event: 'Elected to Collège de France; publishes Roland Barthes by Roland Barthes (1975) and bestseller A Lover’s Discourse (1977).' },
      { year: '1980', event: 'Publishes Camera Lucida (studium vs. punctum) on photography and mourning; dies in Paris in March 1980.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'What bourgeois culture calls "Natural" or "Common Sense" is almost always "Myth"—historical, ideological signs disguised as eternal nature ("myth transforms history into nature").',
      epistemologyAndTruth:
        'A literary text is not a closed box hiding one theological "Author-God" secret waiting to be unlocked; it is a "tissue of quotations drawn from the innumerable centers of culture," brought into focus only at its destination—the reader.',
      languageAndForm:
        'Moving from cool structuralist science (five narrative codes) to sensual poststructuralism, Barthes splits texts into "readerly" (lisible: smooth, consumable realism) and "writerly" (scriptible: open mosaics inviting the reader to become co-producer of meaning), and distinguishes cozy pleasure (plaisir) from ego-shattering bliss (jouissance).',
      ethicsAndPolitics:
        'In his haunting late Collège de France lectures on "The Neutral" and Camera Lucida, Barthes resists dogmatic fascism in language ("language is fascist—not because it prevents speech, but because it compels speech") through delicate attentiveness, irony, and the wounding singular detail (punctum).'
    },
    extendedLiteraryTheory: [
      'No twentieth-century critic evolved more brilliantly—or left more indispensable conceptual tools across every phase of modern theory—than Roland Barthes. In his early ideological semiology (Mythologies, 1957), Barthes expanded Ferdinand de Saussure’s linguistics from words to ALL cultural objects: a Paris Match magazine cover showing a young Black soldier saluting the French flag is not a mere picture (first-order denotation); it acts as a second-order "Myth" that silently naturalizes French imperial benevolence while erasing colonial violence in Algeria.',
      'A decade later, Barthes stood at the exact pivot from Structuralism to Poststructuralism. In "The Death of the Author" (1967) and "From Work to Text" (1971), he toppled biographical criticism: "the birth of the reader must be at the cost of the death of the Author." In his tour-de-force S/Z (1970), Barthes sliced Honoré de Balzac’s short story "Sarrasine" into 561 tiny fragments ("lexias") woven across five braided codes (Hermeneutic, Proairetic, Semic, Symbolic, Cultural)—proving that even a classic realist story leaks plural, contradictory meanings that no single structural diagram can lock down.',
      'In his final decade, Barthes rebelled against dry academic jargon to invent an erotic, personal, essayistic poetics (The Pleasure of the Text, A Lover’s Discourse, Camera Lucida). His famous distinction between studium (polite cultural interest in an image or text) and punctum (the tiny, unintended, stabbing detail that wounds the viewer personally) revolutionized visual studies, memory theory, and lyrical creative-critical writing.'
    ],
    caseStudy: {
      textTitle: 'Honoré de Balzac’s "Sarrasine" & The Paris Match Magazine Cover',
      authorAndContext: 'Mythologies (1957) & S/Z (1970)',
      thesis:
        'Across two iconic close readings—a pop magazine cover and a 19th-century novella—Barthes demonstrates both how ideology naturalizes power through Myth and how "starred" slow reading explodes realist closure into plural textual play.',
      closeReading: [
        'At the barber shop in 1955, Barthes spots a Paris Match cover of a young African soldier in French uniform saluting upward: at Level 1 (denotation), it signifies "a Black soldier salutes"; at Level 2 (Myth/connotation), it whispers "France is a great universal empire whose colonized sons love serving her"—evaporating history into innocent nature.',
        'In S/Z, Barthes refuses to reduce Balzac’s "Sarrasine" (about a sculptor who falls in love with La Zambinella, unaware she is a castrato) to one tidy theme. Slicing it into 561 lexias, he tracks five overlapping voices: Suspense puzzles (Hermeneutic), Action chains (Proairetic), Character clues (Semic), Binary antitheses like Life/Death and Male/Female (Symbolic), and Recycled clichés of common knowledge (Cultural).',
        'By catching Balzac’s seemingly solid realist prose cracking around gender ambiguity and castration anxiety, Barthes shows how "readerly" texts already harbor subversive "writerly" plurality beneath their polished surface.'
      ],
      takeaway:
        'Reading with Barthes combines surgical semiotic x-ray vision (unmasking "natural" ideological myths) with sensual, playful openness to plural codes and stabbing singular details (punctum).'
    },
    extendedConcepts: [
      {
        term: 'The Death of the Author & Work vs. Text',
        origin: '"The Death of the Author" (1967) & "From Work to Text" (1971)',
        definition: 'Dethrones the biographical Author as the solitary god fixing a Work’s one true meaning; a Text is a living, plural intertextual weave activated anew by every reader.',
        philosophicalStakes: 'Became the signature manifesto of poststructuralism, hypertext studies, fan-culture theory, and modern intertextual criticism.',
        textualExample: 'When a poem’s metaphors produce ironies its historical author never consciously intended, those resonances belong legitimately to the Text’s signifying web.'
      },
      {
        term: 'Mythology (Second-Order Semiology)',
        origin: 'Mythologies (1957, "Myth Today")',
        definition: 'An ideological sign system that hijacks an ordinary word or photograph (first-order sign) and turns it into the vehicle of a hidden cultural ideology disguised as timeless "Nature."',
        philosophicalStakes: 'Created modern Cultural Studies—showing advertising, sports, food, toys, and fashion can be read with the exact rigor once reserved for epic poetry.',
        textualExample: 'Barthes reading pro-wrestling not as fake sport, but as ancient moral theater of excessive gestures—or decoding laundry detergent ads as domestic rituals of purity.'
      },
      {
        term: 'Readerly (Lisible) vs. Writerly (Scriptible) & Five Codes',
        origin: 'S/Z (1970)',
        definition: 'Readerly texts invite passive, seamless consumption of pre-packaged illusions; Writerly texts shatter smooth closure, turning the reader into an active producer co-writing meaning across five braided codes.',
        philosophicalStakes: 'Maps the transition from structuralist taxonomy to poststructuralist plurality and anticipates interactive digital literature.',
        textualExample: 'A formulaic airport thriller (readerly) versus Borges’s labyrinthine fictions or Beckett’s The Unnamable (writerly).'
      },
      {
        term: 'Studium vs. Punctum (and The Reality Effect)',
        origin: 'Camera Lucida (1980) & "The Reality Effect" (1968)',
        definition: 'Studium is polite, educated cultural interest; punctum is the accidental, uncoded detail that pierces the viewer like an arrow. Earlier, Barthes coined "The Reality Effect" for plot-useless details (like Flaubert’s barometer) whose sole job is shouting "we are the Real!"',
        philosophicalStakes: 'Revolutionized both realist narratology ("Reality Effect") and visual/affect theory ("punctum").',
        textualExample: 'In a historical photograph of a condemned young man, the studium is the 1865 assassination plot; the punctum is "he is going to die"—time itself stabbing the viewer.'
      }
    ],
    annotatedWorks: [
      {
        title: 'Mythologies',
        year: '1957 (Eng. 1972)',
        genreAndContext: 'Fifty-three dazzling short essays decoding 1950s French pop culture, capped by theoretical manifesto "Myth Today."',
        centralArgument: 'Everyday spectacles—wrestling, Citroën DS cars, soap powder, Einstein’s brain, striptease, wine, steak and chips—are coded ideological myths that turn bourgeois history into "common-sense nature."',
        keyChaptersOrMoves: '"The World of Wrestling," "The Face of Garbo," "Steak and Chips," "The New Citroën," and the semiotic treatise "Myth Today."',
        lastingLegacy: 'Foundational text of Cultural Studies, visual semiotics, media literacy, and essayistic pop criticism.'
      },
      {
        title: 'Image–Music–Text (incl. "The Death of the Author") & S/Z',
        year: '1967–1977 / 1970',
        genreAndContext: 'Crucial essays marking Barthes’s transition from structuralism to poststructuralism plus his micro-reading of Balzac.',
        centralArgument: 'Meaning is neither guaranteed by authorial intent nor locked inside one rigid grammar; texts are plural galaxies of signifiers decoded across five codes by active readers.',
        keyChaptersOrMoves: '"Rhetoric of the Image," "Structural Analysis of Narratives," "The Death of the Author," "The Grain of the Voice," and S/Z’s 561 lexias.',
        lastingLegacy: 'Required reading in every modern literary theory seminar worldwide.'
      },
      {
        title: 'A Lover’s Discourse (1977) & Camera Lucida (1980)',
        year: '1977 / 1980',
        genreAndContext: 'Intimate, genre-bending late masterpieces on romantic speech fragments and photography/grief.',
        centralArgument: 'Theory can be personal, vulnerable, and lyrical: love speaks through an alphabetical repertoire of cultural "figures," while photography wounds us with the irrefutable ghost of "that-has-been" (punctum).',
        keyChaptersOrMoves: 'Alphabetical lover’s fragments ("Waiting," "I-love-you," "Ravishment"); studium vs. punctum and the unseen Winter Garden Photograph of Barthes’s mother.',
        lastingLegacy: 'Invented modern autotheory (Maggie Nelson, Chris Kraus, Lauren Berlant) and reshaped photography theory.'
      }
    ],
    primaryPassages: [
      {
        quote: 'The birth of the reader must be at the cost of the death of the Author.',
        source: '"The Death of the Author" (1967)',
        commentary: 'Electrifying declaration liberating texts from biographical detective work—though Barthes cheekily returned to loving authorial presence in his later work.'
      },
      {
        quote: 'Myth has the task of giving an historical intention a natural justification, and making contingency appear eternal.',
        source: 'Mythologies (1957, "Myth Today")',
        commentary: 'The single cleanest definition of ideological mystification in twentieth-century cultural theory.'
      },
      {
        quote: 'A photograph’s punctum is that accident which pricks me (but also bruises me, is poignant to me).',
        source: 'Camera Lucida (1980)',
        commentary: 'Captures late Barthes’s astonishing turn from cool semiotic decoding to raw affective vulnerability.'
      }
    ],
    critiques: [
      {
        tradition: 'Postcolonial, Feminist & Minoritarian Criticism',
        critics: 'Nancy K. Miller, bell hooks, Cheryl Walker',
        argument: 'Pointed out the ironic timing of "The Death of the Author" in 1967: just as women, Black, queer, and postcolonial writers were finally claiming authoritative literary voices, white European theory declared "the Author" dead—potentially erasing marginalized authorship before it was ever recognized.'
      },
      {
        tradition: 'Foucauldian Discourse Analysis',
        critics: 'Michel Foucault',
        argument: 'In "What Is an Author?" (1969), Foucault replied that simply burying the author leaves the institutional "author-function" (copyright, censorship, canon prestige, legal liability) untouched.'
      },
      {
        tradition: 'Empirical & Historical Scholars',
        critics: 'Raymond Picard (famous 1965 Nouvelle Critique clash), Umberto Eco',
        argument: 'Old-guard Sorbonne critic Raymond Picard attacked Barthes’s Racine book as impressionistic "imposture" (sparking Barthes’s brilliant defense Criticism and Truth), while Umberto Eco later cautioned against "overinterpretation" unconstrained by textual limits.'
      }
    ],
    famousDebates:
      'In 1965 Sorbonne professor Raymond Picard published New Criticism or New Fraud?, furiously attacking Roland Barthes’s On Racine as fashionable jargon; Barthes’s dazzling riposte Criticism and Truth (1966) won the French public and permanently established modern literary theory ("la nouvelle critique") inside the academy.',
    contemporaryRelevance:
      'Barthes is everywhere today: Mythologies powers meme and advertising literacy, "The Death of the Author" anchors fandom/remix culture and AI-authorship debates, "The Reality Effect" explains hyper-detailed cinematic world-building, and A Lover’s Discourse spawned contemporary autotheory.',
    diagnosticQuestions: [
      'What cultural "Myth" is this text or image quietly disguising as timeless, common-sense "Nature"?',
      'What "Reality Effect" details (seemingly pointless objects or sensory props) exist mainly to persuade us the fiction is solid truth?',
      'Does this work behave as a smooth "readerly" text (for effortless consumption) or a fractured "writerly" text (forcing active co-authorship)?',
      'Tracing Barthes’s five codes (Suspense, Action, Character clues, Symbolic oppositions, Cultural clichés), which code dominates—and where do they contradict one another?',
      'Beyond polite cultural interest (studium), what unintended sharp detail (punctum) unexpectedly pierces or haunts the reader?'
    ]
  },

  dolezel: {
    biography: [
      'Born in Lesnice, Czechoslovakia, Lubomír Doležel trained in the famed Prague Linguistic Circle tradition—inheriting the rigorous structuralist aesthetics of Jan Mukařovský and Roman Jakobson—and earned his doctorate at Charles University in Prague, where he pioneered computational stylistics and structuralist narratology in the 1960s.',
      'Following the Soviet-led Warsaw Pact invasion that crushed the 1968 Prague Spring, Doležel fled Czechoslovakia into permanent exile, eventually becoming Professor of Comparative Literature and Slavic Languages at the University of Toronto—where he bridged Central European structuralism, analytic modal logic (Saul Kripke, Jaakko Hintikka), and postmodern literary theory.',
      'His landmark 1998 monograph Heterocosmica: Fiction and Possible Worlds transformed fictional semantics and narrative theory worldwide, offering a rigorous philosophical alternative to both naive mirror-mimesis and poststructuralist collapse of reference before his death in Prague in 2017.'
    ],
    chronology: [
      { year: '1922', event: 'Born in Lesnice, Czechoslovakia; studies structural linguistics and poetics at Charles University, Prague.' },
      { year: '1960–1968', event: 'Develops narrative semantics and early quantitative stylistics in Prague; leaves after the 1968 Soviet invasion.' },
      { year: '1973', event: 'Publishes Narrative Modes in Czech Literature, refining theories of free indirect discourse and narrator authentication.' },
      { year: '1976–1988', event: 'Publishes foundational essays introducing Possible Worlds Semantics into literary theory ("Mimesis and Possible Worlds").' },
      { year: '1990', event: 'Publishes Occidental Poetics, tracing Western structural poetics from Aristotle and Leibniz to Prague Structuralism.' },
      { year: '1998 / 2017', event: 'Publishes Heterocosmica (1998) and Possible Worlds of Fiction and History (2010); dies in Prague in January 2017.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Overturning the "one-world frame" of classical mimesis (which assumes only the actual world exists and fiction merely imitates or lies about it), Doležel adopts a Leibnizian "possible worlds" ontology: fictional texts construct sovereign, non-actual autonomous worlds ("heterocosms").',
      epistemologyAndTruth:
        'A sentence about Emma Bovary or Sherlock Holmes is neither factually "false" (Bertrand Russell) nor meaningless; it is genuinely true *within* the specific fictional world authenticated by the narrative text.',
      languageAndForm:
        'Literary language does not passively report pre-existing facts; it possesses performative "authentication force"—authoritative third-person narration literally brings fictional facts into existence, while unreliable or postmodern self-voiding narration destabilizes them.',
      ethicsAndPolitics:
        'By distinguishing clearly between the possible worlds of Fiction (which construct autonomous universes through performative text) and History (which reconstructs the actual past under strict evidentiary constraints), Doležel defends historical truth against reckless postmodern relativism while celebrating fiction’s creative sovereignty.'
    },
    extendedLiteraryTheory: [
      'Lubomír Doležel engineered one of the sharpest breakthroughs on the Reality, Truth & Hyperreality axis: Fictional Worlds Theory (Possible Worlds Semantics). For two millennia since Plato and Aristotle, Western literary theory remained trapped inside a "one-world" mimesis paradigm—treating Emma Bovary as either a thin copy of real 19th-century French housewives or a mere nonexistent illusion. Poststructuralism swung to the opposite extreme, dissolving reality completely into floating signifiers.',
      'Drawing on Gottfried Wilhelm Leibniz and modern analytic modal logic (Kripke, Lewis), Doležel forged a brilliant third path in Heterocosmica (1998): literary texts are world-constructing engines ("poiesis") that summon autonomous, necessarily *incomplete* fictional worlds ("heterocosms") governed by distinct modal systems—Alethic (what is physically possible/impossible), Deontic (what is permitted/forbidden), Axiological (what is valued/despised), and Epistemic (what characters know/believe).',
      'Crucially, Doležel introduces "fictional transduction" and "postmodern rewrites": when Jean Rhys writes Wide Sargasso Sea (rewriting Charlotte Brontë’s Jane Eyre from Bertha Mason’s Caribbean perspective) or J. M. Coetzee writes Foe (rewriting Robinson Crusoe), they are not merely quoting sentences—they are performing cross-world ontological migrations (transposition, expansion, displacement) that expose the ideological blind spots of canonical worlds.'
    ],
    caseStudy: {
      textTitle: 'Daniel Defoe’s Robinson Crusoe vs. J. M. Coetzee’s Foe (Fictional Rewrites)',
      authorAndContext: 'Heterocosmica: Fiction and Possible Worlds (1998), Chapter VIII ("Postmodern Rewrites")',
      thesis:
        'Comparing Defoe’s Enlightenment island with Coetzee’s postcolonial counter-world, Doležel demonstrates how fictional worlds are assembled through modal laws, textual "authentication," and deliberate ontological "gaps."',
      closeReading: [
        'In Defoe’s Robinson Crusoe, the authoritative narrator builds a rational, colonial, one-person economic world where Crusoe’s tools, ledger, and Christian conversion authenticate imperial mastery as natural order.',
        'In Coetzee’s Foe (1986), Doležel analyzes a "polemical displacement" rewrite: Coetzee inserts a new narrator (Susan Barton), strips Cruso of his tools and journal, and leaves Friday mute with a severed tongue—deliberately refusing to authenticate what happened to Friday so the colonial world’s silent void remains unfillable.',
        'Every fictional world is ontologically incomplete (we never know how many teeth Lady Macbeth had), yet Doležel shows how modernists and postmodernists weaponize "saturation" and "incompleteness" as deliberate aesthetic instruments—turning blank gaps into ethical mysteries.'
      ],
      takeaway:
        'Reading with Doležel treats every novel not as a mirror of our world, but as a custom-built universe whose physics, moral laws, knowledge gaps, and narrator-authentication rules can be mapped with precision.'
    },
    extendedConcepts: [
      {
        term: 'Heterocosms (Possible Fictional Worlds)',
        origin: 'Heterocosmica (1998) (reviving Leibniz & Baumgarten)',
        definition: 'Autonomous, non-actual possible worlds constructed by literary texts—standing alongside our actual world rather than merely copying or falsifying it.',
        philosophicalStakes: 'Breaks the 2,500-year deadlock between Plato/Aristotle mimesis and Derridean text-only skepticism, directly illuminating sci-fi, fantasy, and virtual reality.',
        textualExample: 'Kafka’s world in The Metamorphosis is not a failed mirror of Prague; it is a hybrid heterocosm combining everyday bureaucratic realism with one stark alethic miracle (Gregor’s insect body).'
      },
      {
        term: 'The Four Narrative Modalities',
        origin: 'Heterocosmica (1998), Ch. IV',
        definition: 'The four invisible rule-systems shaping every fictional universe and driving plot: Alethic (possible/impossible physics), Deontic (duty/prohibition), Axiological (good/evil values), and Epistemic (knowledge/ignorance/secret).',
        philosophicalStakes: 'Explains the engine of almost every literary genre: fairy tales bend Alethic laws, tragedies collide Deontic laws (Antigone), quests test Axiological values, and detective stories hinge on Epistemic gaps.',
        textualExample: 'Oedipus Rex is an Epistemic-Deontic masterpiece: Oedipus’s search for hidden knowledge (Epistemic) destroys him because he unknowingly violated sacred prohibitions (Deontic).'
      },
      {
        term: 'Authentication Force & Self-Voiding Texts',
        origin: 'Heterocosmica (1998), Ch. VI ("Authentication")',
        definition: 'The performative power of a narrator to establish what counts as an undisputed "fictional fact" inside a story—which postmodern texts can deliberately short-circuit ("self-voiding") by contradicting their own events.',
        philosophicalStakes: 'Provides a rigorous logical explanation of unreliable narration, metafiction, and postmodern ontological vertigo (Borges, Robbe-Grillet, Calvino).',
        textualExample: 'In Alain Robbe-Grillet’s La Maison de rendez-vous, a character is murdered in three mutually incompatible ways—canceling authentication so the fictional world shimmers in impossible contradiction.'
      },
      {
        term: 'Ontological Incompleteness & Fictional Transduction',
        origin: 'Heterocosmica (1998), Ch. VII–VIII',
        definition: 'Unlike the actual world, fictional worlds always contain unspecifiable blanks ("gaps"); "transduction" tracks how characters and worlds migrate across rewrites, sequels, adaptations, and transmedia franchises.',
        philosophicalStakes: 'Essential toolkit for adaptation studies, postcolonial "writing back" (Wide Sargasso Sea), fan fiction, and video-game world-building.',
        textualExample: 'Tom Stoppard’s Rosencrantz and Guildenstern Are Dead expanding a tiny marginalized gap inside Shakespeare’s Hamlet into an existential universe.'
      }
    ],
    annotatedWorks: [
      {
        title: 'Heterocosmica: Fiction and Possible Worlds',
        year: '1998',
        genreAndContext: 'Landmark synthesis uniting Prague Structuralism with analytic possible-worlds semantics.',
        centralArgument: 'Fiction is a sovereign world-making practice; analyzing narrative modalities, authentication force, saturation/gaps, and postmodern rewrites gives literary semantics scientific precision.',
        keyChaptersOrMoves: 'One-world vs. Possible-Worlds semantics, Narrative Worlds & Modalities, Intensional Functions, Authentication, Saturation & Incompleteness, Postmodern Rewrites.',
        lastingLegacy: 'Foundational text of Possible Worlds Narratology (alongside Thomas Pavel, Marie-Laure Ryan, and Umberto Eco).'
      },
      {
        title: 'Possible Worlds of Fiction and History: The Postmodern Stage',
        year: '2010',
        genreAndContext: 'Crisp late philosophical defense of the boundary between historical historiography and literary fiction.',
        centralArgument: 'Against Hayden White’s conflation of history with fictional storytelling, historical worlds are strictly constrained by verifiable archives of the actual past, whereas fictional worlds possess creative performative freedom.',
        keyChaptersOrMoves: 'Critique of postmodern pan-fictionalism, epistemic constraints of historiography, and close readings of historical novels vs. scholarly histories.',
        lastingLegacy: 'Crucial reference in debates over "post-truth," historical memory, and autofiction.'
      },
      {
        title: 'Occidental Poetics: Tradition and Progress',
        year: '1990',
        genreAndContext: 'Intellectual history of structuralist and formalist poetics from Aristotle to the Prague School.',
        centralArgument: 'Literary theory is not a chaotic parade of fads, but a cumulative tradition of research into poetic structure linking Aristotle, Leibniz, German Romanticism, Russian Formalism, and Prague semiotics.',
        keyChaptersOrMoves: 'Reclaiming Leibniz and Baumgarten ("heterocosm") as the forgotten ancestors of fictional world theory.',
        lastingLegacy: 'Key historical bridge connecting Central European structuralism to global narratology.'
      }
    ],
    primaryPassages: [
      {
        quote: 'Fictional worlds are not imitations or representations of the actual world, but sovereign, non-actual possible worlds constructed by literary texts.',
        source: 'Heterocosmica (1998) (core thesis)',
        commentary: 'Cleanly overturns Plato’s "third remove from truth" by treating fiction as world-construction rather than defective copying.'
      },
      {
        quote: 'Fictional worlds are necessarily incomplete... Incompleteness is an essential aesthetic factor of fictional world-making.',
        source: 'Heterocosmica (1998), Ch. VII',
        commentary: 'Explains why what a writer leaves unsaid is not a defect—it is the architectural negative space fueling readerly imagination.'
      },
      {
        quote: 'The worlds of fiction and history are radically different kinds of possible worlds, governed by different rules of construction and verification.',
        source: 'Possible Worlds of Fiction and History (2010)',
        commentary: 'Draws a crisp line protecting historical accountability against cynical "everything is just a story" relativism.'
      }
    ],
    critiques: [
      {
        tradition: 'Phenomenological & Embodied Narratology',
        critics: 'Monika Fludernik, David Herman, Marco Caracciolo',
        argument: 'Argued that Doležel’s logic-based possible-worlds semantics focuses too coolly on static ontology and modal rules while underplaying readers’ embodied emotional immersion, consciousness, and affective experience.'
      },
      {
        tradition: 'Cultural & Political Criticism',
        critics: 'Marxist and Postcolonial Theorists',
        argument: 'Noted that emphasizing fictional worlds as "autonomous heterocosms" risks bracketing out the material, economic, and ideological power relations connecting texts back to our actual historical world.'
      },
      {
        tradition: 'Analytic Philosophy of Fiction',
        critics: 'Kendall Walton, Gregory Currie',
        argument: 'Debated whether we actually need Leibnizian "possible worlds" metaphysics rather than games of "make-believe" (Walton) to explain fictional truth and emotional response.'
      }
    ],
    famousDebates:
      'Doležel’s sharp 2010 rebuttal of Hayden White’s Metahistory—refusing to dissolve historical truth into fictional emplotment while still honoring literature’s world-making sovereignty—remains one of the clearest interventions in debates over narrative truth, autofiction, and "post-truth" politics.',
    contemporaryRelevance:
      'With virtual reality, open-world video games, transmedia cinematic universes, and AI simulation, Doležel’s Heterocosmica (extended by Marie-Laure Ryan and David Chalmers) has become a premier philosophical framework for analyzing world-building, lore consistency, and ontological boundaries.',
    diagnosticQuestions: [
      'What specific Alethic (physical), Deontic (moral/legal), Axiological (value), and Epistemic (knowledge) rules govern this text’s fictional world?',
      'How does the narrator exercise—or playfully sabotage ("self-void")—the performative "authentication force" that decides what is true in this universe?',
      'Which strategic "gaps" of ontological incompleteness does the text leave deliberately blank for ethical or suspenseful effect?',
      'If this work rewrites an earlier canonical story ("transduction"), does it transpose, expand, or polemically displace the original world’s blind spots?',
      'Where does this text test the boundary between sovereign fictional world-making and evidentiary historical accountability?'
    ]
  },

  fanon: {
    biography: [
      'Born in Fort-de-France, Martinique into a middle-class Black family raised under France’s assimilationist myth ("our ancestors the Gauls") and taught in high school by Négritude poet Aimé Césaire, Frantz Fanon volunteered at age eighteen to fight fascism with the Free French Forces in World War II—receiving the Croix de Guerre while experiencing blistering everyday racism inside the French army and postwar metropolitan Lyon.',
      'Training in psychiatry and medicine in Lyon while immersing himself in Sartre, Merleau-Ponty, Hegel, and psychoanalysis, Fanon published his scorching debut Black Skin, White Masks (1952) at age twenty-seven—exposing how colonialism fractures the colonized psyche from within through language, vision, and desire.',
      'Appointed head of the psychiatric ward at Blida-Joinville Hospital in French-occupied Algeria in 1953, Fanon treated both tortured Algerian rebels and traumatized French police torturers; resigning his French post in 1956 to join the FLN liberation struggle as doctor, diplomat, and journalist, he dictated his electrifying revolutionary testament The Wretched of the Earth (1961) in a desperate race against leukemia, dying in Bethesda, Maryland at age thirty-six.'
    ],
    chronology: [
      { year: '1925', event: 'Born in Fort-de-France, Martinique; mentored at Lycée Schoelcher by poet-politician Aimé Césaire.' },
      { year: '1943–1945', event: 'Escapes Vichy-controlled Martinique to fight for Free France in North Africa and Europe; wounded and decorated.' },
      { year: '1947–1952', event: 'Studies medicine and psychiatry in Lyon; publishes Black Skin, White Masks (1952).' },
      { year: '1953–1956', event: 'Directs psychiatric ward at Blida-Joinville, Algeria; resigns in 1956 to join the Algerian National Liberation Front (FLN).' },
      { year: '1959', event: 'Publishes A Dying Colonialism (analyzing radio, the veil, and medicine in the Algerian Revolution).' },
      { year: '1961', event: 'Completes The Wretched of the Earth (with Jean-Paul Sartre’s preface); dies of leukemia at age thirty-six.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'Colonialism creates a "Manichaean" world split into two violently unequal zones—the sunlit settler town and the starved native quarter—casting colonized peoples into a "zone of nonbeing" where their very humanity is ontologically denied.',
      epistemologyAndTruth:
        'In Black Skin, White Masks, Fanon introduces "sociogeny" alongside Freud’s ontogeny and Darwin’s phylogeny: psychic neurosis under racism is not a private family defect, but an internalized historical injury produced by colonial power.',
      languageAndForm:
        'Language is never an innocent dictionary; "to speak a language is to take on a world, a culture." Mastering the colonizer’s immaculate French promises assimilation yet seals cultural alienation—requiring a decolonized national literature forged in living struggle.',
      ethicsAndPolitics:
        'Because colonialism is "violence in its natural state," liberation requires dismantling both external empire and internalized inferiority—culminating not in vengeful mimicry of Europe, but in "a new humanism" ("Let us leave this Europe where they are never done talking of Man, yet murder men everywhere").'
    },
    extendedLiteraryTheory: [
      'Frantz Fanon is the blazing crucible of postcolonial theory, critical race phenomenology, and anti-colonial cultural criticism. Every major theorist of empire who followed—Edward Said, Homi K. Bhabha, Gayatri Spivak, Ngũgĩ wa Thiong’o, Stuart Hall, bell hooks, Achille Mbembe—builds directly on Fanon’s twin masterpieces.',
      'In Black Skin, White Masks (1952), Fanon pioneers a searing phenomenology of racialization and literary reading: opening with "The Negro and Language" and culminating in Chapter 5 ("The Fact of Blackness" / "The Lived Experience of the Black Man"), he narrates walking onto a French train where a white child shrieks "Look, a Negro! Mama, see the Negro! I’m frightened!" Under that shattering colonial gaze, Merleau-Ponty’s neutral bodily schema collapses into a "historico-racial schema" woven out of racist comics, adventure novels, travelogues, and slave histories. Fanon simultaneously performs devastating literary criticism of colonial novels (Mayotte Capécia, René Maran), psychoanalysis, and Aimé Césaire’s Négritude poetry.',
      'In The Wretched of the Earth (1961), Chapter 4 ("On National Culture"), Fanon maps a celebrated three-stage evolution of colonized intellectuals and writers: (1) Assimilation (proving one has mastered the European canon), (2) Cultural Immersion / Nostalgia (romanticizing an idealized pre-colonial past from a distance), and (3) Fighting / Combat Literature (a vibrant, experimental, living national culture transformed alongside the people’s actual struggle for liberation—refusing both European imitation and frozen museum folklore).'
    ],
    caseStudy: {
      textTitle: '"Look, a Negro!" (The Train Scene) & "On National Culture"',
      authorAndContext: 'Black Skin, White Masks (1952), Ch. 5 & The Wretched of the Earth (1961), Ch. 4',
      thesis:
        'Fanon fuses first-person dramatic phenomenology with radical cultural diagnosis to show how colonial myths shatter the Black body in public space—and how "combat literature" rebuilds living culture without freezing into nostalgic stereotypes.',
      closeReading: [
        'In "The Lived Experience of the Black Man," Fanon shifts seamlessly from detached clinical prose to jagged, breathless lyric drama: "I came into the world imbued with the will to find a meaning in things... and then I found that I was an object in the midst of other objects." The child’s finger pins him down like a butterfly specimen under centuries of European adventure fictions.',
        'Turning to Jean-Paul Sartre’s patronizing essay "Black Orpheus" (which called Négritude merely a temporary "minor term" to be dissolved into universal Marxism), Fanon roars back in anguish: Sartre had stolen his lived poetic dignity by turning his skin into an abstract Hegelian stepping-stone.',
        'In "On National Culture," analyzing Keita Fodeba’s poem "African Dawn" and Algerian storytellers updating ancient folk epics with contemporary guerrilla heroes, Fanon shows that true decolonized literature does not retreat into dusty museum costumes—it breaks old stagnant forms open to invent new human rhythms.'
      ],
      takeaway:
        'Reading with Fanon asks how colonial texts manufacture racialized shame ("epidermalization"), where colonized voices wrestle with linguistic masks, and whether a work retreats into exotic nostalgia or invents a genuinely decolonized horizon.'
    },
    extendedConcepts: [
      {
        term: 'Sociogeny & Epidermalization of Inferiority',
        origin: 'Black Skin, White Masks (1952), Introduction & Ch. 5',
        definition: 'Alongside biological evolution (phylogeny) and individual family development (ontogeny), "sociogeny" names how social-colonial hierarchies literally write trauma and self-doubt onto skin and psyche.',
        philosophicalStakes: 'Revolutionized psychiatry and literary psychoanalysis by proving psychic pain cannot be cured purely on an individual couch while colonial oppression persists outside.',
        textualExample: 'Pecola Breedlove praying for blue eyes in Toni Morrison’s The Bluest Eye—internalized anti-Black aesthetics rendered as devastating sociogenic tragedy.'
      },
      {
        term: 'The Colonial Gaze & Historico-Racial Schema',
        origin: 'Black Skin, White Masks (1952), Ch. 5 ("Look, a Negro!")',
        definition: 'Racializing Sartre’s Gaze and Merleau-Ponty’s bodily schema: beneath the white gaze, the colonized subject is forced to carry "three bodies"—one’s own body, one’s race, and one’s caricatured ancestors—overdetermined from outside.',
        philosophicalStakes: 'Directly inspired Homi Bhabha’s theory of stereotype/ambivalence and contemporary critical race phenomenology (Sara Ahmed, George Yancy).',
        textualExample: 'Any scene where a character’s quiet presence in public space is instantly rewritten by bystanders into a pre-scripted racial threat or exotic cliché.'
      },
      {
        term: 'Three Stages of Colonized Literature (Combat Literature)',
        origin: 'The Wretched of the Earth (1961), Ch. 4 ("On National Culture")',
        definition: 'Fanon’s trajectory of the colonized writer moving from (1) European assimilation, through (2) romanticized traditionalist nostalgia, to (3) dynamic, forward-looking "combat literature" forged in living solidarity.',
        philosophicalStakes: 'Refuses both colonial Eurocentrism AND stagnant ethnic essentialism, insisting living culture is always creative, restless, and future-oriented.',
        textualExample: 'Postcolonial novels like Ngũgĩ’s Petals of Blood or Sembène’s God’s Bits of Wood breaking both Western bourgeois realism and pastoral nostalgia.'
      },
      {
        term: 'The Pitfalls of National Consciousness & New Humanism',
        origin: 'The Wretched of the Earth (1961), Ch. 3 & Conclusion',
        definition: 'Fanon’s chillingly prophetic warning that formal flag-independence fails if a corrupt local bourgeoisie merely steps into the departing colonizer’s limousine—calling instead for radical democratic redistribution and "a new humanism."',
        philosophicalStakes: 'Explains the entire subsequent wave of disillusioned postcolonial fiction (Achebe, Armah, Ngũgĩ, Mbembe) critiquing neocolonial elites.',
        textualExample: 'Ayi Kwei Armah’s The Beautyful Ones Are Not Yet Born diagnosing postcolonial corruption just years after Ghanaian independence.'
      }
    ],
    annotatedWorks: [
      {
        title: 'Black Skin, White Masks (Peau noire, masques blancs)',
        year: '1952 (Eng. 1967)',
        genreAndContext: 'Electrifying multidisciplinary hybrid of psychiatry, phenomenology, literary criticism, and lyrical manifesto.',
        centralArgument: 'Anti-Black colonial culture splits the colonized psyche into tragic alienation ("white masks"); liberation requires dismantling both economic domination and the internalized racial gaze.',
        keyChaptersOrMoves: '"The Negro and Language," critique of Capécia and Veneuse, critique of Octave Mannoni’s "dependency complex," "The Lived Experience of the Black Man," and concluding prayer ("O my body, make of me always a man who questions!").',
        lastingLegacy: 'Foundational bible of Critical Race Theory, Postcolonial Psychoanalysis, and Cultural Studies.'
      },
      {
        title: 'The Wretched of the Earth (Les Damnés de la Terre)',
        year: '1961 (Eng. 1963)',
        genreAndContext: 'Written in ten feverish weeks as Fanon was dying of leukemia; prefaced by Jean-Paul Sartre.',
        centralArgument: 'Decolonization is a total historical rupture—never a polite administrative transfer—that must overthrow colonial violence, avoid the "pitfalls of national consciousness," forge living national culture, and heal colonial trauma.',
        keyChaptersOrMoves: '"Concerning Violence," "Spontaneity: Its Strength and Weakness," "The Pitfalls of National Consciousness," "On National Culture," and "Colonial War and Mental Disorders" (clinical case notes).',
        lastingLegacy: 'Inspired global liberation movements from Algeria and the Black Panther Party to Steve Biko’s Black Consciousness and modern decolonial theory.'
      },
      {
        title: 'A Dying Colonialism (L’An V de la révolution algérienne)',
        year: '1959 (Eng. 1965)',
        genreAndContext: 'Sociological-cultural dispatches from the heart of the Algerian War of Independence.',
        centralArgument: 'Revolutionary struggle transforms everyday cultural objects—the radio ("Voice of Fighting Algeria"), the veil, Western medicine, and family relations—from colonial instruments into sites of popular agency.',
        keyChaptersOrMoves: '"Algeria Unveiled," "This Is the Voice of Algeria," and "Medicine and Colonialism."',
        lastingLegacy: 'Pioneering text of postcolonial media theory and feminist/anti-colonial cultural analysis.'
      }
    ],
    primaryPassages: [
      {
        quote: 'A man who has a language consequently possesses the world expressed and implied by that language... Mastery of language affords remarkable power.',
        source: 'Black Skin, White Masks (1952), Ch. 1',
        commentary: 'Launches postcolonial linguistics by proving imperial languages carry built-in hierarchies of prestige and belonging.'
      },
      {
        quote: 'Each generation must, out of relative obscurity, discover its mission, fulfill it, or betray it.',
        source: 'The Wretched of the Earth (1961), Ch. 4 ("On National Culture")',
        commentary: 'Summons writers and thinkers alike away from sterile imitation toward urgent historical responsibility.'
      },
      {
        quote: 'O my body, make of me always a man who questions!',
        source: 'Black Skin, White Masks (1952), Final Sentence',
        commentary: 'Fanon’s radiant closing prayer—anchoring anti-colonial humanism in open, embodied, non-dogmatic inquiry.'
      }
    ],
    critiques: [
      {
        tradition: 'Black Feminist & Queer Criticism',
        critics: 'Gwen Bergner, bell hooks, Kobena Mercer, Lola Olufemi',
        argument: 'Severely criticized Fanon’s harsh, judgmental reading of Black Martinican novelist Mayotte Capécia (Ch. 2) and his dismissive, pathologizing remarks on homosexuality in Black Skin, White Masks—exposing masculine and heteronormative blind spots inside his liberation framework.'
      },
      {
        tradition: 'Poststructuralist Ambivalence vs. Revolutionary Humanism',
        critics: 'Homi K. Bhabha vs. Benita Parry / Lewis Gordon',
        argument: 'Bhabha famously re-read Fanon through Lacan and Derrida as a subtle theorist of psychic ambivalence and hybridity, sparking sharp pushback from Benita Parry and Cedric Robinson, who argued Bhabha domesticated Fanon’s militant anti-capitalist revolutionary politics.'
      },
      {
        tradition: 'Nonviolent Ethics & Political Philosophy',
        critics: 'Hannah Arendt (On Violence, 1970)',
        argument: 'Arendt criticized the glorification of "cleansing violence" in The Wretched of the Earth (though scholars note she aimed mostly at Sartre’s far more bloodthirsty preface while overlooking Fanon’s sobering final chapter on the psychic devastation caused by violence).'
      }
    ],
    famousDebates:
      'The battle over "Which Fanon?"—Homi Bhabha’s psychoanalytic-poststructuralist Fanon (focusing on Black Skin, White Masks and psychic ambivalence) versus the Marxist-revolutionary Fanon of Benita Parry, Edward Said, and Glen Coulthard (focusing on The Wretched of the Earth and structural decolonization)—remains the defining fault line inside Postcolonial Studies.',
    contemporaryRelevance:
      'Fanon’s concepts of sociogeny, the "zone of nonbeing," neocolonial elite capture, and "new humanism" are central to Afropessimism, Sylvia Wynter’s "sociogenic principle," Black Lives Matter philosophy, Indigenous decolonization (Glen Coulthard’s Red Skin, White Masks), and trauma psychology.',
    diagnosticQuestions: [
      'How does this text expose a "Manichaean" colonial or racial geography splitting people into zones of full humanity and zones of nonbeing?',
      'Where do characters experience "epidermalization"—internalizing a hostile external gaze that scripts their body before they even speak?',
      'What political weight does language carry here: does speaking the metropolitan tongue grant power, enforce alienation, or get subverted?',
      'In Fanon’s three-stage arc, does this work reflect colonial assimilation, nostalgic exoticism, or dynamic "combat" renewal?',
      'How does the narrative expose the "pitfalls" of elite mimicry after formal liberation—or imagine a genuine "new humanism"?'
    ]
  },

  foucault: {
    biography: [
      'Born Paul-Michel Foucault into a prominent provincial surgeon’s family in Poitiers, France, he rebelled against his father’s expectation that he enter medicine, studying philosophy and psychology at the École Normale Supérieure under Louis Althusser and Jean Hyppolite while wrestling with severe depression and the suffocating homophobia of postwar France.',
      'After cultural-diplomat postings in Sweden, Poland, and Hamburg—where he raided forgotten municipal archives to write his monumental doctoral thesis History of Madness (1961)—Foucault unleashed a seismic series of "archaeologies" and "genealogies" (The Birth of the Clinic, The Order of Things, Discipline and Punish, The History of Sexuality) that turned institutional power upside down.',
      'Elected to the Collège de France in 1970 as Professor of the History of Systems of Thought, active in prison-reform activism (GIP), lecturing memorably in Berkeley and Japan, and turning in his serene final years to ancient Greek "care of the self" and fearless truth-telling (parrhesia), Foucault died in Paris in 1984 of AIDS-related illness—leaving behind the single most widely cited theoretical oeuvre in the modern humanities.'
    ],
    chronology: [
      { year: '1926', event: 'Born in Poitiers, France; attends École Normale Supérieure in Paris (1946–1951).' },
      { year: '1961–1966', event: 'Publishes History of Madness (1961), The Birth of the Clinic (1963), and runaway bestseller The Order of Things (1966).' },
      { year: '1969', event: 'Publishes The Archaeology of Knowledge and delivers landmark lecture "What Is an Author?"' },
      { year: '1970–1975', event: 'Elected to Collège de France (1970); publishes Discipline and Punish (1975), introducing Panopticism and Power/Knowledge.' },
      { year: '1976', event: 'Publishes The History of Sexuality, Vol. 1, demolishing the "Repressive Hypothesis" and introducing Biopower.' },
      { year: '1984', event: 'Publishes Volumes 2 & 3 of History of Sexuality ("Care of the Self"); dies in Paris in June 1984.' }
    ],
    philosophicalPillars: {
      ontologyAndReality:
        'What every era mistakes for eternal human nature ("madness," "sexuality," "criminality," even "Man" itself) is historically fabricated by shifting epistemes, archives, and institutional practices—soon "erased, like a face drawn in sand at the edge of the sea."',
      epistemologyAndTruth:
        'Power and Knowledge are inseparable ("power/knowledge"): truth is not discovered outside power in an ivory tower; every society maintains a "regime of truth" dictating which discourses count as scientific, sane, or speakable.',
      languageAndForm:
        'A "discourse" is not merely a cluster of sentences; it is a rule-governed system of statements, institutions, architecture, and subject positions that actively produces the very objects ("the homosexual," "the delinquent," "the author") it claims merely to describe.',
      ethicsAndPolitics:
        'Power is not merely a negative royal hammer shouting "No!" from above; modern disciplinary and biopolitical power is productive, capillary, and internalized (the Panopticon)—meaning "where there is power, there is resistance," including fashioning one’s life as an ethical "aesthetics of existence."'
    },
    extendedLiteraryTheory: [
      'Michel Foucault permanently rewired literary and cultural studies—launching New Historicism (Stephen Greenblatt), Discourse Analysis, Queer Theory (Judith Butler, Eve Sedgwick), and Postcolonial Discourse Critique (Edward Said’s Orientalism). Rather than treating literature as a solitary jewel cut off from hospitals, prisons, confessionals, and scientific manuals, Foucault reads novels, memoirs, paintings (Velázquez’s Las Meninas), and legal archives together to expose the unconscious "episteme" (historical a priori) governing what a culture can think and say.',
      'In his classic 1969 lecture "What Is an Author?"—a sharp rejoinder to Roland Barthes’s "Death of the Author"—Foucault shifts the question from "Who is speaking from the soul?" to "How does the Author-Function operate?" The "author" is not a timeless romantic genius, but a relatively recent legal, commercial, and classificatory mechanism created to assign copyright, enforce censorship punishment, group disparate texts under one unifying name, and restrain dangerous proliferation of meaning.',
      'Equally transformative for literary narratology was Discipline and Punish (1975): D. A. Miller (The Novel and the Police) and generations of critics showed that the 19th-century omniscient realist novel operates like Jeremy Bentham’s Panopticon—training readers into invisible surveillance, self-policing interiority, and confessional normality, while Foucault’s History of Sexuality Vol. 1 overturned the "Repressive Hypothesis" by showing Victorian culture didn’t silence sex—it incited an explosion of medical, legal, and literary confessions to classify and manage bodies.'
    ],
    caseStudy: {
      textTitle: 'Velázquez’s Las Meninas, Cervantes’s Don Quixote & Bentham’s Panopticon',
      authorAndContext: 'The Order of Things (1966), Ch. 1 & 3; Discipline and Punish (1975), Part III',
      thesis:
        'Reading a Baroque painting, a Renaissance novel, and a 19th-century prison blueprint as interconnected texts, Foucault maps three tectonic shifts in Western representation, knowledge, and self-policing subjectivity.',
      closeReading: [
        'In the breathtaking opening chapter of The Order of Things, Foucault unpacks Diego Velázquez’s 1656 masterpiece Las Meninas: the painter stares out at the invisible spot where King Philip IV and Queen Mariana stand (visible only as a tiny ghostly reflection in a back-wall mirror)—staging the Classical age’s paradox of representation trying and failing to depict the sovereign subject who makes representation possible.',
        'Turning to Cervantes’s Don Quixote, Foucault reads Quixote as a tragic hinge between two epistemes: the mad knight wanders into the modern world still believing in Renaissance "resemblance" (that words and sheep/windmills share magical kinship), becoming "the first of modern works" by proving language and reality have broken apart.',
        'In Discipline and Punish, Foucault contrasts the gruesome 1757 public torture of regicide Damiens with Jeremy Bentham’s circular Panopticon prison: because inmates can never tell when the central watchtower guard is looking, each prisoner becomes "the principle of his own subjection"—modeling how modern schools, clinics, and realist novels build self-policing souls.'
      ],
      takeaway:
        'Reading with Foucault treats a literary work as an active node inside a broader network of institutions, archives, and power/knowledge—asking not "is this text free or repressed?" but "what kinds of human subjects and truths does this discourse produce?"'
    },
    extendedConcepts: [
      {
        term: 'Power/Knowledge & Discourse',
        origin: 'The Archaeology of Knowledge (1969) & Discipline and Punish (1975)',
        definition: 'Power is not merely repressive prohibition; it actively generates domains of knowledge, archives, classifications, and "regimes of truth"—while knowledge simultaneously extends mechanisms of power.',
        philosophicalStakes: 'Forms the analytical backbone of Edward Said’s Orientalism, New Historicism, and critical media/data studies.',
        textualExample: 'Nineteenth-century asylum casebooks, detective fiction, and realist novels jointly producing "the criminal mind" and "the hysterical woman" as scientific categories.'
      },
      {
        term: 'Panopticism & Disciplinary Society',
        origin: 'Discipline and Punish (1975), Part III, Ch. 3',
        definition: 'Modeled on Jeremy Bentham’s circular prison, a diagram of modern surveillance where constant visibility forces individuals to internalize the watchful gaze and police their own bodies, habits, and desires.',
        philosophicalStakes: 'Explains omniscient narrative surveillance, normalized conformity, and 21st-century algorithmic/smartphone self-surveillance.',
        textualExample: 'Omniscient narration in Victorian fiction—or social-media users curating every gesture for an invisible, permanent audience.'
      },
      {
        term: 'The Author-Function',
        origin: '"What Is an Author?" (1969)',
        definition: 'The historically constructed institutional, legal, and hermeneutic role assigned to an author’s name—governing property rights, punishment, canon unity, and interpretive limits ("founders of discursivity" like Marx and Freud).',
        philosophicalStakes: 'Shifts criticism from nostalgic author-worship toward institutional history of publishing, copyright, and canon power.',
        textualExample: 'Why anonymous medieval folk ballads functioned completely differently from branded modern celebrity novels protected by intellectual property law.'
      },
      {
        term: 'Biopower, Confession & Care of the Self',
        origin: 'The History of Sexuality, Vols. 1–3 (1976–1984)',
        definition: 'Biopower governs entire populations’ health, reproduction, and mortality ("make live and let die"); modern Westerners become "confessing animals" compelled to speak their inner truth to doctors, therapists, and readers—countered by Foucault’s late ethical turn to self-fashioning and fearless truth-telling (parrhesia).',
        philosophicalStakes: 'Directly launched Queer Theory (Butler, Sedgwick), Giorgio Agamben’s bare life, and Achille Mbembe’s Necropolitics.',
        textualExample: 'Confessional memoirs and medicalized talk shows that promise "liberation" while subtly scripting identity into clinical diagnostic boxes.'
      }
    ],
    annotatedWorks: [
      {
        title: 'The Order of Things (Les Mots et les Choses)',
        year: '1966 (Eng. 1970)',
        genreAndContext: 'Archaeology of the human sciences that sold out Paris bookstores overnight.',
        centralArgument: 'Western knowledge fractured across three radical epistemes—Renaissance (resemblance), Classical (representation/taxonomies), and Modern (history, biology, linguistics)—making "Man" a recent invention now nearing its end.',
        keyChaptersOrMoves: 'Borges’s hilarious "Chinese encyclopedia" taxonomy, Velázquez’s Las Meninas, Don Quixote, and the famous "face drawn in sand" finale.',
        lastingLegacy: 'Transformed intellectual history, literary historicism, and posthumanism.'
      },
      {
        title: 'Discipline and Punish: The Birth of the Prison',
        year: '1975 (Eng. 1977)',
        genreAndContext: 'Electrifying Nietzschean genealogy of modern punishment, schools, factories, and surveillance.',
        centralArgument: 'Modernity did not become "kinder" when it replaced public torture with prisons; it engineered a far finer, capillary machinery of disciplinary surveillance ("the soul is the prison of the body").',
        keyChaptersOrMoves: 'Execution of Damiens vs. prison timetable, Docile Bodies, Examination, and Panopticism.',
        lastingLegacy: 'Foundational text across literary criticism (New Historicism, novel studies), surveillance studies, architecture, and prison abolition.'
      },
      {
        title: 'The History of Sexuality, Vol. 1: An Introduction',
        year: '1976 (Eng. 1978)',
        genreAndContext: 'Slim, explosive masterpiece overturning Freudian-Marxist narratives of Victorian sexual repression.',
        centralArgument: 'Modern power did not silence sexuality; it incited an obsessive proliferation of confessions and medical categories—turning acts into identities and managing populations via Biopower.',
        keyChaptersOrMoves: 'Critique of the Repressive Hypothesis, "scientia sexualis" vs. "ars erotica," strategic theory of power/resistance, and Biopower ("Right of Death and Power over Life").',
        lastingLegacy: 'Cornerstone of Queer Theory, gender studies, medical humanities, and biopolitical philosophy.'
      }
    ],
    primaryPassages: [
      {
        quote: 'Where there is power, there is resistance, and yet, or rather consequently, this resistance is never in a position of exteriority in relation to power.',
        source: 'The History of Sexuality, Vol. 1 (1976)',
        commentary: 'Prevents fatalistic despair: power is never monolithic armor—it is a shifting web of force relations always open to counter-conduct and reversal.'
      },
      {
        quote: 'The soul is the effect and instrument of a political anatomy; the soul is the prison of the body.',
        source: 'Discipline and Punish (1975)',
        commentary: 'Witty inversion of Plato’s dictum ("the body is the prison of the soul"), showing how modern discipline trains inward identity to police our own flesh.'
      },
      {
        quote: 'What difference does it make who is speaking?',
        source: '"What Is an Author?" (1969, quoting Samuel Beckett)',
        commentary: 'Opens Foucault’s surgical dissection of how institutional authorship organizes, restricts, and polices discourse.'
      }
    ],
    critiques: [
      {
        tradition: 'Communicative Rationality & Normative Philosophy',
        critics: 'Jürgen Habermas, Nancy Fraser, Charles Taylor',
        argument: 'Charged Foucault with "crypto-normativism": if every truth claim is merely a product of power/knowledge, on what ethical grounds should anyone resist domination rather than accept it?'
      },
      {
        tradition: 'Postcolonial & Race Theory',
        critics: 'Gayatri Spivak, Ann Laura Stoler, Achille Mbembe',
        argument: 'Ann Laura Stoler (Race and the Education of Desire) showed that Foucault’s European genealogy of bourgeois sexuality largely neglected how colonial plantations, empire, and race shaped European biopower from the start.'
      },
      {
        tradition: 'Deconstruction & Postcritique',
        critics: 'Jacques Derrida, Rita Felski',
        argument: 'In "Cogito and the History of Madness" (1963), Derrida famously disputed Foucault’s reading of Descartes and asked how anyone can write a rational history of madness using Reason’s own language; Rita Felski later critiqued knee-jerk "Foucauldian paranoia" in literary departments.'
      }
    ],
    famousDebates:
      'Two titanic confrontations bookend Foucault’s legacy: his 1963–1972 rupture with former student Jacques Derrida over Descartes and madness (pitting institutional archives against deconstructive textual margins), and his famous 1971 Dutch television debate with Noam Chomsky on Human Nature vs. Power/Justice—contrasting Chomsky’s universal innate justice against Foucault’s radical historicism.',
    contemporaryRelevance:
      'Foucault’s Panopticon, Biopower, and Power/Knowledge are virtually the operating vocabulary of the 21st century—illuminating surveillance capitalism, algorithmic profiling, pandemic biopolitics, medicalized mental-health discourse, and queer self-invention.',
    diagnosticQuestions: [
      'What unspoken "regime of truth" or historical episteme dictates what counts as sane, normal, scientific, or unthinkable in this text?',
      'How do institutions (prisons, clinics, schools, confessionals, publishing houses) actively produce—rather than merely repress—the characters’ identities?',
      'Where does Panoptic surveillance or omniscient narration train characters and readers into self-policing conformity?',
      'How does the "Author-Function" (fame, canon authority, genre policing) frame how this work is interpreted and circulated?',
      'Where do micro-practices of resistance, counter-discourse, or fearless truth-telling (parrhesia) fracture the dominant power grid?'
    ]
  }
};
