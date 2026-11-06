// Lesson G1U04 L3 - transcribed from curriculum/content/G1U04-making-10.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U04L3_GOAL =
  "I can make a ten first to add two numbers, and then add what is left.";

export const G1U04L3_VOCAB = [
  { term: "Make a ten", def: "move counters to fill a ten frame first. A full ten is easy to add." },
  { term: "Move over", def: "take a counter from one group and put it with the other group." },
  { term: "Left over", def: "what remains in the group after some counters move over." },
];

const G1U04L3_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "tenFrame",
    filledA: 10,
    moved: 1,
    extras: 3,
    caption: "Move 1 counter over — the gold ring — and the frame is full. Now it is 10 + 3 = 13.",
  },
  paired: {
    kind: "tenFrame",
    filledA: 10,
    moved: 1,
    extras: 4,
    caption: "9 + 5: move 1, then 10 + 4 = 14.",
  },
};

export const G1U04L3_TEACHING = {
  workedExample:
    "Add 9 + 4. Use make-a-ten. Step 1: Put 9 counters in a frame. The frame needs 1 more to be full. Step 2: Move 1 counter over from the 4. Now the frame is full: 10. The other group has 3 left. Step 3: Add: 10 + 3 = 13. So 9 + 4 = 13.",
  selfExplanation: {
    prompt: "Why do we move 1 counter to the 9?",
    choices: [
      "To make a full ten.",
      "To make the two groups the same.",
    ],
    answer: "To make a full ten.",
  },
  paired: "Add 9 + 5 with make-a-ten. -> Move 1: 10 + 4 = 14",
  faded:
    "\"9 + 6: move 1. Now it is 10 + ___ = ___.\" -> 5; 15",
  visuals: G1U04L3_VISUALS,
};

export const G1U04L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Use make-a-ten: 9 + 3. Move 1 to fill the ten. What is the sum?",
    answer: "12",
    visual: {
      kind: "tenFrame",
      filledA: 10,
      moved: 1,
      extras: 2,
      caption: "9 + 3: move 1 — 10 + 2 = 12.",
    },
    hints: [
      "How many does the 9 need to fill its frame?",
      "Move 1 from the 3 to the frame. The frame is full (10) and the pile has 2 left.",
      "10 + 2 = ___.",
    ],
    wrongFeedback:
      "After the move it is 10 + 2 (the 3 has 2 left). 10 and 2 make 12.",
  },
  {
    n: 2, type: "short",
    question: "What is 8 + 6?",
    answer: "14",
    hints: [
      "How many does the 8 need to make a ten?",
      "Move 2 from the 6. Now you have a full ten and 4 left in the pile.",
      "10 + 4 = ___.",
    ],
    wrongFeedback:
      "Make a ten: move 2 from the 6. Now it is 10 + 4 = 14.",
  },
  {
    n: 3, type: "mc",
    question: "What is 9 + 7?",
    choices: ["15", "16", "17"], answer: "16",
    hints: [
      "Which number is almost a ten already?",
      "Move 1 from the 7 to the 9. The frame fills, and 6 are left.",
      "10 + 6 = ___.",
    ],
    wrongFeedback:
      "Move 1 from the 7: 10 + 6 = 16. A (15) lost a counter somewhere; C (17) counted one twice.",
  },
  {
    n: 4, type: "short",
    question: "There are 9 birds in a tree. 5 more birds land in the tree. How many birds are in the tree now?",
    answer: "14",
    hints: [
      "Which group is almost a full ten?",
      "The 9 birds need 1 more to make ten. Take it from the 5 new birds: 4 new birds stay outside the ten.",
      "10 + 4 = ___ birds.",
    ],
    wrongFeedback:
      "Make a ten: 9 needs 1 more, so move 1 from the 5. 10 + 4 = 14 birds.",
  },
  {
    n: 5, type: "short",
    question: "What is 8 + 8?",
    answer: "16",
    hints: [
      "How many does an 8 need to fill a frame?",
      "Move 2 from the second 8. One group is a full ten; the other group has 6 left.",
      "10 + 6 = ___.",
    ],
    wrongFeedback:
      "Make a ten: move 2 from one 8. Now it is 10 + 6 = 16.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For 9 + 5, Dan moves 1 counter to the 9. Then Dan writes: 10 + 5 = 15. What did Dan do wrong?",
    choices: ["He forgot the 5 went down to 4 after the move", "He moved the counter the wrong way", "He should not move any counters"], answer: "He forgot the 5 went down to 4 after the move",
    visual: {
      kind: "tenFrame",
      filledA: 10,
      moved: 1,
      extras: 4,
      caption: "Dan moved 1 out of the 5, so only 4 are left: 10 + 4 = 14 — not 10 + 5.",
    },
    hints: [
      "When a counter moves over, what happens to the pile it left?",
      "Dan's frame went UP by 1 (9 to 10), so his pile must go DOWN by 1 (5 to 4). Dan kept the pile at 5.",
      "The true adding sentence is 10 + 4 = ___ - not Dan's 15.",
    ],
    wrongFeedback:
      "Moving takes a counter AWAY from the 5. The pile goes down when the frame goes up: 10 and only 4 left makes 14.",
  },
  {
    n: 7, type: "short",
    question: "What is 7 + 6?",
    answer: "13",
    hints: [
      "How many does the 7 need to make a ten?",
      "Move 3 from the 6. Now a full ten, and 3 left in the pile.",
      "10 + 3 = ___.",
    ],
    wrongFeedback:
      "Make a ten: the 7 needs 3, so move 3 from the 6. Now it is 10 + 3 = 13.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Use make-a-ten: 9 + 8. What is the sum?",
    answer: "17",
    hints: [
      "How many does the 9 need to fill its frame?",
      "Move 1 from the 8. The frame is full and 7 are left.",
      "10 + 7 = ___.",
    ],
    wrongFeedback:
      "Move 1 from the 8: 10 + 7 = 17.",
  },
];
