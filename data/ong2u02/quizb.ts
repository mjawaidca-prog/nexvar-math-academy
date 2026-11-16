// Quiz B - parallel retake form
// ON G2 D2.2 predicting whether the mode(s) of one population will be the same for a different population. No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG2U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "To find the mode, you look for...",
    choices: ["The value with the highest frequency", "The value with the lowest frequency", "The last value collected"],
    answer: "The value with the highest frequency",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Fruit votes: Pear 9, Plum 4, Peach 5. What is the mode?",
    answer: "Pear",
    accept: ["pear"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Colour votes: Red 7, Blue 7, Yellow 1. Name the modes.",
    answer: "Red and Blue",
    accept: ["blue and red", "Red and Blue - both with 7"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Data: 5, 3, 5, 5, 3, 8. What is the mode?",
    choices: ["5", "3", "8"],
    answer: "5",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "In Group A, the mode for favourite game is Soccer. Group B is a different group of the same age. Which is the best prediction?",
    choices: ["Group B's mode will likely be Soccer too", "Group B's mode is certainly Soccer", "Group B cannot have the same mode as Group A"],
    answer: "Group B's mode will likely be Soccer too",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Your prediction was that the new group's mode would be Soccer. New data: Soccer 8, Hockey 6, Dance 2. Did the prediction hold? Answer yes or no.",
    answer: "Yes",
    accept: ["yes"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Your prediction was that the new class's mode would be Pizza. New data: Pizza 4, Pasta 9, Salad 3. What is the actual mode?",
    answer: "Pasta",
    accept: ["pasta"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Omar says the mode of X 6, Y 6, Z 4 is X, because X is written first. Is Omar right?",
    choices: ["No - X and Y tie, so both are modes", "Yes - first always wins", "No - Z is the mode"],
    answer: "No - X and Y tie, so both are modes",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "In a data set, every value appears the same number of times. The data set has...",
    choices: ["No mode", "Exactly one mode", "A mode for every value"],
    answer: "No mode",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Population A: Dogs 10, Cats 6, Fish 4, so the mode is Dogs. (a) What would you predict Population B's mode to be? (b) Population B data: Dogs 5, Cats 9, Fish 6. Did the prediction hold? Answer (a) the pet (b) yes or no.",
    answer: "(a) Dogs (b) No",
    accept: ["Dogs; no", "dogs, no", "(a) Dogs (b) no"],
    hints: ["", "", ""],
  },
];
