// Lesson G2U03 L2 - transcribed from curriculum/content/G2U03-even-odd.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U03L2_GOAL =
  "I can tell if a number is even or odd by making groups of 2 and checking what is left over.";

export const G2U03L2_VOCAB = [
  { term: "Pair", def: "two things that belong together, like a pair of socks." },
  { term: "Left over", def: "what remains after groups are made, when it cannot fill a whole group." },
];

export const G2U03L2_TEACHING = {
  workedExample:
    "Put 14 socks into pairs. Step 1: Match the socks two at a time: pair, pair, pair... Step 2: Count the pairs: 7 pairs, and every sock is in a pair. Step 3: None is left over. 14 is even.",
  selfExplanation: {
    prompt: "14 is even. Why?",
    choices: [
      "The socks make pairs with none left over",
      "The socks make pairs with 1 left over",
    ],
    answer: "The socks make pairs with none left over",
  },
  paired: "Put 18 counters in groups of 2. -> 9 groups, none left over. 18 is even.",
  faded:
    "\"12 cubes in groups of 2 make ___ groups. Left over: 0. So 12 is ___.\" -> 6; even",
  visuals: {
    workedExample: { kind: "array", layout: "grid", rowCounts: [2, 2, 2, 2, 2, 2, 2], caption: "14 socks in pairs: 7 pairs, and every sock is in a pair. None is left over — 14 is even." } satisfies VisualSpec,
    paired: { kind: "array", layout: "grid", rowCounts: [2, 2, 2, 2, 2, 2, 2, 2, 2], caption: "18 counters in groups of 2: 9 groups, none left over. 18 is even." } satisfies VisualSpec,
  },
};

export const G2U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Make groups of 2 from 16 counters. How many groups do you make?",
    answer: "8 groups", accept: ["8"],
    visual: { kind: "array", layout: "grid", rowCounts: [2, 2, 2, 2, 2, 2, 2, 2], caption: "16 counters in groups of 2. Count the groups." },
    hints: [
      "How will you keep track as you group the counters?",
      "Circle 2, then 2 more, then 2 more. Count the circles as you go.",
      "The circles reach 6, then 7, then ___ groups, with none left over.",
    ],
    wrongFeedback: "If you got 7, two counters are still ungrouped. Keep circling until none are left.",
  },
  {
    n: 2, type: "short",
    question: "13 mittens are put in pairs. How many mittens are left over?",
    answer: "1",
    hints: [
      "Pair the mittens two at a time.",
      "The pairs reach 6. Look for a mitten with no partner.",
      "13 mittens make 6 pairs and ___ left over.",
    ],
    wrongFeedback: "Pairs use 12 of the mittens. The 13th mitten has no partner - it is left over.",
  },
  {
    n: 3, type: "mc",
    question: "Which number is even?",
    choices: ["15", "17", "18"], answer: "18",
    hints: [
      "Test each number by grouping it in 2s.",
      "15 leaves 1 left over; 17 leaves 1 left over.",
      "Only one number groups with nothing left over: it makes 9 full groups.",
    ],
    wrongFeedback: "Even means the groups of 2 come out exactly. A leftover of 1 makes a number odd.",
  },
  {
    n: 4, type: "short",
    question: "You make groups of 2 from 20 cubes. Is 20 even or odd?",
    answer: "even", accept: ["Even"],
    hints: [
      "Group the 20 cubes in 2s, counting the groups.",
      "The groups reach 10 and the cubes run out at the same time.",
      "Nothing is left over, so 20 is ___.",
    ],
    wrongFeedback: "Count what remains after the last group: nothing. Nothing left over means even.",
  },
  {
    n: 5, type: "short",
    question: "Sam pairs up 9 shoes. How many pairs, and how many shoes left over?",
    answer: "4 pairs, 1 shoe left over", accept: ["4 pairs, 1 left over", "4 pairs and 1 shoe left over", "4 pairs with 1 left over"],
    visual: { kind: "array", layout: "grid", rowCounts: [2, 2, 2, 2], leftover: 1, caption: "9 shoes paired up: 4 pairs, and 1 shoe left over." },
    hints: [
      "Match the shoes two at a time.",
      "The pairs reach 4. One shoe still waits for a partner.",
      "9 shoes make ___ pairs and ___ left over.",
    ],
    wrongFeedback: "If you said 5 pairs, that would need 10 shoes. Sam has only 9.",
  },
  {
    n: 6, type: "short",
    question: "Groups of 2 are made from 7 counters. How many are left over?",
    answer: "1",
    hints: [
      "Circle groups of 2 in the 7 counters.",
      "You can circle 3 groups.",
      "7 counters make 3 groups and ___ left over.",
    ],
    wrongFeedback: "Three groups use 6 counters. One counter cannot fill a group of 2, so it is left over.",
  },
  {
    n: 7, type: "mc",
    question: "21 counters are grouped in 2s. What is left over?",
    choices: ["0", "1", "2"], answer: "1",
    hints: [
      "How many full groups of 2 fit in 21?",
      "Ten groups use 20 counters.",
      "21 counters make 10 groups and ___ left over.",
    ],
    wrongFeedback: "A group of 2 needs 2 counters. A single counter left at the end is a leftover of 1, never 2.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Kai says: \"15 is even. It makes pairs with none left over.\" Is Kai right?",
    answer: "No, 15 is odd",
    accept: [
      "No. 15 makes 7 pairs with 1 left over, so 15 is odd.",
    ],
    visual: { kind: "array", layout: "grid", rowCounts: [2, 2, 2, 2, 2, 2, 2], leftover: 1, caption: "15 counters make 7 pairs — and 1 is left over. A number with a left-over counter is odd, so Kai is wrong." },
    hints: [
      "Test Kai's claim: pair up 15 counters yourself.",
      "The pairs stop at 7, and 1 counter is still alone.",
      "A leftover of 1 means the number is ___, so Kai is not right.",
    ],
    wrongFeedback: "Run the pairs yourself: 15 makes 7 pairs, and 1 counter is still alone. That leftover settles it — 15 is odd.",
  },
  {
    n: 9, type: "short",
    question: "12 children pair up for a game. How many pairs are there?",
    answer: "6 pairs", accept: ["6"],
    hints: [
      "Group the 12 children two at a time.",
      "Count the pairs: 2, 4, 6 children grouped... keep going in 2s.",
      "The pairs reach ___ and every child has a partner.",
    ],
    wrongFeedback: "If you got 5 pairs, two children are still waiting. Pair them too.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Group 17 counters in 2s. How many groups, and how many left over?",
    answer: "8 groups, 1 left over", accept: ["8 groups and 1 left over", "8 groups with 1 left over", "8 groups, 1 left"],
    visual: { kind: "array", layout: "grid", rowCounts: [2, 2, 2, 2, 2, 2, 2, 2], leftover: 1, caption: "17 counters in 2s: count the pairs, then look at the dashed box." },
    hints: [
      "Circle groups of 2 in the 17 counters, one group at a time.",
      "The groups reach 8. Look at what remains outside the circles.",
      "17 counters make ___ groups and ___ left over.",
    ],
    wrongFeedback: "Eight groups use 16 counters. The last counter is real - count it as left over, not as a group.",
  },
];
