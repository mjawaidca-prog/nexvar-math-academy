// Lesson G3U05 L3 - transcribed from curriculum/content/G3U05-multiply-divide-facts.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U05L3_GOAL =
  "I can find a missing number in a multiplication or division sentence - a missing factor, a missing divisor, or a missing dividend - by using the fact family.";

export const G3U05L3_VOCAB = [
  { term: "Missing quantity", def: "the unknown number in a number sentence, written as □." },
  { term: "Missing factor", def: "the □ in a multiplication: 9 × □ = 72. Find it by dividing: 72 ÷ 9." },
  { term: "Missing dividend", def: "the □ that starts a division: □ ÷ 5 = 7. Find it by multiplying: 5 × 7." },
  { term: "Missing divisor", def: "the □ that splits in a division: 54 ÷ □ = 6. Find it by dividing: 54 ÷ 6." },
];

export const G3U05L3_TEACHING = {
  workedExample:
    "□ × 6 = 42. The □ is a factor. Factors are found by dividing the product by the known factor: 42 ÷ 6 = 7. So □ = 7. Check by putting it back: 7 × 6 = 42. It works in the other seat too: 8 × □ = 56 -> 56 ÷ 8 = 7 -> □ = 7. Say it plainly: to find a missing factor, DIVIDE. The family does the work.",
  selfExplanation: {
    prompt: "Why do we divide to find a missing factor?",
    choices: [
      "Division undoes multiplication - it splits the product back into its factors",
      "Division is easier than multiplication",
    ],
    answer: "Division undoes multiplication - it splits the product back into its factors",
  },
  paired: "□ × 9 = 63 -> 7 (63 ÷ 9 = 7)",
  faded:
    "\"7 × □ = 49: □ = 49 ÷ 7 = ___.\" -> 7",
  visuals: {
    workedExample: { kind: "array", layout: "grid", rows: 7, cols: 6, caption: "□ × 6 = 42: build 42 in rows of 6 and count the rows — there are 7. So □ = 7." } satisfies VisualSpec,
    paired: { kind: "array", layout: "grid", rows: 7, cols: 9, caption: "□ × 9 = 63: 7 rows of 9, so □ = 7." } satisfies VisualSpec,
  },
};

export const G3U05L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "□ × 7 = 49. □ = ___",
    answer: "7",
    hints: [
      "The □ is a factor. Which operation undoes multiplication?",
      "Divide the product by the known factor: 49 ÷ 7.",
      "Count by 7s to 49 - the number of landings is the □.",
    ],
    wrongFeedback:
      "Divide the product by the known factor: 49 ÷ 7. Check by multiplying back.",
  },
  {
    n: 2, type: "short",
    question: "9 × □ = 72. □ = ___",
    answer: "8",
    hints: [
      "Missing factor - divide the product by 9.",
      "72 ÷ 9: count by 9s to 72.",
      "72 is the 8th landing of the 9s.",
    ],
    wrongFeedback:
      "72 ÷ 9 finds the missing factor. If you answered 63, you subtracted - factors are found by dividing.",
  },
  {
    n: 3, type: "mc",
    question: "□ ÷ 4 = 6. □ = ___",
    choices: ["10", "24", "20", "2"], answer: "24",
    hints: [
      "The □ starts the division - it is the whole that was split. How do you rebuild a whole from its parts?",
      "Multiply the divisor by the quotient: 4 × 6.",
      "4 groups of 6 rebuild the whole.",
    ],
    wrongFeedback:
      "The □ is the whole that was split: rebuild it with 4 × 6. A adds, D subtracts, C uses 5 × 4.",
  },
  {
    n: 4, type: "short",
    question: "54 ÷ □ = 6. □ = ___",
    answer: "9",
    hints: [
      "The □ is the splitter. What does 54 ÷ 6 give you?",
      "Divide the dividend by the quotient: 54 ÷ 6.",
      "Check by putting it back: 54 split by your answer must give 6.",
    ],
    wrongFeedback:
      "Missing splitter: 54 ÷ 6. Check: 54 ÷ 9 = 6.",
  },
  {
    n: 5, type: "short",
    question: "Sam has 48 stickers. He puts them in piles of 6. How many piles does he make?",
    answer: "8 piles", accept: ["8"],
    hints: [
      "Write the story as a number sentence. Which number is missing?",
      "6 × □ = 48 - a missing factor. Divide 48 by 6.",
      "Count by 6s to 48; count the landings.",
    ],
    wrongFeedback:
      "Write it as 6 × □ = 48. Missing factor: 48 ÷ 6.",
  },
  {
    n: 6, type: "short",
    question: "□ × 8 = 64. □ = ___",
    answer: "8",
    hints: [
      "Missing factor again: divide 64 by 8.",
      "Count by 8s to 64.",
      "64 is the 8th landing - both factors match.",
    ],
    wrongFeedback:
      "64 ÷ 8. A square family - both factors are the same number.",
  },
  {
    n: 7, type: "short",
    question: "□ ÷ 9 = 5. □ = ___",
    answer: "45",
    hints: [
      "The □ is the amount that was split into 9 parts of 5.",
      "Rebuild it: 9 × 5.",
      "9 groups of 5 make the whole.",
    ],
    wrongFeedback:
      "Missing start: multiply 9 × 5 to rebuild the whole.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lena solves □ × 5 = 45 by computing 45 + 5 = 50. She writes □ = 50. Find Lena's mistake and give the correct value of □.",
    answer: "9", accept: ["Adding does not undo multiplication. A missing factor is found by dividing: 45 ÷ 5 = 9. □ = 9"],
    hints: [
      "Lena added. Does adding undo multiplying? Put her answer back into the sentence.",
      "50 × 5 is far more than 45, so 50 cannot be the missing factor.",
      "Divide instead: 45 ÷ 5 - count by 5s to 45.",
    ],
    wrongFeedback:
      "Lena used the wrong undoing. Put her 50 back in: 50 × 5 = 250, not 45 - her answer fails its own check.",
  },
  {
    n: 9, type: "short",
    question: "A class has 28 students. They sit at tables of 4. How many tables are there?",
    answer: "7 tables", accept: ["7"],
    hints: [
      "Tables of 4 with 28 students: write it with a □.",
      "4 × □ = 28 - divide 28 by 4.",
      "Count by 4s to 28; count the landings.",
    ],
    wrongFeedback:
      "Write it as 4 × □ = 28, or 28 ÷ 4. Missing factor: 28 ÷ 4.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find both missing numbers: □ × 9 = 81 and 63 ÷ □ = 9.",
    answer: "9; 7", accept: ["9 and 7", "9, 7"],
    hints: [
      "First □ is a factor: divide 81 by 9. Second □ is a splitter: divide 63 by 9.",
      "Count by 9s to 81, then count by 9s to 63.",
      "The two landing counts - 9 and 7 - are your two missing numbers, in order.",
    ],
    wrongFeedback:
      "Both must be right. First: 81 ÷ 9. Second: missing splitter, 63 ÷ 9. Check each by putting it back.",
  },
];
