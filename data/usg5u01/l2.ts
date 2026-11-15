// Lesson USG5U01 L2 - CCSS 5.NF.B.7b: divide a whole number by a unit fraction
import type { PracticeItem } from "../u04";
import type { USG5U01LessonData } from "./index";

export const USG5U01L2_GOAL =
  "I can divide a whole number by a unit fraction (5.NF.B.7b): 4 / (1/3) = 12, because there are 12 thirds in 4 wholes. I can show it on a bar model and a number line, and check it by multiplying back.";

export const USG5U01L2_VOCAB = [
  { term: "Measurement division", def: "asking how many groups of a given size fit in an amount: 4 / (1/3) asks how many 1/3s are in 4." },
  { term: "Unit fraction", def: "a fraction with numerator 1, like 1/3. It names the size of one group in this lesson." },
  { term: "Quotient", def: "the result of a division. Here it counts groups, so it can be bigger than the amount you started with." },
  { term: "Check by multiplying", def: "using the inverse operation: if 4 / (1/3) = 12, then 12 x 1/3 must give back 4." },
];

const FOUR_IN_THIRDS = {
  kind: "fraction" as const,
  bars: [
    { label: "1/3 bar 1", parts: 3, shaded: 3 },
    { label: "bar 2", parts: 3, shaded: 3 },
    { label: "bar 3", parts: 3, shaded: 3 },
    { label: "bar 4", parts: 3, shaded: 3 },
  ],
  line: {
    max: 5,
    divisions: 3,
    points: [{ at: { n: 4, d: 1 }, label: "4", tone: "result" as const }],
  },
  caption: "Each of the 4 wholes is cut into thirds: 4 x 3 = 12 thirds in all. The number line runs from 0 to 5 in thirds, and the point at 4 is reached after 12 third-steps.",
};

const THREE_IN_HALVES = {
  kind: "fraction" as const,
  bars: [
    { label: "1/2 bar 1", parts: 2, shaded: 2 },
    { label: "bar 2", parts: 2, shaded: 2 },
    { label: "bar 3", parts: 2, shaded: 2 },
  ],
  line: {
    divisions: 2,
    points: [{ at: { n: 3, d: 1 }, label: "3", tone: "result" as const }],
  },
  caption: "3 wholes cut into halves: 3 x 2 = 6 halves in all.",
};

export const USG5U01L2_TEACHING: USG5U01LessonData["teaching"] = {
  workedExample:
    "4 / (1/3). This is measurement division - a different question from Lesson 1's sharing. Read it as: how many 1/3s are in 4? Step 1 (bar model): draw 4 whole bars and cut each one into thirds. Step 2 (count): each whole holds 3 thirds, so 4 wholes hold 4 x 3 = 12 thirds. On the number line in thirds, count the third-steps from 0 to 4: 12 steps. So 4 / (1/3) = 12 - a quotient bigger than 1, and bigger than 4, because the groups being counted are smaller than 1. The mapping is labelled both ways: how many 1/3s in 4 = 4 / (1/3) = 12, and 12 groups of 1/3 make 4. Step 3 (check by multiplying, the inverse): 12 x 1/3 = 12/3 = 4. The check gives back the amount we started with, so the quotient is right.",
  selfExplanation: {
    prompt: "Why is 4 / (1/3) bigger than 4?",
    choices: [
      "Division always makes numbers bigger, no matter what numbers you start with or what size the groups are",
      "Each whole holds 3 thirds, so the count of thirds is more than the count of wholes",
      "Because 1/3 is bigger than 1",
    ],
    answer: "Each whole holds 3 thirds, so the count of thirds is more than the count of wholes",
  },
  paired:
    "3 / (1/2). How many 1/2s are in 3? Each whole holds 2 halves, so 3 wholes hold 3 x 2 = 6 halves. 3 / (1/2) = 6. Check: 6 x 1/2 = 6/2 = 3. Correct.",
  faded:
    "\"2 / (1/4): each whole holds ___ quarters, so 2 wholes hold 2 x ___ = ___ quarters. 2 / (1/4) = ___\" -> 4; 4; 8; 8",
  visuals: {
    workedExample: FOUR_IN_THIRDS,
    paired: THREE_IN_HALVES,
  },
};

