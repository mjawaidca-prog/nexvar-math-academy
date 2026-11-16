// Quiz B - parallel retake form
// ON G1 D1.1/D2.2 sorting by one attribute; predicting category frequencies for a different population of the same size. No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG1U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A sort shows: Apples 3, Pears 5, Grapes 4. The attribute used was kind of...",
    choices: ["Fruit", "Sweetness", "Price"],
    answer: "Fruit",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Apples 3, Pears 5, Grapes 4. How many items were sorted in all?",
    answer: "12",
    accept: ["12 items", "twelve"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which rule sorts by ONE attribute?",
    choices: ["By size: big blocks together, small blocks together", "By the blocks you like best", "Big blocks counted in both groups"],
    answer: "By size: big blocks together, small blocks together",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Seashells are sorted by colour: White 4, Pink 6, Grey 3. Which colour has the most shells?",
    answer: "Pink",
    accept: ["pink"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Class A has 12 students. Their pets: Dog 6, Cat 4, Fish 2. Class B also has 12 students. Which is the best prediction for Class B?",
    choices: ["Dog will likely be the most common pet again", "Fish will surely be the most common", "Class B will match Class A exactly, count for count"],
    answer: "Dog will likely be the most common pet again",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Your prediction was that Dog would be the most common pet in Class B. Class B data: Dog 7, Cat 3, Fish 2. Did the prediction hold? Answer yes or no.",
    answer: "Yes",
    accept: ["yes"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A first group had Winter as the most chosen season. The second group's data is: Winter 6, Summer 3, Fall 1. A prediction said Winter would be the most again. The prediction...",
    choices: ["Held - Winter is most again", "Failed - Summer is most", "Cannot be checked"],
    answer: "Held - Winter is most again",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ben sorts 12 cards by colour, but his groups add up to 13 because he counted one card twice. How many should his groups add up to?",
    answer: "12",
    accept: ["12 cards", "twelve"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "When data is sorted by one attribute, the category counts add up to...",
    choices: ["The total number of items sorted", "Double the number of items", "Zero"],
    answer: "The total number of items sorted",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Group 1 has 10 students. Sports played: Soccer 6, Hockey 3, Dance 1. Group 2 data: Soccer 4, Hockey 4, Dance 2. (a) Which sport would you predict to be the most played in Group 2? (b) Was it the ONLY most sport in Group 2? Answer (a) the sport (b) yes or no.",
    answer: "(a) Soccer (b) No",
    accept: ["Soccer; no", "soccer, no", "(a) Soccer (b) no"],
    hints: ["", "", ""],
  },
];
