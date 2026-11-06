// Lesson G7U10 L3 - transcribed from curriculum/content/G7U10-L3-theoretical-probability.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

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
      "Because the tree lists every outcome twice, once for each coin",
    ],
    answer: "Each of the 2 first-coin branches splits into 2 second-coin branches, and 2 x 2 = 4 combined outcomes",
  },
  paired:
    "Using the same two-coin tree, find P(exactly one head). -> Favourable ends: HT and TH - 2 ends. P = 2/4 = 1/2 = 50%",
  faded:
    "\"Two coins again: P(two tails) = favourable ends / total ends = 1 / ___ = ___.\" -> 1 / 4 = 1/4",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["Coin 1: H", "Coin 1: T"],
      columns: [{ top: "(H, H)", bottom: "(T, H)" }, { top: "(H, T)", bottom: "(T, T)" }],
      caption:
      "The tree's four ends as the 2 x 2 table — the tree and the table always agree. One end, (H, H), is favourable for 'both heads', out of 4 ends in total, all equally likely: P(both heads) = 1/4 = 25%.",
    } satisfies VisualSpec,
    paired: {
      kind: "ratioTable",
      rowLabels: ["Coin 1: H", "Coin 1: T"],
      columns: [{ top: "(H, H)", bottom: "(T, H)" }, { top: "(H, T)", bottom: "(T, T)" }],
      caption:
      "The same four ends. For 'exactly one head', tick every end that contains exactly one H — there is more than one such end, in more than one cell. Count the favourable ends, then divide by all 4 ends.",
    } satisfies VisualSpec,
  },
};

