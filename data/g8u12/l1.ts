// Lesson G8U12 L1 - transcribed from curriculum/content/G8U12-probability-events.md
import type { PracticeItem } from "../u04";

export const G8U12L1_GOAL =
  "I can write the sample space of an experiment - including compound experiments with two events - using set notation, a systematic list, a table, or a tree, and I can tell whether two events are independent or dependent.";

export const G8U12L1_VOCAB = [
  { term: "Sample space", def: "the set of ALL possible outcomes of an experiment. If an outcome is possible but missing from the list, the sample space is wrong." },
  { term: "Set notation", def: "writing a set inside braces: the sample space for flipping a coin is S = {H, T}. The letter S names the sample space." },
  { term: "Compound event", def: "an event made of two or more events happening together, like flipping a coin AND rolling a die. Its outcomes are ordered pairs such as (H, 4)." },
  { term: "Outcome", def: "one possible result of an experiment. In a compound event, one outcome is one complete pair (or triple), not one part of it." },
];

export const G8U12L1_TEACHING = {
  workedExample:
    "Write the sample space for rolling a six-sided die, using set notation. Step 1: List every possible outcome: 1, 2, 3, 4, 5, 6. Not the outcome you HOPE for, not the last outcome you saw - every outcome the die can produce. Step 2: Put the list in braces and name it: S = {1, 2, 3, 4, 5, 6}. Step 3: Sanity-check the set: 0 is not in S (a die has no 0 face); 7 is not in S. Every face is in, nothing else is in. Say it plainly: the sample space is a promise - \"these are ALL the things that can happen, and nothing else can.\" Set notation is just the tidy way to write that promise.",
  selfExplanation: {
    prompt: "Why is S = {1, 2, 3, 4, 5} wrong for a die roll, even though the die landed on 5 last time?",
    choices: [
      "The sample space lists everything that CAN happen; 6 can happen, so it belongs in the set regardless of past rolls",
      "Because sets must always have an even number of elements",
    ],
    answer: "The sample space lists everything that CAN happen; 6 can happen, so it belongs in the set regardless of past rolls",
  },
  paired:
    "A spinner has 4 equal sections labelled A, B, C, D. Write its sample space in set notation. -> S = {A, B, C, D}",
  faded:
    "\"For flipping a coin, S = {H, ___.}\" -> T",
};

