// Quiz B - parallel retake form
// US G4 line plots of fractional measurements (CCSS 4.MD.B.4)
// Data set for all items: bolts measuring 1 1/2 in (1 bolt), 2 in (3),
// 2 1/4 in (2), 2 3/4 in (2) - stated in each stem that needs it.

import type { PracticeItem } from "../u04";

export const USG4U02_QUIZB_ITEMS: PracticeItem[] = [
  { n: 1, type: "short", question: "A line plot shows bolts: 1 1/2 inches (1 bolt), 2 inches (3 bolts), 2 1/4 inches (2 bolts), 2 3/4 inches (2 bolts). How many bolts measure 2 inches?", answer: "3", accept: ["3 bolts"], hints: ["", "", ""] },
  { n: 2, type: "short", question: "Use the bolt line plot (1 1/2: 1 bolt, 2: 3, 2 1/4: 2, 2 3/4: 2). What is the longest bolt length?", answer: "2 3/4 inches", accept: ["2 3/4", "2.75 inches"], hints: ["", "", ""] },
  { n: 3, type: "short", question: "Use the bolt line plot (1 1/2: 1 bolt, 2: 3, 2 1/4: 2, 2 3/4: 2). How many bolts were measured in all?", answer: "8", accept: ["8 bolts"], hints: ["", "", ""] },
  { n: 4, type: "short", question: "Use the bolt line plot (1 1/2: 1 bolt, 2: 3, 2 1/4: 2, 2 3/4: 2). How many bolts are longer than 2 inches?", answer: "4", accept: ["4 bolts"], hints: ["", "", ""] },
  { n: 5, type: "short", question: "Use the bolt line plot (1 1/2: 1 bolt, 2: 3, 2 1/4: 2, 2 3/4: 2). What is the shortest bolt length?", answer: "1 1/2 inches", accept: ["1 1/2", "1.5 inches"], hints: ["", "", ""] },
  { n: 6, type: "short", question: "Use the bolt line plot (1 1/2: 1 bolt, 2: 3, 2 1/4: 2, 2 3/4: 2). What is the total length of all the bolts laid end to end?", answer: "17 1/2 inches", accept: ["17 1/2", "17.5 inches"], hints: ["", "", ""] },
  { n: 7, type: "short", question: "Use the bolt line plot (1 1/2: 1 bolt, 2: 3, 2 1/4: 2, 2 3/4: 2). What is the difference between the longest and shortest bolt lengths?", answer: "1 1/4 inches", accept: ["1 1/4", "1.25 inches"], hints: ["", "", ""] },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Use the bolt line plot (1 1/2: 1 bolt, 2: 3, 2 1/4: 2, 2 3/4: 2). Lee counts the bolts longer than 2 inches and says there are 2, because the stack at 2 1/4 has 2 dots. Find Lee's mistake: how many bolts are actually longer than 2 inches?",
    answer: "4", accept: ["4 bolts"],
    hints: ["", "", ""],
  },
  { n: 9, type: "short", question: "Use the bolt line plot (1 1/2: 1 bolt, 2: 3, 2 1/4: 2, 2 3/4: 2). The 2 bolts in the 2 1/4-inch stack are laid end to end. What is their total length?", answer: "4 1/2 inches", accept: ["4 1/2", "4.5 inches"], hints: ["", "", ""] },
  { n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass", question: "Use the bolt line plot (1 1/2: 1 bolt, 2: 3, 2 1/4: 2, 2 3/4: 2). What is the total length of only the bolts that are shorter than 2 1/4 inches?", answer: "7 1/2 inches", accept: ["7 1/2", "7.5 inches"], hints: ["", "", ""] },
];
