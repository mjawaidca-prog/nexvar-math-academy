// Lesson BCWPMU01 L1 - BC 10-WPM "experimental probability"
import type { PracticeItem } from "../u04";
import type { BCWPMU01LessonData } from "./index";

export const BCWPMU01L1_GOAL =
  "I can run simulations and games to find an experimental probability, state it as a fraction, decimal or percent, and compare it with the theoretical probability.";

export const BCWPMU01L1_VOCAB = [
  { term: "Trial", def: "one run of an experiment: one coin toss, one spin, one draw." },
  { term: "Experimental probability", def: "the fraction of trials in which an outcome actually happened: (times it happened) / (total trials). It comes from running the experiment." },
  { term: "Theoretical probability", def: "the fraction predicted from equal chances before experimenting, like 1/2 for heads on a fair coin." },
  { term: "Simulation", def: "using a model - a coin, die, spinner or random draw - to stand in for a real situation so its chances can be studied safely and cheaply." },
];

export const BCWPMU01L1_TEACHING: BCWPMU01LessonData["teaching"] = {
  workedExample:
    "A class tosses a coin 50 times as a game simulation: heads comes up 28 times and tails 22 times. Step 1 (experimental probability of heads): 28 heads / 50 trials = 28/50 = 0.56 = 56%. Step 2 (theoretical probability): a fair coin has 2 equally likely sides, so theory predicts 1/2 = 50%. Step 3 (compare): 56% is close to 50% but not equal. Experimental results bounce around the theoretical value; with more trials they usually settle closer to it. This is exactly how sampling works on a job site: a quality checker who tests 50 parts and finds 3 faulty estimates the fault rate as 3/50 = 6% - an experimental probability used to make a real decision.",
  selfExplanation: {
    prompt: "Getting 28 heads in 50 tosses does not prove the coin is unfair because...",
    choices: [
      "Coins cannot be unfair",
      "Experimental results vary from test to test and only settle near the theoretical value over many trials",
      "The number 28 is bigger than 25, and any result bigger than exactly half automatically proves the coin is loaded and must be thrown away",
    ],
    answer: "Experimental results vary from test to test and only settle near the theoretical value over many trials",
  },
  paired:
    "A die is rolled 30 times and a 6 comes up 4 times. What is the experimental probability of rolling a 6, and how does it compare with the theoretical probability? -> Experimental: 4/30 = 2/15, about 13%. Theoretical: 1/6, about 17%. The experiment landed a little below theory - normal variation for only 30 trials.",
  faded:
    "\"In 80 spins, a spinner lands on red 26 times. The experimental probability of red is 26 out of ___ trials, which simplifies to 13 out of ___\" -> 80; 40",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 2],
      yRange: [0, 30],
      yStep: 5,
      bars: [
        { label: "Heads", value: 28, tone: "a" },
        { label: "Tails", value: 22 },
      ],
      caption: "Results of 50 coin tosses: 28 heads and 22 tails. Heads came up 28/50 = 56% of the trials, near the theoretical 50%.",
    },
  },
};

