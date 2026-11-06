// Lesson G1U01 L3 - transcribed from curriculum/content/G1U01-numbers-to-20.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U01L3_GOAL =
  "I can use zero to show when there are none.";

export const G1U01L3_VOCAB = [
  { term: "Zero", def: "the number for when there are none. Its numeral is 0." },
  { term: "None", def: "not any at all." },
  { term: "Empty", def: "nothing inside." },
];

const G1U01L3_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "tenFrame",
    filledA: 0,
    caption: "An empty frame. There is nothing to count — and 'none' has a number: 0.",
  },
};

export const G1U01L3_TEACHING = {
  workedExample:
    "A bowl has no apples in it. How many apples are in the bowl? Step 1: Look for apples to count. There are no apples to touch. Step 2: \"None\" is a real answer, and it has a number. Step 3: The number is 0. We write 0 and say \"zero.\"",
  selfExplanation: {
    prompt: "Why do we need the number 0?",
    choices: [
      "To show there are none",
      "To show there are many",
    ],
    answer: "To show there are none",
  },
  paired: "A box has no crayons in it. How many crayons are in the box? -> 0",
  faded:
    "\"A shelf has no books on it. There are ___ books on the shelf.\" -> 0",
  visuals: G1U01L3_VISUALS,
};

export const G1U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A plate has no cookies on it. How many cookies are on the plate?",
    answer: "0",
    hints: [
      "Can you touch any cookies to count?",
      "When there is nothing to count, the answer is the number for \"none.\"",
      "\"None\" is written with the numeral that looks like a circle: ___.",
    ],
    wrongFeedback:
      "There is nothing to count. 'None' has a number: 0.",
  },
  {
    n: 2, type: "mc",
    question: "Which numeral means none?",
    choices: ["0", "1"], answer: "0",
    hints: [
      "Does \"none\" mean one thing, or not any things?",
      "1 is the number for one thing. \"None\" needs its own number.",
      "The number for \"not any at all\" is ___.",
    ],
    wrongFeedback:
      "1 means one thing. 'None' means not any at all - that is 0.",
  },
  {
    n: 3, type: "short",
    question: "Write the word for 0.",
    answer: "zero", accept: ["Zero"],
    hints: [
      "Say the number 0 out loud. What word do you hear?",
      "It is the word for \"none.\"",
      "The word starts with z: z-___.",
    ],
    wrongFeedback:
      "Say 0 out loud: 'zero.' Write the word you say.",
  },
  {
    n: 4, type: "short",
    question: "Count back: 4, 3, 2, 1, ___. Write the missing number.",
    answer: "0",
    hints: [
      "Are the numbers getting bigger or smaller?",
      "Count back on the number line: 4, 3, 2, 1 - one more hop back.",
      "The hop lands on the number for none: ___.",
    ],
    wrongFeedback:
      "Counting back ends at the number for none. After 1 comes 0.",
  },
  {
    n: 5, type: "mc",
    question: "Which picture shows zero?",
    choices: ["A ten frame with no dots", "A ten frame with 2 dots"], answer: "A ten frame with no dots",
    hints: [
      "How many dots does \"zero\" need?",
      "Count the dots in A: none. Count the dots in B: 2.",
      "Pick the frame with no dots at all.",
    ],
    wrongFeedback:
      "Zero means no dots at all. B shows 2 dots - that is the number 2, not zero.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai looks in an empty box. He says: \"There is 1 in here.\" What is wrong with what Kai said?",
    choices: ["He said 1, but there is nothing in the box", "He said 1, but there are 2 things in the box", "He counted too fast"], answer: "He said 1, but there is nothing in the box",
    hints: [
      "What can Kai see inside the box?",
      "\"1\" is the number for one thing. Is there one thing in the box?",
      "There is nothing in the box. The number for nothing is 0 - pick the choice that says the box holds nothing.",
    ],
    wrongFeedback:
      "1 means one thing is there. Kai can see nothing in the box - nothing is counted as 0.",
  },
  {
    n: 7, type: "short",
    question: "Sam has 0 stickers. Ana has 3 stickers. Who has more stickers?",
    answer: "Ana", accept: ["ana"],
    hints: [
      "How many stickers does Sam have - some, or none?",
      "Sam's number is 0. Ana's number is 3.",
      "3 is more than none - the name to write is Ana.",
    ],
    wrongFeedback:
      "Sam has none - 0 stickers. Ana has 3, and 3 is more than none.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A picture shows an empty nest. The nest has no eggs. Write the numeral for how many eggs are in the nest.",
    answer: "0",
    visual: {
      kind: "tenFrame",
      filledA: 0,
      caption: "No eggs in the nest: 0.",
    },
    hints: [
      "How many eggs can you count in the nest?",
      "The nest is empty - that means none.",
      "Write the numeral for none: ___.",
    ],
    wrongFeedback:
      "No eggs means none. The numeral for none is 0.",
  },
];
