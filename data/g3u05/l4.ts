// Lesson G3U05 L4 - transcribed from curriculum/content/G3U05-multiply-divide-facts.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U05L4_GOAL =
  "I can write the whole fact family for a multiplication - two multiplications and two divisions with the same three numbers - and I can see and use patterns in the multiplication table, like the 5s endings and the 9s digit pattern.";

export const G3U05L4_VOCAB = [
  { term: "Fact family", def: "the multiplications and divisions that share the same three numbers: 4 × 6 = 24, 6 × 4 = 24, 24 ÷ 4 = 6, 24 ÷ 6 = 4." },
  { term: "Multiple", def: "a number you land on when you count by a number: the multiples of 5 are 5, 10, 15, 20, ..." },
  { term: "Turnaround fact", def: "the multiplication with the factors swapped: 6 × 4 is the turnaround of 4 × 6. The product does not change." },
  { term: "Pattern", def: "a change that happens the same way every time, like the 9s: 9, 18, 27, 36, ..." },
];

export const G3U05L4_TEACHING = {
  workedExample:
    "Start with one fact: 4 × 6 = 24. The same three numbers - 4, 6, 24 - make a whole family: 4 × 6 = 24; 6 × 4 = 24 (the turnaround); 24 ÷ 4 = 6; 24 ÷ 6 = 4. Four facts, one family. Learn ONE fact well and you own FOUR. Draw the array to see why: 4 rows of 6 is 24; read it sideways it is 6 rows of 4; split 24 into 4 equal rows and each row is 6; split it into 6 equal columns and each column is 4.",
  selfExplanation: {
    prompt: "Why does the family of 4 × 6 = 24 have exactly two divisions?",
    choices: [
      "The product can be split by either factor, and each split shows the other factor",
      "Families always have four facts, even for 5 × 5",
    ],
    answer: "The product can be split by either factor, and each split shows the other factor",
  },
  paired: "Write the two divisions in the family of 7 × 3 = 21. -> 21 ÷ 7 = 3 and 21 ÷ 3 = 7",
  faded:
    "\"Family of 8 × 2 = 16: 16 ÷ 8 = ___ and 16 ÷ 2 = ___.\" -> 2; 8",
  visuals: {
    workedExample: { kind: "array", layout: "grid", rows: 4, cols: 6, turnWith: { rows: 6, cols: 4 }, caption: "One array, four facts: 4 × 6 = 24, 6 × 4 = 24, 24 ÷ 4 = 6, 24 ÷ 6 = 4." } satisfies VisualSpec,
    paired: { kind: "array", layout: "grid", rows: 7, cols: 3, caption: "7 × 3 = 21 — so 21 ÷ 7 = 3 and 21 ÷ 3 = 7." } satisfies VisualSpec,
  },
};

