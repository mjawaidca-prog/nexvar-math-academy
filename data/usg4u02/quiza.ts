// Quiz A - first attempt form
// US G4 line plots of fractional measurements (CCSS 4.MD.B.4)
// Data set for all items: nails measuring 2 1/4 in (2 nails), 2 1/2 in (1),
// 2 3/4 in (3), 3 in (1) - stated in each stem that needs it.

import type { PracticeItem } from "../u04";

export const USG4U02_QUIZA_ITEMS: PracticeItem[] = [
  { n: 1, type: "short", question: "A line plot shows nails: 2 1/4 inches (2 nails), 2 1/2 inches (1 nail), 2 3/4 inches (3 nails), 3 inches (1 nail). How many nails measure 2 3/4 inches?", answer: "3", accept: ["3 nails"], hints: ["", "", ""] },
  { n: 2, type: "short", question: "Use the nail line plot (2 1/4: 2 nails, 2 1/2: 1, 2 3/4: 3, 3: 1). What is the longest nail length?", answer: "3 inches", accept: ["3", "3 in"], hints: ["", "", ""] },
  { n: 3, type: "short", question: "Use the nail line plot (2 1/4: 2 nails, 2 1/2: 1, 2 3/4: 3, 3: 1). How many nails were measured in all?", answer: "7", accept: ["7 nails"], hints: ["", "", ""] },
  { n: 4, type: "short", question: "Use the nail line plot (2 1/4: 2 nails, 2 1/2: 1, 2 3/4: 3, 3: 1). How many nails are longer than 2 1/2 inches?", answer: "4", accept: ["4 nails"], hints: ["", "", ""] },
  { n: 5, type: "short", question: "Use the nail line plot (2 1/4: 2 nails, 2 1/2: 1, 2 3/4: 3, 3: 1). What is the shortest nail length?", answer: "2 1/4 inches", accept: ["2 1/4", "2.25 inches"], hints: ["", "", ""] },
  { n: 6, type: "short", question: "Use the nail line plot (2 1/4: 2 nails, 2 1/2: 1, 2 3/4: 3, 3: 1). What is the total length of all the nails laid end to end?", answer: "18 1/4 inches", accept: ["18 1/4", "18.25 inches"], hints: ["", "", ""] },
  { n: 7, type: "short", question: "Use the nail line plot (2 1/4: 2 nails, 2 1/2: 1, 2 3/4: 3, 3: 1). What is the difference between the longest and shortest nail lengths?", answer: "3/4 inch", accept: ["3/4", "0.75 inch"], hints: ["", "", ""] },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Use the nail line plot (2 1/4: 2 nails, 2 1/2: 1, 2 3/4: 3, 3: 1). Sam counts the nails longer than 2 1/2 inches and says there are 3, because the tallest stack has 3 dots. Find Sam's mistake: how many nails are actually longer than 2 1/2 inches?",
    answer: "4", accept: ["4 nails"],
    hints: ["", "", ""],
  },
  { n: 9, type: "short", question: "Use the nail line plot (2 1/4: 2 nails, 2 1/2: 1, 2 3/4: 3, 3: 1). The 3 nails in the 2 3/4-inch stack are laid end to end. What is their total length?", answer: "8 1/4 inches", accept: ["8 1/4", "8.25 inches"], hints: ["", "", ""] },
  { n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass", question: "Use the nail line plot (2 1/4: 2 nails, 2 1/2: 1, 2 3/4: 3, 3: 1). What is the total length of only the nails that are shorter than 2 3/4 inches?", answer: "7 inches", accept: ["7", "7 in"], hints: ["", "", ""] },
];
