// Quiz A - first attempt form
// CCSS 7.SP.A.1, 7.SP.A.2, 7.SP.B.3, 7.SP.B.4
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const USG7U01_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A breeder wants to know the weights of all 300 puppies she raised this year. She weighs 25 of them. The 300 puppies are the:",
    choices: ["Sample", "Population", "Census", "Bias"], answer: "Population",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "In a random sample of 50 of a school's 1,000 students, 20 take the bus. Estimate the number of bus riders in the whole school.",
    answer: "400", accept: ["400 students", "about 400"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which sample best represents all 5,000 shoppers at a mall?",
    choices: [
      "100 people leaving a sports store",
      "100 shoppers chosen by lot at all entrances throughout the day",
      "100 people who volunteer at a survey booth",
      "The first 100 people who arrived in the morning",
    ],
    answer: "100 shoppers chosen by lot at all entrances throughout the day",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A sample reports: 6, 9, 12, 13, 15. Find the mean.",
    answer: "11", accept: ["mean is 11"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Data: 7, 11, 13, 17, with mean 12. Find the MAD.",
    answer: "3", accept: ["MAD is 3"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Two distributions' centers differ by 2.5 times the MAD. This means:",
    choices: [
      "The groups overlap a great deal",
      "The groups are clearly separated, with little overlap",
      "The groups have exactly the same values",
      "The comparison is impossible",
    ],
    answer: "The groups are clearly separated, with little overlap",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A random sample of 30 from a population of 900 finds 12 with a certain trait. Estimate the number with the trait in the whole population.",
    answer: "360", accept: ["about 360"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A survey asks 40 members of a running club how often they exercise, then claims: \"The whole town exercises daily.\" State the problem with the sample in a few words.",
    answer: "Not representative - it surveyed only running club members",
    accept: ["not representative", "the sample is biased", "unrepresentative", "only running club members were surveyed", "biased sample"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Two groups have centers 30 and 36, with MAD 4. Express the difference between centers as a multiple of the MAD.",
    answer: "1.5 times the MAD", accept: ["1.5", "1.5 MADs"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A random sample of 80 of a city's 2,000 cars finds 24 that are red. Estimate the number of red cars in the city. (b) Is that estimate exact? Answer yes or no.",
    answer: "(a) 600 (b) No", accept: ["600; no", "(a) 600. (b) No - it is an estimate from a sample."],
    hints: ["", "", ""],
  },
];
