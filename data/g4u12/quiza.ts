// Quiz A - first attempt form
// Transcribed from curriculum/content/G4U12-statistics-scale.md (outcome AB-G4-4ST1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G4U12_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A pictograph shows votes for the class game. Key: each symbol = 4 students. Rows: Tag - 5 symbols; Soccer - 3 symbols; Drawing - 4 symbols; Blocks - 2 symbols. How many students voted for Tag?",
    answer: "20 students", accept: ["20"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "A pictograph shows votes for the class game. Key: each symbol = 4 students. Rows: Tag - 5 symbols; Soccer - 3 symbols; Drawing - 4 symbols; Blocks - 2 symbols. In this pictograph, each symbol stands for:",
    choices: ["1 student", "2 students", "4 students", "5 students"], answer: "4 students",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A pictograph shows votes for the class game. Key: each symbol = 4 students. Rows: Tag - 5 symbols; Soccer - 3 symbols; Drawing - 4 symbols; Blocks - 2 symbols. How many more votes did Drawing get than Blocks?",
    answer: "8 more votes", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A bar graph shows books on four library shelves. The axis is labelled 0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50. The bars reach: Shelf A - 25, Shelf B - 35, Shelf C - 15, Shelf D - 45. Which shelf holds exactly 45 books?",
    answer: "Shelf D", accept: ["D"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A bar graph shows books on four library shelves. The axis is labelled 0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50. The bars reach: Shelf A - 25, Shelf B - 35, Shelf C - 15, Shelf D - 45. How many books are on Shelf A and Shelf C together?",
    answer: "40 books", accept: ["40"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A dot plot shows buttons on students' shirts (8 students). Stacks: 2 buttons -> 1 dot; 3 buttons -> 3 dots; 4 buttons -> 2 dots; 5 buttons -> 2 dots. How many students have exactly 3 buttons on their shirt?",
    answer: "3 students", accept: ["3"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A teacher wants to show how many students have each number of buttons on their shirts - every student's own count matters. Which graph fits best?",
    choices: ["A bar graph with an axis counting by 10s", "A dot plot", "A pictograph with the key \"each symbol = 20 students\""], answer: "A dot plot",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A pictograph shows votes for the class game. Key: each symbol = 4 students. Rows: Tag - 5 symbols; Soccer - 3 symbols; Drawing - 4 symbols; Blocks - 2 symbols. The pictograph's key says each symbol = 4 students. Jay counts the 3 symbols in the Soccer row and writes, \"Soccer got 3 students.\" Find Jay's mistake and give the correct number of votes for Soccer.",
    answer: "12 votes", accept: ["Jay read the symbols as the count and ignored the key. Soccer really got 3 x 4 = 12 votes."],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Two classes collected bottles: Class A - 30 bottles, Class B - 50 bottles. Graph 1's axis starts at 0. Graph 2's axis starts at 25. In which graph does Class B's bar look MUCH taller than Class A's bar, and why is that graph unfair?",
    answer: "Graph 2 - starting the axis at 25 hides the bottom 25 bottles of both bars, so B's bar looks 5 times taller even though the real counts are only 20 apart", accept: ["Graph 2 is the unfair one. Starting the axis at 25 hides the bottom 25 bottles of both bars: the visible heights are 30 - 25 = 5 units (Class A) and 50 - 25 = 25 units (Class B), so B's bar looks 5 times taller even though the real counts are 50 and 30 (only 20 apart). A fair axis starts at 0.", "Graph 2 - its axis starts at 25, not 0"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Cans collected for recycling: Grade 3 - 120 cans, Grade 4 - 180 cans, Grade 5 - 60 cans. (a) Using the key \"each symbol = 60 cans,\" how many symbols does each grade get? (b) Why would the key \"each symbol = 1 can\" be a poor choice?",
    answer: "(a) Grade 3: 2 symbols, Grade 4: 3 symbols, Grade 5: 1 symbol (b) Rows would need 60, 120 and 180 symbols - far too many to draw or count reliably", accept: ["2, 3, 1 symbols"],
    hints: ["", "", ""],
  },
];
