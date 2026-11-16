// Lesson ON9U05 L1 - ON G9 D2.1: describe the value of mathematical
// modelling and how it is used in real life to inform decisions.
import type { PracticeItem } from "../u04";
import type { ON9U05LessonData } from "./index";

export const ON9U05L1_GOAL =
  "I can explain how a mathematical model informs a real decision, and use a simple given model to judge what decision it supports.";

export const ON9U05L1_VOCAB = [
  { term: "Mathematical model", def: "a simplified mathematical description of a real situation - an equation, table or graph - used to make predictions." },
  { term: "Modelling cycle", def: "the loop of understanding a problem, analysing it, creating a model, testing and adjusting the model, and reporting what it shows." },
  { term: "Prediction", def: "a value the model gives for a situation that has not been measured yet." },
  { term: "Assumption", def: "something the model takes to be true without checking, like a constant rate of growth." },
];

export const ON9U05L1_TEACHING: ON9U05LessonData["teaching"] = {
  workedExample:
    "A transit agency in Toronto models morning bus riders with the relation riders = 120 + 15 x (minutes after 6:00 a.m.). Question: will one 180-rider bus be enough at 6:20 a.m.? Step 1: at 6:20, x = 20, so riders = 120 + 15 x 20 = 120 + 300 = 420. Step 2: compare with capacity: 420 riders is far more than one bus holds, so the model informs a decision - schedule at least 3 buses (3 x 180 = 540 seats) on that route by 6:20. The model is valuable because the decision is made before the crowd is standing at the stop. The method works because the model turns a pattern in past data into a prediction a planner can act on.",
  selfExplanation: {
    prompt: "Why is the model useful to the transit agency even though its prediction of 420 riders will not be exactly right?",
    choices: [
      "Models are only useful when they are exact, and this prediction of 420 riders is exact",
      "It gives an answer with no data at all, which is the fastest kind of model to build",
      "A close prediction still shows one bus is far too few, which is what the decision needs",
    ],
    answer: "A close prediction still shows one bus is far too few, which is what the decision needs",
  },
  paired:
    "A bakery models daily croissant sales as sales = 40 + 8d, where d is the number of days since a new office opened nearby. On day 5, how many croissants should the bakery prepare? -> 80 - sales = 40 + 8 x 5 = 80, so preparing about 80 matches the model's prediction.",
  faded:
    "A town models library visits as visits = 200 + 10w, where w is weeks since September. In week 6 the model predicts ___ visits, so staff should be scheduled for about that many. -> 260",
};

