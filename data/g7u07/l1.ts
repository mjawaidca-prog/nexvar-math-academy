// Lesson G7U07 L1 - transcribed from curriculum/content/G7U07-L1-radius-diameter-circumference.md
import type { PracticeItem } from "../u04";
import type { G7U07LessonData } from "./index";

export const G7U07L1_GOAL =
  "I can find a diameter from a radius, and a radius from a diameter.";

export const G7U07L1_VOCAB = [
  { term: "Centre", def: "the point in the exact middle of a circle; every point on the circle is the same distance from it." },
  { term: "Radius", def: "a line segment from the centre to any point on the circle. Its length is also called the radius (r)." },
  { term: "Diameter", def: "a line segment that passes through the centre and touches the circle at both ends (d). A diameter is exactly two radii laid end to end." },
  { term: "Circumference", def: "the distance all the way around the circle (C) - its perimeter." },
];

export const G7U07L1_TEACHING: G7U07LessonData["teaching"] = {
  workedExample:
    "A circle has centre O. A segment from O to the edge measures 6 cm. Step 1: That segment runs from the centre to the circle - it is a radius: r = 6 cm. Step 2: Extend the segment straight through O until it touches the circle on the far side. That full segment is a diameter, and it is made of two radii in a straight line. Step 3: So d = 2 x r = 2 x 6 = 12 cm. Say it plainly: the radius is HALF the diameter; the diameter is DOUBLE the radius. Going r -> d means multiply by 2. Going d -> r means divide by 2.",
  selfExplanation: {
    prompt: "A diameter must...",
    choices: [
      "Pass through the centre and touch the circle at both ends",
      "Start at the centre and end at the circle",
    ],
    answer: "Pass through the centre and touch the circle at both ends",
  },
  paired: "A circle has radius 11 cm. Its diameter? -> 22 cm (2 x 11)",
  faded:
    "\"A circle has diameter 20 cm. Its radius is 20 / ___ = ___ cm\" -> 20 / 2 = 10 cm",
  visuals: {
    workedExample: {
      kind: "circle",
      centreLabel: "O",
      radius: { label: "r = 6 cm" },
      diameter: { label: "d = 12 cm" },
      caption: "The diameter is two radii in a straight line through the centre: d = 2 × 6 = 12 cm.",
    },
    paired: {
      kind: "circle",
      radius: { label: "r = 11 cm" },
      diameter: { label: "d = 22 cm" },
      caption: "Double the radius to get the diameter: 2 × 11 = 22 cm.",
    },
  },
};

