// Lesson G2U03 L1 - transcribed from curriculum/content/G2U03-even-odd.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U03L1_GOAL =
  "I can tell if a number is even or odd by sharing counters into two equal groups.";

export const G2U03L1_VOCAB = [
  { term: "Even", def: "a number that shares into two equal groups with none left over." },
  { term: "Odd", def: "a number that shares into two equal groups with 1 left over." },
  { term: "Equal groups", def: "groups that have exactly the same number in each group." },
];

export const G2U03L1_TEACHING = {
  workedExample:
    "Mia and Sam share 12 counters, one at a time, back and forth. Step 1: Keep dealing until every counter is on a mat: 1 for Mia, 1 for Sam, and so on. Step 2: Count each mat: Mia has 6 and Sam has 6. The groups are equal. Step 3: No counter is left over. 12 is even.",
  selfExplanation: {
    prompt: "12 is even. Why?",
    choices: [
      "The two groups are equal, and none is left over",
      "The two groups are equal, and 1 is left over",
    ],
    answer: "The two groups are equal, and none is left over",
  },
  paired: "Two friends share 10 counters equally. -> 5 each, none left over. 10 is even.",
  faded:
    "\"8 counters shared by two friends: each friend gets 4. Left over: ___. So 8 is ___.\" -> 0; even",
  visuals: {
    workedExample: { kind: "array", layout: "grid", rows: 2, cols: 6, rowLabels: ["Mia", "Sam"], caption: "12 counters dealt one at a time: Mia 6, Sam 6. The groups are equal and nothing is left over — 12 is even." } satisfies VisualSpec,
    paired: { kind: "array", layout: "grid", rows: 2, cols: 5, rowLabels: ["Friend 1", "Friend 2"], caption: "10 counters shared equally: 5 each, none left over. 10 is even." } satisfies VisualSpec,
  },
};

