/* ==========================================================================
   WordCraft — data
   Word families, 23 exercises (58 blanks), and reference tables.
   Every blank has two learning steps:
     1. Word formation  — choose the right derived word (slot.form)
     2. Grammar X-Ray   — choose the form the sentence needs (grammar.correct)
   ========================================================================== */

const WORD_FAMILIES = {
  GOVERN: [
    { word: "government", pos: "noun" },
    { word: "govern", pos: "verb" },
    { word: "governmental", pos: "adjective" }
  ],
  REQUIRE: [
    { word: "requirement", pos: "noun" },
    { word: "require", pos: "verb" },
    { word: "required", pos: "adjective" }
  ],
  PRACTICE: [
    { word: "practice", pos: "noun" },
    { word: "practical", pos: "adjective" },
    { word: "practically", pos: "adverb" }
  ],
  ACHIEVE: [
    { word: "achievement", pos: "noun" },
    { word: "achieve", pos: "verb" },
    { word: "achievable", pos: "adjective" }
  ],
  AGREE: [
    { word: "agreement", pos: "noun" },
    { word: "agree", pos: "verb" },
    { word: "agreeable", pos: "adjective" }
  ],
  EQUIP: [
    { word: "equipment", pos: "noun" },
    { word: "equip", pos: "verb" },
    { word: "equipped", pos: "adjective" }
  ],
  EXCITE: [
    { word: "excitement", pos: "noun" },
    { word: "excite", pos: "verb" },
    { word: "exciting", pos: "adjective" }
  ],
  ENERGY: [
    { word: "energy", pos: "noun" },
    { word: "energetic", pos: "adjective" },
    { word: "energetically", pos: "adverb" }
  ],
  RICH: [
    { word: "rich", pos: "adjective" },
    { word: "enrich", pos: "verb" },
    { word: "enrichment", pos: "noun" }
  ],
  ARGUE: [
    { word: "argument", pos: "noun" },
    { word: "argue", pos: "verb" },
    { word: "arguable", pos: "adjective" }
  ],
  ARRANGE: [
    { word: "arrangement", pos: "noun" },
    { word: "arrange", pos: "verb" },
    { word: "arranged", pos: "adjective" }
  ],
  STRONG: [
    { word: "strong", pos: "adjective" },
    { word: "strengthen", pos: "verb" },
    { word: "strength", pos: "noun" }
  ],
  AMAZE: [
    { word: "amazement", pos: "noun" },
    { word: "amaze", pos: "verb" },
    { word: "amazing", pos: "adjective" }
  ],
  DISAPPOINT: [
    { word: "disappointment", pos: "noun" },
    { word: "disappoint", pos: "verb" },
    { word: "disappointed", pos: "adjective" }
  ],
  DRAMA: [
    { word: "drama", pos: "noun" },
    { word: "dramatic", pos: "adjective" },
    { word: "dramatically", pos: "adverb" }
  ],
  SCIENCE: [
    { word: "science", pos: "noun" },
    { word: "scientific", pos: "adjective" },
    { word: "scientifically", pos: "adverb" }
  ],
  HERO: [
    { word: "hero", pos: "noun" },
    { word: "heroic", pos: "adjective" },
    { word: "heroically", pos: "adverb" }
  ],
  POET: [
    { word: "poet", pos: "noun" },
    { word: "poetic", pos: "adjective" },
    { word: "poetically", pos: "adverb" }
  ],
  ICON: [
    { word: "icon", pos: "noun" },
    { word: "iconic", pos: "adjective" },
    { word: "iconically", pos: "adverb" }
  ],
  ECONOMY: [
    { word: "economy", pos: "noun" },
    { word: "economic", pos: "adjective" },
    { word: "economically", pos: "adverb" }
  ],
  TYPE: [
    { word: "type", pos: "noun" },
    { word: "typical", pos: "adjective" },
    { word: "typically", pos: "adverb" }
  ],
  ENTHUSIASM: [
    { word: "enthusiasm", pos: "noun" },
    { word: "enthusiastic", pos: "adjective" },
    { word: "enthusiastically", pos: "adverb" }
  ],
  ENCOURAGE: [
    { word: "encouragement", pos: "noun" },
    { word: "encourage", pos: "verb" },
    { word: "encouraging", pos: "adjective" }
  ],
  CIRCLE: [
    { word: "circle", pos: "noun" },
    { word: "encircle", pos: "verb" },
    { word: "circular", pos: "adjective" }
  ],
  POWER: [
    { word: "power", pos: "noun" },
    { word: "empower", pos: "verb" },
    { word: "powerful", pos: "adjective" }
  ],
  SURE: [
    { word: "sure", pos: "adjective" },
    { word: "ensure", pos: "verb" },
    { word: "surely", pos: "adverb" }
  ],
  DANGER: [
    { word: "danger", pos: "noun" },
    { word: "endanger", pos: "verb" },
    { word: "endangered", pos: "adjective" }
  ],
  LARGE: [
    { word: "large", pos: "adjective" },
    { word: "enlarge", pos: "verb" },
    { word: "largely", pos: "adverb" }
  ],
  ABLE: [
    { word: "able", pos: "adjective" },
    { word: "enable", pos: "verb" },
    { word: "ability", pos: "noun" }
  ],
  BRIGHT: [
    { word: "bright", pos: "adjective" },
    { word: "brighten", pos: "verb" },
    { word: "brightly", pos: "adverb" }
  ],
  BROAD: [
    { word: "broad", pos: "adjective" },
    { word: "broaden", pos: "verb" },
    { word: "broadly", pos: "adverb" }
  ],
  DARK: [
    { word: "dark", pos: "adjective" },
    { word: "darken", pos: "verb" },
    { word: "darkness", pos: "noun" }
  ],
  DEEP: [
    { word: "deep", pos: "adjective" },
    { word: "deepen", pos: "verb" },
    { word: "deeply", pos: "adverb" }
  ],
  LESS: [
    { word: "less", pos: "adjective" },
    { word: "lessen", pos: "verb" },
    { word: "lesser", pos: "adjective" }
  ],
  LIGHT: [
    { word: "light", pos: "noun" },
    { word: "lighten", pos: "verb" },
    { word: "lightly", pos: "adverb" }
  ],
  SHORT: [
    { word: "short", pos: "adjective" },
    { word: "shorten", pos: "verb" },
    { word: "shortly", pos: "adverb" }
  ],
  WIDE: [
    { word: "wide", pos: "adjective" },
    { word: "widen", pos: "verb" },
    { word: "widely", pos: "adverb" }
  ],
  WORSE: [
    { word: "worse", pos: "adjective" },
    { word: "worsen", pos: "verb" },
    { word: "worst", pos: "adjective" }
  ],
  DEVELOP: [
    { word: "development", pos: "noun" },
    { word: "develop", pos: "verb" },
    { word: "developing", pos: "adjective" }
  ],
  ANNOUNCE: [
    { word: "announcement", pos: "noun" },
    { word: "announce", pos: "verb" },
    { word: "announced", pos: "adjective" }
  ],
  IMPROVE: [
    { word: "improvement", pos: "noun" },
    { word: "improve", pos: "verb" },
    { word: "improved", pos: "adjective" }
  ],
  AMUSE: [
    { word: "amusement", pos: "noun" },
    { word: "amuse", pos: "verb" },
    { word: "amusing", pos: "adjective" }
  ]
};

