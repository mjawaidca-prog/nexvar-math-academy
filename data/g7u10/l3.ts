// Lesson G7U10 L3 - transcribed from curriculum/content/G7U10-L3-theoretical-probability.md
import type { PracticeItem } from "../u04";

export const G7U10L3_GOAL =
  "I can find the theoretical probability of an event involving two independent events by building a tree diagram or a table, counting the favourable combined outcomes, and dividing by the size of the whole sample space.";

export const G7U10L3_VOCAB = [
  { term: "Theoretical probability", def: "the probability worked out by counting equally likely outcomes, before (or without) running any trials: favourable outcomes / total outcomes." },
  { term: "Tree diagram", def: "an organizer that branches: one branch for each outcome of the first event, then one branch for each outcome of the second event off every first branch." },
  { term: "Equally likely", def: "outcomes that have the same chance as each other. Counting works because every combined outcome in the table or tree is equally likely." },
  { term: "Favourable combined outcome", def: "a pair in the sample space that makes the event happen, like (5, 6) when the event is \"the dice add to 11.\"" },
];

export const G7U10L3_TEACHING = {
  workedExample:
    "Flip two coins. What is P(both heads)? Step 1: Build the tree. First coin branches: H, T. Off EACH branch, the second coin branches again: H, T. Step 2: The tree has 4 ends - the sample space: HH, HT, TH, TT. All 4 are equally likely. Step 3: Favourable ends for \"both heads\": only HH - 1 end. Step 4: P(both heads) = 1/4 = 25%. Model both ways: the tree diagram drawn out in words (H -> H, H -> T, T -> H, T -> T), AND the same 4 outcomes as a 2 x 2 table - the tree and the table always agree. Say it plainly: the organizer does the counting honestly. Probability = favourable ends (or cells) / total ends (or cells).",
  selfExplanation: {
    prompt: "In the two-coin tree, why are there 4 ends and not 2?",
    choices: [
      "Each of the 2 first-coin branches splits into 2 second-coin branches, and 2 x 2 = 4 combined outcomes",
      "A tree always has 4 ends",
    ],
    answer: "Each of the 2 first-coin branches splits into 2 second-coin branches, and 2 x 2 = 4 combined outcomes",
  },
  paired:
    "Using the same two-coin tree, find P(exactly one head). -> Favourable ends: HT and TH - 2 ends. P = 2/4 = 1/2 = 50%",
  faded:
    "\"Two coins again: P(two tails) = favourable ends / total ends = 1 / ___ = ___.\" -> 1 / 4 = 1/4",
};

