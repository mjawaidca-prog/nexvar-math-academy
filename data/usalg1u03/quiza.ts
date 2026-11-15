// Quiz A - first attempt form
// US Algebra I HSS-ID (two-way tables, scatter plots, correlation, standard deviation)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USALG1U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A survey of 100 students recorded grade and how they get to school. Grade 9: Bus 24, Walk 26. Grade 10: Bus 30, Walk 20. What is the joint relative frequency of Grade 9 students who take the Bus? Give your answer as a percent.",
    answer: "24%", accept: ["0.24", "24 percent"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A survey of 200 students recorded grade and whether they eat breakfast. Grade 9: Eats breakfast 56, Skips breakfast 24. Grade 10: Eats breakfast 60, Skips breakfast 60. Among Grade 9 students, what percent eat breakfast? Give your answer as a percent.",
    answer: "70%", accept: ["0.70", "0.7", "70 percent"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A linear model for a test score is score = 30 + 7 x hours studied. Predict the score for a student who studied 4 hours.",
    answer: "58", accept: ["58 points"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A player's actual points in a game were 90. The linear model predicted 84 points. What is the residual?",
    answer: "6", accept: ["+6", "6 points"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A study finds a correlation coefficient of r = -0.88 between hours of practice and number of errors made. How should r be interpreted?",
    choices: ["Strong negative linear association", "Weak negative linear association", "Strong positive linear association", "No linear association"], answer: "Strong negative linear association",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find the population standard deviation of the data set 13, 15, 16, 17, 19.",
    answer: "2", accept: ["2.0"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Test scores follow a normal model with mean 60 and standard deviation 10. About what percent of scores fall between 40 and 80? Give your answer as a percent.",
    answer: "95%", accept: ["95 percent", "about 95%"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A survey of 200 students recorded school level and a favorite activity. Middle school: Outdoor 30, Indoor 70. High school: Outdoor 60, Indoor 40. Leo says: \"Among middle school students, 15% prefer outdoor activities, because 30 / 200 = 15%.\" Find Leo's mistake: what is the correct percent of middle school students who prefer outdoor activities?",
    answer: "30%", accept: ["0.30", "0.3", "30 percent", "Leo used the grand total 200 instead of the middle school total 100. 30 / 100 = 30%."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "In elementary schools, students with larger shoe sizes tend to have higher reading scores, and the two variables are strongly correlated. Which statement is correct?",
    choices: ["Larger shoes cause better reading", "Age is a lurking variable: older students have both larger shoes and higher reading scores", "There is no association between shoe size and reading scores", "Reading practice makes feet grow"], answer: "Age is a lurking variable: older students have both larger shoes and higher reading scores",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A fitted line for game points is points = 20 + 6 x games of practice. (a) Predict the points for a player with 5 games of practice. (b) That player actually scored 47 points. What is the residual?",
    answer: "(a) 50 (b) -3", accept: ["50; -3", "(a) 50 points (b) -3 points"],
    hints: ["", "", ""],
  },
];
