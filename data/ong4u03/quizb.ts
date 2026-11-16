// Quiz B - parallel retake form
// ON G4 D1.1 qualitative vs quantitative data; D1.4 creating an infographic with frequency tables, stem-and-leaf plots and multiple-bar graphs; ON G4 D1.5 mean, median and mode(s); D2.2 predicting whether mean, median and mode(s) match for different populations; D2.1 likelihood language and the probability line. No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG4U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which of these is qualitative data?",
    choices: ["Type of dog", "Weight in kilograms", "Time in minutes"],
    answer: "Type of dog",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which of these is quantitative data?",
    choices: ["Favourite team", "Number of pages in a book", "Colour of a cover"],
    answer: "Number of pages in a book",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A stem-and-leaf row reads 1 | 3, 6, 6, 6. List the four values it stands for, in order.",
    answer: "13, 16, 16, 16",
    accept: ["13,16,16,16", "13, 16, 16 and 16"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Swimmers recorded laps: 13, 16, 16, 16, 24, 27, 31, 35. How many swimmers swam exactly 16 laps?",
    answer: "3",
    accept: ["3 swimmers", "three"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A frequency table shows favourite colours: Red 4, Blue 11, Green 5. How many people were surveyed?",
    choices: ["19", "20", "21"],
    answer: "20",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Picking a yellow marble from a bag that holds only blue marbles is...",
    choices: ["Impossible", "Likely", "Certain"],
    answer: "Impossible",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A spinner has 10 equal parts and 5 parts are red. Landing on red sits at which point on the probability line: 0, 1/2, or 1?",
    answer: "1/2",
    accept: ["at 1/2", "the middle", "0.5"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Data: 12, 3, 8, 3, 4. (a) Find the median. (b) Find the mode.",
    answer: "(a) 4 (b) 3",
    accept: ["4; 3", "median 4, mode 3"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Team A's mean score is 8. Team B is a different team in the same league. The best prediction is...",
    choices: ["Team B's mean will likely be 8 too, but not for sure", "Team B's mean is certainly 8", "Team B's mean must be 0"],
    answer: "Team B's mean will likely be 8 too, but not for sure",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Your prediction was that the new class's median would be 4. New data: 1, 4, 9, 4, 2. (a) Did the prediction hold? Answer yes or no. (b) The sun rising tomorrow goes where on the probability line: 0, 1/2, or 1?",
    answer: "(a) Yes (b) 1",
    accept: ["Yes; 1", "yes, 1"],
    hints: ["", "", ""],
  },
];
