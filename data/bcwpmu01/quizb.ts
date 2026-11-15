// Quiz B - parallel retake form
// BC 10-WPM "experimental probability"
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCWPMU01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A coin is tossed 30 times and lands on tails 17 times. What is the experimental probability of tails?",
    answer: "17/30", accept: ["17 out of 30"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A spinner is spun 50 times and lands on yellow 20 times. What is the experimental probability of yellow, as a percent?",
    answer: "40%", accept: ["40", "0.4", "2/5", "20/50"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "What is the theoretical probability of rolling an even number (2, 4 or 6) on a fair die?",
    choices: ["1 out of 6", "2 out of 6", "3 out of 6", "Certain"], answer: "3 out of 6",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "In 25 draws from a game bag (counter replaced each time), red came up 9 times. What is the experimental probability of red?",
    answer: "9/25", accept: ["9 out of 25", "36%", "0.36"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which simulates a fair 50-50 outcome for a safety-inspection draw?",
    choices: ["Tossing a fair coin", "Rolling a die and counting only the 6s", "Asking a friend to decide", "Choosing the first item on the shelf"], answer: "Tossing a fair coin",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A game wheel is spun 150 times and the prize sector comes up 30 times. What is the experimental probability of the prize sector?",
    answer: "30/150", accept: ["1/5", "20%", "0.2", "30 out of 150"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "As the number of trials in an experiment grows larger and larger, the experimental probability usually...",
    choices: ["Moves farther and farther from the theoretical probability", "Becomes exactly 1", "Stops changing after 10 trials", "Gets closer to the theoretical probability"], answer: "Gets closer to the theoretical probability",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Owen spins a spinner with 5 equal sections 20 times and gets red 5 times. He says: \"The experimental probability of red is 5/5.\" Find Owen's mistake: what is the correct experimental probability?",
    answer: "5/20", accept: ["1/4", "5 out of 20", "25%", "Owen divided by the number of sections. Experimental probability divides by trials: red happened 5 times in 20 spins, so it is 5/20."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "In 45 games, a player won 18 times. How many games did the player NOT win?",
    answer: "27", accept: ["27 games"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A die is rolled 90 times and a 3 appears 12 times. What is the experimental probability of rolling a 3? (b) What is the theoretical probability of rolling a 3 on one roll?",
    answer: "(a) 12/90 (b) 1/6", accept: ["12/90; 1/6", "2/15; 1/6", "(a) 12/90 = 2/15. (b) 1/6."],
    hints: ["", "", ""],
  },
];
