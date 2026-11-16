// Lesson ON9U05 L3 - ON G9 D2.4: determine ways to display and analyse the
// data in order to create a mathematical model to answer the original
// question of interest, taking into account the nature of the data, the
// context, and the assumptions made.
import type { PracticeItem } from "../u04";
import type { ON9U05LessonData } from "./index";

export const ON9U05L3_GOAL =
  "I can choose a suitable display for data, read a pattern from a table, and build and use a simple linear model that answers the original question.";

export const ON9U05L3_VOCAB = [
  { term: "Scatter plot", def: "a graph of paired measurements, like hours studied versus test score, used to look for a relationship between two quantities." },
  { term: "Linear model", def: "a relation of the form y = mx + b fitted to data that follows a roughly straight-line pattern." },
  { term: "Rate of change", def: "how much the output changes for each one-unit increase in the input - the m in y = mx + b." },
  { term: "Initial value", def: "the output when the input is 0 - the b in y = mx + b." },
];

export const ON9U05L3_TEACHING: ON9U05LessonData["teaching"] = {
  workedExample:
    "A driving school in Brampton records practice hours and the score on a hazard test: 1 hour -> 52, 2 hours -> 58, 3 hours -> 64, 4 hours -> 70. Step 1 - display: these are paired measurements, so a scatter plot is the right display; the points rise in a straight pattern. Step 2 - analyse: each extra hour adds 6 points, so the rate of change is 6. Working back to 0 hours: 52 - 6 = 46, the initial value. Step 3 - model: score = 46 + 6h. Step 4 - answer the original question ('how many hours for a score of 88?'): 46 + 6h = 88 gives 6h = 42, so h = 7 hours. The model assumes the steady gain of 6 points per hour continues - an assumption to state, since scores cannot grow forever.",
  selfExplanation: {
    prompt: "In the worked example, where did the 46 in the model score = 46 + 6h come from?",
    choices: [
      "It is the score recorded at 4 hours, copied straight from the table",
      "It is the value the pattern gives at 0 hours: 52 - 6",
      "It is the number of students surveyed by the driving school that week",
    ],
    answer: "It is the value the pattern gives at 0 hours: 52 - 6",
  },
  paired:
    "A table shows a plant's height: day 0 -> 3 cm, day 1 -> 5 cm, day 2 -> 7 cm, day 3 -> 9 cm. Write the linear model and predict the height on day 6. -> height = 3 + 2d (start 3 cm, growing 2 cm per day); on day 6, height = 3 + 2 x 6 = 15 cm.",
  faded:
    "A table shows taxi fare: 0 km -> $4, 1 km -> $6, 2 km -> $8, 3 km -> $10. The model is fare = 4 + ___ x km, and the fare for 7 km is ___. -> 2; 18",
};

