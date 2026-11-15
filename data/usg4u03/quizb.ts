// Quiz B - parallel retake form
// US G4 angles that join and split (CCSS 4.MD.C.7)

import type { PracticeItem } from "../u04";

export const USG4U03_QUIZB_ITEMS: PracticeItem[] = [
  { n: 1, type: "short", question: "An angle is split into parts of 25 degrees and 55 degrees. What is the measure of the whole angle?", answer: "80 degrees", accept: ["80", "80°"], hints: ["", "", ""] },
  { n: 2, type: "short", question: "A right angle is split into a 44-degree part and an unknown part x. Find x.", answer: "46 degrees", accept: ["46", "46°", "x = 46"], hints: ["", "", ""] },
  { n: 3, type: "short", question: "A straight angle is split into a 95-degree part and an unknown part x. Find x.", answer: "85 degrees", accept: ["85", "85°", "x = 85"], hints: ["", "", ""] },
  { n: 4, type: "short", question: "Two non-overlapping parts of 70 degrees and 80 degrees are joined. What is the measure of the angle they make?", answer: "150 degrees", accept: ["150", "150°"], hints: ["", "", ""] },
  { n: 5, type: "short", question: "Solve: x + 60 = 150. Find x.", answer: "90 degrees", accept: ["90", "90°", "x = 90"], hints: ["", "", ""] },
  { n: 6, type: "short", question: "An angle is split into three parts: 15 degrees, 45 degrees and 25 degrees. What is the measure of the whole angle?", answer: "85 degrees", accept: ["85", "85°"], hints: ["", "", ""] },
  { n: 7, type: "short", question: "An angle of 130 degrees is split into two equal parts. What is the measure of each part?", answer: "65 degrees", accept: ["65", "65°"], hints: ["", "", ""] },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ana solves x + 65 = 90 by adding: x = 90 + 65 = 155. Find Ana's mistake: what is the correct value of x?",
    answer: "25 degrees", accept: ["25", "25°", "x = 25"],
    hints: ["", "", ""],
  },
  { n: 9, type: "short", question: "An angle of 145 degrees is split into a 70-degree part and an unknown part x. Find x.", answer: "75 degrees", accept: ["75", "75°", "x = 75"], hints: ["", "", ""] },
  { n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass", question: "A straight angle is split into three parts: x, 39 degrees and 81 degrees. Find x.", answer: "60 degrees", accept: ["60", "60°", "x = 60"], hints: ["", "", ""] },
];
