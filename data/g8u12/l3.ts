// Lesson G8U12 L3 - transcribed from curriculum/content/G8U12-probability-events.md
import type { PracticeItem } from "../u04";

export const G8U12L3_GOAL =
  "I can model two dependent events - drawing twice WITHOUT replacement - with a tree or list whose second stage uses the objects that REMAIN, and find probabilities by counting the ordered outcomes in that smaller sample space.";

export const G8U12L3_VOCAB = [
  { term: "Dependent events", def: "events where the first event changes what the second event can produce, so the second event's sample space (and its chances) are different." },
  { term: "Without replacement", def: "a drawn object is kept out; it cannot be drawn again. This is what makes two draws dependent." },
  { term: "Ordered pair", def: "an outcome written (first result, second result). (Red, Blue) and (Blue, Red) are different outcomes when the draws happen in order." },
  { term: "Remaining outcomes", def: "the outcomes still available at the second stage, after the first outcome has been removed from the set." },
];

export const G8U12L3_TEACHING = {
  workedExample:
    "A bag holds 4 letter tiles: A, B, E, D. Two tiles are drawn WITHOUT replacement. Find P(both tiles are vowels). Step 1: The vowels are A and E. Label everything - each tile is distinct already. Step 2: Build the model. First draw: 4 branches (A, B, E, D). From EACH first-draw branch, the second draw has only 3 branches - the tile just drawn is gone. For example, if A was drawn first, the second draw branches to B, E, D (no A: you cannot draw the same tile twice). Step 3: Total ordered outcomes: 4 x 3 = 12: (A,B), (A,E), (A,D), (B,A), (B,E), (B,D), (E,A), (E,B), (E,D), (D,A), (D,B), (D,E). Notice there is no (A,A) - the diagonal pairs from the with-replacement table are gone. Step 4: Favourable (both vowels): (A,E) and (E,A) - 2 outcomes. P = 2/12 = 1/6. Say it plainly: dependent events change the MODEL, not just the numbers: the second stage has fewer branches, and the \"same object twice\" outcomes disappear.",
  selfExplanation: {
    prompt: "Why is (A,A) not in this sample space?",
    choices: [
      "The A tile was drawn first and kept out, so it cannot be drawn again",
      "Pairs with matching letters are never allowed in probability",
      "Because the sample space only allows pairs of different outcomes",
    ],
    answer: "The A tile was drawn first and kept out, so it cannot be drawn again",
  },
  paired:
    "Five students - Ana, Bo, Cy, Di, Ed - are in a draw. A winner is chosen, then a runner-up is chosen from the remaining students (no one can hold both spots). How many ordered outcomes are there, and what is P(Ana wins and Bo is runner-up)? -> Outcomes: 5 x 4 = 20. The outcome (Ana, Bo) is exactly 1 of them: P = 1/20.",
  faded:
    "\"Numbers 1, 2, 3, 4, 5 are on cards. Two cards are drawn without replacement. The sample space has 5 x ___ = ___ ordered outcomes.\" -> 4; 20",
};

