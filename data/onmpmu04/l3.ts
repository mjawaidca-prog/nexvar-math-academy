// Lesson ONMPMU04 L3 - ON MPM2D C3.3/C3.4: determine the measures of
// sides and angles in acute triangles, using the sine law and the cosine
// law, and solve problems involving the measures of sides and angles in
// acute triangles.
import type { PracticeItem } from "../u04";
import type { ONMPMU04LessonData } from "./index";

export const ONMPMU04L3_GOAL =
  "I can choose between the sine law and the cosine law, solve an acute triangle completely, and apply both laws to real problems.";

export const ONMPMU04L3_VOCAB = [
  { term: "Solve a triangle", def: "to find all three side lengths and all three angle measures from the given information." },
  { term: "Side-angle pair", def: "a side and its opposite angle, both known. The sine law needs one complete pair to start." },
  { term: "Angle sum", def: "the angles of a triangle add to 180 degrees, so two known angles always give the third." },
];

export const ONMPMU04L3_TEACHING: ONMPMU04LessonData["teaching"] = {
  workedExample:
    "Solve the acute triangle with A = 48 degrees, B = 67 degrees and a = 13.5. Step 1 - angle sum: C = 180 - 48 - 67 = 65 degrees. Step 2 - the known pair is a with A, so use the sine law: b = a sin B / sin A = 13.5 x sin 67 / sin 48 = 13.5 x 0.9205 / 0.7431, about 16.7. Step 3 - same law again: c = 13.5 x sin 65 / sin 48 = 13.5 x 0.9063 / 0.7431, about 16.5. The triangle is solved: angles 48, 67, 65 degrees and sides 13.5, 16.7, 16.5. The plan works because a complete side-angle pair unlocks the sine law, and the angle sum supplies whichever angle is missing.",
  selfExplanation: {
    prompt: "Why did the worked example start with the angle sum before using the sine law?",
    choices: [
      "Because the sine law cannot be used at all until every angle of the triangle has been found first",
      "Because finding C first means both remaining sides can be found from the one known pair, with no extra unknowns",
      "Because angle C is always the largest angle",
    ],
    answer: "Because finding C first means both remaining sides can be found from the one known pair, with no extra unknowns",
  },
  paired:
    "In an acute triangle, A = 52 degrees, B = 71 degrees, a = 19. Find C, then side b. -> C = 57 degrees; b = 19 x sin 71 / sin 52 = 19 x 0.9455 / 0.7880, about 22.8.",
  faded:
    "In an acute triangle, two sides are 9.5 and 12.4 with included angle 57 degrees. There is no side-angle pair, so use the ___ law: c = sqrt(9.5^2 + 12.4^2 - 2 x 9.5 x 12.4 x cos 57) = ___, to the nearest tenth. -> cosine; 10.8",
  visuals: {
    workedExample: {
      kind: "triangle",
      angles: [48, 67, 65],
      sideLabels: ["c = 16.5", "a = 13.5", "b = 16.7"],
      angleLabels: ["48 degrees", "67 degrees", "65 degrees"],
      vertexLabels: ["A", "B", "C"],
      caption: "The solved acute triangle: angles A = 48 degrees, B = 67 degrees, C = 65 degrees, with sides a = 13.5, b = 16.7 and c = 16.5, each opposite its matching angle.",
    },
  },
};

