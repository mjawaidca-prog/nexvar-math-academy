// Lesson G1U04 L2 - transcribed from curriculum/content/G1U04-making-10.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U04L2_GOAL =
  "I can break a number into two parts, and I can put two parts together to make the whole.";

export const G1U04L2_VOCAB = [
  { term: "Whole", def: "the full amount, all of it together." },
  { term: "Part", def: "one piece of the whole. A whole can break into two parts." },
  { term: "Part-part-whole mat", def: "a mat with one big space for the whole and two spaces for the parts." },
  { term: "Break apart", def: "split a whole into parts. The parts still add up to the whole." },
];

const G1U04L2_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "tenFrame",
    filledA: 5,
    filledB: 3,
    caption: "The whole is 8: 5 red and 3 blue. 5 and 3 make 8.",
  },
  paired: {
    kind: "tenFrame",
    filledA: 4,
    filledB: 3,
    caption: "The whole is 7: 4 on one side, 3 on the other.",
  },
};

export const G1U04L2_TEACHING = {
  workedExample:
    "A mat has 8 counters in all. 5 are red and the rest are blue. How many are blue? Step 1: The whole is 8. One part is 5. Step 2: The other part must make the whole: 5 and what makes 8? Step 3: 5 and 3 make 8. So 3 counters are blue.",
  selfExplanation: {
    prompt: "The whole is 8 and one part is 5. The other part is...",
    choices: [
      "3, because 5 and 3 make 8.",
      "8, because the whole is 8.",
    ],
    answer: "3, because 5 and 3 make 8.",
  },
  paired: "A mat has 7 counters in all: 4 on one side, the rest on the other side. How many on the other side? -> 3",
  faded:
    "\"The whole is 9. One part is 6. The other part is ___.\" -> 3",
  visuals: G1U04L2_VISUALS,
};

export const G1U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A mat has 6 counters in all. 4 are red. How many are blue?",
    answer: "2",
    visual: {
      kind: "tenFrame",
      filledA: 4,
      filledB: 2,
      caption: "6 in all: 4 are red, so 2 are blue.",
    },
    hints: [
      "What is the whole, and what part do you already know?",
      "On the mat: whole 6 on top, part 4 in one box. The other box must make the parts add to 6.",
      "4 and ___ make 6.",
    ],
    wrongFeedback:
      "The parts must make the whole: 4 and what makes 6? 4 and 2 make 6, so 2 are blue.",
  },
  {
    n: 2, type: "short",
    question: "Two parts: 5 and 5. What is the whole?",
    answer: "10",
    hints: [
      "Are you finding a part or the whole?",
      "Two part boxes, 5 and 5, and an empty whole bar. Join the parts.",
      "5 and 5 together make ___.",
    ],
    wrongFeedback:
      "Put the parts together: 5 and 5 make 10. The whole is 10.",
  },
  {
    n: 3, type: "mc",
    question: "The whole is 9. One part is 7. What is the other part?",
    choices: ["2", "3", "16"], answer: "2",
    hints: [
      "Can a part be bigger than the whole?",
      "Whole 9, part 7. The other part is what joins 7 to make 9 - count on from 7.",
      "7 and ___ make 9.",
    ],
    wrongFeedback:
      "The parts must add up to the whole: 7 and 2 make 9. C (16) is bigger than the whole - a part can never be bigger than the whole.",
  },
  {
    n: 4, type: "short",
    question: "A mat shows 8 in all: 3 on one side, the rest on the other side. How many are on the other side?",
    answer: "5",
    hints: [
      "What is the whole on this mat?",
      "Whole 8, one side 3. Count on from 3 up to 8 and count your hops.",
      "3 and ___ make 8.",
    ],
    wrongFeedback:
      "3 and what makes 8? Count on from 3: 4, 5, 6, 7, 8 - that is 5 more. The other side has 5.",
  },
  {
    n: 5, type: "short",
    question: "Sam has 12 marbles. 10 are in a box. The rest are in his hand. How many are in his hand?",
    answer: "2",
    hints: [
      "What is the whole, and what is the part in the box?",
      "12 is a teen number: a full ten and some more. The box holds the ten.",
      "10 and ___ make 12 - the \"some more\" is in his hand.",
    ],
    wrongFeedback:
      "The whole is 12 and one part is 10. 12 is 10 and 2 more, so 2 marbles are in his hand.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "The whole is 10. One part is 6. Mia says: \"The other part is 6 too.\" What is wrong?",
    choices: ["The other part is 4. 6 and 4 make 10", "Mia is right. The other part is 6", "The other part is 10, like the whole"], answer: "The other part is 4. 6 and 4 make 10",
    visual: {
      kind: "tenFrame",
      filledA: 6,
      filledB: 4,
      caption: "The whole is 10 and one part is 6 — the other part must be 4, not 6.",
    },
    hints: [
      "What must the two parts add up to?",
      "Mia's parts are 6 and 6. Add them: that makes 12, but the whole is only 10. Too much!",
      "The other part must fix it: 6 and ___ make 10.",
    ],
    wrongFeedback:
      "Mia copied the part she knew. But parts must add up to the WHOLE: 6 and 4 make 10, so the other part is 4.",
  },
  {
    n: 7, type: "short",
    question: "Two parts: 9 and 6. What is the whole?",
    answer: "15",
    hints: [
      "Are you finding a part or the whole?",
      "Join the parts on the mat: start with 9 and count on 6 more.",
      "9 and 6 together make ___.",
    ],
    wrongFeedback:
      "Put the parts together: 9 and 6. Count on from 9: 10, 11, 12, 13, 14, 15. The whole is 15.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "The whole is 13. One part is 10. What is the other part?",
    answer: "3",
    hints: [
      "What teen number is the whole?",
      "13 is 10 and some more. One part is the 10, so the other part is the \"some more.\"",
      "10 and ___ make 13.",
    ],
    wrongFeedback:
      "13 is 10 and some more. The some more is 3, so the other part is 3.",
  },
];
