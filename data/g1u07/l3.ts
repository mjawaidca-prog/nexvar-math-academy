// Lesson G1U07 L3 - transcribed from curriculum/content/G1U07-missing-numbers.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U07L3_GOAL =
  "I can use a fact family: four facts with the same three numbers.";

export const G1U07L3_VOCAB = [
  { term: "Fact family", def: "a group of facts that all use the same three numbers." },
  { term: "Addition fact", def: "a fact with a + sign: two parts make a whole." },
  { term: "Subtraction fact", def: "a fact with a − sign: the whole take away one part leaves the other part." },
];

const G1U07L3_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "tenFrame",
    filledA: 3,
    filledB: 5,
    caption: "3 and 5 make 8. Every fact in this family uses only these three numbers: 3, 5, and 8.",
  },
  paired: {
    kind: "tenFrame",
    filledA: 2,
    filledB: 6,
    caption: "2 and 6 make 8 — this family's three numbers are 2, 6, and 8.",
  },
};

export const G1U07L3_TEACHING = {
  workedExample:
    "Build the family for parts 3 and 5, whole 8. Addition facts: 3 + 5 = 8 and 5 + 3 = 8 (the parts trade places; the whole stays 8). Subtraction facts: 8 − 3 = 5 and 8 − 5 = 3 (the whole take away one part leaves the other part). Four facts. Every fact is built from both parts and the whole - only 3, 5, and 8, and every fact uses the whole or makes the whole.",
  selfExplanation: {
    prompt: "Why is 8 − 3 = 5 in this family?",
    choices: [
      "It uses only 3, 5, and 8",
      "It starts with the biggest number",
      "It has a − sign in it",
    ],
    answer: "It uses only 3, 5, and 8",
  },
  paired: "The family is 2, 6, 8. We know 2 + 6 = 8. What is 8 − 6? -> 2 (the whole take away the part 6 leaves the other part, 2)",
  faded:
    "\"Family 4, 5, 9: 4 + 5 = 9 and 5 + 4 = 9. Now take away: 9 − 4 = ___\" -> 5",
  visuals: G1U07L3_VISUALS,
};

export const G1U07L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The family is 3, 4, 7. What is 7 − 4?",
    answer: "3",
    hints: [
      "In this family, what is the whole? What are the parts?",
      "Take the part 4 away from the whole 7. The part left is the other part.",
      "7 − 4 = 3, and 3 + 4 = 7 checks it.",
    ],
    wrongFeedback: "If you said 7, that is the whole. Take one part away - the other part is left.",
  },
  {
    n: 2, type: "short",
    question: "The family is 4, 6, 10. What is 6 + 4?",
    answer: "10",
    hints: [
      "The numbers 6 and 4 are the parts. Parts make the whole.",
      "Add the parts: 6 + 4.",
      "6 + 4 = 10 - the whole in this family.",
    ],
    wrongFeedback: "Adding the two parts always lands on the family whole: 10.",
  },
  {
    n: 3, type: "mc",
    question: "Which fact belongs to the family 3, 6, 9?",
    choices: ["9 − 4 = 5", "6 + 3 = 9", "3 + 3 = 6"], answer: "6 + 3 = 9",
    hints: [
      "A family fact may use only 3, 6, and 9. Check each fact's numbers first.",
      "One fact uses a 4 and a 5 - cross it out. One fact adds a part to itself and never makes the whole 9 - cross it out.",
      "The fact left standing is 6 + 3 = 9.",
    ],
    wrongFeedback: "Family facts use only the family's three numbers, and additions land on the whole.",
  },
  {
    n: 4, type: "short",
    question: "The family is 2, 5, 7. What is 7 − 5?",
    answer: "2",
    hints: [
      "Name the whole and the parts: whole 7, parts 2 and 5.",
      "Take the part 5 away from 7. Which part is left?",
      "7 − 5 = 2, and 2 + 5 = 7 checks it.",
    ],
    wrongFeedback: "Take away one part; the answer is the other part, 2.",
  },
  {
    n: 5, type: "short",
    question: "Tom picks 6 apples. Then he picks 3 more. He has 9 apples: 6 + 3 = 9. What is 9 − 3?",
    answer: "6",
    visual: {
      kind: "tenFrame",
      filledA: 6,
      filledB: 3,
      caption: "6 + 3 = 9, so the same family answers 9 − 3 = 6.",
    },
    hints: [
      "The story's numbers are 6, 3, and 9. Which is the whole?",
      "Take the part 3 away from the whole 9. The other part is left.",
      "9 − 3 = 6, the apples from the first pick.",
    ],
    wrongFeedback: "The subtraction partner uses the same three numbers. 9 take away 3 leaves 6.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Kai writes the family for 4, 5, 9: 4 + 5 = 9, 5 + 4 = 9, 9 − 5 = 4, 9 − 4 = 4. One fact is wrong. Which fact is wrong, and what should it say?",
    choices: ["9 − 4 = 4 is wrong — it should be 9 − 4 = 5", "9 − 5 = 4 is wrong — it should be 9 − 5 = 5", "All four facts are right"], answer: "9 − 4 = 4 is wrong — it should be 9 − 4 = 5",
    hints: [
      "Check each fact with the family numbers: parts 4 and 5, whole 9.",
      "9 − 4 must leave the other part. The other part is 5, not 4.",
      "The wrong fact is the last one: 9 − 4 = 5.",
    ],
    wrongFeedback: "Three of Kai's facts are right. In a subtraction fact, the answer is always the other part.",
  },
  {
    n: 7, type: "short",
    question: "The family is 7, 3, 10. What is 10 − 7?",
    answer: "3",
    hints: [
      "Whole 10, parts 7 and 3. Take away the part 7.",
      "The part left is the other part. Think adding: 7 + 3 = 10, so 10 − 7 = 3.",
      "10 − 7 = 3.",
    ],
    wrongFeedback: "If you said 7, you named the part you took away. The answer is the part left.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "The family is 8, 2, 10. What is 10 − 8?",
    answer: "2",
    hints: [
      "Whole 10. Parts 8 and 2. Take the part 8 away.",
      "The part left is the other part - think of the mat: 8 and 2 make 10.",
      "10 − 8 = 2.",
    ],
    wrongFeedback: "In this family, taking 8 from 10 must leave the other part, 2.",
  },
];
