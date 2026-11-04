// Lesson G2U05 L6 - transcribed from curriculum/content/G2U05-add-subtract-100.md
import type { PracticeItem } from "../u04";

export const G2U05L6_GOAL =
  "I can find a missing number in a sum or a difference, and I can check an answer by using the inverse operation - addition and subtraction undo each other.";

export const G2U05L6_VOCAB = [
  { term: "Missing number", def: "the number hidden by □. Our job is to find it." },
  { term: "Inverse operation", def: "an operation that undoes another. Addition and subtraction are inverses." },
  { term: "Undo", def: "to reverse what was done. Adding 27 is undone by subtracting 27." },
  { term: "Check", def: "to prove an answer, usually by running the inverse operation." },
];

export const G2U05L6_TEACHING = {
  workedExample:
    "Find □ in 34 + □ = 61. Step 1 - COUNT ON: start at 34 and jump to 61: +6 lands on 40, +21 lands on 61. Step 2 - ADD THE JUMPS: 6 + 21 = 27. The jumps are the missing number: □ = 27. Step 3 - CHECK: 34 + 27 = 61. The missing number is 27.",
  selfExplanation: {
    prompt: "How do you check that □ = 27 in 34 + □ = 61?",
    choices: [
      "Put 27 in the box and add: 34 + 27 must make 61",
      "Try a bigger number and see",
    ],
    answer: "Put 27 in the box and add: 34 + 27 must make 61",
  },
  paired: "□ + 25 = 58. Count on from 25 to 58. -> Jumps 5 and 28; □ = 33 (check: 33 + 25 = 58)",
  faded: "38 + □ = 75: 38 + 2 = 40, 40 + ___ = 75, so □ = ___ -> 35; 37",
};

export const G2U05L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "28 + □ = 52. □ = ___",
    answer: "24",
    hints: [
      "The box hides the second addend. Count on from 28 - where do you land first?",
      "28 -> 30 is 2, and 30 -> 52 is 22.",
      "Add the two jumps.",
    ],
    wrongFeedback: "Count on from 28 to 52 and add the jumps: land on 30, then on 52.",
  },
  {
    n: 2, type: "short",
    question: "□ - 25 = 43. □ = ___",
    answer: "68",
    hints: [
      "The box hides the START. What undoes subtracting 25?",
      "Add the two numbers you can see: 43 and 25.",
      "Their sum is the start number - check it by subtracting 25.",
    ],
    wrongFeedback: "Undo the subtraction: the start number is 43 + 25.",
  },
  {
    n: 3, type: "mc",
    question: "56 + □ = 90. □ = ___",
    choices: ["24", "34", "44", "46"], answer: "34",
    hints: [
      "Count on from 56 to 90. Which ten do you pass first?",
      "56 -> 60 is 4, and 60 -> 90 is 30.",
      "Add the jumps and match the choice.",
    ],
    wrongFeedback: "Test each choice in the box until the sum lands on 90, or count on from 56.",
  },
  {
    n: 4, type: "short",
    question: "73 - □ = 39. □ = ___",
    answer: "34",
    hints: [
      "The box hides what was taken away. It is the distance between 39 and 73.",
      "Count on: 39 -> 40 is 1, 40 -> 70 is 30.",
      "Add the last jump, 70 -> 73, to your jumps.",
    ],
    wrongFeedback: "The number taken away is the distance from 39 up to 73. Count on.",
  },
  {
    n: 5, type: "short",
    question: "Nia gave away 26 marbles and now has 49. How many marbles did she start with?",
    answer: "75 marbles", accept: ["75"],
    hints: [
      "Nia ends with 49 after giving some away. Was the start bigger or smaller?",
      "Undo \"gave away 26\" by adding 26 to what she has now.",
      "Add 49 + 26: tens 60, ones 15 - join them.",
    ],
    wrongFeedback: "The start was taken away from - undo it: 49 + 26.",
  },
  {
    n: 6, type: "short",
    question: "Check by adding: is 88 - 39 = 49 right? Write yes or no.",
    answer: "Yes", accept: ["yes", "Yes (49 + 39 = 88)"],
    hints: [
      "What does the check for a subtraction add together?",
      "Add the answer, 49, to the number taken away, 39.",
      "Does your sum land exactly on 88? Your yes or no follows from where it lands.",
    ],
    wrongFeedback: "Run the check yourself: the answer plus the number taken away must land on 88.",
  },
  {
    n: 7, type: "mc",
    question: "Which check proves 67 - 29 = 38?",
    choices: ["38 + 29 = 67", "67 + 29 = 96", "38 - 29 = 9", "29 + 29 = 58"], answer: "38 + 29 = 67",
    hints: [
      "A check starts from the ANSWER, 38. What gets added to it?",
      "The number taken away is 29, and the landing must be the start, 67.",
      "Only one choice adds 38 and 29 and lands on 67.",
    ],
    wrongFeedback:
      "A check adds the ANSWER to the number taken away, and must land on the start. Only one choice does that.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Jay says 63 - 29 = 44. He checks: \"44 + 29 = 73, so I am right.\" Tell Jay's mistake.",
    answer: "34",
    accept: ["The check must land on the start number, 63 - but 44 + 29 lands on 73. So 44 is wrong. The true difference is 34 (check: 34 + 29 = 63).", "The check lands on 73, not 63; true difference 34"],
    hints: [
      "Where must a check land to prove an answer right?",
      "Jay's check landed on 73, but the start was 63.",
      "The landing missed - so 44 fails, and the true difference is the number that checks onto 63.",
    ],
    wrongFeedback:
      "A check that lands somewhere else proves the answer wrong, not right. Jay trusted his check without looking at where it landed.",
  },
  {
    n: 9, type: "short",
    question: "95 students are in the gym. Some leave, and now there are 58. How many students left?",
    answer: "37 students", accept: ["37"],
    hints: [
      "\"How many left\" is a distance. Between which two numbers?",
      "Count on from 58: 58 -> 60 is 2, 60 -> 90 is 30.",
      "Add the last jump, 90 -> 95, to your jumps.",
    ],
    wrongFeedback: "How many left is the distance from 58 up to 95. Count on.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "□ + 47 = 92. Find □, then check your answer.",
    answer: "45",
    accept: ["□ = 45; check: 45 + 47 = 92", "45; check: 45 + 47 = 92"],
    hints: [
      "Count on from 47 to 92 to find the box.",
      "47 -> 50 is 3, and 50 -> 90 is 40, and 90 -> 92 is 2.",
      "Add the jumps for the box; then write the check with your number in the box.",
    ],
    wrongFeedback: "The gate needs both parts: the missing number AND a check that lands on 92.",
  },
];
