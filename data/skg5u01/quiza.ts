// Quiz A - first attempt form
// SK G5 SP5.2 double bar graphs. Data: activity sign-ups (Class A / Class B):
// Art 14 / 10, Music 9 / 14, Sports 22 / 18, Drama 7 / 11.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const SKG5U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What does the legend of a double bar graph tell you?",
    choices: [
      "What each colour of bar stands for",
      "The total of all the bars",
      "Which category is the most popular",
    ],
    answer: "What each colour of bar stands for",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "On a double bar graph of activity sign-ups, the Art pair shows Class A 14 and Class B 10. How many more students chose Art in Class A than in Class B?",
    answer: "4", accept: ["4 students", "four"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "The Music pair shows Class A 9 and Class B 14. Which class had more Music sign-ups, and by how many?",
    answer: "Class B by 5", accept: ["Class B, by 5", "class b by 5"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "The Sports pair shows Class A 22 and Class B 18. Which statement is true?",
    choices: [
      "Class B had more Sports sign-ups than Class A",
      "Class A had more Sports sign-ups than Class B",
      "The two classes had exactly the same Sports sign-ups",
    ],
    answer: "Class A had more Sports sign-ups than Class B",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "The Drama pair shows Class A 7 and Class B 11. How many Drama sign-ups were there in the two classes together?",
    answer: "18", accept: ["18 students", "eighteen"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Use all four pairs (Class A / Class B): Art 14 / 10, Music 9 / 14, Sports 22 / 18, Drama 7 / 11. In which activity did Class B beat Class A by the MOST?",
    answer: "Music", accept: ["music", "Music sign-ups"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A double bar graph is a better choice than a single bar graph when you want to...",
    choices: [
      "Compare two sets of data in the same categories",
      "Hide one of the data sets",
      "Avoid using a scale",
    ],
    answer: "Compare two sets of data in the same categories",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rae looks at the sign-ups graph and says: 'Class B beat Class A in EVERY activity.' The data: Art 14 / 10, Music 9 / 14, Sports 22 / 18, Drama 7 / 11. (a) Is Rae right? Answer yes or no. (b) Name one activity that proves your answer.",
    answer: "(a) No (b) Art",
    accept: ["No; Sports", "no, art", "No - Sports went to Class A, 22 to 18", "No; Art went to Class A, 14 to 10"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Add Class A's four values: 14, 9, 22, and 7. How many sign-ups did Class A have in all?",
    answer: "52", accept: ["52 students", "fifty-two"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Class A's total is 52 sign-ups. Class B's four values are 10, 14, 18, and 11. (a) Which class had more sign-ups in total? (b) By how many?",
    answer: "(a) Class B (b) 1",
    accept: ["Class B; 1", "class b by 1", "(a) Class B (b) 1 student"],
    hints: ["", "", ""],
  },
];
