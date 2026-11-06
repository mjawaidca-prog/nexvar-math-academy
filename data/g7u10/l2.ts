// Lesson G7U10 L2 - transcribed from curriculum/content/G7U10-L2-sample-space.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U10L2_GOAL =
  "I can list the complete sample space for an experiment with two independent events - using a table or a systematic list - and I can find its size by multiplying the numbers of outcomes of the two events.";

export const G7U10L2_VOCAB = [
  { term: "Sample space", def: "the list of ALL possible outcomes of an experiment. If an outcome is missing from the list, the list is wrong." },
  { term: "Independent events", def: "two events where the result of the first does not change the possible results of the second, like flipping a coin and rolling a die." },
  { term: "Combined outcome", def: "one outcome of the two events together, written as a pair: (Heads, 4) means heads on the coin and 4 on the die." },
  { term: "Systematic list", def: "a list built in an order that guarantees nothing is missed or repeated: fix the first event's result, run through all of the second event's results, then move on." },
];

export const G7U10L2_TEACHING = {
  workedExample:
    "Flip two coins. What are all the possible outcomes? Step 1: Name the two events: Coin 1 and Coin 2. Each has 2 outcomes: H or T. Step 2: Build systematically. Fix Coin 1 = H, run through Coin 2: (H, H), (H, T). Fix Coin 1 = T, run through Coin 2: (T, H), (T, T). Step 3: The sample space is {HH, HT, TH, TT} - 4 combined outcomes. Step 4: Notice that HT and TH are DIFFERENT outcomes: in HT the first coin is heads; in TH the second coin is. Both must be listed. Model both ways: the systematic list, AND a 2 x 2 table with Coin 1 down the side and Coin 2 across the top, one combined outcome in each cell. Say it plainly: a sample space is only useful if it is complete. The systematic order is what makes \"complete\" checkable.",
  selfExplanation: {
    prompt: "Why are HT and TH counted as two different outcomes?",
    choices: [
      "The coins are two separate events - heads-then-tails is not the same combined result as tails-then-heads",
      "Because the list must have an even number of outcomes",
      "Because each coin must show a different result from the other coin",
    ],
    answer: "The coins are two separate events - heads-then-tails is not the same combined result as tails-then-heads",
  },
  paired:
    "Flip a coin and spin a spinner with 3 equal sections (A, B, C). List the sample space. -> (H,A), (H,B), (H,C), (T,A), (T,B), (T,C) - 6 outcomes",
  faded:
    "\"Roll a die and flip a coin. Size of the sample space: 6 x 2 = ___ outcomes.\" -> 12 outcomes",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["Coin 1: H", "Coin 1: T"],
      columns: [{ top: "(H, H)", bottom: "(T, H)" }, { top: "(H, T)", bottom: "(T, T)" }],
      caption:
      "The same sample space as a 2 x 2 table: rows are Coin 1, columns are Coin 2 (H, then T). Each cell is one combined outcome — and HT and TH sit in different cells, because they are different outcomes. Four cells, four outcomes, none missing.",
    } satisfies VisualSpec,
    paired: {
      kind: "ratioTable",
      rowLabels: ["Coin: H", "Coin: T"],
      columns: [{ top: "(H, A)", bottom: "(T, A)" }, { top: "(H, B)", bottom: "(T, B)" }, { top: "(H, C)", bottom: "(T, C)" }],
      caption:
      "The coin-and-spinner sample space as a table: rows are the coin, columns are the spinner's sections A, B, C. Every cell is one combined outcome — 2 rows of 3 cells make 6 outcomes, and the systematic order guarantees none is missed or repeated.",
    } satisfies VisualSpec,
  },
};

