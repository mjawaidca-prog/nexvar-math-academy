// Lesson G7U10 L4 - transcribed from curriculum/content/G7U10-L4-experimental-vs-theoretical.md
import type { PracticeItem } from "../u04";

export const G7U10L4_GOAL =
  "I can run or read a probability experiment, calculate the experimental probability from the results, compare it with the theoretical probability from the sample space, and explain why more trials usually bring the two closer together.";

export const G7U10L4_VOCAB = [
  { term: "Experimental probability", def: "the probability calculated from results of actual trials: favourable trials / total trials." },
  { term: "Trial", def: "one run of an experiment: one flip, one spin, one roll." },
  { term: "Theoretical probability", def: "the probability calculated by counting the sample space, with no trials at all (review from L3)." },
  { term: "Prediction", def: "using a probability to say about how many times an event should happen in a given number of trials: probability x number of trials." },
];

export const G7U10L4_TEACHING = {
  workedExample:
    "A spinner has 4 equal sections: A, B, C, D. It is spun 40 times. Section A lands 12 times. Step 1: Theoretical probability (from the sample space - no trials needed): P(A) = 1/4 = 25%. Step 2: Experimental probability (from the results): P(A) = favourable trials / total trials = 12/40 = 3/10 = 30%. Step 3: Compare: 30% (experiment) vs 25% (theory). They are close, but not equal - and that is normal. Trials are affected by chance; 40 spins is not enough to force the results to match the theory exactly. Step 4: The two numbers answer different questions. Theory says what SHOULD happen in the long run; the experiment says what DID happen this time. Model both ways: the tally chart of the 40 spins, AND both probabilities marked on a 0%-100% number line - 25% and 30%, near each other but not on top of each other. Say it plainly: experimental probability never rewrites the theory. It estimates it.",
  selfExplanation: {
    prompt: "The experiment gave 30% but the theory says 25%. What is the best explanation?",
    choices: [
      "With only 40 trials, chance makes the results land near the theory but rarely exactly on it",
      "The spinner must be broken, because experiments always equal theory",
    ],
    answer: "With only 40 trials, chance makes the results land near the theory but rarely exactly on it",
  },
  paired:
    "A coin is flipped 50 times and lands on heads 27 times. Find the experimental P(heads) and compare it with the theoretical P(heads). -> Experimental: 27/50 = 54%. Theoretical: 1/2 = 50%. Close, but not equal.",
  faded:
    "\"A die is rolled 12 times and a 5 comes up twice. Experimental P(5) = 2/12 = ___. The theoretical P(5) is ___.\" -> 2/12 = 1/6; theoretical 1/6 - this time they agree (small experiments sometimes land exactly on the theory, by chance)",
};

