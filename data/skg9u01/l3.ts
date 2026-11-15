// Lesson SKG9U01 L3 - SK G9 SS9.1 circle properties: "tangents to a circle
// are perpendicular to the radius ending at the point of tangency", plus
// situational problems mixing all four properties (SK indicator: "Solve a
// situational question involving the application of one or more of the
// circle properties"; the medicine-wheel context follows the indicator's
// own First Nations and Métis examples).
import type { PracticeItem } from "../u04";
import type { SKG9U01LessonData } from "./index";

export const SKG9U01L3_GOAL =
  "I can use the tangent property - a tangent is perpendicular to the radius at the point of tangency - and solve situational problems that mix the circle properties.";

export const SKG9U01L3_VOCAB = [
  { term: "Point of tangency", def: "the single point where a tangent line touches a circle." },
  { term: "Perpendicular", def: "meeting at 90 degrees. A tangent is perpendicular to the radius drawn to its point of tangency." },
  { term: "External point", def: "a point outside the circle. A tangent segment runs from an external point to the point of tangency." },
];

export const SKG9U01L3_TEACHING: SKG9U01LessonData["teaching"] = {
  workedExample:
    "A tangent line touches a circle at T. Draw the radius OT. The property: the tangent is PERPENDICULAR to the radius at the point of tangency, so the angle between the radius OT and the tangent line at T is exactly 90 degrees. That right angle is a tool: it builds a right triangle with the radius as one leg, the tangent segment as the other leg, and the line from the centre to the external point as the hypotenuse. Example: radius 5 cm, and an external point P is 13 cm from the centre. Tangent length PT = sqrt(13^2 - 5^2) = sqrt(169 - 25) = sqrt(144) = 12 cm. Whenever a problem gives a tangent, draw the radius to the touching point first - the right angle does the rest.",
  selfExplanation: {
    prompt: "Why can we use the Pythagorean theorem in a tangent problem?",
    choices: [
      "Because every triangle drawn anywhere in a circle is right-angled, no matter where its corners are placed",
      "The tangent meets the radius at 90 degrees, so the triangle has a right angle",
      "Because the tangent segment is always the longest side of the triangle",
    ],
    answer: "The tangent meets the radius at 90 degrees, so the triangle has a right angle",
  },
  paired:
    "A radius is 6 cm. An external point is 10 cm from the centre. Find the length of the tangent segment from the point to the circle. -> 8 cm: sqrt(10^2 - 6^2) = sqrt(64) = 8 (the 6-8-10 triangle).",
  faded:
    "A radius is 9 cm and a tangent segment is 12 cm. The distance from the centre to the external point is ___ cm. -> 15",
  visuals: {
    paired: {
      kind: "circle",
      centreLabel: "O",
      radius: { label: "r = 6 cm" },
      caption: "The figure shows the radius drawn to the point of tangency. The tangent line is not drawn - it touches the circle at the end of this radius and meets the radius at exactly 90 degrees, and that right angle is what makes the tangent triangle work.",
    },
  },
};

