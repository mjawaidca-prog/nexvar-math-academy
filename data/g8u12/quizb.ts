// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G8U12-probability-events.md (outcome AB-G8-8PR1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G8U12_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A marble is drawn from a bag, put back, and drawn again: are the two draws independent or dependent? Give the reason in one phrase.",
    answer: "Independent", accept: ["Independent - replacing the marble restores the bag; the second draw's sample space is unchanged"],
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
    question: "A spinner with 4 equal sections is spun twice. Find P(section A on both spins) (the sections are A, B, C, D).",
    answer: "1/16", accept: ["1/16 (4 x 4 table = 16 pairs; (A,A) is 1)"],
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
    question: "A bag holds 4 red and 1 blue marble. Two marbles are drawn WITHOUT replacement. Jess says: \"The tree has 5 branches, then 5 branches again, so there are 25 outcomes and P(red on both draws) = 16/25.\" Find Jess's mistake and give the correct probability.",
    answer: "3/5", accept: ["Jess modelled WITH replacement. Without replacement the second draw has only 4 branches (one marble is gone), so the sample space has 5 x 4 = 20 outcomes - and the (same marble, same marble) pairs are impossible. Red-red = 4 x 3 = 12. Correct P = 12/20 = 3/5.", "12/20"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A bag holds 2 red and 3 blue marbles, all labelled. Two marbles are drawn WITHOUT replacement. Model the sample space and find P(the two marbles are the same colour). Show your counting.",
    answer: "2/5", accept: ["Total outcomes 5 x 4 = 20. Same colour: red-red = 2 x 1 = 2 outcomes; blue-blue = 3 x 2 = 6 outcomes. Favourable = 8. P = 8/20 = 2/5.", "8/20"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "A class list has 5 students, including Maya. Two students are picked in order as leader and then helper; no student is picked twice. Find P(Maya is the leader).",
    answer: "1/5", accept: ["1/5 (total ordered outcomes 5 x 4 = 20; Maya-first outcomes: Maya paired with each of the 4 other students = 4; 4/20 = 1/5)", "4/20"],
    hints: ["", "", ""],
  },
];
