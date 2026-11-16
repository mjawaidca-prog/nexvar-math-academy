// Quiz A - first attempt form
// ON G9 B3.2 unit fractions in measurement + C4.3 transforming y = ax.
// No hints in quizzes, by design - hint rungs are empty placeholders.
import type { PracticeItem } from "../u04";

export const ON9U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many 1/3-cup scoops fill 5/3 cups?",
    answer: "5 scoops", accept: ["5", "five"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "A rope measures 9/10 m. How many 1/10-metre units is that?",
    choices: ["9 units", "10 units", "19 units"],
    answer: "9 units",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A strip is 3 1/4 m long. How many 1/4-metre units long is it?",
    answer: "13 units", accept: ["13", "thirteen"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A 1/6 L measure is used 11 times to fill a container. How much does the container hold? Give a fraction or mixed number in litres.",
    answer: "11/6 L", accept: ["1 5/6 L", "11/6", "1 5/6"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which amount is measured as 8 units of 1/5?",
    choices: ["8/5", "5/8", "1/5"],
    answer: "8/5",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which line is steeper: y = 6x or y = 3x?",
    choices: ["y = 6x", "y = 3x", "They are equally steep"],
    answer: "y = 6x",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "The line y = 4x is reflected in the x-axis. Write the equation of the image line.",
    answer: "y = -4x", accept: ["y=-4x"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question: "The line y = 2x is translated up by 5 units. Write the equation of the image line.",
    answer: "y = 2x + 5", accept: ["y=2x+5"],
    gate: true, gateLabel: "Gate - transformed equation",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A point on the line y = -3x has x = 4. What is its y-coordinate?",
    answer: "-12", accept: ["-12"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Tom says y = 7x is less steep than y = x. (a) Is Tom right? Answer yes or no. (b) Which line is steeper?",
    answer: "(a) No (b) y = 7x", accept: ["no; y = 7x", "No - y = 7x", "(a) No (b) y=7x"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["", "", ""],
  },
];
