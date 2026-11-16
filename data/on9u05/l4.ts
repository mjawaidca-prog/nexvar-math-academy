// Lesson ON9U05 L4 - ON G9 D2.5: report how the model can be used to answer
// the question of interest, how well the model fits the context, potential
// limitations of the model, and what predictions can be made based on the
// model.
import type { PracticeItem } from "../u04";
import type { ON9U05LessonData } from "./index";

export const ON9U05L4_GOAL =
  "I can report what a model predicts, judge how well it fits by comparing predictions with actual values, and state a model's limitations.";

export const ON9U05L4_VOCAB = [
  { term: "Residual", def: "actual value minus predicted value. Small residuals mean the model fits well; large ones mean it fits poorly." },
  { term: "Fit", def: "how closely a model's predictions match the actual data and the real context." },
  { term: "Limitation", def: "a way a model can fail - for example, it was built on a narrow range of data or assumes something that can change." },
  { term: "Extrapolation", def: "using a model to predict well outside the range of data it was built from. It is risky because the pattern may not continue." },
];

export const ON9U05L4_TEACHING: ON9U05LessonData["teaching"] = {
  workedExample:
    "A model for a food bank in Hamilton predicts weekly demand: demand = 300 + 20w, where w is weeks since October. Report: (1) Use - in week 5 the model predicts demand = 300 + 20 x 5 = 400 hampers, so the food bank can plan volunteers and stock for about 400. (2) Fit - in week 2 the model predicted 340 and the actual demand was 345, a residual of 345 - 340 = 5, which is small, so the model fits the early data well. (3) Limitation - the model assumes demand grows by the same 20 per week; a holiday week or a new factory closure could break that pattern, and predictions far into next year would be extrapolation. A complete report always covers use, fit, limitations, and predictions - not just a number.",
  selfExplanation: {
    prompt: "In the worked example, why does a residual of 5 in week 2 suggest the model fits well?",
    choices: [
      "Because 5 is the number of the week, and residuals always match the week number",
      "Because residuals are always small, no matter how far off a model's predictions are in practice",
      "Because the prediction missed the actual demand by only 5 out of about 340 - a small error",
    ],
    answer: "Because the prediction missed the actual demand by only 5 out of about 340 - a small error",
  },
  paired:
    "A model predicts a bake sale will sell 120 muffins. It actually sells 96. What is the residual, and does the model fit well? -> residual = 96 - 120 = -24; the model over-predicted by 24 out of 120, a noticeable miss, so the fit is only fair and the model should be adjusted.",
  faded:
    "A model predicts 250 concert tickets will sell; 262 actually sell. The residual is ___ and its small size compared with 250 suggests the fit is ___. -> 12; good",
};

