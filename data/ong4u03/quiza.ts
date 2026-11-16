// Quiz A - first attempt form
// ON G4 D1.1 qualitative vs quantitative data; D1.4 creating an infographic with frequency tables, stem-and-leaf plots and multiple-bar graphs; ON G4 D1.5 mean, median and mode(s); D2.2 predicting whether mean, median and mode(s) match for different populations; D2.1 likelihood language and the probability line. No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG4U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which of these is qualitative data?",
    choices: ["Hair colour", "Age in years", "Score out of 10"],
    answer: "Hair colour",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which of these is quantitative data?",
    choices: ["Kind of music", "Temperature in degrees Celsius", "Favourite food"],
    answer: "Temperature in degrees Celsius",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A stem-and-leaf row reads 2 | 0, 2, 2, 5. List the four values it stands for, in order.",
    answer: "20, 22, 22, 25",
    accept: ["20,22,22,25", "20, 22, 22 and 25"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Students recorded pages read: 11, 14, 14, 20, 22, 22, 25, 30. How many students read exactly 14 pages?",
    answer: "2",
    accept: ["2 students", "two"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "A frequency table shows travel to school: Bus 7, Walk 8, Car 5. How many students were surveyed?",
    choices: ["19", "20", "21"],
    answer: "20",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A bag holds 1 red marble and 9 blue marbles. Picking a red marble is...",
    choices: ["Likely", "Unlikely", "Certain"],
    answer: "Unlikely",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A spinner has 8 equal parts and 7 parts are blue. Landing on blue is closer to 0, closer to 1/2, or closer to 1 on the probability line?",
    answer: "Closer to 1",
    accept: ["closer to 1"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Data: 1, 9, 4, 9, 2. (a) Find the median. (b) Find the mode.",
    answer: "(a) 4 (b) 9",
    accept: ["4; 9", "median 4, mode 9"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Group A's median score is 5. Group B is a different group doing the same task. The best prediction is...",
    choices: ["Group B's median will likely be 5 too, but not for sure", "Group B's median is certainly 5", "Group B has no median"],
    answer: "Group B's median will likely be 5 too, but not for sure",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Your prediction was that the new group's mean would be 5. New data: 3, 5, 7, 5, 5. (a) Did the prediction hold? Answer yes or no. (b) Rolling a number bigger than 6 on a regular 1-to-6 die goes where on the probability line: 0, 1/2, or 1?",
    answer: "(a) Yes (b) 0",
    accept: ["Yes; 0", "yes, 0"],
    hints: ["", "", ""],
  },
];