export const ONMPMU04L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In an acute triangle, A = 52 degrees and B = 71 degrees. Find angle C, in degrees.",
    answer: "57 degrees", accept: ["57", "57°"],
    hints: [
      "The three angles of a triangle add to 180 degrees.",
      "C = 180 - 52 - 71.",
      "C = 57 degrees.",
    ],
    wrongFeedback:
      "C = 180 - 52 - 71 = 57 degrees, by the angle sum of a triangle.",
  },
  {
    n: 2, type: "short",
    question: "In an acute triangle, A = 55 degrees, a = 17 and B = 68 degrees. Find side b, to the nearest tenth.",
    answer: "19.2", accept: ["19.2 units", "about 19.2"],
    hints: [
      "The pair a-A is complete, so the sine law applies: b = a sin B / sin A.",
      "b = 17 x sin 68 / sin 55 = 17 x 0.9272 / 0.8192.",
      "b is about 19.2.",
    ],
    wrongFeedback:
      "b = 17 x sin 68 / sin 55 = 17 x 0.9272 / 0.8192 = 19.24, about 19.2.",
  },
  {
    n: 3, type: "short",
    question: "In an acute triangle, two sides are 8.5 and 11.6 with included angle 62 degrees. Find the third side, to the nearest tenth.",
    answer: "10.7", accept: ["10.7 units", "about 10.7"],
    hints: [
      "Two sides and the included angle, with no complete pair: this is the cosine law.",
      "c^2 = 72.25 + 134.56 - 197.2 x cos 62 = 206.81 - 92.6 = 114.2.",
      "c = sqrt(114.2), about 10.7.",
    ],
    wrongFeedback:
      "c^2 = 8.5^2 + 11.6^2 - 2(8.5)(11.6) cos 62 = 206.81 - 92.6 = 114.2, so c = sqrt(114.2), about 10.7.",
  },
  {
    n: 4, type: "short",
    question: "In an acute triangle, A = 43 degrees, a = 15.2 and b = 11.6. Find angle B, to the nearest tenth of a degree.",
    answer: "31.4 degrees", accept: ["31.4", "31.4°", "about 31.4 degrees"],
    hints: [
      "Use the sine law for sin B: sin B = b sin A / a.",
      "sin B = 11.6 x sin 43 / 15.2 = 11.6 x 0.6820 / 15.2, about 0.5205.",
      "B = sin^-1(0.5205), about 31.4 degrees.",
    ],
    wrongFeedback:
      "sin B = 11.6 x sin 43 / 15.2 = 0.5205, so B = sin^-1(0.5205), about 31.4 degrees.",
  },
  {
    n: 5, type: "short",
    question: "An acute triangle has sides 7.4 and 10.2 meeting at an angle, and the side opposite that angle is 8.6. Find the angle, to the nearest tenth of a degree.",
    answer: "55.8 degrees", accept: ["55.8", "55.8°", "about 55.8 degrees"],
    hints: [
      "All three sides are known: rearrange the cosine law for cos of the angle.",
      "cos = (7.4^2 + 10.2^2 - 8.6^2) / (2 x 7.4 x 10.2) = 84.84 / 150.96, about 0.5620.",
      "The angle is cos^-1(0.5620), about 55.8 degrees.",
    ],
    wrongFeedback:
      "cos = (54.76 + 104.04 - 73.96) / 150.96 = 84.84 / 150.96 = 0.5620, so the angle is cos^-1(0.5620), about 55.8 degrees.",
  },
  {
    n: 6, type: "mc",
    question: "You are given two sides of an acute triangle and the angle between them, and must find the third side. Which law do you use first?",
    choices: ["The sine law", "The cosine law", "The angle sum"],
    answer: "The cosine law",
    hints: [
      "Is there a complete side-angle pair? The given angle is between the sides, not opposite one of them.",
      "Without a complete pair, the sine law has two unknowns in every ratio.",
      "Two sides plus the included angle is exactly the cosine law's setup.",
    ],
    wrongFeedback:
      "The given angle is included, so no side is paired with its opposite angle and the sine law cannot start. The cosine law is built for two sides and the included angle.",
  },
  {
    n: 7, type: "short",
    question: "Surveyors near Kingston measure a baseline of 60 m. From its two ends, the angles to a marker across a river are 57 degrees and 68 degrees. Find the distance from the 57-degree end of the baseline to the marker, to the nearest tenth of a metre.",
    answer: "67.9 m", accept: ["67.9", "67.9 metres", "about 67.9 m"],
    hints: [
      "First find the third angle of the triangle: 180 - 57 - 68 = 55 degrees, opposite the 60 m baseline.",
      "The wanted distance is opposite the 68-degree angle: use the sine law with the baseline pair.",
      "Distance = 60 x sin 68 / sin 55 = 60 x 0.9272 / 0.8192, about 67.9 m.",
    ],
    wrongFeedback:
      "The third angle is 55 degrees, opposite the 60 m baseline. The distance from the 57-degree end is opposite the 68-degree angle: 60 x sin 68 / sin 55 = 67.91, about 67.9 m.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Two boats leave the same dock in Tobermory. One travels 6.2 km, the other 8.4 km, and the angle between their straight paths is 73 degrees. How far apart are the boats, to the nearest tenth of a kilometre?",
    answer: "8.9 km", accept: ["8.9", "8.9 kilometres", "about 8.9 km"],
    hints: [
      "The two paths and the distance between the boats form a triangle with an included angle of 73 degrees.",
      "Use the cosine law: d^2 = 6.2^2 + 8.4^2 - 2(6.2)(8.4) cos 73.",
      "d^2 = 109.00 - 30.5 = 78.5, so d is about 8.9 km.",
    ],
    wrongFeedback:
      "d^2 = 38.44 + 70.56 - 104.16 x 0.2924 = 109.00 - 30.5 = 78.5, so d = sqrt(78.5), about 8.9 km.",
  },
  {
    n: 9, type: "short",
    question: "In an acute triangle, A = 47 degrees, B = 63 degrees and c = 28 (side c is opposite angle C). Find side a, to the nearest tenth.",
    answer: "21.8", accept: ["21.8 units", "about 21.8"],
    hints: [
      "Angle C is missing: C = 180 - 47 - 63 = 70 degrees. Now c and C form a complete pair.",
      "a = c sin A / sin C = 28 x sin 47 / sin 70.",
      "a = 28 x 0.7314 / 0.9397, about 21.8.",
    ],
    wrongFeedback:
      "C = 70 degrees, completing the pair with c = 28. Then a = 28 x sin 47 / sin 70 = 21.79, about 21.8.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "In an acute triangle, A = 38 degrees and a = 7.5, and B = 72 degrees. (a) Find angle C, in degrees. (b) Find side b, to the nearest tenth.",
    answer: "(a) 70 degrees (b) 11.6",
    accept: ["70 degrees; 11.6", "(a) 70 (b) 11.6", "70 and 11.6"],
    hints: [
      "(a) Angle sum: C = 180 - 38 - 72. (b) Sine law with the pair a-A.",
      "(a) C = 70 degrees. (b) b = 7.5 x sin 72 / sin 38 = 7.5 x 0.9511 / 0.6157.",
      "(a) 70 degrees. (b) b is about 11.6.",
    ],
    wrongFeedback:
      "(a) C = 180 - 38 - 72 = 70 degrees. (b) b = 7.5 x sin 72 / sin 38 = 7.5 x 0.9511 / 0.6157 = 11.59, about 11.6.",
  },
];
