// Lesson ONMPMU04 L2 - ON MPM2D C3.2: explore the development of the
// cosine law within acute triangles, and its relationship to the
// Pythagorean theorem and the cosine ratio.
import type { PracticeItem } from "../u04";
import type { ONMPMU04LessonData } from "./index";

export const ONMPMU04L2_GOAL =
  "I can state the cosine law, explain why it becomes the Pythagorean theorem when the angle is 90 degrees, and use it to find a side in an acute triangle.";

export const ONMPMU04L2_VOCAB = [
  { term: "Cosine law", def: "c^2 = a^2 + b^2 - 2ab cos C, where C is the angle between sides a and b, and c is the side opposite C." },
  { term: "Included angle", def: "the angle between two given sides. The cosine law finds the side opposite the included angle." },
  { term: "Correction term", def: "the -2ab cos C part of the cosine law. It is what adjusts the Pythagorean theorem for angles that are not 90 degrees; at 90 degrees cos C = 0 and the term vanishes." },
];

export const ONMPMU04L2_TEACHING: ONMPMU04LessonData["teaching"] = {
  workedExample:
    "The cosine law grows out of the Pythagorean theorem. For a triangle with sides a and b meeting at angle C, the side opposite C satisfies c^2 = a^2 + b^2 - 2ab cos C. Example: a = 5, b = 8, C = 60 degrees. cos 60 = 0.5, so c^2 = 25 + 64 - 2(5)(8)(0.5) = 89 - 40 = 49, and c = 7. Now set C = 90 degrees: cos 90 = 0, the correction term disappears, and the law becomes c^2 = a^2 + b^2 - exactly Pythagoras. So the Pythagorean theorem is the special case of the cosine law for a right angle, and the cosine law is the version that keeps working when the angle is acute but not 90 degrees.",
  selfExplanation: {
    prompt: "Why does the cosine law turn into the Pythagorean theorem at C = 90 degrees?",
    choices: [
      "Because cos 90 degrees = 0, so the term -2ab cos C is 0 and only a^2 + b^2 remains",
      "Because at 90 degrees the sides a and b become equal in length to each other",
      "Because the Pythagorean theorem was proved first",
    ],
    answer: "Because cos 90 degrees = 0, so the term -2ab cos C is 0 and only a^2 + b^2 remains",
  },
  paired:
    "Two sides of an acute triangle are 6 and 6 with included angle 60 degrees. Find the third side. -> 6: c^2 = 36 + 36 - 2(6)(6)(0.5) = 72 - 36 = 36, so c = 6 (the triangle is equilateral).",
  faded:
    "Two sides of an acute triangle are 6 and 10 with included angle 70 degrees. c^2 = 36 + 100 - 2(6)(10) cos 70 = 136 - 41.0 = ___, so c is about ___, to the nearest tenth. -> 95.0; 9.7",
  visuals: {
    workedExample: {
      kind: "triangle",
      sides: [7, 5, 8],
      sideLabels: ["c = 7", "a = 5", "b = 8"],
      angleLabels: [null, null, "60 degrees"],
      vertexLabels: ["A", "B", "C"],
      caption: "Acute triangle with sides a = 5 and b = 8 meeting at angle C = 60 degrees. The side opposite the 60-degree angle is c = 7.",
    },
  },
};

