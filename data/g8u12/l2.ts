// Lesson G8U12 L2 - transcribed from curriculum/content/G8U12-probability-events.md
import type { PracticeItem } from "../u04";
import type { G8U12LessonData } from "./index";

export const G8U12L2_GOAL =
  "I can find the probability of two or more independent events by MODELLING the sample space - with a table, a tree, or a list - and counting: probability = favourable outcomes in the model / total outcomes in the model.";

export const G8U12L2_VOCAB = [
  { term: "Independent events", def: "events where the result of one does not change the possible results or the chances of the other (a coin flip never changes a die)." },
  { term: "With replacement", def: "a drawn object is put back before the next draw, so the draws are independent and the sample space is rebuilt in full each time." },
  { term: "Tree diagram", def: "a model that branches: each event's outcomes branch off the previous event's outcomes, and each endpoint is one complete outcome." },
  { term: "Area model", def: "a rectangle divided into equal cells (rows x columns); each cell is one combined outcome, so probabilities can be counted as cells." },
];

export const G8U12L2_TEACHING: G8U12LessonData["teaching"] = {
  workedExample:
    "A coin is flipped and a die is rolled. Find P(heads and an even number). Step 1: Model: the 2 x 6 table from L1 - 12 cells, one per ordered pair, all equally likely. Step 2: Mark the favourable cells: the event needs H in the coin AND even in the die: (H,2), (H,4), (H,6) - 3 favourable cells. Step 3: Count, don't guess: P = favourable / total = 3/12 = 1/4. Say it plainly: in this unit a probability is ALWAYS a count from a model. If you cannot point at the favourable outcomes inside a model, you do not have the probability yet.",
  selfExplanation: {
    prompt: "Why is the denominator 12 and not 6?",
    choices: [
      "The experiment is the PAIR of events; its sample space has 12 combined outcomes, and probability counts within that space",
      "Denominators are always doubled with two events",
      "Because the coin contributes 6 outcomes and the die contributes 6 more",
    ],
    answer: "The experiment is the PAIR of events; its sample space has 12 combined outcomes, and probability counts within that space",
  },
  paired:
    "Two dice are rolled. Find P(the dice add to 7). -> Build the 6 x 6 table (36 pairs). Pairs summing to 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) - 6 favourable. P = 6/36 = 1/6.",
  faded:
    "\"A spinner with 4 equal sections (A, B, C, D) is spun twice. The table has 16 cells. The favourable cells for 'A on both spins' are: only (A,A), so P = 1/___.\" -> 16",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "grid",
      rows: 2,
      cols: 6,
      cell: "tile",
      rowLabels: ["Heads", "Tails"],
      caption: "The model: the 2 × 6 table from L1 — rows are the coin, columns are the die faces 1–6 in order — 12 cells, one per ordered pair, all equally likely. The favourable cells are the three in the Heads row under the even faces: (H, 2), (H, 4), (H, 6). Count, don't guess: P = 3 / 12 = 1/4.",
    },
    paired: {
      kind: "array",
      layout: "grid",
      rows: 6,
      cols: 6,
      cell: "tile",
      rowLabels: ["First die 1", "First die 2", "First die 3", "First die 4", "First die 5", "First die 6"],
      caption: "The 6 × 6 table of two dice: rows are the first die, columns the second die in order — 36 equally likely pairs. The pairs summing to 7 run down one diagonal: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1) — 6 favourable. P = 6 / 36 = 1/6.",
    },
  },
};

