// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G3U12-telling-time.md (outcome 3T1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U12_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many seconds are in 1 minute, and how many minutes are in 1 hour?",
    answer: "60 seconds; 60 minutes", accept: ["60 seconds and 60 minutes", "60; 60"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "The hour hand is almost at 11 and the minute hand points at 10. Write the time.",
    answer: "10:50",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "The hour hand is halfway between 5 and 6, and the minute hand points at 6. What time is it?",
    choices: ["5:06", "6:30", "5:30", "6:06"], answer: "5:30",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A clock shows 15 minutes past 3. How many minutes until 4 is it?",
    answer: "45 minutes until 4", accept: ["45", "45 minutes"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "It is 10:05 in the morning. Write the full time with a.m. or p.m.",
    answer: "10:05 a.m.", accept: ["10:05 am", "10:05a.m."],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "While the hour hand moves from 3 to 4, how many minutes does the minute hand travel?",
    answer: "60 minutes", accept: ["60"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "11:00 a.m. in the 24-hour cycle is:",
    choices: ["23:00", "11:00", "1:00", "12:00"], answer: "11:00",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sara reads a clock whose minute hand points at 8 and says, \"It is 8 minutes past the hour.\" Find Sara's mistake and give the correct minutes past.",
    answer: "The minute hand's number is not the minutes. Each number stands for 5 minutes: 8 x 5 = 40, so it is 40 minutes past the hour.",
    accept: ["40 minutes past the hour", "8 x 5 = 40 minutes past"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question:
      "Sara writes noon, 12:00 p.m., as 24:00 in the 24-hour cycle. Find Sara's mistake and write the correct time.",
    answer: "The 24-hour cycle counts hours 0 to 23 - 24 is never an hour. Noon stays 12:00.",
    accept: ["12:00", "Noon is 12:00"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Write 5:50 p.m. in the 24-hour cycle. (b) A board shows 16:05. Write it in a.m./p.m.",
    answer: "(a) 17:50 (b) 4:05 p.m.", accept: ["17:50; 4:05 p.m.", "17:50, 4:05 pm", "17:50. 4:05 p.m."],
    hints: ["", "", ""],
  },
];
