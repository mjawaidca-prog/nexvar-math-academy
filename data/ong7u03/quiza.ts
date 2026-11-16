// Quiz A - first attempt form
// ON G7 D1.1 why percentages represent the distribution of a variable in large data sets; D1.2 collecting and organizing data using percentages. No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG7U03_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Percentages are used for large data sets mainly because they...",
    choices: ["Let us compare shares fairly across different-sized populations", "Hide the real counts", "Always give whole numbers"],
    answer: "Let us compare shares fairly across different-sized populations",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A school has 400 students and 100 take the bus. What percent take the bus?",
    answer: "25%",
    accept: ["25", "25 percent"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A school has 600 students and 30% of them walk. How many students walk?",
    answer: "180",
    accept: ["180 students"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "All the category percents in one distribution add up to...",
    choices: ["100%", "200%", "The population size"],
    answer: "100%",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "In a survey, 150 of 300 people chose soccer. What percent chose soccer?",
    answer: "50%",
    accept: ["50", "50 percent"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Camp A: 60 of 100 campers swim (60%). Camp B: 150 of 300 campers swim (50%). Which camp has the greater SHARE of swimmers?",
    choices: ["Camp A", "Camp B", "Equal shares"],
    answer: "Camp A",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A vote of 80 students: Yes 60, No 20. What percent voted No?",
    answer: "25%",
    accept: ["25", "25 percent"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A report lists: 50%, 25%, 15%, 5%. (a) What is the total of these percents? (b) Is the report correct? Answer yes or no.",
    answer: "(a) 95% (b) No",
    accept: ["95%; no"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Why report two towns' recycling data in percents rather than counts?",
    choices: ["So towns of different sizes can be compared fairly", "Because counts are too hard to add", "Because percents use fewer digits"],
    answer: "So towns of different sizes can be compared fairly",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "In a survey of 200 people, 30 take the train to work. (a) What percent take the train? (b) What percent do NOT take the train?",
    answer: "(a) 15% (b) 85%",
    accept: ["15%; 85%"],
    hints: ["", "", ""],
  },
];