export const ON9U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which statement best describes the value of mathematical modelling?",
    choices: [
      "It replaces the need to ever collect real data",
      "It turns patterns in data into predictions that inform decisions before acting",
      "It guarantees the future will match the calculation exactly",
    ],
    answer: "It turns patterns in data into predictions that inform decisions before acting",
    hints: [
      "A model is built from data, and its predictions are estimates.",
      "Think about what a planner gains from a prediction.",
      "The value is deciding with a prediction in hand, not certainty.",
    ],
    wrongFeedback:
      "A model is built from real data and gives estimates, not guarantees. Its value is that predictions let people make informed decisions before they act.",
  },
  {
    n: 2, type: "short",
    question: "A school in London, Ontario models fundraiser earnings as earnings = 150 + 25n dollars, where n is the number of raffle tickets sold in hundreds. What does the model predict when n = 4?",
    answer: "250 dollars", accept: ["250", "$250", "250.0"],
    hints: [
      "Substitute n = 4 into the relation.",
      "earnings = 150 + 25 x 4.",
      "150 + 100 = 250 dollars.",
    ],
    wrongFeedback:
      "Substitute n = 4: earnings = 150 + 25 x 4 = 150 + 100 = 250 dollars.",
  },
  {
    n: 3, type: "mc",
    question: "A farmer models crop yield to decide how much storage space to rent before harvest. Which use of modelling is this?",
    choices: [
      "Using a prediction to make a decision in advance",
      "Using a model to change last year's yield",
      "Using a model instead of growing any crops",
    ],
    answer: "Using a prediction to make a decision in advance",
    hints: [
      "The decision - renting storage - happens before the yield is known.",
      "A model cannot change the past.",
      "The farmer is planning ahead using a predicted yield.",
    ],
    wrongFeedback:
      "The farmer uses the model's predicted yield to decide on storage before harvest. That is informing a real decision in advance - the core value of modelling. Models cannot change the past.",
  },
  {
    n: 4, type: "short",
    question: "A gym models new members as members = 30 + 6m, where m is months since opening. The gym can serve at most 90 new members with current staff. In which month does the model first predict the gym reaches 90?",
    answer: "10", accept: ["month 10", "10 months"],
    hints: [
      "Set the model equal to 90 and solve for m.",
      "30 + 6m = 90, so 6m = 60.",
      "m = 60 / 6 = 10.",
    ],
    wrongFeedback:
      "Solve 30 + 6m = 90: 6m = 60, so m = 10. The model predicts the gym reaches capacity in month 10.",
  },
  {
    n: 5, type: "mc",
    question: "A city models traffic on a bridge and predicts severe congestion in 3 years. Which decision is the model best placed to inform?",
    choices: [
      "What colour to paint the bridge",
      "Whether to start planning an additional crossing now",
      "The exact number of cars that will cross on a specific day in 3 years",
    ],
    answer: "Whether to start planning an additional crossing now",
    hints: [
      "Models give trends and estimates, not exact future counts.",
      "Congestion predictions matter for long-term planning decisions.",
      "Planning a crossing takes years, so a 3-year warning is useful for that decision.",
    ],
    wrongFeedback:
      "A congestion trend informs a planning decision - whether to start on another crossing. A model cannot give an exact car count years ahead, and paint colour is not a modelling question.",
  },
  {
    n: 6, type: "short",
    question: "A food truck models daily profit as profit = 45s - 200 dollars, where s is the number of sandwiches sold. What profit does the model predict for s = 20?",
    answer: "700 dollars", accept: ["700", "$700", "700.0"],
    hints: [
      "Substitute s = 20 into the relation.",
      "profit = 45 x 20 - 200.",
      "900 - 200 = 700 dollars.",
    ],
    wrongFeedback:
      "Substitute s = 20: profit = 45 x 20 - 200 = 900 - 200 = 700 dollars.",
  },
  {
    n: 7, type: "mc",
    question: "Which situation is a genuine use of mathematical modelling in real life?",
    choices: [
      "A weather service using a model to forecast tomorrow's rainfall so farmers can plan irrigation",
      "A student guessing a test mark without any information",
      "A shopkeeper pricing items by coin flip",
    ],
    answer: "A weather service using a model to forecast tomorrow's rainfall so farmers can plan irrigation",
    hints: [
      "Modelling needs data, a mathematical description, and a decision it informs.",
      "Guessing and coin flips use no model at all.",
      "The forecast is built from data and informs the irrigation decision.",
    ],
    wrongFeedback:
      "The weather forecast is built from data using a mathematical model, and it informs a real decision (irrigation). Guessing and coin flips involve no model.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "A rink models skate rentals as rentals = 20 + 5h, where h is hours open. The model predicts rentals for h = 6. The manager says: 'The model guarantees exactly that many pairs will be rented.' Is the manager right? Answer right or wrong.",
    choices: ["Right", "Wrong"],
    answer: "Wrong",
    hints: [
      "The model predicts 20 + 5 x 6 = 50 rentals.",
      "Ask what kind of statement a model makes about the future.",
      "A model gives an estimate, never a guarantee.",
    ],
    wrongFeedback:
      "The model predicts 50 rentals, but a prediction is an estimate based on past patterns - actual rentals will vary. A model informs the decision of how many skates to prepare; it never guarantees an exact outcome, so the manager is wrong.",
  },
  {
    n: 9, type: "short",
    question: "An arena models ticket sales as sales = 500 + 40d, where d is days since tickets went on sale. The arena holds 900 people. On which day does the model predict sales reach 900?",
    answer: "10", accept: ["day 10", "10 days"],
    hints: [
      "Set the model equal to the capacity, 900.",
      "500 + 40d = 900, so 40d = 400.",
      "d = 400 / 40 = 10.",
    ],
    wrongFeedback:
      "Solve 500 + 40d = 900: 40d = 400, so d = 10. The model predicts a sellout on day 10.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - value",
    question: "A clinic in Waterloo models patients needing appointments as patients = 12 + 3w, where w is weeks into flu season. Each doctor can see 6 patients per week on this program. In week 4, how many doctors does the model say are needed? (Round up: a part doctor still needs a whole doctor scheduled.)",
    answer: "4", accept: ["4 doctors"],
    hints: [
      "First find the predicted patients in week 4.",
      "patients = 12 + 3 x 4 = 24.",
      "24 patients / 6 per doctor = 4 doctors.",
    ],
    wrongFeedback:
      "Week 4 prediction: patients = 12 + 3 x 4 = 24. At 6 patients per doctor, 24 / 6 = 4 doctors are needed.",
  },
];
