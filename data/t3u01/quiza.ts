// Quiz A - first attempt form
// Transcribed from curriculum/content/T3U01-si-measurement.md (outcome MAT10-3-M1)
// No hints in quizzes, by design - hint rungs are empty placeholders.
// Gates: Q8 and Q9, per the source mastery rule for quizzes.

import type { PracticeItem } from "../u04";

export const T3U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The prefix deci means:",
    choices: ["10", "0.1", "100", "0.01"], answer: "0.1",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "How many metres are there in 1 kilometre?",
    answer: "1000 m", accept: ["1000"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Convert 2.8 m to centimetres.",
    answer: "280 cm",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Convert 1500 mL to litres.",
    answer: "1.5 L",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "How many square centimetres are there in 1 square metre?",
    answer: "10,000 cm2", accept: ["10000 cm2", "10,000 cm²", "10000"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Convert 25 cm to inches. (1 in = 2.54 cm; nearest tenth.)",
    answer: "≈ 9.8 in", accept: ["9.8 in"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Convert 20°C to Fahrenheit. (°F = (9/5) x °C + 32.)",
    answer: "68°F", accept: ["68 F", "68 degrees Fahrenheit"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - conversion in context",
    question:
      "A warehouse shelf beam is 1.8 m long. A US supplier's catalogue lists beams in yards. Convert 1.8 m to yards. (1 yd ≈ 0.9144 m; nearest tenth.)",
    answer: "≈ 2.0 yd", accept: ["2.0 yd", "≈ 1.97 yd", "1.97 yd"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - volume and capacity",
    question: "A storage bin has a volume of 0.06 m3. How many litres does it hold?",
    answer: "60 L",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question:
      "Jay converts 3 m to centimetres and writes 30 cm. He says: \"There are 10 centimetres in a metre, like there are 10 millimetres in a centimetre.\" Find Jay's mistake and write the correct conversion.",
    answer: "3 m = 300 cm - metre to centimetre is two ladder steps, so 1 m = 100 cm, not 10",
    accept: ["Jay's mistake: metre to centimetre is TWO ladder steps (m -> dm -> cm), so 1 m = 100 cm, not 10. The 10-count belongs to a single step (cm -> mm). Correct: 3 m = 300 cm.", "300 cm"],
    hints: ["", "", ""],
  },
];
