// Lesson USG7U04 L2 - CCSS 7.G.A.2 (drawing triangles from given conditions;
// noticing when conditions determine one triangle, more than one, or none)
import type { PracticeItem } from "../u04";
import type { USG7U04LessonData } from "./index";

export const USG7U04L2_GOAL =
  "I can decide whether given side lengths or angle measures make exactly one triangle, more than one triangle, or no triangle at all.";

export const USG7U04L2_VOCAB = [
  { term: "Triangle inequality", def: "the two shorter sides of a triangle must add up to MORE than the longest side. If they do not, the sides cannot meet to form a triangle." },
  { term: "Unique triangle", def: "conditions that allow exactly one triangle (up to position): three side lengths that satisfy the triangle inequality always give a unique triangle." },
  { term: "Angle sum", def: "the three angles of any triangle sum to exactly 180 degrees. Conditions whose angles do not sum to 180 make no triangle." },
  { term: "Similar triangles", def: "triangles with the same angles but possibly different sizes. Three angle measures (AAA) determine a shape, not a size - so they allow many triangles." },
];

export const USG7U04L2_TEACHING: USG7U04LessonData["teaching"] = {
  workedExample:
    "Three questions decide every case. (1) CAN the sides meet? Sides 3, 4, 5: the two shorter sides sum to 3 + 4 = 7, which is more than 5 - they form a triangle, and three side lengths always give EXACTLY ONE triangle (the sides lock the shape). (2) Sides 2, 3, 6: 2 + 3 = 5, which is NOT more than 6 - the short sides cannot reach each other, so NO triangle exists. This is the triangle inequality. (3) What about angles? Angles 50, 60, 70 sum to 180, so triangles exist - but AAA fixes only the shape, not the size: a tiny triangle and a huge one both have those angles, so MORE THAN ONE triangle is possible (they are similar). If angles sum to anything other than 180, no triangle exists.",
  selfExplanation: {
    prompt: "Sides of length 5, 5, and 9: do they form a triangle?",
    choices: ["No - the short sides cannot reach", "Yes - exactly one triangle", "Yes - but many different triangles"],
    answer: "Yes - exactly one triangle",
  },
  paired:
    "Sides 4, 4, 9: do they form a triangle? -> 4 + 4 = 8, which is not more than 9 - NO triangle.",
  faded:
    "\"For sides 6, 8, 13: 6 + 8 = ___ which is ___ than 13, so a triangle ___ (can/cannot) be formed.\" -> 14; more; can",
};

