// Quiz A - first attempt form
// ON G3 E1.3/E1.4 (items 1-5, 9-10) and E2.3 (items 6-8). No hints in
// quizzes, by design.

import type { PracticeItem } from "../u04";

export const ONG3U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Two faces of objects are congruent when...",
    choices: [
      "One can cover the other exactly, with nothing sticking out",
      "They are painted the same colour",
      "They are both flat",
    ],
    answer: "One can cover the other exactly, with nothing sticking out",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Pencil A is 9 cm long. Pencil B is 9 cm long. Are the two lengths congruent? Answer yes or no.",
    answer: "Yes", accept: ["yes"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Angle D measures 25 degrees. Angle E measures 35 degrees. Angle F measures 25 degrees. Which two angles are congruent?",
    choices: ["D and E", "D and F", "E and F"],
    answer: "D and F",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "One face of a toy pyramid is a triangle. A sticky note is a square. Is the pyramid's face congruent to the sticky note? Answer yes or no.",
    answer: "No", accept: ["no"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "What is the best way to check whether two lengths are congruent?",
    choices: [
      "Place them side by side and check that the ends line up exactly",
      "Look at them from far away",
      "Check which one is a nicer colour",
    ],
    answer: "Place them side by side and check that the ends line up exactly",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A canteen holds 7 level cups. A cooler holds 12 level cups, using the same cup. How many more cups does the cooler hold than the canteen?",
    answer: "5 cups", accept: ["5", "five cups", "five"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which unit is the most appropriate for measuring the capacity of a drinking glass?",
    choices: ["A bucket", "A cup slightly smaller than the glass", "A swimming pool scoop"],
    answer: "A cup slightly smaller than the glass",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false: measuring a tank with underfilled buckets gives a smaller count than measuring it with level buckets.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "You face east. You make a quarter turn to your right. Which direction do you face now?",
    answer: "South", accept: ["south"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) You face north. You make a half turn. Which direction do you face? (b) Then you make a quarter turn to your left. Which direction do you face now?",
    answer: "(a) South (b) East",
    accept: ["south; east", "(a) South (b) East", "South and East"],
    hints: ["", "", ""],
  },
];
