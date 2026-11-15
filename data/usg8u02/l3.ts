// Lesson USG8U02 L3 - CCSS 8.SP.A.3 (using the equation of a linear model:
// interpreting slope and intercept in context; solving problems with the model)
import type { PracticeItem } from "../u04";
import type { USG8U02LessonData } from "./index";

export const USG8U02L3_GOAL =
  "I can use a linear model's equation to solve problems, and explain what its slope and intercept mean in the situation - like a starting height and a burn rate.";

export const USG8U02L3_VOCAB = [
  { term: "Slope (in context)", def: "the rate of change the model describes: how much y changes for each extra unit of x - like 'the candle burns 1.5 cm per hour.'" },
  { term: "Intercept (in context)", def: "the value of y when x = 0: the starting value in the situation - like 'the candle starts 20 cm tall.'" },
  { term: "Linear model", def: "an equation like h = 20 - 1.5t used to represent a roughly linear relationship and answer questions about it." },
  { term: "Prediction", def: "a value read off the model for a chosen x - the model's estimate, not a measured fact." },
];

const CANDLE = {
  kind: "graph" as const,
  xRange: [0, 11] as [number, number],
  yRange: [0, 22] as [number, number],
  xStep: 1,
  yStep: 2,
  axisLabels: { x: "Hours burning (t)", y: "Height (cm)" },
  lines: [{ p1: [0, 20] as [number, number], p2: [10, 5] as [number, number], label: "h = 20 - 1.5t" }],
  points: [
    { at: [1, 19] as [number, number] },
    { at: [3, 15] as [number, number] },
    { at: [5, 13] as [number, number] },
    { at: [7, 9] as [number, number] },
  ],
  caption: "A candle's height over time with the model h = 20 - 1.5t. The line starts at 20 cm and falls 1.5 cm each hour.",
};

export const USG8U02L3_TEACHING: USG8U02LessonData["teaching"] = {
  workedExample:
    "A candle burns down steadily, modeled by h = 20 - 1.5t, where t is hours burning and h is the height in cm. Read the equation like a story. The INTERCEPT, 20, is the value at t = 0: the candle starts 20 cm tall. The SLOPE, -1.5, is the rate: the height drops 1.5 cm per hour (negative, because the height is shrinking). Now use the model: after 6 hours, h = 20 - 1.5(6) = 20 - 9 = 11 cm. When is the candle gone? Set h = 0: 0 = 20 - 1.5t -> 1.5t = 20 -> t = 13 1/3 hours. Every linear model works this way: intercept = starting value, slope = rate of change (with units!), and the equation answers 'what is y at this x?' and 'what x gives this y?'",
  selfExplanation: {
    prompt: "In the model P = 50 + 12w (pay after w weeks), the number 50 represents:",
    choices: ["The pay earned each week", "The starting pay before any weeks", "The total after 12 weeks"],
    answer: "The starting pay before any weeks",
  },
  paired:
    "A plant is modeled by h = 8 + 2w (height in cm after w weeks). What do 8 and 2 mean? -> 8 is the starting height (8 cm when planted); 2 is the growth rate (2 cm per week).",
  faded:
    "\"In d = 300 - 25t, the intercept ___ means the trip starts ___ miles from home; the slope ___ means the distance shrinks by ___ miles per hour.\" -> 300; 300; -25; 25",
  visuals: {
    workedExample: CANDLE,
  },
};

