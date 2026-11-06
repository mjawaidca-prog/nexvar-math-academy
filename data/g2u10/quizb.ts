// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G2U10-time-duration.md (outcome AB-G2-2T1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U10_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The Wednesdays in November are 4, 11, 18, 25. Remembrance Day is on the second Wednesday. What is the date?",
    answer: "November 11", accept: ["Nov 11"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Reading took 15 claps. Drawing took 15 claps. Compare the two durations.",
    answer: "About the same", accept: ["About the same time", "They took about the same time"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which unit can be trusted to measure a duration?",
    choices: ["A song sung the same way each time", "Claps that speed up", "Steps of different sizes"],
    answer: "A song sung the same way each time",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "One new picture was added to a winter count this winter. Now it has 7 pictures. How many winters does it record?",
    answer: "7 winters", accept: ["7"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A seed grew for 8 days. A sprout grew for 5 days. How many more days did the seed grow?",
    answer: "3 more days", accept: ["3", "3 days"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "February 2027 has 28 days. How many full weeks is that?",
    answer: "4 full weeks", accept: ["4 weeks", "4"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which is longer?",
    choices: ["3 weeks", "20 days", "They are the same"], answer: "3 weeks",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says December 2 comes before November 29, because 2 is less than 29. Is Sam right?",
    answer: "No - November 29 comes first, because November comes before December",
    accept: ["No. November comes before December in the year, so November 29 comes first.", "No"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Today is Monday, March 8. A concert is on March 22. How many days until the concert?",
    answer: "14 days", accept: ["14"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Finish both: (a) 2 weeks = ___ days. (b) Put in order from first to last: December 1, November 30, December 25.",
    answer: "(a) 14 days (b) November 30, December 1, December 25",
    accept: ["14 days; November 30, December 1, December 25", "14; November 30, December 1, December 25", "14 days. November 30, December 1, December 25", "14; Nov 30, Dec 1, Dec 25"],
    hints: ["", "", ""],
  },
];
