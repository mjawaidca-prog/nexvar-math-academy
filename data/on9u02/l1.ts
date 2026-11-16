// Lesson ON9U02 L1 - ON G9 (MTH1W) D1.3 "create a scatter plot to
// represent the relationship between two variables, determine the
// correlation between these variables by testing different regression
// models using technology, and use a model to make predictions when
// appropriate" (correlation: form, direction, strength, outliers)
import type { PracticeItem } from "../u04";
import type { ON9U02LessonData } from "./index";

export const ON9U02L1_GOAL =
  "I can create and read a scatter plot, describe correlation by its form, direction and strength, match it to a correlation coefficient, and identify outliers and their effect.";

export const ON9U02L1_VOCAB = [
  { term: "Correlation", def: "the relationship between two variables shown by a scatter plot, described by its form, direction and strength." },
  { term: "Correlation coefficient (r)", def: "a number from -1 to 1 that measures correlation: near 1 is strong positive, near -1 is strong negative, near 0 is little or no linear correlation." },
  { term: "Linear / non-linear form", def: "a pattern is linear if the points follow a roughly straight path, and non-linear if they follow a curve." },
  { term: "Outlier", def: "a point far from the pattern of the rest of the data; it can pull a fitted model and distort the measured correlation." },
];

export const ON9U02L1_TEACHING: ON9U02LessonData["teaching"] = {
  workedExample:
    "Data - advertising spend (in hundreds of dollars) and weekly sales (in thousands of dollars) for a small Ontario shop: (1, 12), (2, 19), (3, 25), (4, 32), (5, 38). Plot each pair as a point on a scatter plot, spend on the x-axis and sales on the y-axis. Describe the correlation in three parts. FORM: the points follow a roughly straight path, so the form is linear. DIRECTION: sales rise as spend rises, so the direction is positive. STRENGTH: check the steps - sales rise by 7, 6, 7, 6 as spend rises by 1 each time, a very steady climb, so the strength is strong. A technology regression tool would report a correlation coefficient near r = 0.99 for data this steady. Full description: a strong positive linear correlation. Describing all three parts - form, direction, strength - is what makes a correlation claim precise and checkable.",
  selfExplanation: {
    prompt: "Why is 'strong positive linear' a better description than just 'positive'?",
    choices: [
      "It uses more words, which always sounds more scientific and makes the description look more complete and professional",
      "It guarantees that the first variable causes the second, so no further checking of the data is ever needed",
      "It states the form and the strength as well as the direction, so the claim can be checked against the plot",
    ],
    answer: "It states the form and the strength as well as the direction, so the claim can be checked against the plot",
  },
  paired:
    "Data - price of a streaming subscription in dollars and subscribers in thousands: (10, 90), (15, 75), (20, 60), (25, 45), (30, 30). Describe the correlation. -> Strong negative linear: subscribers fall by exactly 15 thousand for each 5-dollar rise, a perfectly steady downward straight-line pattern, so r would be -1 or very near it.",
  faded:
    "Data - value of x and value of y: (1, 2), (2, 8), (3, 18), (4, 32), (5, 50). The rises in y are 6, 10, 14, 18 - they grow instead of staying steady - so the form is ___ , not linear. -> non-linear (the points follow a curve, y = 2x^2)",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 6],
      yRange: [0, 45],
      xStep: 1,
      yStep: 5,
      axisLabels: { x: "Advertising spend ($100s)", y: "Sales ($1000s)" },
      points: [
        { at: [1, 12], label: "(1, 12)" },
        { at: [2, 19], label: "(2, 19)" },
        { at: [3, 25], label: "(3, 25)" },
        { at: [4, 32], label: "(4, 32)" },
        { at: [5, 38], label: "(5, 38)" },
      ],
      caption: "Scatter plot of sales against advertising spend. The points climb steadily along a straight path: a strong positive linear correlation.",
    },
  },
};

