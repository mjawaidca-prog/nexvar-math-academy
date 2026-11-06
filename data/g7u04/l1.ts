// Lesson G7U04 L1 - transcribed from curriculum/content/G7U04-L1-adding-integers.md
import type { PracticeItem } from "../u04";
import type { G7U04LessonData } from "./index";

export const G7U04L1_GOAL =
  "I can add any two integers. Same signs: add the parts and keep the sign. Different signs: the bigger part wins.";

export const G7U04L1_VOCAB = [
  { term: "Integer", def: "a whole number that can be positive, negative, or zero." },
  { term: "Magnitude", def: "a number's distance from zero: the magnitude of -64 and of 64 is 64. Magnitude ignores the sign." },
  { term: "Zero pair", def: "one positive and one negative counter, worth 0 together - still the adding tool underneath every rule." },
  { term: "Sum", def: "the result of an addition." },
];

export const G7U04L1_TEACHING: G7U04LessonData["teaching"] = {
  workedExample:
    "Add -38 + (-17). Step 1: Both addends are negative. On the number line, start at -38; adding a negative moves LEFT 17 more: you end further from zero on the negative side. Step 2: Counters agree: 38 negative counters plus 17 more negative counters is 55 negative counters. Step 3: Strategy: same signs - add the magnitudes (38 + 17 = 55) and keep the shared sign: -38 + (-17) = -55. Say it plainly: when both numbers pull the same way, the distance from zero grows.",
  selfExplanation: {
    prompt: "-38 + (-17) is negative because...",
    choices: [
      "Both addends are negative, so both moves go left, away from zero",
      "Because 38 + 17 = 55, and sums over 50 are written negative",
      "Because two negative numbers always make a positive when they are added",
    ],
    answer: "Both addends are negative, so both moves go left, away from zero",
  },
  paired: "-42 + (-18) -> magnitudes 42 + 18 = 60, sign negative: -60",
  faded:
    "\"-57 + (-25): magnitudes 57 + 25 = 82, sign stays ___, so the sum is ___.\" -> negative; -82",
  visuals: {
    workedExample: {
      kind: "numberLine", min: -60, max: 0, start: -38,
      jumps: [{ from: -38, to: -55, label: "+ (−17)" }],
      caption: "Adding a negative moves LEFT. From −38, seventeen more left lands on −55.",
    },
    paired: {
      kind: "numberLine", min: -70, max: 0, start: -42,
      jumps: [{ from: -42, to: -60, label: "+ (−18)" }],
      caption: "Same signs: magnitudes add (42 + 18 = 60), the sign stays negative: −60.",
    },
  },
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
    wrongFeedback:
      "Both addends are negative, so nothing cancels. 27 OWE chips plus 14 more OWE chips is 41 OWE chips standing - no HAVE chips pair with any of them. So -27 + (-14) = -41.",
  },
  {
    n: 2, type: "short",
    question: "Add: 39 + (-52) = ___",
    answer: "-13",
    hints: [
      "Different signs — which addend is further from zero, 39 or 52? After cancelling, that side still has chips left — its sign is the sum's sign.",
      "Cancel 39 zero pairs; 13 negative counters remain.",
      "52 - 39 = 13, and the negative side is further from zero, so the sum is -13.",
    ],
    wrongFeedback:
      "Count the chips first: 39 HAVE chips and 52 OWE chips make 39 zero pairs, leaving 13 OWE chips with no partner. The OWE side started further from zero, so 39 + (-52) = -13.",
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
    wrongFeedback:
      "83 OWE chips and 37 HAVE chips do not add up to 120 - 37 pairs cancel to zero first. 46 OWE chips are left standing, so -83 + 37 = -46.",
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
    wrongFeedback:
      "A rise moves right on the thermometer, not left. Start at -14 and move up 9: you get closer to zero but do not reach it, so -14 + 9 = -5°C.",
    visual: {
      kind: "numberLine", min: -20, max: 0, start: -14,
      jumps: [{ from: -14, to: -5, label: "+ 9" }],
      caption: "A rise of 9 moves right: −14 + 9 = −5°C.",
    },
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
      "Count it before you shortcut it. 67 HAVE chips, 28 OWE chips: pair them up - 28 pairs cancel to zero, and 39 HAVE chips are left standing with no partner. So 67 + (-28) = 39. Now the shortcut makes sense: with different signs you SUBTRACT the distances from zero (67 - 28) because some chips cancel, and the leftover side - the side that started further from zero - gives the sign. Counting first, shortcut second: if they ever disagree, the counting is right.",
  },
  {
    n: 7, type: "short",
    question: "Add: -95 + 40 = ___",
    answer: "-55",
    hints: [
      "Which magnitude is bigger - and by how much?",
      "Start at -95 on the line, move right 40 - you get closer to zero but do not reach it.",
      "95 - 40 = 55, and the negative side is further from zero, so the sum is -55.",
    ],
    wrongFeedback:
      "On the line, start at -95 and move right 40 - that move cancels 40 of the 95, it does not add to it. 55 is still left on the negative side, so -95 + 40 = -55.",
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
      "Count it with counters first. 48 OWE chips, 26 HAVE chips: 26 pairs cancel to zero, and 22 OWE chips are left standing. So -48 + 26 = -22. Dana added the magnitudes (48 + 26 = 74) as if nothing cancelled - that is the same-sign move used in the wrong place. With different signs, some chips always cancel: subtract the distances from zero (48 - 26 = 22) and keep the sign of the side that started further from zero.",
  },
  {
    n: 9, type: "short",
    question: "A submarine is at -120 m. It rises 45 m. What is its new position?",
    answer: "-75 m", accept: ["-75"],
    hints: [
      "Rising is a positive move from a negative start - write the addition.",
      "On the line: start at -120, move right 45.",
      "120 - 45 = 75, still below the surface: -75 m.",
    ],
    wrongFeedback:
      "Rising is a move up toward the surface, not further down. Start at -120 and move up 45: 120 - 45 = 75 still below the surface, so the new position is -75 m.",
    visual: {
      kind: "numberLine", min: -130, max: -60, step: 10, start: -120,
      jumps: [{ from: -120, to: -75, label: "+ 45" }],
      caption: "Rising 45 m from −120 m lands at −75 m.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - different-sign sum",
    question: "Add: -76 + 38 = ___",
    answer: "-38",
    hints: [
      "Compare magnitudes first: 76 vs 38 - which sign will the sum have, before you compute anything?",
      "Cancel 38 zero pairs against 76 negative counters and count what remains.",
      "76 - 38 = 38 negative counters remain: -38.",
    ],
    wrongFeedback:
      "Cancel before you count the answer: 38 HAVE chips pair with 38 of the 76 OWE chips, leaving 38 OWE chips standing. So -76 + 38 = -38.",
  },
];
