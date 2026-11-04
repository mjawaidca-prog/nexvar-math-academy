// Lesson G1U08 L1 - transcribed from curriculum/content/G1U08-one-half.md
import type { PracticeItem } from "../u04";

export const G1U08L1_GOAL =
  "I can split a set into two equal groups, and call one group one-half.";

export const G1U08L1_VOCAB = [
  { term: "Whole set", def: "all the objects we start with." },
  { term: "Equal groups", def: "groups with the same number of objects in each." },
  { term: "One-half", def: "one of two equal groups (or two equal pieces) of a whole." },
];

export const G1U08L1_TEACHING = {
  workedExample:
    "Share 8 counters into two equal groups. Deal them out one by one: 1 for this group, 1 for that group, until they are gone. The groups are 4 and 4. They match. One group of 4 is called one-half of 8. Say it plainly: one-half is one of two groups that are the same size: 4 + 4 = 8.",
  selfExplanation: {
    prompt: "Why is 4 one-half of 8?",
    choices: [
      "The two groups are equal: 4 + 4 = 8",
      "Because 4 is a small number",
    ],
    answer: "The two groups are equal: 4 + 4 = 8",
  },
  paired: "Share 6 counters into two equal groups. How many in one-half? -> 3 (groups of 3 and 3; 3 + 3 = 6)",
  faded:
    "\"10 counters in two equal groups: 5 and 5. One-half of 10 is ___\" -> 5",
};

export const G1U08L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Split 6 stars into two equal groups. How many stars are in one-half?",
    answer: "3",
    hints: [
      "The two groups must have the same number. Deal the stars out one by one.",
      "Each group gets a star in turn: 1 and 1, 2 and 2, 3 and 3.",
      "The groups match at 3 and 3, so one-half of 6 is 3.",
    ],
    wrongFeedback: "If you said 6, that is the whole set. One-half is just one of the two equal groups.",
  },
  {
    n: 2, type: "short",
    question: "One-half of 10 is ___.",
    answer: "5",
    hints: [
      "Find two matching numbers that make 10.",
      "Try 5 and 5: does 5 + 5 make 10?",
      "5 + 5 = 10, so one-half of 10 is 5.",
    ],
    wrongFeedback: "The two halves must add to 10 AND match. 5 and 5 do both.",
  },
  {
    n: 3, type: "mc",
    question: "Which split shows one-half of 8?",
    choices: ["5 and 3", "4 and 4", "6 and 2"], answer: "4 and 4",
    hints: [
      "Every split here makes 8 in all. What else must be true for one-half?",
      "The two groups must be the same size. Check each pair.",
      "Only 4 and 4 match, so one-half of 8 is 4.",
    ],
    wrongFeedback: "A split can add to 8 and still not be halves. Halves must match.",
  },
  {
    n: 4, type: "short",
    question: "A set has 4 apples. One-half of the set is how many apples?",
    answer: "2",
    hints: [
      "Split the 4 apples into two groups that match.",
      "2 and 2 make 4.",
      "One group - one-half of 4 - is 2.",
    ],
    wrongFeedback: "Half of the set is one group, not the whole set of 4.",
  },
  {
    n: 5, type: "short",
    question: "Nia splits 8 beads into two equal groups for two bracelets. How many beads are in one-half?",
    answer: "4",
    hints: [
      "The groups are equal, so each group is one-half of the 8 beads. How many are in each?",
      "Deal the beads out: 1 and 1, 2 and 2, up to 4 and 4.",
      "Each bracelet gets 4 beads - one-half of 8 is 4.",
    ],
    wrongFeedback: "Both bracelets get the same number. 4 and 4 make 8.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Omar splits 10 counters into 6 and 4. He says 6 is one-half of 10. What went wrong?",
    answer: "5",
    accept: ["The groups are not equal: 6 is more than 4. One-half of 10 is 5, because 5 and 5 match and make 10."],
    hints: [
      "Look at Omar's two groups: 6 and 4. Are they the same size?",
      "Halves must match. Find two matching numbers that make 10.",
      "5 + 5 = 10, so one-half of 10 is 5 - not 6.",
    ],
    wrongFeedback: "Omar's groups add to 10, but they do not match. A bigger group is never one-half.",
  },
  {
    n: 7, type: "short",
    question: "One-half of a set is 3. How many are in the whole set?",
    answer: "6",
    hints: [
      "Both halves are the same size. If one half is 3, what is the other half?",
      "The whole is the two halves put together: 3 + 3.",
      "3 + 3 = 6, so the whole set is 6.",
    ],
    wrongFeedback: "If you said 3, that is only one half. Add the two matching halves.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Split 10 counters into two equal groups. How many counters are in one-half of 10?",
    answer: "5",
    hints: [
      "The groups must match. Find two same numbers that add to 10.",
      "Try 5 and 5: 5 + 5 = 10. They match.",
      "One group - one-half of 10 - is 5.",
    ],
    wrongFeedback: "One-half is one group of 5, not all 10 counters.",
  },
];