export const G8U12L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A bag holds 5 distinct marbles (Red, Blue, Green, Yellow, White). Two marbles are drawn without replacement. How many ordered outcomes are in the sample space?",
    answer: "20", accept: ["20 (5 first-draw outcomes x 4 remaining)"],
    hints: [
      "The first draw has 5 possible marbles. After one is kept out, how many can the second draw produce?",
      "Tree picture: 5 first-level branches, each splitting into the 4 REMAINING marbles.",
      "Total outcomes = 5 x 4 - count the endpoints.",
    ],
    wrongFeedback:
      "The second draw has one fewer option: the first marble is gone. Count the model as 5 branches, then 4 branches from each - not 5 x 5. That 25 belongs to drawing WITH replacement.",
  },
  {
    n: 2, type: "short",
    question: "Tiles A, B, C, E are drawn two at a time without replacement. Find P(A first, then E).",
    answer: "1/12", accept: ["1/12 (12 ordered outcomes; (A,E) is 1 of them)"],
    hints: [
      "Find the size of the sample space first: 4 tiles, then how many remain for the second draw?",
      "The event is one specific ordered pair: A first, E second. How many outcomes match BOTH conditions?",
      "1 favourable outcome out of the 12 in the list - write it as a fraction.",
    ],
    wrongFeedback:
      "This event names an ORDER: A first AND E second is the single outcome (A,E). (E,A) is a different outcome and does not count here. The denominator is the without-replacement total, 12.",
  },
  {
    n: 3, type: "mc",
    question: "Which experiment consists of DEPENDENT events?",
    choices: ["Flipping a coin twice", "Rolling a die and spinning a spinner", "Drawing two cards from a deck without replacing the first card", "Spinning the same spinner twice"], answer: "Drawing two cards from a deck without replacing the first card",
    hints: [
      "For each option, ask: is anything removed and kept out between the two events?",
      "Coins, dice, spinners reset themselves completely. A deck does not - a drawn card stays out.",
      "The option where the first draw shrinks the second draw's sample space is the dependent one.",
    ],
    wrongFeedback:
      "Ask the sorting question: does the first event change the second event's sample space? Only in C is something removed and kept out. In A, B and D the second event faces exactly the same possibilities as the first.",
  },
  {
    n: 4, type: "short",
    question: "Cards numbered 1, 2, 3, 4 are drawn two at a time without replacement. Find P(both cards are even).",
    answer: "1/6", accept: ["1/6 (12 ordered outcomes; favourable (2,4) and (4,2) = 2; 2/12 = 1/6)", "2/12"],
    hints: [
      "Total outcomes first: 4 cards, then how many remain?",
      "Favourable: even cards are 2 and 4. First draw even: 2 choices; after one even is gone, second draw even: how many evens remain?",
      "Favourable = 2 x 1 = 2 outcomes out of 12 - simplify the fraction.",
    ],
    wrongFeedback:
      "Even cards are 2 and 4. First draw even: 2 branches; second draw even: only 1 even card remains. Favourable = 2 x 1 = 2 outcomes, out of 4 x 3 = 12 - not out of 16.",
  },
  {
    n: 5, type: "short",
    question: "Six students (4 girls and 2 boys) are chosen in order as captain and then vice-captain; no student holds both roles. Find P(the captain is a girl AND the vice-captain is a girl).",
    answer: "2/5", accept: ["2/5 (total ordered outcomes 6 x 5 = 30; favourable: girl first 4 branches x girl second 3 branches = 12; 12/30 = 2/5)", "12/30"],
    hints: [
      "Total ordered outcomes: 6 students for captain, then how many remain for vice-captain?",
      "Favourable branches: captain a girl - 4 branches. From each, vice-captain a girl - how many girls remain?",
      "Favourable = 4 x 3 = 12 out of 30 - simplify.",
    ],
    wrongFeedback:
      "Order matters - captain and vice-captain are different roles, so the model counts ordered outcomes: 30. For the favourable count, after a girl takes the captain role only 3 girls remain for vice-captain: 4 x 3 = 12.",
  },
  {
    n: 6, type: "short",
    question: "A bag holds 3 red and 3 blue marbles (labelled). Two marbles are drawn without replacement. Find P(red on both draws).",
    answer: "1/5", accept: ["1/5 (total outcomes 6 x 5 = 30; red-red: 3 x 2 = 6; 6/30 = 1/5)", "6/30"],
    hints: [
      "Total outcomes: 6 marbles, then 5 remain - multiply for the total.",
      "Red-red counting: first red has 3 branches; after one red is removed, second red has how many?",
      "Favourable = 3 x 2 = 6 out of 30 - simplify.",
    ],
    wrongFeedback:
      "The second red draw is the trap: after one red is out, only 2 reds remain (of 5 marbles). Favourable = 3 x 2 = 6, total = 6 x 5 = 30. A 9/36 answer is the WITH-replacement model - wrong experiment.",
  },
  {
    n: 7, type: "short",
    question: "A bag holds 3 red and 3 blue marbles. Compare: P(red on both draws) WITH replacement vs WITHOUT replacement. Which is larger, and why?",
    answer: "With replacement is larger: 1/4 vs 1/5", accept: ["With replacement is larger: 9/36 = 1/4 vs 6/30 = 1/5. With replacement the second draw still offers 3 reds out of 6; without replacement it offers only 2 reds out of 5 - removing a red hurts the second red draw."],
    hints: [
      "Compute BOTH probabilities first - with (from L2's method) and without (this lesson's).",
      "With: favourable 3 x 3 of 36. Without: favourable 3 x 2 of 30. Convert both to decimals or simplify both to compare.",
      "1/4 = 0.25 vs 1/5 = 0.20 - the larger one is the setup where the first red stays available; explain using the remaining reds (3 of 6 vs 2 of 5).",
    ],
    wrongFeedback:
      "Compute both models before comparing. With: 3 x 3 favourable of 6 x 6. Without: 3 x 2 favourable of 6 x 5. The difference is the second factor - the first red draw consumed one of the reds the second draw needed.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "For drawing two marbles without replacement from a bag of 3 red and 2 blue, Ana builds a 5 x 5 table with 25 outcomes and reports P(red on both draws) = 9/25. Find Ana's mistake and give the correct probability, with the correct model.",
    answer: "3/10", accept: ["Ana modelled WITH replacement. Without replacement, the same marble cannot be drawn twice, so the 5 diagonal pairs (R1,R1), (R2,R2), ... are impossible and the sample space has 5 x 4 = 20 ordered outcomes. Red-red outcomes: 3 x 2 = 6. Correct P = 6/20 = 3/10.", "6/20"],
    hints: [
      "Look at Ana's 25-cell table: find a cell that cannot happen when nothing is replaced - what about (R1, R1)?",
      "Cross out all 5 diagonal cells (same marble twice). How many outcomes survive, and how many red-red cells survive (the second red draw has one fewer red)?",
      "Surviving total 20; red-red = 3 x 2 = 6 - Ana's error was modelling replacement in a no-replacement experiment.",
    ],
    wrongFeedback:
      "Check Ana's table for impossible cells: (R1,R1) would require the same marble to be drawn twice while it sits outside the bag. Cross out the diagonal and the table shrinks to 20 outcomes - and the red-red count shrinks too, because the second red draw has one fewer red available.",
  },
  {
    n: 9, type: "short",
    question: "A sock drawer has 3 black socks and 2 white socks. In the dark, you pull out two socks one at a time (no putting back). Find P(both socks are white).",
    answer: "1/10", accept: ["1/10 (total ordered outcomes 5 x 4 = 20; white-white: 2 x 1 = 2; 2/20 = 1/10)", "2/20"],
    hints: [
      "Label the white socks W1, W2. Total ordered outcomes for two pulls from 5 socks?",
      "White-white endpoints: first pull white (2 branches), second pull white - how many white socks remain?",
      "Favourable = 2 x 1 = 2 out of 20 - simplify.",
    ],
    wrongFeedback:
      "Label the socks if it helps (W1, W2). First white: 2 branches. Second white: only 1 white sock remains. Favourable = 2 x 1 = 2 of the 20 ordered outcomes.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A small deck has 5 cards: two kings (K1, K2) and three queens (Q1, Q2, Q3). Two cards are drawn without replacement. Find P(the two cards are one king and one queen, in any order).",
    answer: "3/5", accept: ["3/5. Total ordered outcomes: 5 x 4 = 20. King-then-queen: 2 x 3 = 6 outcomes. Queen-then-king: 3 x 2 = 6 outcomes. Favourable = 6 + 6 = 12. P = 12/20 = 3/5.", "12/20"],
    hints: [
      "Total first: 5 cards, second draw has 4 remaining - total ordered outcomes?",
      "Split \"any order\" into two cases. Case K-then-Q: 2 kings x 3 queens. Case Q-then-K: 3 queens x 2 kings.",
      "Add the cases: 6 + 6 = 12 favourable out of 20 - simplify.",
    ],
    wrongFeedback:
      "\"Any order\" means BOTH orders count - a common miss is counting only king-first. Build both branches of the count: K first (2 branches) then Q (3 remaining) gives 6; Q first (3) then K (2 remaining) gives 6. And the denominator is the without-replacement total, 20 - not 25.",
  },
];