export const SKG9U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A tangent touches a circle at point T. The radius drawn to T makes what angle with the tangent line?",
    choices: ["45 degrees", "90 degrees", "180 degrees"],
    answer: "90 degrees",
    hints: [
      "This is the tangent property itself.",
      "Perpendicular means a right angle.",
      "The tangent is perpendicular to the radius at T: 90 degrees.",
    ],
    wrongFeedback:
      "A tangent is always perpendicular to the radius ending at the point of tangency, so the angle is exactly 90 degrees.",
  },
  {
    n: 2, type: "short",
    question: "A circle has radius 8 cm. An external point is 17 cm from the centre. Find the length of the tangent segment from the point to the circle.",
    answer: "15 cm", accept: ["15", "15 centimetres"],
    hints: [
      "Right triangle: hypotenuse 17 (centre to point), one leg 8 (radius).",
      "Tangent = sqrt(17^2 - 8^2) = sqrt(289 - 64).",
      "sqrt(225) = 15 cm.",
    ],
    wrongFeedback:
      "The radius to the point of tangency makes a right angle with the tangent, so tangent = sqrt(17^2 - 8^2) = sqrt(225) = 15 cm (the 8-15-17 triangle).",
  },
  {
    n: 3, type: "short",
    question: "A radius is 20 cm and a tangent segment from an external point is 21 cm. How far is the external point from the centre?",
    answer: "29 cm", accept: ["29", "29 centimetres"],
    hints: [
      "This time the centre-to-point distance is the hypotenuse - and the unknown.",
      "Distance = sqrt(20^2 + 21^2) = sqrt(400 + 441).",
      "sqrt(841) = 29 cm.",
    ],
    wrongFeedback:
      "The distance from the centre to the external point is the hypotenuse of the tangent right triangle: sqrt(20^2 + 21^2) = sqrt(841) = 29 cm (the 20-21-29 triangle).",
  },
  {
    n: 4, type: "mc",
    question: "A medicine wheel is a circle with straight spokes running from the centre straight out to the rim. In circle language, each spoke is best described as a...",
    choices: ["Chord", "Radius", "Tangent"],
    answer: "Radius",
    hints: [
      "Where does a spoke start, and where does it end?",
      "Centre to rim is one named part of a circle.",
      "Centre to rim = radius.",
    ],
    wrongFeedback:
      "Each spoke runs from the centre to the rim, which is exactly a radius. A chord joins two rim points, and a tangent only grazes the circle from outside.",
  },
  {
    n: 5, type: "short",
    question: "A chord is 18 cm long. The perpendicular from the centre meets the chord, and the radius of the circle is 15 cm. How far is the chord from the centre?",
    answer: "12 cm", accept: ["12", "12 centimetres"],
    hints: [
      "The perpendicular bisects the chord first: half of 18 is 9.",
      "Right triangle: hypotenuse 15, leg 9. Distance = sqrt(15^2 - 9^2).",
      "sqrt(144) = 12 cm.",
    ],
    wrongFeedback:
      "Half the chord is 9 cm, then the right triangle gives distance = sqrt(15^2 - 9^2) = sqrt(144) = 12 cm (the 9-12-15 triangle).",
  },
  {
    n: 6, type: "mc",
    question: "An inscribed angle in a semicircle stands on a chord of length 18 cm. That chord is a diameter, so the radius of the circle is...",
    choices: ["36 cm", "9 cm", "18 cm"],
    answer: "9 cm",
    hints: [
      "The chord IS the diameter here. Radius is half the diameter.",
      "18 / 2.",
      "The radius is 9 cm.",
    ],
    wrongFeedback:
      "An angle in a semicircle stands on a diameter, so the diameter is 18 cm and the radius is half of that: 9 cm.",
  },
  {
    n: 7, type: "short",
    question: "A rope stretched straight across a circular rug passes through the centre and measures 2.4 m from rim to rim. What is the radius of the rug?",
    answer: "1.2 m", accept: ["1.2", "1.2 metres"],
    hints: [
      "Rim to rim through the centre is a diameter.",
      "Radius = diameter / 2.",
      "2.4 / 2 = 1.2 m.",
    ],
    wrongFeedback:
      "The rope is a diameter (rim to rim through the centre), so the radius is half of it: 2.4 / 2 = 1.2 m.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student says: 'The tangent line touches the circle at two points, so a tangent is just a very long chord.' (a) Is the student right? Answer yes or no. (b) At exactly how many points does a tangent touch a circle?",
    answer: "(a) No (b) One",
    accept: ["no; one", "No - exactly one point", "(a) No (b) 1"],
    hints: [
      "Recall the definition of a tangent from Lesson 1.",
      "A line crossing at two points is a secant - its inside segment is a chord. A tangent never enters the circle.",
      "(a) No. (b) Exactly one - the point of tangency.",
    ],
    wrongFeedback:
      "The student has mixed up two lines. A line that touches at two points cuts the circle (a secant, with a chord inside). A tangent touches at exactly ONE point - the point of tangency - and stays outside otherwise.",
  },
  {
    n: 9, type: "short",
    question: "From an external point, a tangent segment measures 24 cm. The radius of the circle is 7 cm. Find the distance from the external point to the centre.",
    answer: "25 cm", accept: ["25", "25 centimetres"],
    hints: [
      "The centre-to-point distance is the hypotenuse.",
      "Distance = sqrt(24^2 + 7^2) = sqrt(576 + 49).",
      "sqrt(625) = 25 cm.",
    ],
    wrongFeedback:
      "Distance = sqrt(24^2 + 7^2) = sqrt(625) = 25 cm (the 7-24-25 triangle).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A chord is 30 cm long. The perpendicular from the centre meets it. How long is each half of the chord? (b) An inscribed angle on an arc measures 47 degrees. What is the central angle on the same arc?",
    answer: "(a) 15 cm (b) 94 degrees",
    accept: ["15 cm; 94 degrees", "15 and 94", "(a) 15 (b) 94"],
    hints: [
      "(a) The perpendicular from the centre bisects the chord. (b) The central angle is double the inscribed.",
      "(a) 30 / 2. (b) 2 x 47.",
      "(a) 15 cm. (b) 94 degrees.",
    ],
    wrongFeedback:
      "Part (a): the perpendicular from the centre bisects the chord, so each half is 30 / 2 = 15 cm. Part (b): the central angle is twice the inscribed angle on the same arc: 2 x 47 = 94 degrees.",
  },
];
