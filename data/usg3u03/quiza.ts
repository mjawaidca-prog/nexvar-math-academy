// Quiz A - first attempt form
// US G3 rectilinear area and perimeter puzzles (CCSS 3.MD.C.7d, 3.MD.D.8 final clause)

import type { PracticeItem } from "../u04";

export const USG3U03_QUIZA_ITEMS: PracticeItem[] = [
  { n: 1, type: "short", question: "An L shape splits into a 4 by 5 rectangle and a 3 by 2 rectangle. What is its area? Write the number of square units.", answer: "26", accept: ["26 square units"], hints: ["", "", ""] },
  { n: 2, type: "short", question: "What is the perimeter of a 5 by 4 rectangle? Write the number of units.", answer: "18", accept: ["18 units"], hints: ["", "", ""] },
  {
    n: 3, type: "mc",
    question: "A 3 by 6 rectangle has perimeter 18 units. Which other rectangle also has perimeter 18 units?",
    choices: ["4 by 5", "2 by 6", "3 by 3", "6 by 6"], answer: "4 by 5",
    hints: ["", "", ""],
  },
  { n: 4, type: "short", question: "An L shape splits into a 6 by 2 rectangle and a 4 by 3 rectangle. What is its area? Write the number of square units.", answer: "24", accept: ["24 square units"], hints: ["", "", ""] },
  {
    n: 5, type: "mc",
    question: "A 2 by 9 rectangle has area 18 square units. Which other rectangle also has area 18 square units?",
    choices: ["3 by 6", "4 by 5", "2 by 8", "9 by 9"], answer: "3 by 6",
    hints: ["", "", ""],
  },
  { n: 6, type: "short", question: "What is the perimeter of a 3 by 8 rectangle? Write the number of units.", answer: "22", accept: ["22 units"], hints: ["", "", ""] },
  { n: 7, type: "short", question: "Rectangle A is 4 by 5 and Rectangle B is 2 by 8. How much bigger is A's area than B's area? Write the number of square units.", answer: "4", accept: ["4 square units"], hints: ["", "", ""] },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Mia says a 4 by 4 square and a 2 by 6 rectangle must have the same area because both have perimeter 16 units. Is Mia correct?",
    choices: ["Yes", "No"], answer: "No",
    hints: ["", "", ""],
  },
  { n: 9, type: "short", question: "An L shape splits into a 7 by 2 rectangle and a 3 by 3 rectangle. What is its area? Write the number of square units.", answer: "23", accept: ["23 square units"], hints: ["", "", ""] },
  { n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass", question: "A rectangle has area 36 square units and whole-number sides. One side is 4 units. What is its perimeter? Write the number of units.", answer: "26", accept: ["26 units"], hints: ["", "", ""] },
];
