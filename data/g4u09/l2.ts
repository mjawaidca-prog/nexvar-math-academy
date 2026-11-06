// Lesson G4U09 L2 - transcribed from curriculum/content/G4U09-area-angles.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U09L2_GOAL =
  "I can find the area of a rectangle by multiplying its two side lengths, because the rectangle is an array of unit squares - and I can run the multiplication backwards to find a missing side.";

export const G4U09L2_VOCAB = [
  { term: "Array", def: "units arranged in rows and columns, like the squares inside a rectangle." },
  { term: "Side lengths", def: "the measurements of the two sides of a rectangle that meet at a corner (they are perpendicular to each other)." },
  { term: "Area of a rectangle", def: "side x side: multiply the two side lengths. The answer is in square units." },
  { term: "Square units", def: "the unit written with a small 2, like cm², because area counts squares, not lengths." },
];

export const G4U09L2_TEACHING = {
  workedExample:
    "A rectangle is 6 cm long and 4 cm wide, drawn on a centimetre grid. Step 1: Tile it mentally: each row holds 6 cm squares, and there are 4 rows. Step 2: Counting all the squares gives 6 + 6 + 6 + 6 = 24. Step 3: Multiplication is the counting shortcut for that count: Area = side x side = 6 x 4 = 24 cm². Say it plainly: the two side lengths tell you the array - how many squares in a row, and how many rows. Multiplying the sides counts every square inside, without drawing them.",
  selfExplanation: {
    prompt: "We multiply the two side lengths because...",
    choices: [
      "The sides tell us the squares in each row and the number of rows - multiplying counts the whole array",
      "Multiplying is just a rule to memorize",
    ],
    answer: "The sides tell us the squares in each row and the number of rows - multiplying counts the whole array",
  },
  paired: "A rectangle is 8 cm by 3 cm. Area? -> 24 cm² (8 x 3)",
  faded:
    "\"A rectangle is 9 cm by 5 cm: Area = 9 x ___ = ___ cm²\" -> 5; 45 cm²",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "grid", rows: 4, cols: 6, cell: "tile",
      caption: "Each row holds 6 centimetre squares and there are 4 rows: multiplying the sides, 6 × 4, counts all 24 squares.",
    } satisfies VisualSpec,
    paired: {
      kind: "array",
      layout: "grid", rows: 3, cols: 8, cell: "tile",
      caption: "8 squares in a row, 3 rows: 8 × 3 = 24 cm².",
    } satisfies VisualSpec,
  },
};

