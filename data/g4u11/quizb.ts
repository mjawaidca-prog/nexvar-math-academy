// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G4U11-time-duration.md (outcome AB-G4-4T1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U11_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A clock's minute hand points at the 6 and its hour hand is halfway between the 9 and the 10. Write the time in words and as a digital time.",
    answer: "Half past 9; 9:30", accept: ["half past 9, 9:30", "Half past 9, 9:30"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A lesson starts at 6:05 and ends at 6:45. How long is the lesson?",
    answer: "40 minutes", accept: ["40 min", "40"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "4 minutes is the same as:",
    choices: ["40 seconds", "140 seconds", "240 seconds", "400 seconds"], answer: "240 seconds",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write \"quarter past 11\" as a digital time.",
    answer: "11:15",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Write 95 minutes in hours and minutes.",
    answer: "1 hour 35 minutes", accept: ["1 hour and 35 minutes"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A bike ride starts at 3:50 and ends at 4:25. How long is the ride?",
    answer: "35 minutes", accept: ["35 min", "35"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which duration is shorter?",
    choices: ["55 minutes", "1 hour", "They are equal"], answer: "55 minutes",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia finds the duration from 2:35 to 3:15 by subtracting like plain numbers: 315 - 235 = 80. She says the event lasted 80 minutes. Find Nia's mistake and give the correct duration.",
    answer: "40 minutes", accept: ["Nia borrowed 100 across the hour, but an hour holds only 60 minutes. Correct duration: 40 minutes", "40 min"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Swim practice starts at quarter past 4 and lasts 50 minutes. What time does it end?",
    answer: "5:05",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Write 1 hour 45 minutes in minutes only. (b) A stopwatch shows 180 seconds. How many minutes is that?",
    answer: "(a) 105 minutes (b) 3 minutes", accept: ["105 minutes; 3 minutes", "(a) 105 minutes; (b) 3 minutes"],
    hints: ["", "", ""],
  },
];
