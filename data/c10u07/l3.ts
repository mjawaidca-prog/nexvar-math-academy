// Lesson C10U07 L3 - transcribed from curriculum/content/C10U07-linear-relations-functions.md
import type { PracticeItem } from "../u04";

export const C10U07L3_GOAL =
  "I can calculate the slope of a line or segment from any two points, explain the slopes of horizontal and vertical lines, find another point on a line from its slope, and interpret slope as a rate of change with units.";

export const C10U07L3_VOCAB = [
  { term: "Slope", def: "the number m = rise / run that measures a line's steepness and direction." },
  { term: "Rise", def: "the change in the output (vertical change) between two points: y2 - y1." },
  { term: "Run", def: "the change in the input (horizontal change) between two points: x2 - x1." },
  { term: "Rate of change", def: "slope in context, always stated with units (e.g. 60 dollars per hour)." },
];

export const C10U07L3_TEACHING = {
  workedExample:
    "Find the slope of the line through (2, 3) and (6, 11). Step 1: Rise = change in y = 11 - 3 = 8. Run = change in x = 6 - 2 = 4. Step 2: Slope m = rise / run = 8 / 4 = 2. Step 3: Sanity check the sign - as x increases, y increases, so a positive slope is right. Each step of 1 in x adds 2 to y. Two special cases: through (1, 4) and (6, 4) the rise is 0, so the slope is 0 (a horizontal line). Through (3, 7) and (3, -2) the run is 0, and division by zero is impossible - the slope is undefined (a vertical line). Say it plainly: slope = (change in y) / (change in x), computed in the same order for both.",
  selfExplanation: {
    prompt: "The slope through (0, 5) and (5, 0) must be negative because...",
    choices: [
      "As x increases from 0 to 5, y decreases from 5 to 0 - the line falls",
      "Negative answers are always wrong, so it must be positive",
    ],
    answer: "As x increases from 0 to 5, y decreases from 5 to 0 - the line falls",
  },
  paired:
    "Find the slope through (1, 6) and (4, 15). -> m = (15 - 6) / (4 - 1) = 9 / 3 = 3",
  faded:
    "\"The slope through (2, 1) and (6, 9): rise = ___, run = ___, slope = ___.\" -> rise 8, run 4, slope 2",
};

export const C10U07L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the slope of the line through (1, 2) and (4, 8).",
    answer: "2",
    hints: [
      "Slope is rise / run - find the change in y and the change in x.",
      "Rise = 8 - 2 = 6; run = 4 - 1 = 3.",
      "m = 6 / 3 = 2.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Find the slope of the line through (0, 5) and (5, 0).",
    answer: "-1",
    hints: [
      "As x grows, y shrinks - expect a negative answer.",
      "Rise = 0 - 5 = -5; run = 5 - 0 = 5.",
      "m = -5 / 5 = -1.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which line is the steepest?",
    choices: ["Slope 3", "Slope -4", "Slope 1/2", "Slope -2"],
    answer: "Slope -4",
    hints: [
      "Steepness is about size, not sign - compare absolute values.",
      "|3| = 3, |-4| = 4, |1/2| = 0.5, |-2| = 2.",
      "The largest is 4 -> slope -4 (it falls steeply, but steep is steep).",
    ],
  },
  {
    n: 4, type: "short",
    question: "Find the slope of the line through (3, 7) and (3, -2), or state that it is undefined.",
    answer: "Undefined - the two points share x = 3 (vertical line); run = 0 and division by zero is impossible.",
    accept: ["Undefined", "Slope is undefined"],
    hints: [
      "Compute the run first: 3 - 3.",
      "Run = 0, so rise / run would divide by zero.",
      "Vertical line -> slope undefined.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Find the slope of the line through (1, 4) and (6, 4).",
    answer: "0",
    hints: [
      "Both points have the same y-value - picture the line.",
      "Rise = 4 - 4 = 0; run = 5.",
      "m = 0 / 5 = 0 (horizontal line).",
    ],
  },
  {
    n: 6, type: "short",
    question: "A plumber's cost graph passes through (0 h, $60) and (3 h, $240). Find the slope and explain what it means.",
    answer: "Slope = (240 - 60) / (3 - 0) = 60, i.e. $60 per hour - the labour rate. (The $60 at h = 0 is the call-out fee.)",
    accept: ["$60 per hour", "60 dollars per hour", "60"],
    hints: [
      "Slope here is a rate: dollars divided by hours.",
      "Change in cost = 240 - 60 = 180 dollars over 3 hours.",
      "180 / 3 = $60 per hour.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A line has slope 3/2 and passes through (2, 1). Give another point on the line.",
    answer: "(4, 4)", accept: ["(4, 4)", "Any point (2 + 2k, 1 + 3k), e.g. (4, 4)", "(6, 7)", "(0, -2)"],
    hints: [
      "Slope 3/2 means: run 2, rise 3.",
      "Add run 2 to x: 2 + 2 = 4; add rise 3 to y: 1 + 3 = 4.",
      "(4, 4).",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam computes the slope through (2, 5) and (6, 17) as (6 - 2) / (17 - 5) = 4/12 = 1/3. Find his error and the correct slope.",
    answer: "Sam divided run by rise - he inverted the fraction. Slope is rise / run: (17 - 5) / (6 - 2) = 12 / 4 = 3.",
    accept: ["3", "Sam inverted rise and run; the correct slope is 3"],
    hints: [
      "Check the numerator: slope's top number must be the change in which variable?",
      "Sam put the change in x = 4 on top and the change in y = 12 underneath; slope needs the change in y on top.",
      "Correct slope = 12 / 4 = 3.",
    ],
  },
  {
    n: 9, type: "short",
    question: "A road rises 45 m over a horizontal distance of 750 m. Find the slope as a percent (the road's \"grade\").",
    answer: "6%",
    hints: [
      "Grade = rise / run, then written as a percent.",
      "45 / 750 = 0.06.",
      "0.06 = 6% grade.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Explain why ANY two points on a line give the same slope. Use the line through (0, 1), (2, 5) and (4, 9): compute the slope from the first pair and from the outer pair.",
    answer: "From (0, 1) and (2, 5): (5 - 1) / (2 - 0) = 4 / 2 = 2. From (0, 1) and (4, 9): (9 - 1) / (4 - 0) = 8 / 4 = 2. The slopes agree because a line climbs at a constant rate - doubling the run doubles the rise, so the ratio rise / run never changes.",
    accept: ["Both pairs give slope 2 - rise and run scale together on a straight line", "2 and 2 - the ratio is constant"],
    hints: [
      "Compute both slopes first, then look for why they match.",
      "Pair 1: 4 / 2 = 2. Outer pair: 8 / 4 = 2.",
      "Rise and run scale together on a straight line, so their ratio is constant - any two points give slope 2.",
    ],
  },
];
