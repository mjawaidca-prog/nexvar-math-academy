// Lesson USG2U02 L2 - US G2 "partitioning a rectangle into squares" (CCSS 2.G.A.2)
import type { PracticeItem } from "../u04";
import type { USG2U02LessonData } from "./index";

export const USG2U02L2_GOAL = "I can split a rectangle into rows and columns of same-size squares and count the total number of squares that fill it.";

export const USG2U02L2_VOCAB = [{"term": "Partition", "def": "to split a shape into equal parts. Partitioning a rectangle makes rows and columns of squares."}, {"term": "Same-size squares", "def": "squares that are all exactly the same size, with no gaps and no overlaps."}, {"term": "Row", "def": "a line of squares going across the rectangle."}, {"term": "Column", "def": "a line of squares going down the rectangle."}];

export const USG2U02L2_TEACHING: USG2U02LessonData["teaching"] = {
  workedExample: "Partition the rectangle into squares. The rectangle is split into 2 rows and 3 columns of same-size squares. Step 1: count the squares in one row: 3. Step 2: count the rows: 2. Step 3: count all the squares - by rows it is 3 + 3 = 6 squares in all. The squares must all be the same size and must fill the rectangle with no gaps and no overlaps, or the count does not describe the rectangle.",
  selfExplanation: { prompt: "The count 3 + 3 matches this rectangle because...", choices: ["It has 2 rows of 3 squares", "Rectangles always hold exactly six squares no matter their size", "You always add the rows and the columns together to count squares"], answer: "It has 2 rows of 3 squares" },
  paired: "A rectangle is split into 3 rows and 4 columns of same-size squares. How many squares fill it? -> One row has 4 squares and there are 3 rows: 4 + 4 + 4 = 12 squares.",
  faded: "\"A rectangle split into 4 rows of 5 squares holds ___ squares in all\" -> 20 (5 + 5 + 5 + 5)",
  visuals: { workedExample: { kind: "array", layout: "grid", rows: 2, cols: 3, cell: "tile", caption: "A rectangle split into 2 rows and 3 columns of same-size squares." }, paired: { kind: "array", layout: "grid", rows: 3, cols: 4, cell: "tile", caption: "A rectangle split into 3 rows and 4 columns of same-size squares." } }
};

