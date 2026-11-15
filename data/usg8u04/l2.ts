// Lesson USG8U04 L2 - CCSS 8.F.B.5 (describing qualitatively the functional
// relationship shown by a graph; sketching a graph for a described situation)
import type { PracticeItem } from "../u04";
import type { USG8U04LessonData } from "./index";

export const USG8U04L2_GOAL =
  "I can describe a graph in words - where a quantity increases, decreases, or stays constant, and whether it changes linearly or nonlinearly - and sketch a graph for a described situation.";

export const USG8U04L2_VOCAB = [
  { term: "Increasing", def: "the graph rises as you read left to right: the quantity grows over time - like distance from camp while hiking away." },
  { term: "Decreasing", def: "the graph falls as you read left to right: the quantity shrinks - like the height of a draining tank." },
  { term: "Constant", def: "the graph is flat (horizontal): the quantity is not changing - like distance from camp while resting." },
  { term: "Linear vs nonlinear (graph)", def: "a straight segment means a constant RATE of change; a curved segment means the rate itself is changing (speeding up or slowing down)." },
];

const HIKE = {
  kind: "graph" as const,
  xRange: [0, 6] as [number, number],
  yRange: [0, 9] as [number, number],
  xStep: 1,
  yStep: 1,
  axisLabels: { x: "Hours", y: "Distance from camp (km)" },
  lines: [
    { p1: [0, 0] as [number, number], p2: [2, 4] as [number, number], label: "walks away" },
    { p1: [2, 4] as [number, number], p2: [3, 4] as [number, number], label: "rests" },
    { p1: [3, 4] as [number, number], p2: [4, 8] as [number, number], label: "walks faster" },
    { p1: [4, 8] as [number, number], p2: [6, 0] as [number, number], label: "returns" },
  ],
  caption: "A hiker's distance from camp over 6 hours, in four segments: rising, flat, rising steeply, then falling to zero.",
};

export const USG8U04L2_TEACHING: USG8U04LessonData["teaching"] = {
  workedExample:
    "Read the hiker's graph segment by segment, left to right. Segment 1 (hours 0-2): the graph RISES steadily from 0 to 4 km - the hiker walks away from camp at a constant speed (straight line = constant rate). Segment 2 (hours 2-3): the graph is FLAT at 4 km - distance is not changing: the hiker rests. Segment 3 (hours 3-4): the graph rises again but STEEPER - the hiker walks away faster than before. Segment 4 (hours 4-6): the graph FALLS to 0 - the hiker returns to camp, arriving at hour 6. The vocabulary: rising = increasing, falling = decreasing, flat = constant; straight = linear (constant rate), curved = nonlinear (rate changing). Steepness tells the speed. Always read a graph as a story told in segments.",
  selfExplanation: {
    prompt: "On a distance-from-home graph, a flat (horizontal) segment means the person is:",
    choices: ["Walking away quickly", "Staying in one place", "Returning home"],
    answer: "Staying in one place",
  },
  paired:
    "A bathtub graph (water height vs time) rises, goes flat, then falls to zero. Tell the story. -> The tub fills (rising), someone soaks with the water level steady (flat), then the tub drains (falling).",
  faded:
    "\"A graph that curves upward more and more steeply shows a quantity increasing at an ___ rate - the graph is ___ (linear/nonlinear).\" -> increasing (faster and faster); nonlinear",
  visuals: {
    workedExample: HIKE,
  },
};

