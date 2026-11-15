// Quiz B - parallel retake form
// SK G9 SP9.3 probability in society.
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const SKG9U02_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A forecast gives an 80% chance of sun. Out of 15 similar days, about how many would you expect to have been sunny?",
    answer: "12 days", accept: ["12", "about 12 days"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "For a fair six-sided die, P(rolling a 3) = 1/6. This probability is an example of...",
    choices: ["Experimental probability", "Theoretical probability", "Subjective judgement"],
    answer: "Theoretical probability",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A goalie faced 120 shots this season and stopped 90 of them. What is the experimental probability that she stops a shot, as a percent?",
    answer: "75%", accept: ["75 percent", "0.75", "75"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which pair of statements says exactly the SAME thing?",
    choices: [
      "1 in 5 win / 80% lose",
      "1 in 5 win / 20% lose",
      "1 in 5 win / 5 in 5 lose",
    ],
    answer: "1 in 5 win / 80% lose",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A website says 5% of its visitors click an ad. Out of 400 visitors, about how many clicks would you expect?",
    answer: "20", accept: ["20 clicks", "about 20"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "A die-maker claims: 'Our die is fair, so every face has probability exactly 1/6.' The hidden assumption is...",
    choices: [
      "That the die is perfectly balanced, with no face favoured",
      "That dice are always rolled on a table",
      "That 1/6 is a large probability",
    ],
    answer: "That the die is perfectly balanced, with no face favoured",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "A train on one route was on time on 88% of its trips last year. What percent of its trips were late?",
    answer: "12%", accept: ["12 percent", "12"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A headline shouts: 'Risk of shark bite DOUBLES at Prairie beaches!' The figures: the risk rose from 1 in 20 000 swims to 2 in 20 000 swims. (a) Is the headline's suggestion - that swimming is now very dangerous - fair? Answer yes or no. (b) As a percent, what is the new risk?",
    answer: "(a) No (b) 0.01%",
    accept: ["no; 0.01%", "No - the new risk is 0.01 percent", "(a) No (b) 0.01 percent"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Which decision blends theoretical probability, experimental data AND subjective judgement?",
    choices: [
      "An insurer setting a premium from accident statistics, risk models, and an adjuster's judgement of one unusual case",
      "A student guessing the outcome of one coin flip, going only on the theory that heads and tails are equally likely to land",
      "A computer rolling a virtual die once on a screen, with no past data recorded and no judgement applied to the result",
    ],
    answer: "An insurer setting a premium from accident statistics, risk models, and an adjuster's judgement of one unusual case",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A game advertises: '1 in 8 players wins a prize!' (a) What fraction of players do NOT win a prize? (b) A critic writes: 'Almost everyone who plays wins!' Is that claim true? Answer yes or no.",
    answer: "(a) 7/8 (b) No",
    accept: ["7/8; no", "seven eighths and no", "(a) 7/8 (b) No"],
    hints: ["", "", ""],
  },
];
