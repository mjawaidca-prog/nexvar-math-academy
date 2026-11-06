// Quiz A - first attempt form
// Transcribed from curriculum/content/G2U06-unit-fractions.md (outcome AB-MAT2-2N3)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U06_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A circle is split into 5 equal parts. 1 part is shaded. What fraction is shaded?",
    answer: "1/5", accept: ["one fifth"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A bar is split into 3 parts. 2 parts are big. 1 part is small. Are the parts equal parts?",
    answer: "No", accept: ["No - unequal parts", "unequal parts"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "1 part of a whole split into 6 equal parts is:",
    choices: ["1/4", "1/6", "1/8"], answer: "1/6",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "How many thirds make 1 whole?",
    answer: "3 thirds", accept: ["3"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "4 friends share a cake fairly. The cake is cut into 4 parts, the same size. What fraction does each friend get?",
    answer: "1/4", accept: ["1/4 of the cake", "one fourth"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "2 pies are the same size. One is in 2 parts. One is in 8 parts. Which part is smaller: 1/2 or 1/8?",
    answer: "1/8", accept: ["one eighth"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "12 counters are split into 4 equal groups. 1 group is what fraction of the whole set?",
    choices: ["1/2", "1/3", "1/4"], answer: "1/4",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lux says: \"1/5 is bigger than 1/3, because 5 is bigger than 3. The parts are from same-size wholes.\" Is Lux right?",
    answer: "No - 1/3 is bigger", accept: ["No. More equal parts in the same whole means smaller parts, so 1/3 is bigger than 1/5", "1/3 is bigger"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A cake is cut into 6 equal parts. Mum eats 1 part. How many sixths are left?",
    answer: "5 sixths", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "How many ninths make 1 whole?",
    answer: "9 ninths", accept: ["9"],
    hints: ["", "", ""],
  },
];
