// Lesson G1U06 L2 - transcribed from curriculum/content/G1U06-subtracting-within-20.md
import type { PracticeItem } from "../u04";

export const G1U06L2_GOAL =
  "I can start at a number and count back on the number line to subtract.";

export const G1U06L2_VOCAB = [
  { term: "Count back", def: "count down to take away." },
  { term: "Number line", def: "a line of numbers in order." },
  { term: "Hop back", def: "one jump to the number just before." },
];

export const G1U06L2_TEACHING = {
  workedExample:
    "11 - 3 on the number line. Start at 11. Hop back 3 times: 10, 9, 8. Land on 8. 11 - 3 = 8. Say it plainly: the first number tells where to stand. The second number tells how many hops back.",
  selfExplanation: {
    prompt: "Each hop back takes away...",
    choices: [
      "One",
      "Ten",
    ],
    answer: "One",
  },
  paired: "12 - 4: hop back 4 - 11, 10, 9, 8. -> 8",
  faded:
    "\"10 - 3: start at 10, hop back 3 - 9, 8, ___\" -> 7",
};

export const G1U06L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "9 - 2 = ___",
    answer: "7",
    hints: [
      "Stand on 9.",
      "Hop back 2 times.",
      "Hop: 8, ___.",
    ],
  },
  {
    n: 2, type: "short",
    question: "13 - 4 = ___",
    answer: "9",
    hints: [
      "Stand on 13.",
      "Hop back 4 times.",
      "Hop: 12, 11, 10, ___.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Start at 12 and hop back 5. Where do you land?",
    choices: ["6", "7", "8"], answer: "7",
    hints: [
      "Stand on 12. Do not count the 12.",
      "Hop back 5, one number per hop.",
      "Hop: 11, 10, 9, 8, ___.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Mia has 16 beads. She gives 7 beads to Ana. How many beads does Mia have now?",
    answer: "9 beads", accept: ["9"],
    hints: [
      "Mia's beads go down by 7.",
      "Stand on 16 and hop back 7.",
      "Hop: 15, 14, 13, 12, 11, 10, ___.",
    ],
  },
  {
    n: 5, type: "short",
    question: "17 - 6 = ___",
    answer: "11",
    hints: [
      "Stand on 17.",
      "Hop back 6 times.",
      "Hop: 16, 15, 14, 13, 12, ___.",
    ],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Kim does 14 - 6. She hops back: 14, 13, 12, 11, 10, 9. She says the answer is 9. What did Kim do wrong?",
    answer: "Kim counted the starting number 14 as a hop, so she only hopped back 5 times. The 6 hops back land on 8. 14 - 6 = 8", accept: ["14 - 6 = 8", "Kim counted the starting number 14 as a hop"],
    hints: [
      "Stand on 14. Do not count the 14.",
      "Count Kim's real hops: she made only 5.",
      "Hop back 6 times: 13, 12, 11, 10, 9, ___.",
    ],
    wrongFeedback:
      "Stand ON the number. Count only the hops - hold up one finger for each hop back.",
  },
  {
    n: 7, type: "short",
    question: "18 - 5 = ___",
    answer: "13",
    hints: [
      "Stand on 18.",
      "Hop back 5 times.",
      "Hop: 17, 16, 15, 14, ___.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A rope has 20 beads on it. 9 beads fall off. How many beads are on the rope now?",
    answer: "11 beads", accept: ["11"],
    hints: [
      "The beads go down by 9.",
      "Stand on 20 and hop back 9.",
      "Hop: 19, 18, 17, 16, 15, 14, 13, 12, ___.",
    ],
  },
];
