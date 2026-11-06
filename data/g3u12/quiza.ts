// Quiz A - first attempt form
// Transcribed from curriculum/content/G3U12-telling-time.md (outcome 3T1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U12_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many minutes are in 1 hour, and how many seconds are in 1 minute?",
    answer: "60 minutes; 60 seconds", accept: ["60 minutes and 60 seconds", "60; 60"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "The hour hand is just past 8 and the minute hand points at 4. Write the time.",
    answer: "8:20",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "The hour hand is just past 2 and the minute hand points at 7. What time is it?",
    choices: ["2:07", "7:10", "2:35", "3:35"], answer: "2:35",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A clock shows 40 minutes past 5. How many minutes until 6 is it?",
    answer: "20 minutes until 6", accept: ["20", "20 minutes"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "It is 4:30 in the afternoon. Write the full time with a.m. or p.m.",
    answer: "4:30 p.m.", accept: ["4:30 pm", "4:30p.m."],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "The minute hand makes one full turn. How many minutes is that?",
    answer: "60 minutes", accept: ["60"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "8:00 p.m. in the 24-hour cycle is:",
    choices: ["8:00", "18:00", "20:00", "12:00"], answer: "20:00",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben reads a clock whose minute hand points at 6 and says, \"It is 6 minutes past the hour.\" Find Ben's mistake and give the correct minutes past.",
    answer: "The minute hand's number is not the minutes. Each number stands for 5 minutes: 6 × 5 = 30, so it is 30 minutes past the hour.",
    accept: ["30 minutes past the hour", "6 × 5 = 30 minutes past"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A bus leaves at 6:20 p.m. The sign at the stop uses the 24-hour cycle. What time does the sign show?",
    answer: "18:20",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Write 9:15 p.m. in the 24-hour cycle. (b) A board shows 14:40. Write it in a.m./p.m.",
    answer: "(a) 21:15 (b) 2:40 p.m.", accept: ["21:15; 2:40 p.m.", "21:15, 2:40 pm", "21:15. 2:40 p.m."],
    hints: ["", "", ""],
  },
];
