// Lesson BCG3U02 L3 - BC Grade 3 "measurement, using standard units" (area in square units)
import type { PracticeItem } from "../u04";
import type { BCG3U02LessonData } from "./index";

export const BCG3U02L3_GOAL =
  "I can measure area by counting square units, and find the area of a rectangle by multiplying its length by its width.";

export const BCG3U02L3_VOCAB = [
  { term: "Area", def: "the amount of surface a shape covers, measured in square units." },
  { term: "Square unit", def: "one square, 1 unit by 1 unit, used to tile a surface with no gaps and no overlaps." },
  { term: "Row", def: "the squares across in one line. Area of a rectangle = squares in each row x number of rows." },
];

export const BCG3U02L3_TEACHING: BCG3U02LessonData["teaching"] = {
  workedExample:
    "Find the area of a rectangle that is 5 squares long and 3 squares wide. Step 1 (tile it): cover the rectangle with square units — no gaps, no overlaps. Step 2 (count by rows): each row has 5 squares, and there are 3 rows: 5 + 5 + 5 = 15 squares. Step 3 (the shortcut): rows are equal groups, so multiply: 5 x 3 = 15. The area is 15 square units. Say it plainly: area counts the squares INSIDE the shape — never the squares around its edge.",
  selfExplanation: {
    prompt: "Why does multiplying 5 x 3 give the area of the 5-by-3 rectangle?",
    choices: [
      "Because the length and the width are the two numbers the problem gives you, and problems are solved with the numbers given",
      "There are 3 equal rows of 5 squares, and multiplication counts equal groups",
      "Because 5 x 3 is easier than counting",
    ],
    answer: "There are 3 equal rows of 5 squares, and multiplication counts equal groups",
  },
  paired: "A rectangle is 4 squares long and 2 squares wide. What is its area? -> 4 x 2 = 8 square units",
  faded: "\"A rectangle 6 squares long and 3 squares wide has ___ rows of ___ squares, so its area is 6 x 3 = ___ square units.\" -> 3; 6; 18",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "grid",
      rows: 3,
      cols: 5,
      cell: "tile",
      caption: "3 rows of 5 square tiles: 5 x 3 = 15 square units inside the rectangle.",
    },
    paired: {
      kind: "array",
      layout: "grid",
      rows: 2,
      cols: 4,
      cell: "tile",
      caption: "2 rows of 4 square tiles: 4 x 2 = 8 square units.",
    },
  },
};

