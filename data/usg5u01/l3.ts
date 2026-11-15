// Lesson USG5U01 L3 - CCSS 5.NF.B.7c: word problems both ways, inverse check
import type { PracticeItem } from "../u04";
import type { USG5U01LessonData } from "./index";

export const USG5U01L3_GOAL =
  "I can solve word problems both ways (5.NF.B.7c): sharing a unit fraction among a whole number of shares, and counting how many unit fractions fit in a whole number. I can use the relationship between multiplication and division to check every answer.";

export const USG5U01L3_VOCAB = [
  { term: "Sharing division", def: "splitting an amount equally among a number of shares: 1/4 shared by 2 is 1/4 / 2." },
  { term: "Measurement division", def: "asking how many groups of a given size fit in an amount: how many 1/2s in 3 is 3 / (1/2)." },
  { term: "Inverse operations", def: "operations that undo each other. Multiplication checks division: if a / b = c, then c x b = a." },
  { term: "Quotient", def: "the result of a division: a share size in sharing problems, a count of groups in measurement problems." },
];

const CAKE_SHARING = {
  kind: "fraction" as const,
  bars: [
    { label: "1/4", parts: 4, shaded: 1 },
    { label: "1/8", parts: 8, shaded: 1 },
  ],
  line: {
    divisions: 8,
    points: [
      { at: { n: 1, d: 8 }, label: "1/8", tone: "result" as const },
      { at: { n: 1, d: 4 }, label: "1/4" },
    ],
  },
  caption: "1/4 of a cake shared by 2: each share is 1 of 8 equal parts of the whole cake: 1/8.",
};

const SERVINGS = {
  kind: "fraction" as const,
  bars: [
    { label: "1/2 bar 1", parts: 2, shaded: 2 },
    { label: "bar 2", parts: 2, shaded: 2 },
    { label: "bar 3", parts: 2, shaded: 2 },
  ],
  caption: "3 wholes cut into halves: 3 x 2 = 6 halves in all.",
};

export const USG5U01L3_TEACHING: USG5U01LessonData["teaching"] = {
  workedExample:
    "Problem A (sharing): 1/4 of a cake is shared equally by 2 sisters. How much of the whole cake does each sister get? The amount shared is 1/4, the number sharing is 2, so write 1/4 / 2. Cut each quarter into 2: the whole cake now has 8 equal parts and each share is 1 of them: 1/4 / 2 = 1/8 of the cake - an answer smaller than 1. Verify with the inverse multiplication: 1/8 x 2 = 2/8 = 1/4, the amount we started with. Problem B (measurement): a soup recipe ladles out 1/2-cup servings from 3 cups of soup. How many servings? Ask: how many 1/2s are in 3? Write 3 / (1/2). Each cup holds 2 halves, so 3 cups hold 3 x 2 = 6 servings: 3 / (1/2) = 6 - an answer bigger than 1. Verify with the inverse multiplication: 6 x 1/2 = 6/2 = 3 cups, the amount we started with. Same check, both directions: quotient x divisor must give back the starting amount.",
  selfExplanation: {
    prompt: "A word problem asks how many 1/4-inch pieces can be cut from 2 inches of wire. Which division fits?",
    choices: [
      "1/4 / 2, because the quarter is shared",
      "2 / (1/4), because it counts how many 1/4s fit in 2",
      "2 x 1/4, because cutting always means multiply the two numbers in the problem",
    ],
    answer: "2 / (1/4), because it counts how many 1/4s fit in 2",
  },
  paired:
    "Sharing: 1/3 of a pound of trail mix is split equally into 2 snack bags. Each bag gets 1/3 / 2 = 1/6 of a pound. Verify: 1/6 x 2 = 1/3 of a pound. Correct.",
  faded:
    "\"Measurement: how many 1/3-cup scoops are in 2 cups of rice? 2 / (1/3) = ___ scoops. Verify: ___ x 1/3 = 2 cups.\" -> 6; 6",
  visuals: {
    workedExample: CAKE_SHARING,
    paired: SERVINGS,
  },
};

