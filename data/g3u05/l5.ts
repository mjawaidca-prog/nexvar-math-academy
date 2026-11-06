// Lesson G3U05 L5 - transcribed from curriculum/content/G3U05-multiply-divide-facts.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U05L5_GOAL =
  "I can recall multiplication facts with factors to 10 and the related division facts - and for the tricky facts, I can build the answer from an anchor fact I know. I can choose multiplication or division to solve a problem.";

export const G3U05L5_VOCAB = [
  { term: "Recall", def: "to say a fact's answer right away, without counting: 7 × 7 = 49." },
  { term: "Anchor fact", def: "a fact you know cold, used to build a tricky one: 5 × 8 = 40 anchors 6 × 8." },
  { term: "Related division fact", def: "the division in the same family: 6 × 7 = 42 gives 42 ÷ 6 = 7 and 42 ÷ 7 = 6." },
];

export const G3U05L5_TEACHING = {
  workedExample:
    "6 × 7. Anchor to the 5s fact you know: 5 × 7 = 35. One more group of 7: 35 + 7 = 42. So 6 × 7 = 42. The rule: 6 × anything = 5 × anything + one more group. Two more anchors: 7 × 8 - double 7 × 4: 28 doubled is 56 (or anchor 5 × 8 = 40, plus 2 × 8 = 16, total 56). And 6 × 8 = 5 × 8 + 8 = 40 + 8 = 48. Say it plainly: recall does not mean \"no thinking.\" It means the path is so short and well-worn that it feels instant.",
  selfExplanation: {
    prompt: "To build 6 × 7 from 5 × 7, why do we add 7 and not 6?",
    choices: [
      "6 groups is one more GROUP OF 7 than 5 groups - the group size is 7",
      "We always add the bigger number",
    ],
    answer: "6 groups is one more GROUP OF 7 than 5 groups - the group size is 7",
  },
  paired: "6 × 9 = 5 × 9 + 9 = 45 + 9 = ___ -> 54",
  faded:
    "\"7 × 7 = 5 × 7 + 2 × 7 = 35 + ___ = ___.\" -> 14; 49",
  visuals: {
    workedExample: { kind: "array", layout: "grid", rows: 6, cols: 7, splitRow: 5, caption: "Split after the 5th row: 5 × 7 = 35 — the anchor — plus 1 more row of 7: 42." } satisfies VisualSpec,
    paired: { kind: "array", layout: "grid", rows: 6, cols: 9, splitRow: 5, caption: "6 × 9: 5 × 9 = 45, plus one more row of 9: 54." } satisfies VisualSpec,
    faded: { kind: "array", layout: "grid", rows: 7, cols: 7, splitRow: 5, caption: "7 × 7 = 5 × 7 + 2 × 7: the split shows both parts — 35 + 14 = 49." } satisfies VisualSpec,
  },
};

