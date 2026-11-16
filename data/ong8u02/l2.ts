// Lesson ONG8U02 L2 - ON G8 D1.2 "collect continuous data to answer
// questions of interest involving two variables, and organize the data
// sets as appropriate in a table of values"
import type { PracticeItem } from "../u04";
import type { ONG8U02LessonData } from "./index";

export const ONG8U02L2_GOAL =
  "I can plan how to collect continuous two-variable data and organize the paired measurements in a table of values.";

export const ONG8U02L2_VOCAB = [
  { term: "Continuous data", def: "measurements that can take any value in a range, like temperature, mass, time or height - not just whole-number counts." },
  { term: "Table of values", def: "a table that keeps each pair of measurements together in one row, one row for each person, object or time." },
  { term: "Paired measurements", def: "the two values that belong together, like the time and the temperature measured at that time." },
];

export const ONG8U02L2_TEACHING: ONG8U02LessonData["teaching"] = {
  workedExample:
    "Question of interest: 'How does a seedling's height change as the days pass?' Both variables are continuous: time in days and height in centimetres. Measure the SAME seedling at the same time each day and keep each pair together in a table of values: Day 0 - 2 cm, Day 5 - 5 cm, Day 10 - 9 cm, Day 15 - 14 cm, Day 20 - 20 cm. Now the table can be read: from Day 10 to Day 20 the seedling grew 20 - 9 = 11 cm. Keeping pairs in rows is what makes the table useful - mixing up the heights would destroy the pattern. The method works because continuous measurements taken in order show how one variable changes as the other changes.",
  selfExplanation: {
    prompt: "Why must each row of a table of values keep the two measurements together?",
    choices: [
      "So the table always has an even number of numbers in it, which makes it easier to print and share",
      "So the table fits neatly on one page without any rows spilling onto a second page",
      "So the pattern linking the two variables is not destroyed by mixing values up",
    ],
    answer: "So the pattern linking the two variables is not destroyed by mixing values up",
  },
  paired:
    "Using the seedling table (Day 0 - 2 cm, Day 5 - 5 cm, Day 10 - 9 cm, Day 15 - 14 cm, Day 20 - 20 cm): how much did the seedling grow from Day 0 to Day 15? -> 12 cm: 14 - 2 = 12.",
  faded:
    "A kettle of water cools: Time 0 min - 90 degrees, 10 min - 68 degrees, 20 min - 52 degrees. The temperature drop in the first 10 minutes is ___ degrees. -> 22",
};

