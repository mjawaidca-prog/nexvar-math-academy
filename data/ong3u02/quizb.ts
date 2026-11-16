// Quiz B - parallel retake form
// ON G3 D1.1 sorting by two and three attributes using tables and logic diagrams including Venn, Carroll and tree diagrams; ON G3 D1.4 mean and mode(s) for whole-number data; D2.2 predicting whether mean and mode(s) will be the same for different populations. No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG3U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The overlap in the middle of a Venn diagram holds items that...",
    choices: ["Fit both attributes", "Fit neither attribute", "Have not been sorted yet"],
    answer: "Fit both attributes",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A Venn diagram shows: Dance only 5, Choir only 7, Both dance and choir 4, Neither 4. How many students are in dance in all?",
    answer: "9",
    accept: ["9 students", "nine"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A Venn diagram shows: Dance only 5, Choir only 7, Both 4, Neither 4. How many students were surveyed in all?",
    answer: "20",
    accept: ["20 students", "twenty"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "In a Carroll diagram, the rows show one attribute and the columns show...",
    choices: ["A second attribute", "The same attribute again", "Nothing - columns are decoration"],
    answer: "A second attribute",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A Carroll diagram of toy vehicles shows: Has wheels and Red 5, No wheels and Red 3. How many red vehicles are there in all?",
    answer: "8",
    accept: ["8 vehicles", "eight"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Data: 1, 4, 6, 9. Each value appears once. The mode is...",
    choices: ["There is no mode", "1", "9"],
    answer: "There is no mode",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Find the modes of: 5, 5, 2, 8, 8, 3.",
    answer: "5 and 8",
    accept: ["8 and 5", "5 and 8 - both appear twice"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Data: 3, 8, 8, 3, 8. (a) Find the mean. (b) Find the mode.",
    answer: "(a) 6 (b) 8",
    accept: ["6; 8", "mean 6, mode 8"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Group A has mean 6 and mode 8. Group B is a different group doing the same activity. The best prediction is...",
    choices: ["Group B's mean and mode will likely match, but not for sure", "Group B's mean is certainly 6", "Group B's results cannot be predicted at all"],
    answer: "Group B's mean and mode will likely match, but not for sure",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Your prediction was that the new group would have mean 6 and mode 6. New data: 10, 2, 6, 4, 8. (a) Did the mean match? Answer yes or no. (b) Did the mode match? Answer yes or no.",
    answer: "(a) Yes (b) No",
    accept: ["Yes; no", "yes, no"],
    hints: ["", "", ""],
  },
];
