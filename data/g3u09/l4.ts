// Lesson G3U09 L4 - transcribed from curriculum/content/G3U09-length-perimeter.md
import type { PracticeItem } from "../u04";

export const G3U09L4_GOAL =
  "I can find the perimeter of a polygon by adding the lengths of ALL its sides - and when some sides are equal, I can use multiplication to add them faster.";

export const G3U09L4_VOCAB = [
  { term: "Perimeter", def: "the distance all the way around a polygon; the sum of the lengths of its sides." },
  { term: "Polygon", def: "a closed shape with straight sides, like a triangle, a square, or a pentagon." },
  { term: "Side", def: "one straight edge of a polygon." },
  { term: "Sum", def: "the total you get when you add numbers together." },
];

export const G3U09L4_TEACHING = {
  workedExample:
    "A triangle has sides 5 cm, 7 cm, and 6 cm. Find its perimeter. Step 1: Perimeter means walk the whole border and add every side. Step 2: 5 + 7 + 6 = 18 cm. Second shape: a rectangle is 8 cm by 4 cm. Its four sides are 8, 4, 8, 4. Step 3: 8 + 4 + 8 + 4 = 24 cm. Say it plainly: a rectangle has FOUR sides - the two lengths you are given each appear twice. Never stop after two sides.",
  selfExplanation: {
    prompt: "A perimeter is found by...",
    choices: [
      "Adding the lengths of all the sides",
      "Multiplying two sides",
    ],
    answer: "Adding the lengths of all the sides",
  },
  paired: "A triangle has sides 3 cm, 5 cm, and 4 cm. Perimeter? -> 12 cm (3 + 5 + 4)",
  faded:
    "\"A rectangle is 6 cm by 3 cm: P = 6 + 3 + 6 + ___ = ___ cm\" -> 3; 18",
};

export const G3U09L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A triangle has sides 4 cm, 6 cm, and 5 cm. What is its perimeter?",
    answer: "15 cm", accept: ["15", "15cm"],
    hints: [
      "How many sides must be added for a triangle's perimeter?",
      "Walk the border: start at one side and add each side as you pass it.",
      "Add all three sides in order: 4 + 6 + 5 - finish it.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A rectangle is 7 cm by 3 cm. What is its perimeter?",
    answer: "20 cm", accept: ["20", "20cm"],
    hints: [
      "How many sides does a rectangle have, and which sides repeat?",
      "The sides are 7, 3, 7, 3 - the given lengths each appear twice.",
      "Add all four sides: 7 + 3 + 7 + 3 - finish it.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A square has side 5 cm. Its perimeter is:",
    choices: ["10 cm", "15 cm", "20 cm", "25 cm"], answer: "20 cm",
    hints: [
      "How many sides does a square have, and how long is each one?",
      "A counts only two sides; B counts three.",
      "Count all four sides - or multiply 4 x 5 - and match the choice.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A garden is a rectangle. It is 9 m long and 5 m wide. What is the perimeter of the garden?",
    answer: "28 m", accept: ["28", "28m"],
    hints: [
      "Name all four sides of the garden before adding.",
      "The sides are 9, 5, 9, 5 metres.",
      "Add the four sides in order - finish it.",
    ],
  },
  {
    n: 5, type: "short",
    question: "All five sides of a regular pentagon are 4 cm. What is its perimeter?",
    answer: "20 cm", accept: ["20", "20cm"],
    hints: [
      "All sides are equal - what shortcut does that allow?",
      "Five sides, each 4 cm: the same number added five times.",
      "Multiply 5 x 4 to finish.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A four-sided polygon has sides 8 cm, 6 cm, 5 cm, and 7 cm. What is its perimeter?",
    answer: "26 cm", accept: ["26", "26cm"],
    hints: [
      "The sides are all different, so what must you do with each one?",
      "Add them in any order - grouping friendly pairs can help: 8 + 6, then 5 + 7.",
      "Add the two pair totals together to finish.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Sam walks all the way around a triangular park. The sides are 30 m, 40 m, and 50 m. How far does Sam walk?",
    answer: "120 m", accept: ["120", "120m"],
    hints: [
      "Walking around the park means walking the perimeter. What gets added?",
      "The three side lengths are the whole trip.",
      "Add 30 + 40 + 50 - finish it.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia finds the perimeter of a rectangle that is 7 cm by 4 cm. She writes 7 + 4 = 11, so the perimeter is 11 cm. Find Mia's mistake and the correct perimeter.",
    answer: "22 cm", accept: ["22", "Mia added only two sides. A rectangle has four sides - 7, 4, 7, 4 - so the perimeter is 7 + 4 + 7 + 4 = 22 cm."],
    hints: [
      "Walk around Mia's rectangle in your mind. How many sides do you pass?",
      "The two given lengths each appear twice on a rectangle.",
      "Write all four sides out, add them, and say what Mia left out.",
    ],
    wrongFeedback:
      "A rectangle has four sides. The given lengths each appear twice: write 7, 4, 7, 4 before you add.",
  },
  {
    n: 9, type: "mc",
    question: "Which set of side lengths gives a perimeter of 24 cm?",
    choices: ["5 cm, 5 cm, 5 cm, 5 cm", "6 cm, 6 cm, 6 cm", "8 cm, 8 cm, 8 cm", "10 cm, 10 cm"], answer: "8 cm, 8 cm, 8 cm",
    hints: [
      "Find each set's sum before choosing.",
      "A sums to 20, B to 18, D to 20 - near misses.",
      "Add the three sides of one remaining set and compare with 24.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A pentagon has sides 4 cm, 7 cm, 5 cm, 6 cm, and 3 cm. Find its perimeter.",
    answer: "25 cm", accept: ["25", "25cm"],
    hints: [
      "How many sides must be added, and are any of them equal?",
      "The sides are all different - add them one by one, in order.",
      "Add 4 + 7 + 5 + 6 + 3 in steps, keeping a running total - finish it.",
    ],
  },
];
