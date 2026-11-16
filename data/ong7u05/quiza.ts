// Quiz A - first attempt form
// ON G7 E1.2 views and perspective; objects given as numbered top
// views (back row first, front row last). No hints in quizzes.

import type { PracticeItem } from "../u04";

export const ONG7U05_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A perspective drawing of a school is made from a front corner, slightly above. Which faces of the school does it show?",
    choices: ["The front, one side and the top", "Only the front", "The front and the back"],
    answer: "The front, one side and the top",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Object M has this numbered top view (each number = stack height; back row first, front row last). Back row: 2, 4. Front row: 3, 1. How many squares tall is the RIGHT column of Object M's front view?",
    answer: "4 squares", accept: ["4", "four squares", "four"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Object M: back row 2, 4; front row 3, 1 (back row first). You view Object M from the BACK. In your back view, how many squares tall is the column on YOUR left?",
    answer: "4 squares", accept: ["4", "four squares", "four"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Object M: back row 2, 4; front row 3, 1. The back-left stack is 2 tall and the front-left stack in front of it is 3 tall. From the front, what do you see of the back-left stack?",
    choices: [
      "Its top cube only",
      "Nothing - it is completely hidden by the taller stack in front",
      "All of it, beside the front stack",
    ],
    answer: "Nothing - it is completely hidden by the taller stack in front",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A scale drawing of a tower in Kitchener uses the scale 1 cm = 4 m. The real tower is 20 m tall. How many centimetres tall is the tower in the drawing?",
    answer: "5 cm", accept: ["5", "five cm", "five centimetres"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A perspective view differs from a front view because the perspective view...",
    choices: [
      "is drawn from a corner, so it shows several faces of the object at once",
      "never uses a scale",
      "shows the object from directly above",
    ],
    answer: "is drawn from a corner, so it shows several faces of the object at once",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Object M: back row 2, 4; front row 3, 1 (back row first). How many squares are in the side view of Object M taken from its right side?",
    answer: "7 squares", accept: ["7", "seven squares", "seven"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Object M: back row 2, 4; front row 3, 1 (back row first). True or false: viewed from the BACK, Object M's tallest column appears on your LEFT side of the view.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Object M: back row 2, 4; front row 3, 1 (back row first). From the front, the back-right stack of 4 has the front-right stack of 1 standing in front of it. How many cubes of the back-right stack can you see above the front-right stack?",
    answer: "3 cubes", accept: ["3", "three cubes", "three"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Object M: back row 2, 4; front row 3, 1 (back row first). (a) How many cubes does Object M have in total? (b) How many squares are in its side view taken from its LEFT side?",
    answer: "(a) 10 cubes (b) 7 squares",
    accept: ["10; 7", "(a) 10 (b) 7", "10 cubes and 7 squares"],
    hints: ["", "", ""],
  },
];
