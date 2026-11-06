// Lesson U10 L3 - transcribed from curriculum/content/U10-L3-equally-likely-outcomes-and-experiments.md
import type { PracticeItem } from "../u04";
import type { U10LessonData } from "./index";

export const U10L3_GOAL =
  "I can tell when outcomes are equally likely, and find the likelihood of an event by counting: favourable outcomes / possible outcomes. I can also compare that likelihood with the relative frequency from actually running the experiment.";

export const U10L3_VOCAB = [
  { term: "Equally likely", def: "outcomes that have the same chance of happening, like the six faces of a fair die." },
  { term: "Favourable outcome", def: "an outcome that counts as a \"success\" for the event you are asking about, like rolling an even number." },
  { term: "Possible outcomes", def: "every outcome that could happen, counted one by one - the six faces, the eight sectors, the twelve counters." },
  { term: "Fair", def: "a device is fair when its outcomes are equally likely: a balanced die, a spinner with equal sectors." },
];

export const U10L3_TEACHING: U10LessonData["teaching"] = {
  workedExample:
    "A fair die has faces 1, 2, 3, 4, 5, 6 - six possible outcomes, all equally likely. Step 1: Event: roll an even number. The favourable outcomes are 2, 4, 6 - that is 3 favourable. Step 2: Likelihood = favourable / possible = 3/6. Step 3: Simplify: 3/6 = 1/2. (As a relative-frequency-style fraction: the even faces are half of all the faces.)",
  selfExplanation: {
    prompt: "The denominator in 3/6 counts...",
    choices: [
      "The favourable outcomes only",
      "All six faces of the die - every possible outcome",
      "Only the outcomes that happened in the last experiment",
    ],
    answer: "All six faces of the die - every possible outcome",
  },
  paired: "What is the likelihood of rolling a number greater than 4 on a fair die? -> 2/6 = 1/3 (the favourable faces are 5 and 6)",
  faded:
    "\"Likelihood of rolling exactly a 5: ___/6.\" -> 1 (1/6)",
  visuals: {
      workedExample: {"kind": "fraction", "bars": [{"label": "3/6", "parts": 6, "shaded": 3, "tone": "a"}], "caption": "Rolling an even number, as a share of the die: the bar's 6 equal parts are the six faces, and 3 parts are shaded — the favourable faces 2, 4, 6. Likelihood = favourable / possible = 3/6, which simplifies to 1/2: the even faces are exactly half of all the faces."},
      paired: {"kind": "fraction", "bars": [{"label": "2/6", "parts": 6, "shaded": 2, "tone": "a"}], "caption": "Rolling greater than 4, as a share of the die: 2 of the bar's 6 face-parts shaded — the favourable faces 5 and 6. 2/6 simplifies to 1/3. The denominator always counts ALL the faces, never just the favourable ones."},
  },
};

