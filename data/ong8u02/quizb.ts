// Quiz B - second attempt form (parallel to Quiz A)
// ON G8 D1.1-D1.4 two-variable data. No hints in quizzes, by design.

import type { PracticeItem } from "../u04";

export const ONG8U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which question needs TWO-variable data?",
    choices: [
      "How many goals did the team score this season in total?",
      "Do players who attend more practices tend to score more goals?",
      "What is the most common jersey size on the team?",
    ],
    answer: "Do players who attend more practices tend to score more goals?",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A bean plant grows: Day 2 - 3 cm, Day 4 - 6 cm, Day 6 - 8 cm, Day 8 - 12 cm, Day 10 - 15 cm. What was the plant's height on Day 8, in cm?",
    answer: "12", accept: ["12 cm", "12 centimetres"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Use the bean plant table: Day 2 - 3 cm, Day 4 - 6 cm, Day 6 - 8 cm, Day 8 - 12 cm, Day 10 - 15 cm. How many centimetres did the plant grow from Day 2 to Day 10?",
    answer: "12", accept: ["12 cm", "12 centimetres"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Data - hours of sunshine and tomato yield in kg: (4, 10), (5, 16), (6, 21), (7, 27), (8, 32). Which description fits?",
    choices: ["Strong negative", "No relationship", "Strong positive"],
    answer: "Strong positive",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Data - laps swum in practice and race time in seconds: (5, 80), (10, 74), (15, 69), (20, 63), (25, 40). One point sits far below the pattern. Give that outlier in the form (laps, seconds).",
    answer: "(25, 40)", accept: ["25, 40", "(25,40)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which graph is best for showing whether students with more library visits tend to borrow more books, using paired measurements?",
    choices: ["A bar graph", "A scatter plot", "A pictograph"],
    answer: "A scatter plot",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "An infographic's scatter plot has no axis labels and no title. What is the main weakness?",
    choices: [
      "Readers cannot tell which variable is which or what the plot is about",
      "The plot uses points instead of bars",
      "The infographic is too short",
    ],
    answer: "Readers cannot tell which variable is which or what the plot is about",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - correlation verdict",
    question:
      "Data - age of a phone in years and its battery life in hours: (0, 20), (1, 17), (2, 14), (3, 11), (4, 8). The points fall steadily in an exact straight line. (a) Give the direction: positive or negative. (b) Give the strength: strong, weak or none.",
    answer: "(a) Negative (b) Strong",
    accept: ["negative; strong", "Negative and strong"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A table shows wind speed and kites sold: (10 km/h, 12), (20 km/h, 25), (30 km/h, 39), (40 km/h, 50). How many more kites were sold on the 40 km/h day than on the 10 km/h day?",
    answer: "38", accept: ["38 kites"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "An infographic uses a y-axis starting at 80 to show sales rising from 84 to 96, making the rise look huge. Which verdict is correct?",
    choices: [
      "It is fair - every number shown is real",
      "It is misleading - the cut scale exaggerates a modest rise",
      "It is fair - infographics may use any scale they like",
    ],
    answer: "It is misleading - the cut scale exaggerates a modest rise",
    hints: ["", "", ""],
  },
];
