// Lesson G1U01 L2 - transcribed from curriculum/content/G1U01-numbers-to-20.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U01L2_GOAL =
  "I can read a number word and write its numeral. I can write the word for a numeral.";

export const G1U01L2_VOCAB = [
  { term: "Number word", def: "the word for a number, like \"seven.\"" },
  { term: "Numeral", def: "the written sign for a number, like 7." },
  { term: "Teen number", def: "a number from 11 to 19. It is 10 and some more. The words for 13 to 19 end in 'teen'. Eleven and twelve have their own special words." },
  { term: "Match", def: "two names that mean the same number." },
];

const G1U01L2_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "tenFrame",
    filledA: 8,
    caption: "This frame matches the word 'eight'. The numeral is 8.",
  },
  paired: {
    kind: "tenFrame",
    filledA: 5,
    caption: "'Five' is the numeral 5.",
  },
};

export const G1U01L2_TEACHING = {
  workedExample:
    "Read the word: eight. Write its numeral. Step 1: Say the word slowly: \"eight.\" Step 2: Count to check: a ten frame with 8 dots matches \"eight.\" Step 3: The numeral is 8.",
  selfExplanation: {
    prompt: "How can you check the word 'eight'?",
    choices: [
      "Count 8 dots",
      "Count the letters in the word",
    ],
    answer: "Count 8 dots",
  },
  paired: "Read the word: five. Write its numeral. -> 5",
  faded:
    "\"The word is 'three.' The numeral is ___.\" -> 3",
  visuals: G1U01L2_VISUALS,
};

export const G1U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write the numeral for \"nine.\"",
    answer: "9",
    hints: [
      "Count out loud to the word \"nine.\" What is the last word?",
      "Show 9 on a ten frame: full top row, 4 on the bottom.",
      "The count ends at 9 - write that digit.",
    ],
    wrongFeedback:
      "Say 'nine' and count dots to 9 to check. The numeral for nine is a single digit.",
  },
  {
    n: 2, type: "short",
    question: "Write the numeral for \"eleven.\"",
    answer: "11",
    hints: [
      "Is \"eleven\" a small number or a teen number?",
      "Eleven is 10 and 1 more - a full ten frame and 1 dot.",
      "10 and 1 more is written 1, then ___.",
    ],
    wrongFeedback:
      "'Eleven' is 10 and 1 more. It starts with 1, and the second digit is 1 too.",
  },
  {
    n: 3, type: "mc",
    question: "Which word matches 15?",
    choices: ["fifteen", "five"], answer: "fifteen",
    hints: [
      "Is 15 just 5? Or is it 10 and more?",
      "15 is 10 and 5 more.",
      "10 and 5 more is a teen word. It ends in 'teen'.",
    ],
    wrongFeedback:
      "5 is just five. 15 is 10 and 5 more: fifteen.",
  },
  {
    n: 4, type: "short",
    question: "Write the word for 7.",
    answer: "seven", accept: ["Seven"],
    hints: [
      "Say the number 7 out loud. What word do you hear?",
      "Count: 1, 2, 3, 4, 5, 6, 7 - say each word.",
      "The last word you said is the word to write.",
    ],
    wrongFeedback:
      "Say 7 out loud: 'seven.' Write the word you say.",
  },
  {
    n: 5, type: "short",
    question: "Write the numeral for \"twenty.\"",
    answer: "20",
    hints: [
      "How many full tens make twenty?",
      "Twenty is two full ten frames, with no extra dots.",
      "Two tens and zero more is written 2, then ___.",
    ],
    wrongFeedback:
      "'Twenty' is 2 full tens. It is written 2 then 0: 20.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben writes \"twelve\" as 21. What did Ben do wrong?",
    answer: "Ben wrote the digits the wrong way around. Twelve is 12.", accept: ["Twelve is 12", "Ben wrote the digits the wrong way around"],
    hints: [
      "What two digits did Ben write, and in what order?",
      "Twelve is 10 and 2 more. Which digit stands for the 10?",
      "The ten digit comes first: twelve is 1, then ___.",
    ],
    wrongFeedback:
      "Twelve is 10 and 2 more. The 1 for the ten comes first. 21 is 'twenty-one,' a different number.",
  },
  {
    n: 7, type: "mc",
    question: "Which word is the number 18?",
    choices: ["eighteen", "eighty", "thirteen"], answer: "eighteen",
    hints: [
      "Say 18 out loud. Which word sounds the same?",
      "18 is 10 and 8 more. Its word ends in \"teen.\"",
      "Say it: eigh-teen. The word for 18 is \"eighteen.\"",
    ],
    wrongFeedback:
      "18 is a teen number: say it - 'eighteen.' The word ends in 'teen.'",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A full ten frame and 7 more dots sit beside it. The number word is \"seventeen.\" Write its numeral.",
    answer: "17",
    visual: {
      kind: "tenFrame",
      filledA: 10,
      extras: 7,
      caption: "A full frame and 7 more: 'seventeen' is written 17.",
    },
    hints: [
      "How many dots is a full ten frame and 7 more?",
      "Count on from 10: 11, 12, ... up to 7 more dots.",
      "The count ends at 17 - write 1, then ___.",
    ],
    wrongFeedback:
      "A full frame is 10, and 7 more makes 17. 'Seventeen' starts with 1, then 7.",
  },
];
