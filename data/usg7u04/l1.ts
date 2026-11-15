// Lesson USG7U04 L1 - CCSS 7.G.B.5 (angle pairs; solving equations for unknown angles)
// Coverage note: g4u08-4 touches complementary/supplementary facts inside a
// Grade 4 angle-measure lesson, but no lesson taught vertical angles or solving
// equations for unknown angles (band3-notes.md gap list) - this lesson does.
import type { PracticeItem } from "../u04";
import type { USG7U04LessonData } from "./index";

export const USG7U04L1_GOAL =
  "I can use facts about complementary, supplementary, vertical, and adjacent angles to write and solve simple equations for an unknown angle.";

export const USG7U04L1_VOCAB = [
  { term: "Complementary angles", def: "two angles whose measures sum to 90 degrees - like 40 degrees and 50 degrees." },
  { term: "Supplementary angles", def: "two angles whose measures sum to 180 degrees - like 110 degrees and 70 degrees." },
  { term: "Vertical angles", def: "the angles directly opposite each other when two lines cross. Vertical angles are equal." },
  { term: "Adjacent angles", def: "angles that share a vertex and a side. Adjacent angles on a straight line are supplementary (they sum to 180 degrees)." },
];

const ANGLE_65 = {
  kind: "angle" as const,
  degrees: 65,
  caption: "One angle formed by two crossing lines measures 65 degrees. Its vertical angle is also 65 degrees; each adjacent angle is 180 - 65 = 115 degrees.",
};

export const USG7U04L1_TEACHING: USG7U04LessonData["teaching"] = {
  workedExample:
    "Two straight lines cross, and one of the four angles measures 65 degrees. The angle directly opposite - its VERTICAL angle - is also 65 degrees, because vertical angles are equal. Each ADJACENT angle sits on a straight line with it, so it is SUPPLEMENTARY: 180 - 65 = 115 degrees. Now an equation problem: two complementary angles measure x degrees and (x + 10) degrees. Complementary means the sum is 90: x + (x + 10) = 90 -> 2x + 10 = 90 -> 2x = 80 -> x = 40. The angles are 40 degrees and 50 degrees. Check: 40 + 50 = 90. The method is always: name the relationship (complementary = 90, supplementary = 180, vertical = equal), write the equation, solve it.",
  selfExplanation: {
    prompt: "Two angles are supplementary. One measures 130 degrees. The other measures:",
    choices: ["50 degrees", "130 degrees", "40 degrees"],
    answer: "50 degrees",
  },
  paired:
    "Find the complement and the supplement of a 35-degree angle. -> Complement: 90 - 35 = 55 degrees. Supplement: 180 - 35 = 145 degrees.",
  faded:
    "\"Vertical angles are ___. Adjacent angles on a straight line sum to ___ degrees.\" -> equal; 180",
  visuals: {
    workedExample: ANGLE_65,
  },
};

