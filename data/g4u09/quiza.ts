// Quiz A - first attempt form
// Transcribed from curriculum/content/G4U09-area-angles.md (outcomes AB-G4-4M1/4M2)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Gates for this unit's quizzes (per source mastery rule): Q8 and Q9.

import type { PracticeItem } from "../u04";

export const G4U09_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A rectangle on grid paper is covered by unit squares in 5 rows, with 7 squares in each row. How many unit squares cover the rectangle?",
    answer: "35 unit squares", accept: ["35"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the area of a rectangle that is 9 cm by 4 cm.",
    answer: "36 cm²", accept: ["36 cm2", "36"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "An angle measures 135°. What class is it?",
    choices: ["Acute", "Right", "Obtuse", "Straight"], answer: "Obtuse",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A protractor is placed correctly: centre on the vertex, zero line along one ray. The other ray passes through the mark labelled 55 on the scale that starts at 0. What is the measure of the angle?",
    answer: "55°", accept: ["55"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "What fraction of a full circle is a 180° turn?",
    answer: "1/2",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "About what is the area of a postage stamp? (A stamp is about 2 cm by 3 cm.)",
    choices: ["1 cm²", "6 cm²", "60 cm²", "600 cm²"], answer: "6 cm²",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A sticker book page is 10 cm wide and 8 cm long. What is the area of the page?",
    answer: "80 cm²", accept: ["80 cm2", "80"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jay finds the area of a 6 cm by 5 cm rectangle. He writes: 6 + 5 = 11, so the area is 11 cm². Find Jay's mistake and write the correct area.",
    answer: "30 cm²",
    accept: ["Jay ADDED the sides. Area counts the unit squares inside the rectangle, which is multiplication: 6 x 5 = 30 cm².", "Jay added instead of multiplying - the correct area is 30 cm²"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "An angle is wider than a right angle. Its ray passes through 120 on one scale and 60 on the other scale. What is the measure of the angle?",
    answer: "120°", accept: ["120"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question:
      "A rectangle of paper has area 20 cm². It is cut into pieces and the pieces are rearranged into a new shape. Ana says: \"The new shape's area is 25 cm², because it is longer.\" Find Ana's mistake.",
    answer: "The area is still 20 cm²",
    accept: ["Cutting and rearranging the same pieces adds no paper and removes none, so the area is still 20 cm². \"Longer\" describes one direction, not the amount of surface.", "Still 20 cm² - rearranging the same pieces changes nothing"],
    hints: ["", "", ""],
  },
];
