// Quiz B - parallel retake form
// ON G5 D1.4 infographics with relative-frequency tables and stacked-bar graphs; D1.1 sampling techniques for a representative sample; ON G5 D1.5 mean and median and mode(s) for whole-number and decimal data; D2.1 expressing probability with fractions and placing it on a probability line. No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG5U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A representative sample is one that...",
    choices: ["Matches the population - all groups fairly included", "Includes only the researcher's friends", "Is as small as possible"],
    answer: "Matches the population - all groups fairly included",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Out of 60 students, 24 take the bus. What percent take the bus?",
    answer: "40%",
    accept: ["40", "40 percent"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Out of 60 students, 12 ride a bike. Write the relative frequency of Bike as a fraction in lowest terms.",
    answer: "1/5",
    accept: ["one fifth"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "In a stacked-bar graph, each segment shows...",
    choices: ["One category's share of the total", "A different total for each category", "Only the largest category"],
    answer: "One category's share of the total",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A stacked bar shows 60 students: Bus 24, Walk 18, Bike 12. How many are in the Car segment?",
    answer: "6",
    accept: ["6 students", "six"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A spinner gives P(win) = 3/10. About how many wins would you predict in 100 spins?",
    answer: "30",
    accept: ["30 wins", "thirty"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which probability is greater?",
    choices: ["4/9", "7/9", "5/9"],
    answer: "7/9",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Data: 3.5, 2.5, 4.5, 2.5, 2.0. (a) Find the mean. (b) Find the median.",
    answer: "(a) 3.0 (b) 2.5",
    accept: ["3.0; 2.5", "3; 2.5"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "A mean of 2.5 for a data set means...",
    choices: ["If the total were shared equally, each value would be 2.5", "Every value is 2.5", "The middle value is 2.5"],
    answer: "If the total were shared equally, each value would be 2.5",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A bag holds 5 red and 5 blue counters (10 in all). (a) What is P(red), in lowest terms? (b) Are red and blue equally likely? Answer yes or no.",
    answer: "(a) 1/2 (b) Yes",
    accept: ["1/2; yes"],
    hints: ["", "", ""],
  },
];
