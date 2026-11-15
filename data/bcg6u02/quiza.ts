// Quiz A - first attempt form
// BC G6 "line graphs"
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const BCG6U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A line graph shows a plant's height: Week 1: 4 cm, Week 2: 6 cm, Week 3: 11 cm, Week 4: 13 cm. What was the height in Week 3?",
    answer: "11 cm", accept: ["11", "11 centimetres"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Using the same plant graph (Week 1: 4 cm, Week 2: 6 cm, Week 3: 11 cm, Week 4: 13 cm), between which two weeks did the plant grow the most?",
    answer: "Week 2 to Week 3", accept: ["from Week 2 to Week 3", "Weeks 2 to 3", "between Week 2 and Week 3"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A flat (level) segment on a line graph means...",
    choices: ["The value increased", "The value decreased", "The value stayed the same", "The graph is broken"], answer: "The value stayed the same",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "You are creating a line graph. Write the coordinates for Day 5 with a value of 8.",
    answer: "(5, 8)", accept: ["(5,8)", "5, 8"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Your data's biggest value is 36. Which y-axis scale fits best?",
    choices: ["0 to 30, by 5s", "0 to 40, by 5s", "0 to 36, by 1s", "0 to 100, by 25s"], answer: "0 to 40, by 5s",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A table of values shows library visitors: January: 20, February: 25, March: 25, April: 40. In which month did visitors first reach 40?",
    answer: "April", accept: ["april", "Apr"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "When you join the points of a line graph, you connect them...",
    choices: ["From tallest to shortest", "In any order you like", "Only the first and the last", "In order of increasing x"], answer: "In order of increasing x",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A line graph shows bus riders: Monday: 30, Tuesday: 42, Wednesday: 38. Ana says: \"The number of riders rose from Tuesday to Wednesday.\" Find Ana's mistake: the number actually fell by how much?",
    answer: "It fell by 4", accept: ["fell by 4", "4 fewer", "4", "It fell - from 42 to 38 is a drop of 4 riders."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A bakery's Saturday sales graph rises all morning. At 8 a.m., 12 loaves had been sold; by noon, 30 loaves had been sold. How many more loaves were sold by noon than by 8 a.m.?",
    answer: "18", accept: ["18 loaves"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A table of values pairs Day 2 with a value of 14. Write the coordinates of that point. (b) A data set's largest value is 27 and your axis step is 5. What must the axis reach?",
    answer: "(a) (2, 14) (b) 30", accept: ["(2,14); 30", "(a) (2, 14). (b) 30 - the axis must reach at least 27, and steps of 5 land on 25 then 30."],
    hints: ["", "", ""],
  },
];
