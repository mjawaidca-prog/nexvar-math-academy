// Lesson G1U05 L1 - transcribed from curriculum/content/G1U05-adding-within-20.md
import type { PracticeItem } from "../u04";

export const G1U05L1_GOAL =
  "I can put two groups together and find how many in all.";

export const G1U05L1_VOCAB = [
  { term: "Add", def: "to put groups together." },
  { term: "Sum", def: "how many in all after adding." },
  { term: "In all", def: "the whole amount after joining." },
  { term: "Plus sign (+)", def: "the sign that means add." },
];

export const G1U05L1_TEACHING = {
  workedExample:
    "6 red counters and 5 blue counters sit on a mat. Put the groups together. Count in all: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11. 6 + 5 = 11. The sum is 11. Say it plainly: adding joins two groups into one bigger group.",
  selfExplanation: {
    prompt: "We add here because...",
    choices: [
      "The two groups join into one group",
      "One group goes away",
    ],
    answer: "The two groups join into one group",
  },
  paired: "7 stars and 4 stars. Count in all. -> 7 + 4 = 11",
  faded:
    "\"8 + 3: count in all - 8, 9, 10, ___\" -> 11",
};

export const G1U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "5 + 4 = ___",
    answer: "9",
    hints: [
      "Put the two groups together in your head.",
      "Count in all, starting at 5.",
      "Count: 5, 6, 7, 8, ___.",
    ],
  },
  {
    n: 2, type: "mc",
    question: "6 + 3 = ___",
    choices: ["8", "9", "10"], answer: "9",
    hints: [
      "Join the groups and count in all.",
      "Start at 6 and count 3 more.",
      "Count: 6, 7, 8, ___.",
    ],
  },
  {
    n: 3, type: "short",
    question: "A ten frame has 8 dots. 4 more dots are beside it. How many dots in all?",
    answer: "12 dots", accept: ["12"],
    hints: [
      "The frame dots and the extra dots join into one group.",
      "Start at 8 and count the 4 extra dots.",
      "Count: 8, 9, 10, 11, ___.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Mia has 9 shells. She finds 3 more shells. How many shells does Mia have now?",
    answer: "12 shells", accept: ["12"],
    hints: [
      "Mia's shells grow. Do we add or take away?",
      "Start at 9 and count 3 more.",
      "Count: 9, 10, 11, ___.",
    ],
  },
  {
    n: 5, type: "short",
    question: "9 + 6 = ___",
    answer: "15",
    hints: [
      "Fill the ten frame in your head first.",
      "9 needs 1 more to make 10. Take 1 from the 6.",
      "Now add 10 + 5 = ___.",
    ],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Tom adds 7 + 5. He says the sum is 11. What did Tom do wrong?",
    answer: "Tom counted one too few. 7 + 5 = 12, not 11", accept: ["7 + 5 = 12", "Tom counted one too few"],
    hints: [
      "Check Tom's sum on a ten frame.",
      "7 dots, then add 5 more dots one at a time.",
      "The frame fills at 10, and 2 dots are left over: 10 + 2 = ___.",
    ],
    wrongFeedback:
      "Touch each dot as you count it. The last number you say is the sum.",
  },
  {
    n: 7, type: "short",
    question: "One part is 6. The other part is 8. What is the whole?",
    answer: "14",
    hints: [
      "Two parts join to make one whole.",
      "Put the parts on a part-part-whole mat.",
      "Count in all: 6, 7, 8, 9, 10, 11, 12, 13, ___.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Ben has 8 cards. Ana gives him 7 more cards. How many cards does Ben have in all?",
    answer: "15 cards", accept: ["15"],
    hints: [
      "Ben's cards grow by 7.",
      "Fill the ten frame: 8 needs 2 more to make 10.",
      "Take 2 from the 7, then add 10 + 5 = ___.",
    ],
  },
];
