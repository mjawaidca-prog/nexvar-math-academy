// Lesson G2U03 L3 - transcribed from curriculum/content/G2U03-even-odd.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U03L3_GOAL =
  "I can split a set of objects by sharing or by grouping, and say what is left over.";

export const G2U03L3_VOCAB = [
  { term: "Partition", def: "to split a set of objects into smaller groups." },
  { term: "Share", def: "to deal a set out equally, one at a time, into groups." },
  { term: "Group", def: "to build sets of a chosen size from a larger set." },
];

export const G2U03L3_TEACHING = {
  workedExample:
    "Share 13 crackers between 2 friends. Step 1: Deal one at a time: friend, friend, friend, friend... The piles grow together. Step 2: The piles stop at 6 and 6. One cracker is still in the bowl. Step 3: Placing it would break the equal piles, so it is left over. Each friend gets 6, with 1 left over.",
  selfExplanation: {
    prompt: "Why is 1 cracker left over?",
    choices: [
      "Equal sharing stops with 1 left, and it cannot be split equally",
      "One friend should get the last cracker, so none is left over",
    ],
    answer: "Equal sharing stops with 1 left, and it cannot be split equally",
  },
  paired: "Share 16 crackers between 2 friends. -> 8 each, none left over.",
  faded:
    "\"15 crackers shared by 2 friends: each gets 7. Left over: ___.\" -> 1",
  visuals: {
    workedExample: { kind: "array", layout: "grid", rows: 2, cols: 6, leftover: 1, rowLabels: ["Friend 1", "Friend 2"], caption: "13 crackers dealt one at a time: the piles stop at 6 and 6. The last cracker stays in the bowl — placing it would break the equal piles. It is left over." } satisfies VisualSpec,
    paired: { kind: "array", layout: "grid", rows: 2, cols: 8, rowLabels: ["Friend 1", "Friend 2"], caption: "16 crackers shared between 2 friends: 8 each, none left over." } satisfies VisualSpec,
  },
};

export const G2U03L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Share 12 pencils between 2 boxes, equally. How many pencils in each box?",
    answer: "6",
    hints: [
      "Deal the pencils into the 2 boxes, one at a time.",
      "The boxes stay tied: 4 and 4, then 5 and 5.",
      "The pencils run out with the boxes at ___ each.",
    ],
    wrongFeedback: "If you got 7, your boxes hold 14 pencils. Only 12 pencils exist here.",
  },
  {
    n: 2, type: "short",
    question: "Group 15 buttons in 2s. How many buttons are left over?",
    answer: "1",
    hints: [
      "Circle the buttons in 2s.",
      "Seven circles use 14 buttons.",
      "15 buttons make 7 groups and ___ left over.",
    ],
    wrongFeedback: "A leftover button is a button outside every circle. Count the buttons outside.",
  },
  {
    n: 3, type: "mc",
    question: "Which sharing leaves 1 left over?",
    choices: ["10 shared by 2", "14 shared by 2", "13 shared by 2"], answer: "13 shared by 2",
    hints: [
      "Share each choice into 2 equal groups.",
      "10 makes 5 and 5; 14 makes 7 and 7 - both use everything.",
      "Only one choice stops with a counter in the middle: it makes 6 and 6 and 1 more.",
    ],
    wrongFeedback: "Run all three sharings. The answer is the sharing where the middle is not empty.",
  },
  {
    n: 4, type: "short",
    question: "Share 19 stickers between 2 friends, equally. How many stickers each?",
    answer: "9",
    visual: { kind: "array", layout: "grid", rows: 2, cols: 9, leftover: 1, caption: "19 stickers shared between 2 friends: 9 each, and 1 left over." },
    hints: [
      "Deal the stickers to the 2 friends, keeping the piles tied.",
      "The piles reach 9 and 9. One sticker cannot be placed fairly.",
      "Each friend's pile holds ___ stickers.",
    ],
    wrongFeedback: "If you said 10, that gives away 20 stickers. There are only 19.",
  },
  {
    n: 5, type: "short",
    question: "Ella puts 11 ribbons in groups of 2 for gifts. How many groups does she make?",
    answer: "5 groups", accept: ["5"],
    visual: { kind: "array", layout: "grid", rowCounts: [2, 2, 2, 2, 2], leftover: 1, caption: "11 ribbons in groups of 2: count Ella's groups — and the 1 ribbon left over." },
    hints: [
      "Circle the ribbons in 2s.",
      "The circles reach 5 and use 10 ribbons.",
      "Ella makes ___ groups, with 1 ribbon left over.",
    ],
    wrongFeedback: "If you counted 6 groups, one group has only 1 ribbon. A group here needs 2.",
  },
  {
    n: 6, type: "short",
    question: "A set of 16 is split into 2 equal groups. How many are in each group?",
    answer: "8",
    hints: [
      "Split 16 into 2 groups that match.",
      "Try 8 and 8: the groups use all 16.",
      "Each group holds ___ objects.",
    ],
    wrongFeedback: "Equal groups must add back to 16. Test your answer by counting both groups.",
  },
  {
    n: 7, type: "mc",
    question: "20 counters are put in groups of 2. How many groups are there?",
    choices: ["9", "10", "11"], answer: "10",
    hints: [
      "Count up in 2s as you circle groups: 2, 4, 6...",
      "The count reaches 20 at the tenth group.",
      "The number of groups is the count of circles: ___.",
    ],
    wrongFeedback: "Count the circles, not the counters. Each circle holds exactly 2.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Rosa says: \"I shared 13 equally. Each group got 7, with none left over.\" Is Rosa right?",
    answer: "No, 6 in each group with 1 left over",
    accept: [
      "No. Two groups of 7 would need 14 counters, not 13. Sharing 13 gives 6 in each group with 1 left over.",
      "6 in each group, 1 left over",
      "6 each, 1 left over",
    ],
    visual: { kind: "array", layout: "grid", rows: 2, cols: 6, leftover: 1, rowLabels: ["Rosa's group 1", "Rosa's group 2"], caption: "13 shared equally stops at 6 and 6 with 1 left over. Rosa's \"7 each, none left over\" would need 14 counters." },
    hints: [
      "Check Rosa's groups: what do 7 and 7 add to?",
      "7 and 7 make 14, but Rosa only had 13 to share.",
      "Share 13 again: the groups stop at 6 and 6, with ___ left over - so Rosa is not right.",
    ],
    wrongFeedback: "Always check a sharing by counting what it uses. Rosa's sharing uses one counter too many.",
  },
  {
    n: 9, type: "short",
    question: "Two teams share 18 balls equally. How many balls does each team get?",
    answer: "9",
    hints: [
      "Deal the balls to the 2 teams, one at a time.",
      "The piles stay tied and reach 9 and 9.",
      "Each team gets ___ balls.",
    ],
    wrongFeedback: "If you got 10, you dealt 20 balls. Count the balls in the story again: 18.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Split 15 counters by grouping in 2s. How many groups, and how many left over?",
    answer: "7 groups, 1 left over", accept: ["7 groups and 1 left over", "7 groups with 1 left over", "7 groups, 1 left"],
    visual: { kind: "array", layout: "grid", rowCounts: [2, 2, 2, 2, 2, 2, 2], leftover: 1, caption: "15 counters grouped in 2s: count the groups, then the left-over counter in the dashed box." },
    hints: [
      "Circle groups of 2 in the 15 counters.",
      "The circles reach 7 and use 14 counters.",
      "15 counters make ___ groups and ___ left over.",
    ],
    wrongFeedback: "Seven groups and nothing left over would be 14 counters. The 15th counter is the leftover.",
  },
];
