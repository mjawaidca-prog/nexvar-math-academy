// Quiz B - parallel retake form
// MB G2 2.SS.5 "Demonstrate that changing the orientation of an object does
// not alter the measurements of its attributes."
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const MBG2U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A book lying flat measures 13 cm along its long side. The book is stood up on its edge. How long is that same side now?",
    choices: ["15 cm", "11 cm", "13 cm"],
    answer: "13 cm",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A full jug holds 6 cups of water. The jug is tilted and then set upright again, and no water is poured out. How many cups of water does the jug hold now?",
    answer: "6 cups", accept: ["6", "six cups", "six"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A flat paper shape covers exactly 5 squares on a grid. The shape is turned around on the grid. How many squares does it cover now?",
    choices: ["3 squares", "5 squares", "7 squares"],
    answer: "5 squares",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A ribbon measures 9 cubes long. The ribbon is flipped over end to end. How many cubes long is the ribbon now?",
    answer: "9 cubes", accept: ["9", "nine cubes", "nine"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A closed box has a mass of 4 kg when it sits flat on a scale in Gimli. The box is turned onto its side on the same scale. What is its mass now?",
    choices: ["4 kg", "3 kg", "6 kg"],
    answer: "4 kg",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A water bottle measures 22 cm from its top to its bottom. The bottle is laid down on its side. How many centimetres is the bottle from one end to the other while it lies on its side?",
    answer: "22 cm", accept: ["22", "twenty-two cm", "twenty-two centimetres"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A flat mat covers exactly 12 squares on the floor. The mat is flipped over onto its other side. How many squares does it cover now?",
    choices: ["10 squares", "14 squares", "12 squares"],
    answer: "12 squares",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A card measures 10 cm long. The card is flipped over so the back faces up. How many centimetres long is the card now?",
    answer: "10 cm", accept: ["10", "ten cm", "ten centimetres"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "A sealed bottle holds 600 mL of water when it stands upright. The bottle is laid on its side, still sealed. How much water does the bottle hold now?",
    choices: ["500 mL", "600 mL", "700 mL"],
    answer: "600 mL",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Omar flips a book over and says, 'Now the book is heavier, because the back cover is on top.' Is Omar correct?",
    choices: [
      "Yes - a book is heavier with its back cover on top",
      "Yes - flipped books always gain mass",
      "No - flipping a book does not change its mass",
    ],
    answer: "No - flipping a book does not change its mass",
    hints: ["", "", ""],
  },
];
