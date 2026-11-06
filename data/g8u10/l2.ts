// Lesson G8U10 L2 - transcribed from curriculum/content/G8U10-linear-functions.md
import type { PracticeItem } from "../u04";
import type { G8U10LessonData } from "./index";

export const G8U10L2_GOAL =
  "I can calculate the slope of a line from any two points on it, using m = rise/run = (y2 - y1)/(x2 - x1), and I can read a slope's sign and size: positive climbs, negative falls, zero is flat, and a vertical line's slope is undefined.";

export const G8U10L2_VOCAB = [
  { term: "Slope (m)", def: "the steepness of a line, with magnitude and direction; the rate of change of the function." },
  { term: "Rise", def: "the change in y between two points: y2 - y1." },
  { term: "Run", def: "the change in x between the same two points, in the same order: x2 - x1." },
  { term: "Undefined slope", def: "what a vertical line has: its run is 0, and division by 0 is impossible, so no slope number exists." },
];

export const G8U10L2_TEACHING: G8U10LessonData["teaching"] = {
  workedExample:
    "Find the slope of the line through (1, 2) and (4, 8). Step 1: Rise = change in y = 8 - 2 = 6. Step 2: Run = change in x, in the same order = 4 - 1 = 3. Step 3: Slope m = rise/run = 6/3 = 2. Step 4: Check by reordering: using (4, 8) first, rise = 2 - 8 = -6 and run = 1 - 4 = -3, and (-6)/(-3) = 2 - the same slope. The order of the points does not matter; what matters is that rise and run are subtracted in the same order. Say it plainly: slope 2 means \"up 2 for every 1 across\" - it is the constant difference from L1, now measured between any two points, not just neighbours.",
  selfExplanation: {
    prompt: "Reversing the order of the two points gives the same slope because...",
    choices: [
      "Both the rise and the run flip sign, and (-6)/(-3) = 6/3",
      "Subtraction order never matters anywhere in mathematics",
      "Because reversing the points also reverses the direction of the line",
    ],
    answer: "Both the rise and the run flip sign, and (-6)/(-3) = 6/3",
  },
  paired: "Find the slope through (0, 3) and (2, 9). -> Rise 9 - 3 = 6, run 2 - 0 = 2, slope 6/2 = 3.",
  faded:
    "\"A line with slope 2 passes through (2, 5) and (6, ___). The missing y is\" -> 13 (run 4, so rise 8; 5 + 8 = 13)",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 9],
      xStep: 1,
      yStep: 1,
      lines: [{ p1: [1, 2], p2: [4, 8], tone: "a" }],
      polygons: [{ points: [[1, 2], [4, 2], [4, 8]], tone: "b" }],
      points: [{ at: [1, 2], label: "(1, 2)" }, { at: [4, 8], label: "(4, 8)" }],
      caption: "The line through (1, 2) and (4, 8), with the slope triangle drawn beneath it: run 3 across (from x = 1 to x = 4), then rise 6 up (from y = 2 to y = 8). Slope m = rise / run = 6 / 3 = 2 — up 2 for every 1 across.",
    },
    paired: {
      kind: "graph",
      xRange: [0, 3],
      yRange: [0, 10],
      xStep: 1,
      yStep: 1,
      lines: [{ p1: [0, 3], p2: [2, 9], tone: "a" }],
      polygons: [{ points: [[0, 3], [2, 3], [2, 9]], tone: "b" }],
      points: [{ at: [0, 3], label: "(0, 3)" }, { at: [2, 9], label: "(2, 9)" }],
      caption: "The slope triangle for (0, 3) and (2, 9): run 2 across, rise 6 up. Slope = 6 / 2 = 3. Subtract in the same order — rise from the y-values, run from the x-values.",
    },
  },
};

