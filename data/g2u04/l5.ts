// Lesson G2U04 L5 - transcribed from curriculum/content/G2U04-comparing-ordering.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U04L5_GOAL =
  "I can put numbers in order from least to greatest and from greatest to least.";

export const G2U04L5_VOCAB = [
  { term: "Order", def: "to line numbers up by their size, one after another." },
  { term: "Least to greatest", def: "an order that starts with the number that is least and grows." },
  { term: "Greatest to least", def: "an order that starts with the number that is greatest and shrinks." },
];

export const G2U04L5_TEACHING = {
  workedExample:
    "Order 34, 43, 29 from least to greatest. Step 1: Compare the tens: 3 tens, 4 tens, 2 tens. Step 2: The fewest tens is 2, so 29 is least. Next is 34 (3 tens), then 43 (4 tens). Step 3: 29, 34, 43.",
  selfExplanation: {
    prompt: "Why does 29 go first?",
    choices: [
      "It has the fewest tens",
      "It was written last in the list",
      "The ones digit decides which number is smallest",
    ],
    answer: "It has the fewest tens",
  },
  paired: "Order 51, 38, 45 from least to greatest. -> 38, 45, 51.",
  faded:
    "\"Order 62, 26, 60: the least is 26, next is ___, greatest is ___.\" -> 60; 62",
  visuals: {
    workedExample: { kind: "numberLine", min: 25, max: 47, points: [{ value: 29, label: "29" }, { value: 34, label: "34" }, { value: 43, label: "43" }], caption: "On the line, least sits left: 29, then 34, then 43." } satisfies VisualSpec,
    paired: { kind: "numberLine", min: 35, max: 55, points: [{ value: 38, label: "38" }, { value: 45, label: "45" }, { value: 51, label: "51" }], caption: "Least to greatest: 38, 45, 51." } satisfies VisualSpec,
  },
};

