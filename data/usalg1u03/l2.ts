// Lesson USALG1U03 L2 - US Algebra I HSS-ID.B.6, HSS-ID.C.7 (scatter plots, linear models, residuals)
import type { PracticeItem } from "../u04";
import type { USALG1U03LessonData } from "./index";

export const USALG1U03L2_GOAL =
  "I can plot bivariate data on a scatter plot, describe the direction, form and strength of an association, fit a straight line informally, interpret the slope and intercept of the fitted line in context, and compute and interpret a residual.";

export const USALG1U03L2_VOCAB = [
  { term: "Scatter plot", def: "a graph that plots pairs of numerical values as points, one point for each individual, to show how two variables relate." },
  { term: "Association", def: "a pattern between two variables, described by its direction (positive or negative), its form (linear or nonlinear) and its strength (strong or weak)." },
  { term: "Linear model", def: "a straight line fitted to the data on a scatter plot and used to predict one variable from the other." },
  { term: "Residual", def: "actual value minus predicted value; a positive residual means the actual value is above the line, and a negative residual means it is below the line." },
];

export const USALG1U03L2_TEACHING: USALG1U03LessonData["teaching"] = {
  workedExample:
    "Five students reported hours studied and test score: (0, 52), (2, 59), (4, 71), (6, 80), (8, 89). Step 1 (describe the scatter plot): as hours increase, scores increase, so the direction is positive; the points follow a roughly straight pattern, so the form is linear; the points lie close to one line, so the association is fairly strong. Step 2 (fit a line informally): a line through the middle of the points is score = 50 + 5 x hours. Step 3 (interpret the line in context): the slope, 5, means each extra hour studied predicts 5 more points on the test; the intercept, 50, is the predicted score for a student who studied 0 hours. Step 4 (predict and find a residual): for 4 hours, the line predicts 50 + 5 x 4 = 70 points. The student who studied 4 hours actually scored 71, so the residual is actual - predicted = 71 - 70 = +1. The positive residual means the actual score was 1 point above the line's prediction.",
  selfExplanation: {
    prompt: "The slope of the fitted line score = 50 + 5 x hours is 5. That means...",
    choices: [
      "The test score starts at 5 points",
      "Each extra hour studied predicts 5 more points",
      "Every student who studies will score exactly 5 points higher than every other student in the class",
    ],
    answer: "Each extra hour studied predicts 5 more points",
  },
  paired:
    "A fitted line for free throws is makes = 10 + 2 x practice hours. (a) Predict the makes for 5 hours of practice. (b) A player who practiced 5 hours actually made 22 free throws. Find the residual. -> (a) 10 + 2 x 5 = 20 predicted makes. (b) Residual = actual - predicted = 22 - 20 = +2, so the player made 2 more than predicted.",
  faded:
    "\"The line y = 30 + 4x predicts y when x = 5: y = 30 + 4(5) = ___\" -> 50",
};

