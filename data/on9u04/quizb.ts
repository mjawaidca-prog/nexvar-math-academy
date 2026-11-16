// Quiz B - parallel retake form
// ON G9 B3.2 unit fractions in measurement + C4.3 transforming y = ax.
// No hints in quizzes, by design - hint rungs are empty placeholders.
import type { PracticeItem } from "../u04";

export const ON9U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many 1/4-cup scoops fill 7/4 cups?",
    answer: "7 scoops", accept: ["7", "seven"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "A ribbon measures 7/12 m. How many 1/12-metre units is that?",
    choices: ["7 units", "12 units", "19 units"],
    answer: "7 units",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A strip is 2 3/5 m long. How many 1/5-metre units long is it?",
    answer: "13 units", accept: ["13", "thirteen"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A 1/8 L measure is used 13 times to fill a container. How much does the container hold? Give a fraction or mixed number in litres.",
    answer: "13/8 L", accept: ["1 5/8 L", "13/8", "1 5/8"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which amount is measured as 6 units of 1/7?",
    choices: ["6/7", "7/6", "1/7"],
    answer: "6/7",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Which line is less steep: y = 5x or y = (1/3)x?",
    choices: ["y = 5x", "y = (1/3)x", "They are equally steep"],
    answer: "y = (1/3)x",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "The line y = 6x is reflected in the x-axis. Write the equation of the image line.",
    answer: "y = -6x", accept: ["y=-6x"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question: "The line y = 3x is translated down by 4 units. Write the equation of the image line.",
    answer: "y = 3x - 4", accept: ["y=3x-4"],
    gate: true, gateLabel: "Gate - transformed equation",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A point on the line y = -5x has x = 2. What is its y-coordinate?",
    answer: "-10", accept: ["-10"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short",
    question: "Rae says reflecting y = 2x in the x-axis gives y = 2x again, because the line looks the same. (a) Is Rae right? Answer yes or no. (b) Give the correct image equation.",
    answer: "(a) No (b) y = -2x", accept: ["no; y = -2x", "No - y = -2x", "(a) No (b) y=-2x"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["", "", ""],
  },
];
