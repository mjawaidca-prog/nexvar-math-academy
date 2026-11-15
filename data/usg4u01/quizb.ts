// Quiz B - parallel retake form
// US G4 multiplicative comparisons (CCSS 4.OA.A.1)

import type { PracticeItem } from "../u04";

export const USG4U01_QUIZB_ITEMS: PracticeItem[] = [
  { n: 1, type: "short", question: "Write the equation for this sentence: 36 is 4 times as many as 9.", answer: "36 = 4 x 9", accept: ["36=4x9", "4 x 9 = 36"], hints: ["", "", ""] },
  {
    n: 2, type: "mc",
    question: "What does the equation 24 = 3 x 8 mean?",
    choices: ["24 is 3 more than 8", "24 is 3 times as many as 8", "8 is 3 times as many as 24", "24 is 8 less than 3"], answer: "24 is 3 times as many as 8",
    hints: ["", "", ""],
  },
  { n: 3, type: "short", question: "A kitten weighs 7 pounds. A tiger at the zoo weighs 9 times as much as the kitten. How many pounds does the tiger weigh?", answer: "63", accept: ["63 pounds"], hints: ["", "", ""] },
  { n: 4, type: "short", question: "42 is how many times as many as 7? Write the number.", answer: "6", accept: ["6"], hints: ["", "", ""] },
  { n: 5, type: "short", question: "54 is 9 times as many as ___. Write the missing number.", answer: "6", accept: ["6"], hints: ["", "", ""] },
  {
    n: 6, type: "mc",
    question: "Which sentence is a multiplicative comparison?",
    choices: ["Jay has 5 more songs than Kim", "Jay and Kim have 5 songs in all", "Jay has 5 times as many songs as Kim", "Jay has 5 fewer songs than Kim"], answer: "Jay has 5 times as many songs as Kim",
    hints: ["", "", ""],
  },
  { n: 7, type: "short", question: "A class made 14 paper chains in art. The whole school made 3 times as many paper chains as the class. How many paper chains did the whole school make?", answer: "42", accept: ["42 paper chains"], hints: ["", "", ""] },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Omar reads the equation 18 = 3 x 6 and says: '18 is 3 more than 6.' Is Omar correct?",
    choices: ["Yes", "No"], answer: "No",
    hints: ["", "", ""],
  },
  { n: 9, type: "short", question: "Tara has 16 stickers. Ben has 5 more stickers than Tara. How many stickers does Ben have?", answer: "21", accept: ["21 stickers"], hints: ["", "", ""] },
  { n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass", question: "A shelf holds 13 books. A bookcase holds 6 times as many books as the shelf. How many books does the bookcase hold?", answer: "78", accept: ["78 books"], hints: ["", "", ""] },
];