export const USG8U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A car drives at a perfectly steady speed on a highway. Its speed-vs-time graph is:",
    choices: [
      "A flat (horizontal) line above zero",
      "A line rising steadily",
      "A line falling to zero",
      "A curve bending upward",
    ],
    answer: "A flat (horizontal) line above zero",
    hints: [
      "Steady speed means the speed value does not change.",
      "A quantity that does not change graphs as which shape?",
      "Constant = flat.",
    ],
    wrongFeedback: "A constant speed graphs as a flat horizontal line: the speed stays the same the whole time.",
  },
  {
    n: 2, type: "short",
    question: "A plant grows quickly at first, then its growth slows until it barely grows at all. Its height-vs-time graph is increasing but bends and flattens. Is the graph linear or nonlinear?",
    answer: "Nonlinear", accept: ["nonlinear - the rate of growth changes"],
    hints: [
      "The RATE of growth changes (fast, then slow).",
      "A changing rate means the graph is not straight.",
      "Curved = ...?",
    ],
    wrongFeedback: "Nonlinear: the graph curves because the growth rate changes - a straight line would mean a constant rate.",
  },
  {
    n: 3, type: "short",
    question: "A tank drains at a steady rate until it is empty. Describe its water-height graph in two words (direction and linear/nonlinear).",
    answer: "Decreasing and linear", accept: ["decreasing, linear", "decreasing linear"],
    hints: [
      "The height goes down over time: direction?",
      "A steady rate means a straight line.",
      "Direction: decreasing. Shape: ...?",
    ],
    wrongFeedback: "The height falls (decreasing) at a steady rate (linear - a straight line down to zero).",
  },
  {
    n: 4, type: "mc",
    question: "Which story matches a graph that rises steeply at first, then continues rising but more and more slowly?",
    choices: [
      "A rocket launches fast, then coasts gently upward",
      "A ball falls faster and faster",
      "A car brakes to a stop",
      "A candle burns at a constant rate",
    ],
    answer: "A rocket launches fast, then coasts gently upward",
    hints: [
      "Rising means the quantity increases throughout.",
      "Steep then gentle means fast increase, then slower increase.",
      "Only one story increases the whole time, fast then slow.",
    ],
    wrongFeedback: "Rising steeply then gently = increasing quickly, then increasing slowly: the rocket's height after a powerful launch and a gentle coast. (The falling ball's SPEED rises, but a height graph would fall; braking decreases; a candle decreases.)",
  },
  {
    n: 5, type: "short",
    question: "A day's temperature graph passes through these points: 8 a.m. 55 degrees, 10 a.m. 63 degrees, noon 70 degrees, 2 p.m. 74 degrees, 4 p.m. 71 degrees, 6 p.m. 64 degrees. At what time was the temperature at its maximum?",
    answer: "2 p.m.", accept: ["2 pm", "14:00", "2 in the afternoon"],
    hints: [
      "The maximum is the highest point of the graph - the greatest temperature value.",
      "Compare the temperatures in order: 55, 63, 70, 74, 71, 64.",
      "The greatest value is 74 degrees. At what time does it occur?",
    ],
    wrongFeedback: "Scan the values: the greatest temperature is 74 degrees, reached at 2 p.m. - that is the peak of the graph. After 2 p.m. the values fall.",
  },
  {
    n: 6, type: "mc",
    question: "On a distance-from-home graph, a segment that FALLS toward zero means the person is:",
    choices: [
      "Speeding up away from home",
      "Returning toward home",
      "Standing still away from home",
      "Walking in a circle",
    ],
    answer: "Returning toward home",
    hints: [
      "The value graphed is DISTANCE from home.",
      "If that distance is shrinking, the person is getting closer to home.",
      "Falling distance = moving toward the start.",
    ],
    wrongFeedback: "A falling distance-from-home means the distance is shrinking - the person is returning toward home. (Falling does not mean falling down or slowing down.)",
  },
  {
    n: 7, type: "short",
    question: "A runner's race has three phases: she runs fast, slows to a jog, then stops at the finish. How many segments does her distance-vs-time graph have?",
    answer: "3 segments", accept: ["3", "three"],
    hints: [
      "Each phase with its own behavior is one segment.",
      "Fast (steep rise), jog (gentler rise), stopped (flat).",
      "Count the phases.",
    ],
    wrongFeedback: "Three segments: a steep rise (fast), a gentler rise (jogging - still moving away), and a flat segment (stopped).",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben looks at a distance-from-home graph whose last segment falls to zero and says: 'The person is walking away from home, because the graph is going down the page.' Find Ben's mistake: what is the person actually doing?",
    answer: "Returning home - the DISTANCE from home is shrinking to zero",
    accept: ["returning toward home", "coming back home", "the person is heading home"],
    hints: [
      "Read the axis label: the graph shows DISTANCE from home, not position on the page.",
      "The distance value is decreasing toward 0.",
      "Distance from home reaching 0 means the person is...?",
    ],
    wrongFeedback:
      "The graph's height is the distance from home. A falling segment means that distance is shrinking, and reaching zero means arriving back home. The person is returning home, not walking away.",
  },
  {
    n: 9, type: "short",
    question: "A graph of a savings balance rises in a perfectly straight line for 12 months. What does the straightness tell you about the saving rate?",
    answer: "The saving rate is constant", accept: ["constant rate", "the same amount is saved each month", "a constant (steady) rate"],
    hints: [
      "A straight line means an unchanging slope.",
      "Slope here is dollars per month - the saving rate.",
      "Unchanging slope = ___ rate.",
    ],
    wrongFeedback: "A straight line means a constant rate: the same amount is added every month.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Sketch in words the graph of a bath being filled, used, and drained (water height vs time). (a) How many segments are there? (b) What does the middle segment look like?",
    answer: "(a) 3 (b) Flat (horizontal - the height stays constant)",
    accept: ["3; flat", "(a) Three. (b) Flat / constant."],
    hints: [
      "Fill: height rises. Use: height stays the same. Drain: height falls.",
      "Count the phases: fill, use, drain.",
      "A quantity staying the same graphs as a flat segment.",
    ],
    wrongFeedback:
      "(a) Three segments: rising (filling), flat (in use - height constant), falling (draining). (b) The middle segment is flat (horizontal), because the water height does not change while the bath is being used.",
  },
];
