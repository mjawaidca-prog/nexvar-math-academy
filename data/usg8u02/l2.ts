// Lesson USG8U02 L2 - CCSS 8.SP.A.2 (informally fitting a straight line to a
// scatter plot with a linear association; judging the fit)
import type { PracticeItem } from "../u04";
import type { USG8U02LessonData } from "./index";

export const USG8U02L2_GOAL =
  "I can informally fit a straight line to a scatter plot - running through the middle of the points with points on both sides - and judge whether the fit is good.";

export const USG8U02L2_VOCAB = [
  { term: "Line of best fit", def: "a straight line drawn through the middle of a scatter plot's points so the points are balanced above and below it; used to model the trend. Also called a line of fit." },
  { term: "Trend", def: "the overall direction and pattern of the data - what the line of fit captures." },
  { term: "Residual idea (informal)", def: "how far a data point sits above or below the line. Small distances on both sides mean a good fit; all points on one side means a poor fit." },
  { term: "Model", def: "the line (and its equation) used to represent the relationship and make predictions." },
];

const FIT = {
  kind: "graph" as const,
  xRange: [0, 7] as [number, number],
  yRange: [0, 35] as [number, number],
  xStep: 1,
  yStep: 5,
  axisLabels: { x: "Week", y: "Plants sold" },
  lines: [{ p1: [0, 12] as [number, number], p2: [6, 30] as [number, number], label: "y = 3x + 12" }],
  points: [
    { at: [1, 15] as [number, number] },
    { at: [2, 17] as [number, number] },
    { at: [3, 21] as [number, number] },
    { at: [4, 23] as [number, number] },
    { at: [5, 28] as [number, number] },
    { at: [6, 30] as [number, number] },
  ],
  caption: "Six weeks of plant sales with the line y = 3x + 12. Points fall on both sides of the line, close to it - a good informal fit.",
};

const TWOLINES = {
  kind: "graph" as const,
  xRange: [0, 6] as [number, number],
  yRange: [0, 28] as [number, number],
  xStep: 1,
  yStep: 2,
  axisLabels: { x: "x", y: "y" },
  lines: [
    { p1: [0, 7] as [number, number], p2: [5, 22] as [number, number], label: "Line A: y = 3x + 7" },
    { p1: [0, 6.5] as [number, number], p2: [5, 24] as [number, number], label: "Line B: y = 3.5x + 6.5" },
  ],
  points: [
    { at: [1, 10] as [number, number] },
    { at: [2, 14] as [number, number] },
    { at: [3, 17] as [number, number] },
    { at: [4, 21] as [number, number] },
    { at: [5, 24] as [number, number] },
  ],
  caption: "The same five points with two candidate lines. Line A passes at or below every point; Line B threads through the middle with points on both sides.",
};

export const USG8U02L2_TEACHING: USG8U02LessonData["teaching"] = {
  workedExample:
    "A garden shop records plants sold each week: (1, 15), (2, 17), (3, 21), (4, 23), (5, 28), (6, 30). The points trend upward in a roughly straight band, so a LINE OF BEST FIT makes sense. The line drawn is y = 3x + 12. Judge it: at x = 1..6 the line gives 15, 18, 21, 24, 27, 30, while the data are 15, 17, 21, 23, 28, 30 - the points sit on BOTH sides of the line (some above, some below, none far away). That is the informal test of a good fit: the line runs through the middle of the point cloud, following its slope, with points balanced around it. A line of fit does NOT have to pass through any data point - it has to represent the trend. A line through only the two highest points, or one leaving every point below it, fails the test.",
  selfExplanation: {
    prompt: "What is the main job of a line of best fit?",
    choices: [
      "To connect every data point in order",
      "To show the trend and allow predictions",
      "To pass through the first and last points",
    ],
    answer: "To show the trend and allow predictions",
  },
  paired:
    "A line of fit for some data has all ten points BELOW it. Is it a good fit? -> No. A good fit runs through the middle with points on both sides; all points on one side means the line is shifted away from the data.",
  faded:
    "\"A good line of fit has points on ___ sides of the line, ___ to it.\" -> both; close",
  visuals: {
    workedExample: FIT,
  },
};