export const ON9U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Data - price in dollars and units demanded: (10, 90), (15, 75), (20, 60), (25, 45), (30, 30). Which correlation coefficient best matches this scatter plot?",
    choices: ["r = 0.05", "r = -1.00 (or very near -1)", "r = 0.92"],
    answer: "r = -1.00 (or very near -1)",
    hints: [
      "Demand falls as price rises - that fixes the sign of r.",
      "The falls are perfectly steady: 15 units for every 5 dollars.",
      "A perfectly steady downward line gives r at (or near) -1.",
    ],
    wrongFeedback:
      "Demand falls by exactly 15 for each equal price step, a perfectly steady downward line. That is the strongest possible negative linear correlation, so r is -1 (or extremely close to it).",
  },
  {
    n: 2, type: "mc",
    question: "Data - x and y: (1, 2), (2, 8), (3, 18), (4, 32), (5, 50). A student fits a straight line and says the linear model is a good fit. Which verdict is correct?",
    choices: [
      "Correct - any rising data fit a line well",
      "Incorrect - the y-values rise by growing amounts (6, 10, 14, 18), so the pattern curves and a linear model fits poorly",
      "Correct - the data are positive, so they must be linear",
    ],
    answer: "Incorrect - the y-values rise by growing amounts (6, 10, 14, 18), so the pattern curves and a linear model fits poorly",
    hints: [
      "For a line, equal x-steps should give roughly equal y-steps.",
      "Here the y-steps are 6, 10, 14, 18 - not equal.",
      "Growing steps mean a curve, not a line.",
    ],
    wrongFeedback:
      "A linear pattern needs roughly equal y-changes for equal x-changes. Here the changes grow - 6, 10, 14, 18 - so the points follow a curve (in fact y = 2x squared). Positive correlation does not imply a linear form.",
  },
  {
    n: 3, type: "short",
    question: "Data - hours studied and test score: (1, 55), (2, 62), (3, 68), (4, 74), (5, 96). The first four points rise steadily by about 6 or 7 points per hour. Give the outlier as a pair in the form (hours, score).",
    answer: "(5, 96)", accept: ["5, 96", "(5,96)", "5 hours, 96"],
    hints: [
      "Continue the steady pattern: after 74 at 4 hours, expect about 80 or 81 at 5 hours.",
      "One score jumps far above that expectation.",
      "The outlier is (5, 96).",
    ],
    wrongFeedback:
      "Following the steady rise, a 5-hour score near 80 or 81 is expected. The recorded 96 at 5 hours sits far above the pattern, so (5, 96) is the outlier.",
  },
  {
    n: 4, type: "mc",
    question: "A scatter plot shows points scattered with no pattern at all, and a regression tool reports r = 0.03. Which description is correct?",
    choices: [
      "Strong positive correlation",
      "Little or no linear correlation",
      "Weak negative correlation",
    ],
    answer: "Little or no linear correlation",
    hints: [
      "r near 0 means the linear link is essentially absent.",
      "0.03 is very close to 0, and its positive sign is meaningless at that size.",
      "r = 0.03 means little or no linear correlation.",
    ],
    wrongFeedback:
      "A correlation coefficient of 0.03 is essentially zero: the variables show little or no linear correlation. The tiny positive sign does not make it a positive relationship.",
  },
  {
    n: 5, type: "mc",
    question: "Data - daily high temperature and number of colds reported at a clinic over 6 days: (30, 4), (25, 7), (20, 9), (15, 13), (10, 16), (5, 20), temperature first. Which description fits?",
    choices: ["Strong positive linear", "Strong negative linear", "No correlation"],
    answer: "Strong negative linear",
    hints: [
      "As temperature falls, colds rise - equivalently, as temperature rises, colds fall.",
      "The changes are steady: colds change by about 3 or 4 per 5 degrees.",
      "Steady and downward (against temperature) = strong negative linear.",
    ],
    wrongFeedback:
      "Reading temperature from low to high, colds fall steadily - 20, 16, 13, 9, 7, 4 - in a tight, roughly straight pattern. That is a strong negative linear correlation between temperature and colds.",
  },
  {
    n: 6, type: "short",
    question: "A data set has a correlation coefficient of r = -0.88. Give the strength in one word: strong, weak or none.",
    answer: "Strong", accept: ["strong", "Strong negative"],
    hints: [
      "Judge strength by how close r is to 1 or -1, ignoring the sign.",
      "0.88 is close to 1 in size.",
      "r = -0.88 is a strong correlation (negative in direction).",
    ],
    wrongFeedback:
      "Strength depends on the size of r, not its sign: 0.88 is close to 1, so r = -0.88 describes a strong correlation. The negative sign gives the direction, not the strength.",
  },
  {
    n: 7, type: "mc",
    question: "An outlier sits far above the main pattern of a scatter plot. What can it do to a line fitted by a regression tool?",
    choices: [
      "Nothing - fitted lines ignore outliers completely",
      "Pull the line toward itself, making the model describe the main pattern worse",
      "Delete the other points automatically",
    ],
    answer: "Pull the line toward itself, making the model describe the main pattern worse",
    hints: [
      "A fitted line balances all the points, including the odd one.",
      "One far-away point drags the line in its direction.",
      "Outliers pull fitted lines toward themselves.",
    ],
    wrongFeedback:
      "Regression lines are pulled toward outliers, so a single far-away point can tilt the line and weaken how well it describes the main pattern. That is why outliers are investigated - a recording error may need fixing - rather than silently included.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - correlation verdict",
    question: "Data - number of absences and final mark: (0, 92), (2, 85), (4, 78), (6, 70), (8, 63), (10, 55). Which full description is correct?",
    choices: [
      "Weak positive linear correlation",
      "Strong negative linear correlation",
      "No correlation",
    ],
    answer: "Strong negative linear correlation",
    hints: [
      "Marks fall at every step as absences rise: 92, 85, 78, 70, 63, 55.",
      "The falls are steady, about 7 or 8 marks per 2 absences.",
      "Steady, straight and downward = strong negative linear.",
    ],
    wrongFeedback:
      "Marks fall steadily - by 7, 7, 8, 7, 8 - as absences increase, giving a tight downward straight-line pattern: a strong negative linear correlation.",
  },
  {
    n: 9, type: "short",
    question: "Two variables have r = 0.45. Give the direction in one word: positive, negative or none.",
    answer: "Positive", accept: ["positive"],
    hints: [
      "The sign of r gives the direction.",
      "0.45 has a positive sign.",
      "r = 0.45 is a positive (moderate) correlation.",
    ],
    wrongFeedback:
      "The sign of the correlation coefficient gives the direction: r = 0.45 is positive, so as one variable increases the other tends to increase. Its size, 0.45, makes it moderate in strength.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "A news headline says: 'Study proves ice-cream sales cause drowning accidents - the correlation is strong and positive.' Ice-cream sales and drownings both rise in hot months. Which verdict is correct?",
    choices: [
      "The headline is correct - a strong correlation proves causation",
      "The headline is wrong - a lurking variable (hot weather) can drive both, so correlation alone does not prove causation",
      "The headline is correct - positive correlations are always causal",
    ],
    answer: "The headline is wrong - a lurking variable (hot weather) can drive both, so correlation alone does not prove causation",
    hints: [
      "Ask what else changes along with both variables.",
      "Hot weather raises ice-cream sales AND swimming, hence drownings.",
      "A shared third cause breaks the causation claim.",
    ],
    wrongFeedback:
      "Correlation, however strong, does not by itself prove causation. Here hot weather is a lurking variable that increases both ice-cream sales and swimming (and so drownings), which explains the correlation without ice cream causing any drownings.",
  },
];