export const USG7U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Can sides of length 7 cm, 10 cm, and 16 cm form a triangle? Answer yes or no.",
    answer: "Yes", accept: ["yes"],
    hints: [
      "Add the two shorter sides.",
      "7 + 10 = 17. Compare with the longest side, 16.",
      "The triangle inequality needs the sum to be MORE than the longest side.",
    ],
    wrongFeedback: "7 + 10 = 17, which is more than 16, so the sides do form a triangle: Yes.",
  },
  {
    n: 2, type: "short",
    question: "Can sides of length 4 cm, 5 cm, and 10 cm form a triangle? Answer yes or no.",
    answer: "No", accept: ["no"],
    hints: [
      "Add the two shorter sides.",
      "4 + 5 = 9. Compare with 10.",
      "Is 9 more than 10?",
    ],
    wrongFeedback: "4 + 5 = 9, which is not more than 10, so the short sides cannot meet: No triangle.",
  },
  {
    n: 3, type: "mc",
    question: "A triangle has two angles of 40 degrees and 55 degrees, and no side lengths are given. How many different triangles fit these conditions?",
    choices: [
      "Exactly one",
      "More than one - the same angles at many sizes",
      "None - the conditions are impossible",
      "Exactly two",
    ],
    answer: "More than one - the same angles at many sizes",
    hints: [
      "Angles alone fix the shape but not the size.",
      "Could you draw a small one and a large one with the same angles?",
      "AAA gives similar triangles at any scale.",
    ],
    wrongFeedback: "Angles alone (AAA) fix only the shape: the triangle can be drawn at any size, so more than one triangle fits. (The third angle would be 85 degrees.)",
  },
  {
    n: 4, type: "short",
    question: "A triangle has angles of 35 degrees and 65 degrees. Find the third angle.",
    answer: "80 degrees", accept: ["80", "80 deg"],
    hints: [
      "The three angles of a triangle sum to 180 degrees.",
      "Add the two known angles, then subtract from 180.",
      "180 - 35 - 65 = ?",
    ],
    wrongFeedback: "180 - 35 - 65 = 80. The third angle is 80 degrees.",
  },
  {
    n: 5, type: "mc",
    question: "Sides of length 9, 12, and 15 determine:",
    choices: [
      "No triangle",
      "Exactly one triangle",
      "More than one triangle",
      "A triangle only if the angles are also given",
    ],
    answer: "Exactly one triangle",
    hints: [
      "First check: do the two shorter sides beat the longest? 9 + 12 vs 15.",
      "Three valid side lengths lock the shape completely.",
      "SSS always gives one fixed shape.",
    ],
    wrongFeedback: "9 + 12 = 21 > 15, so a triangle exists, and three side lengths (SSS) always determine exactly one triangle.",
  },
  {
    n: 6, type: "short",
    question: "Two sides of a triangle are 6 cm and 9 cm. The third side must be SHORTER than what length? (Give the boundary number in cm.)",
    answer: "15 cm", accept: ["15", "less than 15 cm", "shorter than 15 cm"],
    hints: [
      "The third side must be less than the sum of the other two.",
      "Add 6 + 9.",
      "The third side must be under that sum.",
    ],
    wrongFeedback: "By the triangle inequality the third side must be shorter than 6 + 9 = 15 cm. (At exactly 15 the 'triangle' collapses flat.)",
  },
  {
    n: 7, type: "short",
    question: "Can a triangle have angles of 90 degrees, 60 degrees, and 40 degrees? Answer yes or no.",
    answer: "No", accept: ["no"],
    hints: [
      "Add the three angles.",
      "90 + 60 + 40 = 190.",
      "A triangle's angles must sum to exactly 180.",
    ],
    wrongFeedback: "90 + 60 + 40 = 190, not 180, so no such triangle exists: No.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia says sides of 3 cm, 5 cm, and 8 cm form a triangle 'because 3 + 5 = 8, and equal is close enough.' Find Mia's mistake: (a) Do sides of 3 cm, 5 cm, and 8 cm form a triangle? Answer yes or no. (b) What is the greatest whole-number length, in cm, that the longest side could have so that sides of 3 cm, 5 cm, and that length DO form a triangle?",
    answer: "(a) No (b) 7 cm",
    accept: ["no; 7 cm", "(a) no. (b) 7 cm", "no; 7"],
    hints: [
      "The triangle inequality is strict: the two short sides together must be MORE than the longest side.",
      "3 + 5 = 8 - equal is not more, so for (a) the sticks lie flat in a single line.",
      "For (b): you need 3 + 5 > longest side, so the longest side must be less than 8 cm.",
    ],
    wrongFeedback:
      "(a) No triangle: 3 + 5 = 8 is not more than 8, so the two short sides lie exactly along the long side - a flat line, not a triangle. (b) The longest side must be less than 3 + 5 = 8 cm, so the greatest whole-number length is 7 cm.",
  },
  {
    n: 9, type: "short",
    question: "Can sides of length 8 cm, 8 cm, and 15 cm form a triangle? Answer yes or no.",
    answer: "Yes", accept: ["yes"],
    hints: [
      "Add the two shorter sides - here both are 8.",
      "8 + 8 = 16. Compare with 15.",
      "Is 16 more than 15?",
    ],
    wrongFeedback: "8 + 8 = 16, which is more than 15, so the sides form a triangle: Yes (an isosceles one).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Can sides of 5 cm, 5 cm, and 12 cm form a triangle? (b) Can sides of 5 cm, 5 cm, and 9 cm form a triangle - and if so, exactly one or more than one?",
    answer: "(a) No (b) Exactly one", accept: ["no; exactly one", "(a) No. (b) Yes - exactly one."],
    hints: [
      "For (a): 5 + 5 = 10. Compare with 12.",
      "For (b): 5 + 5 = 10. Compare with 9.",
      "Three side lengths that work always give exactly one triangle.",
    ],
    wrongFeedback:
      "(a) 5 + 5 = 10 is not more than 12: No triangle. (b) 5 + 5 = 10 > 9, so a triangle exists, and SSS gives exactly one.",
  },
];