export const USG7U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two angles are complementary. One measures 28 degrees. Find the other angle.",
    answer: "62 degrees", accept: ["62", "62 deg"],
    hints: [
      "Complementary angles sum to 90 degrees.",
      "Subtract: 90 - 28.",
      "90 - 28 = ?",
    ],
    wrongFeedback: "Complementary angles sum to 90, so the other angle is 90 - 28 = 62 degrees.",
  },
  {
    n: 2, type: "short",
    question: "Two angles are supplementary. One measures 104 degrees. Find the other angle.",
    answer: "76 degrees", accept: ["76", "76 deg"],
    hints: [
      "Supplementary angles sum to 180 degrees.",
      "Subtract: 180 - 104.",
      "180 - 104 = ?",
    ],
    wrongFeedback: "Supplementary angles sum to 180, so the other angle is 180 - 104 = 76 degrees.",
  },
  {
    n: 3, type: "mc",
    question: "When two lines cross, the angle directly opposite a 48-degree angle measures:",
    choices: ["42 degrees", "132 degrees", "48 degrees", "180 degrees"], answer: "48 degrees",
    hints: [
      "The angle directly opposite is a vertical angle.",
      "Vertical angles have a special equality property.",
      "Vertical angles are equal.",
    ],
    wrongFeedback: "The angle directly opposite is the vertical angle, and vertical angles are equal: 48 degrees. (132 degrees is the adjacent, supplementary angle.)",
  },
  {
    n: 4, type: "short",
    question: "Two complementary angles are equal to each other. Find each angle.",
    answer: "45 degrees", accept: ["45", "each is 45 degrees"],
    hints: [
      "Call each angle x. Their sum is 90.",
      "x + x = 90.",
      "2x = 90, so x = ?",
    ],
    wrongFeedback: "x + x = 90 gives 2x = 90, so x = 45. Each angle is 45 degrees.",
  },
  {
    n: 5, type: "short",
    question: "Two supplementary angles differ by 20 degrees. Find the smaller angle.",
    answer: "80 degrees", accept: ["80", "80 deg"],
    hints: [
      "Call the smaller angle x; the larger is x + 20.",
      "x + (x + 20) = 180.",
      "2x = 160, so x = ?",
    ],
    wrongFeedback: "x + (x + 20) = 180 -> 2x = 160 -> x = 80. The smaller angle is 80 degrees (the larger is 100, and 80 + 100 = 180).",
  },
  {
    n: 6, type: "mc",
    question: "Which pair of angles is complementary?",
    choices: ["30 degrees and 60 degrees", "90 degrees and 90 degrees", "45 degrees and 135 degrees", "100 degrees and 80 degrees"],
    answer: "30 degrees and 60 degrees",
    hints: [
      "Complementary pairs sum to exactly 90 degrees.",
      "Add each pair and look for 90.",
      "30 + 60 = ?; the other pairs sum to 180.",
    ],
    wrongFeedback: "Complementary angles sum to 90: 30 + 60 = 90. The other pairs each sum to 180 - they are supplementary pairs.",
  },
  {
    n: 7, type: "short",
    question: "An angle is 4 times its supplement. Find the angle.",
    answer: "144 degrees", accept: ["144", "144 deg"],
    hints: [
      "Call the supplement s. The angle is 4s.",
      "Angle + supplement = 180: 4s + s = 180.",
      "5s = 180 gives s = 36; the angle is 4 x 36.",
    ],
    wrongFeedback: "4s + s = 180 -> 5s = 180 -> s = 36. The angle is 4 x 36 = 144 degrees. (Check: 144 + 36 = 180.)",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Two lines cross. One angle measures 70 degrees. Jake says the angle NEXT to it also measures 70 degrees 'because they are vertical angles.' Find Jake's mistake: what does the adjacent angle really measure?",
    answer: "110 degrees", accept: ["110", "the adjacent angle is 110 degrees"],
    hints: [
      "Is the angle next to it a vertical angle, or an adjacent one?",
      "Adjacent angles on a straight line are supplementary.",
      "Compute 180 - 70.",
    ],
    wrongFeedback:
      "The angle next to the 70-degree angle is ADJACENT, not vertical. Adjacent angles on a straight line are supplementary: 180 - 70 = 110 degrees. Only the angle directly opposite is the vertical angle (also 70).",
  },
  {
    n: 9, type: "short",
    question: "Two adjacent angles on a straight line measure (x + 15) degrees and (2x) degrees. Find x.",
    answer: "55", accept: ["x = 55", "55 degrees"],
    hints: [
      "Adjacent angles on a straight line sum to 180.",
      "(x + 15) + 2x = 180. Combine the x terms.",
      "3x + 15 = 180, so 3x = 165.",
    ],
    wrongFeedback: "(x + 15) + 2x = 180 -> 3x = 165 -> x = 55. (The angles are 70 and 110 degrees, summing to 180.)",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Two complementary angles measure x degrees and (2x) degrees. (a) Find x. (b) Find the larger angle.",
    answer: "(a) 30 (b) 60 degrees", accept: ["30; 60", "(a) x = 30. (b) 60 degrees."],
    hints: [
      "Complementary: the two angles sum to 90.",
      "x + 2x = 90.",
      "3x = 90 gives x; the larger angle is 2x.",
    ],
    wrongFeedback:
      "(a) x + 2x = 90 -> 3x = 90 -> x = 30. (b) The larger angle is 2x = 60 degrees. (Check: 30 + 60 = 90.)",
  },
];