export const G7U10L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A spinner with 4 equal sections is spun 20 times. Red comes up 6 times. Find the experimental P(red) as a percent.",
    answer: "30%", accept: ["6/20", "3/10", "0.3", "30"],
    hints: [
      "Experimental probability uses trials: favourable trials over total trials.",
      "Favourable trials = 6; total trials = 20. On the number line, 6/20 sits a little above 1/4.",
      "6/20 = 3/10 = 30%.",
    ],
    wrongFeedback:
      "Experimental probability approaches the theoretical probability as trials grow - it is not required to equal it. 30% from a spinner whose theory is 25% is a normal result, not a broken spinner.",
  },
  {
    n: 2, type: "short",
    question: "For the spinner in Q1, state the theoretical P(red).",
    answer: "1/4 = 25%", accept: ["1/4", "25%", "0.25"],
    hints: [
      "Theory ignores the trials - go back to the sample space.",
      "The spinner has 4 equal sections; red is 1 of them.",
      "Theoretical P(red) = 1/4 = 25%. (The experiment gave 30%: close to, but not equal to, the theory.)",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Experimental probability is found by:",
    choices: [
      "Counting favourable outcomes in the sample space",
      "Running trials and dividing the favourable trials by the total trials",
      "Guessing the most likely result",
      "Drawing a tree diagram",
    ], answer: "Running trials and dividing the favourable trials by the total trials",
    hints: [
      "\"Experimental\" is the clue: the answer must involve actually doing the experiment.",
      "Options A and D build the THEORY. Option B uses trial results.",
      "Experimental probability = favourable trials / total trials - option B.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A coin is flipped 80 times. Tails comes up 44 times. Find the experimental P(tails) as a percent.",
    answer: "55%", accept: ["44/80", "11/20", "0.55", "55"],
    hints: [
      "Favourable trials over total trials, then convert to a percent.",
      "44 favourable out of 80 trials. Divide top and bottom by 8: 44/80 = 11/20.",
      "11/20 = 55/100 = 55%.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A bag holds 3 red marbles and 1 blue marble. A student draws a marble, records its colour, and puts it back - 20 times in total. Blue is drawn 3 times. Find the experimental P(blue) and the theoretical P(blue), and give one reason they might be different.",
    answer: "Experimental: 3/20 = 15%. Theoretical: 1/4 = 25%", accept: ["15%; 25%", "3/20; 1/4", "Experimental 15%, theoretical 25%"],
    hints: [
      "Two separate calculations: one from the trials, one from the bag itself.",
      "Experiment: 3 blue draws out of 20 trials. Theory: 1 blue marble out of 4 marbles.",
      "Experimental = 3/20 = 15%; theoretical = 1/4 = 25%. With only 20 trials, chance explains the gap - more draws would be expected to land closer to 25%.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "As the number of trials in an experiment gets larger and larger, the experimental probability usually:",
    choices: [
      "Gets closer to the theoretical probability",
      "Moves farther and farther from the theoretical probability",
      "Becomes exactly equal to the theoretical probability after 10 trials",
      "Stays exactly the same no matter what happens",
    ], answer: "Gets closer to the theoretical probability",
    hints: [
      "Think of the coin: 4 flips can give 75% heads; can 4,000 flips plausibly give 75% heads?",
      "Chance wobbles balance out over many trials, so the experimental value settles near the theory - without ever being forced to equal it exactly.",
      "It gets closer - option A. (Option C is the trap: no fixed number of trials guarantees equality.)",
    ],
  },
  {
    n: 7, type: "short",
    question: "Two dice are rolled 36 times. A sum of 2 comes up 2 times. Find the experimental P(sum of 2) and the theoretical P(sum of 2).",
    answer: "Experimental: 1/18. Theoretical: 1/36", accept: ["2/36 = 1/18; 1/36", "1/18; 1/36"],
    hints: [
      "Experiment from the results table; theory from the dice table. Keep the denominators straight: trials for one, cells for the other.",
      "Experiment: 2 favourable trials out of 36 rolls. Theory: count the cells summing to 2 - only (1,1).",
      "Experimental = 2/36 = 1/18; theoretical = 1/36.",
    ],
    wrongFeedback:
      "Experimental probability divides by TRIALS; theoretical probability divides by OUTCOMES in the sample space. Say which one you are computing before you divide.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo flips a coin 4 times and gets heads 3 times. He announces: \"The theoretical probability of heads is 75% - my experiment proves it.\" Find Leo's mistake and state the correct theoretical probability.",
    answer: "1/2 = 50%", accept: ["50%", "1/2", "The theoretical P(heads) is 1/2"],
    hints: [
      "Which kind of probability comes from trials, and which comes from counting the sample space? Sort Leo's 75% into the right family.",
      "75% = 3 favourable trials out of 4 - that is experimental. The sample space for one flip is {H, T}, equally likely.",
      "Theoretical P(heads) = 1/2 = 50%. Four trials cannot prove a theory; thousands of trials would settle near 50%, not 75%.",
    ],
    wrongFeedback:
      "Four trials tell you what happened four times - nothing more. The theoretical probability comes from the sample space, and only a very large number of trials can be expected to land close to it.",
  },
  {
    n: 9, type: "short",
    question: "A carnival spinner has a theoretical P(win) = 1/4. About how many wins would you predict in 200 spins?",
    answer: "About 50 wins", accept: ["50", "50 wins", "About 50"],
    hints: [
      "Prediction = theoretical probability x number of trials.",
      "P(win) = 1/4; trials = 200. A quarter of 200 is...",
      "1/4 x 200 = 50. Say \"about 50,\" because the actual count is an experimental result.",
    ],
    wrongFeedback:
      "A prediction of about 50 wins in 200 spins is the centre of what to expect, not a promise. The actual count is an experimental result and will usually be a bit above or below.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - the full comparison",
    question:
      "Two coins are flipped 100 times. Results: HH 23 times, HT 26 times, TH 24 times, TT 27 times. (a) Find the experimental P(HH). (b) Find the theoretical P(HH). (c) Find the experimental probability of getting one head and one tail (in any order), and its theoretical probability.",
    answer: "(a) 23%. (b) 1/4 = 25%. (c) Experimental 50%; theoretical 1/2 = 50%",
    accept: ["23/100; 1/4; 50%, 50%", "(a) 23% (b) 25% (c) 50%; 50%"],
    hints: [
      "Three answers come from the results table, and two from the sample space {HH, HT, TH, TT}. For (c), remember the two orders both count.",
      "(a) HH trials: 23 out of 100. (c) Mixed results: HT 26 + TH 24 = 50 trials; in the sample space, 2 of the 4 outcomes are mixed.",
      "(a) 23%. (b) 1/4 = 25%. (c) Experimental 50/100 = 50%; theoretical 2/4 = 50%.",
    ],
  },
];
