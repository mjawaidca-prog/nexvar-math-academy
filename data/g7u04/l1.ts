// Lesson G7U04 L1 - transcribed from curriculum/content/G7U04-L1-adding-integers.md
import type { PracticeItem } from "../u04";

export const G7U04L1_GOAL =
  "I can add any two integers quickly and reliably - including two-digit numbers - by comparing magnitudes: same signs, add the magnitudes and keep the sign; different signs, cancel zero pairs and keep the sign of the bigger magnitude.";

export const G7U04L1_VOCAB = [
  { term: "Integer", def: "a whole number that can be positive, negative, or zero." },
  { term: "Magnitude", def: "a number's distance from zero: the magnitude of -64 and of 64 is 64. Magnitude ignores the sign." },
  { term: "Zero pair", def: "one positive and one negative counter, worth 0 together - still the adding tool underneath every rule." },
  { term: "Sum", def: "the result of an addition." },
];

export const G7U04L1_TEACHING = {
  workedExample:
    "Add -38 + (-17). Step 1: Both addends are negative. On the number line, start at -38; adding a negative moves LEFT 17 more: you end further from zero on the negative side. Step 2: Counters agree: 38 negative counters plus 17 more negative counters is 55 negative counters. Step 3: Strategy: same signs - add the magnitudes (38 + 17 = 55) and keep the shared sign: -38 + (-17) = -55. Say it plainly: when both numbers pull the same way, the distance from zero grows.",
  selfExplanation: {
    prompt: "-38 + (-17) is negative because...",
    choices: [
      "Both addends are negative, so both moves go left, away from zero",
      "Any sum with a number over 30 is negative",
    ],
    answer: "Both addends are negative, so both moves go left, away from zero",
  },
  paired: "-42 + (-18) -> magnitudes 42 + 18 = 60, sign negative: -60",
  faded:
    "\"-57 + (-25): magnitudes 57 + 25 = 82, sign stays ___, so the sum is ___.\" -> negative; -82",
};

export const G7U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Add: -27 + (-14) = ___",
    answer: "-41",
    hints: [
      "Same sign or different signs? Which direction do both moves go?",
      "Start at -27 on the line and move 14 more left.",
      "Both negative: magnitudes add, 27 + 14 = 41, sign stays negative: -41.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Add: 39 + (-52) = ___",
    answer: "-13",
    hints: [
      "Different signs - which magnitude is bigger, 39 or 52, so which sign wins?",
      "Cancel 39 zero pairs; 13 negative counters remain.",
      "52 - 39 = 13, negative side wins: -13.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Add: -46 + 46 = ___",
    choices: ["-92", "92", "0", "-46"], answer: "0",
    hints: [
      "What do we call a pair of numbers like -46 and 46?",
      "Forty-six zero pairs on the mat - what is their total worth?",
      "They are additive inverses, so the sum is 0.",
    ],
    wrongFeedback:
      "-46 and 46 are additive inverses. Every counter pairs into a zero pair, so nothing is left: the sum is 0.",
  },
  {
    n: 4, type: "short",
    question: "Add: -83 + 37 = ___",
    answer: "-46",
    hints: [
      "Compare magnitudes first: 83 vs 37 - which sign will the sum have?",
      "On the line: start at -83, move right 37 - do you reach zero?",
      "83 - 37 = 46, and the negative magnitude was bigger: -46.",
    ],
  },
  {
    n: 5, type: "short",
    question: "It was -14°C at sunrise. The temperature rose 9 degrees by noon. What was the temperature at noon?",
    answer: "-5°C", accept: ["-5"],
    hints: [
      "A rise is a positive move - write the addition.",
      "Start at -14 on the thermometer and move up 9.",
      "-14 + 9 = -5, so the temperature is -5°C - still below zero.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "Add: 67 + (-28) = ___",
    choices: ["-95", "95", "39", "-39"], answer: "39",
    hints: [
      "Different signs: do the magnitudes add or cancel?",
      "Twenty-eight zero pairs cancel; count the positive counters left from 67.",
      "67 - 28 = 39, positive side has more: 39. (Option B adds the magnitudes - that is the same-sign move used in the wrong place.)",
    ],
    wrongFeedback:
      "You added the magnitudes, but these numbers have different signs, so zero pairs cancel first. Subtract the magnitudes and keep the sign of the bigger magnitude.",
  },
  {
    n: 7, type: "short",
    question: "Add: -125 + 90 = ___",
    answer: "-35",
    hints: [
      "Which magnitude is bigger - and by how much?",
      "Start at -125 on the line, move right 90. You pass -100 and -50 without reaching zero.",
      "125 - 90 = 35, negative side wins: -35.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Dana says: \"-48 + 26 = -74, because 48 + 26 = 74 and the bigger number is negative.\" Find Dana's mistake and write the correct sum.",
    answer: "-22",
    hints: [
      "Lay out 48 negative and 26 positive counters. Do all 48 negatives survive?",
      "Each positive cancels one negative - how many negatives are left standing?",
      "48 - 26 = 22 negative counters remain, so the sum is -22, not -74.",
    ],
    wrongFeedback:
      "You added the magnitudes, but these numbers have different signs, so zero pairs cancel first. Subtract the magnitudes and keep the sign of the bigger magnitude.",
  },
  {
    n: 9, type: "short",
    question: "A submarine is at -120 m. It rises 45 m. What is its new position?",
    answer: "-75 m", accept: ["-75"],
    hints: [
      "Rising is a positive move from a negative start - write the addition.",
      "On the vertical line: start at -120, move up 45.",
      "120 - 45 = 75, still below the surface: -75 m.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - different-sign sum, larger numbers",
    question: "Add: -152 + 87 = ___",
    answer: "-65",
    hints: [
      "Compare magnitudes first: 152 vs 87 - which sign will the sum have, before you compute anything?",
      "Cancel 87 zero pairs against 152 negative counters and count what remains.",
      "152 - 87 = 65 negative counters remain: -65.",
    ],
  },
];
