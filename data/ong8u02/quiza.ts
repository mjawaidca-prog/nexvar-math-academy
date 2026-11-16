// Quiz A - first attempt form
// ON G8 D1.1-D1.4 two-variable data. No hints in quizzes, by design.

import type { PracticeItem } from "../u04";

export const ONG8U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which question needs TWO-variable data?",
    choices: [
      "What is the average mass of the puppies in the litter?",
      "Do puppies that eat more grams of food per day tend to gain mass faster?",
      "How many puppies are in the litter?",
    ],
    answer: "Do puppies that eat more grams of food per day tend to gain mass faster?",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A swimmer improves: Week 1 - 4 laps, Week 2 - 7 laps, Week 3 - 9 laps, Week 4 - 12 laps, Week 5 - 14 laps. How many laps did the swimmer complete in Week 4?",
    answer: "12", accept: ["12 laps"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Use the swimmer table: Week 1 - 4 laps, Week 2 - 7 laps, Week 3 - 9 laps, Week 4 - 12 laps, Week 5 - 14 laps. How many more laps did the swimmer complete in Week 5 than in Week 1?",
    answer: "10", accept: ["10 laps"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Data - temperature in degrees and snow shovels sold: (-5, 90), (0, 75), (5, 55), (10, 35), (15, 20). Which description fits?",
    choices: ["Strong positive", "Strong negative", "No relationship"],
    answer: "Strong negative",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Data - hours of video-game practice and levels completed: (2, 20), (4, 26), (6, 32), (8, 38), (10, 70). One point sits far above the pattern. Give that outlier in the form (hours, levels).",
    answer: "(10, 70)", accept: ["10, 70", "(10,70)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which graph is best for showing how a plant's height changes with the amount of water it receives, using paired measurements?",
    choices: ["A scatter plot", "A pictograph", "A circle graph"],
    answer: "A scatter plot",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "An infographic about two-variable data shows a headline and a scatter plot, but no table and no source. What is the main weakness?",
    choices: [
      "Readers cannot check the exact numbers or where the data came from",
      "The infographic uses too many colours",
      "Scatter plots are not allowed in infographics",
    ],
    answer: "Readers cannot check the exact numbers or where the data came from",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - correlation verdict",
    question:
      "Data - minutes of daily reading and words learned per week: (10, 40), (20, 70), (30, 95), (40, 125), (50, 150). The points rise steadily and stay close to a straight line. (a) Give the direction: positive or negative. (b) Give the strength: strong, weak or none.",
    answer: "(a) Positive (b) Strong",
    accept: ["positive; strong", "Positive and strong"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A table shows rainfall and umbrellas sold: (5 mm, 30), (10 mm, 52), (15 mm, 71), (20 mm, 95). How many more umbrellas were sold on the 20 mm day than on the 5 mm day?",
    answer: "65", accept: ["65 umbrellas"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "A headline claims: 'Our data prove that reading more CAUSES every student to learn more words, with no other reason possible.' The data show a strong positive relationship between reading minutes and words learned. Is the claim justified?",
    choices: [
      "Yes - a strong relationship proves a single cause",
      "No - a relationship shows the variables move together; other factors could also play a part",
      "Yes - headlines may always claim causes",
    ],
    answer: "No - a relationship shows the variables move together; other factors could also play a part",
    hints: ["", "", ""],
  },
];
