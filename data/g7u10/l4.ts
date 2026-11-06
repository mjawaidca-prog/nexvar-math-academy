// Lesson G7U10 L4 - transcribed from curriculum/content/G7U10-L4-experimental-vs-theoretical.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
      "Because the theoretical probability changes a little after each experiment",
    ],
    answer: "With only 40 trials, chance makes the results land near the theory but rarely exactly on it",
  },
  paired:
    "A coin is flipped 50 times and lands on heads 27 times. Find the experimental P(heads) and compare it with the theoretical P(heads). -> Experimental: 27/50 = 54%. Theoretical: 1/2 = 50%. Close, but not equal.",
  faded:
    "\"A die is rolled 12 times and a 5 comes up twice. Experimental P(5) = 2/12 = ___. The theoretical P(5) is ___.\" -> 2/12 = 1/6; theoretical 1/6 - this time they agree (small experiments sometimes land exactly on the theory, by chance)",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 0, max: 100, step: 10,
      points: [{ value: 25, label: "25% - theoretical P(A)", tone: "a" }, { value: 30, label: "30% - experimental P(A)", tone: "b", labelSide: "below" }],
      caption:
      "Both probabilities on one 0%-100% line: the theoretical 25% from the sample space, and the experimental 30% from the 40 spins (12/40). They sit near each other but not on top of each other — with 40 trials, close but not equal is the normal result.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 0, max: 100, step: 10,
      points: [{ value: 50, label: "50% - theoretical P(heads)", tone: "a" }, { value: 54, label: "54% - experimental P(heads)", tone: "b", labelSide: "below" }],
      caption:
      "The coin comparison on one line: theory says 50%, and the 50 flips gave 27/50 = 54%. The experimental point sits just right of the theoretical point — close, but not equal, exactly as chance predicts.",
    } satisfies VisualSpec,
  },
};

