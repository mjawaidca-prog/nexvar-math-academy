// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G1U13-time-cycles.md (outcome 1T1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U13_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What part of the day comes after evening?",
    answer: "Night", accept: ["night"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "We wear shorts and swim outside. What season is it?",
    answer: "Summer", accept: ["summer"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which day comes after Friday?",
    choices: ["Saturday", "Thursday", "Sunday"], answer: "Saturday",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Leo lists the months: January, March, February, April. What is wrong?",
    choices: ["February and March are swapped — February comes before March", "Nothing is wrong", "April should be second"], answer: "February and March are swapped — February comes before March",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Many First Nations families make maple syrup from tree sap. In what season does the sap run?",
    answer: "Spring", accept: ["spring"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Omar says the seasons go: spring, summer, winter, fall. What is wrong?",
    choices: ["Winter and fall are swapped — fall comes after summer, and winter is last", "Nothing is wrong", "Summer should be last"], answer: "Winter and fall are swapped — fall comes after summer, and winter is last",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which of these goes in a cycle, again and again?",
    choices: ["The months of the year", "One haircut", "One spilled cup of juice"], answer: "The months of the year",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "Which list names the four seasons in order, starting with winter?",
    choices: ["Winter, spring, summer, fall", "Winter, summer, spring, fall", "Winter, fall, spring, summer"], answer: "Winter, spring, summer, fall",
    hints: ["", "", ""],
  },
];
