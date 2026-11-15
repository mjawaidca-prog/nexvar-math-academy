// Lesson USG4U03 L1 - US G4 angle measure is additive (CCSS 4.MD.C.7)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import type { USG4U03LessonData } from "./index";

export const USG4U03L1_GOAL =
  "I can use the fact that angle measure is additive: when an angle is split into non-overlapping parts, the whole angle's measure is the sum of the parts.";

export const USG4U03L1_VOCAB = [
  { term: "Angle measure", def: "the size of an angle's opening, measured in degrees." },
  { term: "Degree", def: "one unit of angle measure. A full turn is 360 degrees." },
  { term: "Non-overlapping parts", def: "parts that share no space. An angle split into non-overlapping parts has measure equal to the sum of the parts." },
  { term: "Straight angle", def: "an angle of 180 degrees - its sides form a straight line." },
];

const ANGLE_130: VisualSpec = {
  kind: "angle",
  degrees: 130,
  label: "130°",
  caption: "The whole angle measures 130 degrees. It is split into two non-overlapping parts that fill it exactly.",
};

const RIGHT_ANGLE: VisualSpec = {
  kind: "angle",
  degrees: 90,
  label: "90°",
  caption: "A right angle measures 90 degrees. It can be split into two non-overlapping parts that add to 90.",
};

const STRAIGHT_ANGLE: VisualSpec = {
  kind: "angle",
  degrees: 180,
  label: "180°",
  caption: "A straight angle measures 180 degrees - a straight line. Its parts add to 180.",
};

export const USG4U03L1_TEACHING: USG4U03LessonData["teaching"] = {
  workedExample:
    "A 130-degree angle is split into two non-overlapping parts: 70 degrees and 60 degrees. Because the parts fill the whole angle with no overlap and no gap, the measures add: 70 + 60 = 130 - the whole angle's measure. This always works; angle measure is ADDITIVE. Two landmarks: a right angle split into 35 and 55 gives 35 + 55 = 90 degrees, and a straight angle split into 110 and 70 gives 110 + 70 = 180 degrees. If you know the whole and one part, you can also work backward: the other part is the whole minus the known part.",
  selfExplanation: {
    prompt: "Why do the parts of a split angle add up to the whole angle?",
    choices: [
      "The parts fill the whole with no overlap",
      "Angles always add to 90",
      "Any two numbers written inside one angle must be added, even when the parts overlap each other or leave a gap in the middle",
    ],
    answer: "The parts fill the whole with no overlap",
  },
  paired:
    "A right angle is split into a 40-degree part and one other part. What is the other part? -> 90 - 40 = 50 degrees",
  faded:
    "\"A straight angle is split into a 95-degree part and one other part. The other part is 180 - 95 = ___ degrees.\" -> 85",
  visuals: {
    workedExample: ANGLE_130,
    paired: RIGHT_ANGLE,
    faded: STRAIGHT_ANGLE,
  },
};

export const USG4U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "An angle is split into two non-overlapping parts of 60 degrees and 30 degrees. What is the measure of the whole angle?",
    answer: "90 degrees", accept: ["90", "90°"],
    hints: ["The parts fill the whole, so add them.", "60 + 30.", "The sum is the whole angle's measure."],
    wrongFeedback: "Add the parts: 60 + 30 = 90 degrees - a right angle.",
    visual: RIGHT_ANGLE,
  },
  {
    n: 2, type: "short",
    question: "Two angles of 45 degrees each are joined with no overlap to make one bigger angle. What is the measure of the bigger angle?",
    answer: "90 degrees", accept: ["90", "90°"],
    hints: ["Joining angles with no overlap adds their measures.", "45 + 45.", "The sum is a familiar landmark angle."],
    wrongFeedback: "45 + 45 = 90 degrees. Joined angles add, just like split angles.",
  },
  {
    n: 3, type: "short",
    question: "A straight angle is split into a 100-degree part and one other part. What is the measure of the other part?",
    answer: "80 degrees", accept: ["80", "80°"],
    hints: ["A straight angle measures 180 degrees.", "Subtract the known part from the whole: 180 - 100.", "That difference is the other part."],
    wrongFeedback: "The whole is 180 degrees, so the other part is 180 - 100 = 80 degrees.",
    visual: STRAIGHT_ANGLE,
  },
  {
    n: 4, type: "short",
    question: "A right angle is split into a 35-degree part and one other part. What is the measure of the other part?",
    answer: "55 degrees", accept: ["55", "55°"],
    hints: ["A right angle measures 90 degrees.", "Subtract: 90 - 35.", "Check by adding your answer to 35 - you should get 90."],
    wrongFeedback: "90 - 35 = 55 degrees. Check: 35 + 55 = 90.",
    visual: RIGHT_ANGLE,
  },
  {
    n: 5, type: "short",
    question: "An angle of 75 degrees is split into a 30-degree part and one other part. What is the measure of the other part?",
    answer: "45 degrees", accept: ["45", "45°"],
    hints: ["The parts add to the whole: part + 30 = 75.", "Subtract the known part from the whole.", "75 - 30 = the other part."],
    wrongFeedback: "75 - 30 = 45 degrees. Check: 30 + 45 = 75.",
  },
  {
    n: 6, type: "mc",
    question: "An angle is split into parts of 25 degrees and 65 degrees. The whole angle measures...",
    choices: ["90 degrees", "40 degrees", "80 degrees", "100 degrees"], answer: "90 degrees",
    hints: ["Add the two parts.", "25 + 65.", "The sum is one of the choices."],
    wrongFeedback: "25 + 65 = 90 degrees. (40 would be the difference, not the sum.)",
  },
  {
    n: 7, type: "short",
    question: "An angle is split into three non-overlapping parts: 20 degrees, 30 degrees and 40 degrees. What is the measure of the whole angle?",
    answer: "90 degrees", accept: ["90", "90°"],
    hints: ["Add all three parts.", "20 + 30 = 50 first, then add 40.", "The total is the whole angle."],
    wrongFeedback: "20 + 30 + 40 = 90 degrees. Any number of non-overlapping parts adds to the whole.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana says a 120-degree angle can be split into parts of 70 degrees and 60 degrees, because both parts are smaller than 120. Find Ana's mistake: if one part is 70 degrees, what must the other part be?",
    answer: "50 degrees", accept: ["50", "50°"],
    hints: [
      "The parts must add to the whole, not just be smaller than it.",
      "Ana's parts add to 70 + 60 = 130 - too much for a 120-degree whole.",
      "The other part is 120 - 70.",
    ],
    wrongFeedback:
      "Parts of a split angle must ADD to the whole: 70 + 60 = 130, which overshoots 120. With one part of 70, the other part must be 120 - 70 = 50 degrees.",
  },
  {
    n: 9, type: "short",
    question: "A straight angle is split into three parts: 90 degrees, 45 degrees and one other part. What is the measure of the other part?",
    answer: "45 degrees", accept: ["45", "45°"],
    hints: ["The three parts add to 180.", "90 + 45 = 135. Subtract from 180.", "180 - 135 = the other part."],
    wrongFeedback: "180 - (90 + 45) = 180 - 135 = 45 degrees.",
    visual: STRAIGHT_ANGLE,
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A right angle is split into a 25-degree part and one other part. What is the measure of the other part?",
    answer: "65 degrees", accept: ["65", "65°"],
    hints: ["A right angle is 90 degrees.", "Subtract the known part: 90 - 25.", "Check by adding your answer to 25."],
    wrongFeedback: "90 - 25 = 65 degrees. Check: 25 + 65 = 90.",
    visual: RIGHT_ANGLE,
  },
];