export const G7U07L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A circle has radius 9 cm. What is its diameter?",
    answer: "18 cm", accept: ["18"],
    hints: [
      "Going from radius to diameter - multiply or divide by 2?",
      "A diameter is two radii end to end: d = 2 x r.",
      "d = 2 x 9 = 18 cm.",
    ],
    wrongFeedback:
      "Going from radius to diameter means multiply by 2: d = 2 x 9 = 18 cm. A diameter is two radii end to end, so the diameter is always the bigger number.",
  },
  {
    n: 2, type: "short",
    question: "A circle has diameter 26 cm. What is its radius?",
    answer: "13 cm", accept: ["13"],
    hints: [
      "The radius is what fraction of the diameter?",
      "r = d / 2.",
      "r = 26 / 2 = 13 cm.",
    ],
    wrongFeedback:
      "Going from diameter to radius means divide by 2: r = 26 / 2 = 13 cm. The radius is half the diameter, so it is always the smaller number.",
  },
  {
    n: 3, type: "mc",
    question: "A circle has diameter 15 cm. Its radius is:",
    choices: ["30 cm", "7.5 cm", "15 cm", "5 cm"], answer: "7.5 cm",
    hints: [
      "Is the radius longer or shorter than the diameter?",
      "The radius is half the diameter: 15 / 2.",
      "15 / 2 = 7.5 cm - the second choice.",
    ],
    wrongFeedback:
      "The radius is half the diameter: 15 / 2 = 7.5 cm. An answer of 30 cm has doubled the diameter - the radius-to-diameter move run on the wrong starting value.",
  },
  {
    n: 4, type: "short",
    question: "A bicycle wheel has radius 35 cm. What is the wheel's diameter?",
    answer: "70 cm", accept: ["70"],
    hints: [
      "The wheel's radius is given; the diameter is how many radii?",
      "d = 2 x r.",
      "d = 2 x 35 = 70 cm.",
    ],
    wrongFeedback:
      "The diameter is two radii end to end: d = 2 x 35 = 70 cm. Radius to diameter always means multiply by 2.",
  },
  {
    n: 5, type: "short",
    question: "A circle has radius 4.5 cm. What is its diameter?",
    answer: "9 cm", accept: ["9"],
    hints: [
      "Same move as Q1 - radius to diameter.",
      "d = 2 x 4.5.",
      "d = 9 cm.",
    ],
    wrongFeedback:
      "d = 2 x 4.5 = 9 cm. Doubling works the same with decimals - the diameter is exactly twice the radius.",
  },
  {
    n: 6, type: "mc",
    question: "Which statement about a circle is TRUE?",
    choices: [
      "The diameter is half as long as the radius",
      "The circumference is the distance straight across the circle",
      "The diameter passes through the centre and touches the circle at both ends",
      "A radius touches the circle at two points",
    ],
    answer: "The diameter passes through the centre and touches the circle at both ends",
    hints: [
      "Test each statement against the definitions - start with the first: is the diameter the shorter segment?",
      "The diameter is the LONGER segment (two radii); the circumference is the distance AROUND, not across; a radius touches the circle at ONE point.",
      "Only the third statement matches the definition.",
    ],
    wrongFeedback:
      "Test each statement against the definitions: the diameter is the LONGER segment (two radii), the circumference goes AROUND the circle rather than across it, and a radius touches the circle at ONE point. Only the statement about the diameter passing through the centre matches.",
  },
  {
    n: 7, type: "short",
    question: "Circle A has radius 8 cm. Circle B has diameter 15 cm. Which circle has the longer diameter?",
    answer: "Circle A", accept: ["A", "Circle A - its diameter is 16 cm, which beats 15 cm"],
    hints: [
      "You cannot compare a radius with a diameter directly - what must you convert first?",
      "Convert A's radius: d = 2 x 8 = 16 cm.",
      "16 cm > 15 cm, so Circle A's diameter is longer.",
    ],
    wrongFeedback:
      "Convert before you compare: Circle A's diameter is 2 x 8 = 16 cm, which beats Circle B's 15 cm. A radius and a diameter cannot be compared until both are the same kind of measure.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Maya says: \"A circle with radius 12 cm has diameter 6 cm, because to get the diameter you divide the radius by 2.\" What is the correct diameter?",
    answer: "24 cm",
    accept: ["24 cm", "24"],
    hints: [
      "Stand at the centre: is the diameter longer or shorter than the radius?",
      "A diameter is two radii in a line - going r -> d must make the number BIGGER.",
      "d = 2 x 12 = 24 cm.",
    ],
    wrongFeedback:
      "The correct diameter must be BIGGER than the radius: a diameter is two radii end to end, so d = 2 x 12 = 24 cm. An answer smaller than 12 cm has gone in the wrong direction - dividing by 2 is the move for going from diameter TO radius.",
  },
  {
    n: 9, type: "short",
    question: "A round rug has diameter 2 m. About how many metres of trim are needed to go all the way around its edge?",
    answer: "About 6.3 m", accept: ["A little more than 6 m", "6.3 m", "6.3"],
    hints: [
      "Trim around the edge measures which circle length - radius, diameter or circumference?",
      "Circumference is a little more than 3 x d.",
      "3 x 2 = 6, so a little more than 6 m - about 6.3 m of trim.",
    ],
    wrongFeedback:
      "3 x d is only the estimate. The circumference is a little MORE than 3 diameters - the exact multiplier is π ≈ 3.14, so the true trim is 3.14 x 2 ≈ 6.3 m.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - both relationships together",
    question:
      "A circle has radius 7 cm. (a) What is its diameter? (b) Its circumference is closest to: 21 cm, 42 cm or 44 cm?",
    answer: "(a) 14 cm (b) 44 cm",
    accept: ["14 cm; 44 cm", "14 cm and 44 cm", "(a) 14 cm. (b) 44 cm"],
    hints: [
      "Part (a): d = 2 x r. Part (b): C is a little MORE than 3 x d - which choice fits \"a little more than 42\"?",
      "(a) 2 x 7 = 14 cm. (b) 3 x 14 = 42, and C is slightly above that, not equal to it.",
      "(a) 14 cm; (b) 44 cm.",
    ],
    wrongFeedback:
      "Work the parts in order. (a) The diameter is two radii: 2 x 7 = 14 cm. (b) 3 x d = 42 is only the ESTIMATE - the circumference is a little more than that, so 44 cm, not 42 cm. An answer of 42 in (b) has stopped at the estimate.",
    visual: {
      kind: "circle",
      radius: { label: "r = 7 cm" },
      diameter: { label: "d = 14 cm" },
      circumferenceLabel: "C ≈ 44 cm",
      caption: "d = 14 cm, and the trip around the rim is a little more than 3 diameters — about 44 cm.",
    },
  },
];
