// Quiz B - parallel retake form
// SK G5 SP5.2 double bar graphs. Data: cans collected over 4 weeks by two
// Scout groups (Beavers / Cubs): Week 1: 16 / 12, Week 2: 14 / 19,
// Week 3: 20 / 17, Week 4: 18 / 22.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const SKG5U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "On a double bar graph, the legend (key) tells you...",
    choices: [
      "Which colour stands for which group",
      "The height of the tallest bar",
      "How many categories there are",
    ],
    answer: "Which colour stands for which group",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "In Week 3, the Beavers collected 20 cans and the Cubs collected 17 cans. How many more cans did the Beavers collect that week?",
    answer: "3", accept: ["3 cans", "three"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "In Week 2, the Beavers collected 14 cans and the Cubs collected 19 cans. Which group collected more, and by how many?",
    answer: "Cubs by 5", accept: ["Cubs, by 5", "cubs by 5 cans"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "In Week 4, the Beavers collected 18 cans and the Cubs collected 22 cans. Which statement is true?",
    choices: [
      "The Beavers collected more cans in Week 4",
      "The Cubs collected more cans in Week 4",
      "The two groups collected exactly the same in Week 4",
    ],
    answer: "The Cubs collected more cans in Week 4",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "In Week 1, the Beavers collected 16 cans and the Cubs collected 12 cans. How many cans did the two groups collect together that week?",
    answer: "28", accept: ["28 cans", "twenty-eight"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Use all four weeks (Beavers / Cubs): Week 1: 16 / 12, Week 2: 14 / 19, Week 3: 20 / 17, Week 4: 18 / 22. In which week did the Cubs beat the Beavers by the MOST?",
    answer: "Week 2", accept: ["week 2", "the second week"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Before you draw a double bar graph, you choose the scale by looking at...",
    choices: [
      "The biggest value in the data",
      "The title of the graph",
      "Your favourite number",
    ],
    answer: "The biggest value in the data",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student draws the Beavers' bars with scale steps of 2 and the Cubs' bars with scale steps of 10. She then says: 'The Cubs' bars are shorter, so the Cubs collected fewer cans.' What is the mistake in her graph?",
    answer: "The two series were drawn with different scales, so the bar heights cannot be compared",
    accept: [
      "She used different scales for the two series",
      "Both series must use the same scale",
      "Different scales make the comparison unfair",
    ],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Add the Beavers' four weekly amounts: 16, 14, 20, and 18. How many cans did the Beavers collect in all?",
    answer: "68", accept: ["68 cans", "sixty-eight"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "The Beavers' total is 68 cans. The Cubs' four weekly amounts are 12, 19, 17, and 22. (a) Which group collected more in total? (b) By how many cans?",
    answer: "(a) Cubs (b) 2",
    accept: ["Cubs; 2", "cubs by 2", "(a) Cubs (b) 2 cans"],
    hints: ["", "", ""],
  },
];