export const ON9U05L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A model predicts snow shovelling demand as calls = 10 + 4s, where s is centimetres of snowfall. What does the model predict for s = 15?",
    answer: "70", accept: ["70 calls"],
    hints: [
      "Substitute s = 15 into the model.",
      "calls = 10 + 4 x 15.",
      "10 + 60 = 70.",
    ],
    wrongFeedback:
      "Substitute s = 15: calls = 10 + 4 x 15 = 10 + 60 = 70.",
  },
  {
    n: 2, type: "short",
    question: "A model predicted 180 website visits for a Peterborough bakery on Saturday. The actual number was 171. What is the residual (actual - predicted)?",
    answer: "-9", accept: ["-9 visits"],
    hints: [
      "Residual = actual - predicted.",
      "Residual = 171 - 180.",
      "171 - 180 = -9.",
    ],
    wrongFeedback:
      "Residual = actual - predicted = 171 - 180 = -9. The negative sign shows the model over-predicted by 9.",
  },
  {
    n: 3, type: "mc",
    question: "Model P has residuals of 1, -2, 2, and 0 on its four data points. Model Q has residuals of 15, -18, 12, and -20 on the same data. Which model fits better, and why?",
    choices: [
      "Model Q, because its residuals are larger numbers",
      "Model P, because its predictions stay much closer to the actual values",
      "They fit equally, because both have four residuals",
    ],
    answer: "Model P, because its predictions stay much closer to the actual values",
    hints: [
      "Fit is about how close predictions are to actual values.",
      "Small residuals mean predictions nearly match reality.",
      "Model P's errors are all within 2; Model Q's reach 20.",
    ],
    wrongFeedback:
      "Fit is judged by residual size: Model P's predictions are within 2 of actual values, while Model Q's miss by up to 20. Model P fits better.",
  },
  {
    n: 4, type: "mc",
    question: "A model of bus ridership was built using data from September to November in Kingston. Which is a genuine limitation of the model?",
    choices: [
      "It may not predict summer ridership well, because it was built only on fall data",
      "It uses numbers, which models should avoid",
      "It has an equation, so it cannot make predictions",
    ],
    answer: "It may not predict summer ridership well, because it was built only on fall data",
    hints: [
      "A limitation comes from the data range or the assumptions.",
      "Fall travel patterns differ from summer patterns, with school out and tourists arriving.",
      "Only one choice identifies a real weakness of the model.",
    ],
    wrongFeedback:
      "The model was built only on fall data, so its pattern may not hold in summer - a real limitation. Models are supposed to use numbers and equations; those are not limitations.",
  },
  {
    n: 5, type: "short",
    question: "A model for a car wash in Oshawa is washes = 25 + 3t, where t is the temperature in degrees Celsius above 10. What does the model predict for t = 8?",
    answer: "49", accept: ["49 washes"],
    hints: [
      "Substitute t = 8 into the model.",
      "washes = 25 + 3 x 8.",
      "25 + 24 = 49.",
    ],
    wrongFeedback:
      "Substitute t = 8: washes = 25 + 3 x 8 = 25 + 24 = 49.",
  },
  {
    n: 6, type: "mc",
    question: "A growth model was built from data for inputs between 0 and 10. A student uses it to predict the output for an input of 200. What is the correct judgement of this prediction?",
    choices: [
      "It is extrapolation far beyond the data, so it is unreliable",
      "It is the most reliable prediction the model can make",
      "It is wrong because 200 is an even number",
    ],
    answer: "It is extrapolation far beyond the data, so it is unreliable",
    hints: [
      "Compare the input 200 with the data range 0 to 10.",
      "Patterns often change outside the range where they were observed.",
      "Predicting far outside the data range has a specific name and risk.",
    ],
    wrongFeedback:
      "Using a model far outside its data range is extrapolation. The observed pattern may not continue to 200, so the prediction is unreliable - a limitation that must be reported.",
  },
  {
    n: 7, type: "mc",
    question: "A report on a model for predicting a school play's ticket sales states the prediction and the fit, but says nothing about limitations. Which addition would complete the report?",
    choices: [
      "A statement that the model assumes this year's audience behaves like last year's, and may fail if a competing event is scheduled the same night",
      "A longer list of ticket prices",
      "The names of the actors in the play",
    ],
    answer: "A statement that the model assumes this year's audience behaves like last year's, and may fail if a competing event is scheduled the same night",
    hints: [
      "A limitation names an assumption or a condition that could break the model.",
      "Prices and names do not say how the model could fail.",
      "Only one choice describes a way the prediction could go wrong.",
    ],
    wrongFeedback:
      "A complete report includes limitations: conditions or assumptions under which the model could fail, such as a competing event the same night. Ticket prices and cast names do not address the model's reliability.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "A model predicted 86 riders for a bus trip in Sarnia. The actual number of riders was 79. What is the residual (actual - predicted)?",
    answer: "-7", accept: ["-7 riders"],
    hints: [
      "Residual = actual - predicted.",
      "Residual = 79 - 86.",
      "79 - 86 = -7.",
    ],
    wrongFeedback:
      "Residual = actual - predicted = 79 - 86 = -7. The model over-predicted by 7 riders.",
  },
  {
    n: 9, type: "short",
    question: "After a mismatch, a model for library holds is adjusted: the old model was holds = 40 + 5w and the new model is holds = 40 + 8w, where w is weeks. What does the new model predict for week 6?",
    answer: "88", accept: ["88 holds"],
    hints: [
      "Use the adjusted model, not the old one.",
      "holds = 40 + 8 x 6.",
      "40 + 48 = 88.",
    ],
    wrongFeedback:
      "Use the adjusted model: holds = 40 + 8 x 6 = 40 + 48 = 88. The old rate of 5 no longer applies.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "A model built on 2 weeks of data from one small shop in Kenora is used to set inventory for every shop in Ontario for a full year. A reviewer says: 'This use goes beyond what the model can support.' Is the reviewer right? Answer right or wrong.",
    choices: ["Right", "Wrong"],
    answer: "Right",
    hints: [
      "Consider the model's data: 2 weeks, one small shop.",
      "The use covers many different shops and a whole year.",
      "A model supports predictions similar to its data, not vastly broader ones.",
    ],
    wrongFeedback:
      "The reviewer is right. A model built on 2 weeks from one small shop cannot reliably support province-wide, year-long decisions - the context and time span are far beyond its data. That is a limitation that must be reported.",
  },
];
