// Lesson G1U05 L3 - transcribed from curriculum/content/G1U05-adding-within-20.md
import type { PracticeItem } from "../u04";

export const G1U05L3_GOAL =
  "I can break a number apart to make a ten, then add.";

export const G1U05L3_VOCAB = [
  { term: "Break apart", def: "split a number into two parts." },
  { term: "Make a ten", def: "add to reach 10 first." },
  { term: "Part", def: "a smaller piece of a number." },
];

export const G1U05L3_TEACHING = {
  workedExample:
    "9 + 5. The ten frame has 9 dots and 1 empty space. Move 1 dot from the 5 to fill the frame. Now the frame is 10, and 4 dots are left. 10 + 4 = 14. 9 + 5 = 14. Say it plainly: a full ten is easy to add. Move just enough dots to fill the frame.",
  selfExplanation: {
    prompt: "We move 1 dot to the 9 to...",
    choices: [
      "Make a ten first",
      "Make the groups smaller",
    ],
    answer: "Make a ten first",
  },
  paired: "8 + 5: move 2 dots to fill the frame. 10 + 3 = 13",
  faded:
    "\"9 + 6: move 1 dot - 10 + ___ = ___\" -> 10 + 5 = 15",
};

export const G1U05L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "9 + 4 = ___",
    answer: "13",
    hints: [
      "How many dots fill the frame for 9?",
      "Move 1 from the 4. The frame is 10.",
      "3 dots are left: 10 + 3 = ___.",
    ],
  },
  {
    n: 2, type: "short",
    question: "8 + 6 = ___",
    answer: "14",
    hints: [
      "How many dots fill the frame for 8?",
      "Move 2 from the 6.",
      "4 dots are left: 10 + 4 = ___.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "7 + 5 = ___",
    choices: ["11", "12", "13"], answer: "12",
    hints: [
      "Break the 5 into 3 and 2.",
      "First add 7 + 3 = 10.",
      "Then 10 + 2 = ___.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Ana has 9 red pens and 7 blue pens. How many pens does Ana have in all?",
    answer: "16 pens", accept: ["16"],
    hints: [
      "Join the two parts: 9 and 7.",
      "Move 1 from the 7 to make a ten.",
      "6 are left: 10 + 6 = ___.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A ten frame has 9 dots. 6 more dots wait beside it. How many dots in all?",
    answer: "15 dots", accept: ["15"],
    hints: [
      "Fill the frame first.",
      "Move 1 dot over. The frame is 10.",
      "5 dots are left: 10 + 5 = ___.",
    ],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Leo adds 8 + 6. He moves 2 dots from the 6 to make 10. Then he adds 10 + 6 and says the sum is 16. What did Leo do wrong?",
    answer: "Leo added the whole 6 again. After moving 2 dots, only 4 dots are left. 10 + 4 = 14. 8 + 6 = 14", accept: ["8 + 6 = 14", "Leo added the whole 6 again"],
    hints: [
      "Watch the 6 dots. 2 dots move away.",
      "How many of the 6 are still there?",
      "Add the frame and the left-over dots: 10 + 4 = ___.",
    ],
    wrongFeedback:
      "The dots you moved are GONE from the second group. Add only the dots that are left.",
  },
  {
    n: 7, type: "short",
    question: "7 + 7 = ___",
    answer: "14",
    hints: [
      "Break the second 7 into 3 and 4.",
      "First add 7 + 3 = 10.",
      "Then 10 + 4 = ___.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Tom picks 8 apples in the morning. He picks 9 more apples later. How many apples did Tom pick in all?",
    answer: "17 apples", accept: ["17"],
    hints: [
      "Join the two parts: 8 and 9.",
      "Break the 9 into 2 and 7. First 8 + 2 = 10.",
      "Then 10 + 7 = ___.",
    ],
  },
];
