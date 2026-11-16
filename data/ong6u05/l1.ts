// Lesson ONG6U05 L1 - ON G6 E1.2 "construct three-dimensional objects
// when given their top, front, and side views." Diagram ruling: there
// is no 3-D-views renderer, so views are given in full in words and
// text grids. The top view is a NUMBERED grid: each number is the
// height of the cube stack on that square; rows are listed back row
// first, front row last (the front row is nearest the viewer of the
// front view). That convention makes every count and every front/side
// column height fully determined, and every item here was counted by
// hand from it. Per the wave ruling, items grade verdicts and values
// only.
import type { PracticeItem } from "../u04";
import type { ONG6U05LessonData } from "./index";

export const ONG6U05L1_GOAL =
  "I can work out how a 3-D object is built from its top, front and side views, count its cubes, and check whether a build matches the views.";

export const ONG6U05L1_VOCAB = [
  { term: "Numbered top view", def: "a top view where each square carries a number: the number of cubes stacked on that square. Rows are listed back row first and front row last." },
  { term: "Stack", def: "the cubes piled on one square of the base. A stack's height is its number of cubes." },
  { term: "Front-view column", def: "one left-to-right column of the front view. Its height is the TALLEST stack in that front-to-back file of squares, because taller stacks hide shorter ones behind them." },
  { term: "Construct", def: "to build the object the views describe, stack by stack." },
];

export const ONG6U05L1_TEACHING: ONG6U05LessonData["teaching"] = {
  workedExample:
    "A building's numbered top view (each number = cubes stacked on that square; back row first, front row last). Back row: 1, 2. Front row: 3, 1. Build it stack by stack: back-left 1 cube, back-right 2 cubes, front-left 3 cubes, front-right 1 cube. Total cubes: 1 + 2 + 3 + 1 = 7. Now check the front view. The front view's left column looks along the left file (back 1, front 3): the taller stack hides the shorter, so the column is 3 squares tall. The right column looks along the right file (back 2, front 1): 2 squares tall. So the front view has 3 + 2 = 5 squares. The method works because the numbered top view fixes every stack, and each view column is just the maximum of its file.",
  selfExplanation: {
    prompt: "In the worked example, why is the front view's left column 3 squares tall and not 1 + 3 = 4 squares tall?",
    choices: [
      "Because the two stacks stand in line, one behind the other, so from the front you see only the taller one's height",
      "Because the back stack does not count as a cube when you are drawing a view from the front",
      "Because front views always use the front row only, and whatever stands behind the front row is never drawn at all, whatever its height",
    ],
    answer: "Because the two stacks stand in line, one behind the other, so from the front you see only the taller one's height",
  },
  paired:
    "A numbered top view. Back row: 2, 2. Front row: 1, 1. How many cubes in the building? -> 6 cubes - add every stack: 2 + 2 + 1 + 1 = 6.",
  faded:
    "A numbered top view with one column of squares. Back square: 1. Front square: 4. The front view of this building is ___ squares tall. -> 4",
};

