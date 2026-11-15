// Lesson USG4U03 L2 - US G4 find unknown angles with equations (CCSS 4.MD.C.7)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";
import type { USG4U03LessonData } from "./index";

export const USG4U03L2_GOAL =
  "I can find an unknown angle in a diagram by writing and solving an addition equation, including splits of a right angle and of a straight angle.";

export const USG4U03L2_VOCAB = [
  { term: "Unknown angle", def: "an angle whose measure you must find, often written as x in an equation." },
  { term: "Equation", def: "a number sentence with an equals sign. For a split angle: known part + unknown part = whole angle." },
  { term: "Right angle", def: "an angle of 90 degrees. Two parts that fill a right angle add to 90." },
  { term: "Straight angle", def: "an angle of 180 degrees. Parts that fill a straight angle add to 180." },
];

const ANGLE_120: VisualSpec = {
  kind: "angle",
  degrees: 120,
  label: "120°",
  caption: "The whole angle measures 120 degrees. One part is 45 degrees; the other part is unknown.",
};

const ANGLE_90_SPLIT: VisualSpec = {
  kind: "angle",
  degrees: 90,
  label: "90°",
  caption: "A right angle, 90 degrees, split into a known part and an unknown part x. The parts add to 90.",
};

export const USG4U03L2_TEACHING: USG4U03LessonData["teaching"] = {
  workedExample:
    "A 120-degree angle is split into a 45-degree part and an unknown part x. Step 1 (write the equation): parts add to the whole, so 45 + x = 120. Step 2 (solve): subtract the known part from the whole: x = 120 - 45 = 75. Step 3 (check): 45 + 75 = 120 - the parts rebuild the whole. The same method works on landmarks: for a split of a right angle, the parts add to 90; for a split of a straight angle, the parts add to 180. The equation always says: known part + unknown part = whole.",
  selfExplanation: {
    prompt: "To solve 45 + x = 120, why do you subtract 45 from 120?",
    choices: [
      "The parts must add to the whole",
      "Subtraction is always the first step",
      "120 is the biggest number in the equation, and the biggest number in any angle equation must always be split by subtracting every other number in sight",
    ],
    answer: "The parts must add to the whole",
  },
  paired:
    "A right angle is split into a 30-degree part and an unknown part x. Write and solve the equation. -> 30 + x = 90, so x = 90 - 30 = 60 degrees",
  faded:
    "\"A straight angle is split into a 130-degree part and x: 130 + x = 180, so x = ___ degrees.\" -> 50",
  visuals: {
    workedExample: ANGLE_120,
    paired: ANGLE_90_SPLIT,
  },
};

export const USG4U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right angle is split into a 40-degree part and an unknown part x. Find x.",
    answer: "50 degrees", accept: ["50", "50°", "x = 50"],
    hints: ["Parts of a right angle add to 90: 40 + x = 90.", "Subtract 40 from 90.", "Check: 40 + x should equal 90."],
    wrongFeedback: "40 + x = 90, so x = 90 - 40 = 50 degrees.",
    visual: ANGLE_90_SPLIT,
  },
  {
    n: 2, type: "short",
    question: "An angle of 150 degrees is split into a 70-degree part and an unknown part x. Find x.",
    answer: "80 degrees", accept: ["80", "80°", "x = 80"],
    hints: ["Write the equation: 70 + x = 150.", "Subtract the known part from the whole.", "150 - 70 = x."],
    wrongFeedback: "70 + x = 150, so x = 150 - 70 = 80 degrees.",
  },
  {
    n: 3, type: "short",
    question: "A straight angle is split into an 85-degree part and an unknown part x. Find x.",
    answer: "95 degrees", accept: ["95", "95°", "x = 95"],
    hints: ["A straight angle is 180 degrees: 85 + x = 180.", "Subtract 85 from 180.", "Check: 85 + x should equal 180."],
    wrongFeedback: "85 + x = 180, so x = 180 - 85 = 95 degrees.",
  },
  {
    n: 4, type: "mc",
    question: "A right angle is split into a 55-degree part and an unknown part x. Which equation finds x?",
    choices: ["x = 90 - 55", "x = 90 + 55", "x = 180 - 55", "x = 55 - 90"], answer: "x = 90 - 55",
    hints: ["The whole is a right angle: 90 degrees, not 180.", "The unknown part is the whole minus the known part.", "Whole 90, known part 55."],
    wrongFeedback: "Parts of a right angle add to 90, so the unknown is the whole minus the known part: x = 90 - 55 (which is 35 degrees).",
    visual: ANGLE_90_SPLIT,
  },
  {
    n: 5, type: "short",
    question: "An angle of 160 degrees is split into a 90-degree part and an unknown part x. Find x.",
    answer: "70 degrees", accept: ["70", "70°", "x = 70"],
    hints: ["Write the equation: 90 + x = 160.", "Subtract the known part.", "160 - 90 = x."],
    wrongFeedback: "90 + x = 160, so x = 160 - 90 = 70 degrees.",
  },
  {
    n: 6, type: "short",
    question: "An angle of 110 degrees is split into two EQUAL parts. What is the measure of each part?",
    answer: "55 degrees", accept: ["55", "55°"],
    hints: ["Equal parts means the whole is split in half.", "Divide 110 by 2.", "Check: your answer doubled should be 110."],
    wrongFeedback: "Each part is 110 / 2 = 55 degrees. Check: 55 + 55 = 110.",
  },
  {
    n: 7, type: "short",
    question: "A straight angle is split into three parts: 60 degrees, 70 degrees and an unknown part x. Find x.",
    answer: "50 degrees", accept: ["50", "50°", "x = 50"],
    hints: ["All three parts add to 180.", "First add the known parts: 60 + 70 = 130.", "Subtract from 180."],
    wrongFeedback: "60 + 70 + x = 180, so x = 180 - 130 = 50 degrees.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben solves x + 35 = 90 by adding: x = 90 + 35 = 125. Find Ben's mistake: what is the correct value of x?",
    answer: "55 degrees", accept: ["55", "55°", "x = 55"],
    hints: [
      "Test Ben's answer: does 125 + 35 equal 90?",
      "The parts must add to the whole, 90 - so x must be smaller than 90.",
      "Subtract the known part from the whole instead of adding.",
    ],
    wrongFeedback:
      "Ben added when he should have subtracted: x = 90 - 35 = 55 degrees. His 125 cannot be a part of a 90-degree whole - a part can never be bigger than the whole angle.",
  },
  {
    n: 9, type: "short",
    question: "A door opens through an angle of 135 degrees. It has already opened 60 degrees. How many more degrees must it open to reach 135 degrees in all?",
    answer: "75 degrees", accept: ["75", "75°"],
    hints: ["The opened part plus the remaining part equals the whole: 60 + x = 135.", "Subtract 60 from 135.", "Check by adding."],
    wrongFeedback: "60 + x = 135, so x = 135 - 60 = 75 degrees.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A straight angle is split into three parts: x, 48 degrees and 72 degrees. Find x.",
    answer: "60 degrees", accept: ["60", "60°", "x = 60"],
    hints: ["All three parts add to 180.", "Add the known parts first: 48 + 72 = 120.", "Subtract from 180."],
    wrongFeedback: "x + 48 + 72 = 180, and 48 + 72 = 120, so x = 180 - 120 = 60 degrees.",
  },
];
