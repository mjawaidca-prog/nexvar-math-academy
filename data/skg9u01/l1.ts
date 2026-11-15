// Lesson SKG9U01 L1 - SK G9 SS9.1 circle properties: terminology and the
// chord-bisector property ("perpendicular line segments from the centre of
// a circle to a chord bisect the chord").
import type { PracticeItem } from "../u04";
import type { SKG9U01LessonData } from "./index";

export const SKG9U01L1_GOAL =
  "I can name the parts of a circle - centre, radius, diameter, chord, arc, central angle, inscribed angle and tangent - and use the property that a perpendicular from the centre to a chord bisects the chord.";

export const SKG9U01L1_VOCAB = [
  { term: "Chord", def: "a line segment that joins two points on a circle. A diameter is the special chord that passes through the centre." },
  { term: "Central angle", def: "an angle whose vertex is the centre of the circle. Its sides are radii, and it measures its arc." },
  { term: "Inscribed angle", def: "an angle whose vertex is ON the circle. Its sides are chords." },
  { term: "Tangent", def: "a line that touches a circle at exactly one point, called the point of tangency." },
];

export const SKG9U01L1_TEACHING: SKG9U01LessonData["teaching"] = {
  workedExample:
    "Name the parts first: the centre O; a radius (centre to rim, here 10 cm); the diameter (rim to rim through O, always 2 x radius = 20 cm); a chord (rim to rim, not through O). Now the property: draw a line from the centre PERPENDICULAR (at 90 degrees) to a chord. That line always cuts the chord into two EQUAL parts - it bisects the chord. Example: a chord is 16 cm long, so the perpendicular from O meets it at its midpoint, 8 cm from each end. That builds a right triangle: hypotenuse = radius 10, one leg = half-chord 8, so the distance from the centre to the chord is sqrt(10^2 - 8^2) = sqrt(36) = 6 cm.",
  selfExplanation: {
    prompt: "Why does the perpendicular from the centre land exactly on the chord's midpoint?",
    choices: [
      "Because the chord is always drawn horizontally",
      "The two halves of the chord are mirror images across that perpendicular line, so they must be equal",
      "Because the centre is the biggest point of the circle",
    ],
    answer: "The two halves of the chord are mirror images across that perpendicular line, so they must be equal",
  },
  paired:
    "A chord is 12 cm long. A perpendicular line is drawn from the centre to the chord. How long is each part of the chord? -> 6 cm each - the perpendicular from the centre bisects the chord, and 12 / 2 = 6.",
  faded:
    "A chord is 24 cm long. The perpendicular from the centre splits it into two parts of ___ cm each. If the radius is 13 cm, the distance from the centre to the chord is ___ cm. -> 12; 5",
  visuals: {
    workedExample: {
      kind: "circle",
      centreLabel: "O",
      radius: { label: "r = 10 cm" },
      diameter: { label: "d = 20 cm" },
      caption: "One circle, three named parts: centre O, a radius of 10 cm, and the diameter - twice the radius - straight through the centre.",
    },
    paired: {
      kind: "circle",
      centreLabel: "O",
      chord: { label: "chord = 12 cm" },
      caption: "The figure shows a chord joining two points on the rim, without passing through the centre. The perpendicular from O is not drawn - the paired question describes it meeting the chord at its midpoint, splitting it into two equal parts.",
    },
  },
};

