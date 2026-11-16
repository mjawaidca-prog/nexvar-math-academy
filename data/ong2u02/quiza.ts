// Quiz A - first attempt form
// ON G2 D2.2 predicting whether the mode(s) of one population will be the same for a different population. No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG2U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The mode of a data set is...",
    choices: ["The value that appears most often", "The smallest value", "The value in the middle of the list"],
    answer: "The value that appears most often",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Colour votes: Blue 8, Red 5, Green 5. What is the mode?",
    answer: "Blue",
    accept: ["blue"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Snack votes: Chips 6, Fruit 6, Crackers 2. Name the modes.",
    answer: "Chips and Fruit",
    accept: ["fruit and chips", "Chips and Fruit - both with 6"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Data: 4, 2, 4, 6, 4, 2. What is the mode?",
    choices: ["4", "2", "6"],
    answer: "4",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "In Class A, the mode for favourite season is Winter. Class B is a different class in the same grade. Which is the best prediction?",
    choices: ["Class B's mode will likely be Winter too", "Class B's mode is certainly Winter", "Class B's mode must be Summer"],
    answer: "Class B's mode will likely be Winter too",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Your prediction was that the new class's mode would be Hats. New data: Hats 7, Caps 5, Toques 3. Did the prediction hold? Answer yes or no.",
    answer: "Yes",
    accept: ["yes"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Your prediction was that the new group's mode would be Dogs. New data: Dogs 3, Cats 8, Birds 4. What is the actual mode?",
    answer: "Cats",
    accept: ["cats"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Lena says the mode of A 5, B 5, C 2 is A, because A comes first. Is Lena right?",
    choices: ["No - A and B tie, so both are modes", "Yes - first always wins", "No - C is the mode"],
    answer: "No - A and B tie, so both are modes",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "In a data set, every value appears exactly twice. The data set has...",
    choices: ["No mode", "One mode", "Two modes only"],
    answer: "No mode",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Population A has 20 students. Seasons: Winter 9, Summer 6, Fall 5, so the mode is Winter. (a) What would you predict Population B's mode to be? (b) Population B data: Winter 7, Summer 8, Fall 5. Did the prediction hold? Answer (a) the season (b) yes or no.",
    answer: "(a) Winter (b) No",
    accept: ["Winter; no", "winter, no", "(a) Winter (b) no"],
    hints: ["", "", ""],
  },
];
