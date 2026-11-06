// Lesson G1U06 L2 - transcribed from curriculum/content/G1U06-subtracting-within-20.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
      "Three",
    ],
    answer: "One",
  },
  paired: "12 - 4: hop back 4 - 11, 10, 9, 8. -> 8",
  faded:
    "\"10 - 3: start at 10, hop back 3 - 9, 8, ___\" -> 7",
  visuals: {
    workedExample: { kind: "numberLine", min: 6, max: 13, start: 11, jumps: [{ from: 11, to: 8, hops: 3 }], caption: "11 − 3: stand at 11, hop back 3 times — 10, 9, 8. Land on 8." } satisfies VisualSpec,
    paired: { kind: "numberLine", min: 6, max: 14, start: 12, jumps: [{ from: 12, to: 8, hops: 4 }], caption: "12 − 4: hop back 4 times from 12 and land on 8." } satisfies VisualSpec,
  },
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
    wrongFeedback:
      "Stand on 9. Hop back 2: 8, 7. You land on 7.",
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
    wrongFeedback:
      "Stand on 13. Hop back 4: 12, 11, 10, 9. You land on 9.",
  },
  {
    n: 3, type: "mc",
    question: "Start at 12 and hop back 5. Where do you land?",
    choices: ["6", "7", "8"], answer: "7",
    visual: { kind: "numberLine", min: 6, max: 13, start: 12, jumps: [{ from: 12, to: 7, hops: 5 }], caption: "Start at 12 and hop back 5: 11, 10, 9, 8, 7." } satisfies VisualSpec,
    hints: [
      "Stand on 12. Do not count the 12.",
      "Hop back 5, one number per hop.",
      "Hop: 11, 10, 9, 8, ___.",
    ],
    wrongFeedback:
      "Stand on 12. Do not count the 12. Hop back 5: 11, 10, 9, 8, 7.",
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
    wrongFeedback:
      "Hop back from 16, slowly: 15, 14, 13, 12, 11, 10, 9. Mia has 9 beads now.",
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
    wrongFeedback:
      "Stand on 17. Hop back 6: 16, 15, 14, 13, 12, 11. You land on 11.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Kim does 14 - 6. She hops back: 14, 13, 12, 11, 10, 9. She says the answer is 9. What did Kim do wrong?",
    choices: ["She counted 14 as a hop", "She is right — 14 - 6 = 9", "She hopped the wrong way"], answer: "She counted 14 as a hop",
    visual: { kind: "numberLine", min: 6, max: 15, start: 14, jumps: [{ from: 14, to: 8, hops: 6 }], caption: "14 − 6 takes 6 hops back: 13, 12, 11, 10, 9, 8. Kim counted 14 itself as a hop, so she only really hopped 5 times." } satisfies VisualSpec,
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
    wrongFeedback:
      "Stand on 18. Hop back 5: 17, 16, 15, 14, 13. You land on 13.",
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
    wrongFeedback:
      "Let's hop back together, slowly. Start at 20: 19, 18, 17, 16, 15, 14, 13, 12, 11. There are 11 beads left.",
  },
];