export const G7U10L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A spinner with 4 equal sections is spun 30 times. Red comes up 12 times. Find the experimental P(red) as a percent.",
    answer: "40%", accept: ["12/30", "2/5", "0.4", "40"],
    hints: [
      "Experimental probability uses trials: favourable trials over total trials.",
      "Favourable trials = 12; total trials = 30.",
      "12/30 = 2/5 = 40%.",
    ],
    wrongFeedback:
      "Experimental probability approaches the theoretical probability as trials grow - it is not required to equal it. 40% from a spinner whose theory is 25% is a normal result, not a broken spinner.",
  },
  {
    n: 2, type: "short",
    question: "For the spinner in Q1, state the theoretical P(red).",
    answer: "1/4 = 25%", accept: ["1/4", "25%", "0.25"],
    visual: {
      kind: "circle",
      sectors: [{ angle: 90, tone: "a", label: "red" }, { angle: 90 }, { angle: 90 }, { angle: 90 }],
      caption:
      "The spinner of Q1 itself: 4 equal sections, and 1 of them is red. Theoretical probability ignores the trials completely — it is red's share of these 4 sections.",
    },
    hints: [
      "Theory ignores the trials - go back to the sample space.",
      "The spinner has 4 equal sections; red is 1 of them.",
      "Theoretical P(red) = 1/4 = 25%. (The experiment gave 40%: close to, but not equal to, the theory.)",
    ],
    wrongFeedback:
      "Theory ignores the trials: the spinner has 4 equal sections and red is 1 of them, so theoretical P(red) = 1/4 = 25%.",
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
    wrongFeedback:
      "\"Experimental\" means the numbers come from trials: experimental probability = favourable trials / total trials. Counting the sample space gives the theoretical probability instead.",
  },
  {
    n: 4, type: "short",
    question: "A coin is flipped 80 times. Tails comes up 44 times. Find the experimental P(tails) as a percent.",
    answer: "55%", accept: ["44/80", "11/20", "0.55", "55"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 8, cols: 10,
      filledCells: 44,
      cell: "tile",
      caption:
      "The 80 flips as counters: 44 filled cells are the tails results, out of 80 trials in total. The experimental probability is the filled share of the whole grid — turn 44/80 into a percent.",
    },
    hints: [
      "Favourable trials over total trials, then convert to a percent.",
      "44 favourable out of 80 trials. Divide top and bottom by 8: 44/80 = 11/20.",
      "11/20 = 55/100 = 55%.",
    ],
    wrongFeedback:
      "Favourable trials over total trials: 44/80. Simplify (divide top and bottom by 4): 11/20 = 55/100 = 55%.",
  },
  {
    n: 5, type: "short",
    question: "A bag holds 3 red marbles and 1 blue marble. A student draws a marble, records its colour, and puts it back - 20 times in total. Blue is drawn 3 times. Find the experimental P(blue) and the theoretical P(blue).",
    answer: "Experimental: 3/20 = 15%. Theoretical: 1/4 = 25%", accept: ["15%; 25%", "3/20; 1/4", "Experimental 15%, theoretical 25%"],
    visual: {
      kind: "fraction",
      bars: [{ label: "experimental: 3/20", parts: 20, shaded: 3, tone: "b" }, { label: "theoretical: 1/4", parts: 4, shaded: 1, tone: "a" }],
      caption:
      "The two probabilities as two bars. The trials bar: blue was drawn 3 times out of 20 draws — that share is the experimental probability. The bag bar: 1 blue marble out of the 4 marbles in the bag — that share is the theoretical probability. They need not match: chance over only 20 draws explains a gap.",
    },
    hints: [
      "Two separate calculations: one from the trials, one from the bag itself.",
      "Experiment: 3 blue draws out of 20 trials. Theory: 1 blue marble out of 4 marbles.",
      "Experimental = 3/20 = 15%; theoretical = 1/4 = 25%. With only 20 trials, chance explains the gap - more draws would be expected to land closer to 25%.",
    ],
    wrongFeedback:
      "Two separate calculations: the experiment gives 3 blue draws out of 20 trials = 3/20 = 15%; the theory counts the bag itself: 1 blue marble out of 4 = 1/4 = 25%. With only 20 trials, chance explains the gap.",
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
    wrongFeedback:
      "Chance wobbles balance out over many trials, so the experimental probability settles closer to the theoretical probability - without ever being forced to equal it exactly.",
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
    visual: {
      kind: "fraction",
      bars: [{ label: "3/4", parts: 4, shaded: 3, tone: "a" }],
      caption:
      "Leo's four flips as a bar: 3 shaded parts are heads, out of 4 trials. This bar pictures a share of TRIALS — decide which kind of probability a share of trials can ever be, before judging Leo's claim about theory.",
    },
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
    visual: {
      kind: "fraction",
      bars: [{ label: "1/4", parts: 4, shaded: 1, tone: "a" }],
      caption:
      "The carnival spinner's theoretical probability as a bar: 1 winning part out of 4 equal parts. A prediction multiplies this share by the number of spins — 200 — and the answer is 'about', never a promise.",
    },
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
    answer: "(a) 23% (b) 25% (c) 50%; 50%",
    accept: ["23%; 25%; 50%, 50%", "23/100; 1/4; 50%, 50%", "(a) 23% (b) 1/4 (c) 50%; 50%", "23%, 25%, 50%, 50%", "23/100; 1/4; 50%, 50%", "(a) 23% (b) 25% (c) 50%; 50%"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 30],
      bars: [
      { label: "HH", value: 23 },
      { label: "HT", value: 26 },
      { label: "TH", value: 24 },
      { label: "TT", value: 27 }
      ],
      axisLabels: { y: "flips" },
      caption:
      "The 100 flips as bars: HH 23, HT 26, TH 24, TT 27 — 100 trials in total. Experimental probabilities divide these bar heights by 100; theoretical probabilities come from the sample space {HH, HT, TH, TT} instead. Part (c) needs the two mixed bars added together.",
    },
    hints: [
      "Three answers come from the results table, and two from the sample space {HH, HT, TH, TT}. For (c), remember the two orders both count.",
      "(a) HH trials: 23 out of 100. (c) Mixed results: HT 26 + TH 24 = 50 trials; in the sample space, 2 of the 4 outcomes are mixed.",
      "(a) 23%. (b) 1/4 = 25%. (c) Experimental 50/100 = 50%; theoretical 2/4 = 50%.",
    ],
    wrongFeedback:
      "Experimental probability comes from the 100 trials: (a) HH happened 23 times, so 23/100 = 23%. (b) Theoretical probability comes from the sample space {HH, HT, TH, TT}: 1 of 4 is HH, so 1/4 = 25%. (c) One head and one tail happened 26 + 24 = 50 times, so 50/100 = 50%; theoretically the event is HT or TH - 2 of the 4 outcomes - 2/4 = 1/2 = 50%.",
  },
];
