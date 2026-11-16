// Quiz B - parallel retake form
// MB G4 4.PR.2 - reproduce a pattern shown in a table or chart using
// concrete materials.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const MBG4U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A chart shows figures made of tiles. Figure 1: 3 tiles. Figure 2: 6 tiles. Figure 3: 9 tiles. By how much do the tile totals grow each time?",
    choices: ["1 more tile each time", "2 more tiles each time", "3 more tiles each time"],
    answer: "3 more tiles each time",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A chart shows figures made of counters. Figure 1: 4 counters. Figure 2: 6 counters. Figure 3: 8 counters. You reproduce Figure 3 with counters. How many counters do you need?",
    answer: "8", accept: ["8 counters"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A chart shows figures made of blocks. Figure 1: 2 blocks. Figure 2: 5 blocks. Figure 3: 8 blocks. The totals grow by the same amount each time. You build Figure 4 with blocks. How many blocks do you need?",
    answer: "11", accept: ["11 blocks"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A chart shows figures made of tiles in 2 equal rows. Figure 1: 6 tiles in total (3 in each row). Figure 2: 8 tiles in total (4 in each row). Figure 3: 10 tiles in total (5 in each row). Which choice reproduces Figure 3 with tiles?",
    choices: [
      "Lay 2 rows of 4 tiles",
      "Lay 2 rows of 5 tiles",
      "Lay 5 rows of 2 tiles",
    ],
    answer: "Lay 2 rows of 5 tiles",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A chart shows figures made of sticks. Figure 1: 6 sticks. Figure 2: 11 sticks. Figure 3: 16 sticks. The totals grow by the same amount each time. You build Figure 4 with sticks. How many sticks do you need?",
    answer: "21", accept: ["21 sticks"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A chart shows figures made of counters. Figure 1: 5 counters. Figure 2: 8 counters. Figure 3: 11 counters. Ben reproduces Figure 2 by laying out 9 counters. Is Ben's reproduction correct?",
    choices: [
      "Yes - Figure 2 needs 9 counters",
      "No - Figure 2 needs 8 counters",
      "No - Figure 2 needs 11 counters",
    ],
    answer: "No - Figure 2 needs 8 counters",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A chart shows towers built from blocks. Figure 1: a tower 3 blocks tall. Figure 2: a tower 5 blocks tall. Figure 3: a tower 7 blocks tall. You reproduce the Figure 2 tower with blocks. How many blocks do you stack?",
    answer: "5", accept: ["5 blocks"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A chart shows figures made of tiles. Figure 1: 7 tiles. Figure 2: 11 tiles. Figure 3: 15 tiles. The totals grow by the same amount each time. You build Figure 4 with tiles. How many tiles do you need?",
    answer: "19", accept: ["19 tiles"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "A chart shows figures made of counters. Figure 1: 4 counters. Figure 2: 7 counters. Figure 3: 10 counters. Which pile of counters matches a reproduction of Figure 3?",
    choices: [
      "A pile of 7 counters",
      "A pile of 9 counters",
      "A pile of 10 counters",
    ],
    answer: "A pile of 10 counters",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "A chart shows figures made of sticks. Figure 1: 5 sticks. Figure 2: 9 sticks. Figure 3: 13 sticks. The totals grow by the same amount each time. Omar says, 'I reproduced Figure 4 correctly - I used 16 sticks.' Is Omar correct?",
    choices: [
      "Yes - Figure 4 needs 16 sticks",
      "No - Figure 4 needs 17 sticks",
      "No - Figure 4 needs 21 sticks",
    ],
    answer: "No - Figure 4 needs 17 sticks",
    hints: ["", "", ""],
  },
];
