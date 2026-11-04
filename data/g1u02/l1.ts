// Lesson G1U02 L1 - transcribed from curriculum/content/G1U02-counting-to-100.md
import type { PracticeItem } from "../u04";

export const G1U02L1_GOAL =
  "I can count forward by ones to 100. I can start at any number.";

export const G1U02L1_VOCAB = [
  { term: "Count forward", def: "count up, one number at a time." },
  { term: "Start", def: "the number you begin at." },
  { term: "Next", def: "the number that comes right after." },
  { term: "Hundred chart", def: "a chart of the numbers 1 to 100, in rows of ten." },
];

export const G1U02L1_TEACHING = {
  workedExample:
    "Start at 28. Count forward: 28, 29, ___, 31. What number is missing? Step 1: Count up one at a time: 28, 29. Step 2: After 29, the ones run out - the count hops into the next ten. Step 3: 28, 29, 30, 31. The missing number is 30.",
  selfExplanation: {
    prompt: "What number comes just after 29?",
    choices: [
      "30",
      "20",
    ],
    answer: "30",
  },
  paired: "Start at 47. Count forward to 50: 47, 48, 49, ___. -> 50",
  faded:
    "\"Start at 65: 65, 66, 67, ___.\" -> 68",
};

export const G1U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Count forward: 34, 35, ___, 37. Write the missing number.",
    answer: "36",
    hints: [
      "Are the numbers going up by one each time?",
      "Say the count out loud from 34 and listen for the gap.",
      "34, 35, ___, 37 - the missing word is \"thirty-___,\" right before 37.",
    ],
    wrongFeedback:
      "Hop one number at a time: 34, 35, then 36, then 37.",
  },
  {
    n: 2, type: "short",
    question: "What number comes just after 59?",
    answer: "60",
    hints: [
      "What happens when the ones digit gets to 9?",
      "Count: 57, 58, 59 - the next hop starts a new ten.",
      "The new ten after the 50s is the ___-ty number: 6 tens.",
    ],
    wrongFeedback:
      "After 59 the ones run out. The count hops into the next ten: 60.",
  },
  {
    n: 3, type: "mc",
    question: "Which number comes just before 40?",
    choices: ["39", "41"], answer: "39",
    hints: [
      "Count up out loud: 38, 39, 40. Which word comes right before 40?",
      "\"Before\" means in front. 41 is after 40, not before.",
      "The word right in front of 40 is \"thirty-___.\"",
    ],
    wrongFeedback:
      "Count up: 38, 39, 40. The number right in front of 40 is 39. 41 comes after 40.",
  },
  {
    n: 4, type: "short",
    question: "Start at 72. Count forward 3 more numbers: 73, 74, ___. Write the last number.",
    answer: "75",
    hints: [
      "How many hops do you count from 72?",
      "Hop and say: 73 (one), 74 (two), then one more.",
      "The third hop lands one past 74: ___.",
    ],
    wrongFeedback:
      "Start at 72 and hop: 73, 74, 75. The third hop is the last number.",
  },
  {
    n: 5, type: "short",
    question: "Count forward: 98, 99, ___. Write the missing number.",
    answer: "100",
    hints: [
      "What is the biggest number on the hundred chart?",
      "Count: 97, 98, 99 - one more hop reaches the top.",
      "The top of the chart is written 1-0-___.",
    ],
    wrongFeedback:
      "After 99 comes the biggest number on the hundred chart: 100.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar counts: 45, 46, 47, 48, 50. What number did Omar skip?",
    answer: "49",
    hints: [
      "Say Omar's numbers slowly: 45, 46, 47, 48, 50.",
      "One number between 48 and 50 is missing.",
      "Count 48, ___, 50 - the middle word is the one Omar skipped.",
    ],
    wrongFeedback:
      "Say Omar's numbers slowly. Between 48 and 50 there is a number he never said.",
  },
  {
    n: 7, type: "short",
    question: "Write the number that comes between 89 and 91.",
    answer: "90",
    hints: [
      "Count out loud: 89, then what, then 91?",
      "The missing number is in the middle of the three.",
      "89, ___, 91 - the middle word is \"nine-ty\": write it as 9, then 0.",
    ],
    wrongFeedback:
      "Count: 89, 90, 91. The middle number is 90.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Start at 96. Count forward to 100: 96, ___, ___, ___, 100. Write the missing numbers.",
    answer: "97, 98, 99", accept: ["97,98,99"],
    hints: [
      "Hop one number at a time - no skipping.",
      "From 96: hop to 97, hop to 98, hop once more.",
      "The three hops land on 97, 98, and ___ - then the given 100.",
    ],
    wrongFeedback:
      "Hop one at a time from 96: 97, 98, 99, and the count lands on 100.",
  },
];
