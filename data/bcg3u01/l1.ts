// Lesson BCG3U01 L1 - BC G3 "likelihood of simulated events"
import type { PracticeItem } from "../u04";
import type { BCG3U01LessonData } from "./index";

export const BCG3U01L1_GOAL =
  "I can use coins, spinners, dice and bag draws to simulate chance events, and I can describe chances with words like certain, uncertain, more likely, less likely and equally likely.";

export const BCG3U01L1_VOCAB = [
  { term: "Outcome", def: "a possible result of a chance experiment. Heads and tails are the two outcomes of a coin toss." },
  { term: "Chance", def: "how likely an outcome is - for example, 1 out of 2 for heads on a fair coin toss." },
  { term: "Simulation", def: "using a coin, spinner, die or bag draw to model a real chance event and explore what happens." },
  { term: "Equally likely", def: "outcomes that have exactly the same chance, like the 6 faces of a fair die." },
];

export const BCG3U01L1_TEACHING: BCG3U01LessonData["teaching"] = {
  workedExample:
    "Simulate a choice between two players with a coin. A fair coin has 2 outcomes, heads and tails, and neither is favoured, so the chance of heads is 1 out of 2 - a 50-50 chance. Tossing the coin SIMULATES any real event with two equally likely results. Now a spinner with 4 equal parts: 1 part is red and 3 parts are blue. The chance of red is 1 out of 4, and the chance of blue is 3 out of 4, so blue is MORE LIKELY and red is LESS LIKELY. The rule for every simulation: count the equal parts or equal outcomes first, then compare the counts.",
  selfExplanation: {
    prompt: "Tossing a coin fairly simulates choosing between two equally likely options because...",
    choices: [
      "Coins are round",
      "Each side has the same chance: 1 out of 2",
      "A coin always lands on heads when you toss it hard enough into the air",
    ],
    answer: "Each side has the same chance: 1 out of 2",
  },
  paired:
    "A bag holds 2 red marbles and 2 blue marbles. You draw one, note the colour, and put it back. Is either colour more likely? -> No. The counts are equal (2 and 2), so the colours are equally likely - each has a chance of 2 out of 4.",
  faded:
    "\"Rolling a fair die has 6 outcomes. The chance of rolling a 5 is 1 out of ___, and the chance of heads on a coin toss is 1 out of ___\" -> 6; 2",
  visuals: {
    workedExample: {
      kind: "circle",
      sectors: [
        { angle: 90, label: "Red", tone: "a" },
        { angle: 90, label: "Blue" },
        { angle: 90, label: "Blue" },
        { angle: 90, label: "Blue" },
      ],
      caption: "A spinner with 4 equal parts: 1 red, 3 blue. Blue takes up more of the spinner, so blue is more likely.",
    },
    paired: {
      kind: "array",
      layout: "groups",
      clusters: [{ dots: [{ tone: "a", count: 2 }, { tone: "b", count: 2 }] }],
      caption: "2 red and 2 blue marbles: equal counts mean equal chances.",
    },
  },
};

