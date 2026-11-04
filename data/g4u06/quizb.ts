// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G4U06-percentages.md (outcome AB-G4-4N6)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U06_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "On a hundred grid (100 equal small squares), 29 squares are shaded. What percent is shaded?",
    answer: "29%",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Write 0.4 as a percent.",
    answer: "40%",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "75% means:",
    choices: ["75 out of 1000", "7.5 out of 100", "75 out of 100", "100 out of 75"], answer: "75 out of 100",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write 18% as a decimal.",
    answer: "0.18",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Write 1/4 as a percent.",
    answer: "25%",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "In a packet of 100 seeds, 46 seeds sprouted. What percent of the seeds sprouted?",
    answer: "46%",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which amount is the SMALLEST?",
    choices: ["0.6", "55%", "1/2", "65%"], answer: "1/2",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom writes: \"0.03 = 30%.\" Find Tom's mistake and write 0.03 correctly as a percent.",
    answer: "3%", accept: ["Tom moved the digits the wrong way. 0.03 is three HUNDREDTHS = 3/100, so 0.03 = 3%. (30% is 0.30.)"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Order from smallest to biggest: 72%, 27%, 7%.",
    answer: "7%, 27%, 72%",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Sara drank 50% of her full water bottle. Ben drank 1/2 of his full water bottle. The bottles are the same size. Who drank more, or did they drink the same amount?",
    answer: "The same amount", accept: ["The same amount - 50% is 50/100, which simplifies to 1/2, exactly Ben's share.", "Equal", "Same"],
    hints: ["", "", ""],
  },
];
