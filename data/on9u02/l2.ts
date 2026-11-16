// Lesson ON9U02 L2 - ON G9 (MTH1W) D1.3 (line of best fit / regression
// model: predictions by interpolation and extrapolation, judging fit)
import type { PracticeItem } from "../u04";
import type { ON9U02LessonData } from "./index";

export const ON9U02L2_GOAL =
  "I can use a given line of best fit to make predictions, tell interpolation from extrapolation, and judge whether a linear model is a reasonable fit.";

export const ON9U02L2_VOCAB = [
  { term: "Line of best fit", def: "a line drawn through a scatter plot that follows the pattern of the points as closely as possible, used as a model of the relationship." },
  { term: "Interpolation", def: "predicting a value INSIDE the range of the collected data, using the model." },
  { term: "Extrapolation", def: "predicting a value OUTSIDE the range of the collected data, using the model - less reliable, because the pattern may not continue." },
  { term: "Model", def: "an equation or line used to describe data and make predictions; it is useful only where it fits the data's pattern." },
];

export const ON9U02L2_TEACHING: ON9U02LessonData["teaching"] = {
  workedExample:
    "A class collects data on hours studied (x) and test score (y) for study times from 0 to 8 hours, and technology gives the line of best fit y = 6x + 48. Use the model to predict the score for 4 hours of study: y = 6(4) + 48 = 24 + 48 = 72. Because 4 hours lies INSIDE the collected range (0 to 8), this prediction is an interpolation, and it is reasonably trustworthy. The intercept also has a meaning: at x = 0 the model gives y = 48, the predicted score with no study. Now judge the model at x = 9: y = 6(9) + 48 = 102 - impossible, since scores are out of 100. That prediction is an extrapolation beyond the data, and it exposes the model's limit: the steady rise cannot continue forever. A model is only believable where its pattern holds.",
  selfExplanation: {
    prompt: "Why is the prediction for 4 hours more trustworthy than the prediction for 9 hours?",
    choices: [
      "Because 4 hours lies inside the range of the collected data, while 9 hours lies outside it where the pattern may change",
      "Because 4 is an even number and 9 is odd, and equations always give more trustworthy answers for even inputs",
      "Because the equation only works for small numbers, and once the input passes 8 the equation stops giving answers altogether",
    ],
    answer: "Because 4 hours lies inside the range of the collected data, while 9 hours lies outside it where the pattern may change",
  },
  paired:
    "Using y = 6x + 48, predict the score for 6 hours of study, and say whether it is interpolation or extrapolation (data range 0 to 8 hours). -> y = 6(6) + 48 = 84, and it is interpolation because 6 is inside 0 to 8.",
  faded:
    "A plant's height in cm after x weeks is modelled by y = 1.5x + 4. The predicted height at 6 weeks is ___ cm. -> 13",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 9],
      yRange: [40, 105],
      xStep: 1,
      yStep: 10,
      axisLabels: { x: "Hours studied", y: "Test score" },
      lines: [
        { p1: [0, 48], p2: [8, 96], tone: "a", label: "y = 6x + 48" },
      ],
      points: [
        { at: [4, 72], label: "(4, 72)", tone: "result" },
      ],
      caption: "The line of best fit y = 6x + 48 over the collected range of 0 to 8 hours, with the interpolated prediction (4, 72) marked. Beyond 8 hours the line is an extrapolation.",
    },
  },
};