export const G3U05L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Recall: 7 × 7 = ___",
    answer: "49",
    hints: [
      "Can you anchor it? 7 × 7 is 5 × 7 plus 2 × 7.",
      "5 × 7 = 35 and 2 × 7 = 14.",
      "Add the anchor parts: 35 + 14.",
    ],
    wrongFeedback:
      "Anchor: 5 × 7 + 2 × 7 = 35 + 14. Squares are worth memorizing: 7 × 7 = 49.",
  },
  {
    n: 2, type: "short",
    question: "Recall the related division: 56 ÷ 8 = ___",
    answer: "7",
    hints: [
      "Read it as a missing factor: 8 × ___ = 56.",
      "Which family has 56 and 8? The 7 × 8 family.",
      "The missing factor is the family's third number.",
    ],
    wrongFeedback:
      "Read the family backwards: 8 × ___ = 56. It is the 7 × 8 family.",
  },
  {
    n: 3, type: "mc",
    question: "6 × 9 = ___",
    choices: ["52", "54", "56", "63"], answer: "54",
    hints: [
      "Anchor with the 5s: 5 × 9 = 45.",
      "One more group of 9: 45 + 9.",
      "The sum lands in the mid-fifties - check the choices against it.",
    ],
    wrongFeedback:
      "Anchor: 5 × 9 + 9 = 45 + 9. 52 is not on the 9s path; 63 is 7 × 9.",
  },
  {
    n: 4, type: "short",
    question: "Recall: 81 ÷ 9 = ___",
    answer: "9",
    hints: [
      "Flip it: 9 × ___ = 81.",
      "Use the 9s digit pattern: the answer's family product is 81, and 8 + 1 = 9.",
      "Count by 9s to 81; count your landings.",
    ],
    wrongFeedback:
      "9 × □ = 81. The 9s digit pattern checks it: 8 + 1 = 9.",
  },
  {
    n: 5, type: "short",
    question: "There are 9 shelves. Each shelf holds 8 books. How many books are there in all?",
    answer: "72 books", accept: ["72"],
    hints: [
      "Groups and size given, total asked - which operation?",
      "9 × 8: anchor 9 × 8 = 10 × 8 - 8, or recall it from the 8s.",
      "80 - 8 gives the total.",
    ],
    wrongFeedback:
      "Groups (9) and size (8) are given, total is asked: multiply. 9 × 8 = 72.",
  },
  {
    n: 6, type: "short",
    question: "Recall: 8 × 8 = ___",
    answer: "64",
    hints: [
      "Anchor: double 8 × 4.",
      "8 × 4 = 32. Double it.",
      "32 + 32 - the square fact you want.",
    ],
    wrongFeedback:
      "The last square: count the 8s to the 8th landing, or double 8 × 4 = 32.",
  },
  {
    n: 7, type: "mc",
    question: "Which division fact is related to 6 × 7 = 42?",
    choices: ["42 ÷ 7 = 6", "42 ÷ 6 = 8", "7 ÷ 42 = 6", "42 ÷ 7 = 7"], answer: "42 ÷ 7 = 6",
    hints: [
      "The family numbers are 6, 7, 42. Test each choice with them.",
      "A correct family division splits 42 by 7 or by 6 and lands on the other factor.",
      "Only one choice does that with a true result.",
    ],
    wrongFeedback:
      "The family is 6, 7, 42. B has a wrong answer, C turns the family upside down, D names the wrong factor.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Max finds 7 × 8 like this: \"7 × 7 = 49. One more step: 49 + 5 = 54. So 7 × 8 = 54.\" Find Max's mistake and give the correct product.",
    answer: "56", accept: ["Max's anchor was fine (7 × 7 = 49), but going from seven 7s to seven 8s adds one more 7, not 5: 49 + 7 = 56. 7 × 8 = 56"],
    visual: { kind: "array", layout: "grid", rows: 7, cols: 8, splitCol: 7, caption: "Max's mistake is visible: after 7 × 7 = 49, the array needs one more COLUMN of 7 — not + 5. 49 + 7 = 56." },
    hints: [
      "Max went from 7 × 7 to 7 × 8. The second factor grew by 1 - by how much should the product grow?",
      "When one factor grows by 1, the product grows by the OTHER factor: here, by 7. Max added 5 instead.",
      "Start at his 49 and add 7.",
    ],
    wrongFeedback:
      "When a factor grows by 1, the product grows by the OTHER factor. He should have added 7, not 5. Check: the turnaround 8 × 7 gives the same 56.",
  },
  {
    n: 9, type: "short",
    question: "64 apples are packed in boxes of 8. How many boxes are there?",
    answer: "8 boxes", accept: ["8"],
    hints: [
      "Total and group size given, number of groups asked - divide.",
      "64 ÷ 8 is the □ × 8 = 64 family question.",
      "The 8th landing of the 8s is 64 - the landing count is your answer.",
    ],
    wrongFeedback:
      "Total (64) and size (8) are given, groups asked: divide. 64 ÷ 8 - read the 8 × 8 family.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Recall both: 8 × 9 = ___ and 54 ÷ 6 = ___",
    answer: "72; 9", accept: ["72 and 9", "72, 9"],
    hints: [
      "First: 8 × 9. Check the 9s pattern - the digits must add to 9.",
      "Second: 54 ÷ 6 asks 6 × ___ = 54.",
      "The two answers are 72 (7 + 2 = 9) and the landing count of the 6s at 54.",
    ],
    wrongFeedback:
      "Both must be instant. 8 × 9: the 9s digit check - 7 + 2 = 9. 54 ÷ 6: 6 × 9 = 54.",
  },
];