export const USG8U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The main purpose of a line of best fit is to:",
    choices: [
      "Connect all the points in order",
      "Show the trend of the data and allow predictions",
      "Pass through the highest point",
      "Replace the data with a line",
    ],
    answer: "Show the trend of the data and allow predictions",
    hints: [
      "The line is a model of the relationship.",
      "Once you have the model, you can estimate y for new x values.",
      "It summarizes the pattern - it does not join the dots.",
    ],
    wrongFeedback: "A line of best fit models the trend so you can describe the relationship and make predictions. It does not need to touch the points at all.",
  },
  {
    n: 2, type: "short",
    question: "For a scatter plot, the points hug a candidate line closely, with roughly half the points above it and half below. Is the fit strong or weak?",
    answer: "Strong", accept: ["strong fit", "a strong fit"],
    hints: [
      "Points close to the line means the line predicts them well.",
      "Balanced above and below is what a good fit looks like.",
      "Close + balanced = ...?",
    ],
    wrongFeedback: "Strong fit: the points lie close to the line and are balanced on both sides, so the line models the data well.",
  },
  {
    n: 3, type: "short",
    question: "Look at the graph: the same five points are shown with Line A (y = 3x + 7) and Line B (y = 3.5x + 6.5). Which line is the better fit - A or B?",
    answer: "Line B", accept: ["b", "B"],
    visual: TWOLINES,
    hints: [
      "Check each line against the points (1, 10), (2, 14), (3, 17), (4, 21), (5, 24).",
      "Line A gives 10, 13, 16, 19, 22 - every point is ON or ABOVE it.",
      "Line B gives 10, 13.5, 17, 20.5, 24 - points fall on both sides, all within 1.",
    ],
    wrongFeedback: "Line B is the better fit: it threads through the middle with points on both sides and none more than 1 unit away. Line A leaves every point on or above it - it sits too low.",
  },
  {
    n: 4, type: "short",
    question: "A line of fit predicts 40 sales for a week; the actual sales were 47. By how much did the actual result exceed the prediction?",
    answer: "7", accept: ["7 sales", "by 7"],
    hints: [
      "Compare actual with predicted: actual minus predicted.",
      "47 - 40 = ?",
      "The actual was higher, so the difference is positive.",
    ],
    wrongFeedback: "47 - 40 = 7. The actual result exceeded the prediction by 7.",
  },
  {
    n: 5, type: "mc",
    question: "A scatter plot's points follow a clear curve (a smile shape). A straight line of fit would be:",
    choices: [
      "A good model, because lines always fit",
      "A poor model, because the pattern is nonlinear",
      "Required by the definition of a scatter plot",
      "Impossible to draw",
    ],
    answer: "A poor model, because the pattern is nonlinear",
    hints: [
      "Lines of fit are for LINEAR associations.",
      "The points follow a curve, not a straight band.",
      "A straight line cannot follow a smile shape well.",
    ],
    wrongFeedback: "A straight line is a poor model for a curved (nonlinear) pattern - lines of best fit are for data with a roughly linear association.",
  },
  {
    n: 6, type: "short",
    question: "True or false: a line of best fit must pass through at least two of the data points.",
    answer: "False", accept: ["false"],
    hints: [
      "The line represents the trend of the whole cloud.",
      "In the worked example the line missed several points entirely - and was still a good fit.",
      "Nothing in the definition requires touching any point.",
    ],
    wrongFeedback: "False. A line of fit models the trend; it may pass through some points, one point, or none at all.",
  },
  {
    n: 7, type: "short",
    question: "A line of fit passes through the points (2, 10) and (6, 26) of the point cloud's trend. Find its slope.",
    answer: "4", accept: ["slope 4", "4 units per x"],
    hints: [
      "Slope = rise over run between the two points.",
      "Rise: 26 - 10 = 16. Run: 6 - 2 = 4.",
      "16 / 4 = ?",
    ],
    wrongFeedback: "Slope = (26 - 10) / (6 - 2) = 16 / 4 = 4.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rosa draws her line of best fit through the two HIGHEST points of a scatter plot, leaving every other point below the line. Find Rosa's mistake: (a) Is Rosa's line a good fit for the data? Answer yes or no. (b) A line of fit should run through the middle of the point cloud, leaving points on which sides of the line - one side only, or both sides?",
    answer: "(a) No (b) Both sides",
    accept: ["no; both sides", "(a) no. (b) both sides", "no; both"],
    hints: [
      "A line through the two highest points represents only those two points.",
      "Every other point lying on ONE side is the symptom of a bad fit.",
      "The line should thread through the center of the whole cloud.",
    ],
    wrongFeedback:
      "A line of fit must represent ALL the data: it runs through the middle of the point cloud, following the trend, with points balanced above and below. Rosa's line describes only the two highest points and leaves everything else below it.",
  },
  {
    n: 9, type: "short",
    question: "A line of fit is y = 2x + 5. Use it to predict y when x = 9.",
    answer: "23", accept: ["y = 23", "23 units"],
    hints: [
      "Substitute x = 9 into the line's equation.",
      "2(9) + 5 = ?",
      "18 + 5.",
    ],
    wrongFeedback: "y = 2(9) + 5 = 23. The model predicts y = 23 when x = 9.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A data set includes the point (6, 19), and its line of fit is y = 2x + 5. (a) What does the line predict for y at x = 6? (b) Is the actual point above or below the line, and by how much?",
    answer: "(a) 17 (b) Above, by 2", accept: ["17; above by 2", "(a) 17. (b) Above the line by 2."],
    hints: [
      "For (a): substitute x = 6 into y = 2x + 5.",
      "2(6) + 5 = 17.",
      "For (b): compare the actual y, 19, with the predicted 17.",
    ],
    wrongFeedback:
      "(a) The prediction is 2(6) + 5 = 17. (b) The actual value 19 is greater than 17, so the point lies ABOVE the line, by 19 - 17 = 2.",
  },
];
