// Quiz B - parallel retake form
// ON G7 D1.1 why percentages represent the distribution of a variable in large data sets; D1.2 collecting and organizing data using percentages. No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const ONG7U03_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A percentage shows...",
    choices: ["Each category's share of the whole, out of 100", "The total population", "Only the largest category"],
    answer: "Each category's share of the whole, out of 100",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A school has 1000 students and 250 walk. What percent walk?",
    answer: "25%",
    accept: ["25", "25 percent"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A school has 800 students and 25% arrive by car. How many students arrive by car?",
    answer: "200",
    accept: ["200 students"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A missing category's percent can be worked out because all the percents add to...",
    choices: ["100%", "The biggest percent", "Zero"],
    answer: "100%",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "In a survey, 90 of 450 people chose dance. What percent chose dance?",
    answer: "20%",
    accept: ["20", "20 percent"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Library A: 45 of 90 members borrow comics (50%). Library B: 120 of 300 members borrow comics (40%). Which library has the greater SHARE of comic borrowers?",
    choices: ["Library A", "Library B", "Equal shares"],
    answer: "Library A",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Travel survey of 120 students: Bus 84, Walk 36. What percent walk?",
    answer: "30%",
    accept: ["30", "30 percent"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A report lists: 30%, 30%, 20%, 10%. (a) What is the total of these percents? (b) Is the report correct? Answer yes or no.",
    answer: "(a) 90% (b) No",
    accept: ["90%; no"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Why would a province report survey results in percentages?",
    choices: ["To compare regions with very different population sizes fairly", "To keep the counts secret", "Because percentages are traditional"],
    answer: "To compare regions with very different population sizes fairly",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "In a survey of 500 people, 200 play chess. (a) What percent play chess? (b) What percent do NOT play chess?",
    answer: "(a) 40% (b) 60%",
    accept: ["40%; 60%"],
    hints: ["", "", ""],
  },
];
