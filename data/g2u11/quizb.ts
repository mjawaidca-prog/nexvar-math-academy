// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G2U11-data-graphs.md (outcome AB-G2-2ST1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U11_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Who should you ask to collect first-hand data about your class's favourite books?",
    answer: "Everyone in the class", accept: ["Everyone", "Everyone in class"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Read the tally: |||| |||. How many is it?",
    answer: "7",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Games list: tag, ball, tag, ropes, ball, tag, ball, tag, ropes, tag. How many chose tag?",
    choices: ["3", "4", "5"], answer: "5",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A bar graph's bar for green stops at 7. How many votes did green get?",
    answer: "7 votes", accept: ["7"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Colour votes: red 5, blue 3, green 7, yellow 5. How many more votes did green get than red?",
    answer: "2 more votes", accept: ["2"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A pictograph row shows 6 stars. One star stands for one book. How many books does the row show?",
    answer: "6 books", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which graph uses dots above a number line?",
    choices: ["Dot plot", "Bar graph", "Pictograph"], answer: "Dot plot",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia collects data about favourite sport by asking only her two best friends. What is Mia's mistake?",
    choices: ["She asked only two people — class data needs answers from everyone in the class", "Mia is right — two friends speak for the class", "She should have asked her teacher instead"], answer: "She asked only two people — class data needs answers from everyone in the class",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Use the games list: tag, ball, tag, ropes, ball, tag, ball, tag, ropes, tag. How many students voted in all?",
    answer: "10 students", accept: ["10"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A dot plot shows books read: 0 books — 2 dots; 1 book — 6 dots; 2 books — 4 dots; 3 books — 3 dots. (a) How many students are shown in all? (b) How many students read exactly 1 book?",
    answer: "(a) 15 students (b) 6 students",
    accept: ["15 students; 6 students", "15; 6", "15 students. 6 students"],
    hints: ["", "", ""],
  },
];
