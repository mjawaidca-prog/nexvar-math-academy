// Lesson G7U05 L5 - transcribed from curriculum/content/G7U05-L5-reading-graphs.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U05L5_GOAL =
  "I can analyze a graph - read values off it, find rates, compare two lines, and draw a conclusion that answers a real question.";

export const G7U05L5_VOCAB = [
  { term: "Rate of change", def: "how much the output changes for each 1 unit of input (e.g. 15 km per hour); on a graph it is the steepness of the line." },
  { term: "Flat segment", def: "a horizontal part of a graph: the output is not changing while the input keeps going (a stopped cyclist, a paused filling)." },
  { term: "Conclusion", def: "a statement that answers the question you were asked, supported by values read from the graph." },
  { term: "Intersection", def: "the point where two graphs cross: both relations have the same output for the same input there." },
];

export const G7U05L5_TEACHING = {
  workedExample:
    "A plant's height is graphed: points (0 weeks, 3 cm), (1, 5), (2, 7), (3, 9), (4, 11). Step 1: Name the quantities: input = weeks, output = height in cm. Never read a graph before naming what each axis measures. Step 2: Starting value: at week 0 the plant is already 3 cm - the graph does not have to start at 0. Step 3: Rate of change: each week adds 2 cm. Rate = 2 cm per week. Step 4: Answer a question FROM the graph: \"When will the plant reach 15 cm?\" Extend the pattern: week 5 -> 13 cm, week 6 -> 15 cm. Conclusion: at week 6.",
  selfExplanation: {
    prompt: "How do you find the rate of change from this graph?",
    choices: [
      "Compare two points: the output grows by 2 cm while the input grows by 1 week",
      "Read the biggest number on the y-axis",
      "Because the tallest point on the graph shows how fast the plant grew",
    ],
    answer: "Compare two points: the output grows by 2 cm while the input grows by 1 week",
  },
  paired: "A puppy's mass graph passes through (0 months, 2 kg), (1, 3), (2, 4), (3, 5). What is the rate of change, and the puppy's mass at 5 months? -> 1 kg per month; 7 kg at 5 months",
  faded:
    "\"A graph passes through (0, 10) and (4, 26). Output grows by ___ per unit of input\" -> 4 ((26 - 10) / 4 = 4)",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 4], yRange: [0, 12],
      xStep: 1, yStep: 2,
      axisLabels: { x: "weeks", y: "height (cm)" },
      lines: [
      { p1: [0, 3], p2: [4, 11], tone: "a" }
      ],
      points: [
      { at: [0, 3], label: "(0, 3)" },
      { at: [1, 5], label: "(1, 5)" },
      { at: [2, 7], label: "(2, 7)" },
      { at: [3, 9], label: "(3, 9)" },
      { at: [4, 11], label: "(4, 11)" }
      ],
      caption:
      "The plant's height graph: weeks across, centimetres up. The line starts at 3 cm — a graph does not have to start at 0 — and climbs 2 cm every week, reaching 15 cm at week 6 when the pattern is extended.",
    } satisfies VisualSpec,
    paired: {
      kind: "graph",
      xRange: [0, 3], yRange: [0, 6],
      xStep: 1, yStep: 1,
      axisLabels: { x: "months", y: "mass (kg)" },
      lines: [
      { p1: [0, 2], p2: [3, 5], tone: "a" }
      ],
      points: [
      { at: [0, 2], label: "(0, 2)" },
      { at: [1, 3], label: "(1, 3)" },
      { at: [2, 4], label: "(2, 4)" },
      { at: [3, 5], label: "(3, 5)" }
      ],
      caption:
      "The puppy's mass graph: (0, 2), (1, 3), (2, 4), (3, 5). The climb is 1 kg per month — the rate of change — so at 5 months the mass is 7 kg.",
    } satisfies VisualSpec,
  },
};