export const BCWPMU01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A coin is tossed 20 times and lands on tails 9 times. What is the experimental probability of tails?",
    answer: "9/20", accept: ["9 out of 20", "0.45", "45%"],
    hints: [
      "Experimental probability = (times the outcome happened) / (total trials).",
      "Tails happened 9 times; the total number of tosses is 20.",
      "Write the fraction with 9 on top.",
    ],
    wrongFeedback:
      "Count trials, not outcomes on the coin: tails happened 9 times out of 20 tosses, so the experimental probability is 9/20. The theoretical 1/2 is what theory predicts, not what this experiment produced.",
  },
  {
    n: 2, type: "short",
    question: "A spinner is spun 40 times and lands on red 10 times. What is the experimental probability of red, as a percent?",
    answer: "25%", accept: ["25", "0.25", "1/4"],
    hints: [
      "First write the fraction: reds / total spins.",
      "10/40 simplifies to 1/4.",
      "Convert 1/4 to a percent.",
    ],
    wrongFeedback:
      "The fraction is 10/40 = 1/4, and 1/4 as a percent is 25%. Using the count 10 alone, or dividing by the wrong total, breaks the definition: outcomes over trials.",
  },
  {
    n: 3, type: "mc",
    question: "What is the theoretical probability of rolling a 4 on a fair die?",
    choices: ["1 out of 4", "4 out of 6", "1 out of 6", "Certain"], answer: "1 out of 6",
    hints: [
      "Theoretical probability counts equally likely faces before any rolling happens.",
      "The die has 6 faces; the 4 is one of them.",
      "One favourable face out of the total faces.",
    ],
    wrongFeedback:
      "Theory counts the faces: the 4 is 1 face out of 6 equally likely faces, so the theoretical probability is 1 out of 6. The number rolled (4) is not the count of favourable faces.",
  },
  {
    n: 4, type: "short",
    question: "In 100 free throws at a workplace charity game, a player scores 73 times. What is the experimental probability of scoring, as a percent?",
    answer: "73%", accept: ["73/100", "0.73", "73"],
    hints: [
      "Scores divided by total throws, then convert to a percent.",
      "73 scores out of 100 throws.",
      "A fraction out of 100 is already a percent.",
    ],
    wrongFeedback:
      "73 scores / 100 throws = 73/100 = 73%. Experimental probability always uses the totals from the experiment that was actually run.",
  },
  {
    n: 5, type: "short",
    question: "The dot plot shows the results of 15 rolls of a fair die in a game. What is the experimental probability of rolling a 4?",
    answer: "4/15", accept: ["4 out of 15"],
    hints: [
      "Count the dots above 4 on the plot, and count the total dots.",
      "There are 4 dots above the 4, and 15 dots in total.",
      "Write (dots above 4) / (total dots).",
    ],
    wrongFeedback:
      "Read the plot: 4 dots sit above the value 4, and the plot holds 2 + 3 + 2 + 4 + 1 + 3 = 15 dots in total. The experimental probability is 4/15.",
    visual: {
      kind: "dotPlot",
      min: 1,
      max: 6,
      step: 1,
      stacks: [
        { value: 1, count: 2 },
        { value: 2, count: 3 },
        { value: 3, count: 2 },
        { value: 4, count: 4 },
        { value: 5, count: 1 },
        { value: 6, count: 3 },
      ],
      axisLabel: "Number rolled",
      caption: "Results of 15 die rolls: each dot is one roll.",
    },
  },
  {
    n: 6, type: "short",
    question: "A game bag holds 3 red counters and 1 blue counter, so the theoretical probability of red is 3/4. In 20 draws (with the counter replaced each time), red was drawn 12 times. What is the experimental probability of red?",
    answer: "12/20", accept: ["3/5", "60%", "0.6", "12 out of 20"],
    hints: [
      "Experimental probability comes from the draws that actually happened, not from the bag's contents.",
      "Red was drawn 12 times out of 20 draws.",
      "Write draws of red over total draws.",
    ],
    wrongFeedback:
      "The experiment produced 12 reds in 20 draws, so the experimental probability is 12/20 = 3/5. The 3/4 figure is the theoretical probability from the bag's contents - the question asks for the experimental one.",
  },
  {
    n: 7, type: "mc",
    question: "An experimental probability is usually CLOSEST to the theoretical probability when the experiment has...",
    choices: ["Very few trials", "Only 1 trial", "Trials done as quickly as possible", "A very large number of trials"], answer: "A very large number of trials",
    hints: [
      "Think of the coin example: 50 tosses gave 56% against a 50% theory. What happens with 5,000 tosses?",
      "Random bouncing averages out as trials pile up.",
      "Pick the choice with the most trials.",
    ],
    wrongFeedback:
      "With few trials, chance bounces dominate the result. As the number of trials grows large, the experimental probability usually settles closer and closer to the theoretical probability.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ravi spins a spinner 10 times and gets blue 4 times. He says: \"The experimental probability of blue is 4/6, because the spinner has 6 sections.\" Find Ravi's mistake: what is the correct experimental probability of blue?",
    answer: "4/10", accept: ["2/5", "4 out of 10", "40%", "Ravi used the number of sections as the denominator. Experimental probability divides by the number of trials: blue happened 4 times in 10 spins, so it is 4/10."],
    hints: [
      "What does the bottom of an experimental probability count - sections, or trials?",
      "The experiment ran 10 spins. Blue happened in 4 of them.",
      "Write (times blue happened) / (spins actually done).",
    ],
    wrongFeedback:
      "Experimental probability is built from trials: blue happened 4 times in 10 spins, giving 4/10. The 6 sections belong to the theoretical probability - Ravi mixed the two definitions.",
  },
  {
    n: 9, type: "short",
    question: "A button is dropped 50 times in a science-of-games test. It lands face up 31 times. What is the experimental probability that it lands face down?",
    answer: "19/50", accept: ["19 out of 50", "38%", "0.38"],
    hints: [
      "Face down happened in the trials that were NOT face up.",
      "Face-down landings: 50 - 31 = 19.",
      "Write 19 over the total drops.",
    ],
    wrongFeedback:
      "Face down happened 50 - 31 = 19 times out of 50 drops, so the probability is 19/50. Using 31/50 answers the face-up question, not this one.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A die is rolled 60 times and a 5 appears 8 times. What is the experimental probability of rolling a 5? (b) What is the theoretical probability of rolling a 5 on one roll?",
    answer: "(a) 8/60 (b) 1/6", accept: ["8/60; 1/6", "2/15; 1/6", "(a) 8/60 = 2/15. (b) 1/6 - one face out of six equally likely faces."],
    hints: [
      "For (a): use the experiment's own numbers - 5s rolled over total rolls. For (b): count faces on the die.",
      "(a) 8 appearances out of 60 rolls. (b) The 5 is 1 of 6 faces.",
      "Write both: (a) the experimental fraction; (b) the theoretical fraction.",
    ],
    wrongFeedback:
      "Part (a): the experiment gives 8 fives in 60 rolls, so the experimental probability is 8/60. Part (b): theory counts faces - 1 face out of 6, so 1/6. The two numbers answer different questions.",
  },
];