export const G8U10L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the slope of the line through (0, 1) and (3, 10).",
    answer: "3",
    hints: [
      "Slope = rise over run. Which numbers give the rise?",
      "Rise = 10 - 1 = 9; run = 3 - 0 = 3.",
      "Divide the rise 9 by the run 3.",
    ],
    wrongFeedback:
      "Rise is 10 - 1 = 9 and run is 3 - 0 = 3. Slope is rise divided by run, not run divided by rise.",
    visual: {
      kind: "graph",
      xRange: [0, 4],
      yRange: [0, 11],
      xStep: 1,
      yStep: 1,
      lines: [{ p1: [0, 1], p2: [3, 10], tone: "a" }],
      points: [{ at: [0, 1], label: "(0, 1)" }, { at: [3, 10], label: "(3, 10)" }],
      caption: "The line through the two given points. Read the rise off the y-values and the run off the x-values — slope is rise DIVIDED BY run, not the other way around.",
    },
  },
  {
    n: 2, type: "short",
    question: "Find the slope of the line through (2, 7) and (5, 7).",
    answer: "0",
    hints: [
      "Start with the rise: subtract the y-values.",
      "Rise = 7 - 7 = 0.",
      "A rise of 0 divided by any run gives the same value: 0 / 3.",
    ],
    wrongFeedback:
      "Both points have the same height. What is the rise when the y-values are equal?",
    visual: {
      kind: "graph",
      xRange: [0, 6],
      yRange: [0, 10],
      xStep: 1,
      yStep: 1,
      lines: [{ p1: [2, 7], p2: [5, 7], tone: "a" }],
      points: [{ at: [2, 7], label: "(2, 7)" }, { at: [5, 7], label: "(5, 7)" }],
      caption: "Both points at the same height — the line runs flat. What is the rise when the y-values are equal? A rise of 0 divided by any run gives the slope.",
    },
  },
  {
    n: 3, type: "mc",
    question: "The slope of the line through (1, 5) and (4, 2) is:",
    choices: ["1", "-1", "3", "-3"], answer: "-1",
    hints: [
      "The second point is lower than the first - what does that force the slope's sign to be?",
      "Rise = 2 - 5 = -3; run = 4 - 1 = 3.",
      "Divide -3 by 3 and choose the matching option.",
    ],
    wrongFeedback:
      "Rise = 2 - 5 = -3 (the line falls), run = 4 - 1 = 3. A falling line must have a negative slope - that already removes A and C.",
    visual: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 6],
      xStep: 1,
      yStep: 1,
      lines: [{ p1: [1, 5], p2: [4, 2], tone: "a" }],
      points: [{ at: [1, 5], label: "(1, 5)" }, { at: [4, 2], label: "(4, 2)" }],
      caption: "The line FALLS from (1, 5) to (4, 2) — a falling line must have a negative slope, which already rules out half the options. Rise = 2 − 5; run = 4 − 1; divide.",
    },
  },
  {
    n: 4, type: "short",
    question: "Find the slope of the line through (-1, 4) and (3, -8).",
    answer: "-3",
    hints: [
      "Write both subtractions with the second point first.",
      "Rise = -8 - 4 = -12; run = 3 - (-1) = 4.",
      "Divide -12 by 4.",
    ],
    wrongFeedback:
      "Keep the order consistent: rise = -8 - 4 and run = 3 - (-1) = 4. Subtracting a negative adds.",
    visual: {
      kind: "graph",
      xRange: [-2, 4],
      yRange: [-9, 5],
      xStep: 1,
      yStep: 1,
      lines: [{ p1: [-1, 4], p2: [3, -8], tone: "a" }],
      points: [{ at: [-1, 4], label: "(−1, 4)" }, { at: [3, -8], label: "(3, −8)" }],
      caption: "The line through (−1, 4) and (3, −8), falling steeply across both axes. Keep the subtraction order consistent — rise = −8 − 4, run = 3 − (−1) — and remember that subtracting a negative adds.",
    },
  },
  {
    n: 5, type: "short",
    question: "A hiking trail starts at elevation 300 m (at 0 km) and reaches 380 m at 4 km, climbing steadily. What is the trail's average slope, in metres per kilometre?",
    answer: "20 m per km", accept: ["20", "20 metres per kilometre"],
    hints: [
      "Slope with units is \"change in elevation per change in distance\". What changed, and over what distance?",
      "Elevation changed by 380 - 300 = 80 m over 4 km.",
      "Divide the 80 m change by the 4 km it took.",
    ],
    wrongFeedback:
      "Slope in context is change in elevation divided by change in distance: (380 - 300) over the 4 km.",
    visual: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [280, 400],
      xStep: 1,
      yStep: 20,
      axisLabels: { x: "distance (km)", y: "elevation (m)" },
      lines: [{ p1: [0, 300], p2: [4, 380], tone: "a" }],
      points: [{ at: [0, 300], label: "(0, 300)" }, { at: [4, 380], label: "(4, 380)" }],
      caption: "The trail's climb: from 300 m at the trailhead to 380 m at 4 km. Slope in context is change in elevation divided by change in distance — 80 m of climbing spread over 4 km.",
    },
  },
  {
    n: 6, type: "mc",
    question: "Which slope describes the STEEPEST line?",
    choices: ["2", "-5", "1/2", "0"], answer: "-5",
    hints: [
      "Ignore the signs for a moment - steepness is about size.",
      "The magnitudes are 2, 5, 0.5 and 0.",
      "The largest magnitude belongs to the falling line among the options.",
    ],
    wrongFeedback:
      "Steepness is the size (magnitude) of the slope, ignoring sign. Compare |2|, |-5|, |1/2|, |0|. A slope of -5 falls steeply - falling is still steep.",
  },
  {
    n: 7, type: "short",
    question: "Find the slope of the line through (3, 2) and (3, 9), or state that it is undefined and why.",
    answer: "Undefined - the run is 3 - 3 = 0, and division by 0 is impossible.", accept: ["Undefined", "No slope (undefined)"],
    hints: [
      "Compute the run first: 3 - 3.",
      "The line is vertical because every point on it has x = 3.",
      "Rise is 7 and run is 0; 7 / 0 has no possible answer, which is exactly why this slope gets its special name.",
    ],
    wrongFeedback:
      "Both points share x = 3, so the line is vertical. What is the run, and what goes wrong when you divide by it?",
    visual: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 10],
      xStep: 1,
      yStep: 1,
      lines: [{ p1: [3, 2], p2: [3, 9], tone: "a" }],
      points: [{ at: [3, 2], label: "(3, 2)" }, { at: [3, 9], label: "(3, 9)" }],
      caption: "Both points share x = 3, so the line is vertical. Compute the run first — then ask what goes wrong when you try to divide the rise by it. That impossibility is exactly why this slope has a special name.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Maria finds the slope through (2, 3) and (6, 11) like this: (11 - 3)/(2 - 6) = 8/(-4) = -2. Find her error and give the correct slope.",
    answer: "2", accept: ["Error: she subtracted the x-values in the opposite order from the y-values. Correct: rise 11 - 3 = 8, run 6 - 2 = 4, slope = 2."],
    hints: [
      "Compare the order of subtraction in Maria's top and bottom rows.",
      "Top: 11 - 3 (second point first). Bottom: 2 - 6 (first point first). The orders disagree.",
      "Redo the bottom in the same order as the top: 6 - 2 = 4, then divide 8 by 4.",
    ],
    wrongFeedback:
      "Rise and run must be subtracted in the same order. Mixing orders flips the sign of only one of them, which flips the slope's sign.",
    visual: {
      kind: "graph",
      xRange: [0, 7],
      yRange: [0, 12],
      xStep: 1,
      yStep: 1,
      lines: [{ p1: [2, 3], p2: [6, 11], tone: "a" }],
      points: [{ at: [2, 3], label: "(2, 3)" }, { at: [6, 11], label: "(6, 11)" }],
      caption: "The line through Maria's two points — plainly climbing, so its slope must be positive; her −2 already smells wrong. Compare the order of her subtractions: her top row ran second-point-first, her bottom row first-point-first. Redo both rows in ONE order.",
    },
  },
  {
    n: 9, type: "short",
    question: "Two points on a roof's slanted edge are (0 m, 4 m) and (6 m, 7 m) (horizontal distance, height). Find the slope and say what it means for the roof.",
    answer: "1/2", accept: ["Slope 1/2; the roof rises 0.5 m for every 1 m across.", "0.5"],
    hints: [
      "Treat the points as (distance, height): slope = height change / distance change.",
      "Rise = 7 - 4 = 3 over run = 6 - 0 = 6.",
      "Simplify 3/6, then read it as \"that many metres up per 1 metre across\".",
    ],
    wrongFeedback:
      "Rise = 7 - 4, run = 6 - 0. Then translate the fraction into \"height gained per metre across\".",
    visual: {
      kind: "graph",
      xRange: [0, 7],
      yRange: [0, 8],
      xStep: 1,
      yStep: 1,
      axisLabels: { x: "horizontal distance (m)", y: "height (m)" },
      lines: [{ p1: [0, 4], p2: [6, 7], tone: "a" }],
      points: [{ at: [0, 4], label: "(0, 4)" }, { at: [6, 7], label: "(6, 7)" }],
      caption: "The roof's slanted edge, from (0, 4) to (6, 7): rise 3 over run 6. Simplify the fraction, then read it aloud as 'that many metres up for every 1 metre across'.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A line passes through (0, 10) and (6, 4). (a) Find its slope. (b) The line continues with the same slope; what is y when x = 3?",
    answer: "(a) -1 (b) 7", accept: ["-1; 7", "(a) -1, (b) 7"],
    hints: [
      "(a) Rise and run between the two given points. (b) Where does x = 3 sit between 0 and 6?",
      "(a) Rise = 4 - 10 = -6, run = 6. (b) Halfway across, so y has fallen by half of its total fall.",
      "(a) Divide -6 by 6. (b) The total fall is 6, so halfway the fall is 3, taken from the starting height 10.",
    ],
    wrongFeedback:
      "(a) Rise = 4 - 10 is negative - the line falls. (b) x = 3 is halfway from 0 to 6, so y is halfway from 10 down to 4.",
    visual: {
      kind: "graph",
      xRange: [0, 7],
      yRange: [0, 11],
      xStep: 1,
      yStep: 1,
      lines: [{ p1: [0, 10], p2: [6, 4], tone: "a" }],
      points: [{ at: [0, 10], label: "(0, 10)" }, { at: [6, 4], label: "(6, 4)" }],
      caption: "The falling line through (0, 10) and (6, 4). Part (a): rise = 4 − 10 over run 6. Part (b): x = 3 is halfway across, so y has fallen by half of its total fall — find the midpoint height on the line.",
    },
  },
];
