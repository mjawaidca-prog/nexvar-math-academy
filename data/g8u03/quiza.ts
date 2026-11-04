// Quiz A - first attempt form
// Transcribed from curriculum/content/G8U03-proportionality.md (outcome AB-G8-8N5)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Describe 45 as a multiple of 9, and 9 as a multiple of 45.",
    answer: "45 = 5 × 9; 9 = (1/5) × 45",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "y is directly proportional to x, with (x, y) = (4, 14) and (9, 31.5). Find k, showing it from both pairs.",
    answer: "k = 3.5", accept: ["k = 14/4 = 3.5 from the first pair; audit: 31.5/9 = 3.5 - k = 3.5"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Using k from Q2: (a) find y when x = 6; (b) find x when y = 70.",
    answer: "(a) y = 21 (b) x = 20", accept: ["(a) y = 3.5 × 6 = 21. (b) x = 70 ÷ 3.5 = 20."],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "What is the unit rate for 315 km travelled in 5 h?",
    choices: ["0.016 km/h", "63 km/h", "315 km/h", "1575 km/h"], answer: "63 km/h",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Table: x: 2, 5, 8 → y: 12, 30, 52. Is the relationship proportional? Justify with quotients.",
    answer: "Not proportional - 52/8 = 6.5 ≠ 6", accept: ["Not proportional - quotients 12/2 = 6 and 30/5 = 6, but 52/8 = 6.5 ≠ 6. The last row breaks the constant.", "No"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A proportional graph passes through (0, 0) and (8, 6). (a) Find its slope (k). (b) Find y when x = 20.",
    answer: "(a) k = 0.75 (b) y = 15", accept: ["(a) k = 6/8 = 0.75. (b) y = 0.75 × 20 = 15."],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A drawing of a beetle is 9 cm long; the actual beetle is 36 mm = 3.6 cm long. Find the scale factor (drawing ÷ actual) and say whether the drawing is an enlargement or a reduction.",
    answer: "Scale factor = 2.5 - an enlargement", accept: ["Scale factor = 9/3.6 = 2.5 - an enlargement (drawing larger than actual, k > 1)"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Checking the pairs (2, 10), (3, 15), (4, 21), Ben says: \"The quotients are 5, 5, and about 5, so it's proportional - rounding is fine here.\" Correct him.",
    answer: "Not proportional - 21/4 = 5.25, which is NOT 5", accept: ["21/4 = 5.25, which is NOT 5 - \"about 5\" is not 5. Proportionality requires the quotient to be EXACTLY constant; the third pair breaks it, so the relationship is not proportional and has no k. Rounding a quotient to make it fit manufactures a constant that isn't there."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Classify the relationship (a, b) = (3, 20), (4, 15), (5, 12) as directly proportional, inversely proportional, or neither. Give k if one exists, with evidence.",
    answer: "Inversely proportional, k = ab = 60", accept: ["Inversely proportional, k = ab = 60 - products 3 × 20 = 4 × 15 = 5 × 12 = 60 are constant, while the quotients (20/3 ≈ 6.67, 15/4 = 3.75, 12/5 = 2.4) are not."],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A recipe is proportional: 6 servings need 450 g of flour. (a) Find k (flour per serving). (b) How much flour do 10 servings need? (c) How many servings can be made from 1.2 kg of flour?",
    answer: "(a) k = 75 g per serving (b) 750 g (c) 16 servings", accept: ["(a) k = 450/6 = 75 g per serving. (b) 10 × 75 = 750 g. (c) 1.2 kg = 1200 g; 1200 ÷ 75 = 16 servings."],
    hints: ["", "", ""],
  },
];