export const USG5U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Look at the bar model. How many 1/2s are in 3? Write 3 / (1/2).",
    answer: "6", accept: ["6 halves"],
    hints: [
      "Count the half-parts shaded across all 3 bars.",
      "Each whole holds 2 halves, and there are 3 wholes.",
      "3 x 2 = 6 halves.",
    ],
    wrongFeedback:
      "Each of the 3 wholes holds 2 halves, so there are 3 x 2 = 6 halves in 3: 3 / (1/2) = 6. Check: 6 x 1/2 = 3, the amount you started with.",
    visual: THREE_IN_HALVES,
  },
  {
    n: 2, type: "mc",
    question: "2 / (1/4) =",
    choices: ["1/2", "6", "8", "2/4"], answer: "8",
    hints: [
      "How many quarters fit in one whole?",
      "Each whole holds 4 quarters, and there are 2 wholes.",
      "2 x 4 = 8 quarters.",
    ],
    wrongFeedback:
      "Count groups of 1/4: each whole holds 4, so 2 wholes hold 2 x 4 = 8. The answer 1/2 divided the numbers the other way (2 into quarters), which answers a different question.",
  },
  {
    n: 3, type: "short",
    question: "5 / (1/5) = ___",
    answer: "25", accept: ["25 fifths"],
    hints: [
      "How many fifths are in one whole?",
      "Each whole holds 5 fifths, and there are 5 wholes.",
      "5 x 5 = 25 fifths.",
    ],
    wrongFeedback:
      "Each whole holds 5 fifths, so 5 wholes hold 5 x 5 = 25 fifths: 5 / (1/5) = 25. Check: 25 x 1/5 = 5, the amount you started with.",
  },
  {
    n: 4, type: "short",
    question: "A baker has 4 cups of flour. Each batch of muffins uses 1/4 cup of flour for its topping. How many batches can she top?",
    answer: "16 batches", accept: ["16"],
    hints: [
      "Ask it as measurement division: how many 1/4s are in 4?",
      "Each cup holds 4 quarter-cups, and there are 4 cups.",
      "4 / (1/4) = 4 x 4 = 16 batches.",
    ],
    wrongFeedback:
      "Count the 1/4-cup groups in 4 cups: each cup holds 4, so 4 cups hold 16. The answer is 16 batches - dividing 4 by 4 (getting 1) ignores that the group size is 1/4 of a cup, not a whole cup.",
  },
  {
    n: 5, type: "short",
    question: "6 / (1/3) = ___",
    answer: "18", accept: ["18 thirds"],
    hints: [
      "How many thirds are in one whole?",
      "Each whole holds 3 thirds, and there are 6 wholes.",
      "6 x 3 = 18 thirds.",
    ],
    wrongFeedback:
      "Each whole holds 3 thirds, so 6 wholes hold 6 x 3 = 18 thirds: 6 / (1/3) = 18. Check: 18 x 1/3 = 6, the amount you started with.",
  },
  {
    n: 6, type: "mc",
    question: "You found 3 / (1/4) = 12. Which multiplication checks it?",
    choices: ["12 x 1/4 = 3", "3 x 1/4 = 3/4", "12 x 4 = 48", "1/4 x 4 = 1"], answer: "12 x 1/4 = 3",
    hints: [
      "A check multiplies the quotient by the unit fraction you divided by.",
      "The quotient is 12 and the divisor is 1/4. The product must give back 3.",
      "Multiply 12 by 1/4 and see which choice lands on 3.",
    ],
    wrongFeedback:
      "The check is quotient x divisor = the amount you started with: 12 x 1/4 = 12/4 = 3. The other choices multiply the wrong pair of numbers.",
  },
  {
    n: 7, type: "short",
    question: "2 / (1/6) = ___",
    answer: "12", accept: ["12 sixths"],
    hints: [
      "How many sixths are in one whole?",
      "Each whole holds 6 sixths, and there are 2 wholes.",
      "2 x 6 = 12 sixths.",
    ],
    wrongFeedback:
      "Each whole holds 6 sixths, so 2 wholes hold 2 x 6 = 12 sixths: 2 / (1/6) = 12. Check: 12 x 1/6 = 2, the amount you started with.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"4 / (1/2) = 2, because 4 / 2 = 2.\" Find Sam's mistake: how many 1/2s are really in 4?",
    answer: "8", accept: ["8 halves"],
    hints: [
      "Sam divided by 2 wholes. The group size here is 1/2, not 2.",
      "How many halves fit in one whole? Now count them in 4 wholes.",
      "Each whole holds 2 halves, so 4 wholes hold 4 x 2.",
    ],
    wrongFeedback:
      "Dividing by 1/2 counts halves, it does not split 4 into 2 groups. Each whole holds 2 halves, so 4 wholes hold 8 halves: 4 / (1/2) = 8. Sam's answer, 2, is smaller than 4 - but counting parts smaller than 1 must give MORE parts than wholes, never fewer.",
  },
  {
    n: 9, type: "short",
    question: "A ribbon is 5 yards long. It is cut into pieces that are each 1/2 yard long. How many pieces are cut?",
    answer: "10 pieces", accept: ["10"],
    hints: [
      "Ask it as measurement division: how many 1/2s are in 5?",
      "Each yard holds 2 half-yards, and there are 5 yards.",
      "5 / (1/2) = 5 x 2 = 10 pieces.",
    ],
    wrongFeedback:
      "Count the 1/2-yard groups in 5 yards: each yard holds 2, so 5 yards hold 10 pieces. Check: 10 x 1/2 = 5 yards, the ribbon you started with.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) How many 1/6s are in 3? (b) How many 1/2s are in 4?",
    answer: "(a) 18 (b) 8", accept: ["18 and 8", "(a) 18. (b) 8"],
    hints: [
      "For each one, multiply the number of wholes by how many of the unit fraction fit in one whole.",
      "(a) Each whole holds 6 sixths, and there are 3 wholes. (b) Each whole holds 2 halves, and there are 4 wholes.",
      "(a) 3 x 6. (b) 4 x 2.",
    ],
    wrongFeedback:
      "(a) 3 wholes x 6 sixths in each whole = 18 sixths, so 3 / (1/6) = 18. (b) 4 wholes x 2 halves in each whole = 8 halves, so 4 / (1/2) = 8. Check both: 18 x 1/6 = 3 and 8 x 1/2 = 4.",
  },
];
