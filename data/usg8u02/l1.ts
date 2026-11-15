// Lesson USG8U02 L1 - CCSS 8.SP.A.1 (scatter plots; patterns of association:
// clustering, outliers, positive/negative association, linear/nonlinear)
import type { PracticeItem } from "../u04";
import type { USG8U02LessonData } from "./index";

export const USG8U02L1_GOAL =
  "I can read a scatter plot and describe its pattern: positive or negative association, linear or nonlinear, and spot clustering and outliers.";

export const USG8U02L1_VOCAB = [
  { term: "Scatter plot", def: "a graph of paired data as points (x, y) - one point for each individual measured on two variables, like (hours studied, test score)." },
  { term: "Positive association", def: "as x increases, y tends to increase too - the points trend upward to the right." },
  { term: "Negative association", def: "as x increases, y tends to decrease - the points trend downward to the right." },
  { term: "Outlier", def: "a point that lies far away from the pattern of the other points." },
];

const STUDY = {
  kind: "graph" as const,
  xRange: [0, 5] as [number, number],
  yRange: [40, 100] as [number, number],
  xStep: 1,
  yStep: 10,
  axisLabels: { x: "Hours studied", y: "Test score" },
  points: [
    { at: [0.5, 55] as [number, number] },
    { at: [1, 60] as [number, number] },
    { at: [1.5, 68] as [number, number] },
    { at: [2, 70] as [number, number] },
    { at: [2.5, 78] as [number, number] },
    { at: [3, 82] as [number, number] },
    { at: [3.5, 88] as [number, number] },
    { at: [4, 95] as [number, number] },
  ],
  caption: "Each point is one student: hours studied (x) and test score (y). The points trend upward - a positive association.",
};

const PRACTICE = {
  kind: "graph" as const,
  xRange: [0, 6] as [number, number],
  yRange: [0, 22] as [number, number],
  xStep: 1,
  yStep: 2,
  axisLabels: { x: "Hours of practice per week", y: "Missed free throws (of 20)" },
  points: [
    { at: [0, 19] as [number, number] },
    { at: [1, 18] as [number, number] },
    { at: [2, 16] as [number, number] },
    { at: [3, 15] as [number, number] },
    { at: [4, 13] as [number, number] },
    { at: [5, 11] as [number, number] },
    { at: [1, 4] as [number, number], label: "?", tone: "result" as const },
  ],
  caption: "Practice hours (x) against missed free throws out of 20 (y) for seven players. The main band trends downward - and one point sits far below it.",
};

export const USG8U02L1_TEACHING: USG8U02LessonData["teaching"] = {
  workedExample:
    "The scatter plot shows 8 students: hours studied (x) against test score (y). Read it in three passes. DIRECTION: as x increases, y increases too - scores rise with study time. That is a POSITIVE association. SHAPE: the points roughly follow a straight rising band, so the association is roughly LINEAR. SPECIAL FEATURES: the points spread fairly evenly (no tight cluster), and no point sits far from the pattern (no outlier). Two more vocabulary words: CLUSTERING is when points group together in one region; an OUTLIER is a point far from the pattern of the rest. If the points had trended downward (like absences vs grades), the association would be NEGATIVE; if they followed a curve instead of a band, NONLINEAR.",
  selfExplanation: {
    prompt: "A scatter plot's points trend downward from left to right. The association is:",
    choices: ["Positive", "Negative", "There is no association"],
    answer: "Negative",
  },
  paired:
    "Describe the association: as the number of absences increases, a student's grade tends to decrease. -> Negative association (x up, y down).",
  faded:
    "\"Points that group tightly in one region show ___. A point far from the pattern is an ___.\" -> clustering; outlier",
  visuals: {
    workedExample: STUDY,
  },
};

