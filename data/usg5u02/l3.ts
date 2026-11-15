// Lesson USG5U02 L3 - CCSS 5.NBT.A.2: patterns with powers of 10
import type { PracticeItem } from "../u04";
import type { USG5U02LessonData } from "./index";

export const USG5U02L3_GOAL =
  "I can explain the patterns in the number of zeros and in the placement of the decimal point when I multiply or divide by powers of 10 (5.NBT.A.2), using whole-number exponents like 10^3 = 1000: 4.6 x 10^2 = 460 and 530 / 10^2 = 5.3.";

export const USG5U02L3_VOCAB = [
  { term: "Power of 10", def: "10 multiplied by itself a number of times: 10^2 = 10 x 10 = 100, and 10^3 = 10 x 10 x 10 = 1000." },
  { term: "Exponent", def: "the small raised number that counts the factors of 10: in 10^3 the exponent is 3, and the value has 3 zeros." },
  { term: "Decimal point", def: "the point that separates the whole-number part from the part smaller than 1. Multiplying by 10^2 moves it 2 places to the right." },
  { term: "Pattern", def: "what stays predictable: each extra factor of 10 moves the decimal point one more place and adds one zero to a whole-number power." },
];

export const USG5U02L3_TEACHING: USG5U02LessonData["teaching"] = {
  workedExample:
    "First, the powers themselves: 10^1 = 10 (one zero), 10^2 = 10 x 10 = 100 (two zeros), 10^3 = 10 x 10 x 10 = 1000 (three zeros). The exponent counts the zeros. Multiplying: 4.6 x 10^2. The exponent is 2, so the decimal point moves 2 places to the right: 4.6 -> 46 -> 460. So 4.6 x 10^2 = 460. Dividing runs the pattern backwards: 530 / 10^2. The exponent is 2, so the decimal point moves 2 places to the left: 530 -> 53.0 -> 5.3. So 530 / 10^2 = 5.3. Same exponent, opposite direction: multiplying by a power of 10 makes the number bigger, dividing makes it smaller, and the exponent always counts the places the point moves.",
  selfExplanation: {
    prompt: "In 4.6 x 10^2 = 460, what did the exponent 2 actually do?",
    choices: [
      "It added two zeros to the end of 4.6",
      "It moved the decimal point 2 places to the right",
      "It doubled the number, once for each of the two places the digits moved to the right",
    ],
    answer: "It moved the decimal point 2 places to the right",
  },
  paired:
    "7.3 x 10^3. The exponent is 3, so the point moves 3 places to the right: 7.3 -> 73 -> 730 -> 7300 (a zero fills the last place). 7.3 x 10^3 = 7300.",
  faded:
    "\"840 / 10^2: the exponent is ___, so the point moves ___ places to the left: 840 -> 84 -> ___\" -> 2; 2; 8.4",
};