export const G7U10L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A spinner with 4 equal sections is spun and a coin is flipped. How many combined outcomes are in the sample space?",
    answer: "8", accept: ["8 outcomes"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 2, cols: 4,
      cell: "dot",
      rowLabels: ["Heads", "Tails"],
      caption:
      "The table's skeleton: 2 rows for the coin (heads, tails) and 4 columns for the spinner's 4 sections, left to right. Every dot is one combined outcome — the size of the sample space is the count of these cells.",
    },
    hints: [
      "How many outcomes does each event have on its own?",
      "Spinner: 4 outcomes. Coin: 2 outcomes. Every spinner result pairs with every coin result - picture the table's rows and columns.",
      "4 x 2 = 8 combined outcomes.",
    ],
    wrongFeedback:
      "Multiply the two counts: the spinner has 4 outcomes and the coin has 2, and every spinner result pairs with every coin result: 4 x 2 = 8.",
  },
  {
    n: 2, type: "short",
    question: "A spinner has 2 sections labelled 1 and 2. The spinner is spun twice. List the complete sample space.",
    answer: "(1,1), (1,2), (2,1), (2,2)", accept: ["(1, 1), (1, 2), (2, 1), (2, 2)", "11, 12, 21, 22"],
    hints: [
      "Fix the first spin's result and run through the second spin - then switch.",
      "First spin 1: (1,1), (1,2). First spin 2: (2,1), (2,2).",
      "The sample space is {(1,1), (1,2), (2,1), (2,2)} - 4 outcomes. ((1,2) and (2,1) are different outcomes and both belong.)",
    ],
    wrongFeedback:
      "Build systematically: fix the first spin, run through the second. First spin 1: (1,1), (1,2). First spin 2: (2,1), (2,2). (1,2) and (2,1) are different outcomes - both belong.",
  },
  {
    n: 3, type: "mc",
    question: "A spinner with 4 colours is spun twice (the two spins are independent). The size of the sample space is:",
    choices: ["8", "16", "4", "12"], answer: "16",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 4, cols: 4,
      cell: "dot",
      rowLabels: ["Spin 1: colour 1", "Spin 1: colour 2", "Spin 1: colour 3", "Spin 1: colour 4"],
      caption:
      "The two-spin table's skeleton: 4 rows for the first spin's colours and the same 4 colours across the columns for the second spin. Every dot is one pairing of a first-spin colour with a second-spin colour — count the cells, do not add the two 4s.",
    },
    hints: [
      "Each spin has 4 outcomes. How do the two counts combine?",
      "Every first-spin colour pairs with every second-spin colour: a 4 x 4 table.",
      "4 x 4 = 16.",
    ],
    wrongFeedback:
      "Adding counts each event once. But every outcome of the first event pairs with EVERY outcome of the second - count the cells of the table: 4 rows x 4 columns is 16, not 8.",
  },
  {
    n: 4, type: "short",
    question: "A coin is flipped and a spinner with 7 equal sections is spun. How many combined outcomes are in the sample space?",
    answer: "14", accept: ["14 outcomes"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 2, cols: 7,
      cell: "dot",
      rowLabels: ["Heads", "Tails"],
      caption:
      "The table's skeleton: 2 rows for the coin and 7 columns for the spinner's 7 sections. Every dot pairs the coin's result with one spinner section — the sample space's size is the count of these cells.",
    },
    hints: [
      "Count the outcomes of each event separately first.",
      "Coin: 2. Spinner: 7. Pairs fill a 2 x 7 table.",
      "2 x 7 = 14.",
    ],
    wrongFeedback:
      "Multiply, don't add: the coin has 2 outcomes and the spinner 7, and every coin result pairs with every spinner section: 2 x 7 = 14.",
  },
  {
    n: 5, type: "short",
    question: "A lunch special lets you pick 1 of 3 main dishes and 1 of 4 drinks. How many different lunch combinations are possible?",
    answer: "12 combinations", accept: ["12"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 3, cols: 4,
      cell: "dot",
      rowLabels: ["Main dish 1", "Main dish 2", "Main dish 3"],
      caption:
      "The lunch table's skeleton: 3 rows for the main dishes and 4 columns for the drinks. Every dot is one complete lunch — one main paired with one drink — so the number of combinations is the count of these cells.",
    },
    hints: [
      "Each main dish can be paired with how many drinks?",
      "Fix one main dish: it pairs with all 4 drinks. There are 3 main dishes.",
      "3 x 4 = 12.",
    ],
    wrongFeedback:
      "Each of the 3 main dishes pairs with all 4 drinks: 3 x 4 = 12 combinations.",
  },
  {
    n: 6, type: "mc",
    question: "Which experiment has a sample space of exactly 36 combined outcomes?",
    choices: ["A die and a coin", "Two dice", "Two coins", "A die and a 4-section spinner"], answer: "Two dice",
    hints: [
      "Compute each size: multiply the two events' outcome counts.",
      "A) 6 x 2 = 12. B) 6 x 6 = 36. C) 2 x 2 = 4. D) 6 x 4 = 24.",
      "Only two dice give 36.",
    ],
    wrongFeedback:
      "Multiply each experiment's two counts: die and coin 6 x 2 = 12; two coins 2 x 2 = 4; die and 4-section spinner 6 x 4 = 24. Only two dice give 6 x 6 = 36.",
  },
  {
    n: 7, type: "short",
    question: "A spinner has 2 sections labelled 1 and 2. The spinner is spun and a coin is flipped. List the complete sample space.",
    answer: "(1,H), (1,T), (2,H), (2,T)", accept: ["(1, H), (1, T), (2, H), (2, T)"],
    hints: [
      "Fix the spinner's result first, then run through the coin.",
      "Spinner 1: (1,H), (1,T). Spinner 2: (2,H), (2,T).",
      "Four combined outcomes: (1,H), (1,T), (2,H), (2,T).",
    ],
    wrongFeedback:
      "Fix the spinner's result and run through the coin: spinner 1 gives (1,H), (1,T); spinner 2 gives (2,H), (2,T) - 4 combined outcomes.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Eli lists the sample space for flipping two coins as {HH, HT, TT}. He says: \"HT and TH are the same outcome, so there are only 3.\" Find Eli's mistake and give the correct sample space.",
    answer: "HH, HT, TH, TT", accept: ["{HH, HT, TH, TT}", "HH, HT, TH, TT - 4 outcomes"],
    hints: [
      "The two coins are two separate events. Does the order of the pair carry information?",
      "Label the coins Coin 1 and Coin 2. In HT, Coin 1 = H; in TH, Coin 1 = T. Different pairs - check the 2 x 2 table, which has 4 cells.",
      "Eli merged two different cells of the table. Sample space: HH, HT, TH, TT.",
    ],
    wrongFeedback:
      "HT and TH are different combined outcomes - the first event's result differs. Label the two events and check the table: it has a cell for each one.",
  },
  {
    n: 9, type: "short",
    question: "In a game, a player rolls a die and spins a spinner with 3 equal sections (A, B, C). The player wins on an even die roll with section A. List all the winning combined outcomes, and state the size of the whole sample space.",
    answer: "Winning outcomes: (2,A), (4,A), (6,A). Whole sample space: 18 outcomes",
    accept: ["(2,A), (4,A), (6,A); 18", "(2,A), (4,A), (6,A) - 3 winning outcomes; 18 in total"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 6, cols: 3,
      cell: "dot",
      rowLabels: ["1", "2", "3", "4", "5", "6"],
      caption:
      "The table's skeleton: rows are the die's faces 1 to 6, columns are the spinner's sections A, B, C, left to right. Every dot is one combined outcome. The whole grid's cell count is the sample space's size; the winning outcomes are the dots in column A on the even rows — find them, do not expect them marked.",
    },
    hints: [
      "First the size: multiply the two events' counts. Then filter the table for \"even AND A.\"",
      "Even die results: 2, 4, 6. Pair each with section A only.",
      "(2,A), (4,A), (6,A); the full space is 18 combined outcomes.",
    ],
    wrongFeedback:
      "The whole space is 6 x 3 = 18 outcomes. Winning means even AND A: the even die results are 2, 4, 6, each paired with A: (2,A), (4,A), (6,A).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - building the table",
    question:
      "For rolling two dice: (a) state the size of the sample space; (b) list every combined outcome in which the two dice add to 8.",
    answer: "36; (2,6), (3,5), (4,4), (5,3), (6,2)",
    accept: ["36, (2,6), (3,5), (4,4), (5,3), (6,2)", "(a) 36 (b) (2,6), (3,5), (4,4), (5,3), (6,2)", "36 - (2,6), (3,5), (4,4), (5,3), (6,2)", "36; (2,6), (3,5), (4,4), (5,3), (6,2)"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 6, cols: 6,
      cell: "tile",
      rowLabels: ["1", "2", "3", "4", "5", "6"],
      caption:
      "The two-dice table's skeleton: rows are the first die's faces 1 to 6, columns are the second die's faces 1 to 6, left to right. The grid's cell count answers part (a). For part (b), hunt row by row: in each row, the one column whose face makes the pair add to 8.",
    },
    hints: [
      "Part (b) is a filtered row-hunt through the 6 x 6 table: for each first-die value, what must the second die be to total 8?",
      "First die 1 -> needs 7 (impossible). First die 2 -> 6. First die 3 -> 5. Continue the pattern.",
      "(a) 6 x 6 = 36. (b) (2,6), (3,5), (4,4), (5,3), (6,2): 5 outcomes. (A first die of 1 would need a 7 to total 8, which is impossible, so the list starts at (2,6).)",
    ],
    wrongFeedback:
      "Check both parts: (a) the size is 6 x 6 = 36. (b) Rebuild the list systematically - fix the first die, run through the second: (2,6), (3,5), (4,4), (5,3), (6,2).",
  },
];