export const G7U05L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A cyclist's distance graph passes through (0 h, 0 km), (1, 15), (2, 30), (3, 45), (4, 45). What happened between hour 3 and hour 4?",
    answer: "The cyclist stopped - the distance stayed at 45 km (a flat segment)",
    accept: ["The cyclist stopped", "Stopped - distance stayed at 45 km", "The cyclist was stopped"],
    visual: {
      kind: "graph",
      xRange: [0, 4], yRange: [0, 45],
      xStep: 1, yStep: 15,
      axisLabels: { x: "time (h)", y: "distance (km)" },
      lines: [
      { p1: [0, 0], p2: [3, 45], tone: "a" },
      { p1: [3, 45], p2: [4, 45], tone: "a" }
      ],
      points: [
      { at: [0, 0] },
      { at: [1, 15] },
      { at: [2, 30] },
      { at: [3, 45] },
      { at: [4, 45] }
      ],
      caption:
      "The cyclist's distance graph, points unlabelled — read the distances off the y-axis. Watch the last two points: time keeps moving across, but the height does not move at all.",
    },
    hints: [
      "Look at the last two points: what changes and what doesn't?",
      "Time moves from 3 to 4, but the distance is 45 km both times.",
      "No change in distance means no movement: the cyclist was stopped.",
    ],
    wrongFeedback:
      "Between hour 3 and hour 4 the time increases but the distance stays at 45 km - a flat segment. No change in distance means the cyclist stopped.",
  },
  {
    n: 2, type: "short",
    question: "Using the same cyclist graph - steady riding at the rate shown by (0, 0), (1, 15), (2, 30), (3, 45) - what distance does the line show at 2.5 hours (before the stop)?",
    answer: "37.5 km", accept: ["37.5"],
    visual: {
      kind: "graph",
      xRange: [0, 3], yRange: [0, 45],
      xStep: 1, yStep: 15,
      axisLabels: { x: "time (h)", y: "distance (km)" },
      lines: [
      { p1: [0, 0], p2: [3, 45], tone: "a" }
      ],
      points: [
      { at: [0, 0] },
      { at: [1, 15] },
      { at: [2, 30] },
      { at: [3, 45] }
      ],
      caption:
      "The cyclist's riding line before the stop, points unlabelled. 2.5 hours sits halfway between two plotted points — its distance is halfway between those points' heights.",
    },
    hints: [
      "2.5 hours is halfway between two known points. Which ones?",
      "Halfway between (2, 30) and (3, 45) - the distance is halfway between 30 and 45.",
      "(30 + 45) / 2 = 37.5 km.",
    ],
    wrongFeedback:
      "2.5 hours is halfway between (2, 30) and (3, 45), so the distance is halfway between 30 and 45: (30 + 45) / 2 = 37.5 km.",
  },
  {
    n: 3, type: "mc",
    question: "A temperature graph falls steadily from (0 h, 12°C) to (6 h, 0°C). What temperature does it show at 3 hours?",
    choices: ["3°C", "6°C", "9°C", "4°C"], answer: "6°C",
    visual: {
      kind: "graph",
      xRange: [0, 6], yRange: [0, 12],
      xStep: 1, yStep: 2,
      axisLabels: { x: "time (h)", y: "temperature (°C)" },
      lines: [
      { p1: [0, 12], p2: [6, 0], tone: "a" }
      ],
      points: [
      { at: [0, 12] },
      { at: [6, 0] }
      ],
      caption:
      "The falling temperature line between its two given endpoints, unlabelled — read both heights off the axis. Hour 3 is halfway across the fall, so its temperature is halfway down it.",
    },
    hints: [
      "Find the rate first: how many degrees does it drop over the whole 6 hours?",
      "It drops 12°C in 6 hours = 2°C per hour. At 3 hours it has dropped 6°C.",
      "12 - 6 = 6°C.",
    ],
    wrongFeedback:
      "The graph drops 12°C in 6 hours - 2°C per hour. At 3 hours it has dropped 6°C, so it shows 12 - 6 = 6°C.",
  },
  {
    n: 4, type: "short",
    question: "A graph of apple prices passes through (0 kg, $0), (3 kg, $12) and (5 kg, $20). What is the price per kilogram?",
    answer: "$4 per kg", accept: ["$4", "4", "4 dollars per kg"],
    visual: {
      kind: "graph",
      xRange: [0, 5], yRange: [0, 20],
      xStep: 1, yStep: 5,
      axisLabels: { x: "apples (kg)", y: "price ($)" },
      lines: [
      { p1: [0, 0], p2: [5, 20], tone: "a" }
      ],
      points: [
      { at: [0, 0] },
      { at: [3, 12] },
      { at: [5, 20] }
      ],
      caption:
      "The apple price line through the origin and its given points, unlabelled — read the prices off the y-axis. A straight line through the origin charges the same price for every kilogram.",
    },
    hints: [
      "The line is straight through the origin, so the unit price is the same at every point. Pick the smallest point.",
      "3 kg cost $12 -> divide by 3.",
      "$4 per kg (check: 5 x 4 = 20).",
    ],
    wrongFeedback:
      "The line is straight through the origin, so the unit price is the same at every point: 3 kg cost $12, so 1 kg costs 12 / 3 = $4. Check: 5 x 4 = 20.",
  },
  {
    n: 5, type: "short",
    question: "Sam's savings graph goes from (0 weeks, $20) to (5 weeks, $70). Jo's goes from (0 weeks, $50) to (5 weeks, $70). Who started with more money, and who saves at the faster rate?",
    answer: "Jo started with more ($50 vs $20); Sam saves faster ($10 per week vs $4 per week)",
    accept: ["Jo started with more; Sam saves faster", "Jo; Sam", "Jo started with more and Sam saves faster"],
    visual: {
      kind: "graph",
      xRange: [0, 5], yRange: [0, 70],
      xStep: 1, yStep: 10,
      axisLabels: { x: "weeks", y: "savings ($)" },
      lines: [
      { p1: [0, 20], p2: [5, 70], tone: "a", label: "Sam" },
      { p1: [0, 50], p2: [5, 70], tone: "b", label: "Jo" }
      ],
      points: [
      { at: [0, 20] },
      { at: [5, 70] },
      { at: [0, 50] }
      ],
      caption:
      "Both savings lines between their given endpoints. 'Started with' is read where weeks = 0; the rate is each line's total climb over the 5 weeks. The steeper line is not the one that started higher.",
    },
    hints: [
      "\"Started with\" means the starting value - read the points where weeks = 0.",
      "Rates: Sam: (70 - 20) / 5 = 10 per week. Jo: (70 - 50) / 5 = 4 per week.",
      "Jo started ahead, but Sam's steeper line caught up by week 5.",
    ],
    wrongFeedback:
      "Starting height and growth rate are different facts. Rate is change per unit of input - compute it before you conclude.",
  },
  {
    n: 6, type: "mc",
    question: "On a distance-time graph, a horizontal (flat) segment means the traveller is:",
    choices: ["Speeding up", "Stopped", "Travelling back toward the start", "Moving at a steady fast speed"], answer: "Stopped",
    hints: [
      "During a flat segment, what happens to the distance as time passes?",
      "The distance does not change at all - time passes, position doesn't.",
      "The traveller is stopped. (Going back would make the line fall; steady speed makes it climb steadily.)",
    ],
    wrongFeedback:
      "Flat means the output is frozen while time passes - stopped. A line going back toward the start would fall.",
  },
  {
    n: 7, type: "short",
    question: "A printer's graph passes through (0 min, 0 pages), (2 min, 30 pages) and (5 min, 75 pages). How many pages does it print in 4 minutes?",
    answer: "60 pages", accept: ["60"],
    visual: {
      kind: "graph",
      xRange: [0, 5], yRange: [0, 75],
      xStep: 1, yStep: 15,
      axisLabels: { x: "time (min)", y: "pages" },
      lines: [
      { p1: [0, 0], p2: [5, 75], tone: "a" }
      ],
      points: [
      { at: [0, 0] },
      { at: [2, 30] },
      { at: [5, 75] }
      ],
      caption:
      "The printer's line and its given points, unlabelled — read the page counts off the y-axis. Find the pages printed per minute first; minute 4 lies on this same line.",
    },
    hints: [
      "Find the printing rate from one clean point.",
      "30 pages in 2 minutes = 15 pages per minute (check: 5 x 15 = 75).",
      "4 x 15 = 60 pages.",
    ],
    wrongFeedback:
      "Find the rate from one clean point: 30 pages in 2 minutes is 15 pages per minute (check: 5 x 15 = 75). In 4 minutes: 4 x 15 = 60 pages.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Leo reads the point (2, 80) on a car's trip graph (hours across, kilometres up) and says: \"After 80 hours, the car went 2 km.\" Find Leo's mistake and state the correct reading.",
    answer: "Leo read the point backwards: after 2 hours, the car had travelled 80 km",
    accept: ["After 2 hours the car went 80 km", "2 hours, 80 km", "At 2 hours, distance = 80 km"],
    visual: {
      kind: "graph",
      xRange: [0, 3], yRange: [0, 80],
      xStep: 1, yStep: 20,
      axisLabels: { x: "time (h)", y: "distance (km)" },
      points: [
      { at: [2, 80], ring: true }
      ],
      caption:
      "The single ringed point Leo read, unlabelled. Read it the ordered-pair way: across first — that number is the hours — then up — that number is the kilometres. Leo attached each number to the wrong axis.",
    },
    hints: [
      "In an ordered pair, which coordinate names the input, and what does the input measure on this graph?",
      "x = 2 is the hours; y = 80 is the kilometres. Leo attached each number to the wrong quantity.",
      "Correct reading: at 2 hours, distance = 80 km.",
    ],
    wrongFeedback:
      "An ordered pair is (input, output) - time first, then distance. Attach each number to its own axis before you say a word.",
  },
  {
    n: 9, type: "short",
    question: "A rain barrel graph passes through (0 h, 10 L), (2 h, 26 L), (4 h, 42 L). How much rain was collected during the 4 hours?",
    answer: "32 L", accept: ["32"],
    visual: {
      kind: "graph",
      xRange: [0, 4], yRange: [0, 50],
      xStep: 1, yStep: 10,
      axisLabels: { x: "time (h)", y: "water (L)" },
      lines: [
      { p1: [0, 10], p2: [4, 42], tone: "a" }
      ],
      points: [
      { at: [0, 10] },
      { at: [2, 26] },
      { at: [4, 42] }
      ],
      caption:
      "The rain barrel's line and points, unlabelled — read all three heights off the y-axis. The barrel did not start empty: the rain collected is the last height minus the first, not the last height itself.",
    },
    hints: [
      "Careful: the barrel did not start empty. How much was in it at hour 0?",
      "It started with 10 L and ended with 42 L. The rain added is the difference.",
      "42 - 10 = 32 L.",
    ],
    wrongFeedback:
      "The graph's last value includes what was there at the start. \"How much was collected?\" asks for the change: end - start.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - a full conclusion from two graphs",
    question: "Plant A's graph passes through (0 weeks, 5 cm), (1, 8), (2, 11), (3, 14). Plant B's passes through (0 weeks, 9 cm), (1, 11), (2, 13), (3, 15). (a) Which plant grows faster? (b) Which is taller at week 3? (c) If both keep growing at these rates, when does Plant A catch up to Plant B?",
    answer: "Plant A; Plant B; week 4",
    accept: ["Plant A; Plant B; week 4", "A faster; B taller at week 3; equal at week 4", "Plant A grows faster, Plant B is taller at week 3, and they meet at week 4", "(a) Plant A grows faster (3 cm per week vs 2 cm per week). (b) Plant B is taller at week 3 (15 cm vs 14 cm). (c) They are equal at week 4 (both 17 cm)"],
    visual: {
      kind: "graph",
      xRange: [0, 3], yRange: [0, 15],
      xStep: 1, yStep: 5,
      axisLabels: { x: "weeks", y: "height (cm)" },
      lines: [
      { p1: [0, 5], p2: [3, 14], tone: "a", label: "Plant A" },
      { p1: [0, 9], p2: [3, 15], tone: "b", label: "Plant B" }
      ],
      points: [
      { at: [0, 5] },
      { at: [1, 8] },
      { at: [2, 11] },
      { at: [3, 14] },
      { at: [0, 9] },
      { at: [1, 11] },
      { at: [2, 13] },
      { at: [3, 15] }
      ],
      caption:
      "Both plants' lines, drawn only through their given points, unlabelled — read the heights off the axis. Compare the weekly climbs for part (a) and the week-3 heights for part (b); for part (c), extend both lines past week 3 in your mind until they meet.",
    },
    hints: [
      "Rates first: how much does each plant gain per week, from consecutive points?",
      "A gains 3 cm/week from a start of 5: heights 5, 8, 11, 14, 17... B gains 2 cm/week from 9: 9, 11, 13, 15, 17... Extend both lists.",
      "A grows faster; B is still taller at week 3 (15 vs 14); the lists meet at week 4, both 17 cm - that is where the graphs intersect.",
    ],
    wrongFeedback:
      "Plant A grows faster: 3 cm per week against Plant B's 2. But faster is not taller yet - at week 3 Plant B is still ahead, 15 cm to 14. Keep extending both: A's heights run 5, 8, 11, 14, 17 and B's run 9, 11, 13, 15, 17, so they meet at week 4, both at 17 cm.",
  },
];
