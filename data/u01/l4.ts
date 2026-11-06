// Lesson U01 L4 — transcribed from curriculum/content/U01-L4-opposites-and-additive-inverses.md
import type { PracticeItem } from "../u04";
import type { U01LessonData } from "./index";

export const U01L4_GOAL =
  "I can find the additive inverse of any integer - the opposite number that pairs with it to make zero - and I can show the pair with counters and on the number line.";

export const U01L4_VOCAB = [
  { term: "Opposite", def: "two numbers the same distance from zero, on opposite sides: 6 and -6." },
  { term: "Additive inverse", def: "the same idea named by what it DOES: the number you add to a number to get 0. The additive inverse of 6 is -6, because 6 + (-6) = 0." },
  { term: "Zero pair", def: "one positive counter and one negative counter together. A zero pair is worth 0, so adding or removing zero pairs never changes a value." },
];

export const U01L4_TEACHING: U01LessonData["teaching"] = {
  workedExample:
    "Show that 6 and -6 cancel. Step 1: On the line, 6 and -6 are mirror points: same distance from zero, opposite sides. Step 2: With counters: 6 positive counters and 6 negative counters form 6 zero pairs. Every pair is worth 0, so the total is 0. Step 3: As an addition sentence: 6 + (-6) = 0. That is why -6 is called the additive inverse of 6 - it is the number that \"undoes\" 6. Opposites don't just look mirrored - they cancel. Their sum is always 0.",
  selfExplanation: {
    prompt: "The additive inverse of -3 is 3 because...",
    choices: [
      "-3 + 3 = 0 - the pair cancels back to zero",
      "You get the inverse of a number by removing its minus sign",
      "3 is the inverse of every negative number",
    ],
    answer: "-3 + 3 = 0 - the pair cancels back to zero",
  },
  paired: "Find the additive inverse of -11 and write the addition sentence that proves it: 11, because -11 + 11 = 0",
  faded: "\"-7 + ___ = 0, so the additive inverse of -7 is ___.\" -> 7; 7",
  visuals: {
    workedExample: {
      kind: "numberLine", min: -7, max: 7,
      points: [{ value: 6, label: "6" }, { value: -6, label: "−6" }],
      bracket: { from: -6, to: 6, label: "same distance from 0" },
      caption: "Mirror points: 6 and −6 are the same distance from zero, on opposite sides. Together they cancel: 6 + (−6) = 0.",
    },
    paired: {
      kind: "numberLine", min: -12, max: 12, step: 2,
      points: [{ value: -11, label: "−11" }, { value: 11, label: "11" }],
      caption: "The additive inverse of −11 is 11: −11 + 11 = 0.",
    },
  },
};