export const ONG8U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which pair of variables are BOTH continuous measurements?",
    choices: [
      "Number of siblings and favourite colour",
      "Mass of a puppy in kilograms and its age in weeks",
      "Number of goals scored and jersey number",
    ],
    answer: "Mass of a puppy in kilograms and its age in weeks",
    hints: [
      "Continuous means measured on a scale, not counted or named.",
      "Mass in kilograms and age in weeks are both measured amounts.",
      "Counts and names are not continuous measurements.",
    ],
    wrongFeedback:
      "Mass (kilograms) and age (weeks) are both measured on a scale and can take decimal values, so both are continuous. Counts like goals and categories like favourite colour are not continuous.",
  },
  {
    n: 2, type: "short",
    question: "A cup of hot chocolate cools: Time 0 min - 84 degrees, 5 min - 72 degrees, 10 min - 63 degrees, 15 min - 56 degrees, 20 min - 50 degrees. What was the temperature after 10 minutes, in degrees?",
    answer: "63", accept: ["63 degrees", "63 degrees C"],
    hints: [
      "Find the row where the time is 10 min.",
      "Read across that row to the temperature.",
      "At 10 min the temperature is 63 degrees.",
    ],
    wrongFeedback:
      "In the table, the row for 10 min pairs with 63 degrees. Reading a table of values means following one row across so the pair stays together.",
  },
  {
    n: 3, type: "short",
    question: "Use the hot chocolate table: Time 0 min - 84 degrees, 5 min - 72 degrees, 10 min - 63 degrees, 15 min - 56 degrees, 20 min - 50 degrees. By how many degrees did the drink cool from 0 to 20 minutes?",
    answer: "34", accept: ["34 degrees", "34 degrees C"],
    hints: [
      "Start temperature minus end temperature.",
      "84 at 0 min, 50 at 20 min.",
      "84 - 50 = 34 degrees.",
    ],
    wrongFeedback:
      "The drink starts at 84 degrees and ends at 50 degrees, so it cooled by 84 - 50 = 34 degrees over the 20 minutes.",
  },
  {
    n: 4, type: "mc",
    question: "You want to test whether the length of a pendulum affects how long one swing takes. What is the best collection plan?",
    choices: [
      "Measure one pendulum once and record its length",
      "Use several different string lengths, and for each length measure the swing time, keeping each pair in one row",
      "Ask students to guess the swing time for each length",
    ],
    answer: "Use several different string lengths, and for each length measure the swing time, keeping each pair in one row",
    hints: [
      "A relationship needs the first variable to take several values.",
      "Each length must be paired with its own measured swing time.",
      "Vary the length, measure the time, keep the pairs together.",
    ],
    wrongFeedback:
      "To see how swing time changes with length, you need several lengths, a measured swing time for each, and each pair kept together in a row. One measurement shows no pattern, and guesses are not collected data.",
  },
  {
    n: 5, type: "short",
    question: "A cyclist records: Time 1 h - 18 km, 2 h - 35 km, 3 h - 54 km, 4 h - 71 km (time, distance from start). How far from the start was the cyclist after 3 hours, in km?",
    answer: "54", accept: ["54 km", "54 kilometres"],
    hints: [
      "Find the row for 3 h.",
      "Read the distance paired with 3 h.",
      "After 3 h the distance is 54 km.",
    ],
    wrongFeedback:
      "The row for 3 h pairs with 54 km. Each row of the table keeps one time with the distance measured at that time.",
  },
  {
    n: 6, type: "short",
    question: "Use the cyclist table: Time 1 h - 18 km, 2 h - 35 km, 3 h - 54 km, 4 h - 71 km. How many kilometres did the cyclist cover between the 2-hour mark and the 4-hour mark?",
    answer: "36", accept: ["36 km", "36 kilometres"],
    hints: [
      "Subtract the distance at 2 h from the distance at 4 h.",
      "71 km at 4 h, 35 km at 2 h.",
      "71 - 35 = 36 km.",
    ],
    wrongFeedback:
      "Distance at 4 h is 71 km and at 2 h is 35 km, so the cyclist covered 71 - 35 = 36 km in that stretch.",
  },
  {
    n: 7, type: "mc",
    question: "A student collects plant data but writes all the heights in one list and all the sunlight hours in a separate list, with no way to tell which height goes with which sunlight value. What is the problem?",
    choices: [
      "There is no problem - the two lists are all that matter",
      "The pairs are broken, so no relationship between sunlight and height can be found",
      "The table has too many rows",
    ],
    answer: "The pairs are broken, so no relationship between sunlight and height can be found",
    hints: [
      "A relationship lives in the pairing of the two values.",
      "If you cannot match a height to its sunlight hours, the pattern is lost.",
      "Broken pairs = no relationship can be studied.",
    ],
    wrongFeedback:
      "Two-variable data only works when each pair stays together. Two unmatched lists cannot show whether more sunlight goes with taller plants, because no height can be matched to its sunlight hours.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - table value",
    question:
      "Water is heated: Time 0 min - 18 degrees, 2 min - 34 degrees, 4 min - 51 degrees, 6 min - 67 degrees, 8 min - 84 degrees. (a) What is the temperature at 6 minutes? (b) How many degrees did the water gain between 2 and 8 minutes?",
    answer: "(a) 67 (b) 50",
    accept: ["67; 50", "(a) 67 degrees (b) 50 degrees", "67 and 50"],
    hints: [
      "(a) Read the row for 6 min. (b) Subtract the 2-minute temperature from the 8-minute temperature.",
      "(a) 67 degrees. (b) 84 - 34.",
      "(a) 67. (b) 84 - 34 = 50 degrees.",
    ],
    wrongFeedback:
      "(a) The 6-minute row reads 67 degrees. (b) From 34 degrees at 2 min to 84 degrees at 8 min is a gain of 84 - 34 = 50 degrees.",
  },
  {
    n: 9, type: "mc",
    question: "Which is the best question of interest for a two-variable continuous data collection?",
    choices: [
      "What is the favourite ice-cream flavour at the fair?",
      "How does the outside temperature change as the time of day changes?",
      "How many students ride the bus?",
    ],
    answer: "How does the outside temperature change as the time of day changes?",
    hints: [
      "Look for two measured variables changing together.",
      "Temperature and time of day are both continuous measurements.",
      "Flavours are categories and bus riders are a single count.",
    ],
    wrongFeedback:
      "Temperature against time of day pairs two continuous measurements, so it suits two-variable collection. Favourite flavour is a category, and the bus question is a single count - neither pairs two continuous variables.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A puppy is weighed each week: Week 1 - 2.4 kg, Week 2 - 3.1 kg, Week 3 - 3.9 kg, Week 4 - 4.6 kg, Week 5 - 5.4 kg. (a) What was the puppy's mass in Week 4? (b) How much mass did it gain from Week 1 to Week 5, in kg?",
    answer: "(a) 4.6 kg (b) 3.0 kg",
    accept: ["4.6; 3.0", "(a) 4.6 (b) 3", "4.6 kg and 3 kg"],
    hints: [
      "(a) Read the Week 4 row. (b) Subtract the Week 1 mass from the Week 5 mass.",
      "(a) 4.6 kg. (b) 5.4 - 2.4.",
      "(a) 4.6 kg. (b) 5.4 - 2.4 = 3.0 kg.",
    ],
    wrongFeedback:
      "(a) Week 4 pairs with 4.6 kg. (b) From 2.4 kg in Week 1 to 5.4 kg in Week 5, the gain is 5.4 - 2.4 = 3.0 kg.",
  },
];
