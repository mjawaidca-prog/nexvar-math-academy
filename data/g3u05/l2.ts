// Lesson G3U05 L2 - transcribed from curriculum/content/G3U05-multiply-divide-facts.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U05L2_GOAL =
  "I can multiply and divide within 100, and I can check my answer with the inverse operation - division checks multiplication, and multiplication checks division.";

export const G3U05L2_VOCAB = [
  { term: "Product", def: "the result of a multiplication. In 7 × 8 = 56, the product is 56." },
  { term: "Quotient", def: "the result of a division. In 56 ÷ 7 = 8, the quotient is 8." },
  { term: "Inverse operations", def: "operations that undo each other. Multiplication and division are inverses." },
  { term: "Check", def: "to use the inverse operation to test whether an answer is right." },
];

export const G3U05L2_TEACHING = {
  workedExample:
    "Is 7 × 8 = 56 right? Multiplication and division are a family. If 7 × 8 = 56, then the product split by one factor must give the other factor: 56 ÷ 7 = 8 and 56 ÷ 8 = 7. Both divisions land exactly, with nothing left over. The product checks out. Say it plainly: a check is not doing the problem again - it is UNDOING it.",
  selfExplanation: {
    prompt: "Why does 56 ÷ 7 = 8 prove that 7 × 8 = 56?",
    choices: [
      "Division undoes multiplication - splitting 56 into 7 equal parts gives 8, the other factor",
      "The numbers are the same, so it must be a trick",
    ],
    answer: "Division undoes multiplication - splitting 56 into 7 equal parts gives 8, the other factor",
  },
  paired: "Check 6 × 9 = 54 with a division. -> 54 ÷ 6 = 9 (or 54 ÷ 9 = 6)",
  faded:
    "\"Check 8 × 4 = 32: 32 ÷ 8 = ___\" -> 4",
  visuals: {
    workedExample: { kind: "array", layout: "grid", rows: 7, cols: 8, turnWith: { rows: 8, cols: 7 }, caption: "7 × 8 = 56. Undo it: 56 ÷ 7 = 8 and 56 ÷ 8 = 7 — both land exactly, so the product checks out." } satisfies VisualSpec,
    paired: { kind: "array", layout: "grid", rows: 6, cols: 9, caption: "6 × 9 = 54. The check divides it back: 54 ÷ 6 = 9." } satisfies VisualSpec,
  },
};

