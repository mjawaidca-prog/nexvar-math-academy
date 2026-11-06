// Lesson G8U12 L4 - transcribed from curriculum/content/G8U12-probability-events.md
import type { PracticeItem } from "../u04";

export const G8U12L4_GOAL =
  "I can handle a mixed set of two-event probability problems: first decide whether the events are independent or dependent, then build the matching model - full sample space for independent events, shrunken second stage without replacement - and count.";

export const G8U12L4_VOCAB = [
  { term: "Sample space", def: "the set of ALL possible outcomes of an experiment. If an outcome is possible but missing from the list, the sample space is wrong." },
  { term: "Independent events", def: "events where the result of one does not change the possible results or the chances of the other." },
  { term: "Dependent events", def: "events where the first event changes what the second event can produce, so the second event's sample space (and its chances) are different." },
  { term: "Ordered pair", def: "an outcome written (first result, second result). (Red, Blue) and (Blue, Red) are different outcomes when the draws happen in order." },
];

export const G8U12L4_TEACHING = {
  workedExample:
    "Two names are drawn from a hat holding 5 names. The first name is written down and NOT put back before the second draw. Classify, then find the size of the sample space. Step 1: Classify: the first name is kept out, so the second draw's possibilities have changed - dependent. Step 2: Model: ordered pairs, first draw 5 branches, second draw 4 remaining branches. Size: 5 x 4 = 20 outcomes. Step 3: Contrast for safety: if the name HAD been put back, the events would be independent and the space would be 5 x 5 = 25. The classification step decided the denominator before any counting began.",
  selfExplanation: {
    prompt: "What single fact about the hat experiment forced the sample space to have 20 outcomes instead of 25?",
    choices: [
      "The first name was not replaced, so the second draw had only 4 possible outcomes",
      "Hats always have smaller sample spaces than bags",
      "Because draws from a hat are always dependent, whatever the rules",
    ],
    answer: "The first name was not replaced, so the second draw had only 4 possible outcomes",
  },
  paired:
    "A coin is flipped three times. Classify the events, give the number of endpoints in the tree, and find P(heads, then tails, then heads - in that order). -> Independent (flips never affect each other). Endpoints: 2 x 2 x 2 = 8. The endpoint HTH is 1 of them: P = 1/8.",
  faded:
    "\"A bag holds 4 red marbles and 1 blue marble. Two marbles are drawn without replacement. The sample space has 5 x ___ = ___ ordered outcomes.\" -> 4; 20",
};

