// Quiz B - second attempt form (parallel to Quiz A)
// ON G7 E1.2 views and perspective; objects given as numbered top
// views (back row first, front row last). No hints in quizzes.

import type { PracticeItem } from "../u04";

export const ONG7U05_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "You draw a cube-shaped shed from a corner, at eye level with its top edge. What is the most faces of the shed your perspective drawing can show?",
    choices: ["2 faces at eye level (front and one side); 3 if you stand above it", "Exactly 1 face", "All 6 faces"],
    answer: "2 faces at eye level (front and one side); 3 if you stand above it",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Object N has this numbered top view (each number = stack height; back row first, front row last). Back row: 5, 2. Front row: 1, 3. How many squares tall is the LEFT column of Object N's front view?",
    answer: "5 squares", accept: ["5", "five squares", "five"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Object N: back row 5, 2; front row 1, 3 (back row first). You view Object N from the BACK. In your back view, how many squares tall is the column on YOUR left?",
    answer: "3 squares", accept: ["3", "three squares", "three"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A taller stack stands directly in front of a shorter stack, in the same file. From the BACK of the object, what do you see of the shorter stack?",
    choices: [
      "Nothing changes - it is still completely hidden",
      "All of it - from the back, the shorter stack is now in front and fully visible, with the taller stack behind it",
      "Only its shadow",
    ],
    answer: "All of it - from the back, the shorter stack is now in front and fully visible, with the taller stack behind it",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A scale drawing of an arena in Oshawa uses the scale 1 cm = 5 m. The real arena is 30 m long. How many centimetres long is the arena in the drawing?",
    answer: "6 cm", accept: ["6", "six cm", "six centimetres"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Why do the columns of a view swap left and right when you move from the front of an object to the back?",
    choices: [
      "Because you now face the opposite direction, so the object's left side is on your right",
      "Because the object is rebuilt in a mirror",
      "Because back views are drawn by a different rule for heights",
    ],
    answer: "Because you now face the opposite direction, so the object's left side is on your right",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Object N: back row 5, 2; front row 1, 3 (back row first). How many squares are in the side view of Object N taken from its right side?",
    answer: "8 squares", accept: ["8", "eight squares", "eight"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Object N: back row 5, 2; front row 1, 3 (back row first). True or false: viewed from the BACK, Object N's tallest column appears on your LEFT side of the view.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Object N: back row 5, 2; front row 1, 3 (back row first). From the front, the back-left stack of 5 has the front-left stack of 1 standing in front of it. How many cubes of the back-left stack can you see above the front-left stack?",
    answer: "4 cubes", accept: ["4", "four cubes", "four"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Object N: back row 5, 2; front row 1, 3 (back row first). (a) How many cubes does Object N have in total? (b) How many squares are in its side view taken from its LEFT side?",
    answer: "(a) 11 cubes (b) 8 squares",
    accept: ["11; 8", "(a) 11 (b) 8", "11 cubes and 8 squares"],
    hints: ["", "", ""],
  },
];
