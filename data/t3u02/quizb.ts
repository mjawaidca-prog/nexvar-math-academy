// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/T3U02-imperial-measurement.md (outcome MAT10-3-M2)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Gates: Q8 and Q9, per the source mastery rule for quizzes.

import type { PracticeItem } from "../u04";

export const T3U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "How many feet are there in 1 mile?",
    choices: ["1000", "1760", "5280", "3600"], answer: "5280",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "How many cups are there in 1 pint?",
    answer: "2 cups", accept: ["2"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Convert 108 in to feet.",
    answer: "9 ft",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Convert 2 gal to quarts.",
    answer: "8 qt",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "1 US gallon is about how many litres?",
    answer: "≈ 3.7854 L", accept: ["3.7854 L", "≈ 3.79 L", "3.79 L"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Convert 20 in to centimetres. (1 in = 2.54 cm.)",
    answer: "50.8 cm",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Convert 59°F to Celsius. (°C = (5/9) x (°F - 32).)",
    answer: "15°C", accept: ["15 C", "15"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - conversion in context",
    question:
      "A Canadian hiker reads a US guidebook: \"The spring is 2 miles ahead.\" How many kilometres is that? (1 mi ≈ 1.6093 km; nearest tenth.)",
    answer: "≈ 3.2 km", accept: ["3.2 km", "≈ 3.22 km", "3.22 km"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - two-system comparison",
    question:
      "Which is heavier: 3 tons or 3 tonnes? By about how many pounds? (1 ton = 2000 lb; 1 tonne = 1000 kg; 1 kg ≈ 2.2046 lb.)",
    answer: "3 tonnes, by about 614 lb",
    accept: ["3 tonnes is heavier, by about 614 lb (3 tons = 6000 lb; 3 tonnes = 3000 kg x 2.2046 = 6613.8 lb; difference 613.8 ≈ 614)", "3 tonnes, by 614 lb"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question:
      "Sam converts 86°F to Celsius like this: (5/9) x 86 = 47.8, and writes \"47.8°C.\" Find Sam's mistake and write the correct conversion.",
    answer: "30°C - Sam never subtracted the 32 shift: (5/9) x (86 - 32) = 30",
    accept: ["Sam's mistake: he never subtracted the 32 shift - the formula is °C = (5/9) x (°F - 32). Correct: (5/9) x (86 - 32) = (5/9) x 54 = 30°C.", "30°C"],
    hints: ["", "", ""],
  },
];
