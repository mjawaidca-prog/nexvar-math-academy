// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G3U13-data-graphs.md (outcome 3ST1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U13_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A dot plot shows how many laps students ran at gym. Stacks: 1 lap - 4 dots; 2 laps - 6 dots; 3 laps - 3 dots. How many students ran exactly 2 laps?",
    answer: "6", accept: ["6 students"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A bar graph titled \"Seasons Students Like Best\" has an axis counting by 1s. The bars stop at: Spring - 8, Summer - 12, Fall - 5, Winter - 7. How many students chose summer?",
    answer: "12", accept: ["12 students"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which of these is a statistical question?",
    choices: [
      "How tall is the teacher?",
      "What is 10 - 4?",
      "Which season do students in our class like best?",
      "What colour is the door?",
    ],
    answer: "Which season do students in our class like best?",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A bar graph titled \"Seasons Students Like Best\" has an axis counting by 1s. The bars stop at: Spring - 8, Summer - 12, Fall - 5, Winter - 7. How many more students chose summer than fall?",
    answer: "7", accept: ["7 more students", "7 more"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A dot plot shows how many laps students ran at gym. Stacks: 1 lap - 4 dots; 2 laps - 6 dots; 3 laps - 3 dots. How many students are shown on the laps dot plot in all?",
    answer: "13", accept: ["13 students"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Your class counts how many birds visit the school feeder in one morning. Is this first-hand or second-hand data?",
    answer: "First-hand data", accept: ["First-hand"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "The bars on the seasons bar graph are read using an axis that counts by:",
    choices: ["1s", "2s", "5s", "10s"],
    answer: "1s",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A dot plot shows goals scored: 0 goals - 2 dots, 1 goal - 5 dots, 2 goals - 3 dots. Bea says: \"10 players scored 2 goals, because there are 10 dots in all.\" Find Bea's mistake and give the correct number of players who scored 2 goals.",
    answer:
      "Bea used the total number of dots (all players) as the count for one value. The players who scored 2 goals are only the stack above 2, which has 3 dots - so 3 players.",
    accept: ["Bea used the total (10); 2 goals is 3 players", "3 players scored 2 goals", "3 players", "3", "Only 3 players"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Winter counts were kept on the Plains for many, many years. How did a winter count help a community remember its past?",
    answer:
      "Each year's picture stood for that year's most important event. Read in order, the pictures let the community remember what happened year by year - the story of its past.",
    accept: ["One picture per year for the year's most important event, read in order", "One picture per year, read in order", "The most important event of each year"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A dot plot shows pets per family: 0 pets - 3 dots, 1 pet - 7 dots, 2 pets - 2 dots. (a) Which number of pets has the tallest stack, and how many families does it show? (b) How many families are shown in all?",
    answer: "(a) 1 pet, with 7 families - the tallest stack. (b) 12 families in all.",
    accept: ["1 pet, 7 families; 12", "(a) 1 pet (7) (b) 12 families", "1 pet; 12"],
    hints: ["", "", ""],
  },
];
