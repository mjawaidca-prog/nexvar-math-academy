// Lesson USG5U01 L1 - CCSS 5.NF.B.7a: divide a unit fraction by a whole number
import type { PracticeItem } from "../u04";
import type { USG5U01LessonData } from "./index";

export const USG5U01L1_GOAL =
  "I can divide a unit fraction by a whole number (5.NF.B.7a): 1/2 shared by 4 is 1/2 / 4 = 1/8. I can show it on a bar model and a number line, and check it by multiplying back.";

export const USG5U01L1_VOCAB = [
  { term: "Unit fraction", def: "a fraction with numerator 1, like 1/2 or 1/8. It names one equal part of a whole." },
  { term: "Sharing division", def: "splitting an amount equally among a number of shares: the amount shared goes on the numerator, the number sharing goes on the denominator." },
  { term: "Quotient", def: "the result of a division. Here the quotient is a fraction smaller than the amount you started with." },
  { term: "Check by multiplying", def: "using the inverse operation: if 1/2 / 4 = 1/8, then 1/8 x 4 must give back 1/2." },
];

const HALF_SHARED_BY_4 = {
  kind: "fraction" as const,
  bars: [
    { label: "1/2", parts: 2, shaded: 1 },
    { label: "1/8", parts: 8, shaded: 1 },
  ],
  line: {
    max: 2,
    divisions: 8,
    points: [
      { at: { n: 1, d: 8 }, label: "1/8", tone: "result" as const },
      { at: { n: 1, d: 2 }, label: "1/2" },
    ],
  },
  caption: "1/2 shared by 4: cut the shaded half into 4 equal shares. Each share is 1 of 8 equal parts of the whole: 1/8. The number line is pre-segmented in eighths from 0 to 2, and 1/8 sits just after 0, well before 1.",
};

const THIRD_SHARED_BY_3 = {
  kind: "fraction" as const,
  bars: [
    { label: "1/3", parts: 3, shaded: 1 },
    { label: "1/9", parts: 9, shaded: 1 },
  ],
  line: {
    divisions: 9,
    points: [
      { at: { n: 1, d: 9 }, label: "1/9", tone: "result" as const },
      { at: { n: 1, d: 3 }, label: "1/3" },
    ],
  },
  caption: "1/3 shared by 3: each share is 1 of 9 equal parts of the whole: 1/9.",
};

export const USG5U01L1_TEACHING: USG5U01LessonData["teaching"] = {
  workedExample:
    "1/2 / 4. Read it as sharing: 1/2 of a pan of brownies is shared equally by 4 friends. In the academy's sharing language, the amount shared goes on the numerator and the number sharing goes on the denominator: 1/2 shared by 4. Step 1 (bar model): shade 1/2 of the bar, then cut that shaded half into 4 equal shares. Step 2 (count the parts of the whole): cutting every half into 4 makes 8 equal parts in the whole bar, and each friend's share is 1 of those parts: 1/8. On the pre-segmented 0-2 number line in eighths, 1/8 is the first mark after 0 - smaller than 1, as a share of a half must be. So 1/2 / 4 = 1/8, and the mapping is labelled both ways: 1/2 shared by 4 = 1/2 / 4 = 1/8, and 1/8 is 1/2 shared by 4. Step 3 (check by multiplying, the inverse): 1/8 x 4 = 4/8 = 1/2. The check gives back the amount we started with, so the quotient is right.",
  selfExplanation: {
    prompt: "In 1/2 / 4 = 1/8, why is the quotient's denominator 8, not 4?",
    choices: [
      "Because 2 x 4 = 8 parts in the whole",
      "Because the denominator is always the bigger number in a division problem like this one",
      "Because 4 friends each get 2 parts",
    ],
    answer: "Because 2 x 4 = 8 parts in the whole",
  },
  paired:
    "1/3 / 3. The amount shared is 1/3, shared by 3. Cut each third into 3: the whole now has 3 x 3 = 9 equal parts, and each share is 1 of them. 1/3 / 3 = 1/9. Check: 1/9 x 3 = 3/9 = 1/3. Correct.",
  faded:
    "\"1/4 shared by 2: each quarter cut into 2 makes ___ equal parts in the whole, so 1/4 / 2 = ___ . Check: ___ x 2 = 1/4.\" -> 8; 1/8; 1/8",
  visuals: {
    workedExample: HALF_SHARED_BY_4,
    paired: THIRD_SHARED_BY_3,
  },
};

