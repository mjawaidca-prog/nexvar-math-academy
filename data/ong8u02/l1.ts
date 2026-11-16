// Lesson ONG8U02 L1 - ON G8 D1.1 "identify situations involving one-variable
// data and situations involving two-variable data, and explain when each
// type of data is needed"
import type { PracticeItem } from "../u04";
import type { ONG8U02LessonData } from "./index";

export const ONG8U02L1_GOAL =
  "I can tell whether a question needs one-variable data or two-variable data, and explain what must be measured in each case.";

export const ONG8U02L1_VOCAB = [
  { term: "Variable", def: "something that is measured or recorded and can take different values, like height, time or score." },
  { term: "One-variable data", def: "data that records ONE measurement for each person or object, like the height of each student." },
  { term: "Two-variable data", def: "data that records TWO measurements for each person or object, like height AND shoe size for each student, so a relationship can be looked for." },
  { term: "Relationship", def: "a pattern linking two variables, like 'as hours of sleep go up, quiz scores tend to go up'." },
];

export const ONG8U02L1_TEACHING: ONG8U02LessonData["teaching"] = {
  workedExample:
    "Compare two questions. Question A: 'How tall are the students in our class?' To answer it you measure ONE thing for each student: height. That is one-variable data. Question B: 'Do taller students tend to have larger shoe sizes?' To answer it you must measure TWO things for EACH student: height and shoe size, kept together as a pair for that student. That is two-variable data. The method works because a relationship can only appear when both measurements belong to the same person or object - a list of heights and a separate list of shoe sizes from different people would tell you nothing about whether the two go together.",
  selfExplanation: {
    prompt: "Why must the two measurements in two-variable data come from the SAME student?",
    choices: [
      "Because a relationship is about how the two values go together for each student",
      "So the two lists end up with the same length on the page, which makes the table look neat and tidy",
      "Because measuring one student twice is faster than measuring two different students, so the data collection takes less time",
    ],
    answer: "Because a relationship is about how the two values go together for each student",
  },
  paired:
    "Question: 'Do students who sleep longer tend to score higher on quizzes?' One-variable or two-variable data? -> Two-variable: for each student you need BOTH hours of sleep AND quiz score, paired for that student.",
  faded:
    "Question: 'What is the most common favourite colour in the class?' This needs ___-variable data, because you record only ___ for each student. -> one; favourite colour",
};

