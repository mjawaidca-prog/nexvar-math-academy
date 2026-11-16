// Quiz A - first attempt form
// ON G1 D1.1/D2.2 sorting by one attribute; predicting category frequencies for a different population of the same size. No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG1U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A sort shows: Boots 4, Shoes 7, Sandals 3. What attribute was used to sort?",
    choices: ["Kind of footwear", "Colour of socks", "Size of feet"],
    answer: "Kind of footwear",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Boots 4, Shoes 7, Sandals 3. How many items were sorted in all?",
    answer: "14",
    accept: ["14 items", "fourteen"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which rule sorts by ONE attribute?",
    choices: ["By length: long ribbons together, short ribbons together", "By whatever you feel like at the moment", "Some ribbons go in two groups at once"],
    answer: "By length: long ribbons together, short ribbons together",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Leaves are sorted by colour: Green 6, Yellow 5, Brown 2. Which colour has the fewest leaves?",
    answer: "Brown",
    accept: ["brown"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Room 1 has 10 children. Their game choices: Tag 6, Hopscotch 2, Marbles 2. Room 2 also has 10 children. Which is the best prediction for Room 2?",
    choices: ["Tag will likely be the most chosen again", "Marbles will surely have all 10", "Room 2 will match Room 1 exactly, count for count"],
    answer: "Tag will likely be the most chosen again",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Your prediction was that Tag would be the most chosen game in Room 2. Room 2 data: Tag 5, Hopscotch 3, Marbles 2. Did the prediction hold? Answer yes or no.",
    answer: "Yes",
    accept: ["yes"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A first group had Cats as the most chosen pet. The second group's data is: Cats 7, Dogs 4, Fish 1. A prediction said Cats would be the most again. The prediction...",
    choices: ["Held - Cats is most again", "Failed - Dogs is most", "Cannot be checked"],
    answer: "Held - Cats is most again",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ana sorts 10 ribbons by colour, but her groups add up to 11 because she counted one ribbon twice. How many should her groups add up to?",
    answer: "10",
    accept: ["10 ribbons", "ten"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "In a sort by one attribute, each item goes in...",
    choices: ["Exactly one category", "Two categories", "The biggest category only"],
    answer: "Exactly one category",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Group 1 has 10 students. Favourite colours: Red 5, Blue 3, Green 2. Group 2 data: Red 4, Blue 4, Green 2. (a) Which colour would you predict to be the most in Group 2? (b) Was it the ONLY most colour in Group 2? Answer (a) the colour (b) yes or no.",
    answer: "(a) Red (b) No",
    accept: ["Red; no", "red, no", "(a) Red (b) no"],
    hints: ["", "", ""],
  },
];
