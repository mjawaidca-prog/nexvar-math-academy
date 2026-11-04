// Lesson U10 L3 - transcribed from curriculum/content/U10-L3-equally-likely-outcomes-and-experiments.md
import type { PracticeItem } from "../u04";

export const U10L3_GOAL =
  "I can tell when outcomes are equally likely, and find the likelihood of an event by counting: favourable outcomes / possible outcomes. I can also compare that likelihood with the relative frequency from actually running the experiment.";

export const U10L3_VOCAB = [
  { term: "Equally likely", def: "outcomes that have the same chance of happening, like the six faces of a fair die." },
  { term: "Favourable outcome", def: "an outcome that counts as a \"success\" for the event you are asking about, like rolling an even number." },
  { term: "Possible outcomes", def: "every outcome that could happen, counted one by one - the six faces, the eight sectors, the twelve counters." },
  { term: "Fair", def: "a device is fair when its outcomes are equally likely: a balanced die, a spinner with equal sectors." },
];

export const U10L3_TEACHING = {
  workedExample:
    "A fair die has faces 1, 2, 3, 4, 5, 6 - six possible outcomes, all equally likely. Step 1: Event: roll an even number. The favourable outcomes are 2, 4, 6 - that is 3 favourable. Step 2: Likelihood = favourable / possible = 3/6. Step 3: Simplify: 3/6 = 1/2. (As a relative-frequency-style fraction: the even faces are half of all the faces.)",
  selfExplanation: {
    prompt: "The denominator in 3/6 counts...",
    choices: [
      "The even numbers only",
      "All six faces of the die - every possible outcome",
    ],
    answer: "All six faces of the die - every possible outcome",
  },
  paired: "What is the likelihood of rolling a number greater than 4 on a fair die? -> 2/6 = 1/3 (the favourable faces are 5 and 6)",
  faded:
    "\"Likelihood of rolling exactly a 5: ___/6.\" -> 1 (1/6)",
};

export const U10L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A fair coin has two equally likely sides. What is the likelihood of tossing heads, as a fraction?",
    answer: "1/2", accept: ["0.5"],
    hints: [
      "How many favourable outcomes are there for heads, and how many possible outcomes in all?",
      "Favourable: 1 (heads). Possible: 2 (heads, tails). Likelihood = favourable / possible.",
      "1/2.",
    ],
  },
  {
    n: 2, type: "short",
    question: "What is the likelihood of rolling a 3 on a fair die, as a fraction?",
    answer: "1/6",
    hints: [
      "Count the favourable faces first: how many faces show a 3?",
      "One face is favourable out of six possible faces.",
      "1/6.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A spinner has 4 equal sectors: 2 red, 1 blue, 1 yellow. The likelihood of landing on blue is:",
    choices: ["1/2", "1/4", "1/3", "2/4"],
    answer: "1/4",
    hints: [
      "Count equal sectors, not colours: how many sectors are there, and how many are blue?",
      "Blue owns 1 of the 4 equal sectors. (One choice is the colour-name trap: 3 colours does not mean thirds.)",
      "1/4.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A bag holds 3 red, 3 blue, 3 green, and 3 yellow counters. What is the likelihood of drawing a yellow counter, in simplest form?",
    answer: "1/4", accept: ["3/12"],
    hints: [
      "What is the total number of counters - the possible outcomes?",
      "There are 12 counters; 3 are yellow, so the fraction is 3/12. Simplify by dividing by 3.",
      "1/4.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A game spinner has 10 equal sectors, and 4 of them are marked \"win\". What is the likelihood of landing on \"win\", in simplest form?",
    answer: "2/5", accept: ["4/10"],
    hints: [
      "Which sectors count as favourable for this event?",
      "4 favourable sectors out of 10 possible sectors: 4/10. Divide both by 2.",
      "2/5.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A coin was tossed 50 times and came up heads 26 times and tails 24 times. What is the relative frequency of heads, in simplest form - and is it exactly the same as the likelihood of heads on a fair coin?",
    answer: "13/25; no", accept: ["26/50 = 13/25; no", "13/25; no, it is close to 1/2 but not exactly 1/2", "13/25, no"],
    hints: [
      "Relative frequency uses the counts that actually happened: heads over total tosses.",
      "26/50 simplifies to 13/25. Compare with the equally likely count 1/2 = 25/50.",
      "13/25 is not 1/2; the experiment landed near the likelihood, not exactly on it.",
    ],
    wrongFeedback:
      "The likelihood says heads should come up about half the time in the long run. In 50 real tosses, 26 heads is close to half - experiments vary a little from the counted likelihood.",
  },
  {
    n: 7, type: "mc",
    question: "Which device is fair - its outcomes equally likely?",
    choices: [
      "A spinner with 3 big red sectors and 1 tiny blue sector",
      "A die with two 6 faces and no 3 face",
      "A coin with heads on both sides",
      "A spinner with 6 equal sectors",
    ],
    answer: "A spinner with 6 equal sectors",
    hints: [
      "Fair means every outcome has the same chance. Check each device for equal pieces and no missing or doubled outcomes.",
      "The first has unequal sectors; the second doubles one face and loses another; the third can never land tails.",
      "Only the spinner with 6 equal sectors gives every outcome the same chance.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A spinner has 5 equal sectors: 3 red and 2 blue. Kai says: \"The likelihood of red is 1/2, because there are 2 colours.\" Find Kai's mistake and give the correct likelihood of red.",
    answer: "3/5", accept: ["3/5; Kai counted colours, not sectors"],
    hints: [
      "What should the denominator count - names, or equal sectors?",
      "There are 5 equally likely sectors; how many of them are red?",
      "Red = 3 favourable out of 5 possible = 3/5.",
    ],
    wrongFeedback:
      "There are 2 colours, but likelihood does not count names - it counts equal pieces. Red owns 3 of the 5 equal sectors, so red's likelihood is 3/5.",
  },
  {
    n: 9, type: "short",
    question: "Ten cards numbered 1 to 10 are shuffled in a hat, and one is drawn. What is the likelihood of drawing a number less than 5, in simplest form?",
    answer: "2/5", accept: ["4/10"],
    hints: [
      "List the favourable numbers first: which numbers from 1 to 10 are less than 5?",
      "1, 2, 3, 4 - that is 4 favourable out of 10 possible. Simplify by 2.",
      "2/5.",
    ],
    wrongFeedback:
      "List the favourable outcomes one by one before you count them: for 'less than 5' the cards are 1, 2, 3, 4 - four outcomes.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - compare two likelihoods by counting",
    question: "A bag holds 4 red, 2 blue, and 2 green marbles. a) What is the likelihood of drawing a blue marble, in simplest form? b) Is blue as likely as red? Use both likelihoods to explain.",
    answer: "1/4; no", accept: ["2/8 = 1/4; no", "1/4; no - red is 1/2", "1/4; no, red's likelihood (1/2) is greater"],
    hints: [
      "Start with the total: how many marbles are there in all?",
      "Blue: 2 of 8 total. Red: 4 of 8 total. Compare the two simplified fractions.",
      "Blue = 1/4, red = 1/2; 1/2 > 1/4, so blue is less likely than red.",
    ],
  },
];