export const ON9U05L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A student has paired data: minutes of practice per day and words typed per minute, for 20 students. Which display best shows whether the two quantities are related?",
    choices: ["A scatter plot", "A pie chart of favourite subjects", "A list of names in alphabetical order"],
    answer: "A scatter plot",
    hints: [
      "The data pairs two measurements for each student.",
      "A display for paired measurements plots one quantity against the other.",
      "Scatter plots are built for exactly this kind of data.",
    ],
    wrongFeedback:
      "Paired numerical measurements call for a scatter plot, which shows each student's two values as one point and reveals any relationship. The other choices do not display the pairing at all.",
  },
  {
    n: 2, type: "short",
    question: "A table shows savings: week 0 -> $20, week 1 -> $35, week 2 -> $50, week 3 -> $65. A linear model is savings = 20 + mw. What is the value of m?",
    answer: "15", accept: ["15 dollars per week", "$15"],
    hints: [
      "m is the rate of change - how much savings grow each week.",
      "Compare week 1 with week 0: 35 - 20.",
      "Each week adds $15, so m = 15.",
    ],
    wrongFeedback:
      "The rate of change is the weekly increase: 35 - 20 = 15 (and 50 - 35 = 15 confirms it). So m = 15.",
  },
  {
    n: 3, type: "short",
    question: "Using the model from a savings table, savings = 20 + 15w dollars after w weeks. What does the model predict after 6 weeks?",
    answer: "110 dollars", accept: ["110", "$110", "110.0"],
    hints: [
      "Substitute w = 6 into the model.",
      "savings = 20 + 15 x 6.",
      "20 + 90 = 110 dollars.",
    ],
    wrongFeedback:
      "Substitute w = 6: savings = 20 + 15 x 6 = 20 + 90 = 110 dollars.",
  },
  {
    n: 4, type: "mc",
    question: "Data show the number of ice-fishing huts on a lake each month from November to March. The question is how the count changes over the season. Which display fits the nature of this data best?",
    choices: [
      "A line graph of hut count against month",
      "A scatter plot of hut count against hut colour",
      "A bar graph of students' favourite months",
    ],
    answer: "A line graph of hut count against month",
    hints: [
      "The data track one quantity changing over time.",
      "Colour and favourite months are not in the data.",
      "Change over time is shown with the quantity plotted against time in order.",
    ],
    wrongFeedback:
      "The data measure one quantity over ordered time, so a line graph of count against month shows the seasonal change. The other displays use variables that are not part of the data or the question.",
  },
  {
    n: 5, type: "short",
    question: "A table shows a candle's height: hour 0 -> 18 cm, hour 1 -> 15 cm, hour 2 -> 12 cm, hour 3 -> 9 cm. The model is height = 18 + mh. What is the value of m?",
    answer: "-3", accept: ["-3 cm per hour"],
    hints: [
      "m is the change in height per hour.",
      "From hour 0 to hour 1 the height goes from 18 to 15.",
      "The change is 15 - 18 = -3, so m = -3.",
    ],
    wrongFeedback:
      "Each hour the candle loses 3 cm: 18 -> 15 -> 12 -> 9. The rate of change is -3, so m = -3.",
  },
  {
    n: 6, type: "mc",
    question: "A model is built from data on seedlings grown indoors under a lamp, assuming constant light and water. A student applies it to seedlings grown outdoors. Which statement is correct?",
    choices: [
      "The model may not fit, because the outdoor context breaks the model's assumptions",
      "The model must fit, because models work in every context",
      "The model may not fit, because outdoor plants are not plants",
    ],
    answer: "The model may not fit, because the outdoor context breaks the model's assumptions",
    hints: [
      "A model is created under stated assumptions about its context.",
      "Outdoors, light and water are not constant.",
      "Changing the context can break the assumptions the model rests on.",
    ],
    wrongFeedback:
      "The model was created assuming constant light and water. Outdoors those conditions change, so the assumptions no longer hold and the model may not fit - context and assumptions must be considered when creating and using a model.",
  },
  {
    n: 7, type: "short",
    question: "A table shows a delivery van's distance from a depot in Markham: hour 0 -> 0 km, hour 1 -> 55 km, hour 2 -> 110 km, hour 3 -> 165 km. The model is distance = md x hour, written distance = m x h. What is the value of m?",
    answer: "55", accept: ["55 km per hour", "55 km/h"],
    hints: [
      "m is the distance added each hour.",
      "From hour 0 to hour 1 the distance grows by 55 km.",
      "Each hour adds the same 55 km, so m = 55.",
    ],
    wrongFeedback:
      "The distance grows by a constant 55 km each hour (55, 110, 165), so the rate of change m is 55.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "A table shows a subscription's total cost: month 1 -> $30, month 2 -> $42, month 3 -> $54, month 4 -> $66. The linear model is cost = b + 12m. What is the value of b?",
    answer: "18", accept: ["18 dollars", "$18"],
    hints: [
      "b is the value the pattern gives at month 0.",
      "Work backwards from month 1 by subtracting one month's rate.",
      "b = 30 - 12 = 18.",
    ],
    wrongFeedback:
      "Each month adds 12, so working back from month 1: b = 30 - 12 = 18. Check: cost = 18 + 12 x 3 = 54, matching the table.",
  },
  {
    n: 9, type: "mc",
    question: "Data were collected on the heights of sunflowers each week for 8 weeks. A student fits the model height = 10 + 9w cm and uses it to answer 'How tall will a sunflower be in week 20?' Which concern about this use is most valid?",
    choices: [
      "The model assumes the same weekly growth continues far beyond the data, but real sunflowers stop growing",
      "Week 20 comes after week 8, and models cannot use future inputs",
      "The model is invalid because it has two numbers in it",
    ],
    answer: "The model assumes the same weekly growth continues far beyond the data, but real sunflowers stop growing",
    hints: [
      "The data cover weeks 0 to 8; week 20 is far outside that range.",
      "Ask what the model assumes about growth.",
      "Constant growth cannot continue indefinitely for a real plant.",
    ],
    wrongFeedback:
      "Creating and using a model must take its assumptions into account. This model assumes a constant 9 cm per week forever, but sunflowers mature and stop growing, so extending it to week 20 is unreliable. Models can use future inputs - the issue is the assumption, not the calendar.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - value",
    question: "A table shows a gym's members: month 0 -> 80, month 1 -> 95, month 2 -> 110, month 3 -> 125. Build the linear model (write it as members = b + m x month with numbers, where b is the initial value and m is the monthly rate). Then give the model's prediction for month 5. Answer like: members = 50 + 10 x month; month 5: 100.",
    answer: "members = 80 + 15 x month; month 5: 155",
    accept: ["80 + 15m; 155", "members = 80 + 15m, 155", "b = 80, m = 15; 155"],
    hints: [
      "b is the month 0 value, and m is the monthly increase.",
      "Members grow by 95 - 80 = 15 per month, starting from 80.",
      "Month 5: 80 + 15 x 5 = 80 + 75 = 155.",
    ],
    wrongFeedback:
      "Initial value b = 80 (month 0). Rate m = 95 - 80 = 15 per month. Model: members = 80 + 15 x month. Month 5 prediction: 80 + 75 = 155.",
  },
];