export const G2U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "You share 14 counters with a friend, equally. Is 14 even or odd?",
    answer: "even", accept: ["Even"],
    visual: { kind: "array", layout: "grid", rows: 2, cols: 7, caption: "14 counters shared with a friend: 7 and 7, nothing left over." },
    hints: [
      "Deal 14 counters into 2 equal groups.",
      "Each group ends with 7. Is any counter left in the middle?",
      "14 shares as 7 and 7 with none left over, so 14 is ___.",
    ],
    wrongFeedback: "If you said odd, check the middle: nothing is left over, so the number is even.",
  },
  {
    n: 2, type: "short",
    question: "11 cubes are shared by 2 children, equally. How many are left over?",
    answer: "1",
    visual: { kind: "array", layout: "grid", rows: 2, cols: 5, leftover: 1, caption: "11 cubes shared by 2 children: 5 and 5 dealt — and 1 cube sits in the dashed box, left over." },
    hints: [
      "Build 2 equal groups from 11 cubes.",
      "Each group stops at 5.",
      "11 is 5 and 5 and ___ more.",
    ],
    wrongFeedback: "If you said 0, deal the last cube: it cannot go to one side only, so it stays left over.",
  },
  {
    n: 3, type: "mc",
    question: "Which number is odd?",
    choices: ["16", "13", "20"], answer: "13",
    hints: [
      "Test each number by sharing it into 2 equal groups.",
      "16 makes 8 and 8; 20 makes 10 and 10.",
      "Only one number leaves 1 in the middle: it makes 6 and 6 and 1 more.",
    ],
    wrongFeedback: "Share each choice out. The odd one is the one with a counter left in the middle.",
  },
  {
    n: 4, type: "short",
    question: "Share 18 stickers between 2 friends, equally. How many stickers each?",
    answer: "9",
    hints: [
      "Split 18 into 2 groups with the same count.",
      "Try 9 and 9: the two groups use all 18.",
      "Each group has ___ stickers.",
    ],
    wrongFeedback: "If you got 8, your groups used only 16. Keep dealing until the pile is gone.",
  },
  {
    n: 5, type: "short",
    question: "Ana has 15 beads. She shares them equally with her sister. How many beads are left over?",
    answer: "1",
    visual: { kind: "array", layout: "grid", rows: 2, cols: 7, leftover: 1, caption: "15 beads shared with her sister: 7 each, and 1 bead left over." },
    hints: [
      "Share 15 beads into 2 equal groups.",
      "Each sister's group stops at 7.",
      "15 is 7 and 7 and ___ more.",
    ],
    wrongFeedback: "The left-over bead is the one that cannot be shared without breaking the equal groups.",
  },
  {
    n: 6, type: "short",
    question: "Is 6 even or odd? Share it into 2 equal groups to check.",
    answer: "even", accept: ["Even"],
    hints: [
      "Split 6 into 2 groups with matching counts.",
      "3 and 3 uses all 6 counters.",
      "Nothing is left over, so 6 is ___.",
    ],
    wrongFeedback: "Odd needs 1 left over. Here the middle is empty, so 6 is even.",
  },
  {
    n: 7, type: "mc",
    question: "19 counters are shared by 2 friends, equally. What happens?",
    choices: [
      "Each gets 9, and 1 is left over",
      "Each gets 10, and 1 is left over",
      "Each gets 9, and none is left over",
    ],
    answer: "Each gets 9, and 1 is left over",
    hints: [
      "Deal 19 counters into 2 groups, one at a time.",
      "The groups stop at 9 and 9. Look at the middle.",
      "19 is 9 and 9 and ___ more - pick the sentence that matches.",
    ],
    wrongFeedback: "Count the counters your choice uses. It must use all 19, no more and no fewer.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ben says: \"17 is even. I shared it as 8 and 9.\" Is Ben right?",
    answer: "No, 17 is odd",
    accept: [
      "No. Ben's groups, 8 and 9, are not equal. Shared equally, 17 makes 8 and 8 with 1 left over, so 17 is odd.",
    ],
    visual: { kind: "array", layout: "grid", rowCounts: [8, 9], rowLabels: ["Ben's pile 1", "Ben's pile 2"], caption: "Ben's piles are 8 and 9 — they do not match. Sharing 17 fairly stops at 8 and 8 with 1 left over. 17 is odd." },
    hints: [
      "Look at Ben's two groups: 8 and 9. Are they equal?",
      "Equal groups must match exactly. Share 17 again and watch the middle.",
      "17 leaves 1 left over after equal sharing, so 17 is ___ and Ben is not right.",
    ],
    wrongFeedback: "A sharing only counts if both groups match. 8 and 9 do not match, so Ben's test fails.",
  },
  {
    n: 9, type: "short",
    question: "Two classes share 20 apples equally. How many apples does each class get?",
    answer: "10",
    hints: [
      "Split 20 into 2 equal groups.",
      "Try 10 and 10: the groups use all 20 apples.",
      "Each class gets ___ apples.",
    ],
    wrongFeedback: "If you got 9, two apples are still undealt. Finish the sharing.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Share 13 counters into 2 equal groups. How many in each group, and how many left over?",
    answer: "6 in each group, 1 left over", accept: ["6 each, 1 left over", "6 in each group and 1 left over", "6 each with 1 left over", "6 and 6 with 1 left over"],
    visual: { kind: "array", layout: "grid", rows: 2, cols: 6, leftover: 1, caption: "13 counters into 2 equal groups: 6 in each group, and 1 left over in the dashed box." },
    hints: [
      "Deal the 13 counters into 2 groups, one at a time.",
      "The groups climb together: 5 and 5, then 6 and 6. One counter is still in the middle.",
      "13 is 6 and 6 and ___ left over.",
    ],
    wrongFeedback: "The two groups must stay equal the whole way. When they reach 6 and 6, the last counter cannot be placed fairly.",
  },
];