export const G7U10L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two coins are flipped. Express P(both heads) as a percent.",
    answer: "25%", accept: ["1/4", "0.25", "25"],
    hints: [
      "Build the organizer first: how many ends does the two-coin tree have?",
      "Ends: HH, HT, TH, TT. Count the ends that show two heads.",
      "1 favourable end out of 4 total: 1/4 = 25%.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Two dice are rolled. Find P(the dice add to 12).",
    answer: "1/36",
    hints: [
      "Work in the 6 x 6 table: how many cells are there, and which cells sum to 12?",
      "Only (6,6) sums to 12 - the far corner cell.",
      "1 favourable cell out of 36: P = 1/36.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A coin is flipped and a spinner with 4 equal sections (1, 2, 3, 4) is spun. P(heads and section 2) is:",
    choices: ["1/4", "1/8", "1/2", "2/8"], answer: "1/8",
    hints: [
      "How big is this sample space? Multiply before you divide.",
      "2 x 4 = 8 combined outcomes; only (H,2) is favourable.",
      "1 favourable out of 8: P = 1/8. (Option D is the trap: 2/8 forgets that the pair must match BOTH parts, and 2 favourable outcomes do not exist.)",
    ],
  },
  {
    n: 4, type: "short",
    question: "Two dice are rolled. Find P(the dice add to 7), as a fraction in lowest terms.",
    answer: "1/6", accept: ["6/36"],
    hints: [
      "Count the diagonal of cells that sum to 7 - do not guess.",
      "Cells: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) - count them.",
      "6 favourable out of 36 total: 6/36 = 1/6.",
    ],
    wrongFeedback:
      "Do not guess - count the diagonal. A sum of 7 has 6 cells and a sum of 12 has 1 cell, and that difference in counts IS the difference in probability.",
  },
  {
    n: 5, type: "short",
    question: "A board game uses two spinners, each with 3 equal sections numbered 1, 2, 3. On your turn you spin both. Find P(both spinners show 3).",
    answer: "1/9",
    hints: [
      "Build the organizer: a 3 x 3 table. How many cells, and which show (3,3)?",
      "3 x 3 = 9 combined outcomes, all equally likely. Only one cell is (3,3).",
      "P = 1/9.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "Theoretical probability is found by:",
    choices: [
      "Running trials and counting what happened",
      "Counting favourable outcomes in the sample space and dividing by the total number of outcomes",
      "Asking people to guess",
      "Using whichever outcome happened last time",
    ], answer: "Counting favourable outcomes in the sample space and dividing by the total number of outcomes",
    hints: [
      "\"Theoretical\" means worked out from the structure of the experiment, not from data.",
      "The sample space lists every equally likely outcome; probability is the favourable share of it.",
      "Count favourable / total in the organizer - that is theoretical probability.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A bag holds 2 red marbles and 2 blue marbles. A marble is drawn, put back, and drawn again. Use a tree diagram to find P(red, then red).",
    answer: "1/4", accept: ["25%", "0.25"],
    hints: [
      "The marble is put back, so the second draw is independent with the same chances. Build the tree of pairs.",
      "Ends: RR, RB, BR, BB. Because the bag is restored, all four ends are equally likely.",
      "1 favourable end (RR) out of 4: P = 1/4.",
    ],
    wrongFeedback:
      "The marble goes back, so the second draw faces the same bag. Without replacement the events would not be independent and the tree would change.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tara flips two coins and says: \"P(one head and one tail) = 1/4, because the favourable outcome is HT, and there are 4 outcomes.\" Find Tara's mistake and give the correct probability.",
    answer: "1/2", accept: ["2/4 = 1/2", "2/4", "50%"],
    hints: [
      "Read the event carefully: does it say \"heads THEN tails,\" or just \"one head and one tail\"?",
      "Walk the tree's 4 ends and tick every end with exactly one H: HT yes, TH yes.",
      "2 favourable ends out of 4: P = 1/2. Tara counted only one of the two orders.",
    ],
    wrongFeedback:
      "The event \"one head and one tail\" is satisfied by HT AND by TH - the tree has an end for each. Count every end that matches the event, in any order the event allows.",
  },
  {
    n: 9, type: "short",
    question: "A die is rolled and a coin is flipped. Find P(rolling a 6 and getting tails), as a fraction.",
    answer: "1/12",
    hints: [
      "Table first: how many combined outcomes are there for a die and a coin?",
      "6 x 2 = 12 outcomes. The event needs BOTH parts to match: find the cell (6, T).",
      "1 favourable cell out of 12: P = 1/12.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - counting in the table",
    question:
      "Two dice are rolled. Find (a) P(the dice add to 8) and (b) P(the dice add to more than 10).",
    answer: "(a) 5/36. (b) 1/12", accept: ["5/36; 3/36 = 1/12", "(a) 5/36 (b) 3/36", "5/36, 1/12"],
    hints: [
      "Both parts are diagonal hunts in the 6 x 6 table. For (b), \"more than 10\" means sums of 11 and 12 only.",
      "(a) For each first die, find the partner that makes 8: 2->6, 3->5, 4->4, 5->3, 6->2. (b) Sum 11: (5,6), (6,5). Sum 12: (6,6).",
      "(a) 5 favourable cells: P = 5/36. (b) 3 favourable cells: P = 3/36 = 1/12.",
    ],
    wrongFeedback:
      "Your denominator must be the size of the whole sample space from YOUR organizer: count the ends of the tree or the cells of the table.",
  },
];