export const USG8U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In the worked-example scatter plot (hours studied vs test score), what test score did the student who studied 3 hours get?",
    answer: "82", accept: ["82 points", "a score of 82"],
    hints: [
      "Find x = 3 on the hours axis.",
      "Move up to the point above x = 3.",
      "Read its y value on the score axis.",
    ],
    wrongFeedback: "The point at x = 3 hours has y = 82 - that student scored 82.",
  },
  {
    n: 2, type: "mc",
    question: "A scatter plot of shoe size (x) against reading score (y) for students of the SAME age shows points scattered with no upward or downward trend. The association is best described as:",
    choices: [
      "Positive association",
      "Negative association",
      "No association",
      "A perfect linear association",
    ],
    answer: "No association",
    hints: [
      "Look for a trend: does y rise, fall, or neither as x grows?",
      "The problem says there is no upward or downward trend.",
      "No trend means the variables are not associated.",
    ],
    wrongFeedback: "With no upward or downward trend, there is no association between shoe size and reading score (for same-age students).",
  },
  {
    n: 3, type: "short",
    question: "Describe the association: as the number of hours of video games per day increases, homework completion tends to decrease. Positive or negative?",
    answer: "Negative", accept: ["negative association"],
    hints: [
      "One variable goes up while the other goes down.",
      "Up-down patterns are which kind of association?",
      "x up, y down = ...",
    ],
    wrongFeedback: "Negative association: as one variable increases, the other tends to decrease.",
  },
  {
    n: 4, type: "mc",
    question: "The points are (1, 10), (2, 12), (3, 11), (4, 13), (5, 40). Which point is the outlier?",
    choices: ["(2, 12)", "(3, 11)", "(5, 40)", "There is no outlier"], answer: "(5, 40)",
    hints: [
      "Four points have y values bunched between 10 and 13.",
      "An outlier lies far from the pattern of the rest.",
      "One y value is far above the bunch.",
    ],
    wrongFeedback: "(5, 40) is the outlier: its y value of 40 sits far above the 10-13 range of all the other points.",
  },
  {
    n: 5, type: "short",
    question: "A scatter plot's points hug a tight band that rises steadily from left to right. Describe the association in two words: its direction and its shape (choose from positive/negative and linear/nonlinear).",
    answer: "Positive and linear", accept: ["positive, linear", "positive linear association"],
    hints: [
      "Rising left to right gives the direction.",
      "A straight band (not a curve) gives the shape.",
      "Direction: positive. Shape: ...?",
    ],
    wrongFeedback: "Rising = positive; a straight band = linear. The association is positive and linear.",
  },
  {
    n: 6, type: "short",
    question: "A scatter plot of a plant's height over 12 weeks rises quickly at first, then the points bend and level off, following a curve. Is the association linear or nonlinear?",
    answer: "Nonlinear", accept: ["nonlinear association"],
    hints: [
      "Do the points follow a straight band or a curve?",
      "The points bend and level off.",
      "A curved pattern is called...?",
    ],
    wrongFeedback: "Nonlinear: the points follow a curve (fast growth, then leveling off), not a straight band.",
  },
  {
    n: 7, type: "mc",
    question: "Clustering in a scatter plot means:",
    choices: [
      "The points lie exactly on one line",
      "The points group together in one region",
      "Every point is an outlier",
      "The plot has no association",
    ],
    answer: "The points group together in one region",
    hints: [
      "Think of a cluster as a bunch or group.",
      "Where are the points concentrated?",
      "Clustering is about points bunching up somewhere.",
    ],
    wrongFeedback: "Clustering means the points group together in one region of the plot - like most students bunching between 1 and 2 hours of study.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A scatter plot shows that ice-cream sales and sunburn cases both rise in summer. Eli concludes: 'Eating ice cream CAUSES sunburn.' Find Eli's mistake: (a) Does the association in the scatter plot prove Eli's claim? Answer yes or no. (b) What third factor drives both variables in summer?",
    answer: "(a) No (b) Hot sunny weather",
    accept: ["no; hot sunny weather", "(a) no. (b) hot sunny weather", "no - hot weather", "no; the hot sunny weather"],
    hints: [
      "Both variables rise together - but is one making the other happen?",
      "What third thing changes in summer and affects both?",
      "Scatter plots show that variables move together, not that one causes the other.",
    ],
    wrongFeedback:
      "An association only shows the variables tend to move together - it never proves one causes the other. Here a lurking third variable, hot sunny weather, increases both ice-cream sales and sunburns.",
  },
  {
    n: 9, type: "short",
    question: "As outdoor temperature increases, sales of hot chocolate decrease. Describe the association: positive or negative?",
    answer: "Negative", accept: ["negative association"],
    hints: [
      "Temperature goes up; sales go down.",
      "Opposite directions give which association?",
      "x up, y down = ...",
    ],
    wrongFeedback: "Negative association: as temperature increases, hot-chocolate sales tend to decrease.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Look at the scatter plot for this question (practice hours vs missed free throws). (a) Describe the direction of the association formed by the main pattern of points. (b) Give the coordinates of the outlier.",
    answer: "(a) Negative (b) (1, 4)", accept: ["negative; (1, 4)", "(a) Negative association. (b) (1, 4)."],
    visual: PRACTICE,
    hints: [
      "Ignore the odd point first: the main band of points falls from left to right - more practice, fewer misses.",
      "Falling left to right is a negative association.",
      "The outlier is the point far below the band, at x = 1.",
    ],
    wrongFeedback:
      "(a) The main pattern trends downward - a negative association (more practice, fewer missed free throws). (b) The outlier is (1, 4): a player with only 1 hour of practice who missed just 4 free throws sits far below the band formed by the other six points.",
  },
];