export const G3U05L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write the division in the family of 7 × 6 = 42: 42 ÷ 7 = ___",
    answer: "6",
    hints: [
      "Which three numbers live in this family?",
      "Splitting the product 42 by 7 must show the other factor.",
      "Count by 7s to 42 - the landing count is the missing factor.",
    ],
    wrongFeedback:
      "The family shares three numbers: 7, 6, 42. Splitting 42 by 7 shows the other factor.",
  },
  {
    n: 2, type: "short",
    question: "In the family of 8 × 3 = 24: 24 ÷ 8 = ___",
    answer: "3",
    hints: [
      "Stay inside the family: 8, 3, 24. Which division starts with 24 ÷ 8?",
      "It must end with the family's third number.",
      "Count by 8s to 24; count the landings.",
    ],
    wrongFeedback:
      "Same three numbers. If you said 24 ÷ 8 = 21, you subtracted - families divide.",
  },
  {
    n: 3, type: "mc",
    question: "Which fact is NOT in the family of 9 × 4 = 36?",
    choices: ["4 × 9 = 36", "36 ÷ 4 = 9", "36 ÷ 9 = 4", "36 ÷ 6 = 6"], answer: "36 ÷ 6 = 6",
    hints: [
      "Write the family's three numbers: 9, 4, 36. Check each choice against them.",
      "Three choices use only 9, 4, 36. One choice brings in a new number.",
      "The stranger is the one with 6s in it - true, but not family.",
    ],
    wrongFeedback:
      "36 ÷ 6 = 6 is a true fact, but its numbers are 36, 6, 6 - not the family's 9, 4, 36. A family uses ONLY its own three numbers.",
  },
  {
    n: 4, type: "short",
    question: "Count by 5s: 5, 10, 15, 20, ___, ___",
    answer: "25; 30", accept: ["25, 30", "25 and 30"],
    hints: [
      "What do the endings of the 5s do?",
      "5, 0, 5, 0 - after 20 (ends in 0) comes an ending in 5.",
      "Add 5 twice: 20 + 5, then one more 5.",
    ],
    wrongFeedback:
      "Watch the endings: 5, 0, 5, 0 - after 20 comes a number ending in 5, then one ending in 0.",
  },
  {
    n: 5, type: "short",
    question: "Ella counts chairs in rows of 8: 8, 16, 24, 32. How many chairs are in 5 rows?",
    answer: "40 chairs", accept: ["40"],
    hints: [
      "Each landing is one more row of 8. Ella stopped at the 4th landing.",
      "Count one more landing: 32 + 8.",
      "The 5th landing of the 8s is your answer.",
    ],
    wrongFeedback:
      "Keep counting the 8s pattern: the 5th landing. Each landing adds one more row of 8.",
  },
  {
    n: 6, type: "mc",
    question: "Which number is a multiple of 4?",
    choices: ["18", "26", "28", "34"], answer: "28",
    hints: [
      "Count by 4s and watch for each choice.",
      "4, 8, 12, 16, 20, 24, 28, 32 - which choice gets landed on?",
      "Only one choice is on the 4s path: the one just before 32.",
    ],
    wrongFeedback:
      "Count by 4s: 4, 8, 12, 16, 20, 24, 28. The others are missed by the 4s count.",
  },
  {
    n: 7, type: "short",
    question: "The 4s facts are double the 2s facts. 2 × 7 = 14, so 4 × 7 = ___",
    answer: "28",
    hints: [
      "\"Double the 2s\" means double the PRODUCT of the 2s fact.",
      "2 × 7 = 14. Double 14.",
      "14 + 14 - that is the 4 × 7 product.",
    ],
    wrongFeedback:
      "Double the product, not the 7: 14 doubled. Four groups of 7 is two groups of 7, twice.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben writes the family for 6 × 7 = 42 as: 7 × 6 = 42, 42 ÷ 6 = 7, 42 ÷ 7 = 6, and 42 × 6 = 7. Find Ben's mistake.",
    answer: "Ben's last fact, 42 × 6 = 7, is false and is not a family fact", accept: ["The last fact is wrong. A family has two multiplications and two divisions using 6, 7, 42 - Ben's first three facts are right, but 42 × 6 = 7 is false (42 × 6 = 252) and is not a family fact"],
    hints: [
      "A family has how many facts, and with which numbers?",
      "Test Ben's last fact: is 42 × 6 really 7? Multiply it out.",
      "42 × 6 is in the hundreds - the last \"fact\" does not belong and is not true.",
    ],
    wrongFeedback:
      "A family never grows a fifth member or changes operations. Check each of Ben's facts with the three numbers 6, 7, 42 only.",
  },
  {
    n: 9, type: "short",
    question: "A table row shows multiples of 3: 3, 6, 9, 12, 15, 18. What is the 8th multiple of 3?",
    answer: "24",
    hints: [
      "You are at the 6th multiple (18). You need the 8th.",
      "Two more jumps of 3: 18 + 3, then + 3 again.",
      "The second extra landing is the 8th multiple.",
    ],
    wrongFeedback:
      "Keep landing: the 7th multiple is 21, the 8th is one more jump of 3.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write the whole fact family for 5 × 8 = 40.",
    answer: "8 × 5 = 40; 40 ÷ 5 = 8; 40 ÷ 8 = 5", accept: ["8 × 5 = 40, 40 ÷ 5 = 8, 40 ÷ 8 = 5"],
    visual: { kind: "array", layout: "grid", rows: 5, cols: 8, caption: "The family of 5 × 8 = 40: 40 ÷ 5 = 8 and 40 ÷ 8 = 5." },
    hints: [
      "Start with the turnaround: swap the factors of 5 × 8.",
      "Then split 40 by 5, and split 40 by 8.",
      "Your family is: the turnaround, 40 ÷ 5, and 40 ÷ 8 - fill in each result from the family's numbers.",
    ],
    wrongFeedback:
      "All three remaining facts must be written, with the family's numbers only: 5, 8, 40. The turnaround, then the product split by each factor.",
  },
];
