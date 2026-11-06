// Quiz A - first attempt form
// Transcribed from curriculum/content/G1U14-data.md (outcome 1ST1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U14_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Ella wonders: \"How many kids in our class wear boots today?\" Can our class answer it by asking and counting? Yes or no.",
    answer: "Yes", accept: ["yes"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A class voted: bus 8, walk 6, car 4. How many kids voted in all?",
    answer: "18",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A pictograph shows: birds row 5 pictures, fish row 5 pictures. Which is true?",
    choices: ["Birds have more", "Fish have more", "They are equal"], answer: "They are equal",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A concrete graph has a row of 9 cubes. The row beside it has 4 cubes. How many more cubes are in the bigger row?",
    answer: "5",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Ten kids chose a pet: dogs 5, cats 3, fish 2. How many kids did NOT choose dogs?",
    answer: "5",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "A pictograph shows 3 votes with 6 pictures — two pictures for each kid, \"to make it pretty.\" What is wrong?",
    choices: ["One picture must stand for one answer — 3 votes need 3 pictures", "Pictures must not be pretty", "Nothing is wrong"], answer: "One picture must stand for one answer — 3 votes need 3 pictures",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "What do we do FIRST to answer a wondering?",
    choices: ["Ask the question and gather answers", "Draw the pictograph", "Count the pictures in a graph"], answer: "Ask the question and gather answers",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Class data: red 6, blue 2, green 4. How many kids answered in all, and which colour got the fewest?",
    answer: "12 kids answered. Blue got the fewest (2).",
    accept: ["12; blue", "12 kids; blue got the fewest", "12, blue", "12 blue", "12; blue got the fewest (2)", "Blue got the fewest (2)", "12 kids answered; blue got the fewest (2)"],
    hints: ["", "", ""],
  },
];