export const USALG1U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A scatter plot shows temperature in degrees Fahrenheit and coats sold: (30, 90), (40, 75), (50, 60), (60, 45), (70, 30). As temperature rises, coats sold fall in a roughly straight pattern. What is the direction of the association?",
    choices: ["Positive association", "Negative association", "No association", "Nonlinear association"], answer: "Negative association",
    hints: [
      "Direction asks what happens to y as x increases.",
      "Here, as temperature (x) goes up, coats sold (y) go down.",
      "When one variable rises and the other falls, the direction has a specific name.",
    ],
    wrongFeedback:
      "As temperature increases, coats sold decrease, so the association is negative. A positive association would mean both variables increase together. The roughly straight pattern describes the form (linear), not the direction.",
  },
  {
    n: 2, type: "short",
    question: "A linear model for a plant is height = 12 + 3 x weeks, where height is in centimeters. Predict the height after 6 weeks. Give your answer in centimeters.",
    answer: "30 cm", accept: ["30", "30 centimeters"],
    hints: [
      "Substitute the given x value, 6 weeks, into the model.",
      "Set it up: height = 12 + 3 x 6.",
      "Compute 3 x 6 first, then add it to 12.",
    ],
    wrongFeedback:
      "Substitute x = 6 into the model: 12 + 3 x 6 = 12 + 18 = 30 cm. Multiplying 12 by 3 as well, or adding 6 to the slope, misuses the model - only the x in the slope term is replaced.",
  },
  {
    n: 3, type: "mc",
    question: "A fitted line for a fundraiser is dollars raised = 25 + 8 x tickets sold. What does the slope, 8, mean in this context?",
    choices: ["The fundraiser starts with $8", "Each ticket sold predicts $8 more raised", "Each ticket costs $25 to print", "After 8 tickets the fundraiser ends"], answer: "Each ticket sold predicts $8 more raised",
    hints: [
      "The slope is the coefficient of x, and x counts tickets sold.",
      "Slope tells how much the predicted y changes for one more unit of x.",
      "Pick the choice about the change per ticket.",
    ],
    wrongFeedback:
      "The slope multiplies x (tickets sold), so it is the predicted change in dollars raised for each additional ticket: $8 more per ticket. The starting amount, $25, is the intercept - mixing up slope and intercept is the classic error here.",
  },
  {
    n: 4, type: "short",
    question: "A student's actual test score was 85. The linear model predicted a score of 80. What is the residual?",
    answer: "5", accept: ["+5", "5 points"],
    hints: [
      "Residual = actual value minus predicted value, in that order.",
      "Set it up with actual 85 and predicted 80.",
      "Compute: 85 - 80.",
    ],
    wrongFeedback:
      "Residual = actual - predicted = 85 - 80 = 5. The positive sign says the actual score was above the line. Reversing the subtraction gives -5, which would wrongly claim the score was below the prediction.",
  },
  {
    n: 5, type: "mc",
    question: "A fitted line for a delivery service is time = 15 + 2 x miles, where time is in minutes. What does the intercept, 15, mean in this context?",
    choices: ["Each mile adds 15 minutes", "The predicted time is 15 minutes when the distance is 0 miles", "The delivery always takes exactly 15 minutes", "15 miles are traveled before timing starts"], answer: "The predicted time is 15 minutes when the distance is 0 miles",
    hints: [
      "The intercept is the predicted y value when x = 0.",
      "Here x is miles, so set miles to 0 and read off the time.",
      "Pick the choice that describes a prediction at zero miles.",
    ],
    wrongFeedback:
      "The intercept is the model's prediction when x = 0: at 0 miles, the predicted time is 15 minutes (for example, loading and dispatch time). It is a prediction from the model, not a guarantee that every delivery takes 15 minutes, and the per-mile rate is the slope, 2.",
  },
  {
    n: 6, type: "short",
    question: "The model score = 40 + 6 x hours is used for a student who studied 3 hours. That student actually scored 61. What is the residual?",
    answer: "3", accept: ["+3", "3 points"],
    hints: [
      "First use the model to get the predicted score for 3 hours.",
      "Predicted: 40 + 6 x 3 = 58. The actual score is 61.",
      "Compute the residual: 61 - 58.",
    ],
    wrongFeedback:
      "The model predicts 40 + 6 x 3 = 58, so the residual is actual - predicted = 61 - 58 = 3. Skipping the prediction step and subtracting the hours, or reversing the order to get -3, both miss how a residual is defined.",
  },
  {
    n: 7, type: "mc",
    question: "Points on a scatter plot rise from left to right, follow a straight pattern closely, and every point lies near one line. Which description fits best?",
    choices: ["Strong positive linear association", "Weak negative linear association", "Strong nonlinear association", "No association"], answer: "Strong positive linear association",
    hints: [
      "Rising from left to right settles the direction.",
      "A straight pattern settles the form, and points close to one line settle the strength.",
      "Combine all three: direction, form, strength.",
    ],
    wrongFeedback:
      "Rising means positive direction, a straight pattern means linear form, and points hugging one line means strong. Together: a strong positive linear association. Calling it weak ignores how close the points are to the line, and nonlinear would require a curved pattern.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "In one game, a player's actual points were 78 and the model predicted 84 points. Ben says: \"The residual is +6, because 84 - 78 = 6.\" Find Ben's mistake: what is the correct residual?",
    answer: "-6", accept: ["-6 points", "Ben reversed the subtraction. Residual = actual - predicted = 78 - 84 = -6."],
    hints: [
      "Check the order of the subtraction in the definition of a residual.",
      "A residual is actual minus predicted - Ben computed predicted minus actual.",
      "Compute: 78 - 84.",
    ],
    wrongFeedback:
      "A residual is always actual - predicted: 78 - 84 = -6. The negative sign carries information - the player scored below the line. Ben reversed the subtraction and got +6, which would claim the opposite, that the player beat the prediction.",
  },
  {
    n: 9, type: "short",
    question: "A model for a phone battery is percent = 100 - 4 x hours of use. Predict the battery percent after 10 hours of use. Give your answer as a percent.",
    answer: "60%", accept: ["60", "60 percent"],
    hints: [
      "Substitute 10 hours for x in the model.",
      "Set it up: percent = 100 - 4 x 10.",
      "Compute 4 x 10 first, then subtract it from 100.",
    ],
    wrongFeedback:
      "Substitute x = 10: 100 - 4 x 10 = 100 - 40 = 60%. The negative slope means the percent drops as hours increase. Adding 40 instead of subtracting it would give 140%, which is impossible for a battery percent and a sign the slope's direction was ignored.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A fitted line for quiz points is points = 15 + 5 x days of review. (a) Predict the points for a student who reviewed for 6 days. (b) That student actually earned 42 points. What is the residual?",
    answer: "(a) 45 (b) -3", accept: ["45; -3", "(a) 45 points (b) -3 points"],
    hints: [
      "For (a): substitute 6 days into the line. For (b): residual = actual - predicted, using your part (a) value.",
      "(a) Predicted: 15 + 5 x 6. (b) Actual is 42.",
      "Compute: (a) 15 + 30; (b) 42 minus the part (a) prediction.",
    ],
    wrongFeedback:
      "Part (a): the line predicts 15 + 5 x 6 = 45 points. Part (b): residual = actual - predicted = 42 - 45 = -3, so the student scored 3 points below the line's prediction. A positive residual here would mean the subtraction was done in the wrong order.",
  },
];
