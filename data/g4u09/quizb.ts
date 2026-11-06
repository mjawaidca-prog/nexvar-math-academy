// Quiz B - parallel retake form
// Transcribed from curriculum/content/G4U09-area-angles.md (outcomes AB-G4-4M1/4M2)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Gates for this unit's quizzes (per source mastery rule): Q8 and Q9.

import type { PracticeItem } from "../u04";

export const G4U09_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A rectangle on grid paper is covered by unit squares in 4 rows, with 8 squares in each row. How many unit squares cover the rectangle?",
    answer: "32 unit squares", accept: ["32"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Find the area of a rectangle that is 7 cm by 3 cm.",
    answer: "21 cm²", accept: ["21 cm2", "21"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "An angle measures 85°. What class is it?",
    choices: ["Acute", "Right", "Obtuse", "Straight"], answer: "Acute",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A protractor is placed correctly: centre on the vertex, zero line along one ray. The other ray passes through the mark labelled 125 on the scale that starts at 0. What is the measure of the angle?",
    answer: "125°", accept: ["125"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "What fraction of a full circle is a 270° turn?",
    answer: "3/4",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "About what is the area of a playing card? (A card is about 6 cm by 9 cm.)",
    choices: ["5 cm²", "54 cm²", "540 cm²", "5,400 cm²"], answer: "54 cm²",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A drawing pad page is 12 cm long and 6 cm wide. What is the area of the page?",
    answer: "72 cm²", accept: ["72 cm2", "72"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam finds the area of an 8 cm by 4 cm rectangle. He writes: 8 + 4 = 12, so the area is 12 cm². Find Sam's mistake and write the correct area.",
    answer: "32 cm²",
    accept: ["Sam ADDED the sides. Area counts the unit squares inside, which is multiplication: 8 x 4 = 32 cm².", "Sam added instead of multiplying - the correct area is 32 cm²"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "An angle is narrower than a right angle. Its ray passes through 70 on one scale and 110 on the other scale. What is the measure of the angle?",
    answer: "70°", accept: ["70"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question:
      "A sheet of craft paper has area 30 cm². It is cut into pieces and the pieces are rearranged into a new shape. Leo says: \"The new shape's area is 36 cm², because it looks bigger.\" Find Leo's mistake.",
    answer: "The area is still 30 cm²",
    accept: ["Cutting and rearranging the same pieces adds no paper and removes none, so the area is still 30 cm². \"Looks bigger\" describes appearance, not the amount of surface.", "Still 30 cm² - rearranging the same pieces changes nothing"],
    hints: ["", "", ""],
  },
];