export const ONG6U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A numbered top view (each number = cubes on that square; back row first, front row last). Back row: 2, 1. Front row: 1, 1. How many cubes are in the building in total?",
    answer: "5 cubes", accept: ["5", "five cubes", "five"],
    hints: [
      "The total is the sum of every stack height in the top view.",
      "Add all four numbers: 2, 1, 1 and 1.",
      "2 + 1 + 1 + 1 = 5 cubes.",
    ],
    wrongFeedback:
      "Every number in the numbered top view is one stack's cubes. Add them all: 2 + 1 + 1 + 1 = 5 cubes.",
  },
  {
    n: 2, type: "mc",
    question: "In a numbered top view, what does the number written on one square tell you?",
    choices: [
      "How many cubes are stacked on that square",
      "How many squares are in the whole building",
      "How tall the front view is",
    ],
    answer: "How many cubes are stacked on that square",
    hints: [
      "Each square of the top view is one spot on the base.",
      "The number counts the pile standing on that one spot.",
      "It is the height of the stack on that square.",
    ],
    wrongFeedback:
      "A numbered top view labels every base square with the height of the stack standing on it. It does not directly give the total squares or the front view height - those come from combining the numbers.",
  },
  {
    n: 3, type: "short",
    question: "A numbered top view. Back row: 1, 3. Front row: 2, 1. How tall is the tallest stack in the building?",
    answer: "3 cubes", accept: ["3", "three cubes", "three"],
    hints: [
      "The tallest stack is the biggest number in the top view.",
      "The numbers are 1, 3, 2 and 1.",
      "The biggest is 3 cubes.",
    ],
    wrongFeedback:
      "Stack heights are 1, 3, 2 and 1. The largest is 3, so the tallest stack is 3 cubes high.",
  },
  {
    n: 4, type: "short",
    question: "A numbered top view (back row first, front row last). Back row: 2, 1. Front row: 1, 4. In the front view, how many squares tall is the RIGHT column?",
    answer: "4 squares", accept: ["4", "four squares", "four"],
    hints: [
      "The right column of the front view looks along the right file: back-right and front-right.",
      "Right file heights are 1 (back) and 4 (front). The view shows the taller one.",
      "The taller of 1 and 4 is 4 squares.",
    ],
    wrongFeedback:
      "The front view's right column is the maximum of the right file: back-right 1 and front-right 4. The 4-stack hides the 1-stack, so the column is 4 squares tall.",
  },
  {
    n: 5, type: "mc",
    question: "A building's numbered top view is: Back row: 1, 1. Front row: 1, 1 (four stacks, each 1 cube tall). A student draws its front view as 2 squares wide and 2 squares tall. Is the student's front view correct?",
    choices: [
      "Yes, it matches the building",
      "No - the front view should be 2 squares wide and only 1 square tall",
      "No - the front view should be 4 squares wide",
    ],
    answer: "No - the front view should be 2 squares wide and only 1 square tall",
    hints: [
      "Every stack is 1 cube tall, so nothing in the building is 2 cubes high.",
      "Front view width = number of columns (2). Front view height = tallest stack (1).",
      "The drawing must be 2 wide and 1 tall, so the student's is wrong.",
    ],
    wrongFeedback:
      "All four stacks are 1 cube tall, so every front-view column is 1 square tall. The front view is 2 squares wide (two columns) and 1 square tall. The student's 2-tall drawing does not match.",
  },
  {
    n: 6, type: "short",
    question: "A building's front view shows its left column 3 squares tall. Its numbered top view has front-left 1, and the only other square in the left file is back-left. What must the back-left stack height be?",
    answer: "3", accept: ["3 cubes", "three"],
    hints: [
      "A front-view column shows the TALLEST stack in its file.",
      "The left file has stacks 1 (front) and the unknown back stack. Their maximum must be 3.",
      "Since 1 is not 3, the back-left stack must be 3.",
    ],
    wrongFeedback:
      "The front view's left column equals the taller of front-left (1) and back-left. It shows 3, and the front stack is only 1, so the back-left stack must supply the 3: its height is 3.",
  },
  {
    n: 7, type: "short",
    question: "A numbered top view (back row first, front row last). Back row: 1, 2, 1. Front row: 2, 1, 3. How many cubes are in the building in total?",
    answer: "10 cubes", accept: ["10", "ten cubes", "ten"],
    hints: [
      "Add all six stack heights.",
      "Back row adds to 4. Front row adds to 6.",
      "4 + 6 = 10 cubes.",
    ],
    wrongFeedback:
      "Sum every stack: back row 1 + 2 + 1 = 4, front row 2 + 1 + 3 = 6, total 4 + 6 = 10 cubes.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "A numbered top view (back row first, front row last). Back row: 3, 1. Front row: 1, 2. How many squares are in the front view of this building in total?",
    answer: "5 squares", accept: ["5", "five squares", "five"],
    hints: [
      "Work out each front-view column first: it is the tallest stack in its file.",
      "Left file: max of 3 and 1 is 3. Right file: max of 1 and 2 is 2.",
      "Total squares: 3 + 2 = 5.",
    ],
    wrongFeedback:
      "Front-view columns are file maximums: left max(3, 1) = 3 squares, right max(1, 2) = 2 squares. The front view has 3 + 2 = 5 squares in total. (The building has 7 cubes - cubes and view squares are different counts.)",
  },
  {
    n: 9, type: "mc",
    question: "A numbered top view (back row first, front row last). Back row: 2, 1. Front row: 1, 3. How many squares are in the SIDE view taken from the right side of the building?",
    choices: ["4 squares", "5 squares", "7 squares"],
    answer: "5 squares",
    hints: [
      "From the side, each column of the view is one ROW of the top view, and its height is that row's tallest stack.",
      "Back row tallest: max(2, 1) = 2. Front row tallest: max(1, 3) = 3.",
      "Side view squares: 2 + 3 = 5.",
    ],
    wrongFeedback:
      "A side view's columns are the top view's rows, each as tall as its tallest stack: back row max(2, 1) = 2, front row max(1, 3) = 3. Total 2 + 3 = 5 squares. (7 is the cube total, not the side-view square count.)",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A numbered top view (back row first, front row last). Back row: 1, 4. Front row: 2, 1. (a) How many cubes are in the building in total? (b) How tall is the tallest stack?",
    answer: "(a) 8 cubes (b) 4 cubes",
    accept: ["8; 4", "(a) 8 (b) 4", "8 cubes and 4 cubes"],
    hints: [
      "(a) Add all four stack heights. (b) Find the biggest single number.",
      "(a) 1 + 4 + 2 + 1. (b) The numbers are 1, 4, 2, 1.",
      "(a) 8 cubes. (b) 4 cubes.",
    ],
    wrongFeedback:
      "Part (a): total cubes = 1 + 4 + 2 + 1 = 8. Part (b): the largest stack height among 1, 4, 2, 1 is 4 cubes.",
  },
];
