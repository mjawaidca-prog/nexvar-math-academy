// Quiz A - first attempt form
// Transcribed from curriculum/content/G2U11-data-graphs.md (outcome AB-G2-2ST1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U11_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Which question can be answered by asking everyone in class? Write its letter. (a) \"What colour is my hat?\" (b) \"Which game do you like best?\"",
    answer: "b", accept: ["(b)", "B", "Which game do you like best?"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Read the tally: one bundle of five and 1 more mark. How many is it?",
    answer: "6",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Pet votes: dogs 8, cats 6, fish 4, no pet 2. How many students voted?",
    choices: ["18", "20", "22"], answer: "20",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "In a pictograph, one face stands for one student. The row for soccer shows 7 faces. How many students chose soccer?",
    answer: "7 students", accept: ["7"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Use the pet votes: dogs 8, cats 6, fish 4, no pet 2. How many more students chose dogs than cats?",
    answer: "2 more students", accept: ["2"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A dot plot shows 5 dots above \"2 pets.\" How many students have 2 pets?",
    answer: "5 students", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which part of a pictograph tells what each picture stands for?",
    choices: ["The title", "The legend", "The axis"], answer: "The legend",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben collects data about favourite fruit by asking only his two best friends. What is Ben's mistake?",
    choices: ["He asked only two people — class data needs answers from everyone in the class", "Ben is right — two friends speak for the class", "He should have asked his teacher instead"], answer: "He asked only two people — class data needs answers from everyone in the class",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A table shows three days of weather counts: sunny 6, cloudy 5, rainy 4. How many days were counted in all?",
    answer: "15 days", accept: ["15"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A bar graph shows favourite fruit: apple 9, banana 2, grapes 4. (a) How many students voted in all? (b) Which fruit got the fewest votes?",
    answer: "(a) 15 students (b) Banana",
    accept: ["15 students; Banana", "15; Banana", "15 students. Banana"],
    hints: ["", "", ""],
  },
];
