// Lesson G1U01 L4 - transcribed from curriculum/content/G1U01-numbers-to-20.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U01L4_GOAL =
  "I can count to 20. I know each number holds all the numbers before it.";

export const G1U01L4_VOCAB = [
  { term: "Count on", def: "start at a number and keep counting up." },
  { term: "Number line", def: "a line with numbers in order, used to count." },
  { term: "Before", def: "the number that comes just in front." },
  { term: "After", def: "the number that comes just next." },
];

const G1U01L4_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "numberLine",
    min: 10,
    max: 20,
    start: 14,
    jumps: [{ from: 14, to: 17, label: "count on", hops: 3 }],
    caption: "Each hop is one more: 15, 16, 17. The number just after 16 is 17.",
  },
};

export const G1U01L4_TEACHING = {
  workedExample:
    "Start at 14. Count on: 14, 15, 16, 17. What number comes just after 16? Step 1: On the number line, each next hop is one more. Step 2: After 14 comes 15, then 16, then 17. Step 3: The number just after 16 is 17. Say it plainly: to count on, say the start number, then hop and say each next number.",
  selfExplanation: {
    prompt: "When you count 15, which numbers did you already pass?",
    choices: [
      "All the numbers before 15",
      "Only 14",
    ],
    answer: "All the numbers before 15",
  },
  paired: "Start at 11. Count on 3 more numbers. What is the last number? -> 14 (11, 12, 13, 14)",
  faded:
    "\"Start at 17. Count on 2 more: 18, ___.\" -> 19",
  visuals: G1U01L4_VISUALS,
};

export const G1U01L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Count on from 13: 13, 14, ___, 16. Write the missing number.",
    answer: "15",
    hints: [
      "Are you counting up or counting back?",
      "Hop on the number line from 14: the next number is the missing one.",
      "13, 14, ___, 16 - the middle hop is 15's neighbour: it comes right before 16.",
    ],
    wrongFeedback:
      "Hop one number at a time: after 14 comes 15, then 16.",
  },
  {
    n: 2, type: "short",
    question: "What number comes just after 19?",
    answer: "20",
    hints: [
      "What is the biggest number we count to in this lesson?",
      "Count: 17, 18, 19 - one more hop.",
      "The hop after 19 lands on 2 tens: ___.",
    ],
    wrongFeedback:
      "Count on from 19: the next hop is 20 - the top of our count.",
  },
  {
    n: 3, type: "mc",
    question: "Which number comes between 16 and 18?",
    choices: ["15", "17"], answer: "17",
    hints: [
      "Say the count out loud: 16, then what, then 18?",
      "The number between sits in the middle of the three.",
      "16, ___ , 18 - the middle word is \"seven-teen.\"",
    ],
    wrongFeedback:
      "Count: 16, 17, 18. The middle number is 17. 15 comes before 16.",
  },
  {
    n: 4, type: "short",
    question: "A ten frame is full, and 6 more dots sit beside it. How many dots are there in all?",
    answer: "16",
    visual: {
      kind: "tenFrame",
      filledA: 10,
      extras: 6,
      caption: "10 and 6 more: 16.",
    },
    hints: [
      "How many dots are in a full ten frame?",
      "Count on from 10 for the 6 extra dots: 11, 12, ...",
      "Six hops from 10 land on ___.",
    ],
    wrongFeedback:
      "The full frame is 10. Count on: 11, 12, 13, 14, 15, 16.",
  },
  {
    n: 5, type: "short",
    question: "Lily counts her shells and says the numbers 1 to 17. The last number she says tells how many shells she has. What number does she say last?",
    answer: "17",
    hints: [
      "Which word in a count tells how many there are?",
      "Lily's count ends at the biggest word she says.",
      "Her words stop at \"seven-teen\" - write that numeral.",
    ],
    wrongFeedback:
      "The last word in a count tells how many. She stops at 17, so she has 17 shells.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Eli counts a row of 7 pens. He says: \"1, 2, 3, 4, 5, 6, 8.\" He says there are 8 pens. What did Eli do wrong?",
    choices: ["He skipped the word 7", "He counted too slowly", "He started at 8"], answer: "He skipped the word 7",
    hints: [
      "Say Eli's words slowly: 1, 2, 3, 4, 5, 6, 8. Which word is missing?",
      "The counting words must come in order - one word is skipped.",
      "Eli never said the word 7. Pick the choice that says what he skipped.",
    ],
    wrongFeedback:
      "Say Eli's words slowly: after 6 he said 8. The word 7 is missing, so his last word cannot be trusted.",
  },
  {
    n: 7, type: "short",
    question: "What number comes just before 20?",
    answer: "19",
    hints: [
      "Count up to 20 out loud. Which word comes right before 20?",
      "The last three words are 18, 19, 20.",
      "The word just in front of 20 is ___.",
    ],
    wrongFeedback:
      "Count up: 18, 19, 20. The number right in front of 20 is 19.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Count on from 15 to 20. Write the missing numbers: 15, ___, ___, 18, ___, 20.",
    answer: "16, 17, 19", accept: ["16,17,19"],
    visual: {
      kind: "numberLine",
      min: 15,
      max: 20,
      points: [
        { value: 15, label: "15" },
        { value: 18, label: "18" },
        { value: 20, label: "20" },
      ],
      caption: "Hop along the line and fill the missing numbers: 16, 17, 19.",
    },
    hints: [
      "Hop one number at a time - no skipping.",
      "From 15: the next two hops are 16 and 17, then the given 18.",
      "After 18, one more hop, then 20: the three missing numbers are 16, 17, and ___.",
    ],
    wrongFeedback:
      "Hop one at a time from 15: 16, 17, then the given 18, then 19, then 20.",
  },
];
