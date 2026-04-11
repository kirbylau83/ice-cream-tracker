// 15 Labubu avatars, each tied 1:1 to a curriculum lesson.
// Avatars render from a single 5x3 sprite sheet at assets/labubus.png,
// indexed by id (id 1 = row 0 col 0, id 15 = row 2 col 4).
// `emoji` is kept as a last-resort fallback only.

const SPRITE_URL = "assets/labubus.png";
const SPRITE_COLS = 5;
const SPRITE_ROWS = 3;

// Returns inline CSS that crops a single avatar out of the sprite sheet.
// Safe to drop into a style attribute. Background color shows through
// any tiny alignment gap around the circle.
function spriteStyle(character) {
  const idx = character.id - 1;
  const col = idx % SPRITE_COLS;
  const row = Math.floor(idx / SPRITE_COLS);
  const x = col * (100 / (SPRITE_COLS - 1)); // 0, 25, 50, 75, 100
  const y = row * (100 / (SPRITE_ROWS - 1)); // 0, 50, 100
  return (
    `background-image:url('${SPRITE_URL}');` +
    `background-size:${SPRITE_COLS * 100}% ${SPRITE_ROWS * 100}%;` +
    `background-position:${x}% ${y}%;` +
    `background-repeat:no-repeat;` +
    `background-color:${character.color};`
  );
}

const CHARACTERS = [
  {
    id: 1,
    lessonId: "L1",
    name: "Hoodie Wolf Labubu",
    description: "Grey-furred wolf Labubu in a cozy blue hoodie.",
    emoji: "🐺",
    color: "#7fb3d5",
    image: null,
  },
  {
    id: 2,
    lessonId: "L2",
    name: "Flower Dress Labubu",
    description: "Pink-furred Labubu in a flowery spring dress.",
    emoji: "🌸",
    color: "#f8c1d6",
    image: null,
  },
  {
    id: 3,
    lessonId: "L3",
    name: "Little Demon Labubu",
    description: "Red-furred, horned demon Labubu in a dark cloak.",
    emoji: "😈",
    color: "#d98880",
    image: null,
  },
  {
    id: 4,
    lessonId: "L4",
    name: "Scout Labubu",
    description: "Yellow-furred adventurer Labubu in a scout hat and gear.",
    emoji: "🧭",
    color: "#f7dc6f",
    image: null,
  },
  {
    id: 5,
    lessonId: "L5",
    name: "Astro Labubu",
    description: "Blue-furred astronaut Labubu inside a bubble helmet.",
    emoji: "🚀",
    color: "#85c1e9",
    image: null,
  },
  {
    id: 6,
    lessonId: "L6",
    name: "Trail Labubu",
    description: "Yellow-furred adventurer Labubu kitted out for the trail.",
    emoji: "🏕️",
    color: "#f4d35e",
    image: null,
  },
  {
    id: 7,
    lessonId: "L7",
    name: "Froggy Labubu",
    description: "Green-furred Labubu in a cozy frog-monster onesie.",
    emoji: "🐸",
    color: "#a9dfbf",
    image: null,
  },
  {
    id: 8,
    lessonId: "L8",
    name: "Dino Labubu",
    description: "Dino-furred Labubu with spines in a green dinosaur suit.",
    emoji: "🦖",
    color: "#82c99a",
    image: null,
  },
  {
    id: 9,
    lessonId: "L9",
    name: "Orbit Labubu",
    description: "Blue-furred astronaut Labubu, second of the cosmonaut twins.",
    emoji: "🪐",
    color: "#76b0db",
    image: null,
  },
  {
    id: 10,
    lessonId: "L10",
    name: "Panda Labubu",
    description: "Panda-costumed Labubu nibbling bamboo.",
    emoji: "🐼",
    color: "#ecf0f1",
    image: null,
  },
  {
    id: 11,
    lessonId: "L11",
    name: "Wizard Labubu",
    description: "Purple-furred wizard Labubu with a star hat and wand.",
    emoji: "🧙",
    color: "#bb8fce",
    image: null,
  },
  {
    id: 12,
    lessonId: "L12",
    name: "Lilac Labubu",
    description: "Plain purple-furred Labubu, calm and classic.",
    emoji: "💜",
    color: "#d2b4de",
    image: null,
  },
  {
    id: 13,
    lessonId: "L13",
    name: "Bowtie Labubu",
    description: "Purple-furred Labubu wearing a tidy neck bow.",
    emoji: "🎀",
    color: "#c39bd3",
    image: null,
  },
  {
    id: 14,
    lessonId: "L14",
    name: "Yeti Labubu",
    description: "White, fluffy yeti Labubu dusted in snowflakes.",
    emoji: "❄️",
    color: "#d6eaf8",
    image: null,
  },
  {
    id: 15,
    lessonId: "L15",
    name: "Bear Labubu",
    description: "Brown-furred Labubu in a snuggly bear costume.",
    emoji: "🐻",
    color: "#d7ba8a",
    image: null,
  },
];

function getCharacter(id) {
  return CHARACTERS.find((c) => c.id === id) || null;
}

function getCharacterForLesson(lessonId) {
  return CHARACTERS.find((c) => c.lessonId === lessonId) || null;
}

function renderCharacterCard(character, { size = "md" } = {}) {
  const el = document.createElement("div");
  el.className = `char-card char-card--${size}`;
  el.setAttribute("style", spriteStyle(character));
  el.setAttribute("aria-label", character.name);
  return el;
}