export const G3U05L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "9 × 6 = ___",
    answer: "54",
    hints: [
      "Which strategy fits 9 × 6 - parts, or compensation with 10?",
      "10 × 6 = 60 is one group too many.",
      "Take one group of 6 away from 60.",
    ],
    wrongFeedback:
      "Compensation: 10 × 6 = 60, take back one 6. Check later with 54 ÷ 9.",
  },
  {
    n: 2, type: "short",
    question: "72 ÷ 8 = ___",
    answer: "9",
    hints: [
      "Turn it around: 8 × ___ = 72.",
      "Count by 8s: 8, 16, 24, 32, 40, 48, 56, 64, 72.",
      "Count your landings - 72 is the 9th landing.",
    ],
    wrongFeedback:
      "Undo it in your head: 8 × ___ = 72. Count by 8s.",
  },
  {
    n: 3, type: "mc",
    question: "Which division checks 6 × 9 = 54?",
    choices: ["54 ÷ 6 = 9", "54 ÷ 9 = 4", "54 ÷ 54 = 6", "9 ÷ 6 = 54"], answer: "54 ÷ 6 = 9",
    hints: [
      "A checking division starts with the product. Which choice starts with 54?",
      "The product splits by one factor to show the other factor.",
      "54 split into 6 equal parts gives the other factor of the family.",
    ],
    wrongFeedback:
      "A check keeps the same three numbers and splits the PRODUCT. B has a wrong answer; C and D do not split 54 into the family.",
  },
  {
    n: 4, type: "short",
    question: "Multiply in parts: 13 × 7 = ___",
    answer: "91",
    hints: [
      "Break 13 into 10 + 3.",
      "10 × 7 = 70 and 3 × 7 = 21.",
      "Add the parts: 70 + 21.",
    ],
    wrongFeedback:
      "13 = 10 + 3: 10 × 7 = 70 and 3 × 7 = 21. Add the parts.",
  },
  {
    n: 5, type: "short",
    question: "There are 7 bags. Each bag has 12 marbles. How many marbles are there in all?",
    answer: "84 marbles", accept: ["84"],
    hints: [
      "Equal bags - add 12 seven times, or multiply?",
      "7 × 12: break 12 into 10 + 2.",
      "70 + 14 - the total is in the eighties.",
    ],
    wrongFeedback:
      "Equal bags mean multiply: 7 × 12. In parts: 70 + 14.",
  },
  {
    n: 6, type: "short",
    question: "65 ÷ 5 = ___",
    answer: "13",
    hints: [
      "Undo it: 5 × ___ = 65. Or partition 65 into 50 + 15.",
      "50 ÷ 5 = 10 and 15 ÷ 5 = 3.",
      "Add the parts: 10 + 3.",
    ],
    wrongFeedback:
      "Partition: 50 ÷ 5 = 10 and 15 ÷ 5 = 3. Or undo: 5 × ___ = 65.",
  },
  {
    n: 7, type: "mc",
    question: "Mia says 48 ÷ 6 = 7. Which check shows whether she is right?",
    choices: ["6 × 7 = 42, so she is wrong", "48 - 6 = 42", "6 + 7 = 13", "6 × 7 = 49"], answer: "6 × 7 = 42, so she is wrong",
    hints: [
      "What does a check do to a quotient and a divisor?",
      "Multiply them: 6 × 7. If the product is not 48, the quotient was wrong.",
      "6 × 7 = 42 - compare it with 48 before you pick.",
    ],
    wrongFeedback:
      "A check multiplies quotient × divisor. 6 × 7 = 42, not 48 - Mia's quotient fails the check; 48 ÷ 6 = 8.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Owen checks 9 × 7 = 63 by computing 63 ÷ 7 = 8. He says, \"The check failed, so 9 × 7 is not 63.\" Find Owen's mistake.",
    answer: "Owen's division is wrong: 63 ÷ 7 = 9, not 8", accept: ["Owen's division is wrong: 63 ÷ 7 = 9, not 8. The product 63 was right all along - his CHECK was the mistake"],
    hints: [
      "Owen says the check failed. What are the two things that could be wrong?",
      "Recompute his check carefully: how many 7s are in 63? Count by 7s.",
      "63 is the 9th landing of the 7s - so his division answer, not the product, was wrong.",
    ],
    wrongFeedback:
      "A failed check means SOMETHING is wrong - the answer or the check. Recompute the check first: 7 × 9 = 63, so 63 ÷ 7 = 9.",
  },
  {
    n: 9, type: "short",
    question: "A rope 96 cm long is cut into 8 equal pieces. How long is each piece?",
    answer: "12 cm", accept: ["12"],
    hints: [
      "Equal pieces from a whole length - divide or multiply?",
      "Partition 96 into 80 + 16; both parts divide by 8.",
      "10 + 2 - each piece is in the teens, in centimetres.",
    ],
    wrongFeedback:
      "Equal pieces mean divide: 96 ÷ 8. Partition: 80 ÷ 8 = 10 and 16 ÷ 8 = 2.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "39 ÷ 5 = ___ r ___. Check: 5 × ___ + ___ = 39.",
    answer: "7 r 4; check 5 × 7 + 4 = 39", accept: ["7 r 4", "7 remainder 4"],
    hints: [
      "How many whole groups of 5 fit in 39? Start from 5 × 7 = 35.",
      "39 - 35 counts what is left over.",
      "Your check must rebuild 39 exactly: quotient × 5, then add the leftover.",
    ],
    wrongFeedback:
      "Both the quotient/remainder AND the check must be right. 5 × 7 = 35, and 39 - 35 = 4 left over.",
  },
];
