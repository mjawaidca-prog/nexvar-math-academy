// Quiz A - first attempt form
// Transcribed from curriculum/content/G2U10-time-duration.md (outcome AB-G2-2T1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U10_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The Mondays in October are 5, 12, 19, 26. A class trip is on the third Monday. What is the date?",
    answer: "October 19", accept: ["Oct 19"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A song lasts 8 claps. A dance lasts 13 claps. Which lasts shorter?",
    answer: "The song", accept: ["Song"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which is the best unit to time a short task?",
    choices: ["A steady clap beat, the same each time", "Counting clouds", "A song sung fast, then slow"],
    answer: "A steady clap beat, the same each time",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A winter count shows 6 pictures. Each picture stands for one winter. How many winters does it record?",
    answer: "6 winters", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "The fair is in 3 days. The parade is in 1 week (7 days). How many more days until the parade than until the fair?",
    answer: "4 more days", accept: ["4", "4 days"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "How many days are in 2 weeks?",
    answer: "14 days", accept: ["14"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which date comes last?",
    choices: ["November 2", "October 30", "November 20"], answer: "November 20",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana says November 3 comes before October 28, because 3 is less than 28. Is Ana right?",
    answer: "No - October 28 comes first, because October comes before November",
    accept: ["No. October comes before November in the year, so October 28 comes first. Ana compared only the day numbers; the month decides first.", "No"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A camp starts on July 6 and lasts 1 week (7 days). On what date does the camp end?",
    answer: "July 13", accept: ["Jul 13"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Finish both: (a) 1 year = ___ months. (b) A visit lasted 9 claps and a game lasted 9 claps. Compare the two durations.",
    answer: "(a) 12 months (b) About the same - the counts are equal, so the durations are equal",
    accept: ["12 months; about the same", "12; about the same", "12 months. About the same", "12 months; the durations are equal"],
    hints: ["", "", ""],
  },
];
