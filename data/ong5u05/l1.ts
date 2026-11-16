// Lesson ONG5U05 L1 - ON G5 E1.3 "draw top, front, and side views of
// objects, and match drawings with objects." Diagram ruling: there is
// no 3-D-views renderer, so every view is given in full as a text block
// grid (X = a filled square, . = an empty square; rows are listed top
// to bottom). Items grade only what the grid determines: square counts,
// column heights, widths, and matching a described object to a
// described view.
import type { PracticeItem } from "../u04";
import type { ONG5U05LessonData } from "./index";

export const ONG5U05L1_GOAL =
  "I can draw and read the top, front and side views of a 3-D object as block grids, and match a view to the object it belongs to.";

export const ONG5U05L1_VOCAB = [
  { term: "Front view", def: "the view you see looking straight at the front of an object. It shows width and height, but not depth." },
  { term: "Top view", def: "the view you see looking straight down on an object. It shows width and depth, but not height." },
  { term: "Side view", def: "the view you see looking straight at one side of an object. It shows depth and height, but not width." },
  { term: "Block grid", def: "a view drawn as squares. In these lessons X means a filled square and . means an empty square, and rows are listed from the top of the view to the bottom." },
];

export const ONG5U05L1_TEACHING: ONG5U05LessonData["teaching"] = {
  workedExample:
    "A cube building has this front view, written as a block grid (rows from top to bottom; X = filled square, . = empty square). Row 1: . X . / Row 2: X X X / Row 3: X X X. Read it by columns. The left column has X in rows 2 and 3, so it is 2 squares tall. The middle column has X in all 3 rows, so it is 3 squares tall. The right column matches the left: 2 squares tall. Total squares in the view: 2 + 3 + 2 = 7. A view is a flat picture of one side: cubes hidden behind other cubes do not add squares to that view.",
  selfExplanation: {
    prompt: "Why does the front view of a building NOT tell you how many cubes are in the building in total?",
    choices: [
      "Because front views are always drawn wrong, and artists never show a building the way it really looks",
      "Because cubes can hide behind other cubes in the front view, and the front view shows no depth",
      "Because cubes at the back do not count",
    ],
    answer: "Because cubes can hide behind other cubes in the front view, and the front view shows no depth",
  },
  paired:
    "A building has this top view. Row 1: X X / Row 2: . X. How many squares does the building stand on? -> 3 squares - count the X squares: 2 in row 1 and 1 in row 2.",
  faded:
    "A building has this front view. Row 1: X . / Row 2: X X. The view has ___ squares in total. -> 3",
};