export const BCG3U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A fair coin is tossed. What is the chance it lands on heads?",
    answer: "1 out of 2", accept: ["50-50", "1/2", "one half", "50%", "1 in 2"],
    hints: [
      "How many outcomes does a coin toss have, and are they favoured?",
      "Heads is 1 of the 2 equally likely outcomes.",
      "Write the chance as \"1 out of ___ \".",
    ],
    wrongFeedback:
      "A coin has 2 outcomes, heads and tails, and a fair coin favours neither. Heads is 1 of those 2 outcomes, so the chance is 1 out of 2 - a 50-50 chance.",
  },
  {
    n: 2, type: "mc",
    question: "You roll a fair die with faces 1 to 6. What is the chance of rolling a 3?",
    choices: ["1 out of 3", "3 out of 6", "1 out of 6", "Certain"], answer: "1 out of 6",
    hints: [
      "How many faces does the die have in total?",
      "The 3 is one single face among equals.",
      "The chance is 1 out of the total number of faces.",
    ],
    wrongFeedback:
      "The die has 6 faces and each is equally likely. Rolling a 3 means landing on 1 of those 6 faces, so the chance is 1 out of 6 - not 3 out of 6 (that would be the chance of rolling 1, 2 or 3 together).",
  },
  {
    n: 3, type: "short",
    question: "A bag holds 3 red marbles and 2 blue marbles. You draw one without looking. Which colour is more likely?",
    answer: "Red", accept: ["red"],
    hints: [
      "Count the marbles of each colour.",
      "3 of one colour, 2 of the other.",
      "Name the colour with the count of 3.",
    ],
    wrongFeedback:
      "Count the marbles: 3 red against 2 blue. The colour with more marbles in the bag has the bigger chance, so red is more likely.",
  },
  {
    n: 4, type: "mc",
    question: "A spinner has 4 equal parts: 1 part is red and 3 parts are blue. You spin once. Which colour is more likely?",
    choices: ["Red", "Blue", "Both the same"], answer: "Blue",
    hints: [
      "How many of the 4 equal parts are blue?",
      "Blue takes up 3 of the 4 equal parts.",
      "The colour covering more equal parts is more likely.",
    ],
    wrongFeedback:
      "Blue covers 3 of the 4 equal parts and red covers only 1, so blue has the bigger chance - the colours are not the same.",
  },
  {
    n: 5, type: "short",
    question: "A bag holds 5 green marbles and 5 yellow marbles. You draw one without looking. Are green and yellow equally likely, or is one colour more likely?",
    answer: "Equally likely", accept: ["equally likely"],
    hints: [
      "Compare the two counts in the bag.",
      "5 green and 5 yellow - the counts match exactly.",
      "When counts match, chances match: the colours are ___ likely.",
    ],
    wrongFeedback:
      "The bag holds exactly 5 of each colour. Equal counts mean equal chances, so green and yellow are equally likely - neither is more likely.",
  },
  {
    n: 6, type: "mc",
    question: "Which does NOT simulate a probability event?",
    choices: ["Tossing a coin", "Rolling a die", "Choosing the card you can already see on top of the deck"], answer: "Choosing the card you can already see on top of the deck",
    hints: [
      "A simulation must have a result you cannot know ahead of time.",
      "Coins and dice produce surprises. What if you can already see the card?",
      "Pick the activity with no uncertainty in it.",
    ],
    wrongFeedback:
      "A simulation needs an uncertain result. If you can already see the card, there is no chance involved - you are just taking a known card. Coins and dice genuinely simulate probability events.",
  },
  {
    n: 7, type: "short",
    question: "Sam tossed a coin 10 times and got 7 heads. Does this prove that heads is more likely than tails? Answer yes or no.",
    answer: "No", accept: ["no", "No - heads and tails are equally likely. Ten tosses is a small test, and results bounce around from test to test."],
    hints: [
      "What is the chance of heads on one toss of a fair coin?",
      "In a small number of tosses, the results can lean to one side just by chance.",
      "Decide: does a 7-out-of-10 result change the coin's true chances?",
    ],
    wrongFeedback:
      "No. Heads and tails are equally likely on a fair coin - 1 out of 2 each. Ten tosses is a small test, and small tests often lean one way just by chance; they do not change the coin's chances.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya says: \"A die has 6 sides, so rolling a 6 is certain, because 6 is on the die.\" Find Priya's mistake: what is the correct chance of rolling a 6?",
    answer: "1 out of 6", accept: ["1/6", "one out of six", "Priya is wrong. Being on the die makes rolling a 6 possible, not certain. The 6 is 1 of 6 equally likely faces, so the chance is 1 out of 6."],
    hints: [
      "Does \"possible\" mean the same as \"certain\"?",
      "The 6 is one face. How many faces are there in total, all equally likely?",
      "Write the chance as 1 out of the total number of faces.",
    ],
    wrongFeedback:
      "Being on the die makes rolling a 6 possible, not certain. The 6 is just 1 of the 6 equally likely faces, so the chance is 1 out of 6.",
  },
  {
    n: 9, type: "short",
    question: "A spinner is half red and half blue. You spin it 20 times. About how many spins would you expect to land on red?",
    answer: "About 10", accept: ["10", "about 10", "10 spins"],
    hints: [
      "Half the spinner is red, so red should win about what fraction of the spins?",
      "Half of 20 spins.",
      "Compute: 20 x 1/2.",
    ],
    wrongFeedback:
      "Red covers half the spinner, so in 20 spins you would expect red about half the time: 20 x 1/2 = about 10 spins. It will not be exactly 10 every time, but it should land near there.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A bag holds 4 red marbles and 2 blue marbles. You draw one without looking. Which colour is more likely? (b) What is the chance of tails when a fair coin is tossed?",
    answer: "(a) Red (b) 1 out of 2", accept: ["red; 1 out of 2", "Red and 1 out of 2", "(a) Red. (b) 1 out of 2 - tails is 1 of the coin's 2 equally likely outcomes."],
    hints: [
      "For (a): count the marbles. For (b): tails is one of how many equally likely outcomes?",
      "(a) 4 of one colour, 2 of the other. (b) A coin has 2 outcomes.",
      "Write both answers: (a) the colour with 4 marbles; (b) 1 out of the number of coin outcomes.",
    ],
    wrongFeedback:
      "Part (a): 4 red marbles against 2 blue, so red is more likely. Part (b): tails is 1 of a coin's 2 equally likely outcomes, so its chance is 1 out of 2.",
  },
];