export const USG8U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A repair service models its charge as C = 25 + 9h dollars for h hours of work. What is the charge for 4 hours?",
    answer: "$61", accept: ["61", "61 dollars"],
    hints: [
      "Substitute h = 4 into the model.",
      "C = 25 + 9(4).",
      "25 + 36 = ?",
    ],
    wrongFeedback: "C = 25 + 9(4) = 25 + 36 = $61 for 4 hours.",
  },
  {
    n: 2, type: "short",
    question: "In the model C = 25 + 9h from Question 1, what does the slope 9 mean? Give the amount and its units.",
    answer: "$9 per hour", accept: ["9 dollars per hour", "the charge grows by $9 for each hour"],
    hints: [
      "Slope is the rate of change: how much C grows per unit of h.",
      "h is measured in hours, C in dollars.",
      "Each extra hour adds how many dollars?",
    ],
    wrongFeedback: "The slope 9 means the charge increases by $9 for each additional hour of work: $9 per hour.",
  },
  {
    n: 3, type: "mc",
    question: "A taxi models its fare as f = 3 + 2m dollars for m miles. The intercept 3 means:",
    choices: [
      "Each mile costs $3",
      "The starting fare is $3 before any miles",
      "The trip lasts 3 miles",
      "The fare after 3 miles is $3",
    ],
    answer: "The starting fare is $3 before any miles",
    hints: [
      "The intercept is the value when m = 0.",
      "At zero miles, what has the passenger paid?",
      "It is the amount charged before the meter's per-mile part starts.",
    ],
    wrongFeedback: "The intercept is the value at m = 0: a $3 starting fare charged before any miles are driven. (The $2 slope is the per-mile rate.)",
  },
  {
    n: 4, type: "short",
    question: "A tank of water is modeled by T = 90 - 5d, where d is days and T is gallons left. How many gallons remain after 6 days?",
    answer: "60 gallons", accept: ["60", "60 gal"],
    hints: [
      "Substitute d = 6.",
      "T = 90 - 5(6).",
      "90 - 30 = ?",
    ],
    wrongFeedback: "T = 90 - 5(6) = 90 - 30 = 60 gallons after 6 days.",
  },
  {
    n: 5, type: "short",
    question: "In the model T = 90 - 5d from Question 4, what does the slope -5 mean? Describe it in words with units.",
    answer: "The water level drops by 5 gallons per day", accept: ["it decreases 5 gallons per day", "-5 gallons per day", "5 gallons used per day"],
    hints: [
      "A negative slope means the quantity is decreasing.",
      "Each day (one unit of d), T changes by -5.",
      "Say it as: drops by ___ gallons per ___.",
    ],
    wrongFeedback: "The slope -5 means the tank loses 5 gallons per day - the amount drops by 5 gallons for each day that passes.",
  },
  {
    n: 6, type: "mc",
    question: "Using the model y = 10 + 4x, what is the predicted y when x = 5?",
    choices: ["14", "19", "30", "50"], answer: "30",
    hints: [
      "Substitute x = 5 into the equation.",
      "4(5) = 20. Then add the intercept.",
      "10 + 20 = ?",
    ],
    wrongFeedback: "y = 10 + 4(5) = 10 + 20 = 30.",
  },
  {
    n: 7, type: "short",
    question: "A snow pile melts according to W = 150 - 2w, where w is days and W is the weight in pounds. After how many days is the pile gone (W = 0)?",
    answer: "75 days", accept: ["75", "75 d"],
    hints: [
      "Set W = 0 in the model.",
      "0 = 150 - 2w, so 2w = 150.",
      "w = 150 / 2.",
    ],
    wrongFeedback: "0 = 150 - 2w gives 2w = 150, so w = 75 days.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A sunflower's height is modeled by y = 12 + 3x, where x is months and y is height in cm. Sam says: 'The sunflower grows 12 cm per month.' Find Sam's mistake: what is the actual growth rate?",
    answer: "3 cm per month", accept: ["3 cm/month", "the growth rate is 3 cm per month", "3"],
    hints: [
      "Which number in y = 12 + 3x is the slope, and which is the intercept?",
      "The intercept 12 is the starting height at x = 0.",
      "The growth per month is the coefficient of x.",
    ],
    wrongFeedback:
      "Sam read the intercept as the rate. 12 is the starting height (the height at month 0). The slope, 3, is the growth rate: 3 cm per month.",
  },
  {
    n: 9, type: "short",
    question: "A savings goal is modeled by R = 40 + 15n dollars after n weeks. After how many weeks does the saver reach $160?",
    answer: "8 weeks", accept: ["8", "n = 8"],
    hints: [
      "Set R = 160 in the model.",
      "160 = 40 + 15n. Subtract 40.",
      "120 = 15n, so n = ?",
    ],
    wrongFeedback: "160 = 40 + 15n -> 15n = 120 -> n = 8 weeks.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A plumber models a bill as C = 10 + 5h dollars for h hours. (a) Find the bill for 7 hours. (b) What does the intercept mean in this situation?",
    answer: "(a) $45 (b) A $10 starting (call-out) fee charged before any hours",
    accept: ["45; the $10 starting fee", "(a) $45. (b) The $10 fee charged at the start (h = 0)."],
    hints: [
      "For (a): C = 10 + 5(7).",
      "10 + 35 = ?",
      "For (b): the intercept is the cost when h = 0 - what is charged before work begins?",
    ],
    wrongFeedback:
      "(a) C = 10 + 5(7) = $45. (b) The intercept 10 is the $10 starting fee - the amount charged at h = 0, before any hours of work are billed.",
  },
];
