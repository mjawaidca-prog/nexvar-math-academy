// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G8U12-probability-events.md (outcome AB-G8-8PR1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U12_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A card is drawn from a deck, shown, shuffled back in, and another card is drawn: are the two draws independent or dependent? Give the reason in one phrase.",
    answer: "Independent", accept: ["Independent - the card is returned and the deck restored; the second draw's sample space is unchanged"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A spinner has 2 equal sections labelled X and Y. It is spun twice. Write the sample space in set notation using ordered pairs.",
    answer: "S = {(X,X), (X,Y), (Y,X), (Y,Y)}", accept: ["{(X,X), (X,Y), (Y,X), (Y,Y)}"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A spinner with 5 equal sections (A, B, C, D, E) is spun twice. Find P(section C on both spins).",
    answer: "1/25", accept: ["1/25 (5 x 5 table = 25 pairs; (C,C) is 1)"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Two dice are rolled. Find P(the dice add to 5).",
    answer: "1/9", accept: ["1/9 (pairs summing to 5: (1,4), (2,3), (3,2), (4,1) - 4 of 36; 4/36 = 1/9)", "4/36"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Tiles lettered A, B, C, D, E are drawn two at a time without replacement. How many ordered outcomes are in the sample space?",
    answer: "20", accept: ["20 (5 first-draw outcomes x 4 remaining)"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A bag holds 4 black and 2 white marbles (labelled). Two marbles are drawn without replacement. Find P(black on both draws).",
    answer: "2/5", accept: ["2/5 (total outcomes 6 x 5 = 30; black-black = 4 x 3 = 12; 12/30 = 2/5)", "12/30"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A coin is flipped and a spinner with 3 equal sections (A, B, C) is spun. List every outcome in the sample space in which the coin shows tails.",
    answer: "(T,A), (T,B), (T,C)", accept: ["(T,A), (T,B), (T,C) - the 3 outcomes in the tails row of the table"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ruth says: \"There are 11 possible sums when two dice are rolled (2, 3, ..., 12), so P(the dice add to 11) = 1/11.\" Find Ruth's mistake and give the correct probability.",
    answer: "1/18", accept: ["The 11 sums are not equally likely, so they cannot serve as the counting space. The sample space is the 36 ordered pairs. Pairs summing to 11: (5,6), (6,5) - 2 pairs. Correct P = 2/36 = 1/18.", "2/36"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A bag holds 3 red and 2 blue marbles, all labelled. A marble is drawn, REPLACED, and drawn again. Find P(the two marbles are the same colour).",
    answer: "13/25", accept: ["Total endpoints 5 x 5 = 25. Same colour: red-red = 3 x 3 = 9 endpoints; blue-blue = 2 x 2 = 4 endpoints. Favourable = 13. P = 13/25.", "13/25 (with replacement: red-red 3/5 x 3/5 = 9/25, blue-blue 2/5 x 2/5 = 4/25; 9/25 + 4/25 = 13/25)"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A class list has 5 students, including Maya. Two students are picked in order as leader and then helper; no student is picked twice. Find P(Maya is the leader).",
    answer: "1/5", accept: ["1/5 (total ordered outcomes 5 x 4 = 20; Maya-first outcomes: Maya paired with each of the 4 other students = 4; 4/20 = 1/5)", "4/20"],
    hints: ["", "", ""],
  },
];