export const G2U04L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Order from least to greatest: 47, 74, 44.",
    answer: "44, 47, 74", accept: ["44,47,74"],
    hints: [
      "Compare the tens of all three numbers.",
      "Tens: 4, 7, 4. Two numbers tie on tens - their ones will split them.",
      "The order starts 44, then ___, then ___.",
    ],
    wrongFeedback: "44 and 47 tie on tens; the ones split them: 4 ones is less than 7 ones.",
  },
  {
    n: 2, type: "mc",
    question: "Which list is in order from least to greatest?",
    choices: ["25, 52, 45", "25, 45, 52", "52, 45, 25"], answer: "25, 45, 52",
    hints: [
      "What must each next number do in a least-to-greatest list?",
      "Check list A: after 25 comes 52, then 45 - does it keep growing?",
      "The list that grows at every step is choice ___.",
    ],
    wrongFeedback: "Test each list step by step. A least-to-greatest list may never step down.",
  },
  {
    n: 3, type: "short",
    question: "Order from greatest to least: 63, 36, 66.",
    answer: "66, 63, 36", accept: ["66,63,36"],
    hints: [
      "Which number has the most tens?",
      "66 and 63 tie on tens; the ones split them: 6 ones beats 3 ones.",
      "The order starts 66, then ___, then ___.",
    ],
    wrongFeedback: "Greatest to least starts at the top. 36 has only 3 tens, so it goes last, not first.",
  },
  {
    n: 4, type: "short",
    question: "Order from least to greatest: 128, 182, 118.",
    answer: "118, 128, 182", accept: ["118,128,182"],
    visual: { kind: "numberLine", min: 110, max: 190, points: [{ value: 118, label: "118" }, { value: 128, label: "128" }, { value: 182, label: "182" }], caption: "The line lays the numbers in order: 118, 128, 182." },
    hints: [
      "The hundreds all tie at 1. Which place decides?",
      "Compare the tens: 2, 8, 1.",
      "Fewest tens first: the order is ___, ___, ___.",
    ],
    wrongFeedback: "All three start with 1 hundred. Line them up by their tens: 1, 2, 8.",
  },
  {
    n: 5, type: "short",
    question: "Three classes collected cans: 92, 85, and 98. Order the numbers from least to greatest.",
    answer: "85, 92, 98", accept: ["85,92,98"],
    hints: [
      "Compare the tens in the three counts.",
      "Tens: 9, 8, 9. The 8-tens count is least; the two 9-tens counts split by ones.",
      "The order starts 85, then ___, then ___.",
    ],
    wrongFeedback: "85 is least because of its 8 tens. Between 92 and 98, the ones decide: 2 is less than 8.",
  },
  {
    n: 6, type: "mc",
    question: "Which list is in order from greatest to least?",
    choices: ["140, 104, 114", "140, 114, 104", "114, 140, 104"], answer: "140, 114, 104",
    hints: [
      "What must each next number do in a greatest-to-least list?",
      "All three numbers tie on hundreds, so watch the tens at every step.",
      "The list that steps down at every step is choice ___.",
    ],
    wrongFeedback: "Test each step. A greatest-to-least list may never step up.",
  },
  {
    n: 7, type: "short",
    question: "Order from least to greatest: 56, 65, 59.",
    answer: "56, 59, 65", accept: ["56,59,65"],
    hints: [
      "Compare the tens first.",
      "65 has 6 tens, so it is greatest. 56 and 59 tie on tens; ones split them.",
      "The order is ___, ___, 65.",
    ],
    wrongFeedback: "Between 56 and 59, look at the ones: 6 ones is less than 9 ones.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Tim orders 71, 17, 70 from least to greatest. He writes: 17, 71, 70. Is Tim right?",
    answer: "No, 17, 70, 71",
    accept: [
      "No. 70 is less than 71 (the tens tie, and 0 ones is less than 1 one). The correct order is 17, 70, 71.",
      "17, 70, 71",
      "17,70,71",
    ],
    visual: { kind: "numberLine", min: 10, max: 76, points: [{ value: 17, label: "17" }, { value: 70, label: "70" }, { value: 71, label: "71" }], caption: "The line shows the true order: 17, 70, 71. Tim wrote 71 before 70." },
    hints: [
      "Check Tim's last two numbers against each other.",
      "71 and 70 tie on tens. Compare their ones: 1 and 0.",
      "Since 70 is less than 71, Tim's order should end ___, ___ - so Tim is not right.",
    ],
    wrongFeedback: "The first number was right. The swap hides at the end: always check neighbours pair by pair.",
  },
  {
    n: 9, type: "short",
    question: "Ropes are 45 cm, 54 cm, and 49 cm long. Order the lengths from greatest to least.",
    answer: "54, 49, 45", accept: ["54,49,45"],
    hints: [
      "Compare the tens in the three lengths.",
      "54 has 5 tens, so it is greatest. 45 and 49 tie on tens; ones split them.",
      "The order is 54, then ___, then ___.",
    ],
    wrongFeedback: "49 beats 45 on ones after the tens tie: 9 ones is greater than 5 ones.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Order from least to greatest: 236, 263, 226.",
    answer: "226, 236, 263",
    accept: [
      "226, 236, 263. The hundreds tie at 2, so the tens decide: 2 tens, 3 tens, 6 tens.",
      "226,236,263",
    ],
    visual: { kind: "numberLine", min: 220, max: 270, points: [{ value: 226, label: "226" }, { value: 236, label: "236" }, { value: 263, label: "263" }], caption: "Least to greatest: 226, 236, 263. The rule: compare hundreds first, then tens, then ones." },
    hints: [
      "Do the hundreds tie? What place decides next?",
      "Line the numbers up by tens: 3, 6, 2.",
      "Fewest tens first: the order is ___, ___, ___.",
    ],
    wrongFeedback: "With hundreds tied, the tens are the whole story: 226, then 236, then 263.",
  },
];
