// Quiz B - second attempt form (parallel to Quiz A)
// ON G3 E1.3/E1.4 (items 1-5, 9-10) and E2.3 (items 6-8). No hints in
// quizzes, by design.

import type { PracticeItem } from "../u04";

export const ONG3U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Two lengths are congruent when...",
    choices: [
      "They are both made of wood",
      "They match exactly from end to end",
      "They are both longer than a pencil",
    ],
    answer: "They match exactly from end to end",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Ribbon C is 18 cm long. Ribbon D is 17 cm long. Are the two lengths congruent? Answer yes or no.",
    answer: "No", accept: ["no"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Angle G measures 60 degrees. Angle H measures 45 degrees. Angle J measures 60 degrees. Which two angles are congruent?",
    choices: ["G and H", "H and J", "G and J"],
    answer: "G and J",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "One face of a die is a square 2 cm by 2 cm. A drink coaster is a square 9 cm by 9 cm. Is the die's face congruent to the coaster? Answer yes or no.",
    answer: "No", accept: ["no"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "What is the best way to check whether two angles are congruent?",
    choices: [
      "Trace one angle and place the tracing on the other to see if they match exactly",
      "See which angle is drawn with longer sides",
      "Ask which angle looks friendlier",
    ],
    answer: "Trace one angle and place the tracing on the other to see if they match exactly",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A rain barrel holds 15 level buckets. A garden tank holds 11 level buckets, using the same bucket. How many more buckets does the rain barrel hold than the garden tank?",
    answer: "4 buckets", accept: ["4", "four buckets", "four"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "Which unit is the most appropriate for measuring the capacity of a soup pot?",
    choices: ["A teaspoon", "A cup", "A tanker truck"],
    answer: "A cup",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false: overfilling every scoop makes the count for a storage bin come out bigger than the count with level scoops.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "You face west. You make a quarter turn to your left. Which direction do you face now?",
    answer: "South", accept: ["south"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) You face east. You make a half turn. Which direction do you face? (b) Then you make a quarter turn to your right. Which direction do you face now?",
    answer: "(a) West (b) North",
    accept: ["west; north", "(a) West (b) North", "West and North"],
    hints: ["", "", ""],
  },
];