export const ONMPMU04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "In the cosine law c^2 = a^2 + b^2 - 2ab cos C, what happens when C = 90 degrees?",
    choices: [
      "It becomes c^2 = a^2 + b^2, the Pythagorean theorem",
      "It becomes c = a + b",
      "It stops working entirely",
    ],
    answer: "It becomes c^2 = a^2 + b^2, the Pythagorean theorem",
    hints: [
      "What is cos 90 degrees?",
      "cos 90 = 0, so the whole correction term -2ab cos C drops out.",
      "Only a^2 + b^2 remains - that is Pythagoras.",
    ],
    wrongFeedback:
      "cos 90 = 0 makes -2ab cos C equal to 0, leaving c^2 = a^2 + b^2: the Pythagorean theorem is the right-angle case of the cosine law.",
  },
  {
    n: 2, type: "short",
    question: "For a = 5, b = 8 and C = 60 degrees, find the value of the correction term 2ab cos C.",
    answer: "40", accept: ["40.0"],
    hints: [
      "cos 60 degrees = 0.5 exactly.",
      "2 x 5 x 8 x 0.5.",
      "The correction term is 40.",
    ],
    wrongFeedback:
      "2ab cos C = 2 x 5 x 8 x 0.5 = 40. (That is why c^2 = 25 + 64 - 40 = 49 in the worked example.)",
  },
  {
    n: 3, type: "short",
    question: "Two sides of an acute triangle are 7 and 12 with included angle 65 degrees. Find the third side, to the nearest tenth.",
    answer: "11.0", accept: ["11", "11.0 units", "about 11.0"],
    hints: [
      "Use c^2 = a^2 + b^2 - 2ab cos C, then take the square root.",
      "c^2 = 49 + 144 - 168 x cos 65 = 193 - 71.0 = 122.0.",
      "c = sqrt(122.0), about 11.0.",
    ],
    wrongFeedback:
      "c^2 = 49 + 144 - 2(7)(12)(0.4226) = 193 - 71.0 = 122.0, so c = sqrt(122.0), about 11.0.",
  },
  {
    n: 4, type: "short",
    question: "Two sides of an acute triangle are 9 and 11 with included angle 40 degrees. Find the third side, to the nearest tenth.",
    answer: "7.1", accept: ["7.1 units", "about 7.1"],
    hints: [
      "c^2 = 81 + 121 - 2(9)(11) cos 40.",
      "cos 40 is about 0.7660, so the correction term is about 151.7 and c^2 is about 50.3.",
      "c = sqrt(50.3), about 7.1.",
    ],
    wrongFeedback:
      "c^2 = 81 + 121 - 198 x 0.7660 = 202 - 151.7 = 50.3, so c = sqrt(50.3), about 7.1. A small included angle means the opposite side is short.",
  },
  {
    n: 5, type: "mc",
    question: "Which formula finds side c, opposite angle C, in an acute triangle with sides a and b around angle C?",
    choices: [
      "c / sin C = a / sin A",
      "c = a + b - C",
      "c^2 = a^2 + b^2 - 2ab cos C",
    ],
    answer: "c^2 = a^2 + b^2 - 2ab cos C",
    hints: [
      "You need the law built for two sides and the included angle.",
      "The first choice is the sine law - it needs a side-angle pair, not an included angle.",
      "The cosine law: c^2 = a^2 + b^2 - 2ab cos C.",
    ],
    wrongFeedback:
      "Two sides with the included angle is cosine-law territory: c^2 = a^2 + b^2 - 2ab cos C. The first choice is the sine law, which works with side-angle pairs.",
  },
  {
    n: 6, type: "short",
    question: "An acute triangle has sides 5 and 7 meeting at an angle, with the side opposite that angle equal to 6. Find the angle, to the nearest tenth of a degree.",
    answer: "57.1 degrees", accept: ["57.1", "57.1°", "about 57.1 degrees"],
    hints: [
      "Rearrange the cosine law: cos C = (a^2 + b^2 - c^2) / (2ab).",
      "cos C = (25 + 49 - 36) / (2 x 5 x 7) = 38 / 70, about 0.5429.",
      "C = cos^-1(0.5429), about 57.1 degrees.",
    ],
    wrongFeedback:
      "cos C = (5^2 + 7^2 - 6^2) / (2 x 5 x 7) = 38 / 70 = 0.5429, so C = cos^-1(0.5429), about 57.1 degrees.",
  },
  {
    n: 7, type: "short",
    question: "Two sides of an acute triangle are 8 and 13 with included angle 55 degrees. Find the third side, to the nearest tenth.",
    answer: "10.7", accept: ["10.7 units", "about 10.7"],
    hints: [
      "c^2 = 64 + 169 - 2(8)(13) cos 55.",
      "cos 55 is about 0.5736; the correction term is about 119.3, so c^2 is about 113.7.",
      "c = sqrt(113.7), about 10.7.",
    ],
    wrongFeedback:
      "c^2 = 64 + 169 - 208 x 0.5736 = 233 - 119.3 = 113.7, so c = sqrt(113.7), about 10.7.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Two sides of an acute triangle are 7 and 9 with included angle 50 degrees. Find the third side, to the nearest tenth.",
    answer: "7.0", accept: ["7", "7.0 units", "about 7.0"],
    hints: [
      "c^2 = 49 + 81 - 2(7)(9) cos 50.",
      "cos 50 is about 0.6428; the correction term is about 81.0, so c^2 is about 49.0.",
      "c = sqrt(49.0) = 7.0.",
    ],
    wrongFeedback:
      "c^2 = 49 + 81 - 126 x 0.6428 = 130 - 81.0 = 49.0, so c = sqrt(49.0) = 7.0.",
  },
  {
    n: 9, type: "short",
    question: "Two sides of an acute triangle are 10 and 12 with included angle 65 degrees. Find the third side, to the nearest tenth.",
    answer: "11.9", accept: ["11.9 units", "about 11.9"],
    hints: [
      "c^2 = 100 + 144 - 2(10)(12) cos 65.",
      "cos 65 is about 0.4226; the correction term is about 101.4, so c^2 is about 142.6.",
      "c = sqrt(142.6), about 11.9.",
    ],
    wrongFeedback:
      "c^2 = 100 + 144 - 240 x 0.4226 = 244 - 101.4 = 142.6, so c = sqrt(142.6), about 11.9.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Ravi says: 'As angle C grows from 40 degrees toward 80 degrees (staying acute), side c gets smaller, because the cosine law subtracts more.' Is he correct?",
    choices: [
      "Yes - a bigger angle always means more is subtracted",
      "No - as C grows, cos C gets smaller, so less is subtracted and c gets larger",
      "Yes - side c is always the shortest side",
    ],
    answer: "No - as C grows, cos C gets smaller, so less is subtracted and c gets larger",
    hints: [
      "Compare cos 40 (about 0.77) with cos 80 (about 0.17). Which subtraction is bigger?",
      "The subtracted term is 2ab cos C. A smaller cos C means a smaller subtraction.",
      "Less subtracted from a^2 + b^2 leaves a larger c^2, so c grows - Ravi has it backwards.",
    ],
    wrongFeedback:
      "cos C falls as C rises through acute angles (0.77 at 40 degrees, 0.17 at 80 degrees), so the term 2ab cos C shrinks, less is subtracted, and c gets LARGER. That matches intuition: a wider angle opens onto a longer opposite side.",
  },
];
