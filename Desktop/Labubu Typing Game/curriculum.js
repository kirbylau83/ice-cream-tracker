// 15-lesson curriculum. Each lesson maps 1:1 to a Labubu character.
// Passing thresholds ramp from 15 wpm / 90% at L1 to 35 wpm / 95% at L15.

const LESSONS = [
  {
    id: "L1",
    title: "The Home Team",
    description: "Meet the home row — your fingers' resting place.",
    keysIntroduced: ["a", "s", "d", "f", "j", "k", "l", ";"],
    drills: [
      "asdf jkl; asdf jkl; asdf jkl;",
      "fad sad lad dad jak sal fad",
      "ask dad; sad lad; a sad lass",
    ],
    quizPassage:
      "a sad lad asks a dad; a lass adds all salads; a fad falls fast and a lad jaks a flask",
    passingScore: { wpm: 15, accuracy: 90 },
    rewardCharacterId: 1,
  },
  {
    id: "L2",
    title: "Top of the World",
    description: "Reach up to the top row: q, w, e, r, t, y, u, i, o, p.",
    keysIntroduced: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    drills: [
      "qwer tyui op qwer tyui op",
      "quit type wire prow tore",
      "we type quiet poetry for you",
    ],
    quizPassage:
      "type quietly while you write poetry; we quote our tired poets to your quiet outer party",
    passingScore: { wpm: 17, accuracy: 90 },
    rewardCharacterId: 2,
  },
  {
    id: "L3",
    title: "Down Low",
    description: "Dive for the bottom row: z, x, c, v, b, n, m.",
    keysIntroduced: ["z", "x", "c", "v", "b", "n", "m"],
    drills: [
      "zxcv bnm, zxcv bnm, zxcv bnm",
      "buzz exam crazy jumbo vexed",
      "zebra mix, cozy van, brown club",
    ],
    quizPassage:
      "a cozy zebra and a brown bat mix jazz music; vex the mob, clamber next, and examine the maze",
    passingScore: { wpm: 18, accuracy: 90 },
    rewardCharacterId: 3,
  },
  {
    id: "L4",
    title: "By the Numbers",
    description: "Add the number row: 1234567890.",
    keysIntroduced: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
    drills: [
      "1234 5678 90 1234 5678 90",
      "room 101, page 42, flight 2025",
      "3 cats, 8 dogs, 12 fish, 40 ants",
    ],
    quizPassage:
      "in 2025 we counted 42 stars, 19 moons, and 8 small planets; room 101 held 3 cats and 7 dogs",
    passingScore: { wpm: 19, accuracy: 90 },
    rewardCharacterId: 4,
  },
  {
    id: "L5",
    title: "Stand Tall",
    description: "Shift for capitals. Lowercase and uppercase together.",
    keysIntroduced: ["Shift"],
    drills: [
      "Aa Bb Cc Dd Ee Ff Gg Hh",
      "Anna Ben Cara Dan Eve Finn",
      "Go Home, See Sam, Try Again",
    ],
    quizPassage:
      "Anna and Ben ran home; Cara and Dan met Eve at the Park; Finn said Hello to everyone on Tuesday",
    passingScore: { wpm: 20, accuracy: 90 },
    rewardCharacterId: 5,
  },
  {
    id: "L6",
    title: "Signs of Life",
    description: "Basic symbols: period, comma, question, exclamation.",
    keysIntroduced: [".", ",", "?", "!"],
    drills: [
      "hello, world. how are you? fine!",
      "yes, no, maybe. why not? go!",
      "wait, stop. look! listen, please.",
    ],
    quizPassage:
      "hello, friend. are you ready? great! let us go, slowly at first, then faster. ready, set, jump!",
    passingScore: { wpm: 22, accuracy: 91 },
    rewardCharacterId: 6,
  },
  {
    id: "L7",
    title: "Everyday Words",
    description: "Strings of common English words for fluency.",
    keysIntroduced: [],
    drills: [
      "the and for you with have this",
      "about after again every where",
      "people think water little right",
    ],
    quizPassage:
      "the people have a little water and every time they think about it they know they will find the right way",
    passingScore: { wpm: 24, accuracy: 91 },
    rewardCharacterId: 7,
  },
  {
    id: "L8",
    title: "Short Sentences",
    description: "Complete thoughts, one sentence at a time.",
    keysIntroduced: [],
    drills: [
      "The cat sat on the soft mat.",
      "We read books in the warm sun.",
      "She ran home before the storm.",
    ],
    quizPassage:
      "The small cat sat on the warm mat. We read three books by the window. She ran home right before the storm began.",
    passingScore: { wpm: 25, accuracy: 92 },
    rewardCharacterId: 8,
  },
  {
    id: "L9",
    title: "Speed Drill I",
    description: "Push your pace on familiar words.",
    keysIntroduced: [],
    drills: [
      "fast fast fast quick quick quick",
      "run jump skip hop leap dash bolt",
      "now or never, go go go, move it",
    ],
    quizPassage:
      "run and jump and skip and hop; move fast, move faster, never slow down; now is the time to go go go",
    passingScore: { wpm: 28, accuracy: 92 },
    rewardCharacterId: 9,
  },
  {
    id: "L10",
    title: "Punctuation Pro",
    description: "Colons, semicolons, quotes, and apostrophes.",
    keysIntroduced: [":", ";", "'", '"'],
    drills: [
      "she said: \"hello there, friend.\"",
      "it's fine; don't worry about it.",
      "items: apples, pears, and grapes.",
    ],
    quizPassage:
      "she said: \"it's fine; don't worry.\" the list had apples, pears, and grapes; we didn't forget a thing.",
    passingScore: { wpm: 28, accuracy: 92 },
    rewardCharacterId: 10,
  },
  {
    id: "L11",
    title: "Proper Names",
    description: "Mixed case words and proper nouns.",
    keysIntroduced: [],
    drills: [
      "Paris, Tokyo, London, Cairo, Lima",
      "Maya, Jorge, Priya, Chen, Rami",
      "Monday, March, December, Friday",
    ],
    quizPassage:
      "On Monday in March, Maya flew from London to Tokyo while Jorge and Priya met in Paris for the weekend.",
    passingScore: { wpm: 30, accuracy: 93 },
    rewardCharacterId: 11,
  },
  {
    id: "L12",
    title: "Longer Passages",
    description: "Sustained typing for two to three sentences.",
    keysIntroduced: [],
    drills: [
      "The quick brown fox jumps over the lazy dog near the river bank.",
      "Learning to type well is a skill that rewards patient, daily practice.",
      "Small steps each day become large gains across weeks and months.",
    ],
    quizPassage:
      "The quick brown fox jumps over the lazy dog. Learning to type well is a skill that rewards patient daily practice, and small steps each day become large gains over time.",
    passingScore: { wpm: 30, accuracy: 93 },
    rewardCharacterId: 12,
  },
  {
    id: "L13",
    title: "Mixed Drills",
    description: "Everything at once: letters, numbers, and symbols.",
    keysIntroduced: [],
    drills: [
      "Order #42 arrived at 9:30 a.m.",
      "Call 555-0100 for a free quote!",
      "Is it $19.99 or $29.99? Check it.",
    ],
    quizPassage:
      "Order #42 arrived at 9:30 a.m. on May 3, 2025; is the price $19.99 or $29.99? Please call 555-0100 for details!",
    passingScore: { wpm: 32, accuracy: 94 },
    rewardCharacterId: 13,
  },
  {
    id: "L14",
    title: "Paragraphs",
    description: "A full paragraph from start to finish.",
    keysIntroduced: [],
    drills: [
      "Typing is a quiet kind of craft. You cannot rush it, and you cannot fake it.",
      "Each word lands where your fingers send it, and practice makes the path easy.",
      "Soon you will type without looking, and the keyboard will feel like an old friend.",
    ],
    quizPassage:
      "Typing is a quiet kind of craft; you cannot rush it, and you cannot fake it. Each word lands where your fingers send it, and steady practice makes the path feel easy. Soon you will type without looking at the keys at all.",
    passingScore: { wpm: 33, accuracy: 94 },
    rewardCharacterId: 14,
  },
  {
    id: "L15",
    title: "Final Challenge",
    description: "The graduation test. Precision and pace, together.",
    keysIntroduced: [],
    drills: [
      "A journey of a thousand miles begins with a single step, and then another.",
      "The right tool, used with patience, turns a hard job into a quiet pleasure.",
      "Every expert was once a beginner who simply refused to stop practicing.",
    ],
    quizPassage:
      "A journey of a thousand miles begins with a single step, then another, and then a third. Every expert was once a beginner who refused to stop practicing, and every smooth line of text is built from a hundred small, careful keystrokes.",
    passingScore: { wpm: 35, accuracy: 95 },
    rewardCharacterId: 15,
  },
];

function getLesson(id) {
  return LESSONS.find((l) => l.id === id) || null;
}

function getLessonIndex(id) {
  return LESSONS.findIndex((l) => l.id === id);
}
