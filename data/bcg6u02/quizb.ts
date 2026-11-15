// Quiz B - parallel retake form
// BC G6 "line graphs"
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG6U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A line graph shows rainfall: Monday: 5 mm, Tuesday: 9 mm, Wednesday: 9 mm, Thursday: 2 mm. Which two days tie for the most rain?",
    answer: "Tuesday and Wednesday", accept: ["Tue and Wed", "Tuesday & Wednesday", "Wednesday and Tuesday"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Using the same rainfall graph (Monday: 5 mm, Tuesday: 9 mm, Wednesday: 9 mm, Thursday: 2 mm), between which two days did the rainfall drop the most?",
    answer: "Wednesday to Thursday", accept: ["from Wednesday to Thursday", "Wed to Thu", "between Wednesday and Thursday"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A rising segment on a line graph means...",
    choices: ["The value stayed the same", "The value increased", "The value decreased", "The data ended"], answer: "The value increased",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "You are creating a line graph. Write the coordinates for Week 6 with a value of 17.",
    answer: "(6, 17)", accept: ["(6,17)", "6, 17"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Your data's biggest value is 58. Which y-axis scale fits best?",
    choices: ["0 to 50, by 5s", "0 to 58, by 1s", "0 to 20, by 2s", "0 to 60, by 10s"], answer: "0 to 60, by 10s",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A table of values shows points scored: Game 1: 6, Game 2: 10, Game 3: 8, Game 4: 12. What y-value is plotted at Game 3?",
    answer: "8", accept: ["8 points"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which title best fits a graph of a puppy's mass measured each week for 8 weeks?",
    choices: ["Puppies", "Numbers", "A Puppy's Mass Over 8 Weeks", "Week"], answer: "A Puppy's Mass Over 8 Weeks",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben meant to plot the point (3, 10), but he moved across 10 and up 3. What point did Ben actually mark? Write it as coordinates.",
    answer: "(10, 3)", accept: ["(10,3)", "10, 3"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A snow-depth graph shows Day 1: 20 cm and Day 3: 14 cm. How did the snow depth change from Day 1 to Day 3?",
    answer: "It decreased by 6 cm", accept: ["decreased by 6", "6 cm less", "down 6 cm", "6 cm decrease"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A table of values pairs Hour 4 with a temperature of 9 °C. Write the coordinates of that point. (b) A data set's largest value is 44 and your axis step is 4. What must the axis reach?",
    answer: "(a) (4, 9) (b) 44", accept: ["(4,9); 44", "(a) (4, 9). (b) 44 - the axis must reach at least 44, and 44 is itself a step of 4 (4 x 11)."],
    hints: ["", "", ""],
  },
];
