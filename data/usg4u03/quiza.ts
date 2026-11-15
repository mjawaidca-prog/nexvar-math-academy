// Quiz A - first attempt form
// US G4 angles that join and split (CCSS 4.MD.C.7)

import type { PracticeItem } from "../u04";

export const USG4U03_QUIZA_ITEMS: PracticeItem[] = [
  { n: 1, type: "short", question: "An angle is split into parts of 35 degrees and 55 degrees. What is the measure of the whole angle?", answer: "90 degrees", accept: ["90", "90°"], hints: ["", "", ""] },
  { n: 2, type: "short", question: "A right angle is split into a 38-degree part and an unknown part x. Find x.", answer: "52 degrees", accept: ["52", "52°", "x = 52"], hints: ["", "", ""] },
  { n: 3, type: "short", question: "A straight angle is split into a 115-degree part and an unknown part x. Find x.", answer: "65 degrees", accept: ["65", "65°", "x = 65"], hints: ["", "", ""] },
  { n: 4, type: "short", question: "Two non-overlapping parts of 65 degrees and 75 degrees are joined. What is the measure of the angle they make?", answer: "140 degrees", accept: ["140", "140°"], hints: ["", "", ""] },
  { n: 5, type: "short", question: "Solve: x + 25 = 120. Find x.", answer: "95 degrees", accept: ["95", "95°", "x = 95"], hints: ["", "", ""] },
  { n: 6, type: "short", question: "An angle is split into three parts: 30 degrees, 40 degrees and 20 degrees. What is the measure of the whole angle?", answer: "90 degrees", accept: ["90", "90°"], hints: ["", "", ""] },
  { n: 7, type: "short", question: "An angle of 100 degrees is split into two equal parts. What is the measure of each part?", answer: "50 degrees", accept: ["50", "50°"], hints: ["", "", ""] },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ben solves x + 55 = 180 by adding: x = 180 + 55 = 235. Find Ben's mistake: what is the correct value of x?",
    answer: "125 degrees", accept: ["125", "125°", "x = 125"],
    hints: ["", "", ""],
  },
  { n: 9, type: "short", question: "An angle of 170 degrees is split into an 85-degree part and an unknown part x. Find x.", answer: "85 degrees", accept: ["85", "85°", "x = 85"], hints: ["", "", ""] },
  { n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass", question: "A right angle is split into a 27-degree part and an unknown part x. Find x.", answer: "63 degrees", accept: ["63", "63°", "x = 63"], hints: ["", "", ""] },
];
