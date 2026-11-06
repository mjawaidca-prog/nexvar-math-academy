// Quiz B — retake form, parallel to Quiz A
// Transcribed from curriculum/content/U04-QUIZ-A-and-B.md (outcomes AB-MAT6-N5 + N6 + N7)
// No hints in quizzes, by design — hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "5 pies are shared equally by 8 friends. How much pie does each friend get?",
    answer: "5/8", accept: ["5/8 of a pie"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which fraction is the same as 7 ÷ 10?",
    choices: ["10/7", "1/10", "7/10", "10 ÷ 7"], answer: "7/10",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Add: 1/4 + 2/5 = ___",
    answer: "13/20",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write 4/5 as a decimal.",
    answer: "0.8",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A bottle was 7/8 full. Sam poured out 1/4 of the bottle. How full is the bottle now?",
    answer: "5/8", accept: ["5/8 full"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Multiply: 3 × 4/9 = ___. Then write 18/24 in lowest terms. (Answer like: 1 1/3 and 3/4)",
    answer: "1 1/3 and 3/4", accept: ["4/3 and 3/4", "1 1/3, 3/4", "4/3, 3/4"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "3/4 of 24 =",
    choices: ["6", "32", "18", "12"], answer: "18",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate — add/subtract",
    question: "Add the mixed numbers: 2 1/4 + 1 5/6 = ___",
    answer: "4 1/12", accept: ["49/12"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate — flip/quotient",
    question: "9 friends share 7 metres of ribbon equally. How many metres of ribbon does each friend get?",
    answer: "7/9", accept: ["7/9 of a metre"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Each bag holds 3/4 of a kilogram. How many kilograms do 6 bags hold altogether?",
    answer: "4 1/2 kg", accept: ["9/2", "18/4", "9/2 kg", "4 1/2"],
    hints: ["", "", ""],
  },
];