export const U01L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write the opposite of 14.",
    answer: "-14",
    hints: [
      "Same distance from zero - which side?",
      "Mirror 14 across zero on the line.",
      "The mirror point is -14.",
    ],
    wrongFeedback:
      "Leaving 14 unchanged keeps the same point, not its mirror. An opposite is the same distance from zero on the other side, 14 units to the left, so the opposite of 14 is -14.",
  },
  {
    n: 2, type: "short",
    question: "Write the opposite of -20.",
    answer: "20",
    hints: [
      "-20 sits on the left of zero; its mirror sits where?",
      "Count 20 units from zero on the right side.",
      "The opposite of -20 is 20.",
    ],
    wrongFeedback:
      "Keeping the - sign leaves the number on the same side of zero instead of mirroring it. The mirror of -20 is 20 units to the right of zero, so the opposite of -20 is 20.",
  },
  {
    n: 3, type: "mc",
    question: "Which pair are additive inverses?",
    choices: ["5 and 5", "5 and -5", "-5 and -5", "5 and 0"], answer: "5 and -5",
    hints: [
      "Additive inverses must add to 0 - test each pair quickly.",
      "On the line, inverses are mirror points: one each side of zero, same distance.",
      "Only 5 and -5 are mirror points, and 5 + (-5) = 0.",
    ],
    wrongFeedback:
      "Pairing a number with itself, like 5 and 5, adds to 10, not 0, and both points sit on the same side of zero. Additive inverses are mirror points that cancel: 5 and -5, because 5 + (-5) = 0.",
  },
  {
    n: 4, type: "short",
    question: "-9 + ___ = 0. Fill in the blank.",
    answer: "9",
    hints: [
      "You need the number that cancels -9 - its additive inverse.",
      "On the counter mat, what cancels 9 negative counters?",
      "Nine positive counters: the inverse of -9 is 9.",
    ],
    wrongFeedback:
      "Filling the blank with -9 gives -9 + (-9) = -18, which cancels nothing. On the counter mat, 9 negative counters are cancelled by 9 positive counters, so -9 + 9 = 0 and the blank is 9.",
  },
  {
    n: 5, type: "short",
    question: "You gain 7 points on one turn, then lose 7 points on the next. What is your total change in points?",
    answer: "0 points", accept: ["0"],
    hints: [
      "Write a signed number for the gain and for the loss.",
      "Place both on the line: +7 then back 7 lands where?",
      "The loss is the inverse of the gain, so the total change is 0.",
    ],
    wrongFeedback:
      "Adding 7 and 7 as if both changes moved the same way gives 14, but a loss of 7 is -7, the inverse of +7. The gain and loss cancel: 7 + (-7) = 0 points.",
    visual: {
      kind: "numberLine", min: -8, max: 8,
      points: [{ value: 0, label: "back at 0", tone: "result" }],
      jumps: [{ from: 0, to: 7, label: "+ 7 gain" }, { from: 7, to: 0, label: "− 7 loss" }],
      caption: "Gain 7 points, then lose 7 points: the second jump undoes the first and lands back at 0. The two changes are additive inverses.",
    },
  },
  {
    n: 6, type: "mc",
    question: "What is the additive inverse of -3?",
    choices: ["3", "-3", "0", "1/3"], answer: "3",
    hints: [
      "The inverse must make a sum of 0 when added to -3.",
      "Mirror -3 across zero on the line.",
      "The mirror is 3, and -3 + 3 = 0. (1/3 is a different idea - a reciprocal - and is a trap.)",
    ],
    wrongFeedback:
      "1/3 is the reciprocal of 3 - a multiplication idea. The ADDITIVE inverse answers an addition question: what must I add to -3 to get 0? That is 3.",
  },
  {
    n: 7, type: "short",
    question: "Using counters, +4 and -4 together form how many zero pairs?",
    answer: "4 zero pairs", accept: ["4"],
    hints: [
      "A zero pair uses ONE positive and ONE negative counter.",
      "Match each of the 4 positive counters with a negative partner.",
      "Four positives pair with four negatives: 4 zero pairs.",
    ],
    wrongFeedback:
      "Counting all 8 counters as pairs double-counts: one zero pair uses one positive and one negative counter together. The 4 positive counters each pair with one negative counter, so +4 and -4 form 4 zero pairs.",
    visual: {
      kind: "array", layout: "groups",
      clusters: [{ dots: [{ tone: "a", count: 4 }, { tone: "b", count: 4 }] }],
      caption: "4 positive counters and 4 negative counters. Pair each positive counter with one negative counter — each pair is a zero pair. Count the pairs.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia says: \"The additive inverse of -6 is -6, because the inverse should also be negative.\" Find Nia's mistake and give the correct inverse, with proof.",
    answer: "6", accept: ["The inverse of -6 is 6", "6, because -6 + 6 = 0"],
    hints: [
      "Test Nia's claim: add -6 and her inverse together. Do you get 0?",
      "On the line, the inverse is the MIRROR point - the other side of zero.",
      "The mirror of -6 is 6, and -6 + 6 = 0.",
    ],
    wrongFeedback:
      "An inverse has to CANCEL the number. -6 plus -6 makes -12, which cancels nothing. The inverse of -6 is +6, because -6 + 6 = 0.",
  },
  {
    n: 9, type: "short",
    question: "The temperature rises 9 degrees in the morning, then falls 9 degrees in the evening. Write an addition sentence for the total change, and give the total change.",
    answer: "9 + (-9) = 0; the total change is 0 degrees.", accept: ["9 + (-9) = 0", "0", "0 degrees"],
    hints: [
      "A rise is positive and a fall is negative - write both signed changes.",
      "On the temperature line, +9 up then 9 back down lands at the start.",
      "The two changes are inverses, so they sum to 0.",
    ],
    wrongFeedback:
      "Writing the fall as +9 makes both changes rises and gives 18, but a fall of 9 is -9, the inverse of the +9 rise. On the temperature line +9 up then 9 back down lands at the start: 9 + (-9) = 0, a total change of 0 degrees.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - inverse unknown",
    question: "___ + (-23) = 0. Fill in the blank.",
    answer: "23",
    hints: [
      "The blank must be the additive inverse of -23.",
      "Mirror -23 across zero: same distance, positive side.",
      "23 + (-23) = 0, so the blank is 23.",
    ],
    wrongFeedback:
      "Filling the blank with -23 gives -23 + (-23) = -46, which moves further from zero instead of cancelling. The blank must be the mirror of -23, the same distance on the positive side, so 23 + (-23) = 0 and the blank is 23.",
  },
];
