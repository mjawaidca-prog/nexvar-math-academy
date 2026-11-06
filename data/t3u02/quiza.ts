// Quiz A - first attempt form
// Transcribed from curriculum/content/T3U02-imperial-measurement.md (outcome MAT10-3-M2)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Gates: Q8 and Q9, per the source mastery rule for quizzes.

import type { PracticeItem } from "../u04";

export const T3U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "How many inches are there in 3 feet?",
    choices: ["12", "24", "36", "48"], answer: "36",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "How many quarts are there in 1 gallon?",
    answer: "4 qt", accept: ["4"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Convert 11 ft to inches.",
    answer: "132 in",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Convert 24 fl oz to cups. (1 cup = 8 fl oz.)",
    answer: "3 cups",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "1 imperial gallon is about how many litres?",
    answer: "≈ 4.5461 L", accept: ["4.5461 L", "≈ 4.55 L", "4.55 L"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Convert 15 in to centimetres. (1 in = 2.54 cm.)",
    answer: "38.1 cm",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Convert 32°F to Celsius. (°C = (5/9) x (°F - 32).)",
    answer: "0°C", accept: ["0 C", "0"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - conversion in context",
    question:
      "A US pickup truck's fuel tank holds 30 US gallons. The owner is fuelling in Canada and thinks in litres. How many litres does the tank hold? (1 gal (US) ≈ 3.7854 L; nearest tenth.)",
    answer: "≈ 113.6 L", accept: ["113.6 L"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - two-system comparison",
    question:
      "Which holds more: 2 imperial gallons, or 9 L? By about how much? (1 gal (imp) ≈ 4.5461 L; nearest tenth.)",
    answer: "2 imperial gallons, by about 0.1 L",
    accept: ["2 imperial gallons holds more, by about 0.1 L (2 x 4.5461 = 9.1 L)", "2 imperial gallons, by 0.1 L"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question:
      "Rae converts 7 ft to inches by dividing: 7 / 12 = 0.58, and writes \"0.58 in.\" Find Rae's mistake and write the correct conversion.",
    answer: "7 ft = 84 in - converting to a smaller unit multiplies, it does not divide",
    accept: ["Rae's mistake: converting to a SMALLER unit multiplies. Feet to inches: 7 x 12 = 84 in.", "84 in"],
    hints: ["", "", ""],
  },
];
