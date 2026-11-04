// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G4U12-statistics-scale.md (outcome AB-G4-4ST1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U12_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A pictograph shows favourite recess games. Key: each symbol = 5 students. Rows: Swings - 4 symbols; Slide - 2 symbols; Sandbox - 3 symbols; Climbing - 5 symbols. How many students chose Climbing?",
    answer: "25 students", accept: ["25"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "A pictograph shows favourite recess games. Key: each symbol = 5 students. Rows: Swings - 4 symbols; Slide - 2 symbols; Sandbox - 3 symbols; Climbing - 5 symbols. In this pictograph, each symbol stands for:",
    choices: ["5 students", "2 students", "10 students", "1 student"], answer: "5 students",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A pictograph shows favourite recess games. Key: each symbol = 5 students. Rows: Swings - 4 symbols; Slide - 2 symbols; Sandbox - 3 symbols; Climbing - 5 symbols. How many more students chose Swings than Slide?",
    answer: "10 more students", accept: ["10"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A bar graph shows rainy days per month. The axis is labelled 0, 5, 10, 15, 20, 25, 30. The bars reach: September - 10, October - 20, November - 15, December - 25. Which month had exactly 15 rainy days?",
    answer: "November", accept: ["Nov"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A bar graph shows rainy days per month. The axis is labelled 0, 5, 10, 15, 20, 25, 30. The bars reach: September - 10, October - 20, November - 15, December - 25. How many rainy days were there in September and December together?",
    answer: "35 rainy days", accept: ["35"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A dot plot shows pets per family (10 families). Stacks: 0 pets -> 2 dots; 1 pet -> 5 dots; 2 pets -> 2 dots; 3 pets -> 1 dot. How many families have exactly 1 pet?",
    answer: "5 families", accept: ["5"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A student wants to show how many families have 0, 1, 2 or 3 pets, with each family's own count visible. Which graph fits best?",
    choices: ["A dot plot", "A pictograph with the key \"each symbol = 50 families\"", "A bar graph with an axis counting by 100s"], answer: "A dot plot",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A pictograph shows favourite recess games. Key: each symbol = 5 students. Rows: Swings - 4 symbols; Slide - 2 symbols; Sandbox - 3 symbols; Climbing - 5 symbols. The pictograph's key says each symbol = 5 students. Ana counts the 4 symbols in the Swings row and writes, \"Swings got 4 students.\" Find Ana's mistake and give the correct number of students for Swings.",
    answer: "20 students", accept: ["Ana read the symbols as the count and ignored the key. Swings really got 4 x 5 = 20 students."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Two teams' scores: Red team - 44 points, Blue team - 48 points. Graph 1's axis starts at 0. Graph 2's axis starts at 40. In which graph does Blue's bar look FAR taller than Red's bar, and what is the real difference between the scores?",
    answer: "Graph 2 - the real difference is only 4 points", accept: ["Graph 2. Starting at 40 leaves only 44 - 40 = 4 visible units for Red and 48 - 40 = 8 for Blue, so Blue's bar looks twice as tall - but the real difference is only 48 - 44 = 4 points."],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Cans collected for recycling: Grade 3 - 100 cans, Grade 4 - 150 cans, Grade 5 - 50 cans. (a) Using the key \"each symbol = 50 cans,\" how many symbols does each grade get? (b) Why would the key \"each symbol = 1 can\" be a poor choice?",
    answer: "(a) Grade 3: 2 symbols, Grade 4: 3 symbols, Grade 5: 1 symbol (b) Rows would need 50, 100 and 150 symbols - far too many to draw or count reliably", accept: ["2, 3, 1 symbols"],
    hints: ["", "", ""],
  },
];
