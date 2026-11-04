// Lesson G1U12 L3 - transcribed from curriculum/content/G1U12-patterns-cycles.md
import type { PracticeItem } from "../u04";

export const G1U12L3_GOAL =
  "I can find the part that is missing in a pattern.";

export const G1U12L3_VOCAB = [
  { term: "Missing", def: "not there; a part that should be in the pattern is gone." },
  { term: "Gap", def: "the empty spot where the missing part belongs." },
  { term: "Belongs", def: "fits in a place; the gap has one part that belongs in it." },
];

export const G1U12L3_TEACHING = {
  workedExample:
    "Pattern: red, blue, red, ___, red, blue. Step 1: Find the core: red, blue. Step 2: Walk the core and count the places: red(1), blue(2) - red(1), gap(2) - red(1), blue(2). Step 3: The gap is at place 2 of the core. Place 2 is blue. Say it: the missing part is blue. Say it plainly: the gap has a place in the core. Find the place, and the core tells the part.",
  selfExplanation: {
    prompt: "How do you find a missing part?",
    choices: [
      "Count places in the core",
      "Guess a part I like",
    ],
    answer: "Count places in the core",
  },
  paired: "Pattern: dog, cat, dog, cat, ___, cat. What is missing? -> Dog (places: dog(1), cat(2) - the gap is place 1)",
  faded:
    "\"Pattern: A, B, B, A, ___, B. The core is A, B, B. The gap is at place 2. The missing part is ___.\" -> B",
};

export const G1U12L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Pattern: red, blue, red, ___, red, blue. What is missing?",
    answer: "Blue", accept: ["blue"],
    hints: [
      "What is the core?",
      "The core is red, blue. Count: red(1), blue(2), red(1), gap(2).",
      "The gap is at place 2. What part lives at place 2?",
    ],
    wrongFeedback:
      "Count places in the core: red(1), blue(2). The gap is at place 2.",
  },
  {
    n: 2, type: "short",
    question: "Pattern: ___, moon, star, moon, star, moon. What is missing?",
    answer: "Star", accept: ["star"],
    hints: [
      "Look at the shown parts. What two parts keep repeating?",
      "Moon and star repeat. Try the core as star, moon and check every shown part.",
      "The gap is at place 1. What part lives at place 1?",
    ],
    wrongFeedback:
      "The shown parts repeat star, moon. The gap is at place 1 of the core.",
  },
  {
    n: 3, type: "mc",
    question: "Pattern: dog, cat, dog, cat, ___, cat. What is missing?",
    choices: ["Cat", "Dog", "Bird"], answer: "Dog",
    hints: [
      "What is the core?",
      "The core is dog, cat. Count to the gap: dog(1), cat(2), dog(1), cat(2), gap(1).",
      "The gap is at place 1 - pick that part from the choices.",
    ],
    wrongFeedback:
      "The core is dog, cat. The gap is at place 1, where the dog goes.",
  },
  {
    n: 4, type: "short",
    question: "Pattern: A, B, B, A, ___, B, A, B, B. What is missing?",
    answer: "B",
    hints: [
      "What is the core? How many parts?",
      "The core is A, B, B. Count the places out loud until you reach the gap.",
      "The gap is at place 2 of a core. What letter lives at place 2?",
    ],
    wrongFeedback:
      "The core is A, B, B. Count to the gap: A(1), B(2), B(3) - A(1), gap(2). Place 2 is B.",
  },
  {
    n: 5, type: "short",
    question: "A row of flags goes: red, yellow, yellow, red, yellow, ___. One flag fell down. It is the last flag in the row. What colour is the missing flag?",
    answer: "Yellow", accept: ["yellow"],
    hints: [
      "What is the core of the flag pattern?",
      "The core is red, yellow, yellow. The row ends at the gap.",
      "Count: red(1), yellow(2), yellow(3) - red(1), yellow(2), gap(3). Place 3 is the missing colour.",
    ],
    wrongFeedback:
      "The core is red, yellow, yellow. The missing flag is at place 3 of the core.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Pattern: sun, sun, rain, sun, ___, rain. Ben says the missing part is \"rain,\" because rain comes after sun. Why is Ben wrong?",
    answer: "The core is sun, sun, rain. The gap is the second sun. After one sun comes another sun, not rain.", accept: ["The core is sun, sun, rain. The gap is the second sun", "The gap is the second sun"],
    hints: [
      "Say the whole core out loud. How many suns are in it?",
      "The core is sun, sun, rain. The shown parts are sun(1), then the gap(2).",
      "Place 2 of this core is another ___ - the rain is place 3, and the gap is not there yet.",
    ],
    wrongFeedback:
      "Ben stopped after one sun. This core has two suns before the rain - the gap is the second one.",
  },
  {
    n: 7, type: "short",
    question: "Pattern: 2, 4, 2, ___, 2, 4. What number is missing?",
    answer: "4",
    hints: [
      "What is the core?",
      "The core is 2, 4. Count: 2(1), 4(2), 2(1), gap(2).",
      "The gap is at place 2. What number lives at place 2?",
    ],
    wrongFeedback:
      "The core is 2, 4. The gap is at place 2 of the core.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Pattern: circle, square, triangle, circle, ___, triangle, circle, square, ___. What two parts are missing?",
    answer: "Square, then triangle", accept: ["square, then triangle", "Square, triangle", "square, triangle"],
    hints: [
      "What is the core? How many parts?",
      "The core is circle, square, triangle. Tile it over the row and mark each gap's place.",
      "First gap: place 2. Last gap: place 3 of its core. Name the part at place 2, then the part at place 3.",
    ],
    wrongFeedback:
      "Tile the core (circle, square, triangle) over the whole row. The first gap is at place 2; the last gap is at place 3 of its core.",
  },
];