/* Short "why" notes shown in the Word Lab after the formation step. */
const FORMATION_NOTES = {
  government: "GOVERN + -ment → government (noun).",
  requirement: "REQUIRE + -ment → requirement (noun).",
  practical: "PRACTICE → practical (adjective). The -al suffix builds an adjective.",
  achievement: "ACHIEVE + -ment → achievement (noun).",
  agreement: "AGREE + -ment → agreement (noun).",
  equipment: "EQUIP + -ment → equipment (uncountable noun).",
  excitement: "EXCITE + -ment → excitement (uncountable noun).",
  energetic: "ENERGY → energetic (adjective). The y changes to e before -tic.",
  enrich: "RICH → enrich (verb). The en- prefix means “make”.",
  argument: "ARGUE → argument (noun). Notice the dropped -e.",
  arrangement: "ARRANGE + -ment → arrangement (noun).",
  strengthen: "STRONG → strengthen (verb). The -en suffix builds a verb.",
  amazement: "AMAZE + -ment → amazement (uncountable noun).",
  disappointment: "DISAPPOINT + -ment → disappointment (uncountable noun).",
  dramatic: "DRAMA + -tic → dramatic (adjective).",
  scientific: "SCIENCE → scientific (adjective). The stem changes to scienti-.",
  heroic: "HERO + -ic → heroic (adjective).",
  poetic: "POET + -ic → poetic (adjective).",
  iconic: "ICON + -ic → iconic (adjective).",
  economic: "ECONOMY → economic (adjective).",
  typical: "TYPE → typical (adjective).",
  enthusiastic: "ENTHUSIASM → enthusiastic (adjective).",
  encouragement: "ENCOURAGE + -ment → encouragement (uncountable noun).",
  encourage: "COURAGE → encourage (verb). en- + courage = give courage.",
  encouraging: "ENCOURAGE → encouraging (adjective / present participle).",
  encircle: "CIRCLE → encircle (verb). The en- prefix adds “put into”.",
  powerful: "POWER + -ful → powerful (adjective).",
  ensure: "SURE → ensure (verb). en- + sure = make certain.",
  endanger: "DANGER → endanger (verb). en- + danger = put in danger.",
  endangered: "ENDANGER → endangered (past participle used as an adjective).",
  enlarge: "LARGE → enlarge (verb). en- + large = make larger.",
  enable: "ABLE → enable (verb). en- + able = make able.",
  brighten: "BRIGHT + -en → brighten (verb).",
  broaden: "BROAD + -en → broaden (verb).",
  deepen: "DEEP + -en → deepen (verb).",
  lessen: "LESS + -en → lessen (verb).",
  shorten: "SHORT + -en → shorten (verb).",
  widen: "WIDE + -en → widen (verb).",
  lighten: "LIGHT + -en → lighten (verb).",
  worsen: "WORSE + -en → worsen (verb).",
  empower: "POWER → empower (verb). em- + power = give power to.",
  development: "DEVELOP + -ment → development (noun).",
  announcement: "ANNOUNCE + -ment → announcement (noun).",
  improvement: "IMPROVE + -ment → improvement (noun)."
};

