// Lesson G7U04 L2 - transcribed from curriculum/content/G7U04-L2-subtracting-integers.md
import type { PracticeItem } from "../u04";
import type { G7U04LessonData } from "./index";

export const G7U04L2_GOAL =
  "I can subtract any integer from any integer: subtracting a positive is adding a negative, and subtracting a negative is adding a positive - and I can show both on the number line and with zero pairs.";

export const G7U04L2_VOCAB = [
  { term: "Difference", def: "the result of a subtraction, a - b. It is a SIGNED number: 3 - 5 = -2. (When a problem asks for the DISTANCE or GAP between two positions, it wants the positive size of a difference - see L4.)" },
  { term: "Additive inverse", def: "the opposite of a number: the value that makes a zero pair with it (the inverse of -6 is 6). Subtracting a number means adding its inverse." },
  { term: "Integer", def: "a whole number that can be positive, negative, or zero." },
];

export const G7U04L2_TEACHING: G7U04LessonData["teaching"] = {
  workedExample:
    "Subtract -14 - (-9). In words: START at -14 (you owe $14, say, or it is -14 degrees of 'cold debt' below zero). You must TAKE AWAY -9 - remove 9 units of owing. Step 1, counters in words: you hold 14 OWE chips. The problem says remove 9 OWE chips. You can - you have them. Cross out 9 OWE chips. Step 2: Count what is left: 5 OWE chips. So -14 - (-9) = -5. Removing owing left you owing LESS - your position moved UP toward zero, even though you 'subtracted'. Step 3, the line agrees: start at -14; removing 9 units of leftward-ness is a move RIGHT of 9: -13, -12, and so on, landing on -5. Step 4, the rewrite agrees: -14 - (-9) = -14 + 9 = -5. Three stories, one answer. THAT is why subtracting a negative adds its opposite: taking away a debt and being given that much money land you in the same place. Now the harder flavour, where you must remove negatives you DON'T have: 6 - (-11). You hold 6 HAVE chips and must remove 11 OWE chips - impossible, until you add zero pairs: drop in 11 HAVE+OWE pairs (worth 0, so 6 is still 6). Now remove the 11 OWE chips. Left standing: 6 + 11 = 17 HAVE chips. 6 - (-11) = 17 - and the rewrite, 6 + 11, says exactly that.",
  selfExplanation: {
    prompt: "-14 - (-9) = -5. The answer is greater than -14 (closer to zero) because...",
    choices: [
      "Subtracting a negative takes away owing - removing a debt moves your position up, here right by 9",
      "Subtraction always moves left, no matter what is subtracted",
      "Because subtracting any number moves the answer closer to zero",
    ],
    answer: "Subtracting a negative takes away owing - removing a debt moves your position up, here right by 9",
  },
  paired: "-26 - 14 -> rewrite: -26 + (-14) = -40 (subtracting a positive is adding a negative: same signs, so the magnitudes add and the sign stays negative)",
  faded:
    "\"-45 - 12 = -45 + (___) = ___\" -> -12; -57",
  visuals: {
    workedExample: {
      kind: "numberLine", min: -16, max: 0, start: -14,
      jumps: [{ from: -14, to: -5, label: "remove −9" }],
      caption: "You hold 14 OWE chips and take away 9 of them: 5 OWE chips remain. −14 − (−9) = −5.",
    },
    paired: {
      kind: "numberLine", min: -45, max: -20, step: 5, start: -26,
      jumps: [{ from: -26, to: -40, label: "− 14 (add −14)" }],
      caption: "Subtracting 14 is adding −14: one leftward move of 14, landing on −40.",
    },
  },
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
    wrongFeedback:
      "Rewrite it first: 24 - 39 = 24 + (-39). On the line, start at 24 and move left 39 - you cross zero and land 15 past it, so 24 - 39 = -15.",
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
    wrongFeedback:
      "Subtracting 8 is adding -8, not cancelling part of -17. Rewrite: -17 - 8 = -17 + (-8) - 17 OWE chips plus 8 more OWE chips is 25 OWE chips, so the difference is -25.",
  },
  {
    n: 3, type: "mc",
    question: "Subtract: 6 - (-11) = ___",
    choices: ["-5", "-17", "17", "5"], answer: "17",
    hints: [
      "Read it aloud first: 'six ... subtract ... negative eleven.' The last minus sign is part of the number's name, not a second instruction.",
      "Counters: 6 positives, add 11 zero pairs, remove the 11 negatives - count what remains.",
      "6 - (-11) = 6 + 11 = 17.",
    ],
    wrongFeedback:
      "The tempting -5 treats this as 6 - 11, but subtracting -11 is not subtracting 11. You hold 6 HAVE chips, add 11 zero pairs, and remove the 11 OWE chips - 17 HAVE chips remain, so 6 - (-11) = 6 + 11 = 17.",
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
      "Only the SECOND number changes when you rewrite a subtraction as an addition. The first number keeps its sign: -29 - (-13) = -29 + 13 = -16.",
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
    wrongFeedback:
      "Warmer means the gap between the two temperatures, and a gap is never negative. Write high minus low: -3 - (-11) = -3 + 11, and counting from -11 up to -3 on the thermometer is 8 hops, so the high was 8 degrees warmer.",
    visual: {
      kind: "numberLine", min: -12, max: -2,
      points: [{ value: -11, label: "low: −11°C" }, { value: -3, label: "high: −3°C" }],
      bracket: { from: -11, to: -3, label: "8 degrees apart" },
      caption: "Distance is always positive: the high was 8 degrees warmer than the low.",
    },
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
    wrongFeedback:
      "The tempting -27 cancels 15 against 42, but subtracting 15 moves further left, not toward zero. Rewrite: -42 - 15 = -42 + (-15) - start at -42 and move 15 more left, so the difference is -57.",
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
    wrongFeedback:
      "Subtracting -48 removes a debt of 48, which moves the value up, not down toward -13. Counters agree: 35 HAVE chips, add 48 zero pairs, remove the 48 OWE chips, and 83 HAVE chips remain, so 35 - (-48) = 35 + 48 = 83.",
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
    wrongFeedback:
      "The gap runs through zero, so both distances from zero count. From -18 up to 0 is 18, and from 0 up to 64 is 64 - or write it as 64 - (-18) = 64 + 18, so the vertical distance is 82 m.",
    visual: {
      kind: "numberLine", orientation: "vertical", min: -20, max: 70, step: 10,
      points: [{ value: 64, label: "hawk: +64 m" }, { value: -18, label: "fish: −18 m" }],
      bracket: { from: -18, to: 64, label: "82 m apart" },
      caption: "64 m above the surface and 18 m below it: 82 m of vertical distance.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - subtracting a negative from a negative",
    question: "Subtract: -48 - (-75) = ___",
    answer: "27", accept: ["+27"],
    hints: [
      "Rewrite the subtraction as an addition. Now compare the distances from zero: which addend is further from zero?",
      "On the line: start at -48 and move right 75 - you pass zero. How far past it do you land?",
      "-48 + 75 = 27.",
    ],
    wrongFeedback:
      "Rewrite first: -48 - (-75) = -48 + 75. On the line, start at -48 and move right 75 - you pass zero and land 27 past it, so -48 - (-75) = 27.",
  },
];
