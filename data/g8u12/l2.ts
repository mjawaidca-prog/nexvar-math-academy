// Lesson G8U12 L2 - transcribed from curriculum/content/G8U12-probability-events.md
import type { PracticeItem } from "../u04";

export const G8U12L2_GOAL =
  "I can find the probability of two or more independent events by MODELLING the sample space - with a table, a tree, or a list - and counting: probability = favourable outcomes in the model / total outcomes in the model.";

export const G8U12L2_VOCAB = [
  { term: "Independent events", def: "events where the result of one does not change the possible results or the chances of the other (a coin flip never changes a die)." },
  { term: "With replacement", def: "a drawn object is put back before the next draw, so the draws are independent and the sample space is rebuilt in full each time." },
  { term: "Tree diagram", def: "a model that branches: each event's outcomes branch off the previous event's outcomes, and each endpoint is one complete outcome." },
  { term: "Area model", def: "a rectangle divided into equal cells (rows x columns); each cell is one combined outcome, so probabilities can be counted as cells." },
];

export const G8U12L2_TEACHING = {
  workedExample:
    "A coin is flipped and a die is rolled. Find P(heads and an even number). Step 1: Model: the 2 x 6 table from L1 - 12 cells, one per ordered pair, all equally likely. Step 2: Mark the favourable cells: the event needs H in the coin AND even in the die: (H,2), (H,4), (H,6) - 3 favourable cells. Step 3: Count, don't guess: P = favourable / total = 3/12 = 1/4. Say it plainly: in this unit a probability is ALWAYS a count from a model. If you cannot point at the favourable outcomes inside a model, you do not have the probability yet.",
  selfExplanation: {
    prompt: "Why is the denominator 12 and not 6?",
    choices: [
      "The experiment is the PAIR of events; its sample space has 12 combined outcomes, and probability counts within that space",
      "Denominators are always doubled with two events",
    ],
    answer: "The experiment is the PAIR of events; its sample space has 12 combined outcomes, and probability counts within that space",
  },
  paired:
    "Two dice are rolled. Find P(the dice add to 7). -> Build the 6 x 6 table (36 pairs). Pairs summing to 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) - 6 favourable. P = 6/36 = 1/6.",
  faded:
    "\"A spinner with 4 equal sections (A, B, C, D) is spun twice. The table has 16 cells. The favourable cells for 'A on both spins' are: only (A,A), so P = 1/___.\" -> 16",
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
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Tariq says: \"When two dice are rolled there are 11 possible sums - 2, 3, 4, ..., 12 - so P(sum of 7) must be 1/11.\" Find Tariq's mistake and give the correct probability.",
    answer: "1/6", accept: ["The 11 sums are NOT equally likely, so they cannot be the counting space. The sample space is the 36 ordered pairs; 6 of them sum to 7 - (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). P = 6/36 = 1/6.", "6/36"],
    hints: [
      "Counting only works on EQUALLY likely outcomes. Is a sum of 2 as likely as a sum of 7? Which pairs make each?",
      "(1,1) alone makes 2. List the pairs that make 7 - go first die by first die.",
      "Six pairs make 7, out of the 36 ordered pairs - so the probability is 6/36, simplified.",
    ],
    wrongFeedback:
      "Probability by counting needs EQUALLY likely outcomes. A sum of 2 comes from only one pair, (1,1), while 7 comes from six pairs - the sums cannot each be worth 1/11. Always drop back to the pairs and count those.",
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
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A bag contains 3 red marbles and 1 blue marble. A marble is drawn, REPLACED, and drawn again. Label the marbles (R1, R2, R3, B), model the sample space (tree or table), and find P(the two marbles drawn are the same colour). Show your counting.",
    answer: "5/8", accept: ["5/8. Total endpoints: 4 x 4 = 16. Same colour: red-red = 3 x 3 = 9 endpoints; blue-blue = 1 x 1 = 1 endpoint. Favourable = 9 + 1 = 10. P = 10/16 = 5/8.", "10/16"],
    hints: [
      "Label first: R1, R2, R3, B. With replacement, each draw has 4 outcomes - how many endpoints in total?",
      "Count by colour groups: red-red endpoints = (red first branches) x (red second branches) = 3 x 3; blue-blue = 1 x 1.",
      "Add the two groups: 9 + 1 favourable endpoints out of 16 - simplify the fraction.",
    ],
    wrongFeedback:
      "Two failure points to check: (1) without labels, \"red\" and \"blue\" branches are not equally likely - label R1, R2, R3, B so all 16 endpoints count equally; (2) \"same colour\" includes BOTH red-red and blue-blue - count each group of endpoints from the model: red first (3 branches) x red second (3) = 9, plus blue x blue = 1.",
  },
];
