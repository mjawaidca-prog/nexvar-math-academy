// Quiz A - first attempt form
// Transcribed from curriculum/content/G4U11-time-duration.md (outcome AB-G4-4T1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U11_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A clock's minute hand points at the 3 and its hour hand is just past the 5. Write the time in words (using \"quarter\") and as a digital time.",
    answer: "Quarter past 5; 5:15", accept: ["quarter past 5, 5:15", "Quarter past 5, 5:15"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A game starts at 2:20 and ends at 2:50. How long does the game last?",
    answer: "30 minutes", accept: ["30 min", "30"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "3 minutes is the same as:",
    choices: ["30 seconds", "180 seconds", "300 seconds", "103 seconds"], answer: "180 seconds",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Write \"quarter to 8\" as a digital time.",
    answer: "7:45",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Write 150 minutes in hours and minutes.",
    answer: "2 hours 30 minutes", accept: ["2 hours and 30 minutes"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A walk starts at 9:40 and ends at 10:15. How long is the walk?",
    answer: "35 minutes", accept: ["35 min", "35"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which duration is longer?",
    choices: ["70 minutes", "1 hour 5 minutes", "They are equal"], answer: "70 minutes",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai finds the duration from 4:45 to 5:20 by subtracting like plain numbers: 520 - 445 = 75. He says the event lasted 75 minutes. Find Kai's mistake and give the correct duration.",
    answer: "35 minutes", accept: ["Kai borrowed 100 across the hour, but an hour holds only 60 minutes. Correct duration: 35 minutes", "35 min"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A cartoon starts at half past 2 and lasts 40 minutes. What time does it end?",
    answer: "3:10",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Write 2 hours 15 minutes in minutes only. (b) A timer counts 240 seconds. How many minutes is that?",
    answer: "(a) 135 minutes (b) 4 minutes", accept: ["135 minutes; 4 minutes", "(a) 135 minutes; (b) 4 minutes"],
    hints: ["", "", ""],
  },
];
