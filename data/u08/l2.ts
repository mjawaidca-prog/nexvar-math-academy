// Lesson U08 L2 - transcribed from curriculum/content/U08-L2-finding-a-missing-base-or-height.md
import type { PracticeItem } from "../u04";

export const U08L2_GOAL =
  "I can find a missing base or height of a parallelogram when I know its area and the other dimension - by dividing, and by checking my answer with multiplication.";

export const U08L2_VOCAB = [
  { term: "Inverse operation", def: "an operation that undoes another: division undoes multiplication." },
  { term: "Missing dimension", def: "the base or height you are solving for when the area is known." },
  { term: "Check by multiplying", def: "after dividing, multiply your answer by the known dimension; you must land back on the area." },
];

export const U08L2_TEACHING = {
  workedExample:
    "A parallelogram has area 48 cm2 and height 6 cm. Find the base. Step 1: The formula says area = base x height, so 48 = base x 6. Step 2: Division is the inverse of multiplication. Base = 48 / 6 = 8 cm. Step 3 - Check by multiplying: 8 x 6 = 48. On the grid, the rearranged rectangle is 8 cm long and 6 cm wide, and it really does hold 48 squares. Say it plainly: finding a missing dimension always means dividing the area by the known dimension - never multiplying.",
  selfExplanation: {
    prompt: "Why do we divide to find the missing base?",
    choices: [
      "Because division undoes the multiplication that built the area",
      "Because the answer is always smaller than the area",
    ],
    answer: "Because division undoes the multiplication that built the area",
  },
  paired: "Area 35 cm2, base 7 cm. Find the height. -> Height = 35 / 7 = 5 cm (check: 7 x 5 = 35)",
  faded:
    "\"Area 54 cm2, height 9 cm: base = 54 / ___ = ___ cm\" -> 9; 6 cm",
};

export const U08L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A parallelogram has area 63 cm2 and height 7 cm. Find its base.",
    answer: "9 cm", accept: ["9"],
    hints: [
      "Which operation undoes base x height?",
      "The rearranged rectangle is 7 cm wide and holds 63 squares - how long must it be?",
      "Base = 63 / 7 = 9 cm. Check: 9 x 7 = 63.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A parallelogram has area 96 m2 and base 12 m. Find its height.",
    answer: "8 m", accept: ["8"],
    hints: [
      "You know the area and the base - what is missing, and what operation finds it?",
      "Rows of 12 squares fill 96 squares; how many rows?",
      "Height = 96 / 12 = 8 m. Check: 12 x 8 = 96.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A parallelogram has area 40 cm2 and base 8 cm. Its height is:",
    choices: ["32 cm", "5 cm", "320 cm", "48 cm"], answer: "5 cm",
    hints: [
      "Are you building the area (multiply) or undoing it (divide)?",
      "40 squares in rows of 8 - count the rows on the grid.",
      "Height = 40 / 8 = 5 cm. (Option C multiplies - the classic wrong direction.)",
    ],
    wrongFeedback:
      "You multiplied, which builds an area - but the area is already given. Finding a missing dimension undoes the formula: divide the area by the known dimension, then check by multiplying.",
  },
  {
    n: 4, type: "short",
    question: "A parallelogram-shaped banner has an area of 24 m2 and a base of 6 m. How tall is the banner (its height)?",
    answer: "4 m", accept: ["4"],
    hints: [
      "Which dimension is unknown, and which operation finds it?",
      "The banner rearranges to a rectangle 6 m long holding 24 squares.",
      "Height = 24 / 6 = 4 m. Check: 6 x 4 = 24.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A parallelogram has area 75 cm2 and height 5 cm. Find its base.",
    answer: "15 cm", accept: ["15"],
    hints: [
      "Write the equation first: 75 = base x 5.",
      "The rearranged rectangle is 5 cm wide and holds 75 squares - its length must satisfy length x 5 = 75.",
      "Base = 75 / 5 = 15 cm. Check: 15 x 5 = 75.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "A parallelogram has area 90 cm2 and height 10 cm. Its base is:",
    choices: ["900 cm", "100 cm", "9 cm", "80 cm"], answer: "9 cm",
    hints: [
      "Undo or build?",
      "The rectangle is 10 cm wide; 90 squares / 10 per row = length.",
      "Base = 90 / 10 = 9 cm. (Option A multiplies by the height.)",
    ],
    wrongFeedback:
      "You multiplied, which builds an area - but the area is already given. Finding a missing dimension undoes the formula: divide the area by the known dimension, then check by multiplying.",
  },
  {
    n: 7, type: "short",
    question: "A parallelogram tile pattern covers 18 m2. Its base is 4 m. Find its height.",
    answer: "4.5 m", accept: ["4.5"],
    hints: [
      "Set up the division before you compute.",
      "18 squares in rows of 4: 4 rows fill 16, and 2 squares remain - half a row more.",
      "Height = 18 / 4 = 4.5 m. Check: 4 x 4.5 = 18.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sara says: \"This parallelogram has area 60 cm2 and base 5 cm, so its height is 60 x 5 = 300 cm.\" Find Sara's mistake and write the correct height.",
    answer: "12 cm",
    accept: ["12", "Sara multiplied instead of dividing; height = 60 / 5 = 12 cm", "60 / 5 = 12 cm"],
    hints: [
      "Test Sara's answer: if the height were 300 cm, what would 5 x 300 be - is that the given area?",
      "The rectangle is 5 cm long and holds only 60 squares; its width must be far smaller than 300.",
      "Height = 60 / 5 = 12 cm. Check: 5 x 12 = 60.",
    ],
    wrongFeedback:
      "You multiplied, which builds an area - but the area is already given. Finding a missing dimension undoes the formula: divide the area by the known dimension, then check by multiplying.",
  },
  {
    n: 9, type: "short",
    question: "A parallelogram has area 144 cm2 and height 9 cm. Find its base.",
    answer: "16 cm", accept: ["16"],
    hints: [
      "Which operation, and which two numbers?",
      "Rows of 9: 9 x 10 = 90, 9 x 16 = 144 - count up on the grid.",
      "Base = 144 / 9 = 16 cm. Check: 16 x 9 = 144.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - two-digit division",
    question:
      "A parallelogram-shaped field has an area of 84 m2 and a base of 7 m. Find its height, and check your answer by multiplying.",
    answer: "12 m", accept: ["12"],
    hints: [
      "Write the equation: 84 = 7 x height.",
      "Think of the rearranged rectangle: 7 m long, 84 squares in total, equal rows - how many rows of 7?",
      "Height = 84 / 7 = 12 m.",
    ],
  },
];