export const G8U12L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A spinner has 4 equal sections: Red, Blue, Green, Yellow. Write the sample space in set notation.",
    answer: "S = {Red, Blue, Green, Yellow}", accept: ["{Red, Blue, Green, Yellow}"],
    hints: [
      "What sections CAN the spinner land on?",
      "Set notation: braces, with every section named once.",
      "Write S = { ... } and fill in the four colour names - all four, no extras.",
    ],
    wrongFeedback:
      "Set notation needs braces and EVERY possible section - not just the section you want or the one it landed on last time. If a section can come up, it belongs in the set.",
  },
  {
    n: 2, type: "short",
    question: "Write the sample space for flipping two coins, in set notation.",
    answer: "S = {HH, HT, TH, TT}", accept: ["{HH, HT, TH, TT}"],
    hints: [
      "Fix the first coin's result and run through the second coin - then switch the first coin.",
      "First coin H: HH, HT. First coin T: TH, TT.",
      "Collect the four pairs into braces: S = {HH, HT, ___, TT} - which pair is missing from the middle?",
    ],
    wrongFeedback:
      "HT and TH are different outcomes - in HT the FIRST coin is heads; in TH the SECOND coin is. A two-coin sample space has 4 outcomes, not 3. Build it systematically: fix the first coin, run through the second.",
  },
  {
    n: 3, type: "mc",
    question: "Which is the correct sample space, in set notation, for rolling a six-sided die?",
    choices: ["S = {1, 2, 3, 4, 5}", "S = {1, 2, 3, 4, 5, 6}", "S = (1, 2, 3, 4, 5, 6)", "S = {0, 1, 2, 3, 4, 5}"], answer: "S = {1, 2, 3, 4, 5, 6}",
    hints: [
      "A set is written with which punctuation - braces or parentheses?",
      "A die's faces are 1 through 6: any option missing a face, or inventing one (like 0), is out.",
      "The correct option lists exactly {1, 2, 3, 4, 5, 6} in braces.",
    ],
    wrongFeedback:
      "A drops a possible outcome (6). C uses parentheses - a set is written with braces. D invents an outcome the die does not have (0) and drops 6. The set must list exactly the possible faces: 1 through 6.",
  },
  {
    n: 4, type: "short",
    question: "A coin is flipped and a spinner with 2 equal sections (A, B) is spun. List the sample space as ordered pairs.",
    answer: "{(H,A), (H,B), (T,A), (T,B)}", accept: ["(H,A), (H,B), (T,A), (T,B)"],
    hints: [
      "Fix the coin = H. Which spinner sections can pair with it?",
      "Now fix the coin = T and pair again. A 2 x 2 table has how many cells?",
      "Four pairs total: (H,A), (H,B), and the two T pairs.",
    ],
    wrongFeedback:
      "Fix the coin first, then run through the spinner: heads pairs with A and with B; tails pairs with A and with B. Four pairs - if you have fewer, a pairing is missing.",
  },
  {
    n: 5, type: "short",
    question: "A sandwich counter offers 2 breads (White, Rye) and 2 fillings (Cheese, Turkey). A tree diagram models choosing one bread and one filling. List all the endpoints of the tree.",
    answer: "(White, Cheese), (White, Turkey), (Rye, Cheese), (Rye, Turkey) - 4 outcomes", accept: ["(White, Cheese), (White, Turkey), (Rye, Cheese), (Rye, Turkey)"],
    hints: [
      "An endpoint is a COMPLETE sandwich: bread + filling. How many branches leave the White node?",
      "White branches to Cheese and Turkey; Rye branches to Cheese and Turkey.",
      "That is 2 breads x 2 fillings = 4 endpoints - list them all as pairs.",
    ],
    wrongFeedback:
      "Each endpoint is one complete sandwich: one bread AND one filling. Start each branch with a bread, then branch to both fillings - both breads must get both branches.",
  },
  {
    n: 6, type: "short",
    question: "A marble is drawn from a bag, put BACK, and drawn again. Are the two draws independent or dependent? Say why in one phrase.",
    answer: "Independent", accept: ["Independent - the marble is replaced, so the second draw's sample space is unchanged"],
    hints: [
      "Did the first draw change the bag the second draw faces?",
      "The marble went back in - the second draw's possible outcomes are identical to the first draw's.",
      "Unchanged sample space is the definition of which of the two words?",
    ],
    wrongFeedback:
      "Ask the unit's key question: did the first draw change what the second draw can produce? With the marble returned, the bag is exactly as it was - nothing changed.",
  },
  {
    n: 7, type: "short",
    question: "Two different students are chosen from a class to be team captains (no student is chosen twice). Are the two choices independent or dependent? Say why in one phrase.",
    answer: "Dependent", accept: ["Dependent - the first choice removes a student, so the second choice's sample space is smaller"],
    hints: [
      "After the first captain is picked, can that student be picked again?",
      "The second choice's list of possible students is missing one name - the sample space changed.",
      "A changed sample space means the events are ___.",
    ],
    wrongFeedback:
      "Once the first captain is chosen, that student cannot be chosen again - the list of possible second captains has changed. A changed sample space means dependent.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Nia writes the sample space for rolling a die as S = {1, 2, 3, 4, 5}. She explains: \"6 doesn't belong - the die landed on 5 last time, and anyway 6 never comes up for me.\" Find Nia's mistake and write the correct sample space.",
    answer: "S = {1, 2, 3, 4, 5, 6}", accept: ["The sample space lists all POSSIBLE outcomes, not past results or luck. 6 is a face of the die, so it belongs. Correct: S = {1, 2, 3, 4, 5, 6}."],
    hints: [
      "What does a sample space promise: what DID happen, or what CAN happen?",
      "Hold each face up to the question \"can this come up on the next roll?\" - including 6.",
      "6 can come up, so it belongs: the correct set is {1, 2, 3, 4, 5, ___}.",
    ],
    wrongFeedback:
      "Past rolls do not edit the set of possible rolls. Ask of each number: CAN this face come up? For 6 the answer is yes, so it goes in - what happened last time is irrelevant to what can happen.",
  },
  {
    n: 9, type: "short",
    question: "A spinner has 3 equal sections labelled 1, 2, 3. It is spun twice. Use a table to list the sample space of ordered pairs.",
    answer: "(1,1), (1,2), (1,3), (2,1), (2,2), (2,3), (3,1), (3,2), (3,3) - 9 outcomes", accept: ["(1,1), (1,2), (1,3), (2,1), (2,2), (2,3), (3,1), (3,2), (3,3)"],
    hints: [
      "Table first: first spin down the side, second spin across the top. How many rows and columns?",
      "Row for first spin 1: (1,1), (1,2), (1,3). Row for first spin 2: (2,1), (2,2), (2,3).",
      "Finish the last row (first spin 3) the same way - 9 pairs in total.",
    ],
    wrongFeedback:
      "Build the table systematically: first spin down the side, second spin across the top, one pair per cell - 3 rows of 3. Pairs like (1,3) and (3,1) are different cells (different order) and both belong.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A coin is flipped and a six-sided die is rolled. Write the complete sample space in set notation as ordered pairs, and state how many outcomes it has.",
    answer: "S = {(H,1), (H,2), (H,3), (H,4), (H,5), (H,6), (T,1), (T,2), (T,3), (T,4), (T,5), (T,6)} - 12 outcomes", accept: ["S = {(H,1), (H,2), (H,3), (H,4), (H,5), (H,6), (T,1), (T,2), (T,3), (T,4), (T,5), (T,6)}"],
    hints: [
      "Start from the table: coin down the side, die across the top. How many cells does the table have?",
      "Row H: pair H with each die face 1-6. Row T: pair T with each die face 1-6. Write the pairs in braces as you go.",
      "You should have 6 H-pairs and 6 T-pairs: 12 outcomes in the set.",
    ],
    wrongFeedback:
      "Completeness is the whole point of a sample space. Fix the coin at H and pair it with all six die faces; then fix it at T and pair again. Count your list: the table has 2 rows x 6 cells, so anything other than 12 pairs means a cell was skipped or doubled.",
  },
];