const EXERCISES = [
  {
    id: 1,
    difficulty: 1,
    sentence: "Several {1} have introduced new safety {2}. The news was {3} unnoticed by the public.",
    slots: [
      {
        base: "GOVERN",
        form: "government",
        pos: "noun",
        family: "GOVERN",
        grammar: {
          options: [
            { word: "government", label: "singular" },
            { word: "governments", label: "plural" }
          ],
          correct: "governments",
          markers: ["Several"],
          why: "“Several” signals a plural countable noun, so add -s: governments."
        }
      },
      {
        base: "REQUIRE",
        form: "requirement",
        pos: "noun",
        family: "REQUIRE",
        grammar: {
          options: [
            { word: "requirement", label: "singular" },
            { word: "requirements", label: "plural" }
          ],
          correct: "requirements",
          markers: ["safety"],
          why: "“New safety requirements” names several rules; the countable noun takes -s."
        }
      },
      {
        base: "PRACTICE",
        form: "practical",
        pos: "adverb",
        family: "PRACTICE",
        grammar: {
          options: [
            { word: "practical", label: "adjective" },
            { word: "practically", label: "adverb" }
          ],
          correct: "practically",
          markers: ["unnoticed"],
          why: "“Unnoticed” is an adjective. The adverb practically modifies it."
        }
      }
    ]
  },
  {
    id: 2,
    difficulty: 1,
    sentence: "All his latest {1} were praised, and a formal {2} was signed.",
    slots: [
      {
        base: "ACHIEVE",
        form: "achievement",
        pos: "noun",
        family: "ACHIEVE",
        grammar: {
          options: [
            { word: "achievement", label: "singular" },
            { word: "achievements", label: "plural" }
          ],
          correct: "achievements",
          markers: ["All", "were"],
          why: "“All … were” shows a plural subject: achievements."
        }
      },
      {
        base: "AGREE",
        form: "agreement",
        pos: "noun",
        family: "AGREE",
        grammar: {
          options: [
            { word: "agreement", label: "singular" },
            { word: "agreements", label: "plural" }
          ],
          correct: "agreement",
          markers: ["a formal"],
          why: "“A formal …” calls for a singular countable noun: agreement."
        }
      }
    ]
  },
  {
    id: 3,
    difficulty: 3,
    sentence: "With the new {1} in place, the students had real {2} and worked {3} to {4} the project.",
    slots: [
      {
        base: "EQUIP",
        form: "equipment",
        pos: "noun",
        family: "EQUIP",
        grammar: {
          options: [
            { word: "equipment", label: "uncountable" },
            { word: "equipments", label: "incorrect plural" }
          ],
          correct: "equipment",
          markers: ["new"],
          why: "Equipment is uncountable, so it has no plural -s here."
        }
      },
      {
        base: "EXCITE",
        form: "excitement",
        pos: "noun",
        family: "EXCITE",
        grammar: {
          options: [
            { word: "excitement", label: "uncountable" },
            { word: "excitements", label: "incorrect plural" }
          ],
          correct: "excitement",
          markers: ["real"],
          why: "“Real excitement” — excitement is uncountable here."
        }
      },
      {
        base: "ENERGY",
        form: "energetic",
        pos: "adverb",
        family: "ENERGY",
        grammar: {
          options: [
            { word: "energetic", label: "adjective" },
            { word: "energetically", label: "adverb" }
          ],
          correct: "energetically",
          markers: ["worked"],
          why: "“Worked” is a verb; use the adverb energetically."
        }
      },
      {
        base: "RICH",
        form: "enrich",
        pos: "verb",
        family: "RICH",
        grammar: {
          options: [
            { word: "enrich", label: "base verb" },
            { word: "enriched", label: "past / V3" },
            { word: "enriching", label: "-ing form" },
            { word: "enriches", label: "3rd person" }
          ],
          correct: "enrich",
          markers: ["to"],
          why: "After “to”, use the base verb enrich."
        }
      }
    ]
  },
  {
    id: 4,
    difficulty: 2,
    sentence: "After several {1}, an {2} was reached. It really {3} the team.",
    slots: [
      {
        base: "ARGUE",
        form: "argument",
        pos: "noun",
        family: "ARGUE",
        grammar: {
          options: [
            { word: "argument", label: "singular" },
            { word: "arguments", label: "plural" }
          ],
          correct: "arguments",
          markers: ["several"],
          why: "“Several” + plural noun: arguments."
        }
      },
      {
        base: "ARRANGE",
        form: "arrangement",
        pos: "noun",
        family: "ARRANGE",
        grammar: {
          options: [
            { word: "arrangement", label: "singular" },
            { word: "arrangements", label: "plural" }
          ],
          correct: "arrangement",
          markers: ["an"],
          why: "“An” before the noun calls for the singular arrangement."
        }
      },
      {
        base: "STRONG",
        form: "strengthen",
        pos: "verb",
        family: "STRONG",
        grammar: {
          options: [
            { word: "strengthen", label: "base verb" },
            { word: "strengthened", label: "past / V3" },
            { word: "strengthening", label: "-ing form" },
            { word: "strengthens", label: "3rd person" }
          ],
          correct: "strengthened",
          markers: ["was reached"],
          why: "The past-tense narrative (“was reached”) calls for the past form strengthened."
        }
      }
    ]
  },
  {
    id: 5,
    difficulty: 2,
    sentence: "To our {1}, the new park was not at all interesting, and the children's {2} was {3} obvious.",
    slots: [
      {
        base: "AMAZE",
        form: "amazement",
        pos: "noun",
        family: "AMAZE",
        grammar: {
          options: [
            { word: "amazement", label: "uncountable" },
            { word: "amazements", label: "incorrect plural" }
          ],
          correct: "amazement",
          markers: ["our"],
          why: "“To our …” — amazement is an uncountable noun with no plural -s."
        }
      },
      {
        base: "DISAPPOINT",
        form: "disappointment",
        pos: "noun",
        family: "DISAPPOINT",
        grammar: {
          options: [
            { word: "disappointment", label: "uncountable" },
            { word: "disappointments", label: "incorrect plural" }
          ],
          correct: "disappointment",
          markers: ["children's"],
          why: "The possessive is followed by the uncountable noun disappointment."
        }
      },
      {
        base: "DRAMA",
        form: "dramatic",
        pos: "adverb",
        family: "DRAMA",
        grammar: {
          options: [
            { word: "dramatic", label: "adjective" },
            { word: "dramatically", label: "adverb" }
          ],
          correct: "dramatically",
          markers: ["obvious"],
          why: "“Obvious” is an adjective; dramatically modifies it."
        }
      }
    ]
  },
  {
    id: 6,
    difficulty: 1,
    sentence: "The {1} community praised the {2} efforts of the rescue team.",
    slots: [
      {
        base: "SCIENCE",
        form: "scientific",
        pos: "adjective",
        family: "SCIENCE",
        grammar: {
          options: [
            { word: "scientific", label: "adjective" },
            { word: "scientifically", label: "adverb" }
          ],
          correct: "scientific",
          markers: ["community"],
          why: "A noun follows, so use the adjective scientific."
        }
      },
      {
        base: "HERO",
        form: "heroic",
        pos: "adjective",
        family: "HERO",
        grammar: {
          options: [
            { word: "heroic", label: "adjective" },
            { word: "heroically", label: "adverb" }
          ],
          correct: "heroic",
          markers: ["efforts"],
          why: "“Efforts” is a noun; heroic modifies it."
        }
      }
    ]
  },
  {
    id: 7,
    difficulty: 1,
    sentence: "The rescuers acted {1} and gave everyone great {2}.",
    slots: [
      {
        base: "HERO",
        form: "heroic",
        pos: "adverb",
        family: "HERO",
        grammar: {
          options: [
            { word: "heroic", label: "adjective" },
            { word: "heroically", label: "adverb" }
          ],
          correct: "heroically",
          markers: ["acted"],
          why: "“Acted” is a verb; use the adverb heroically."
        }
      },
      {
        base: "ENCOURAGE",
        form: "encouragement",
        pos: "noun",
        family: "ENCOURAGE",
        grammar: {
          options: [
            { word: "encouragement", label: "uncountable" },
            { word: "encouragements", label: "incorrect plural" }
          ],
          correct: "encouragement",
          markers: ["great"],
          why: "“Great encouragement” — uncountable, so no plural -s."
        }
      }
    ]
  },
  {
    id: 8,
    difficulty: 2,
    sentence: "Her {1} language and the {2} tension made the novel {3}.",
    slots: [
      {
        base: "POET",
        form: "poetic",
        pos: "adjective",
        family: "POET",
        grammar: {
          options: [
            { word: "poetic", label: "adjective" },
            { word: "poetically", label: "adverb" }
          ],
          correct: "poetic",
          markers: ["language"],
          why: "“Language” is a noun; use the adjective poetic."
        }
      },
      {
        base: "DRAMA",
        form: "dramatic",
        pos: "adjective",
        family: "DRAMA",
        grammar: {
          options: [
            { word: "dramatic", label: "adjective" },
            { word: "dramatically", label: "adverb" }
          ],
          correct: "dramatic",
          markers: ["tension"],
          why: "“Tension” is a noun; use the adjective dramatic."
        }
      },
      {
        base: "ICON",
        form: "iconic",
        pos: "adjective",
        family: "ICON",
        grammar: {
          options: [
            { word: "iconic", label: "adjective" },
            { word: "iconically", label: "adverb" }
          ],
          correct: "iconic",
          markers: ["novel"],
          why: "After “made the novel”, a subject-complement adjective is needed: iconic."
        }
      }
    ]
  },
  {
    id: 9,
    difficulty: 1,
    sentence: "The debate was {1} and focused on {2} growth.",
    slots: [
      {
        base: "ENERGY",
        form: "energetic",
        pos: "adjective",
        family: "ENERGY",
        grammar: {
          options: [
            { word: "energetic", label: "adjective" },
            { word: "energetically", label: "adverb" }
          ],
          correct: "energetic",
          markers: ["was"],
          why: "After “was”, an adjective describes the debate: energetic."
        }
      },
      {
        base: "ECONOMY",
        form: "economic",
        pos: "adjective",
        family: "ECONOMY",
        grammar: {
          options: [
            { word: "economic", label: "adjective" },
            { word: "economically", label: "adverb" }
          ],
          correct: "economic",
          markers: ["growth"],
          why: "“Growth” is a noun; use the adjective economic."
        }
      }
    ]
  },
  {
    id: 10,
    difficulty: 1,
    sentence: "The minister spoke {1} about the need to {2} cooperation.",
    slots: [
      {
        base: "ENERGY",
        form: "energetic",
        pos: "adverb",
        family: "ENERGY",
        grammar: {
          options: [
            { word: "energetic", label: "adjective" },
            { word: "energetically", label: "adverb" }
          ],
          correct: "energetically",
          markers: ["spoke"],
          why: "“Spoke” is a verb; use the adverb energetically."
        }
      },
      {
        base: "STRONG",
        form: "strengthen",
        pos: "verb",
        family: "STRONG",
        grammar: {
          options: [
            { word: "strengthen", label: "base verb" },
            { word: "strengthened", label: "past / V3" },
            { word: "strengthening", label: "-ing form" }
          ],
          correct: "strengthen",
          markers: ["need to"],
          why: "After “to”, use the base verb strengthen."
        }
      }
    ]
  },
  {
    id: 11,
    difficulty: 1,
    sentence: "It is {1} for such solutions to be {2} impossible to implement without extra funding.",
    slots: [
      {
        base: "TYPE",
        form: "typical",
        pos: "adjective",
        family: "TYPE",
        grammar: {
          options: [
            { word: "typical", label: "adjective" },
            { word: "typically", label: "adverb" }
          ],
          correct: "typical",
          markers: ["It is"],
          why: "After “It is”, an adjective is needed: typical."
        }
      },
      {
        base: "PRACTICE",
        form: "practical",
        pos: "adverb",
        family: "PRACTICE",
        grammar: {
          options: [
            { word: "practical", label: "adjective" },
            { word: "practically", label: "adverb" }
          ],
          correct: "practically",
          markers: ["impossible"],
          why: "“Impossible” is an adjective; practically modifies it."
        }
      }
    ]
  },
  {
    id: 12,
    difficulty: 1,
    sentence: "The volunteers worked {1}, and it surely is {2} others to do the same right now.",
    slots: [
      {
        base: "ENTHUSIASM",
        form: "enthusiastic",
        pos: "adverb",
        family: "ENTHUSIASM",
        grammar: {
          options: [
            { word: "enthusiastic", label: "adjective" },
            { word: "enthusiastically", label: "adverb" }
          ],
          correct: "enthusiastically",
          markers: ["worked"],
          why: "“Worked” is a verb; use the adverb enthusiastically."
        }
      },
      {
        base: "ENCOURAGE",
        form: "encouraging",
        pos: "adjective",
        family: "ENCOURAGE",
        grammar: {
          options: [
            { word: "encouraging", label: "present participle" },
            { word: "encouraged", label: "past participle" }
          ],
          correct: "encouraging",
          markers: ["is"],
          why: "The present progressive “is encouraging” describes the ongoing effect."
        }
      }
    ]
  },
  {
    id: 13,
    difficulty: 2,
    sentence: "Digital tools have {1} small businesses to grow; they also help to {2} their market reach. Besides, they support the {3} of local communities.",
    slots: [
      {
        base: "ABLE",
        form: "enable",
        pos: "verb",
        family: "ABLE",
        grammar: {
          options: [
            { word: "enable", label: "base verb" },
            { word: "enabled", label: "past / V3" },
            { word: "enabling", label: "-ing form" }
          ],
          correct: "enabled",
          markers: ["have"],
          why: "After “have”, use the past participle enabled."
        }
      },
      {
        base: "LARGE",
        form: "enlarge",
        pos: "verb",
        family: "LARGE",
        grammar: {
          options: [
            { word: "enlarge", label: "base verb" },
            { word: "enlarged", label: "past / V3" },
            { word: "enlarging", label: "-ing form" }
          ],
          correct: "enlarge",
          markers: ["help to"],
          why: "After “to”, use the base verb enlarge."
        }
      },
      {
        base: "DEVELOP",
        form: "development",
        pos: "noun",
        family: "DEVELOP",
        grammar: {
          options: [
            { word: "development", label: "singular" },
            { word: "developments", label: "plural" }
          ],
          correct: "development",
          markers: ["the"],
          why: "After “the”, a noun is needed: development."
        }
      }
    ]
  },
  {
    id: 14,
    difficulty: 3,
    sentence: "We must {1} that the new rules do not {2} wildlife. We should also {3} local communities to protect {4} species.",
    slots: [
      {
        base: "SURE",
        form: "ensure",
        pos: "verb",
        family: "SURE",
        grammar: {
          options: [
            { word: "ensure", label: "base verb" },
            { word: "ensured", label: "past / V3" },
            { word: "ensuring", label: "-ing form" }
          ],
          correct: "ensure",
          markers: ["must"],
          why: "After “must”, use the base verb ensure."
        }
      },
      {
        base: "DANGER",
        form: "endanger",
        pos: "verb",
        family: "DANGER",
        grammar: {
          options: [
            { word: "endanger", label: "base verb" },
            { word: "endangered", label: "past / V3" },
            { word: "endangering", label: "-ing form" }
          ],
          correct: "endanger",
          markers: ["do not"],
          why: "After “do not”, use the base verb endanger."
        }
      },
      {
        base: "COURAGE",
        form: "encourage",
        pos: "verb",
        family: "ENCOURAGE",
        grammar: {
          options: [
            { word: "encourage", label: "base verb" },
            { word: "encouraged", label: "past / V3" },
            { word: "encouraging", label: "-ing form" }
          ],
          correct: "encourage",
          markers: ["should"],
          why: "After “should”, use the base verb encourage."
        }
      },
      {
        base: "DANGER",
        form: "endangered",
        pos: "adjective",
        family: "DANGER",
        grammar: {
          options: [
            { word: "endangered", label: "passive adjective" },
            { word: "endangering", label: "active -ing" }
          ],
          correct: "endangered",
          markers: ["species"],
          why: "“Species” is a noun; the passive adjective endangered describes it."
        }
      }
    ]
  },
  {
    id: 15,
    difficulty: 2,
    sentence: "The ancient city was {1} by massive walls. This gave the rulers a {2} position and helped them {3} their control.",
    slots: [
      {
        base: "CIRCLE",
        form: "encircle",
        pos: "verb",
        family: "CIRCLE",
        grammar: {
          options: [
            { word: "encircle", label: "base verb" },
            { word: "encircled", label: "past / V3" },
            { word: "encircling", label: "-ing form" }
          ],
          correct: "encircled",
          markers: ["was"],
          why: "“Was … by” is passive, so use the past participle encircled."
        }
      },
      {
        base: "POWER",
        form: "powerful",
        pos: "adjective",
        family: "POWER",
        grammar: {
          options: [
            { word: "powerful", label: "adjective" },
            { word: "powerfully", label: "adverb" }
          ],
          correct: "powerful",
          markers: ["position"],
          why: "“Position” is a noun; use the adjective powerful."
        }
      },
      {
        base: "STRONG",
        form: "strengthen",
        pos: "verb",
        family: "STRONG",
        grammar: {
          options: [
            { word: "strengthen", label: "base verb" },
            { word: "strengthened", label: "past / V3" },
            { word: "strengthening", label: "-ing form" }
          ],
          correct: "strengthen",
          markers: ["helped them"],
          why: "After “helped them”, use the bare infinitive strengthen."
        }
      }
    ]
  },
  {
    id: 16,
    difficulty: 1,
    sentence: "It got dark and the lamps {1} the street.",
    slots: [
      {
        base: "BRIGHT",
        form: "brighten",
        pos: "verb",
        family: "BRIGHT",
        grammar: {
          options: [
            { word: "brighten", label: "base verb" },
            { word: "brightened", label: "past / V3" },
            { word: "brightening", label: "-ing form" }
          ],
          correct: "brightened",
          markers: ["got dark"],
          why: "The past narrative (“got dark”) calls for the past form brightened."
        }
      }
    ]
  },
  {
    id: 17,
    difficulty: 1,
    sentence: "The discussion has {1} and {2} the main topic of the story.",
    slots: [
      {
        base: "DEEP",
        form: "deepen",
        pos: "verb",
        family: "DEEP",
        grammar: {
          options: [
            { word: "deepen", label: "base verb" },
            { word: "deepened", label: "past / V3" },
            { word: "deepening", label: "-ing form" }
          ],
          correct: "deepened",
          markers: ["has"],
          why: "After “has”, use the past participle deepened."
        }
      },
      {
        base: "BROAD",
        form: "broaden",
        pos: "verb",
        family: "BROAD",
        grammar: {
          options: [
            { word: "broaden", label: "base verb" },
            { word: "broadened", label: "past / V3" },
            { word: "broadening", label: "-ing form" }
          ],
          correct: "broadened",
          markers: ["has"],
          why: "The auxiliary “has” carries over to broadened."
        }
      }
    ]
  },
  {
    id: 18,
    difficulty: 1,
    sentence: "You can see that the new rules are {1} the burden and are {2} waiting times.",
    slots: [
      {
        base: "LESS",
        form: "lessen",
        pos: "verb",
        family: "LESS",
        grammar: {
          options: [
            { word: "lessen", label: "base verb" },
            { word: "lessening", label: "present participle" },
            { word: "lessened", label: "past participle" }
          ],
          correct: "lessening",
          markers: ["are"],
          why: "After “are”, the present participle lessening fits the ongoing change."
        }
      },
      {
        base: "SHORT",
        form: "shorten",
        pos: "verb",
        family: "SHORT",
        grammar: {
          options: [
            { word: "shorten", label: "base verb" },
            { word: "shortening", label: "present participle" },
            { word: "shortened", label: "past participle" }
          ],
          correct: "shortening",
          markers: ["are"],
          why: "After “are”, use the present participle shortening."
        }
      }
    ]
  },
  {
    id: 19,
    difficulty: 1,
    sentence: "The new policy aims to {1} the scope of the program and to {2} cooperation.",
    slots: [
      {
        base: "WIDE",
        form: "widen",
        pos: "verb",
        family: "WIDE",
        grammar: {
          options: [
            { word: "widen", label: "base verb" },
            { word: "widened", label: "past / V3" },
            { word: "widening", label: "-ing form" }
          ],
          correct: "widen",
          markers: ["aims to"],
          why: "After “to”, use the base verb widen."
        }
      },
      {
        base: "STRONG",
        form: "strengthen",
        pos: "verb",
        family: "STRONG",
        grammar: {
          options: [
            { word: "strengthen", label: "base verb" },
            { word: "strengthened", label: "past / V3" },
            { word: "strengthening", label: "-ing form" }
          ],
          correct: "strengthen",
          markers: ["and to"],
          why: "After “to”, use the base verb strengthen."
        }
      }
    ]
  },
  {
    id: 20,
    difficulty: 2,
    sentence: "The results were {1} analysed before the {2} was made public, and the first {3} are already visible.",
    slots: [
      {
        base: "SCIENCE",
        form: "scientific",
        pos: "adverb",
        family: "SCIENCE",
        grammar: {
          options: [
            { word: "scientific", label: "adjective" },
            { word: "scientifically", label: "adverb" }
          ],
          correct: "scientifically",
          markers: ["analysed"],
          why: "“Analysed” is a verb; scientifically modifies it."
        }
      },
      {
        base: "ANNOUNCE",
        form: "announcement",
        pos: "noun",
        family: "ANNOUNCE",
        grammar: {
          options: [
            { word: "announcement", label: "singular" },
            { word: "announcements", label: "plural" }
          ],
          correct: "announcement",
          markers: ["the"],
          why: "After “the”, use the singular noun announcement."
        }
      },
      {
        base: "IMPROVE",
        form: "improvement",
        pos: "noun",
        family: "IMPROVE",
        grammar: {
          options: [
            { word: "improvement", label: "singular" },
            { word: "improvements", label: "plural" }
          ],
          correct: "improvements",
          markers: ["are"],
          why: "“Are” signals a plural subject: improvements."
        }
      }
    ]
  },
  {
    id: 21,
    difficulty: 2,
    sentence: "She is {1} very {2} about poetry and reads verses {3}.",
    slots: [
      {
        base: "TYPE",
        form: "typical",
        pos: "adverb",
        family: "TYPE",
        grammar: {
          options: [
            { word: "typical", label: "adjective" },
            { word: "typically", label: "adverb" }
          ],
          correct: "typically",
          markers: ["very"],
          why: "Typically modifies “very enthusiastic” — an adverb."
        }
      },
      {
        base: "ENTHUSIASM",
        form: "enthusiastic",
        pos: "adjective",
        family: "ENTHUSIASM",
        grammar: {
          options: [
            { word: "enthusiastic", label: "adjective" },
            { word: "enthusiastically", label: "adverb" }
          ],
          correct: "enthusiastic",
          markers: ["very"],
          why: "After “is very”, use the adjective enthusiastic."
        }
      },
      {
        base: "POET",
        form: "poetic",
        pos: "adverb",
        family: "POET",
        grammar: {
          options: [
            { word: "poetic", label: "adjective" },
            { word: "poetically", label: "adverb" }
          ],
          correct: "poetically",
          markers: ["reads"],
          why: "“Reads” is a verb; use the adverb poetically."
        }
      }
    ]
  },
  {
    id: 22,
    difficulty: 2,
    sentence: "The project aims to {1} women {2} and bring a lot of {3}.",
    slots: [
      {
        base: "POWER",
        form: "empower",
        pos: "verb",
        family: "POWER",
        grammar: {
          options: [
            { word: "empower", label: "base verb" },
            { word: "empowered", label: "past / V3" },
            { word: "empowering", label: "-ing form" }
          ],
          correct: "empower",
          markers: ["aims to"],
          why: "After “to”, use the base verb empower."
        }
      },
      {
        base: "ECONOMY",
        form: "economic",
        pos: "adverb",
        family: "ECONOMY",
        grammar: {
          options: [
            { word: "economic", label: "adjective" },
            { word: "economically", label: "adverb" }
          ],
          correct: "economically",
          markers: ["women"],
          why: "The adverb economically sits after the object “women” and modifies empower."
        }
      },
      {
        base: "IMPROVE",
        form: "improvement",
        pos: "noun",
        family: "IMPROVE",
        grammar: {
          options: [
            { word: "improvement", label: "singular" },
            { word: "improvements", label: "plural" }
          ],
          correct: "improvements",
          markers: ["a lot of"],
          why: "“A lot of” + plural countable noun: improvements."
        }
      }
    ]
  },
  {
    id: 23,
    difficulty: 1,
    sentence: "The sky began to {1} as the sun rose, and his mood started to {2}.",
    slots: [
      {
        base: "LIGHT",
        form: "lighten",
        pos: "verb",
        family: "LIGHT",
        grammar: {
          options: [
            { word: "lighten", label: "base verb" },
            { word: "lightened", label: "past / V3" },
            { word: "lightening", label: "-ing form" }
          ],
          correct: "lighten",
          markers: ["began to"],
          why: "After “to”, use the base verb lighten."
        }
      },
      {
        base: "WORSE",
        form: "worsen",
        pos: "verb",
        family: "WORSE",
        grammar: {
          options: [
            { word: "worsen", label: "base verb" },
            { word: "worsened", label: "past / V3" },
            { word: "worsening", label: "-ing form" }
          ],
          correct: "worsen",
          markers: ["started to"],
          why: "After “to”, use the base verb worsen."
        }
      }
    ]
  }
];

