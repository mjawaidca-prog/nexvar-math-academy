// Quiz A - first attempt form
// MB G4 4.PR.2 - reproduce a pattern shown in a table or chart using
// concrete materials.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const MBG4U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A chart shows figures made of tiles. Figure 1: 2 tiles. Figure 2: 4 tiles. Figure 3: 6 tiles. By how much do the tile totals grow each time?",
    choices: ["1 more tile each time", "2 more tiles each time", "3 more tiles each time"],
    answer: "2 more tiles each time",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A chart shows figures made of counters. Figure 1: 5 counters. Figure 2: 7 counters. Figure 3: 9 counters. You reproduce Figure 2 with counters. How many counters do you need?",
    answer: "7", accept: ["7 counters"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A chart shows figures made of blocks. Figure 1: 3 blocks. Figure 2: 6 blocks. Figure 3: 9 blocks. The totals grow by the same amount each time. You build Figure 4 with blocks. How many blocks do you need?",
    answer: "12", accept: ["12 blocks"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A chart shows figures made of tiles in 2 equal rows. Figure 1: 4 tiles in total (2 in each row). Figure 2: 6 tiles in total (3 in each row). Figure 3: 8 tiles in total (4 in each row). Which choice reproduces Figure 2 with tiles?",
    choices: [
      "Lay 2 rows of 3 tiles",
      "Lay 3 rows of 3 tiles",
      "Lay 1 row of 6 tiles",
    ],
    answer: "Lay 2 rows of 3 tiles",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A chart shows figures made of sticks. Figure 1: 4 sticks. Figure 2: 8 sticks. Figure 3: 12 sticks. The totals grow by the same amount each time. You build Figure 4 with sticks. How many sticks do you need?",
    answer: "16", accept: ["16 sticks"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A chart shows figures made of counters. Figure 1: 6 counters. Figure 2: 9 counters. Figure 3: 12 counters. Sam reproduces Figure 3 by laying out 11 counters. Is Sam's reproduction correct?",
    choices: [
      "Yes - Figure 3 needs 11 counters",
      "No - Figure 3 needs 12 counters",
      "No - Figure 3 needs 9 counters",
    ],
    answer: "No - Figure 3 needs 12 counters",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A chart shows towers built from blocks. Figure 1: a tower 2 blocks tall. Figure 2: a tower 4 blocks tall. Figure 3: a tower 6 blocks tall. You reproduce the Figure 3 tower with blocks. How many blocks do you stack?",
    answer: "6", accept: ["6 blocks"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A chart shows figures made of tiles. Figure 1: 5 tiles. Figure 2: 9 tiles. Figure 3: 13 tiles. The totals grow by the same amount each time. You build Figure 4 with tiles. How many tiles do you need?",
    answer: "17", accept: ["17 tiles"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "A chart shows figures made of counters. Figure 1: 3 counters. Figure 2: 5 counters. Figure 3: 7 counters. Which pile of counters matches a reproduction of Figure 2?",
    choices: [
      "A pile of 3 counters",
      "A pile of 5 counters",
      "A pile of 7 counters",
    ],
    answer: "A pile of 5 counters",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "A chart shows figures made of sticks. Figure 1: 6 sticks. Figure 2: 10 sticks. Figure 3: 14 sticks. The totals grow by the same amount each time. Lena says, 'I reproduced Figure 4 correctly - I used 17 sticks.' Is Lena correct?",
    choices: [
      "Yes - Figure 4 needs 17 sticks",
      "No - Figure 4 needs 18 sticks",
      "No - Figure 4 needs 20 sticks",
    ],
    answer: "No - Figure 4 needs 18 sticks",
    hints: ["", "", ""],
  },
];
