// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/T3U01-si-measurement.md (outcome MAT10-3-M1)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Gates: Q8 and Q9, per the source mastery rule for quizzes.

import type { PracticeItem } from "../u04";

export const T3U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The prefix milli means:",
    choices: ["1000", "100", "0.001", "0.01"], answer: "0.001",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "How many millilitres are there in 1 litre?",
    answer: "1000 mL", accept: ["1000"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Convert 45 cm to metres.",
    answer: "0.45 m",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Convert 3.2 kg to grams.",
    answer: "3200 g",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "How many cubic centimetres are there in 1 cubic metre?",
    answer: "1,000,000 cm3", accept: ["1000000 cm3", "1,000,000 cm³", "1000000"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Convert 50 cm to inches. (1 in = 2.54 cm; nearest tenth.)",
    answer: "≈ 19.7 in", accept: ["19.7 in"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Convert 35°C to Fahrenheit. (°F = (9/5) x °C + 32.)",
    answer: "95°F", accept: ["95 F", "95 degrees Fahrenheit"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - conversion in context",
    question:
      "A hiking trail in Banff is signed as 8 km. A visitor's guidebook lists trails in miles. Convert 8 km to miles. (1 mi ≈ 1.6093 km; nearest tenth.)",
    answer: "≈ 5.0 mi", accept: ["5.0 mi", "≈ 4.97 mi", "4.97 mi"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - volume and capacity",
    question: "An aquarium holds 0.25 m3 of water. How many litres is that?",
    answer: "250 L",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question:
      "Sofia converts 500 cm to metres like this: 500 x 100 = 50,000, and writes \"50,000 m.\" Find Sofia's mistake and write the correct conversion.",
    answer: "500 cm = 5 m - converting to a larger unit divides (500 / 100), it does not multiply",
    accept: ["Sofia's mistake: converting to a LARGER unit divides - centimetres to metres is two steps up, /100. Correct: 500 / 100 = 5 m.", "5 m"],
    hints: ["", "", ""],
  },
];
