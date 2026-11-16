// Quiz A - first attempt form
// ON G5 D1.4 infographics with relative-frequency tables and stacked-bar graphs; D1.1 sampling techniques for a representative sample; ON G5 D1.5 mean and median and mode(s) for whole-number and decimal data; D2.1 expressing probability with fractions and placing it on a probability line. No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG5U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Relative frequency means...",
    choices: ["A category's frequency divided by the total", "The biggest frequency in the table", "The total of all frequencies"],
    answer: "A category's frequency divided by the total",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Out of 50 students, 20 take a train. What percent take the train?",
    answer: "40%",
    accept: ["40", "40 percent"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Out of 50 students, 10 walk. Write the relative frequency of Walk as a fraction in lowest terms.",
    answer: "1/5",
    accept: ["one fifth"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "The segments of a stacked-bar graph add up to...",
    choices: ["The whole total", "Half the total", "10"],
    answer: "The whole total",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A stacked bar shows 50 students: Train 20, Bus 15, Walk 10. How many are in the Car segment?",
    answer: "5",
    accept: ["5 students", "five"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A game gives P(win) = 1/5. About how many wins would you predict in 50 plays?",
    answer: "10",
    accept: ["10 wins", "ten"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which probability is greater?",
    choices: ["7/10", "3/10", "5/10"],
    answer: "7/10",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Data: 2.2, 1.4, 2.8, 1.4, 2.2. (a) Find the mean. (b) Find the median.",
    answer: "(a) 2.0 (b) 2.2",
    accept: ["2.0; 2.2", "2; 2.2"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "The median of a data set is the...",
    choices: ["Middle value when the data are in order", "Most frequent value", "Total divided by the count"],
    answer: "Middle value when the data are in order",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A bag holds 6 red, 3 blue and 1 green counter (10 in all). (a) What is P(blue), in lowest terms? (b) Is blue more likely than green? Answer yes or no.",
    answer: "(a) 3/10 (b) Yes",
    accept: ["3/10; yes"],
    hints: ["", "", ""],
  },
];