export const U10L3_ITEMS: PracticeItem[] = [
  {
    visual: {"kind": "fraction", "bars": [{"label": "1/2", "parts": 2, "shaded": 1, "tone": "a"}], "caption": "The coin as a two-part bar: one part heads, one part tails, heads shaded. Likelihood = favourable / possible — one favourable side out of two equally likely sides. The bar is the whole experiment; the shaded part is the event."},
    n: 1, type: "short",
    question: "A fair coin has two equally likely sides. What is the likelihood of tossing heads, as a fraction?",
    answer: "1/2", accept: ["0.5"],
    hints: [
      "How many favourable outcomes are there for heads, and how many possible outcomes in all?",
      "Favourable: 1 (heads). Possible: 2 (heads, tails). Likelihood = favourable / possible.",
      "1/2.",
    ],
    wrongFeedback:
      "A fair coin has 2 equally likely sides and 1 of them is heads: likelihood = 1/2 - favourable outcomes over all possible outcomes.",
  },
  {
    visual: {"kind": "fraction", "bars": [{"label": "2/6", "parts": 6, "shaded": 2, "tone": "a"}], "caption": "Rolling a 3 or a 4, as a share of the die: exactly 2 of the bar's 6 face-parts shaded. Count the favourable faces first (how many faces show a 3 or a 4?), then place that count over all six possible faces."},
    n: 2, type: "short",
    question: "What is the likelihood of rolling a 3 or a 4 on a fair die, as a fraction in simplest form?",
    answer: "1/3", accept: ["2/6 = 1/3", "1/3 (2/6)"],
    hints: ["How many faces show a 3 or a 4?", "Favourable faces over all faces, then simplify.", "2/6 = 1/3."],
    wrongFeedback:
      "Two faces win (3 and 4) out of 6 equally likely faces: 2/6 = 1/3 in simplest form. Count every favourable face, not just one of them.",
  },
  {
    visual: {"kind": "circle", "sectors": [{"angle": 90, "label": "Red"}, {"angle": 90, "label": "Red"}, {"angle": 90, "label": "Blue"}, {"angle": 90, "label": "Yellow"}], "caption": "The spinner itself: 4 EQUAL sectors — 2 red, 1 blue, 1 yellow. Likelihood counts equal sectors, not colour names: blue owns 1 of the 4 sectors. (Three colours does not mean thirds — that is the trap one of the options sets.)"},
    n: 3, type: "mc",
    question: "A spinner has 4 equal sectors: 2 red, 1 blue, 1 yellow. The likelihood of landing on blue is:",
    choices: ["1/2", "1/4", "1/3", "2/4"],
    answer: "1/4",
    hints: [
      "Count equal sectors, not colours: how many sectors are there, and how many are blue?",
      "Blue owns 1 of the 4 equal sectors. (One choice is the colour-name trap: 3 colours does not mean thirds.)",
      "1/4.",
    ],
    wrongFeedback:
      "Likelihood counts equal sectors, not colours: blue owns 1 of the 4 equal sectors, so blue's likelihood is 1/4.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 0], "yRange": [0, 4], "yStep": 1, "bars": [{"label": "Red", "value": 3}, {"label": "Blue", "value": 3}, {"label": "Green", "value": 3}, {"label": "Yellow", "value": 3}], "axisLabels": {"y": "counters"}, "caption": "The bag as bars: 3 red, 3 blue, 3 green, 3 yellow — 12 counters in all, and the possible outcomes are the counters, not the colours. Yellow's likelihood is the yellow bar over the total: build that fraction and simplify it."},
    n: 4, type: "short",
    question: "A bag holds 3 red, 3 blue, 3 green, and 3 yellow counters. What is the likelihood of drawing a yellow counter, in simplest form?",
    answer: "1/4", accept: ["3/12"],
    hints: [
      "What is the total number of counters - the possible outcomes?",
      "There are 12 counters; 3 are yellow, so the fraction is 3/12. Simplify by dividing by 3.",
      "1/4.",
    ],
    wrongFeedback:
      "There are 12 counters and 3 are yellow: 3/12 = 1/4 in simplest form. Count every counter in the denominator, not just the colours.",
  },
  {
    visual: {"kind": "circle", "sectors": [{"angle": 36, "label": "Win"}, {"angle": 36, "label": "Win"}, {"angle": 36, "label": "Win"}, {"angle": 36, "label": "Win"}, {"angle": 36, "label": "Blank"}, {"angle": 36, "label": "Blank"}, {"angle": 36, "label": "Blank"}, {"angle": 36, "label": "Blank"}, {"angle": 36, "label": "Blank"}, {"angle": 36, "label": "Blank"}], "caption": "The game spinner itself: 10 equal sectors, 4 marked Win and 6 blank. Likelihood = favourable sectors / all sectors — count the Win sectors off the spinner, place them over 10, and simplify."},
    n: 5, type: "short",
    question: "A game spinner has 10 equal sectors, and 4 of them are marked \"win\". What is the likelihood of landing on \"win\", in simplest form?",
    answer: "2/5", accept: ["4/10"],
    hints: [
      "Which sectors count as favourable for this event?",
      "4 favourable sectors out of 10 possible sectors: 4/10. Divide both by 2.",
      "2/5.",
    ],
    wrongFeedback:
      "Four of the 10 equal sectors say win: 4/10 = 2/5 in simplest form.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 0], "yRange": [0, 28], "yStep": 2, "bars": [{"label": "Heads", "value": 26}, {"label": "Tails", "value": 24}], "axisLabels": {"y": "tosses in 50"}, "caption": "The 50 real tosses as bars: heads 26, tails 24. The RELATIVE frequency of heads is read off these bars — heads over the 50 tosses, simplified. Then compare it with the fair coin's counted likelihood, 1/2: is the experiment's share EXACTLY the likelihood, or only close to it? Real experiments land near the likelihood, not exactly on it."},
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
    wrongFeedback:
      "A fair device gives every outcome the same chance - equal sectors. Unequal sectors, or a device built to favour one result, break equal likelihood.",
  },
  {
    visual: {"kind": "circle", "sectors": [{"angle": 72, "label": "Red"}, {"angle": 72, "label": "Red"}, {"angle": 72, "label": "Red"}, {"angle": 72, "label": "Blue"}, {"angle": 72, "label": "Blue"}], "caption": "Kai's spinner itself: 5 EQUAL sectors — 3 red, 2 blue. Kai counted COLOURS (2) and called red's likelihood 1/2. Likelihood counts equal pieces, not names: count the red sectors, place them over all 5 sectors, and state Kai's mistake in those words."},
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
    visual: {"kind": "graph", "xRange": [0, 0], "yRange": [0, 5], "yStep": 1, "bars": [{"label": "Red", "value": 4}, {"label": "Blue", "value": 2}, {"label": "Green", "value": 2}], "axisLabels": {"y": "marbles"}, "caption": "The bag as bars: 4 red, 2 blue, 2 green — 8 marbles. Part (a): blue's likelihood is the blue bar over the total, simplified. Part (b) needs BOTH likelihoods: red's bar over the same total, simplified the same way — then compare the two shares. Equal totals, unequal bars: 'as likely' is a claim about the fractions, not about both colours being in the bag."},
    n: 10, type: "short", gate: true, gateLabel: "Gate - compare two likelihoods by counting",
    question: "A bag holds 4 red, 2 blue, and 2 green marbles. a) What is the likelihood of drawing a blue marble, in simplest form? b) Is blue as likely as red? Use both likelihoods to explain.",
    answer: "1/4; no - red is 1/2", accept: ["2/8 = 1/4; no", "1/4; no - red is 1/2", "1/4; no, red's likelihood (1/2) is greater"],
    hints: [
      "Start with the total: how many marbles are there in all?",
      "Blue: 2 of 8 total. Red: 4 of 8 total. Compare the two simplified fractions.",
      "Blue = 1/4, red = 1/2; 1/2 > 1/4, so blue is less likely than red.",
    ],
    wrongFeedback:
      "Blue: 2 of the 8 marbles, 2/8 = 1/4. Red owns 4 of the 8, so red's likelihood is 4/8 = 1/2 - blue is NOT as likely as red. Compare both counts before answering part b.",
  },
];