export const G8U12L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Rolling a die, then rolling it again: independent or dependent? Say why in one phrase.",
    answer: "Independent", accept: ["Independent - the die is unchanged between rolls; the second roll's sample space is identical"],
    hints: [
      "After the first roll, is the die missing any faces for the second roll?",
      "The second roll's sample space is {1, ..., 6} - identical to the first roll's.",
      "An unchanged sample space matches which of the two classification words?",
    ],
    wrongFeedback:
      "Nothing is removed from a die between rolls - every face is available again. Dependence requires the first event to CHANGE the second event's possibilities.",
  },
  {
    n: 2, type: "short",
    question: "Picking two different students from a class list to fill two roles (no student picked twice): independent or dependent? Say why in one phrase.",
    answer: "Dependent", accept: ["Dependent - the first pick removes a student, shrinking the second pick's sample space"],
    hints: [
      "After the first student is picked, can that student be picked for the second role?",
      "The second pick's list is the class list MINUS one name.",
      "A shrunken sample space means the events are ___.",
    ],
    wrongFeedback:
      "After the first pick, one name is off the list - the second pick faces a different, smaller set of possibilities. That change is exactly what \"dependent\" means.",
  },
  {
    n: 3, type: "short",
    question: "A spinner has sections numbered 1, 2, 3, 4. Write the sample space for one spin in set notation.",
    answer: "S = {1, 2, 3, 4}", accept: ["{1, 2, 3, 4}"],
    hints: [
      "Which punctuation wraps a set?",
      "The sections are 1, 2, 3, 4 - all of them possible, nothing else.",
      "Write S = { ___, ___, ___, ___ } with the four section numbers.",
    ],
    wrongFeedback:
      "Braces, and exactly the possible sections - every section that can come up, and no others.",
    visual: {
      kind: "circle",
      sectors: [{ angle: 90, label: "1" }, { angle: 90, label: "2" }, { angle: 90, label: "3" }, { angle: 90, label: "4" }],
      caption: "The spinner itself: four equal sections, numbered 1 to 4. The sample space for one spin names exactly what can come up — braces, every section once, nothing else: write S = { … }.",
    },
  },
  {
    n: 4, type: "short",
    question: "Two coins are flipped. Using the sample space, find P(at least one head).",
    answer: "3/4", accept: ["3/4 (outcomes HH, HT, TH, TT; three of them - HH, HT, TH - contain a head)"],
    hints: [
      "Write out the 4 outcomes first.",
      "Mark each outcome that contains at least one H - including the one with two.",
      "Three of the four outcomes are marked; only TT is unmarked. Probability = 3 out of 4.",
    ],
    wrongFeedback:
      "\"At least one\" means one head OR two. Count the outcomes that contain any H: HH, HT, TH - that is 3 of the 4 outcomes. Only TT fails the event.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 2,
      cols: 2,
      cell: "tile",
      rowLabels: ["First coin: Heads", "First coin: Tails"],
      caption: "The two-coin sample space as a table: rows are the first coin, columns the second coin in the same order (Heads, then Tails) — 4 cells. 'At least one head' means one head OR two: mark every cell containing an H — only one cell fails the event.",
    },
  },
  {
    n: 5, type: "short",
    question: "A bag holds 4 red marbles and 1 blue marble (labelled). Two marbles are drawn without replacement. Find P(red on both draws).",
    answer: "3/5", accept: ["3/5 (total outcomes 5 x 4 = 20; red-red: 4 x 3 = 12; 12/20 = 3/5)", "12/20"],
    hints: [
      "Classify first: replacement or not? That fixes the total: 5 x 4 or 5 x 5?",
      "Red-red: first red has 4 branches. After a red is kept out, how many red branches remain for the second draw?",
      "Favourable = 4 x 3 = 12 out of 20 - simplify.",
    ],
    wrongFeedback:
      "Without replacement, so the total is 20, not 25. Red-red: first red 4 branches; second red - one red is gone, so 3 remain: 4 x 3 = 12 favourable.",
  },
  {
    n: 6, type: "mc",
    question: "A spinner with 6 equal sections is spun twice. P(section 5 on both spins) is:",
    choices: ["1/6", "1/36", "2/6", "1/12"], answer: "1/36",
    hints: [
      "The experiment is the PAIR of spins - build the pair table: how many cells?",
      "The event needs (5, 5) exactly - how many cells match both coordinates?",
      "1 favourable cell out of 36.",
    ],
    wrongFeedback:
      "The model is the 6 x 6 table of pairs: 36 outcomes. Only (5,5) has section 5 twice. A is the probability for ONE spin - the experiment here is the pair of spins.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 6,
      cols: 6,
      cell: "tile",
      rowLabels: ["First spin 1", "First spin 2", "First spin 3", "First spin 4", "First spin 5", "First spin 6"],
      caption: "The experiment is the PAIR of spins, so the model is the 6 × 6 pair table: rows are the first spin, columns the second spin in order — 36 cells. The event needs the one cell that is (5, 5) exactly. Match 1 favourable cell out of 36 to an option.",
    },
  },
  {
    n: 7, type: "short",
    question: "A bag holds 2 red and 2 blue marbles. For P(red on both draws), which setup gives the better chance: drawing WITH replacement or WITHOUT replacement? Give both probabilities.",
    answer: "With replacement is better: 1/4 vs 1/6", accept: ["With replacement: 1/4. Without replacement: 1/6. With replacement is better. (With: 4 red-red endpoints of 16. Without: 2 red-red outcomes of 12.)"],
    hints: [
      "Compute both setups before choosing. With replacement: endpoints 16 - count the red-red endpoints with labels R1, R2.",
      "Without replacement: outcomes 12 - which red-red pairs survive? (R1,R1) and (R2,R2) are gone.",
      "With: 4/16 = 1/4. Without: 2/12 = 1/6. The larger fraction belongs to the setup where reds are never removed.",
    ],
    wrongFeedback:
      "Build both models (the bag in this question). The difference lives in the second draw: with replacement it sees 2 reds of 4 marbles; without, it sees 1 red of 3. Replacement protects the second red draw.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Lee says: \"Dealing two cards from a shuffled deck without putting the first card back is INDEPENDENT - the deck has no memory, so the second deal is a fresh start.\" Find Lee's mistake.",
    answer: "The draws are dependent", accept: ["Independence is not about memory - it is about whether the first event changes the second event's sample space. With the first card kept out, the second deal has fewer cards available and different chances for every remaining card. The draws are DEPENDENT."],
    hints: [
      "State the definition Lee must be tested against: independent means the first event does NOT change the second event's sample space.",
      "In Lee's dealing, name one outcome that was possible on the first deal but impossible on the second.",
      "The drawn card itself is that outcome - the sample space changed, so the draws are dependent; \"memory\" was never the test.",
    ],
    wrongFeedback:
      "Test Lee's claim with the definition: after the first deal, can every original outcome still occur on the second deal? No - the dealt card is impossible now. A changed sample space means dependent, whatever the deck \"remembers.\"",
  },
  {
    n: 9, type: "short",
    question: "A coin is flipped three times. Find P(heads, then tails, then tails - in exactly that order).",
    answer: "1/8", accept: ["1/8 (tree has 8 endpoints; HTT is exactly 1 of them)"],
    hints: [
      "Build the tree: each flip doubles the endpoints - 2, 4, then how many?",
      "The event names one exact sequence: H first, T second, T third. How many endpoints match all three positions?",
      "1 matching endpoint out of 8.",
    ],
    wrongFeedback:
      "The tree for three flips has 2 x 2 x 2 = 8 endpoints, all equally likely. \"In exactly that order\" names ONE endpoint, HTT - the endpoints THH and HTH are different outcomes and do not count.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A bag holds 3 red and 2 blue marbles (labelled). Game 1: draw two marbles WITH replacement. Game 2: draw two marbles WITHOUT replacement. For each game, find P(red on both draws). Which game gives the better chance of double-red?",
    answer: "Game 1: 9/25; Game 2: 3/10. Game 1 (with replacement) is better", accept: ["Game 1: total endpoints 5 x 5 = 25; red-red = 3 x 3 = 9; P = 9/25. Game 2: total outcomes 5 x 4 = 20; red-red = 3 x 2 = 6; P = 6/20 = 3/10. Game 1 (with replacement) is better: 9/25 = 0.36 > 3/10 = 0.30.", "9/25; 3/10; Game 1"],
    hints: [
      "Do Game 1 completely first: stages of 5 and 5 - total endpoints, then red-red endpoints (3 x 3).",
      "Now Game 2: stages of 5 then 4 - total outcomes, then red-red (3 x how many reds remain?).",
      "Game 1: 9/25 = 0.36. Game 2: 6/20 = 0.30. Compare the decimals and name the better game.",
    ],
    wrongFeedback:
      "Two models, two denominators - check each part separately. Game 1 rebuilds the bag, so both stages have 5 branches and the second red draw still has 3 reds. Game 2's second stage drops to 4 branches, and only 2 reds remain for it. If your two answers came out equal, one of the models was copied from the other.",
  },
];