export const G8U12L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two coins are flipped. Using the sample space, find P(two heads).",
    answer: "1/4", accept: ["1/4 (sample space HH, HT, TH, TT - 1 favourable of 4)"],
    hints: [
      "What is the full sample space for two coins?",
      "List it: HH, HT, TH, TT. How many outcomes show two heads?",
      "Favourable 1, total 4 - write the probability as a fraction.",
    ],
    wrongFeedback:
      "Count inside the model: the sample space has 4 equally likely outcomes and only HH has two heads. If you answered 1/2, you counted \"heads\" for one coin - the experiment is the pair.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 2,
      cols: 2,
      cell: "tile",
      rowLabels: ["First coin: Heads", "First coin: Tails"],
      caption: "The two-coin model: rows are the first coin, columns the second coin in the same order (Heads, then Tails) — 4 equally likely cells. How many cells show two heads? Favourable over total, as a fraction.",
    },
  },
  {
    n: 2, type: "short",
    question: "A coin is flipped and a spinner with 3 equal sections (A, B, C) is spun. Find P(tails and section B).",
    answer: "1/6", accept: ["1/6 (6 ordered pairs; only (T,B) qualifies)"],
    hints: [
      "Build the model first: coin rows, spinner columns. How many cells?",
      "The table: (H,A), (H,B), (H,C), (T,A), (T,B), (T,C). Mark every cell that is tails AND B.",
      "Exactly one cell is marked - probability = 1 out of the 6 cells.",
    ],
    wrongFeedback:
      "Build the 2 x 3 table: (H,A), (H,B), (H,C), (T,A), (T,B), (T,C). The event needs BOTH parts at once - exactly one cell has tails and B together.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 2,
      cols: 3,
      cell: "tile",
      rowLabels: ["Heads", "Tails"],
      caption: "The model: rows are the coin (Heads, Tails), columns are the spinner sections in order (A, B, C) — 6 cells. The event needs BOTH parts at once: find the single cell that is tails AND section B.",
    },
  },
  {
    n: 3, type: "mc",
    question: "A die is rolled twice. P(rolling a 6 on both rolls) is:",
    choices: ["1/6", "1/12", "1/36", "2/36"], answer: "1/36",
    hints: [
      "The experiment is TWO rolls - how many pairs are in the 6 x 6 table?",
      "Scan the table for pairs where both entries are 6. How many such pairs exist?",
      "One favourable pair out of 36 total - match that count to an option.",
    ],
    wrongFeedback:
      "The model is the 6 x 6 table: 36 equally likely pairs. Only the single pair (6,6) has two sixes, so the count is 1 out of 36. A uses one die only; D counts (6,6) twice.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 6,
      cols: 6,
      cell: "tile",
      rowLabels: ["First roll 1", "First roll 2", "First roll 3", "First roll 4", "First roll 5", "First roll 6"],
      caption: "The experiment is TWO rolls, so the model is the whole 6 × 6 table: rows are the first roll, columns the second roll in order — 36 pairs. Scan it for pairs where BOTH entries are 6, then match that count to an option.",
    },
  },
  {
    n: 4, type: "short",
    question: "Two dice are rolled. Find P(the dice add to 8).",
    answer: "5/36", accept: ["5/36 (pairs (2,6), (3,5), (4,4), (5,3), (6,2))"],
    hints: [
      "Work through first-die values: for each first die, what second die makes 8?",
      "First die 2 -> 6; 3 -> 5; 4 -> 4. Continue for 5 and 6; first die 1 needs a 7 (impossible).",
      "You should have 5 favourable pairs - probability = 5 out of the table's 36 pairs.",
    ],
    wrongFeedback:
      "Hunt through the table row by row: first die 2 needs a 6; 3 needs a 5; 4 needs a 4; 5 needs a 3; 6 needs a 2 - five pairs. A first die of 1 would need a 7, which does not exist.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 6,
      cols: 6,
      cell: "tile",
      rowLabels: ["First die 1", "First die 2", "First die 3", "First die 4", "First die 5", "First die 6"],
      caption: "The 6 × 6 table: rows are the first die, columns the second die in order. Work row by row — for each first die, which second die makes the sum 8? (A first die of 1 would need a 7, which does not exist.) Count the favourable cells over the table's 36.",
    },
  },
  {
    n: 5, type: "short",
    question: "A bag holds 4 green counters and 2 yellow counters. A counter is drawn, REPLACED, and drawn again. Label the counters and use a tree or table to find P(yellow on both draws).",
    answer: "1/9", accept: ["1/9 (total endpoints 6 x 6 = 36; yellow-yellow endpoints: 2 x 2 = 4; 4/36 = 1/9)", "4/36"],
    hints: [
      "Label the counters first (G1-G4, Y1, Y2). With replacement, how many endpoints does the tree have?",
      "Yellow on the first draw: 2 branches. From EACH yellow branch, yellow on the second draw: 2 branches. Multiply the branch counts to get favourable endpoints: 2 x 2.",
      "Favourable 4, total 36 - simplify 4/36 to finish.",
    ],
    wrongFeedback:
      "Replacement rebuilds the bag, so each draw has all 6 labelled counters: 36 endpoints. Yellow first: 2 branches; from each, yellow second: 2 branches - 4 endpoints, not 2. Count endpoints, then simplify 4/36.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 6,
      cols: 6,
      cell: "tile",
      rowLabels: ["G1", "G2", "G3", "G4", "Y1", "Y2"],
      caption: "The labelled counters as a table (the question allows a table or a tree; the tree form is a gap — §(c) F-G2): rows are the first draw, columns are the second draw in the same order, G1–G4 and Y1, Y2. Replacement rebuilds the bag, so all 36 cells exist. Yellow-yellow cells: 2 yellow rows × 2 yellow columns — count them over 36, then simplify.",
    },
  },
  {
    n: 6, type: "short",
    question: "A coin is flipped three times. Find P(three heads).",
    answer: "1/8", accept: ["1/8 (tree has 2 x 2 x 2 = 8 endpoints; only HHH qualifies)"],
    hints: [
      "Draw the tree level by level: after 1 flip, 2 endpoints; after 2 flips?",
      "Each flip doubles the endpoints: 2 -> 4 -> 8. Which endpoints show three heads?",
      "One favourable endpoint (HHH) out of 8 total.",
    ],
    wrongFeedback:
      "Three events, one tree: each flip doubles the endpoints - 2, then 4, then 8. Only one endpoint is all heads. If you answered 1/6, you added the flips' outcomes instead of branching them.",
  },
  {
    n: 7, type: "short",
    question: "A spinner with 5 equal sections (numbered 1-5) is spun twice. Find P(spinning a 3 on both spins).",
    answer: "1/25", accept: ["1/25 (5 x 5 table = 25 pairs; only (3,3) qualifies)"],
    hints: [
      "Build the pair table mentally: 5 possible first spins x 5 possible second spins - total cells?",
      "The event is BOTH spins equal to 3. A cell is (first, second) - which single cell is (3, 3)?",
      "1 favourable cell out of 25.",
    ],
    wrongFeedback:
      "The pair table has 25 cells. \"3 both times\" is the single cell where the first spin is 3 AND the second spin is 3.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 5,
      cols: 5,
      cell: "tile",
      rowLabels: ["First spin 1", "First spin 2", "First spin 3", "First spin 4", "First spin 5"],
      caption: "The pair table: rows are the first spin (1–5), columns the second spin in the same order — 25 cells. 'A 3 on both spins' is ONE specific cell: the cell where the first spin is 3 AND the second spin is 3.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Tariq says: \"When two dice are rolled there are 11 possible sums - 2, 3, 4, ..., 12 - so P(sum of 9) must be 1/11.\" Find Tariq's mistake and give the correct probability.",
    answer: "1/9", accept: ["The 11 sums are NOT equally likely, so they cannot be the counting space. The sample space is the 36 ordered pairs; 4 of them sum to 9 - (3,6), (4,5), (5,4), (6,3). P = 4/36 = 1/9.", "4/36"],
    hints: [
      "Counting only works on EQUALLY likely outcomes. Is a sum of 2 as likely as a sum of 9? Which pairs make each?",
      "List the pairs that make 9 - go first die by first die. There are fewer of them than make 7.",
      "Four pairs make 9, out of the 36 ordered pairs - so the probability is 4/36, simplified.",
    ],
    wrongFeedback:
      "Probability by counting needs EQUALLY likely outcomes. A sum of 2 comes from only one pair, (1,1), while 9 comes from four pairs - the sums cannot each be worth 1/11. Always drop back to the pairs and count those.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 6,
      cols: 6,
      cell: "tile",
      rowLabels: ["First die 1", "First die 2", "First die 3", "First die 4", "First die 5", "First die 6"],
      caption: "The counting space Tariq skipped: the 36 ordered pairs — rows first die, columns second die in order. Counting works only on EQUALLY likely outcomes: a sum of 2 comes from a single cell, (1, 1), while a sum of 9 comes from a whole diagonal of cells. Count the 9-diagonal over 36 and simplify.",
    },
  },
  {
    n: 9, type: "short",
    question: "A game board is an area model: a rectangle split into 2 equal rows (top row = Heads, bottom row = Tails) and 3 equal columns (spinner sections 1, 2, 3). A player wins on Heads and section 2. Using the model, find P(win).",
    answer: "1/6", accept: ["1/6 (6 equal cells; exactly 1 cell is Heads-and-2)"],
    hints: [
      "How many equal cells does the area model have? (Rows x columns.)",
      "Winning means the Heads ROW and column 2 at the same time - how many cells sit at that crossing?",
      "1 winning cell out of 6 equal cells.",
    ],
    wrongFeedback:
      "An area model is a table drawn as a rectangle: 2 rows x 3 columns = 6 equal cells, one per combined outcome. The winning cell is the single cell where the Heads row meets column 2.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 2,
      cols: 3,
      cell: "tile",
      rowLabels: ["Heads", "Tails"],
      caption: "The game board itself — the area model from the question: 2 equal rows (top Heads, bottom Tails) × 3 equal columns (spinner sections 1, 2, 3) = 6 equal cells, one per combined outcome. Winning means the Heads ROW and column 2 at the same time: count the cells at that crossing, over 6.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A bag contains 3 red marbles and 1 blue marble. A marble is drawn, REPLACED, and drawn again. Find P(the two marbles drawn are the same colour).",
    answer: "5/8", accept: ["5/8. Total endpoints: 4 x 4 = 16. Same colour: red-red = 3 x 3 = 9 endpoints; blue-blue = 1 x 1 = 1 endpoint. Favourable = 9 + 1 = 10. P = 10/16 = 5/8.", "10/16"],
    hints: [
      "Label first: R1, R2, R3, B. With replacement, each draw has 4 outcomes - how many endpoints in total?",
      "Count by colour groups: red-red endpoints = (red first branches) x (red second branches) = 3 x 3; blue-blue = 1 x 1.",
      "Add the two groups: 9 + 1 favourable endpoints out of 16 - simplify the fraction.",
    ],
    wrongFeedback:
      "Two failure points to check: (1) without labels, \"red\" and \"blue\" branches are not equally likely - label R1, R2, R3, B so all 16 endpoints count equally; (2) \"same colour\" includes BOTH red-red and blue-blue - count each group of endpoints from the model: red first (3 branches) x red second (3) = 9, plus blue x blue = 1.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 4,
      cols: 4,
      cell: "tile",
      rowLabels: ["R1", "R2", "R3", "B"],
      caption: "The labelled marbles as a table (the question allows a table or a tree; the tree form is a gap — §(c) F-G2): rows are the first draw (R1, R2, R3, B), columns the second draw in the same order — replacement rebuilds the bag, so all 16 cells exist. Count by colour groups: red-red cells = 3 red rows × 3 red columns; blue-blue = 1 × 1. Add the groups over 16 and simplify.",
    },
  },
];
