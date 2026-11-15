// Quiz A - first attempt form
// SK G9 SP9.3 probability in society.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const SKG9U02_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A forecast says '50% chance of rain.' The best meaning is...",
    choices: [
      "It will rain for half the day",
      "On about 5 out of 10 similar days, it rained",
      "Rain and no rain will both happen tomorrow",
    ],
    answer: "On about 5 out of 10 similar days, it rained",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A forecast gives a 30% chance of freezing rain. Out of 50 similar days, about how many would you expect to have had freezing rain?",
    answer: "15 days", accept: ["15", "about 15 days"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "A shooter made 45 of her last 50 shots in games. Basing her next-shot chance on that record is using...",
    choices: ["Theoretical probability", "Experimental probability", "Subjective judgement"],
    answer: "Experimental probability",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A factory checks 60 phones and finds 48 pass inspection. What is the experimental probability that a phone passes, as a percent?",
    answer: "80%", accept: ["80 percent", "0.8", "80"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which pair of statements says exactly the SAME thing?",
    choices: [
      "1 in 10 win / 90% lose",
      "1 in 10 win / 10% lose",
      "1 in 10 win / 9 in 10 win",
    ],
    answer: "1 in 10 win / 90% lose",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A machine makes parts with 4% defective. Out of 500 parts, about how many would you expect to be defective?",
    answer: "20", accept: ["20 parts", "about 20"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A poll phones only landlines in one small town and announces 'Most Canadians support the change.' The main weakness is...",
    choices: [
      "The sample is not representative of all Canadians",
      "Phones cannot be used for polls",
      "The word 'most' is not allowed in polls",
    ],
    answer: "The sample is not representative of all Canadians",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A shampoo ad says: '8 out of 10 dentists recommend our brand!' The fine print: the company asked 10 dentists, all paid by the company. (a) Is '8 out of 10' a trustworthy probability for dentists in general? Answer yes or no. (b) How many dentists were actually asked?",
    answer: "(a) No (b) 10",
    accept: ["no; 10", "No - only 10 dentists, paid by the company", "(a) No (b) 10 dentists"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "Out of 1 000 tickets in a draw, 2 win a prize. As a percent, what is the chance that one ticket wins a prize?",
    answer: "0.2%", accept: ["0.2 percent", "0.002"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "In a school vote, 2 in 5 students support a new schedule, and the rest do not. (a) What fraction of students do NOT support it? (b) A poster claims: 'Most students support the new schedule!' Is that claim true? Answer yes or no.",
    answer: "(a) 3/5 (b) No",
    accept: ["3/5; no", "three fifths and no", "(a) 3/5 (b) No"],
    hints: ["", "", ""],
  },
];