export const G7U10L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Three coins are flipped. Express P(all three heads) as a fraction.",
    answer: "1/8",
    hints: [
      "Each coin doubles the ends of the tree. How many ends does the three-coin tree have?",
      "Ends: HHH, HHT, HTH, HTT, THH, THT, TTH, TTT - 8 ends, all equally likely. Count the ends with three heads.",
      "1 favourable end out of 8: P = 1/8.",
    ],
    wrongFeedback:
      "Build the tree: each coin doubles the ends, so three coins give 8 ends - HHH, HHT, HTH, HTT, THH, THT, TTH, TTT. Only HHH has three heads: P = 1/8.",
  },
  {
    n: 2, type: "short",
    question: "Two dice are rolled. Find P(the dice add to 12).",
    answer: "1/36",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 6, cols: 6,
      cell: "tile",
      rowLabels: ["1", "2", "3", "4", "5", "6"],
      caption:
      "The 6 x 6 dice table's skeleton: rows are the first die, columns the second die, both 1 to 6. A sum of 12 needs the largest face on both dice — exactly one corner cell of this grid. Its share of all the cells is the probability.",
    },
    hints: [
      "Work in the 6 x 6 table: how many cells are there, and which cells sum to 12?",
      "Only (6,6) sums to 12 - the far corner cell.",
      "1 favourable cell out of 36: P = 1/36.",
    ],
    wrongFeedback:
      "Work in the 6 x 6 table: only (6,6) sums to 12 - 1 favourable cell out of 36: P = 1/36.",
  },
  {
    n: 3, type: "mc",
    question: "A coin is flipped and a spinner with 4 equal sections (1, 2, 3, 4) is spun. P(heads and section 2) is:",
    choices: ["1/4", "1/8", "1/2", "3/8"], answer: "1/8",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Coin: H", "Coin: T"],
      columns: [{ top: "(H, 1)", bottom: "(T, 1)" }, { top: "(H, 2)", bottom: "(T, 2)" }, { top: "(H, 3)", bottom: "(T, 3)" }, { top: "(H, 4)", bottom: "(T, 4)" }],
      caption:
      "The sample space as a table: rows are the coin, columns are the spinner's sections 1 to 4. There are 2 x 4 = 8 cells, and exactly one cell — heads with section 2 — matches both parts of the event.",
    },
    hints: [
      "How big is this sample space? Multiply before you divide.",
      "2 x 4 = 8 combined outcomes; only (H,2) is favourable.",
      "1 favourable out of 8: P = 1/8. (Option D, 3/8, counts pairs that match only part of the event - the pair must match BOTH parts, and only (H,2) does.)",
    ],
    wrongFeedback:
      "Multiply first: the sample space has 2 x 4 = 8 combined outcomes, and only (H,2) matches both parts of the event: P = 1/8.",
  },
  {
    n: 4, type: "short",
    question: "Two dice are rolled. Find P(the dice add to 7), as a fraction in lowest terms.",
    answer: "1/6", accept: ["6/36"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 6, cols: 6,
      cell: "tile",
      rowLabels: ["1", "2", "3", "4", "5", "6"],
      caption:
      "The 6 x 6 dice table's skeleton: rows are the first die, columns the second die, both 1 to 6. The cells whose two faces add to 7 form one diagonal run of this grid — count that diagonal, then divide by all the cells, and simplify.",
    },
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
    visual: {
      kind: "array",
      layout: "grid",
      rows: 3, cols: 3,
      cell: "dot",
      rowLabels: ["1", "2", "3"],
      caption:
      "The two-spinner table's skeleton: rows are the first spinner's numbers 1 to 3, columns are the second spinner's 1 to 3. There are 3 x 3 cells, all equally likely, and exactly one cell shows 3 on both spinners.",
    },
    hints: [
      "Build the organizer: a 3 x 3 table. How many cells, and which show (3,3)?",
      "3 x 3 = 9 combined outcomes, all equally likely. Only one cell is (3,3).",
      "P = 1/9.",
    ],
    wrongFeedback:
      "Build the 3 x 3 table: 9 equally likely cells, and only one of them is (3,3): P = 1/9.",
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
    wrongFeedback:
      "Theoretical probability is worked out from the sample space, not from trials: count the favourable outcomes and divide by the total number of outcomes.",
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
      "Tara rolls two dice and says: \"P(the dice add to 6) = 4/36, because the pairs are (1,5), (2,4), (3,3) and (4,2).\" Find Tara's mistake and give the correct probability.",
    answer: "5/36", accept: ["5/36"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 6, cols: 6,
      cell: "tile",
      rowLabels: ["1", "2", "3", "4", "5", "6"],
      caption:
      "The 6 x 6 dice table's skeleton: rows are the first die, columns the second die, both 1 to 6. The cells whose two faces add to 6 form one diagonal run of this grid — walk the whole diagonal before you count it, then divide by all the cells.",
    },
    hints: [
      "List the pairs that add to 6 systematically: fix the first die and find its partner.",
      "(1,5), (2,4), (3,3), (4,2), (5,1) - walk the diagonal all the way down.",
      "5 favourable cells out of 36: P = 5/36. Tara stopped one pair early and missed (5,1).",
    ],
    wrongFeedback:
      "The event \"add to 6\" is satisfied by FIVE cells of the 36-cell table, not four: (1,5), (2,4), (3,3), (4,2), (5,1). Count the whole diagonal - stopping early is how a cell gets missed.",
  },
  {
    n: 9, type: "short",
    question: "A die is rolled and a coin is flipped. Find P(rolling a 6 and getting tails), as a fraction.",
    answer: "1/12",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 6, cols: 2,
      cell: "dot",
      rowLabels: ["1", "2", "3", "4", "5", "6"],
      caption:
      "The table's skeleton: rows are the die's faces 1 to 6, and the two columns are the coin — heads, then tails. Every dot is one combined outcome. The event needs both parts to match at once: the row for 6, in the tails column.",
    },
    hints: [
      "Table first: how many combined outcomes are there for a die and a coin?",
      "6 x 2 = 12 outcomes. The event needs BOTH parts to match: find the cell (6, T).",
      "1 favourable cell out of 12: P = 1/12.",
    ],
    wrongFeedback:
      "The die-and-coin table has 6 x 2 = 12 cells, and only (6, T) matches both parts of the event: P = 1/12.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - counting in the table",
    question:
      "Two dice are rolled. Find (a) P(the dice add to 9) and (b) P(the dice add to more than 10).",
    answer: "1/9; 1/12", accept: ["1/9, 1/12", "(a) 1/9 (b) 1/12", "4/36; 3/36", "1/9 and 1/12", "4/36; 1/12"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 6, cols: 6,
      cell: "tile",
      rowLabels: ["1", "2", "3", "4", "5", "6"],
      caption:
      "The 6 x 6 dice table's skeleton: rows are the first die, columns the second die, both 1 to 6. Both parts are diagonal hunts in this grid: part (a) follows the pairs that add to 9, and part (b) counts only the corner cells whose pairs add to 11 or 12.",
    },
    hints: [
      "Both parts are diagonal hunts in the 6 x 6 table. For (b), \"more than 10\" means sums of 11 and 12 only.",
      "(a) For each first die, find the partner that makes 9: 3->6, 4->5, 5->4, 6->3. (b) Sum 11: (5,6), (6,5). Sum 12: (6,6).",
      "(a) 4 favourable cells: P = 4/36 = 1/9. (b) 3 favourable cells: P = 3/36 = 1/12.",
    ],
    wrongFeedback:
      "Your denominator must be the size of the whole sample space from YOUR organizer: count the ends of the tree or the cells of the table.",
  },
];