export const G4U09L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the area of a rectangle that is 5 cm by 3 cm.",
    answer: "15 cm²", accept: ["15 cm2", "15"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 5, h: 3, sideLabels: ["5 cm", "3 cm", "5 cm", "3 cm"], areaLabel: "?" }],
      caption: "The sides name the array — 5 in a row, 3 rows — and the ? is the count of squares inside.",
    },
    hints: [
      "What array of cm squares fills this rectangle?",
      "5 squares in a row, 3 rows.",
      "Area = 5 x 3 - multiply to finish.",
    ],
    wrongFeedback:
      "Adding 5 + 3 walks the edges. Area counts the squares inside: 5 in each row, 3 rows - multiply: 5 x 3 = 15 cm².",
  },
  {
    n: 2, type: "short",
    question: "Find the area of a rectangle that is 8 cm by 2 cm.",
    answer: "16 cm²", accept: ["16 cm2", "16"],
    visual: {
      kind: "array",
      layout: "grid", rows: 2, cols: 8, cell: "tile",
      caption: "8 per row and 2 rows of centimetre squares fill this rectangle.",
    },
    hints: [
      "Which two numbers get multiplied for a rectangle's area?",
      "The sides are 8 and 2 - an array of 8 per row, 2 rows.",
      "Compute 8 x 2 and label it cm².",
    ],
    wrongFeedback:
      "Area multiplies the two sides - it never adds them: 8 x 2 = 16 cm².",
  },
  {
    n: 3, type: "mc",
    question: "A rectangle is 7 cm by 4 cm. Its area is:",
    choices: ["11 cm²", "28 cm²", "22 cm²", "47 cm²"], answer: "28 cm²",
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 7, h: 4, sideLabels: ["7 cm", "4 cm", "7 cm", "4 cm"], areaLabel: "?" }],
      caption: "Area counts the squares INSIDE — multiply the sides, never add them.",
    },
    hints: [
      "Area counts the squares inside - which operation counts an array?",
      "A adds the two sides; C adds all the way around the edges; D is a scrambled multiplication.",
      "Multiply the sides: 7 x 4 - pick the choice that matches.",
    ],
    wrongFeedback:
      "Area counts the array inside: multiply the sides, 7 x 4 = 28 cm². Adding the sides (11) measures lengths, and walking around the edges (22) measures perimeter - neither is surface.",
  },
  {
    n: 4, type: "short",
    question: "A sticker sheet is 9 cm wide and 6 cm long. What is the area of the sheet?",
    answer: "54 cm²", accept: ["54 cm2", "54"],
    visual: {
      kind: "array",
      layout: "grid", rows: 6, cols: 9, cell: "tile",
      caption: "The sticker sheet is an array: 9 centimetre squares in a row, 6 rows.",
    },
    hints: [
      "A sheet is a rectangle - area means what here?",
      "Picture the array: 9 in a row, 6 rows of cm squares.",
      "Area = 9 x 6 - finish the multiplication.",
    ],
    wrongFeedback:
      "The sheet is an array of cm squares: 9 in a row and 6 rows, so Area = 9 x 6 = 54 cm².",
  },
  {
    n: 5, type: "short",
    question: "A rectangle has area 18 cm². One side is 3 cm. What is the other side?",
    answer: "6 cm", accept: ["6"],
    hints: [
      "You know the product and one factor: 3 x ? = 18. Which operation finds the missing factor?",
      "Division undoes multiplication.",
      "Compute 18 / 3 - then check by multiplying back.",
    ],
    wrongFeedback:
      "Undo the multiplication: 18 / 3 = 6, and check by multiplying back: 3 x 6 = 18. The other side is 6 cm.",
  },
  {
    n: 6, type: "short",
    question: "A square has side 6 cm. A square is a rectangle with equal sides. What is the area of the square?",
    answer: "36 cm²", accept: ["36 cm2", "36"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "square", sideLabels: ["6 cm", "6 cm", "6 cm", "6 cm"], equalSideGroups: [[0, 1, 2, 3]], areaLabel: "?" }],
      caption: "A square is a rectangle whose sides are all the same: 6 in a row, 6 rows.",
    },
    hints: [
      "Both sides of this \"rectangle\" are the same number. What is it?",
      "Array: 6 per row, 6 rows.",
      "Area = 6 x 6 - finish it.",
    ],
    wrongFeedback:
      "A square's sides are equal, so BOTH numbers in the multiplication are 6: Area = 6 x 6 = 36 cm².",
  },
  {
    n: 7, type: "short",
    question: "A tray for holding paper is a rectangle 12 cm by 5 cm. What is the area of the tray?",
    answer: "60 cm²", accept: ["60 cm2", "60"],
    visual: {
      kind: "array",
      layout: "grid", rows: 5, cols: 12, cell: "tile",
      caption: "12 squares in a row, 5 rows — the tray's array is 12 × 5.",
    },
    hints: [
      "Rectangle area - which two measurements multiply?",
      "12 in a row, 5 rows.",
      "Compute 12 x 5 and write cm².",
    ],
    wrongFeedback:
      "Multiply the tray's two sides: 12 x 5 = 60 cm². For any rectangle, area is side x side.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia finds the area of a 7 cm by 5 cm rectangle. She writes: 7 + 5 = 12, so the area is 12 cm². Find Nia's mistake and write the correct area.",
    answer: "35 cm²",
    accept: ["Nia ADDED the side lengths. Adding walks around the edges; area counts the squares INSIDE the rectangle, and counting an array is multiplication. Correct: 7 x 5 = 35 cm².", "Nia added instead of multiplying - the correct area is 35 cm²"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 7, h: 5, sideLabels: ["7 cm", "5 cm", "7 cm", "5 cm"], areaLabel: "?" }],
      caption: "Nia added the sides and walked the edges. The ? is filled by counting the array inside: 7 × 5.",
    },
    hints: [
      "What does adding 7 + 5 actually measure - the inside, or the edges?",
      "The rectangle hides an array: 7 per row, 5 rows. Only one operation counts an array.",
      "The correct operation is multiplication of the two sides: set up 7 x 5 and finish.",
    ],
    wrongFeedback:
      "Adding the sides measures the edges. Area counts the unit squares INSIDE - and counting an array of squares is multiplication: side x side.",
  },
  {
    n: 9, type: "mc",
    question: "Which rectangle has an area of 24 cm²?",
    choices: ["9 cm by 3 cm", "8 cm by 3 cm", "6 cm by 5 cm", "12 cm by 12 cm"], answer: "8 cm by 3 cm",
    hints: [
      "Test each choice with side x side.",
      "A gives 27, C gives 30, D gives 144 - all near-misses.",
      "Multiply 8 x 3 and compare with the target 24.",
    ],
    wrongFeedback:
      "Multiply each pair before choosing: 9 x 3 = 27, 8 x 3 = 24, 6 x 5 = 30, 12 x 12 = 144. Only 8 cm by 3 cm gives 24 cm².",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A rectangle has area 48 cm² and one side of 8 cm. Find the other side, and check your answer by multiplying.",
    answer: "6 cm",
    accept: ["6 cm. Check: 8 x 6 = 48", "6"],
    hints: [
      "Three numbers live in Area = side x side. You are given two - which one is missing?",
      "Undo x 8 with division: area / known side.",
      "Compute 48 / 8, then multiply your answer by 8 - it must land back on 48.",
    ],
    wrongFeedback:
      "Undo the multiplication: area ÷ known side. 48 ÷ 8 = 6, and the check proves it - 8 x 6 = 48.",
  },
];
