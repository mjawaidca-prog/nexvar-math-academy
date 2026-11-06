// Quiz A - first attempt form
// Transcribed from curriculum/content/G8U11-distribution-shape.md (outcomes AB-G8-8ST1.1/8ST1.2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U11_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A dot plot shows goals scored per game by a team: 0 goals: 1 dot; 1 goal: 2 dots; 2 goals: 6 dots; 3 goals: 2 dots; 4 goals: 1 dot. Describe the shape of the distribution.",
    answer: "Symmetric, with one peak (unimodal)", accept: ["Symmetric", "Symmetric (unimodal)"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "In a LEFT-skewed distribution, which statement is true?",
    choices: ["mean < median", "mean > median", "mean = median", "the mode is always the largest value"], answer: "mean < median",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A histogram of ages at a concert uses wide intervals (0-17, 18-35, 36-53, 54-71) and looks fairly flat. Redrawn with intervals of width 6 (0-5, 6-11, 12-17, ...), it shows a tall peak of young children. Explain how the same data can produce both pictures.",
    answer: "The wide intervals merge the young children's cluster with neighbouring ages into single bars, flattening the picture; the width-6 intervals separate the cluster out as its own bars", accept: ["The wide intervals merge the young children's cluster with neighbouring ages into single bars, flattening the picture; the width-6 intervals separate the cluster out as its own bars. The data never changed - interval size changed the visible shape.", "Wide intervals hide the young children's peak"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A player scored these points in 7 games: 4, 5, 7, 7, 8, 9, 44. Give the typical value that best represents the player's usual game, name the statistic you used, and say why in one sentence.",
    answer: "Median = 7 points", accept: ["Median = 7 points. The mean (84 / 7 = 12) is pulled up by the 44-point game; the distribution is skewed right, so the median typifies a usual game.", "7 (median)"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A category is 45% of a circle graph. What is its central angle?",
    answer: "162°", accept: ["162"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "In a survey, 9 of 36 students chose chess as their favourite club. What percent of the students chose chess?",
    answer: "25%", accept: ["25"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A bar graph and a circle graph show the same pet survey. The bar graph shows exact counts of pets owned; the circle graph shows shares of all students. Which graph answers the question \"What fraction of students own a dog?\" most directly, and why?",
    answer: "The circle graph", accept: ["The circle graph - it displays each category directly as a share of the whole; the bar graph's counts would have to be totalled and divided first."],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A dot plot piles up at the LOW values, with a few dots trailing off to the HIGH values. Kim says: \"It's skewed left, because the data is piled on the left.\" Find Kim's mistake and name the shape correctly.",
    answer: "Skewed right", accept: ["Kim named the skew for the PILE. Skew is named for the TAIL: the tail trails to the high values, so the distribution is skewed RIGHT.", "Skewed RIGHT"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A school has 400 students. A circle graph of how they get to school shows: Bus 55%, Walk 20%, Car 15%, Bike 10%. Find each category's central angle and the number of students in each category.",
    answer: "Angles: Bus 198°, Walk 72°, Car 54°, Bike 36°. Counts: Bus 220, Walk 80, Car 60, Bike 40", accept: ["Angles: Bus 198°, Walk 72°, Car 54°, Bike 36° (sum 360°). Counts: Bus 220, Walk 80, Car 60, Bike 40 (sum 400).", "198°, 72°, 54°, 36°; 220, 80, 60, 40"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Three sectors of a circle graph are 35%, 30% and 25% of the data. Find the fourth sector's percent and its central angle.",
    answer: "10%; 36°", accept: ["10% and 36°"],
    hints: ["", "", ""],
  },
];
