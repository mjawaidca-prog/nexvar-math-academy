// Quiz B - parallel retake form
// US Algebra I HSS-ID (two-way tables, scatter plots, correlation, standard deviation)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USALG1U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A survey of 100 students recorded grade and how they get to school. Grade 11: Train 18, Car 32. Grade 12: Train 22, Car 28. What is the joint relative frequency of Grade 11 students who take the Train? Give your answer as a percent.",
    answer: "18%", accept: ["0.18", "18 percent"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A survey of 160 students recorded grade and whether they joined a club. Freshmen: Joined a club 45, Did not join 15. Seniors: Joined a club 40, Did not join 60. Among freshmen, what percent joined a club? Give your answer as a percent.",
    answer: "75%", accept: ["0.75", "75 percent"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A linear model for a bake sale is dollars = 45 + 4 x boxes sold. Predict the dollars raised for 6 boxes sold.",
    answer: "69", accept: ["$69", "69 dollars"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A student's actual quiz score was 55. The linear model predicted a score of 62. What is the residual?",
    answer: "-7", accept: ["-7 points"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A study finds a correlation coefficient of r = 0.12 between hours of TV watched and number of push-ups completed. How should r be interpreted?",
    choices: ["Very weak positive linear association", "Strong positive linear association", "Moderate negative linear association", "Perfect positive linear association"], answer: "Very weak positive linear association",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Find the population standard deviation of the data set 8, 12, 14, 16, 20.",
    answer: "4", accept: ["4.0"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Rope lengths follow a normal model with mean 50 inches and standard deviation 4 inches. About what percent of ropes fall between 46 and 54 inches? Give your answer as a percent.",
    answer: "68%", accept: ["68 percent", "about 68%"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A survey of 250 students recorded grade and how they get to school. Grade 9: Bus 50, Walk 75. Grade 10: Bus 75, Walk 50. Nina says: \"Among Grade 9 students, 20% take the Bus, because 50 / 250 = 20%.\" Find Nina's mistake: what is the correct percent of Grade 9 students who take the Bus?",
    answer: "40%", accept: ["0.40", "0.4", "40 percent", "Nina used the grand total 250 instead of the Grade 9 total 125. 50 / 125 = 40%."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Cities report that fires with more firefighters present tend to have more fire damage, and the two variables are strongly correlated. Which statement is correct?",
    choices: ["More firefighters cause more fire damage", "The size of the fire is a lurking variable: larger fires need more firefighters and cause more damage", "There is no association between firefighters and fire damage", "Fire damage causes cities to hire firefighters"], answer: "The size of the fire is a lurking variable: larger fires need more firefighters and cause more damage",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A fitted line for a test score is score = 10 + 8 x hours of review. (a) Predict the score for a student who reviewed for 4 hours. (b) That student actually scored 45. What is the residual?",
    answer: "(a) 42 (b) 3", accept: ["42; 3", "(a) 42 points (b) 3 points", "42; +3"],
    hints: ["", "", ""],
  },
];