export const BCG3U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A rectangle is 4 squares long and 3 squares wide. What is its area in square units?",
    answer: "12 square units", accept: ["12"],
    hints: [
      "How many squares are in each row, and how many rows are there?",
      "There are 3 rows of 4 squares.",
      "4 x 3 = 12 square units.",
    ],
    wrongFeedback: "Count the squares inside: 3 rows of 4 squares is 4 x 3 = 12 square units.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 3,
      cols: 4,
      cell: "tile",
      caption: "3 rows of 4 tiles fill the rectangle: 12 square units.",
    },
  },
  {
    n: 2, type: "short",
    question: "A shape is tiled with two rows of squares: 5 squares in the top row and 5 squares in the bottom row. What is its area in square units?",
    answer: "10 square units", accept: ["10"],
    hints: [
      "Add the squares in the two rows.",
      "5 + 5, or 2 rows of 5.",
      "2 x 5 = 10 square units.",
    ],
    wrongFeedback: "Both rows count: 5 + 5 = 10 square units inside the shape.",
  },
  {
    n: 3, type: "mc",
    question: "Which one is a measure of area?",
    choices: ["12 cm", "12 square units", "12 mL", "12 g"], answer: "12 square units",
    hints: [
      "Area counts squares that cover a surface. Which unit names squares?",
      "cm measures length, mL measures capacity, g measures mass.",
      "Only 'square units' measures area.",
    ],
    wrongFeedback: "Area is measured in square units. Centimetres measure length, millilitres measure capacity, and grams measure mass.",
  },
  {
    n: 4, type: "short",
    question: "A garden plot is 6 squares long and 2 squares wide. What is its area in square units?",
    answer: "12 square units", accept: ["12"],
    hints: [
      "Multiply length by width — rows of squares.",
      "2 rows of 6 squares.",
      "6 x 2 = 12 square units.",
    ],
    wrongFeedback: "The plot holds 2 rows of 6 squares: 6 x 2 = 12 square units.",
  },
  {
    n: 5, type: "mc",
    question: "What is the area of a rectangle 3 squares long and 5 squares wide?",
    choices: ["8 square units", "16 square units", "30 square units", "15 square units"], answer: "15 square units",
    hints: [
      "Multiply the length by the width.",
      "5 rows of 3, or 3 rows of 5 — either way, multiply 3 and 5.",
      "3 x 5 = 15 square units.",
    ],
    wrongFeedback: "Multiply, do not add: 3 x 5 = 15 square units. (Adding gives 8 — that counts side lengths, not squares.)",
  },
  {
    n: 6, type: "short",
    question: "A shape covers 4 whole squares and 2 half squares. What is its area in square units?",
    answer: "5 square units", accept: ["5"],
    hints: [
      "Two half squares join to make one whole square.",
      "The halves make 1 whole square. Add that to the 4 whole squares.",
      "4 + 1 = 5 square units.",
    ],
    wrongFeedback: "Put the halves together first: 2 halves = 1 whole square. Then 4 + 1 = 5 square units.",
  },
  {
    n: 7, type: "short",
    question: "Which rectangle has the greater area: 4 by 3, or 5 by 2? Name it (write '4 by 3' or '5 by 2').",
    answer: "4 by 3", accept: ["the 4 by 3", "4x3", "4 × 3"],
    hints: [
      "Find both areas first.",
      "4 x 3 = 12 and 5 x 2 = 10. Compare.",
      "12 > 10, so the 4 by 3 rectangle is greater.",
    ],
    wrongFeedback: "Compute both: 4 x 3 = 12 square units and 5 x 2 = 10 square units. 12 is greater, so the 4 by 3 rectangle wins.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Lee found the area of a 4 by 3 rectangle by counting the squares around its edge and got 14. Find Lee's mistake and give the correct area.",
    answer: "12 square units", accept: ["12", "Lee counted the perimeter (the edge), not the squares inside. The area is 4 x 3 = 12 square units."],
    hints: [
      "What does area count — the squares inside, or the squares on the edge?",
      "Counting around the edge gives the perimeter. Area tiles the inside.",
      "Inside there are 3 rows of 4: 4 x 3 = 12.",
    ],
    wrongFeedback: "Lee measured the edge (perimeter), not the surface. Area counts the squares inside: 3 rows of 4 = 12 square units.",
  },
  {
    n: 9, type: "short",
    question: "A book cover is 5 units long and 4 units wide. What is its area in square units?",
    answer: "20 square units", accept: ["20"],
    hints: [
      "Multiply the two side lengths.",
      "4 rows of 5 squares.",
      "5 x 4 = 20 square units.",
    ],
    wrongFeedback: "The cover holds 4 rows of 5 squares: 5 x 4 = 20 square units.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) What is the area of a 7 by 3 rectangle? (b) What is the area of a 1 by 9 rectangle? Give both areas in square units.",
    answer: "(a) 21 square units (b) 9 square units", accept: ["21; 9", "(a) 21 (b) 9"],
    hints: [
      "Multiply length by width for each rectangle.",
      "(a) 7 x 3. (b) 1 x 9 — a single row of 9 squares.",
      "(a) 21 square units. (b) 9 square units.",
    ],
    wrongFeedback: "Part (a): 7 x 3 = 21 square units. Part (b): one row of 9 squares is 1 x 9 = 9 square units — a long thin rectangle can have a small area.",
  },
];