export const ONG5U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What does the top view of an object show?",
    choices: [
      "The shape you see looking straight down on the object",
      "The shape you see looking straight at the front of the object",
      "How heavy the object is",
    ],
    answer: "The shape you see looking straight down on the object",
    hints: [
      "'Top' names where your eyes are: above the object.",
      "Looking straight down shows width and depth, not height.",
      "The top view is the view from directly above.",
    ],
    wrongFeedback:
      "Each view is named for where you look from. The top view is what you see looking straight down on the object; looking at the front gives the front view.",
  },
  {
    n: 2, type: "short",
    question: "A front view is written as a block grid (X = filled square, . = empty square; rows from top to bottom). Row 1: X . X / Row 2: X X X. How many squares are in this front view?",
    answer: "5 squares", accept: ["5", "five squares", "five"],
    hints: [
      "Count only the X squares, row by row.",
      "Row 1 has 2 X squares. Row 2 has 3 X squares.",
      "2 + 3 = 5 squares.",
    ],
    wrongFeedback:
      "Count the filled squares: row 1 has 2 (the middle is empty), row 2 has 3. Total 2 + 3 = 5 squares.",
  },
  {
    n: 3, type: "mc",
    question: "A front view is written as a block grid (rows from top to bottom). Row 1: . . X / Row 2: X . X / Row 3: X X X. Which column of the view is the tallest, and how tall is it?",
    choices: [
      "The right column, 3 squares tall",
      "The left column, 3 squares tall",
      "The middle column, 2 squares tall",
    ],
    answer: "The right column, 3 squares tall",
    hints: [
      "Read each column from top to bottom and count its X squares.",
      "Left column: rows 2 and 3 only. Middle column: row 3 only. Right column: all three rows.",
      "The right column has 3 X squares - it is the tallest.",
    ],
    wrongFeedback:
      "Count X squares per column: left column 2, middle column 1, right column 3. The tallest is the right column at 3 squares tall.",
  },
  {
    n: 4, type: "short",
    question: "A top view is written as a block grid (X = a square the building stands on, . = empty; rows from top to bottom). Row 1: X X . / Row 2: X . X. On how many squares does the building stand?",
    answer: "4 squares", accept: ["4", "four squares", "four"],
    hints: [
      "In a top view, each X is one square of ground the building covers.",
      "Row 1 has 2 X squares and row 2 has 2 X squares.",
      "2 + 2 = 4 squares.",
    ],
    wrongFeedback:
      "Each X in the top view is one ground square covered by the building: 2 in row 1 plus 2 in row 2 gives 4 squares.",
  },
  {
    n: 5, type: "mc",
    question: "An object is one row of 3 cubes standing side by side, every cube exactly 1 cube tall. Which description matches its front view?",
    choices: [
      "A row of 3 squares, 1 square tall",
      "A single square",
      "A column of 3 squares stacked up",
    ],
    answer: "A row of 3 squares, 1 square tall",
    hints: [
      "From the front, you see the width (3 cubes across) and the height (1 cube).",
      "Depth does not show in a front view, and there is no stacking here.",
      "3 across and 1 tall: a row of 3 squares, 1 square tall.",
    ],
    wrongFeedback:
      "The front view shows width and height: 3 cubes across gives 3 squares across, and 1 cube tall gives 1 square tall. A single square would be one cube, and a column of 3 would mean the cubes were stacked, not side by side.",
  },
  {
    n: 6, type: "short",
    question: "A side view is written as a block grid (rows from top to bottom). Row 1: . X / Row 2: X X / Row 3: X X. How many squares are in this side view?",
    answer: "5 squares", accept: ["5", "five squares", "five"],
    hints: [
      "Count the X squares row by row.",
      "Row 1 has 1, row 2 has 2, row 3 has 2.",
      "1 + 2 + 2 = 5 squares.",
    ],
    wrongFeedback:
      "Count filled squares: 1 in row 1, 2 in row 2 and 2 in row 3, for a total of 5 squares.",
  },
  {
    n: 7, type: "mc",
    question: "You draw a view of a water tower in Windsor. Your drawing shows how tall and how wide the tower is from the front, but nothing about how deep it is. Which view did you draw?",
    choices: ["The front view", "The top view", "The side view"],
    answer: "The front view",
    hints: [
      "Match the two measurements shown: height and width.",
      "The top view shows no height at all. The side view shows depth and height, not width.",
      "Height plus width, no depth: the front view.",
    ],
    wrongFeedback:
      "The front view shows width and height and hides depth. The top view would show width and depth with no height, and the side view would show depth and height instead of width.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "A front view is written as a block grid (rows from top to bottom). Row 1: X . . / Row 2: X X . / Row 3: X X X. How many squares are in this front view in total?",
    answer: "6 squares", accept: ["6", "six squares", "six"],
    hints: [
      "Count X squares in each row, then add.",
      "Row 1 has 1, row 2 has 2, row 3 has 3.",
      "1 + 2 + 3 = 6 squares.",
    ],
    wrongFeedback:
      "Row counts are 1, 2 and 3 filled squares, so the view has 1 + 2 + 3 = 6 squares in total.",
  },
  {
    n: 9, type: "short",
    question: "An object's top view covers a 2 by 2 block of 4 squares. Its front view is 2 squares wide and 1 square tall. How many cubes tall is the object?",
    answer: "1 cube", accept: ["1", "one cube", "one"],
    hints: [
      "Height is read from the front view, not the top view.",
      "The front view is 1 square tall, and each square is one cube edge.",
      "The object is 1 cube tall.",
    ],
    wrongFeedback:
      "The top view shows the footprint (2 by 2) but no height. The front view's height is the object's height: 1 square tall means 1 cube tall.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A front view is written as a block grid (rows from top to bottom). Row 1: . X X / Row 2: X X X. (a) How many columns does this front view have? (b) How many squares tall is the left column?",
    answer: "(a) 3 columns (b) 1 square",
    accept: ["3; 1", "(a) 3 (b) 1", "3 columns and 1 square"],
    hints: [
      "(a) Columns are counted across the view. (b) Read the left column top to bottom.",
      "(a) Each row lists 3 squares. (b) The left column has an empty top square and a filled bottom square.",
      "(a) 3 columns. (b) 1 square tall.",
    ],
    wrongFeedback:
      "Part (a): every row lists 3 squares, so the view is 3 columns wide. Part (b): the left column has . on top and X on the bottom, so it is only 1 square tall.",
  },
];
