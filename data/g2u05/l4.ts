// Lesson G2U05 L4 - transcribed from curriculum/content/G2U05-add-subtract-100.md
import type { PracticeItem } from "../u04";

export const G2U05L4_GOAL =
  "I can add two-digit numbers with partial sums: add the tens, add the ones, then join the parts.";

export const G2U05L4_VOCAB = [
  { term: "Tens", def: "the groups of ten inside a number. 46 has 4 tens." },
  { term: "Ones", def: "the single ones inside a number. 46 has 6 ones." },
  { term: "Partial sums", def: "adding part by part: first the tens part, then the ones part, then joining the parts." },
  { term: "Two-digit number", def: "a number built from tens and ones, like 46." },
];

export const G2U05L4_TEACHING = {
  workedExample:
    "Add 34 + 25. Step 1 - TENS PART: 34 is 3 tens and 4 ones; 25 is 2 tens and 5 ones. 30 + 20 = 50. Step 2 - ONES PART: 4 + 5 = 9. Step 3 - JOIN: 50 + 9 = 59. So 34 + 25 = 59. Add the parts, then join the parts. Now with a new ten: Add 56 + 28. Step 1 - TENS PART: 50 + 20 = 70. Step 2 - ONES PART: 6 + 8 = 14. That is a new ten and 4 ones. Step 3 - JOIN: 70 + 14 = 84. So 56 + 28 = 84. When the ones pass ten, the new ten joins the tens part.",
  selfExplanation: {
    prompt: "Why do we add the tens first in 34 + 25?",
    choices: [
      "The tens are the biggest part; the parts join at the end.",
      "So the ones can be skipped",
      "The tens come first when we read the number",
    ],
    answer: "The tens are the biggest part; the parts join at the end.",
  },
  paired: "42 + 36: tens part, ones part, join. -> 70 + 8 = 78",
  faded: "53 + 24: tens 50 + 20 = 70; ones 3 + 4 = 7; sum = ___ -> 77",
};

export const G2U05L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "43 + 35 = ___",
    answer: "78",
    hints: [
      "What is the tens part of 43 and of 35?",
      "Tens: 40 + 30 = 70. Ones: 3 + 5 = 8.",
      "Join the parts: 70 + 8.",
    ],
    wrongFeedback: "Tens part: 40 + 30. Ones part: 3 + 5. Then join the parts.",
  },
  {
    n: 2, type: "short",
    question: "56 + 28 = ___",
    answer: "84",
    hints: [
      "Do the ones stay under ten here, or spill over?",
      "Ones: 6 + 8 = 14 - a new ten and 4 ones. Tens: 50 + 20 = 70.",
      "Join: 70 + 14.",
    ],
    wrongFeedback: "Ones part is 14 - that is a new ten and 4 ones. Join it with the tens part.",
  },
  {
    n: 3, type: "mc",
    question: "62 + 19 = ___",
    choices: ["71", "81", "80", "91"], answer: "81",
    hints: [
      "Add the ones first in your head: 2 + 9 makes what?",
      "Ones make 11, so the answer must end in 1 and hold a new ten.",
      "Tens part 60 + 10 = 70; join 70 + 11 and look for that choice.",
    ],
    wrongFeedback: "Ones part is 11. The new ten must join the tens part: 70 + 11.",
  },
  {
    n: 4, type: "short",
    question: "27 + 54 = ___",
    answer: "81",
    hints: [
      "Which two tens are hiding in 27 and 54?",
      "Tens: 20 + 50 = 70. Ones: 7 + 4 = 11.",
      "Join the parts: 70 + 11.",
    ],
    wrongFeedback: "Start with the tens part: 20 + 50. Then the ones: 7 + 4.",
  },
  {
    n: 5, type: "short",
    question: "A shelf holds 38 books. Sam puts 45 more books on it. How many books now?",
    answer: "83 books", accept: ["83"],
    hints: [
      "Books are added to the shelf - which operation?",
      "38 + 45: tens part 30 + 40, ones part 8 + 5.",
      "The ones make 13; join 70 + 13.",
    ],
    wrongFeedback: "Add the two groups: 38 + 45. Tens part 70, ones part 13 - join them.",
  },
  {
    n: 6, type: "short",
    question: "65 + 26 = ___",
    answer: "91",
    hints: [
      "What is the ones part of 65 + 26?",
      "Ones: 5 + 6 = 11 - a new ten rides inside it.",
      "Tens part is 80; join 80 + 11.",
    ],
    wrongFeedback: "Ones part is 11. Join 80 + 11, and the new ten is already inside.",
  },
  {
    n: 7, type: "mc",
    question: "48 + 34 = ___",
    choices: ["72", "82", "84", "78"], answer: "82",
    hints: [
      "Compute both parts: tens of 48 and 34, then ones.",
      "Tens: 70. Ones: 12.",
      "Join 70 + 12 and match the choice.",
    ],
    wrongFeedback: "Tens part is 70 and ones part is 12. Join them: 70 + 12.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Kai adds 57 + 25. He says: \"50 + 20 = 70 and 7 + 5 = 12, so the sum is 712.\" What is the correct sum?",
    answer: "82",
    accept: ["Kai wrote the two parts side by side instead of joining them. The parts must be added: 70 + 12 = 82.", "Parts must join: 70 + 12 = 82"],
    hints: [
      "Kai's two parts are 70 and 12. What must happen to parts before they are an answer?",
      "712 just places 7 beside 12 - nothing was joined.",
      "Add the parts together: 70 + 12.",
    ],
    wrongFeedback:
      "Partial sums are not finished until the parts join. 70 and 12 are parts of one answer, not two answers.",
  },
  {
    n: 9, type: "short",
    question: "Zoe scores 46 points in a game, then 39 more points. How many points in all?",
    answer: "85 points", accept: ["85"],
    hints: [
      "Two scores join - add. Which parts do you add first?",
      "Tens: 40 + 30 = 70. Ones: 6 + 9 = 15.",
      "Join: 70 + 15.",
    ],
    wrongFeedback: "Add both scores: 46 + 39. The ones make 15 - a new ten and 5 ones.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "68 + 27 = ___",
    answer: "95",
    hints: [
      "Split both numbers into tens and ones.",
      "Tens: 60 + 20 = 80. Ones: 8 + 7 = 15.",
      "Join the parts: 80 + 15.",
    ],
    wrongFeedback: "Tens part is 80. Ones part is 15. Join them.",
  },
];
