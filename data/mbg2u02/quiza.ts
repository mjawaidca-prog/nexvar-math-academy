// Quiz A - first attempt form
// MB G2 2.SS.5 "Demonstrate that changing the orientation of an object does
// not alter the measurements of its attributes."
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const MBG2U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A book lying flat measures 15 cm along its long side. The book is stood up on its edge. How long is that same side now?",
    choices: ["13 cm", "15 cm", "17 cm"],
    answer: "15 cm",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A full jug holds 5 cups of water. The jug is tilted and then set upright again, and no water is poured out. How many cups of water does the jug hold now?",
    answer: "5 cups", accept: ["5", "five cups", "five"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A flat paper shape covers exactly 7 squares on a grid. The shape is turned around on the grid. How many squares does it cover now?",
    choices: ["7 squares", "5 squares", "9 squares"],
    answer: "7 squares",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A ribbon measures 11 cubes long. The ribbon is flipped over end to end. How many cubes long is the ribbon now?",
    answer: "11 cubes", accept: ["11", "eleven cubes", "eleven"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A closed box has a mass of 2 kg when it sits flat on a scale. The box is turned onto its side on the same scale. What is its mass now?",
    choices: ["1 kg", "4 kg", "2 kg"],
    answer: "2 kg",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A water bottle measures 18 cm from its top to its bottom. The bottle is laid down on its side. How many centimetres is the bottle from one end to the other while it lies on its side?",
    answer: "18 cm", accept: ["18", "eighteen cm", "eighteen centimetres"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A flat mat covers exactly 9 squares on the floor. The mat is flipped over onto its other side. How many squares does it cover now?",
    choices: ["7 squares", "9 squares", "11 squares"],
    answer: "9 squares",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A card measures 7 cm long. The card is flipped over so the back faces up. How many centimetres long is the card now?",
    answer: "7 cm", accept: ["7", "seven cm", "seven centimetres"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "A sealed bottle holds 750 mL of juice when it stands upright. The bottle is laid on its side, still sealed. How much juice does the bottle hold now?",
    choices: ["750 mL", "650 mL", "850 mL"],
    answer: "750 mL",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Nia turns a ruler around on her desk and says, 'Now the ruler is longer, because it points the other way.' Is Nia correct?",
    choices: [
      "Yes - rulers get longer when they point a new way",
      "No - turning a ruler does not change its length",
      "Yes - a turned ruler always measures more",
    ],
    answer: "No - turning a ruler does not change its length",
    hints: ["", "", ""],
  },
];