export const ON9U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A plant's height in cm after x weeks is modelled by y = 1.5x + 4. Predict its height at 10 weeks, in cm.",
    answer: "19", accept: ["19 cm", "19 centimetres"],
    hints: [
      "Substitute x = 10 into the equation.",
      "y = 1.5(10) + 4.",
      "y = 15 + 4 = 19 cm.",
    ],
    wrongFeedback:
      "Substitute x = 10: y = 1.5 x 10 + 4 = 15 + 4 = 19 cm. Using a model means putting the given x-value into its equation.",
  },
  {
    n: 2, type: "short",
    question: "Using the plant model y = 1.5x + 4 (y in cm, x in weeks), what height does the model give at the start, when x = 0? Give the answer in cm.",
    answer: "4", accept: ["4 cm", "4 centimetres"],
    hints: [
      "Put x = 0 into the equation.",
      "y = 1.5(0) + 4.",
      "y = 4 cm - the intercept is the starting height.",
    ],
    wrongFeedback:
      "At x = 0, y = 1.5(0) + 4 = 4 cm. The constant term of the model is the starting value - here, the seedling's height when measuring began.",
  },
  {
    n: 3, type: "mc",
    question: "Study data were collected for 0 to 8 hours of study, with line of best fit y = 6x + 48. Predicting a score for 5 hours of study is an example of...",
    choices: ["Extrapolation", "Interpolation", "An outlier"],
    answer: "Interpolation",
    hints: [
      "Is 5 hours inside or outside the collected range of 0 to 8?",
      "5 lies between 0 and 8.",
      "Predicting inside the data range = interpolation.",
    ],
    wrongFeedback:
      "The data cover 0 to 8 hours, and 5 hours lies inside that range, so predicting there is interpolation - the more reliable kind of prediction.",
  },
  {
    n: 4, type: "mc",
    question: "Using the same study model y = 6x + 48 (data from 0 to 8 hours), a student predicts a score of 102 for 9 hours and reports it as fact. Which verdict is correct?",
    choices: [
      "Correct - the equation gives 102, so the score will be 102",
      "Not reliable - 9 hours is outside the data range (extrapolation), and 102 is impossible for a test scored out of 100",
      "Correct - extrapolations are always exact",
    ],
    answer: "Not reliable - 9 hours is outside the data range (extrapolation), and 102 is impossible for a test scored out of 100",
    hints: [
      "Check two things: is 9 inside the data range, and can a score exceed 100?",
      "9 is beyond 8, and 102 is above the test's maximum.",
      "Both checks fail - the prediction is not reliable.",
    ],
    wrongFeedback:
      "The prediction fails twice: 9 hours lies outside the collected 0-to-8 range, so it is an extrapolation where the pattern may not continue - and it returns 102 for a test marked out of 100, which is impossible. The model's steady rise must level off.",
  },
  {
    n: 5, type: "short",
    question: "A used car's value in dollars after x years is modelled by y = -1200x + 18000. Predict its value after 5 years, in dollars.",
    answer: "12000", accept: ["$12000", "12000 dollars", "$12,000"],
    hints: [
      "Substitute x = 5.",
      "y = -1200(5) + 18000 = -6000 + 18000.",
      "y = 12000 dollars.",
    ],
    wrongFeedback:
      "Substitute x = 5: y = -1200 x 5 + 18000 = -6000 + 18000 = 12000 dollars. The negative slope is the yearly loss in value.",
  },
  {
    n: 6, type: "mc",
    question: "Data - x and y: (1, 3), (2, 6), (3, 11), (4, 18), (5, 27). The y-steps are 3, 5, 7, 9 - growing steadily. Which model judgement is correct?",
    choices: [
      "A line of best fit is ideal, because the data rise",
      "A linear model fits poorly; the growing steps show a curve, so a non-linear model should be tested",
      "No model can ever describe rising data",
    ],
    answer: "A linear model fits poorly; the growing steps show a curve, so a non-linear model should be tested",
    hints: [
      "A line needs roughly equal steps. These steps grow: 3, 5, 7, 9.",
      "Growing steps = the points bend upward in a curve.",
      "Test a non-linear model instead of forcing a line.",
    ],
    wrongFeedback:
      "Equal x-steps produce growing y-steps (3, 5, 7, 9), so the points curve upward - in fact y = x squared + 2. A line would cut through the curve and predict badly; testing a non-linear regression model is the right move.",
  },
  {
    n: 7, type: "short",
    question: "Using the car model y = -1200x + 18000 (y in dollars, x in years), after how many years does the model predict the value will be $6000?",
    answer: "10", accept: ["10 years", "ten years"],
    hints: [
      "Set y = 6000 and solve for x.",
      "6000 = -1200x + 18000, so 1200x = 12000.",
      "x = 12000 / 1200 = 10 years.",
    ],
    wrongFeedback:
      "Set 6000 = -1200x + 18000. Then 1200x = 18000 - 6000 = 12000, so x = 10 years.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - prediction value",
    question:
      "A training model gives race time in seconds as y = -2x + 95, where x is weeks of training, based on data from 0 to 10 weeks. (a) Predict the race time at 8 weeks, in seconds. (b) Is this interpolation or extrapolation? Answer like: 79; interpolation.",
    answer: "(a) 79 (b) Interpolation",
    accept: ["79; interpolation", "79 seconds, interpolation", "(a) 79 (b) interpolation"],
    hints: [
      "(a) Substitute x = 8. (b) Compare 8 with the data range 0 to 10.",
      "(a) y = -2(8) + 95 = 79. (b) 8 is inside 0 to 10.",
      "(a) 79 seconds. (b) Interpolation.",
    ],
    wrongFeedback:
      "(a) y = -2(8) + 95 = -16 + 95 = 79 seconds. (b) 8 weeks lies inside the collected range of 0 to 10 weeks, so the prediction is an interpolation.",
  },
  {
    n: 9, type: "mc",
    question: "A scatter plot's points hug a proposed line of best fit closely, with points balanced above and below it along its whole length. Which judgement is correct?",
    choices: [
      "The line is a good model for predictions inside the data range",
      "The line proves the first variable causes the second",
      "The line can be trusted for predictions far beyond the data range",
    ],
    answer: "The line is a good model for predictions inside the data range",
    hints: [
      "A close, balanced fit supports prediction - but only where the data live.",
      "Fit does not prove cause, and it does not extend forever.",
      "Good fit = good model, inside the data range.",
    ],
    wrongFeedback:
      "Points hugging the line, balanced on both sides, mean the line captures the pattern well, so it is a good model for predictions inside the data range. A good fit still proves neither causation nor safety far outside the range.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "The car model y = -1200x + 18000 predicts a value of -$6000 at x = 20 years. Which verdict is correct?",
    choices: [
      "The owner will owe $6000 after 20 years",
      "The model has broken down - a car's value cannot go below $0, so this far extrapolation is meaningless",
      "The prediction is exact because it came from an equation",
    ],
    answer: "The model has broken down - a car's value cannot go below $0, so this far extrapolation is meaningless",
    hints: [
      "Ask whether a negative value makes sense for a car.",
      "20 years is far outside any sensible data range for this model.",
      "Impossible results signal a broken extrapolation.",
    ],
    wrongFeedback:
      "A car's value bottoms out at $0 (or scrap value); it never goes negative. The equation's -$6000 at 20 years is an extrapolation far beyond the model's useful range, where the steady yearly drop no longer applies - the model has broken down.",
  },
];
