// Quiz A - first attempt form
// ON G3 D1.1 sorting by two and three attributes using tables and logic diagrams including Venn, Carroll and tree diagrams; ON G3 D1.4 mean and mode(s) for whole-number data; D2.2 predicting whether mean and mode(s) will be the same for different populations. No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG3U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Two overlapping circles in a Venn diagram show...",
    choices: ["How data sorts by two attributes, including what fits both", "Only one attribute", "A picture with no data"],
    answer: "How data sorts by two attributes, including what fits both",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A Venn diagram shows: Art only 8, Music only 4, Both art and music 6, Neither 2. How many students take art in all?",
    answer: "14",
    accept: ["14 students", "fourteen"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A Venn diagram shows: Art only 8, Music only 4, Both 6, Neither 2. How many students were surveyed in all?",
    answer: "20",
    accept: ["20 students", "twenty"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A Carroll diagram sorts data by...",
    choices: ["Two attributes at the same time", "One attribute only", "No attributes"],
    answer: "Two attributes at the same time",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A Carroll diagram of pets shows: Fur and Outdoors 2, No fur and Outdoors 5. How many pets live outdoors in all?",
    answer: "7",
    accept: ["7 pets", "seven"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Data: 4, 9, 2, 7. Each value appears once. The mode is...",
    choices: ["There is no mode", "4", "9"],
    answer: "There is no mode",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Find the modes of: 2, 2, 4, 6, 6, 9.",
    answer: "2 and 6",
    accept: ["6 and 2", "2 and 6 - both appear twice"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Data: 4, 4, 7, 4, 6. (a) Find the mean. (b) Find the mode.",
    answer: "(a) 5 (b) 4",
    accept: ["5; 4", "mean 5, mode 4"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Class A has mean 5 and mode 5. Class B is a different class in the same school. The best prediction is...",
    choices: ["Class B's mean and mode will likely match, but not for sure", "Class B's mean is certainly 5", "Class B has no mode"],
    answer: "Class B's mean and mode will likely match, but not for sure",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Your prediction was that the new class would have mean 5 and mode 5. New data: 5, 7, 3, 5, 5. (a) Did the mean match? Answer yes or no. (b) Did the mode match? Answer yes or no.",
    answer: "(a) Yes (b) Yes",
    accept: ["Yes; yes", "yes, yes"],
    hints: ["", "", ""],
  },
];
