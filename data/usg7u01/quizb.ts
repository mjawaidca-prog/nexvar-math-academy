// Quiz B - parallel retake form
// CCSS 7.SP.A.1, 7.SP.A.2, 7.SP.B.3, 7.SP.B.4
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG7U01_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A farmer checks 40 eggs from a day's lay of 2,000 eggs. The 40 eggs are the:",
    choices: ["Population", "Census", "Sample", "Bias"], answer: "Sample",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A random sample of 25 of a club's 500 members finds 10 who prefer morning meetings. Estimate the number of members in the whole club who prefer morning meetings.",
    answer: "200", accept: ["200 members", "about 200"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which sample can support a claim about all 1,200 students at a school?",
    choices: [
      "The 80 students on the honor roll",
      "80 students in the cafeteria at noon",
      "80 students chosen by lot from the full student list",
      "80 volunteers from gym class",
    ],
    answer: "80 students chosen by lot from the full student list",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A sample reports: 8, 10, 11, 14, 17. Find the mean.",
    answer: "12", accept: ["mean is 12"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Data: 9, 13, 15, 19, with mean 14. Find the MAD.",
    answer: "3", accept: ["MAD is 3"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Two distributions' centers differ by 0.4 times the MAD. This means:",
    choices: [
      "The groups are clearly separated",
      "The groups have identical means",
      "The groups cannot be compared",
      "The distributions overlap a great deal",
    ],
    answer: "The distributions overlap a great deal",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A random sample of 60 from a population of 1,500 finds 18 who are left-handed. Estimate the number of left-handed people in the population.",
    answer: "450", accept: ["about 450"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Two classes' sample means differ by 1 point, and the MAD for both samples is 8. A headline announces: \"Class B crushes Class A!\" State the problem with the headline in a few words.",
    answer: "The difference is only 0.125 times the MAD - the distributions overlap a lot",
    accept: ["the difference is small compared with the MAD", "the groups overlap a lot", "the difference is only a fraction of the MAD", "the difference is tiny compared with the variability"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Two groups have centers 55 and 61, with MAD 3. Express the difference between centers as a multiple of the MAD.",
    answer: "2 times the MAD", accept: ["2", "2 MADs"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A random sample of 120 of 3,000 raffle tickets finds 36 that win a prize. Estimate the number of winning tickets. (b) A second random sample gives a different estimate. Does that mean one of the estimates must be wrong? Answer yes or no.",
    answer: "(a) 900 (b) No", accept: ["900; no", "(a) 900. (b) No - estimates from random samples naturally vary."],
    hints: ["", "", ""],
  },
];
