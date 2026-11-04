// Lesson G7U04 L2 - transcribed from curriculum/content/G7U04-L2-subtracting-integers.md
import type { PracticeItem } from "../u04";

export const G7U04L2_GOAL =
  "I can subtract any integer from any integer: subtracting a positive is adding a negative, and subtracting a negative is adding a positive - and I can show both on the number line and with zero pairs.";

export const G7U04L2_VOCAB = [
  { term: "Difference", def: "the result of a subtraction; on the number line it is where you land after the move." },
  { term: "Additive inverse", def: "the opposite of a number: the value that makes a zero pair with it (the inverse of -6 is 6). Subtracting a number means adding its inverse." },
  { term: "Integer", def: "a whole number that can be positive, negative, or zero." },
];

export const G7U04L2_TEACHING = {
  workedExample:
    "Subtract -26 - 14. Step 1: A difference is a sum in disguise. Subtracting 14 is the same move as adding -14: -26 - 14 = -26 + (-14). Step 2: Now it is a same-sign addition: magnitudes add, sign stays negative: -26 + (-14) = -40. Step 3: The line agrees: start at -26, subtracting a positive moves LEFT 14: land on -40. The counter mat agrees too: 26 negative counters joined by 14 more negative counters. Say it plainly: every subtraction in this unit becomes an addition before we compute.",
  selfExplanation: {
    prompt: "-26 - 14 moves left because...",
    choices: [
      "Subtracting a positive is the same as adding a negative, and both moves go left",
      "Subtraction always moves left, no matter what is subtracted",
    ],
    answer: "Subtracting a positive is the same as adding a negative, and both moves go left",
  },
  paired: "18 - 30 -> rewrite: 18 + (-30) = -12",
  faded:
    "\"-45 - 12 = -45 + (___) = ___\" -> -12; -57",
};

export const G7U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Subtract: 24 - 39 = ___",
    answer: "-15",
    hints: [
      "Rewrite the subtraction as an addition - what do you write?",
      "24 + (-39): on the line, start at 24 and move left 39 - you cross zero.",
      "24 + (-39) = -15.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Subtract: -17 - 8 = ___",
    answer: "-25",
    hints: [
      "Subtracting a positive from a negative - which direction on the line?",
      "Rewrite as -17 + (-8): two groups of negative counters join on the mat.",
      "-17 + (-8) = -25.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Subtract: 6 - (-11) = ___",
    choices: ["-5", "-17", "17", "5"], answer: "17",
    hints: [
      "What is being subtracted - a positive or a negative? Which shortcut applies?",
      "Counters: 6 positives, add 11 zero pairs, remove the 11 negatives - count what remains.",
      "6 - (-11) = 6 + 11 = 17.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Subtract: -29 - (-13) = ___",
    answer: "-16",
    hints: [
      "Rewrite the subtraction as an addition first.",
      "-29 + 13: on the line, start at -29 and move right 13 - do you reach zero?",
      "-29 + 13 = -16.",
    ],
    wrongFeedback:
      "Only the SECOND number changes when you rewrite a subtraction as an addition. The first number keeps its sign: -29 - (-13) = -29 + 13.",
  },
  {
    n: 5, type: "short",
    question: "Yesterday's high was -3°C and the overnight low was -11°C. How many degrees warmer was the high than the low?",
    answer: "8 degrees", accept: ["8", "8°C"],
    hints: [
      "\"How many degrees warmer\" asks for the gap between the two temperatures - write it as a subtraction, high minus low.",
      "On the thermometer line, count the units between -11 and -3.",
      "-3 - (-11) = -3 + 11 = 8 degrees warmer.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "Subtract: -42 - 15 = ___",
    choices: ["-27", "27", "-57", "57"], answer: "-57",
    hints: [
      "Rewrite as an addition. Same signs or different?",
      "On the line: start at -42 and move 15 further left.",
      "-42 + (-15) = -57.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Subtract: 35 - (-48) = ___",
    answer: "83", accept: ["+83"],
    hints: [
      "Subtracting a negative - rewrite it as what addition?",
      "Counters: 35 positives, add 48 zero pairs, remove the 48 negatives. What remains?",
      "35 - (-48) = 35 + 48 = 83.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Marco says: \"9 - (-7) = 2, because subtracting always makes the answer smaller, so I just did 9 - 7.\" Find Marco's mistake and write the correct difference.",
    answer: "16", accept: ["+16"],
    hints: [
      "Build 9 - (-7) with counters. There are no negatives to remove - what must be added first, and does the count of positives go up or down?",
      "On the line: subtracting a negative moves RIGHT from 9. Where do you land after 7 steps?",
      "9 - (-7) = 9 + 7 = 16, not 2.",
    ],
    wrongFeedback:
      "That is true only for subtracting a positive. Subtracting a negative removes negatives - the value grows. Check with counters: 9 - (-7) leaves 16 positives, not 2.",
  },
  {
    n: 9, type: "short",
    question: "A hawk flies 64 m above sea level. A fish swims at -18 m. What is the vertical distance between the hawk and the fish?",
    answer: "82 m", accept: ["82"],
    hints: [
      "Distance between two positions - write the higher minus the lower.",
      "On the vertical line, mark 64 and -18 and count the units between them, through zero.",
      "64 - (-18) = 64 + 18 = 82 m.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - subtracting a negative from a negative, bigger numbers",
    question: "Subtract: -58 - (-91) = ___",
    answer: "33", accept: ["+33"],
    hints: [
      "Rewrite the subtraction as an addition. Now compare magnitudes: which side wins?",
      "On the line: start at -58 and move right 91 - you pass zero. How far past it do you land?",
      "-58 + 91 = 33.",
    ],
  },
];