export const USG5U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Look at the bar model. 1/3 is shared by 3. What is 1/3 / 3?",
    answer: "1/9", accept: ["1/9 of the whole"],
    hints: [
      "How many equal parts are in the whole after each third is cut into 3?",
      "The second bar is split into ninths and one part is shaded.",
      "3 x 3 = 9 parts in the whole, and each share is 1 of them: 1/9.",
    ],
    wrongFeedback:
      "Cutting each third into 3 shares makes 9 equal parts in the whole, so each share is 1/9 - not 1/3, and not 1. Check: 1/9 x 3 = 1/3, the amount you started with.",
    visual: THIRD_SHARED_BY_3,
  },
  {
    n: 2, type: "mc",
    question: "1/4 / 2 =",
    choices: ["1/6", "1/8", "1/2", "2/4"], answer: "1/8",
    hints: [
      "Cut each quarter into 2 shares. How many equal parts fill the whole?",
      "4 quarters x 2 shares each = 8 parts in the whole.",
      "Each share is 1 of those 8 parts.",
    ],
    wrongFeedback:
      "Each quarter cut in 2 makes 8 equal parts in the whole, so 1/4 / 2 = 1/8. The answer 1/6 added the numbers (4 + 2) instead of multiplying them.",
  },
  {
    n: 3, type: "short",
    question: "A 1/2-yard ribbon is cut into 3 equal pieces for bows. How long is each piece?",
    answer: "1/6 yard", accept: ["1/6", "1/6 yd"],
    hints: [
      "The amount shared is 1/2 yard, and the number sharing is 3 pieces.",
      "Cut each half into 3: how many equal parts fill a whole yard?",
      "1/2 / 3 = 1/6 yard.",
    ],
    wrongFeedback:
      "Share the amount: 1/2 / 3. Each half cut into 3 makes 6 parts in the whole, so each piece is 1/6 yard. Check: 1/6 x 3 = 1/2 yard, the ribbon you started with.",
  },
  {
    n: 4, type: "short",
    question: "1/5 / 2 = ___",
    answer: "1/10", accept: ["1/10 of the whole"],
    hints: [
      "Cut each fifth into 2 shares and count the parts in the whole.",
      "5 x 2 = 10 parts in the whole.",
      "Each share is 1 of 10 equal parts.",
    ],
    wrongFeedback:
      "5 fifths, each cut into 2 shares, make 10 equal parts in the whole: 1/5 / 2 = 1/10. Check by multiplying back: 1/10 x 2 = 1/5.",
  },
  {
    n: 5, type: "mc",
    question: "You found 1/3 / 2 = 1/6. Which multiplication checks it?",
    choices: ["1/6 x 3 = 1/2", "1/3 x 2 = 2/3", "1/6 x 2 = 1/3", "6 x 2 = 12"], answer: "1/6 x 2 = 1/3",
    hints: [
      "A check multiplies the quotient by the divisor.",
      "The quotient is 1/6 and the divisor is 2. The product must give back 1/3.",
      "Multiply 1/6 by 2 and see which choice lands on 1/3.",
    ],
    wrongFeedback:
      "The check is quotient x divisor = the amount you started with: 1/6 x 2 = 2/6 = 1/3. The other choices multiply the wrong numbers or land on the wrong amount.",
  },
  {
    n: 6, type: "short",
    question: "1/4 / 4 = ___",
    answer: "1/16", accept: ["1/16 of the whole"],
    hints: [
      "Each quarter is cut into 4 shares. Count the parts in the whole.",
      "4 x 4 = 16 parts in the whole.",
      "Each share is 1 of 16 equal parts.",
    ],
    wrongFeedback:
      "Four quarters, each cut into 4, make 16 equal parts in the whole: 1/4 / 4 = 1/16. An answer of 1/8 only cut each quarter in half. Check: 1/16 x 4 = 1/4.",
  },
  {
    n: 7, type: "mc",
    question: "Which story matches 1/2 / 5?",
    choices: [
      "5 pizzas shared by 2 friends",
      "1/2 of a pizza shared equally by 5 friends",
      "1/2 of a friend shared by 5 pizzas",
      "5 friends each eat 1/2 of a pizza",
    ],
    answer: "1/2 of a pizza shared equally by 5 friends",
    hints: [
      "Which number is the amount shared, and which is the number sharing?",
      "The amount shared (1/2 pizza) comes first; the number sharing (5 friends) is the divisor.",
      "Look for the story that shares the half pizza among the 5 friends.",
    ],
    wrongFeedback:
      "In 1/2 / 5, the amount shared is 1/2 of a pizza and the number sharing is 5 friends. The story about 5 friends each eating a half describes multiplication (5 x 1/2), not this division.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia says: \"1/3 / 3 = 1, because 3 / 3 = 1.\" Find Mia's mistake: what is the correct quotient of 1/3 / 3?",
    answer: "1/9", accept: ["1/9 of the whole"],
    hints: [
      "Mia divided the wrong numbers. What amount is actually being shared?",
      "1/3 is shared by 3. Cut each third into 3 and count the parts in the whole.",
      "3 x 3 = 9 parts in the whole, so each share is 1 of them.",
    ],
    wrongFeedback:
      "The amount shared is 1/3, not 3. Sharing 1/3 among 3 makes each share smaller than 1/3: each third cut into 3 gives 9 parts in the whole, so 1/3 / 3 = 1/9. A quotient of 1 would be bigger than the amount shared, which sharing can never do.",
  },
  {
    n: 9, type: "short",
    question: "1/6 of a gallon of juice is poured equally into 2 bottles. How much juice is in each bottle?",
    answer: "1/12 gallon", accept: ["1/12", "1/12 gal"],
    hints: [
      "Write the sharing as a division: amount shared / number sharing.",
      "Each sixth cut into 2 makes 12 equal parts in the whole gallon.",
      "1/6 / 2 = 1/12 gallon.",
    ],
    wrongFeedback:
      "The amount shared is 1/6 gallon, split 2 ways: 1/6 / 2 = 1/12 gallon in each bottle. Check: 1/12 x 2 = 1/6 gallon, the juice you started with.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) What is 1/5 / 2? (b) What is 1/3 / 3?",
    answer: "(a) 1/10 (b) 1/9", accept: ["1/10 and 1/9", "(a) 1/10. (b) 1/9"],
    hints: [
      "For each one, multiply the denominator by the number sharing to count the parts in the whole.",
      "(a) 5 x 2 = 10 parts in the whole. (b) 3 x 3 = 9 parts in the whole.",
      "Each quotient is 1 over its parts-in-the-whole count.",
    ],
    wrongFeedback:
      "(a) Each fifth cut into 2 makes 10 parts in the whole: 1/5 / 2 = 1/10. (b) Each third cut into 3 makes 9 parts in the whole: 1/3 / 3 = 1/9. Check both by multiplying back: 1/10 x 2 = 1/5 and 1/9 x 3 = 1/3.",
  },
];
