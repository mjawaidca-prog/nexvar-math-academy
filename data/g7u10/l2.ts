// Lesson G7U10 L2 - transcribed from curriculum/content/G7U10-L2-sample-space.md
import type { PracticeItem } from "../u04";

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
    ],
    answer: "The coins are two separate events - heads-then-tails is not the same combined result as tails-then-heads",
  },
  paired:
    "Flip a coin and spin a spinner with 3 equal sections (A, B, C). List the sample space. -> (H,A), (H,B), (H,C), (T,A), (T,B), (T,C) - 6 outcomes",
  faded:
    "\"Roll a die and flip a coin. Size of the sample space: 6 x 2 = ___ outcomes.\" -> 12 outcomes",
};

export const G7U10L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A coin is flipped and a six-sided die is rolled. How many combined outcomes are in the sample space?",
    answer: "12", accept: ["12 outcomes"],
    hints: [
      "How many outcomes does each event have on its own?",
      "Coin: 2 outcomes. Die: 6 outcomes. Every coin result pairs with every die result - picture the table's rows and columns.",
      "2 x 6 = 12 combined outcomes.",
    ],
  },
  {
    n: 2, type: "short",
    question: "List the complete sample space for flipping two coins.",
    answer: "HH, HT, TH, TT", accept: ["(H,H), (H,T), (T,H), (T,T)", "HH, HT, TH, TT - 4 outcomes"],
    hints: [
      "Fix the first coin's result and run through the second coin - then switch.",
      "First coin H: HH, HT. First coin T: TH, TT.",
      "The sample space is {HH, HT, TH, TT} - 4 outcomes. (HT and TH are different outcomes and both belong.)",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A spinner with 4 colours is spun twice (the two spins are independent). The size of the sample space is:",
    choices: ["8", "16", "4", "12"], answer: "16",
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
    question: "A coin is flipped and a spinner with 5 equal sections is spun. How many combined outcomes are in the sample space?",
    answer: "10", accept: ["10 outcomes"],
    hints: [
      "Count the outcomes of each event separately first.",
      "Coin: 2. Spinner: 5. Pairs fill a 2 x 5 table.",
      "2 x 5 = 10.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A lunch special lets you pick 1 of 3 main dishes and 1 of 4 drinks. How many different lunch combinations are possible?",
    answer: "12 combinations", accept: ["12"],
    hints: [
      "Each main dish can be paired with how many drinks?",
      "Fix one main dish: it pairs with all 4 drinks. There are 3 main dishes.",
      "3 x 4 = 12.",
    ],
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
    hints: [
      "First the size: multiply the two events' counts. Then filter the table for \"even AND A.\"",
      "Even die results: 2, 4, 6. Pair each with section A only.",
      "(2,A), (4,A), (6,A); the full space is 18 combined outcomes.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - building the table",
    question:
      "For rolling two dice: (a) state the size of the sample space; (b) list every combined outcome in which the two dice add to 8.",
    answer: "(a) 36. (b) (2,6), (3,5), (4,4), (5,3), (6,2)",
    accept: ["36; (2,6), (3,5), (4,4), (5,3), (6,2)", "36, and (2,6), (3,5), (4,4), (5,3), (6,2)"],
    hints: [
      "Part (b) is a filtered row-hunt through the 6 x 6 table: for each first-die value, what must the second die be to total 8?",
      "First die 1 -> needs 7 (impossible). First die 2 -> 6. First die 3 -> 5. Continue the pattern.",
      "(a) 6 x 6 = 36. (b) (2,6), (3,5), (4,4), (5,3), (6,2): 5 outcomes. (A first die of 1 would need a 7 to total 8, which is impossible, so the list starts at (2,6).)",
    ],
    wrongFeedback:
      "Your list is missing outcomes and there is no way to tell which. Rebuild it systematically: fix the first event, run through all of the second, then move on.",
  },
];