export const USG5U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "1/3 of a pound of trail mix is shared equally among 4 hikers. How much trail mix does each hiker get?",
    answer: "1/12 pound", accept: ["1/12", "1/12 lb"],
    hints: [
      "This is sharing: amount shared / number sharing.",
      "Each third cut into 4 makes 12 equal parts in the whole pound.",
      "1/3 / 4 = 1/12 pound. Check: 1/12 x 4 = 1/3.",
    ],
    wrongFeedback:
      "Share the amount: 1/3 / 4. Each third cut into 4 gives 12 parts in the whole, so each hiker gets 1/12 of a pound. Verify with the inverse: 1/12 x 4 = 4/12 = 1/3 of a pound, the amount you started with.",
  },
  {
    n: 2, type: "short",
    question: "A jug holds 6 quarts of lemonade. Each serving is 1/4 quart. How many servings are in the jug?",
    answer: "24 servings", accept: ["24"],
    hints: [
      "This is measurement: how many 1/4s are in 6?",
      "Each quart holds 4 quarter-quarts, and there are 6 quarts.",
      "6 / (1/4) = 6 x 4 = 24 servings. Check: 24 x 1/4 = 6.",
    ],
    wrongFeedback:
      "Count the 1/4-quart groups in 6 quarts: each quart holds 4, so 6 quarts hold 24 servings. Verify with the inverse: 24 x 1/4 = 6 quarts, the jug you started with.",
  },
  {
    n: 3, type: "short",
    question: "1/2 of a pizza is shared equally among 6 cousins. How much of the whole pizza does each cousin get?",
    answer: "1/12 of a pizza", accept: ["1/12"],
    hints: [
      "The amount shared is 1/2 pizza, and the number sharing is 6.",
      "Each half cut into 6 makes 12 equal parts in the whole pizza.",
      "1/2 / 6 = 1/12 of a pizza. Check: 1/12 x 6 = 1/2.",
    ],
    wrongFeedback:
      "Share the half among 6: 1/2 / 6 = 1/12 of the whole pizza each. An answer of 3 multiplied the half by 6 instead of sharing it. Verify: 1/12 x 6 = 6/12 = 1/2 pizza, the amount you started with.",
  },
  {
    n: 4, type: "mc",
    question: "A rope is 2 yards long. Each jump rope needs 1/3 yard. How many jump ropes can be cut?",
    choices: ["2/3", "3", "6", "1/6"], answer: "6",
    hints: [
      "Ask: how many 1/3s are in 2?",
      "Each yard holds 3 thirds, and there are 2 yards.",
      "2 / (1/3) = 2 x 3 = 6 jump ropes.",
    ],
    wrongFeedback:
      "Count the 1/3-yard groups in 2 yards: 2 x 3 = 6 jump ropes. The answer 2/3 multiplied the two numbers in the problem instead of counting groups. Check: 6 x 1/3 = 2 yards.",
  },
  {
    n: 5, type: "mc",
    question: "Which story matches 1/4 / 2?",
    choices: [
      "2 cakes shared by 4 friends",
      "1/4 of a cake shared equally by 2 friends",
      "How many 1/4-cup scoops are in 2 cups?",
      "2 friends each eat 1/4 of a cake",
    ],
    answer: "1/4 of a cake shared equally by 2 friends",
    hints: [
      "In 1/4 / 2, which number is the amount shared?",
      "The amount shared (1/4 cake) comes first; the divisor (2) is the number sharing.",
      "Cross out the measurement story - it would be written the other way around.",
    ],
    wrongFeedback:
      "1/4 / 2 shares an amount of 1/4 between 2 - a sharing story. The scoops story counts groups of 1/4 in 2, which is measurement division and is written 2 / (1/4).",
  },
  {
    n: 6, type: "short",
    question: "Solve, using the inverse relationship: 5 / (1/5) = ___",
    answer: "25", accept: ["25 fifths"],
    hints: [
      "How many fifths are in one whole?",
      "Each whole holds 5 fifths, and there are 5 wholes.",
      "5 x 5 = 25. Verify: 25 x 1/5 = 5.",
    ],
    wrongFeedback:
      "Each whole holds 5 fifths, so 5 wholes hold 25 fifths: 5 / (1/5) = 25. Verify with the inverse multiplication: 25 x 1/5 = 25/5 = 5, the amount you started with.",
  },
  {
    n: 7, type: "short",
    question: "1/6 of a pan of lasagna is shared equally among 3 people. How much of the whole pan does each person get?",
    answer: "1/18 of the pan", accept: ["1/18"],
    hints: [
      "Write the sharing as a division: 1/6 / 3.",
      "Each sixth cut into 3 makes 18 equal parts in the whole pan.",
      "1/6 / 3 = 1/18 of the pan. Check: 1/18 x 3 = 1/6.",
    ],
    wrongFeedback:
      "Share the sixth among 3: each sixth cut into 3 gives 18 parts in the whole pan, so each person gets 1/18 of the pan. Verify: 1/18 x 3 = 3/18 = 1/6 of a pan, the amount you started with.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana has 3 liters of water. Each bottle holds 1/2 liter. Ana says: \"3 / (1/2) = 1 1/2, so I can fill 1 1/2 bottles.\" Find Ana's mistake: how many bottles can she really fill?",
    answer: "6 bottles", accept: ["6"],
    hints: [
      "Ana multiplied 3 by 1/2. The problem asks how many 1/2s are in 3 - which operation counts groups?",
      "Each liter holds 2 half-liters, and there are 3 liters.",
      "Count the half-liter groups in 3 liters: 3 x 2.",
    ],
    wrongFeedback:
      "The problem counts groups of 1/2 in 3, so it is measurement division, not multiplication: each liter holds 2 bottles' worth, and 3 liters hold 3 x 2 = 6 bottles. Ana's 1 1/2 is 3 x 1/2 - and 1 1/2 bottles would only hold 3/4 of a liter, not 3 liters. Verify: 6 x 1/2 = 3 liters.",
  },
  {
    n: 9, type: "short",
    question: "A board is 4 feet long. It is cut into pieces that are each 1/8 foot long. How many pieces are cut?",
    answer: "32 pieces", accept: ["32"],
    hints: [
      "Ask: how many 1/8s are in 4?",
      "Each foot holds 8 eighths, and there are 4 feet.",
      "4 / (1/8) = 4 x 8 = 32 pieces. Check: 32 x 1/8 = 4.",
    ],
    wrongFeedback:
      "Count the 1/8-foot groups in 4 feet: each foot holds 8, so 4 feet hold 32 pieces. Verify with the inverse: 32 x 1/8 = 32/8 = 4 feet, the board you started with.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) 1/2 of a pie is shared equally among 4 friends. How much of the whole pie does each friend get? (b) How many 1/4-cup scoops are in 2 cups of flour?",
    answer: "(a) 1/8 (b) 8", accept: ["1/8 and 8", "(a) 1/8 of a pie. (b) 8 scoops"],
    hints: [
      "(a) is sharing: cut each half into 4 and count the parts in the whole. (b) is measurement: count the quarters in each cup.",
      "(a) 2 x 4 = 8 parts in the whole pie. (b) Each cup holds 4 quarters, and there are 2 cups.",
      "(a) 1/2 / 4. (b) 2 / (1/4) = 2 x 4.",
    ],
    wrongFeedback:
      "(a) Sharing: 1/2 / 4 = 1/8 of the pie each; check 1/8 x 4 = 1/2. (b) Measurement: 2 / (1/4) = 8 scoops; check 8 x 1/4 = 2 cups. The two problems look alike but run in opposite directions - naming sharing vs measurement first is what keeps them straight.",
  },
];
