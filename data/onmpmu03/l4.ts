// Lesson ONMPMU03 L4 - ON MPM2D B2.4: determine the radius of a circle
// with centre (0,0), given its equation; write the equation of a circle
// with centre (0,0), given the radius; and sketch the circle, given the
// equation in the form x^2 + y^2 = r^2.
import type { PracticeItem } from "../u04";
import type { ONMPMU03LessonData } from "./index";

export const ONMPMU03L4_GOAL =
  "I can read the radius from the equation x^2 + y^2 = r^2, write the equation from a given radius, and describe the sketch of the circle.";

export const ONMPMU03L4_VOCAB = [
  { term: "Intercepts of a circle", def: "the points where the circle crosses the axes: (r, 0), (-r, 0), (0, r) and (0, -r) for a circle centred at the origin." },
  { term: "Square root", def: "the positive number that squares to give a value; the radius is the square root of the right side of x^2 + y^2 = r^2." },
  { term: "Sketch", def: "a drawing showing the centre, the radius and the four axis intercepts, with the circle passing through the intercepts." },
];

export const ONMPMU03L4_TEACHING: ONMPMU03LessonData["teaching"] = {
  workedExample:
    "Given x^2 + y^2 = 36, find the radius and sketch the circle. The right side is r^2, so r = sqrt(36) = 6. The circle is centred at (0, 0) with radius 6, so it crosses the axes at (6, 0), (-6, 0), (0, 6) and (0, -6); the sketch is the round curve through those four points. Going the other way: a circle centred at the origin with radius 4 has equation x^2 + y^2 = 16, because r^2 = 4^2 = 16. Reading and writing the equation are the same fact in reverse: the number on the right is always the radius squared.",
  selfExplanation: {
    prompt: "A student says the circle x^2 + y^2 = 36 has radius 36. Why is that wrong?",
    choices: [
      "The number on the right is r^2, so the radius is its square root, 6",
      "Because the radius is always half the number on the right",
      "Because the equation should have been written with 36 on the left",
    ],
    answer: "The number on the right is r^2, so the radius is its square root, 6",
  },
  paired:
    "Find the radius of the circle x^2 + y^2 = 81, and name its x-intercepts. -> r = 9; the x-intercepts are (9, 0) and (-9, 0).",
  faded:
    "Write the equation of the circle centred at the origin with radius 12: x^2 + y^2 = ___. Its y-intercepts are (0, ___) and (0, ___). -> 144; 12; -12",
  visuals: {
    workedExample: {
      kind: "circle",
      centreLabel: "O",
      radius: { label: "r = 6" },
      diameter: { label: "d = 12" },
      caption: "The circle x^2 + y^2 = 36: centre O, radius 6, diameter 12, crossing each axis 6 units from the centre.",
    },
  },
};

