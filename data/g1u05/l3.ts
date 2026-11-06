// Lesson G1U05 L3 - transcribed from curriculum/content/G1U05-adding-within-20.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U05L3_GOAL =
  "I can break a number apart to make a ten, then add.";

export const G1U05L3_VOCAB = [
  { term: "Break apart", def: "split a number into two parts." },
  { term: "Make a ten", def: "add to reach 10 first." },
  { term: "Part", def: "a smaller piece of a number." },
];

const G1U05L3_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "tenFrame",
    filledA: 10,
    moved: 1,
    extras: 4,
    caption: "Move 1 dot to fill the frame: now it is 10, and 4 dots are left. 10 + 4 = 14.",
  },
  paired: {
    kind: "tenFrame",
    filledA: 10,
    moved: 2,
    extras: 3,
    caption: "8 + 5: move 2 dots to fill the frame — 10 + 3 = 13.",
  },
};

export const G1U05L3_TEACHING = {
  workedExample:
    "9 + 5. The ten frame has 9 dots and 1 empty space. Move 1 dot from the 5 to fill the frame. Now the frame is 10, and 4 dots are left. 10 + 4 = 14. 9 + 5 = 14. Say it plainly: a full ten is easy to add. Move just enough dots to fill the frame.",
  selfExplanation: {
    prompt: "We move 1 dot to the 9 to...",
    choices: [
      "Make a ten first",
      "To make the total bigger",
    ],
    answer: "Make a ten first",
  },
  paired: "8 + 5: move 2 dots to fill the frame. 10 + 3 = 13",
  faded:
    "\"9 + 6: move 1 dot - 10 + ___ = ___\" -> 10 + 5 = 15",
  visuals: G1U05L3_VISUALS,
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
    wrongFeedback:
      "9 needs 1 more to make 10. Move 1 from the 4. Now it is 10 + 3 = 13.",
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
    wrongFeedback:
      "8 needs 2 more to make 10. Move 2 from the 6. Now it is 10 + 4 = 14.",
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
    wrongFeedback:
      "Break the 5 into 3 and 2. 7 + 3 = 10, then 10 + 2 = 12.",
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
    wrongFeedback:
      "Move 1 from the 7 to make a ten. 6 are left: 10 + 6 = 16.",
  },
  {
    n: 5, type: "short",
    question: "A ten frame has 9 dots. 6 more dots wait beside it. How many dots in all?",
    answer: "15 dots", accept: ["15"],
    visual: {
      kind: "tenFrame",
      filledA: 10,
      moved: 1,
      extras: 5,
      caption: "1 of the 6 dots fills the frame: 10 + 5 = 15 in all.",
    },
    hints: [
      "Fill the frame first.",
      "Move 1 dot over. The frame is 10.",
      "5 dots are left: 10 + 5 = ___.",
    ],
    wrongFeedback:
      "Move 1 dot to fill the frame: 10. 5 dots are left: 10 + 5 = 15.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Leo adds 8 + 6. He moves 2 dots from the 6 to make 10. Then he adds 10 + 6 and says the sum is 16. What did Leo do wrong?",
    choices: ["He added the whole 6 again - only 4 dots were left", "He moved the wrong number of dots", "He should not make a ten"], answer: "He added the whole 6 again - only 4 dots were left",
    visual: {
      kind: "tenFrame",
      filledA: 10,
      moved: 2,
      extras: 4,
      caption: "Leo moved 2 from the 6, so 4 are left: 10 + 4 = 14 — not 10 + 6.",
    },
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
    wrongFeedback:
      "Break the second 7 into 3 and 4. 7 + 3 = 10, then 10 + 4 = 14.",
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
    wrongFeedback:
      "Break the 9 into 2 and 7. 8 + 2 = 10, then 10 + 7 = 17.",
  },
];
