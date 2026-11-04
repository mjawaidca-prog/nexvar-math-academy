// Quiz A - first attempt form
// Transcribed from curriculum/content/G1U13-time-cycles.md (outcome 1T1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U13_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What part of the day comes after afternoon?",
    answer: "Evening", accept: ["evening"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Flowers are growing and baby birds are hatching. What season is it?",
    answer: "Spring", accept: ["spring"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which day comes after Wednesday?",
    choices: ["Tuesday", "Thursday", "Friday"], answer: "Thursday",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "What month comes after September?",
    answer: "October", accept: ["october"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Many First Nations families gather wild rice from the lakes. In what season do they gather it?",
    answer: "Fall", accept: ["fall", "autumn"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Kim lists the seasons: summer, spring, fall, winter. What is wrong?",
    answer: "Spring and summer are in the wrong spots. Spring comes first, before summer.",
    accept: ["Spring comes before summer - spring is first, summer is second", "Spring and summer are swapped"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which of these goes in a cycle, again and again?",
    choices: ["The days of the week", "One rainstorm", "One lost mitten"], answer: "The days of the week",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Name the days of the week in order. Start with Sunday.",
    answer: "Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday",
    accept: ["sunday, monday, tuesday, wednesday, thursday, friday, saturday"],
    hints: ["", "", ""],
  },
];