export const ONG8U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which question needs TWO-variable data?",
    choices: [
      "How many siblings does each student have?",
      "Do students who read more minutes each day tend to have larger vocabularies?",
      "What is the favourite sport in the class?",
    ],
    answer: "Do students who read more minutes each day tend to have larger vocabularies?",
    hints: [
      "Look for a question that links TWO measurements together.",
      "Reading minutes is one measurement. Vocabulary size is a second one, for the same student.",
      "A 'tend to' question comparing two measurements needs two-variable data.",
    ],
    wrongFeedback:
      "Only the reading question links two measurements - minutes read and vocabulary size - for the same student. The other two questions each record just one thing per student.",
  },
  {
    n: 2, type: "mc",
    question: "A class records only each student's height to find the typical height. This is an example of...",
    choices: ["Two-variable data", "One-variable data", "Paired data"],
    answer: "One-variable data",
    hints: [
      "How many measurements are taken for each student?",
      "Height is the only measurement.",
      "One measurement per student = one-variable data.",
    ],
    wrongFeedback:
      "Only one measurement - height - is recorded for each student, so this is one-variable data. Two-variable data would need a second measurement, like shoe size, for each student too.",
  },
  {
    n: 3, type: "short",
    question: "For each tomato plant, Priya records the hours of sunlight it gets and its height after four weeks. How many variables is she recording for each plant?",
    answer: "2", accept: ["two", "2 variables", "two variables"],
    hints: [
      "Count the different measurements named for each plant.",
      "Hours of sunlight is one. Height after four weeks is another.",
      "She records 2 variables per plant.",
    ],
    wrongFeedback:
      "Priya records two measurements for every plant: hours of sunlight and height after four weeks. That is 2 variables, paired for each plant.",
  },
  {
    n: 4, type: "mc",
    question: "To answer 'Do students who practise piano longer tend to earn higher music marks?', what must be recorded for EACH student?",
    choices: [
      "Only the music mark",
      "Only the practice time",
      "Both the practice time and the music mark",
    ],
    answer: "Both the practice time and the music mark",
    hints: [
      "The question links two things. Both must be known for the same student.",
      "Practice time alone cannot show a link to marks.",
      "You need the pair: practice time AND music mark, for each student.",
    ],
    wrongFeedback:
      "A 'tend to' question needs both measurements for each student: practice time and music mark, kept as a pair. Either measurement on its own cannot show whether the two go together.",
  },
  {
    n: 5, type: "short",
    question: "Is the question 'What was the average temperature in Hamilton each day this week?' a one-variable or two-variable question? Answer with: one-variable or two-variable.",
    answer: "One-variable", accept: ["one variable", "one-variable data", "One variable"],
    hints: [
      "What is actually being measured and averaged?",
      "Only temperature is measured. The days are just when it was measured.",
      "One measurement - temperature - means one-variable.",
    ],
    wrongFeedback:
      "Only one quantity is measured: temperature. Listing it day by day does not add a second variable, so this is one-variable data.",
  },
  {
    n: 6, type: "mc",
    question: "Which data set is TWO-variable data?",
    choices: [
      "The masses of 20 backpacks, in kilograms",
      "For each car: its age in years and its selling price in dollars",
      "The number of pets owned by each family on a street",
    ],
    answer: "For each car: its age in years and its selling price in dollars",
    hints: [
      "Find the set where EACH object has two measurements.",
      "Backpacks have one measurement each. Families have one measurement each.",
      "Each car has an age AND a price - two paired measurements.",
    ],
    wrongFeedback:
      "The car data pairs two measurements - age and price - for each car, so it is two-variable data. The other sets record only one measurement for each object.",
  },
  {
    n: 7, type: "mc",
    question: "A coach wants to know whether players who train more hours per week tend to run a faster 100 m sprint. Which plan collects the right data?",
    choices: [
      "Record only the sprint time of each player",
      "Record the training hours of the team and, separately, the sprint times of a different team",
      "Record, for each player, their training hours per week and their sprint time",
    ],
    answer: "Record, for each player, their training hours per week and their sprint time",
    hints: [
      "The two measurements must belong to the same player to show a link.",
      "Separate lists from different teams can never be paired up.",
      "Pair training hours with sprint time for each player.",
    ],
    wrongFeedback:
      "The link can only be seen when training hours and sprint time are paired for the same player. Sprint times alone show no link, and lists from different teams cannot be matched.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Liam says: 'Recording only the daily temperature is enough to test whether hotter days bring more ice-cream sales.' (a) Is Liam right? Answer yes or no. (b) Name the second variable that is missing.",
    answer: "(a) No (b) Ice-cream sales",
    accept: ["No; ice-cream sales", "no, number of ice creams sold", "(a) No (b) Number of ice-cream sales"],
    hints: [
      "The claim links temperature to something else. Is that something else being recorded?",
      "Temperature is recorded. Sales are not.",
      "(a) No. (b) The missing variable is ice-cream sales.",
    ],
    wrongFeedback:
      "Liam is wrong: he records only temperature, so there is nothing to compare it with. Testing the claim needs two variables paired each day: temperature AND ice-cream sales. (a) No. (b) Ice-cream sales.",
  },
  {
    n: 9, type: "mc",
    question: "Which question can be answered with ONE-variable data alone?",
    choices: [
      "Do taller sunflower plants tend to have more leaves?",
      "What is the median number of books in students' backpacks?",
      "Does more rain mean fewer visitors to the outdoor pool?",
    ],
    answer: "What is the median number of books in students' backpacks?",
    hints: [
      "A median needs only one list of numbers.",
      "The sunflower and pool questions each link two measurements.",
      "Books per backpack is a single measurement per student.",
    ],
    wrongFeedback:
      "The median question needs just one measurement - number of books - for each student. The other two questions link two measurements, so they need two-variable data.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "A gym teacher wants to check whether taller basketball players tend to score more points per game. Which data set does she need?",
    choices: [
      "Each player's height only",
      "Each player's points per game only",
      "Each player's height paired with that same player's points per game",
    ],
    answer: "Each player's height paired with that same player's points per game",
    hints: [
      "'Tend to' means looking for a relationship between two variables.",
      "A relationship needs both values for the same player.",
      "Height AND points, paired player by player.",
    ],
    wrongFeedback:
      "Checking whether height and scoring go together requires two-variable data: each player's height paired with that same player's points per game. Either list alone cannot show a tendency.",
  },
];
