// Lesson G3U09 L4 - transcribed from curriculum/content/G3U09-length-perimeter.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
  visuals: {
    workedExample: { kind: "polygons", shapes: [{ preset: "scaleneTriangle", label: "triangle", sideLabels: ["5 cm", "7 cm", "6 cm"] }, { preset: "rectangle", w: 8, h: 4, label: "rectangle", sideLabels: ["8 cm", "4 cm", "8 cm", "4 cm"] }], caption: "Walk the whole border and add every side: the triangle is 5 + 7 + 6 = 18 cm, and the rectangle is 8 + 4 + 8 + 4 = 24 cm — each given length appears twice." } satisfies VisualSpec,
    paired: { kind: "polygons", shapes: [{ preset: "scaleneTriangle", label: "triangle", sideLabels: ["3 cm", "5 cm", "4 cm"] }], caption: "Add all three sides: 3 + 5 + 4 = 12 cm." } satisfies VisualSpec,
  },
};

export const G3U09L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A triangle has sides 4 cm, 6 cm, and 5 cm. What is its perimeter?",
    answer: "15 cm", accept: ["15", "15cm"],
    visual: { kind: "polygons", shapes: [{ preset: "scaleneTriangle", sideLabels: ["4 cm", "6 cm", "5 cm"] }], caption: "A triangle's perimeter adds all three sides." },
    hints: [
      "How many sides must be added for a triangle's perimeter?",
      "Walk the border: start at one side and add each side as you pass it.",
      "Add all three sides in order: 4 + 6 + 5 - finish it.",
    ],
    wrongFeedback:
      "A triangle's perimeter is all three sides added: 4 + 6 + 5 = 15 cm. No side is left out.",
  },
  {
    n: 2, type: "short",
    question: "A rectangle is 7 cm by 3 cm. What is its perimeter?",
    answer: "20 cm", accept: ["20", "20cm"],
    visual: { kind: "polygons", shapes: [{ preset: "rectangle", w: 7, h: 3, sideLabels: ["7 cm", "3 cm", "7 cm", "3 cm"] }], caption: "A rectangle has four sides: the two given lengths each appear twice." },
    hints: [
      "How many sides does a rectangle have, and which sides repeat?",
      "The sides are 7, 3, 7, 3 - the given lengths each appear twice.",
      "Add all four sides: 7 + 3 + 7 + 3 - finish it.",
    ],
    wrongFeedback:
      "A rectangle has FOUR sides: 7, 3, 7, 3. Adding only the two given sides stops halfway around: 7 + 3 + 7 + 3 = 20 cm.",
  },
  {
    n: 3, type: "mc",
    question: "A square has side 5 cm. Its perimeter is:",
    choices: ["10 cm", "15 cm", "20 cm", "25 cm"], answer: "20 cm",
    visual: { kind: "polygons", shapes: [{ preset: "square", sideLabels: ["5 cm", "5 cm", "5 cm", "5 cm"] }], caption: "A square has four sides, and every side is 5 cm." },
    hints: [
      "How many sides does a square have, and how long is each one?",
      "A counts only two sides; B counts three.",
      "Count all four sides - or multiply 4 x 5 - and match the choice.",
    ],
    wrongFeedback:
      "A square has four equal sides. Count all four: 5 + 5 + 5 + 5 = 20 cm - or multiply 4 x 5.",
  },
  {
    n: 4, type: "short",
    question: "A garden is a rectangle. It is 9 m long and 5 m wide. What is the perimeter of the garden?",
    answer: "28 m", accept: ["28", "28m"],
    visual: { kind: "polygons", shapes: [{ preset: "rectangle", w: 9, h: 5, sideLabels: ["9 m", "5 m", "9 m", "5 m"] }], caption: "Name all four sides of the garden first: 9, 5, 9, 5 metres." },
    hints: [
      "Name all four sides of the garden before adding.",
      "The sides are 9, 5, 9, 5 metres.",
      "Add the four sides in order - finish it.",
    ],
    wrongFeedback:
      "The garden's four sides are 9, 5, 9, 5 metres. Add them all: 28 m.",
  },
  {
    n: 5, type: "short",
    question: "All five sides of a regular pentagon are 4 cm. What is its perimeter?",
    answer: "20 cm", accept: ["20", "20cm"],
    visual: { kind: "polygons", shapes: [{ preset: "regularPentagon", sideLabels: ["4 cm", "4 cm", "4 cm", "4 cm", "4 cm"] }], caption: "All five sides are equal, so the same number is added five times: 5 × 4." },
    hints: [
      "All sides are equal - what shortcut does that allow?",
      "Five sides, each 4 cm: the same number added five times.",
      "Multiply 5 x 4 to finish.",
    ],
    wrongFeedback:
      "Five equal sides of 4 cm: multiply 5 x 4 = 20 cm. Adding only one side - or four - leaves the walk unfinished.",
  },
  {
    n: 6, type: "short",
    question: "A four-sided polygon has sides 8 cm, 6 cm, 5 cm, and 7 cm. What is its perimeter?",
    answer: "26 cm", accept: ["26", "26cm"],
    visual: { kind: "polygons", shapes: [{ preset: "rectangle", points: [[2, 1], [9, 2], [8, 9], [1, 7]], sideLabels: ["8 cm", "6 cm", "5 cm", "7 cm"] }], caption: "The sides are all different — every one of the four sides must be added." },
    hints: [
      "The sides are all different, so what must you do with each one?",
      "Add them in any order - grouping friendly pairs can help: 8 + 6, then 5 + 7.",
      "Add the two pair totals together to finish.",
    ],
    wrongFeedback:
      "Every side counts, even when they are all different: 8 + 6 + 5 + 7 = 26 cm.",
  },
  {
    n: 7, type: "short",
    question: "Sam walks all the way around a triangular park. The sides are 30 m, 40 m, and 50 m. How far does Sam walk?",
    answer: "120 m", accept: ["120", "120m"],
    visual: { kind: "polygons", shapes: [{ preset: "scaleneTriangle", sideLabels: ["30 m", "40 m", "50 m"] }], caption: "Walking all the way around the park means walking its perimeter: the three side lengths are the whole trip." },
    hints: [
      "Walking around the park means walking the perimeter. What gets added?",
      "The three side lengths are the whole trip.",
      "Add 30 + 40 + 50 - finish it.",
    ],
    wrongFeedback:
      "Walking all the way around means adding all three sides: 30 + 40 + 50 = 120 m.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia finds the perimeter of a rectangle that is 7 cm by 4 cm. She writes 7 + 4 = 11, so the perimeter is 11 cm. Find Mia's mistake and the correct perimeter.",
    answer: "22 cm", accept: ["22", "22 cm - Mia added only two sides", "Mia added only two sides. A rectangle has four sides - 7, 4, 7, 4 - so the perimeter is 7 + 4 + 7 + 4 = 22 cm."],
    visual: { kind: "polygons", shapes: [{ preset: "rectangle", w: 7, h: 4, sideLabels: ["7 cm", "4 cm", "7 cm", "4 cm"] }], caption: "Mia added only two sides. Walk the border: a rectangle has four sides — 7, 4, 7, 4." },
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
    wrongFeedback:
      "Add each set before you choose: A makes 20, B makes 18, D makes 20. Only the three 8s make 24 cm.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A pentagon has sides 4 cm, 7 cm, 5 cm, 6 cm, and 3 cm. Find its perimeter.",
    answer: "25 cm", accept: ["25", "25cm"],
    visual: { kind: "polygons", shapes: [{ preset: "regularPentagon", points: [[5, 0], [10, 4], [8, 10], [2, 10], [0, 4]], sideLabels: ["4 cm", "7 cm", "5 cm", "6 cm", "3 cm"] }], caption: "A pentagon has five sides, all different here — add them one by one, in order." },
    hints: [
      "How many sides must be added, and are any of them equal?",
      "The sides are all different - add them one by one, in order.",
      "Add 4 + 7 + 5 + 6 + 3 in steps, keeping a running total - finish it.",
    ],
    wrongFeedback:
      "A pentagon has five sides, and every side counts. Add them all: 4 + 7 + 5 + 6 + 3 = 25 cm.",
  },
];