export const SKG9U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A segment joins two points on a circle but does NOT pass through the centre. It is a...",
    choices: ["Diameter", "Chord", "Radius"],
    answer: "Chord",
    hints: [
      "A radius starts at the centre, so this is not a radius.",
      "A diameter must pass through the centre - this segment does not.",
      "Rim to rim, missing the centre: that is a chord.",
    ],
    wrongFeedback:
      "A diameter is the one chord that passes through the centre. A segment joining two points on the circle that misses the centre is a chord (and a radius has the centre as one endpoint).",
  },
  {
    n: 2, type: "short",
    question: "A circle has radius 9 cm. What is its diameter?",
    answer: "18 cm", accept: ["18", "18 centimetres"],
    hints: [
      "The diameter is the radius doubled.",
      "d = 2 x r = 2 x 9.",
      "The diameter is 18 cm.",
    ],
    wrongFeedback:
      "The diameter stretches rim to rim through the centre, so it is two radii: 2 x 9 cm = 18 cm.",
  },
  {
    n: 3, type: "mc",
    question: "The perpendicular line from the centre of a circle to a chord does what to the chord?",
    choices: [
      "Cuts it into two equal parts",
      "Makes it twice as long",
      "Turns it into a diameter",
    ],
    answer: "Cuts it into two equal parts",
    hints: [
      "This is the circle property from the worked example.",
      "'Bisects' means cuts into two equal parts.",
      "The perpendicular from the centre bisects the chord.",
    ],
    wrongFeedback:
      "The property says the perpendicular from the centre BISECTS the chord - it cuts it into two equal parts. It does not change the chord's length or move it.",
  },
  {
    n: 4, type: "short",
    question: "A chord is 14 cm long. A perpendicular line from the centre meets the chord. How long is each part of the chord?",
    answer: "7 cm", accept: ["7", "7 centimetres"],
    hints: [
      "The perpendicular from the centre bisects the chord.",
      "Half of 14.",
      "14 / 2 = 7 cm.",
    ],
    wrongFeedback:
      "The perpendicular from the centre cuts the chord into two equal parts: 14 / 2 = 7 cm each.",
  },
  {
    n: 5, type: "short",
    question: "A circle has radius 15 cm. A chord's half-length (from its midpoint to one end) is 9 cm. How far is the chord from the centre?",
    answer: "12 cm", accept: ["12", "12 centimetres"],
    hints: [
      "Build the right triangle: hypotenuse is the radius, one leg is the half-chord.",
      "Distance = sqrt(15^2 - 9^2) = sqrt(225 - 81).",
      "sqrt(144) = 12 cm.",
    ],
    wrongFeedback:
      "The radius to the chord's end is the hypotenuse: distance = sqrt(15^2 - 9^2) = sqrt(144) = 12 cm. (This is the 9-12-15 triangle.)",
  },
  {
    n: 6, type: "mc",
    question: "Which of these is a tangent to a circle?",
    choices: [
      "A line that touches the circle at exactly one point",
      "A line that cuts across the circle at two points",
      "A segment from the centre to a point on the circle",
    ],
    answer: "A line that touches the circle at exactly one point",
    hints: [
      "Think of a line just grazing the circle as it passes.",
      "Two touching points makes a chord's line, not a tangent.",
      "A tangent touches at exactly one point - the point of tangency.",
    ],
    wrongFeedback:
      "A tangent grazes the circle at exactly one point. A line crossing at two points is a secant (its inside part is a chord), and centre-to-rim is a radius.",
  },
  {
    n: 7, type: "short",
    question: "A perpendicular from the centre of a circle meets a chord exactly at its midpoint. The distance from the midpoint to one end of the chord is 5 cm. How long is the whole chord?",
    answer: "10 cm", accept: ["10", "10 centimetres"],
    hints: [
      "The perpendicular from the centre bisects the chord, so it lands on the midpoint and the two parts are equal.",
      "You are given ONE part: 5 cm. The other part has the same length.",
      "Whole chord = 5 + 5 = 10 cm.",
    ],
    wrongFeedback:
      "The perpendicular from the centre cuts the chord into two equal parts. Each part is 5 cm, so the whole chord is 2 x 5 cm = 10 cm.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia says: 'Every chord of a circle is a diameter.' (a) Is she right? Answer yes or no. (b) A diameter is a chord that passes through which point?",
    answer: "(a) No (b) The centre",
    accept: ["no; the centre", "No - a diameter must pass through the centre", "(a) No (b) Centre"],
    hints: [
      "Most chords miss the centre entirely.",
      "Every diameter IS a chord - but only the chords through one special point are diameters.",
      "(a) No. (b) The centre.",
    ],
    wrongFeedback:
      "Nia has it backwards. Every diameter is a chord, but a chord is a diameter ONLY if it passes through the centre. Most chords do not, so most chords are not diameters.",
  },
  {
    n: 9, type: "short",
    question: "The distance from the centre of a circle to a chord is 8 cm, and the radius is 17 cm. Find the full length of the chord.",
    answer: "30 cm", accept: ["30", "30 centimetres"],
    hints: [
      "First find the half-chord with the right triangle: sqrt(17^2 - 8^2).",
      "sqrt(289 - 64) = sqrt(225) = 15 - that is only HALF the chord.",
      "Double it: the full chord is 2 x 15 = 30 cm.",
    ],
    wrongFeedback:
      "Half-chord = sqrt(17^2 - 8^2) = sqrt(225) = 15 cm (the 8-15-17 triangle). The perpendicular bisects the chord, so the full chord is 2 x 15 = 30 cm.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A chord of length 32 cm is split by the perpendicular from the centre. How long is each part? (b) The radius is 20 cm. How far is the chord from the centre?",
    answer: "(a) 16 cm (b) 12 cm",
    accept: ["16 cm; 12 cm", "16 and 12", "(a) 16 (b) 12"],
    hints: [
      "(a) The perpendicular bisects: halve 32. (b) Right triangle with hypotenuse 20 and leg 16.",
      "(a) 16 cm. (b) sqrt(20^2 - 16^2) = sqrt(400 - 256).",
      "(a) 16 cm. (b) sqrt(144) = 12 cm.",
    ],
    wrongFeedback:
      "Part (a): the perpendicular from the centre bisects the chord, so each part is 32 / 2 = 16 cm. Part (b): distance = sqrt(20^2 - 16^2) = sqrt(144) = 12 cm (the 12-16-20 triangle).",
  },
];
