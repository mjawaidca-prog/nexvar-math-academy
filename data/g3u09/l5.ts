// Lesson G3U09 L5 - transcribed from curriculum/content/G3U09-length-perimeter.md
import type { PracticeItem } from "../u04";

export const G3U09L5_GOAL =
  "I can find a missing side of a polygon when I know the perimeter and the other sides - by taking the known sides away from the perimeter.";

export const G3U09L5_VOCAB = [
  { term: "Unknown", def: "a value we do not know yet and must find. We write it as a blank: □." },
  { term: "Perimeter", def: "(from L4) the sum of all the side lengths of a polygon." },
  { term: "Subtraction", def: "taking away. If the perimeter is the whole sum, taking away the known sides leaves the unknown side." },
];

export const G3U09L5_TEACHING = {
  workedExample:
    "A triangle has a perimeter of 21 cm. Two sides are 8 cm and 7 cm. Find the third side. Step 1: The perimeter is all three sides added: 8 + 7 + □ = 21. Step 2: Add the known sides first: 8 + 7 = 15. Step 3: Take them away from the perimeter: 21 - 15 = 6 cm. Check: 8 + 7 + 6 = 21. Say it plainly: the perimeter is the whole. Take away the parts you know, and the part left is the unknown side.",
  selfExplanation: {
    prompt: "We subtract the known sides from the perimeter because...",
    choices: [
      "The perimeter is all the sides added together, so what is left after the known sides are removed is the unknown side",
      "Subtraction always makes the answer smaller",
    ],
    answer: "The perimeter is all the sides added together, so what is left after the known sides are removed is the unknown side",
  },
  paired: "A four-sided polygon has perimeter 25 cm. Three sides are 6 cm, 7 cm, and 5 cm. Find the fourth side. -> 7 cm (25 - 18 = 7; check 6 + 7 + 5 + 7 = 25)",
  faded:
    "\"A triangle has perimeter 19 cm and known sides 9 cm and 6 cm: unknown side = 19 - (9 + ___) = ___ cm\" -> 6; 4",
};

export const G3U09L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A triangle has a perimeter of 20 cm. Two sides are 7 cm and 8 cm. How long is the third side?",
    answer: "5 cm", accept: ["5", "5cm"],
    hints: [
      "The perimeter is the whole sum. Which parts of it do you know?",
      "Add the two known sides first.",
      "Take the known total away from 20 - finish it.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A four-sided polygon has a perimeter of 30 cm. Three sides are 8 cm, 9 cm, and 7 cm. How long is the fourth side?",
    answer: "6 cm", accept: ["6", "6cm"],
    hints: [
      "How many sides are known, and how many are missing?",
      "Add the three known sides into one total.",
      "Subtract that total from the perimeter - finish it.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A square has a perimeter of 28 cm. How long is each side?",
    choices: ["4 cm", "7 cm", "14 cm", "28 cm"], answer: "7 cm",
    hints: [
      "A square's four sides are equal and share the perimeter.",
      "C is half the perimeter - that would be only two sides.",
      "Share 28 equally into 4 parts and match the choice.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A triangular sign has a perimeter of 27 cm. Two sides are 10 cm and 9 cm. How long is the third side?",
    answer: "8 cm", accept: ["8", "8cm"],
    hints: [
      "The whole border is 27. Add the parts you know.",
      "The known sides total 19.",
      "Take 19 away from the perimeter - finish it.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A pentagon has a perimeter of 45 cm. Four sides are 10 cm, 9 cm, 8 cm, and 8 cm. How long is the fifth side?",
    answer: "10 cm", accept: ["10", "10cm"],
    hints: [
      "Add the four known sides into one total first.",
      "The known total is 35 - almost the whole perimeter.",
      "Subtract the known total from 45 - finish it.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A rectangle has a perimeter of 24 cm. Its long side is 7 cm. How long is a short side?",
    answer: "5 cm", accept: ["5", "5cm"],
    hints: [
      "A rectangle has two long sides. What do they total, and what is left for the short sides?",
      "Take both long sides (7 + 7) away from 24; the rest is shared by two short sides.",
      "Divide what is left by 2 - finish it.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Four friends build a square out of string. The perimeter of the square is 32 cm. How long is each side of the square?",
    answer: "8 cm", accept: ["8", "8cm"],
    hints: [
      "A square's sides are all equal. How many sides share the string?",
      "Share 32 equally into 4 parts.",
      "Divide 32 by 4 - finish it.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom says: \"A triangle has perimeter 18 cm and two sides of 6 cm and 6 cm, so the unknown side is 18 - 6 = 12 cm.\" Find Tom's mistake and the correct side.",
    answer: "6 cm", accept: ["6", "Tom took away only ONE known side. Both known sides must come off the perimeter: 18 - 6 - 6 = 6 cm."],
    hints: [
      "How many known sides does the triangle have? Did Tom remove all of them?",
      "The perimeter holds all three sides; two are known.",
      "Subtract both known sides from 18 - then check by adding all three sides back.",
    ],
    wrongFeedback:
      "The perimeter hides ALL the sides. Every known side must come off before what is left can be the unknown side.",
  },
  {
    n: 9, type: "mc",
    question: "A triangle has a perimeter of 26 cm. Two sides are 9 cm and 10 cm. The third side is:",
    choices: ["6 cm", "7 cm", "17 cm", "45 cm"], answer: "7 cm",
    hints: [
      "Add the known sides first - what total do they make?",
      "D adds the perimeter to a side - too big. C forgets one known side.",
      "Take the known total (19) away from 26 and match the choice.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A pentagon has a perimeter of 40 cm. Four sides are 9 cm, 8 cm, 7 cm, and 6 cm. Find the fifth side.",
    answer: "10 cm", accept: ["10", "10cm"],
    hints: [
      "How many sides are known, and what is the whole?",
      "Add the four known sides into one total first.",
      "Take the known total away from the perimeter - then check by adding all five sides.",
    ],
  },
];
