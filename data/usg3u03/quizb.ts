// Quiz B - parallel retake form
// US G3 rectilinear area and perimeter puzzles (CCSS 3.MD.C.7d, 3.MD.D.8 final clause)

import type { PracticeItem } from "../u04";

export const USG3U03_QUIZB_ITEMS: PracticeItem[] = [
  { n: 1, type: "short", question: "An L shape splits into a 4 by 4 rectangle and a 3 by 3 rectangle. What is its area? Write the number of square units.", answer: "25", accept: ["25 square units"], hints: ["", "", ""] },
  { n: 2, type: "short", question: "What is the perimeter of a 4 by 7 rectangle? Write the number of units.", answer: "22", accept: ["22 units"], hints: ["", "", ""] },
  {
    n: 3, type: "mc",
    question: "A 2 by 7 rectangle has perimeter 18 units. Which other rectangle also has perimeter 18 units?",
    choices: ["3 by 6", "2 by 5", "4 by 4", "7 by 7"], answer: "3 by 6",
    hints: ["", "", ""],
  },
  { n: 4, type: "short", question: "An L shape splits into a 5 by 3 rectangle and a 3 by 2 rectangle. What is its area? Write the number of square units.", answer: "21", accept: ["21 square units"], hints: ["", "", ""] },
  {
    n: 5, type: "mc",
    question: "A 3 by 10 rectangle has area 30 square units. Which other rectangle also has area 30 square units?",
    choices: ["5 by 6", "4 by 7", "3 by 9", "10 by 10"], answer: "5 by 6",
    hints: ["", "", ""],
  },
  { n: 6, type: "short", question: "What is the perimeter of a 4 by 8 rectangle? Write the number of units.", answer: "24", accept: ["24 units"], hints: ["", "", ""] },
  { n: 7, type: "short", question: "Rectangle A is 3 by 7 and Rectangle B is 4 by 4. How much bigger is A's area than B's area? Write the number of square units.", answer: "5", accept: ["5 square units"], hints: ["", "", ""] },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam says a 5 by 5 square and a 3 by 7 rectangle must have the same area because both have perimeter 20 units. Is Sam correct?",
    choices: ["Yes", "No"], answer: "No",
    hints: ["", "", ""],
  },
  { n: 9, type: "short", question: "An L shape splits into a 6 by 3 rectangle and a 2 by 2 rectangle. What is its area? Write the number of square units.", answer: "22", accept: ["22 square units"], hints: ["", "", ""] },
  { n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass", question: "A rectangle has area 48 square units and whole-number sides. One side is 6 units. What is its perimeter? Write the number of units.", answer: "28", accept: ["28 units"], hints: ["", "", ""] },
];