const REFERENCE = {
  nouns: [
    ["achieve", "achievement"],
    ["agree", "agreement"],
    ["announce", "announcement"],
    ["argue", "argument"],
    ["arrange", "arrangement"],
    ["develop", "development"],
    ["encourage", "encouragement"],
    ["equip", "equipment"],
    ["excite", "excitement"],
    ["govern", "government"],
    ["improve", "improvement"],
    ["require", "requirement"],
    ["amaze", "amazement"],
    ["amuse", "amusement"],
    ["disappoint", "disappointment"]
  ],
  adjectives: [
    ["science", "scientific", "scientifically"],
    ["hero", "heroic", "heroically"],
    ["poet", "poetic", "poetically"],
    ["drama", "dramatic", "dramatically"],
    ["icon", "iconic", "iconically"],
    ["energy", "energetic", "energetically"],
    ["economy", "economic", "economically"],
    ["practice", "practical", "practically"],
    ["type", "typical", "typically"],
    ["enthusiasm", "enthusiastic", "enthusiastically"]
  ],
  verbs: [
    ["able", "enable"],
    ["rich", "enrich"],
    ["large", "enlarge"],
    ["danger", "endanger"],
    ["sure", "ensure"],
    ["courage", "encourage"],
    ["circle", "encircle"],
    ["power", "empower"],
    ["bright", "brighten"],
    ["broad", "broaden"],
    ["dark", "darken"],
    ["deep", "deepen"],
    ["less", "lessen"],
    ["light", "lighten"],
    ["short", "shorten"],
    ["strong", "strengthen"],
    ["wide", "widen"],
    ["worse", "worsen"]
  ]
};

window.WORDCRAFT_DATA = {
  families: WORD_FAMILIES,
  formationNotes: FORMATION_NOTES,
  exercises: EXERCISES,
  reference: REFERENCE
};