export const USG5U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "10^3 = ___",
    answer: "1000", accept: ["1,000"],
    hints: [
      "The exponent counts the factors of 10.",
      "10^3 = 10 x 10 x 10.",
      "Count the zeros in the product: the exponent tells you how many.",
    ],
    wrongFeedback:
      "10^3 = 10 x 10 x 10 = 1000. The exponent 3 gives three zeros - an answer of 30 multiplied 10 by 3 instead of multiplying 10 by itself 3 times.",
  },
  {
    n: 2, type: "short",
    question: "7 x 10^2 = ___",
    answer: "700", accept: ["700 dollars", "$700"],
    hints: [
      "What is 10^2 worth?",
      "10^2 = 100, so this is 7 x 100.",
      "7 hundreds, written with two zeros.",
    ],
    wrongFeedback:
      "10^2 = 100, so 7 x 10^2 = 7 x 100 = 700. The exponent counts zeros: 10^2 has two zeros, and 7 x 100 keeps both of them.",
  },
  {
    n: 3, type: "mc",
    question: "4.6 x 10^2 =",
    choices: ["46", "460", "4.600", "4600"], answer: "460",
    hints: [
      "The exponent tells you how many places the decimal point moves.",
      "Multiplying moves the point to the right: 4.6 -> 46 -> ...",
      "Move it 2 places, not 1 or 3.",
    ],
    wrongFeedback:
      "The exponent 2 moves the decimal point 2 places to the right: 4.6 -> 46 -> 460. The answer 46 moved it only 1 place, and 4600 moved it 3 places.",
  },
  {
    n: 4, type: "short",
    question: "530 / 10^2 = ___",
    answer: "5.3", accept: ["5.30"],
    hints: [
      "Dividing moves the decimal point the other way.",
      "The exponent is 2, so the point moves 2 places to the left.",
      "530 -> 53.0 -> ...",
    ],
    wrongFeedback:
      "530 / 10^2 moves the point 2 places to the left: 530 -> 53 -> 5.3. The answer 53 moved it only 1 place - that would be dividing by 10^1, not 10^2.",
  },
  {
    n: 5, type: "short",
    question: "36 x 10^1 = ___",
    answer: "360", accept: ["360 dollars", "$360"],
    hints: [
      "What does the exponent 1 do to the decimal point?",
      "Multiplying by 10^1 moves the point 1 place to the right.",
      "36 becomes 36.0 shifted one place: three digits, ending in zero.",
    ],
    wrongFeedback:
      "10^1 = 10, and 36 x 10 = 360. The point moves 1 place to the right and a zero fills the ones place. An answer of 46 added 10 instead of multiplying by 10.",
  },
  {
    n: 6, type: "short",
    question: "0.9 x 10^2 = ___",
    answer: "90", accept: ["90 dollars", "$90"],
    hints: [
      "The exponent is 2: move the decimal point 2 places to the right.",
      "0.9 -> 9 -> ...",
      "The second move needs a zero to fill the ones place.",
    ],
    wrongFeedback:
      "Move the point 2 places right: 0.9 -> 9 -> 90. The answer 9 moved it only 1 place; the exponent promises 2 moves, and a zero fills the empty place.",
  },
  {
    n: 7, type: "mc",
    question: "1200 / 10^3 =",
    choices: ["120", "12", "1.2", "0.12"], answer: "1.2",
    hints: [
      "Dividing moves the decimal point to the left.",
      "The exponent is 3, so count 3 moves.",
      "1200 -> 120 -> 12 -> ...",
    ],
    wrongFeedback:
      "The exponent 3 moves the point 3 places to the left: 1200 -> 120 -> 12 -> 1.2. The answer 12 stopped after 2 moves, which would be dividing by 10^2.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jon says: \"5.2 x 10^2 = 52, because you just move the point once.\" Find Jon's mistake: what is 5.2 x 10^2 really?",
    answer: "520", accept: ["520 dollars", "$520"],
    hints: [
      "How many places does the exponent in 10^2 tell you to move the point?",
      "Move the point 2 places to the right, not 1.",
      "5.2 -> 52 -> one more place, with a zero filling the ones place.",
    ],
    wrongFeedback:
      "The exponent 2 means 2 moves: 5.2 -> 52 -> 520, with a zero filling the empty place. Jon's 52 is 5.2 x 10^1 - he read the exponent as one move instead of two.",
  },
  {
    n: 9, type: "short",
    question: "10^4 = ___",
    answer: "10000", accept: ["10,000"],
    hints: [
      "The exponent counts the zeros in the power.",
      "10^4 = 10 x 10 x 10 x 10.",
      "Four factors of 10 give four zeros.",
    ],
    wrongFeedback:
      "10^4 = 10 x 10 x 10 x 10 = 10000, with four zeros matching the exponent 4. An answer of 40 multiplied 10 by 4 instead of multiplying 10 by itself 4 times.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) 3.15 x 10^3 = ___ (b) 4700 / 10^3 = ___",
    answer: "(a) 3150 (b) 4.7", accept: ["3150 and 4.7", "(a) 3150. (b) 4.7"],
    hints: [
      "Both exponents are 3, but (a) multiplies and (b) divides - the point moves in opposite directions.",
      "(a) Move the point 3 places right: 3.15 -> 31.5 -> 315 -> ... (b) Move it 3 places left: 4700 -> 470 -> 47 -> ...",
      "Fill any empty place with a zero.",
    ],
    wrongFeedback:
      "(a) Multiplying by 10^3 moves the point 3 places right: 3.15 x 10^3 = 3150. (b) Dividing by 10^3 moves it 3 places left: 4700 / 10^3 = 4.7. Same exponent, opposite directions - mixing up the direction is the classic error here.",
  },
];
