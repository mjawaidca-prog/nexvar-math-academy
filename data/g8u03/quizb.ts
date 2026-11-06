// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/G8U03-proportionality.md (outcome AB-G8-8N5)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Describe 52 as a multiple of 13, and 13 as a multiple of 52.",
    answer: "52 = 4 × 13; 13 = (1/4) × 52",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "y is directly proportional to x, with (x, y) = (5, 12.5) and (8, 20). Find k, showing it from both pairs.",
    answer: "k = 2.5", accept: ["k = 12.5/5 = 2.5 from the first pair; audit: 20/8 = 2.5 - k = 2.5"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Using k from Q2: (a) find y when x = 9; (b) find x when y = 30.",
    answer: "(a) y = 22.5 (b) x = 12", accept: ["(a) y = 2.5 × 9 = 22.5. (b) x = 30 ÷ 2.5 = 12."],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "What is the unit rate for $96 for 8 tickets?",
    choices: ["$12 per ticket", "$0.08 per ticket", "$768 per ticket", "$8 per ticket"], answer: "$12 per ticket",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Table: x: 3, 6, 10 → y: 7.5, 15, 25. Is the relationship proportional? Justify with quotients.",
    answer: "Proportional - k = 2.5", accept: ["Proportional - quotients 7.5/3 = 15/6 = 25/10 = 2.5 in every row, so k = 2.5.", "Yes, k = 2.5"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A proportional graph passes through (0, 0) and (10, 4). (a) Find its slope (k). (b) Find y when x = 35.",
    answer: "(a) k = 0.4 (b) y = 14", accept: ["(a) k = 4/10 = 0.4. (b) y = 0.4 × 35 = 14."],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A photograph is printed 15 cm wide from an original image 5 cm wide. Find the scale factor (print ÷ original) and say whether it is an enlargement or a reduction.",
    answer: "Scale factor = 3 - an enlargement", accept: ["Scale factor = 15/5 = 3 - an enlargement."],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Checking the pairs (3, 21), (6, 42), (4, 29), Mia says: \"The quotients are 7, 7, and about 7, so it's proportional - rounding is fine here.\" Correct her.",
    answer: "Not proportional - 29/4 = 7.25, which is NOT 7", accept: ["29/4 = 7.25, which is NOT 7 - \"about 7\" is not 7. Proportionality requires the quotient to be EXACTLY constant; the third pair breaks it, so the relationship is not proportional and has no k. Rounding a quotient to make it fit manufactures a constant that isn't there."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Classify the relationship (a, b) = (4, 10), (5, 8), (8, 5) as directly proportional, inversely proportional, or neither. Give k if one exists, with evidence.",
    answer: "Inversely proportional, k = ab = 40", accept: ["Inversely proportional, k = ab = 40 - products 4 × 10 = 5 × 8 = 8 × 5 = 40 are constant, while the quotients (10/4 = 2.5, 8/5 = 1.6, 5/8 = 0.625) are not."],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A worker is paid in proportion to hours: 6 h earns $108. (a) Find k (pay per hour). (b) What is the pay for 11 h? (c) How many hours earn $270?",
    answer: "(a) k = $18 per hour (b) $198 (c) 15 h", accept: ["(a) k = 108/6 = $18 per hour. (b) 11 × 18 = $198. (c) 270 ÷ 18 = 15 h."],
    hints: ["", "", ""],
  },
];