export const USG2U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "Look at the rectangle. How many same-size squares fill it in all?",
    answer: "9",
    accept: ["9", "9 squares"],
    hints: ["Count one row: 3 squares.", "There are 3 rows.", "Add: 3 + 3 + 3."],
    wrongFeedback: "3 rows of 3 squares gives 3 + 3 + 3 = 9 squares in all.",
    visual: { kind: "array", layout: "grid", rows: 3, cols: 3, cell: "tile", caption: "A rectangle split into 3 rows and 3 columns of squares." },
  },
  {
    n: 2,
    type: "short",
    question: "Look at the rectangle. How many same-size squares fill it in all?",
    answer: "8",
    accept: ["8", "8 squares"],
    hints: ["Count one row: 4 squares.", "There are 2 rows.", "Add: 4 + 4."],
    wrongFeedback: "2 rows of 4 squares gives 4 + 4 = 8 squares in all.",
    visual: { kind: "array", layout: "grid", rows: 2, cols: 4, cell: "tile", caption: "A rectangle split into 2 rows and 4 columns of squares." },
  },
  {
    n: 3,
    type: "mc",
    question: "A rectangle is split into 4 rows and 2 columns of same-size squares. How many squares fill it?",
    choices: ["6", "8", "10"],
    answer: "8",
    hints: ["One row has 2 squares (the columns tell you that).", "There are 4 rows, so add 2 four times.", "2 + 2 + 2 + 2 = ?"],
    wrongFeedback: "4 rows of 2 squares is 2 + 2 + 2 + 2 = 8 squares. Adding 4 + 2 counts rows plus columns, not squares.",
  },
  {
    n: 4,
    type: "short",
    question: "A rectangle is split into 3 rows of 5 same-size squares. How many squares fill it in all?",
    answer: "15",
    accept: ["15", "15 squares"],
    hints: ["One row has 5 squares.", "There are 3 rows.", "Add: 5 + 5 + 5."],
    wrongFeedback: "3 rows of 5 squares gives 5 + 5 + 5 = 15 squares in all.",
  },
  {
    n: 5,
    type: "short",
    question: "A window is split into 3 rows of 3 same-size square panes. How many panes does the window have?",
    answer: "9",
    accept: ["9", "9 panes"],
    hints: ["Treat each pane as one square.", "One row has 3 panes and there are 3 rows.", "Add: 3 + 3 + 3."],
    wrongFeedback: "3 rows of 3 panes gives 3 + 3 + 3 = 9 panes.",
  },
  {
    n: 6,
    type: "short",
    question: "Look at the rectangle. How many same-size squares fill it in all?",
    answer: "20",
    accept: ["20", "20 squares"],
    hints: ["Count one row: 5 squares.", "There are 4 rows.", "Add: 5 + 5 + 5 + 5."],
    wrongFeedback: "4 rows of 5 squares gives 5 + 5 + 5 + 5 = 20 squares in all.",
    visual: { kind: "array", layout: "grid", rows: 4, cols: 5, cell: "tile", caption: "A rectangle split into 4 rows and 5 columns of squares." },
  },
  {
    n: 7,
    type: "mc",
    question: "A rectangle holds 12 same-size squares in 3 equal rows. How many squares are in each row?",
    choices: ["3", "4", "6"],
    answer: "4",
    hints: ["The 12 squares are split equally into 3 rows.", "Find the addend that works three times: ? + ? + ? = 12.", "4 + 4 + 4 = 12."],
    wrongFeedback: "12 squares in 3 equal rows means each row has 4 squares, because 4 + 4 + 4 = 12.",
  },
  {
    n: 8,
    type: "short",
    question: "Look at the rectangle. Mia says: \"There are 2 rows and 5 columns, so there are 2 + 5 = 7 squares.\" Find Mia's mistake: how many squares are there really?",
    answer: "10",
    accept: ["10", "10 squares"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["Adding rows + columns does not count squares. Count by rows instead.", "One row has 5 squares, and there are 2 rows.", "Add: 5 + 5."],
    wrongFeedback: "Mia added the row count and the column count. Counting squares by rows gives 5 + 5 = 10 squares in the rectangle, not 7.",
    visual: { kind: "array", layout: "grid", rows: 2, cols: 5, cell: "tile", caption: "A rectangle split into 2 rows and 5 columns of squares." },
  },
  {
    n: 9,
    type: "short",
    question: "Look at the rectangle. How many same-size squares fill it in all?",
    answer: "16",
    accept: ["16", "16 squares"],
    hints: ["Count one row: 4 squares.", "There are 4 rows.", "Add: 4 + 4 + 4 + 4."],
    wrongFeedback: "4 rows of 4 squares gives 4 + 4 + 4 + 4 = 16 squares in all.",
    visual: { kind: "array", layout: "grid", rows: 4, cols: 4, cell: "tile", caption: "A rectangle split into 4 rows and 4 columns of squares." },
  },
  {
    n: 10,
    type: "short",
    question: "(a) Look at the rectangle. How many squares fill it? (b) A second rectangle is split into 2 rows of 2 squares. How many squares fill that one?",
    answer: "(a) 15 (b) 4",
    accept: ["15; 4", "(a) 15. (b) 4"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["For (a): one row has 5 squares and there are 3 rows: 5 + 5 + 5.", "For (b): one row has 2 squares and there are 2 rows: 2 + 2.", "Write both counts."],
    wrongFeedback: "Part (a): 3 rows of 5 gives 15 squares. Part (b): 2 rows of 2 gives 4 squares.",
    visual: { kind: "array", layout: "grid", rows: 3, cols: 5, cell: "tile", caption: "A rectangle split into 3 rows and 5 columns of squares." },
  },
];