export const ONMPMU03L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the radius of the circle x^2 + y^2 = 64.",
    answer: "8", accept: ["8 units"],
    hints: [
      "The right side is r^2. Take its square root.",
      "r = sqrt(64).",
      "r = 8.",
    ],
    wrongFeedback:
      "r^2 = 64, so r = sqrt(64) = 8. The radius is the square root of the number on the right, not the number itself.",
  },
  {
    n: 2, type: "short",
    question: "Write the equation of the circle centred at the origin with radius 3. Give your answer in the form x^2 + y^2 = k.",
    answer: "x^2 + y^2 = 9", accept: ["x2 + y2 = 9", "x^2+y^2=9"],
    hints: [
      "Square the radius to get the right side.",
      "r^2 = 3^2 = 9.",
      "x^2 + y^2 = 9.",
    ],
    wrongFeedback:
      "x^2 + y^2 = r^2 = 3^2 = 9. The equation carries the radius squared.",
  },
  {
    n: 3, type: "mc",
    question: "The circle x^2 + y^2 = 49 crosses the positive x-axis at which point?",
    choices: ["(49, 0)", "(7, 0)", "(0, 7)"],
    answer: "(7, 0)",
    hints: [
      "On the x-axis, y = 0, so x^2 = 49.",
      "The radius is 7, and the circle reaches one radius along each axis.",
      "It crosses the positive x-axis at (7, 0).",
    ],
    wrongFeedback:
      "r = sqrt(49) = 7, so the circle crosses the positive x-axis at (7, 0). (0, 7) is the positive y-intercept, and 49 is r^2, not a coordinate.",
  },
  {
    n: 4, type: "short",
    question: "A circle centred at the origin has diameter 20. Write its equation in the form x^2 + y^2 = k. What is k?",
    answer: "100", accept: ["x^2 + y^2 = 100"],
    hints: [
      "Halve the diameter to get the radius first.",
      "r = 10, so k = r^2 = 10^2.",
      "k = 100.",
    ],
    wrongFeedback:
      "The radius is 20 / 2 = 10, so x^2 + y^2 = 10^2 = 100 and k = 100. Using the diameter in place of the radius is the trap here.",
  },
  {
    n: 5, type: "short",
    question: "Find the radius of the circle x^2 + y^2 = 225.",
    answer: "15", accept: ["15 units"],
    hints: [
      "Take the square root of 225.",
      "15^2 = 225.",
      "r = 15.",
    ],
    wrongFeedback:
      "r = sqrt(225) = 15, since 15^2 = 225.",
  },
  {
    n: 6, type: "mc",
    question: "Which equation describes a circle centred at the origin with radius 11?",
    choices: ["x^2 + y^2 = 11", "x^2 + y^2 = 22", "x^2 + y^2 = 121"],
    answer: "x^2 + y^2 = 121",
    hints: [
      "The right side must be the radius squared.",
      "11^2 = 121.",
      "x^2 + y^2 = 121.",
    ],
    wrongFeedback:
      "The right side is r^2 = 11^2 = 121. Writing 11 forgets to square; 22 doubles instead of squaring.",
  },
  {
    n: 7, type: "short",
    question: "A circular skating rink in Toronto is modelled by x^2 + y^2 = 400, with coordinates in metres. Find the radius of the rink, in metres.",
    answer: "20 m", accept: ["20", "20 metres"],
    hints: [
      "The radius is the square root of the right side.",
      "r = sqrt(400).",
      "r = 20 m.",
    ],
    wrongFeedback:
      "r = sqrt(400) = 20 m. The model number 400 is the radius squared.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find the radius of the circle x^2 + y^2 = 196.",
    answer: "14", accept: ["14 units"],
    hints: [
      "Take the square root of 196.",
      "14^2 = 196.",
      "r = 14.",
    ],
    wrongFeedback:
      "r = sqrt(196) = 14, since 14^2 = 196.",
  },
  {
    n: 9, type: "short",
    question: "The circle x^2 + y^2 = 25 is sketched. Give the y-intercept with the negative y-value, as (x, y).",
    answer: "(0, -5)", accept: ["0, -5", "(0,-5)"],
    hints: [
      "The radius is 5. On the y-axis the circle reaches (0, 5) and (0, -5).",
      "You want the one below the centre.",
      "The intercept is (0, -5).",
    ],
    wrongFeedback:
      "r = sqrt(25) = 5, so the circle meets the y-axis at (0, 5) and (0, -5). The negative one is (0, -5).",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Ethan claims the circle x^2 + y^2 = 50 has radius exactly 7. Is he correct?",
    choices: ["Yes, he is correct", "No - the radius is exactly 25", "No - the radius is sqrt(50), about 7.1"],
    answer: "No - the radius is sqrt(50), about 7.1",
    hints: [
      "The radius is the square root of 50. Is 7^2 equal to 50?",
      "7^2 = 49, not 50, so 7 is close but not exact.",
      "r = sqrt(50), which is about 7.1.",
    ],
    wrongFeedback:
      "r = sqrt(50). Since 7^2 = 49, the radius is a little more than 7: sqrt(50) is about 7.1. Ethan's value is an approximation, not the exact radius.",
  },
];
