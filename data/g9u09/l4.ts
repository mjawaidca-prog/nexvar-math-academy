// Lesson G9U09 L4 - transcribed from curriculum/content/G9U09-probability-events.md
import type { PracticeItem } from "../u04";
import type { G9U09LessonData } from "./index";

export const G9U09L4_GOAL =
  "I can choose and combine the tools of this unit - unions, intersections (including intersections of two independent events, counted from a combined sample space), complements, and the addition rule - and verify each answer with a second method.";

export const G9U09L4_VOCAB = [
  { term: "Union (A ∪ B)", def: "outcomes in A, in B, or in both; probability by the addition rule." },
  { term: "Intersection (A ∩ B)", def: "outcomes in both; for two independent events, count the favourable pairs in the combined sample space." },
  { term: "Complement (A^c)", def: "outcomes not in A; P(A^c) = 1 - P(A), and \"neither\" is the complement of a union." },
];

export const G9U09L4_TEACHING: G9U09LessonData["teaching"] = {
  workedExample:
    "A coin is flipped and a die is rolled. Let A = the coin lands heads, and B = the die shows a multiple of 3. Find P(A ∩ B). Step 1: Build the combined sample space: 2 x 6 = 12 equally likely pairs: (H,1)...(H,6), (T,1)...(T,6). The two parts are independent - the coin cannot influence the die. Step 2: The intersection \"A and B\" is the pairs satisfying both conditions: (H,3) and (H,6) - 2 pairs. Step 3: P(A ∩ B) = 2/12 = 1/6. Step 4: Confirm with the formula the curriculum allows: P(A) x P(B) = 1/2 x 1/3 = 1/6. Counting is the ground truth; the product agrees because the events are independent. Say it plainly: this is the Grade 7 table method wearing its proper name - the favourable pairs ARE the intersection of the two events.",
  selfExplanation: {
    prompt: "Why can the pairs be counted directly here, with no extra machinery?",
    choices: [
      "The combined sample space lists every equally likely pair, and the intersection is simply the pairs that meet both conditions",
      "Because a coin and a die are really one experiment",
      "Because independence means the intersection is always empty, so counting is trivial",
    ],
    answer: "The combined sample space lists every equally likely pair, and the intersection is simply the pairs that meet both conditions",
  },
  paired: "Same coin and die. Find P(tails and a number greater than 4). -> Favourable pairs: (T,5), (T,6) - 2 of 12, so P = 1/6. (Formula check: 1/2 x 2/6 = 1/6)",
  faded:
    "\"A coin is flipped and a spinner with 4 equal sections (numbered 1-4) is spun. The combined sample space has 2 x 4 = ___ pairs. P(heads and section 3) = 1 / ___ = ___.\" -> 8 pairs; 1/8",
  visuals: {
      workedExample: {"kind": "array", "layout": "grid", "rows": 2, "cols": 6, "cell": "tile", "rowLabels": ["Heads", "Tails"], "caption": "The combined sample space as a table: 2 rows (the coin: Heads, then Tails) by 6 columns (the die: 1, 2, 3, 4, 5, 6, left to right) — 12 equally likely pairs, no cell marked. The intersection 'heads AND a multiple of 3' is the cells in the Heads row under die columns 3 and 6: 2 cells, so P(A ∩ B) = 2/12 = 1/6 — agreeing with the product 1/2 × 1/3, because the coin cannot influence the die."},
      paired: {"kind": "array", "layout": "grid", "rows": 2, "cols": 6, "cell": "tile", "rowLabels": ["Heads", "Tails"], "caption": "The same 2 × 6 table (rows: Heads, Tails; columns: die 1 to 6). The paired event — tails AND a number greater than 4 — lives in the Tails row only, under the die columns above 4: 2 cells of the 12, so the probability is 1/6. Counting the cells is the ground truth; the product formula merely agrees."},
  },
};

export const G9U09L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "One die roll: A = less than 3 and B = greater than 4. Are A and B mutually exclusive? Find P(A ∪ B).",
    answer: "Yes, mutually exclusive; P(A ∪ B) = 2/3", accept: ["Yes; 4/6 = 2/3", "Yes - A = {1, 2}, B = {5, 6} are disjoint, so P = 2/6 + 2/6 = 4/6 = 2/3"],
    hints: [
      "List both sets and inspect the overlap before reaching for any rule.",
      "A's faces are the low end; B's are the high end - do the lists share a face?",
      "With an empty intersection, add the two probabilities; verify by counting the merged set.",
    ],
    wrongFeedback:
      "A = {1, 2} and B = {5, 6} share nothing: mutually exclusive, so P(A ∪ B) = 2/6 + 2/6 = 2/3.",
  },
  {
    n: 2, type: "short",
    question: "P(A) = 0.6. Find P(A^c).",
    answer: "0.4",
    hints: [
      "Complement language: the answer is whatever probability is left over. Left over from what whole?",
      "The whole sample space has probability 1.0.",
      "Subtract A's probability from 1.0.",
    ],
    wrongFeedback:
      "P(A^c) = 1 - 0.6 = 0.4.",
  },
  {
    visual: {"kind": "array", "layout": "grid", "rows": 2, "cols": 6, "cell": "tile", "rowLabels": ["Heads", "Tails"], "caption": "The 12-pair table for the options to be judged against: rows Heads and Tails, columns die 1 to 6, no cell pre-marked. 'Heads AND less than 3' fixes the coin to one row and the die to the columns below 3 — count those cells yourself and place the count over the full table size. (One option is the count of a single cell; one is a single event's probability wearing an 'and' costume.)"},
    n: 3, type: "mc",
    question: "A coin is flipped and a die is rolled. P(heads and a number less than 3) is:",
    choices: ["1/2", "1/6", "1/12", "2/3"], answer: "1/6",
    hints: [
      "\"And\" with two independent parts: build or imagine the 12-pair table and hunt for pairs meeting BOTH conditions.",
      "The coin must be H (halves the table to one row) and the die must be 1 or 2.",
      "Count the pairs in the H row with die values below 3, and place that count over the full table size.",
    ],
    wrongFeedback:
      "The two parts of the experiment are independent, so multiply: (1/2) x (2/6) = 1/6 - heads (1/2) and a die face below 3 (2 of 6).",
  },
  {
    visual: {"kind": "venn", "leftLabel": "A", "rightLabel": "B", "leftOnly": "13", "overlap": "7", "rightOnly": "11", "outside": "14", "frameLabel": "Sample space: 45 outcomes", "caption": "The item's Venn, drawn with its region counts: A only = 13, overlap = 7, B only = 11, neither = 14. P(A ∩ B) is the single overlap region over 45. P(A ∪ B) is the three inside regions over 45 — or the total minus the outside region (45 − 14) over 45; both routes must agree."},
    n: 4, type: "short",
    question: "A Venn diagram shows: A only = 13, A ∩ B = 7, B only = 11, neither = 14, in a sample space of 45 outcomes. Find P(A ∩ B) and P(A ∪ B).",
    answer: "P(A ∩ B) = 7/45; P(A ∪ B) = 31/45", accept: ["7/45; 31/45"],
    hints: [
      "Both answers are region counts over the same total. Which regions belong to each event?",
      "The intersection is a single region, already counted for you. The union is three regions - or the total minus the outside region.",
      "Write the overlap count over 45; for the union, add the three inside regions (or subtract the neither count from 45) and place over 45.",
    ],
    wrongFeedback:
      "P(A ∩ B) uses the overlap region only: 7/45. The union adds all three inside regions: (13 + 7 + 11) / 45 = 31/45.",
  },
  {
    n: 5, type: "short",
    question: "In a class of 32 students, 18 walk to school, 15 ride a bike, and 6 do both (depending on the season). A student is chosen at random. Find P(walk or bike) and P(neither).",
    answer: "P(walk or bike) = 27/32; P(neither) = 5/32", accept: ["27/32; 5/32"],
    hints: [
      "Two questions, one union: the second answer is the complement of the first. Compute the union once and reuse it.",
      "The 6 \"both\" students are inside the 18 and inside the 15.",
      "Add the two group counts, subtract the overlap, place over 32; then subtract the union count from 32 for the \"neither\" count and place that over 32.",
    ],
    wrongFeedback:
      "Walk or bike = 18 + 15 - 6 = 27 of 32: 27/32. Neither = (32 - 27) / 32 = 5/32.",
  },
  {
    visual: {"kind": "circle", "sectors": [{"angle": 45, "label": "1"}, {"angle": 45, "label": "2"}, {"angle": 45, "label": "3"}, {"angle": 45, "label": "4"}, {"angle": 45, "label": "5"}, {"angle": 45, "label": "6"}, {"angle": 45, "label": "7"}, {"angle": 45, "label": "8"}], "caption": "The spinner: 8 equal sections, numbered 1 to 8. A is the multiples of 2, B the multiples of 3 — list both off the sections and find the single shared section before any rule is applied. The union comes from the general addition rule; its complement is the sections in NEITHER list — confirm your second answer by naming those sections."},
    n: 6, type: "short",
    question: "A spinner has 8 equal sections numbered 1 to 8. Let A = multiples of 2 and B = multiples of 3. Find P(A ∪ B) and P((A ∪ B)^c).",
    answer: "P(A ∪ B) = 5/8; P((A ∪ B)^c) = 3/8", accept: ["5/8; 3/8"],
    hints: [
      "List both sets on the 1-8 spinner and find the shared section(s) before applying any rule.",
      "Only one section is a multiple of both 2 and 3. The second answer is the complement of the first.",
      "Run the general addition rule for the union; subtract the union probability from 1 for its complement; confirm by listing the sections in neither set.",
    ],
    wrongFeedback:
      "Build the union with the addition rule, subtracting the shared multiples once: P(A ∪ B) = 5/8. The complement is 1 - 5/8 = 3/8.",
  },
  {
    n: 7, type: "mc",
    question: "Which pair of events is mutually exclusive?",
    choices: ["Rolling an even number and rolling a multiple of 3 (one die)", "Drawing a red card and drawing a face card (one card, standard deck)", "Rolling a 1 and rolling an odd number (one die)", "Rolling a number less than 3 and rolling a number greater than 4 (one die)"], answer: "Rolling a number less than 3 and rolling a number greater than 4 (one die)",
    hints: [
      "For each option, hunt for ONE outcome that satisfies both events - a single witness destroys mutual exclusion.",
      "Check the overlap-prone numbers: 6 for option A, a red jack/queen/king for B, the 1 itself for C.",
      "Keep the option where no shared outcome exists - verify its two sets are disjoint.",
    ],
    wrongFeedback:
      "Less than 3 ({1, 2}) and greater than 4 ({5, 6}) share no outcome - disjoint events are mutually exclusive. A pair that overlaps, even by one shared face, is not.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 0], "yRange": [0, 7], "yStep": 1, "bars": [{"label": "Red", "value": 6}, {"label": "Blue", "value": 4}], "axisLabels": {"y": "marbles"}, "caption": "Noah's bag as bars: 6 red, 4 blue — 10 marbles, and a single drawn marble cannot be both colours, which is why his subtracted term was 0 HERE. Separate his two claims: the arithmetic for this bag, and the general claim that the subtraction is never needed. To test the general claim you need an OVERLAPPING pair of events, which this bag cannot supply — his bag proves nothing about events that share outcomes."},
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A bag contains 6 red and 4 blue marbles. One marble is drawn. Let R = red and B = blue. Noah writes: \"P(R or B) = P(R) + P(B) - P(R and B) = 6/10 + 4/10 - 0 = 1. The answer came out right, but the subtraction step was pointless - you never need it.\" Evaluate Noah's claim.",
    answer: "His arithmetic is correct here, but the general claim is false", accept: ["Arithmetic correct; claim false", "His arithmetic is correct here, but the general claim is false"],
    hints: [
      "Separate the two claims: is the computation right? Is the conclusion about the rule right? They can have different verdicts.",
      "Ask why the subtracted term was 0 in this problem - what property of R and B made it so?",
      "Construct or recall one overlapping pair of events, run the rule without the subtraction, and compare with a direct count of the union to test the general claim.",
    ],
    wrongFeedback:
      "A rule that 'worked' on disjoint events has not been tested. The subtraction term is 0 there by luck of structure - on overlapping events it is the difference between the right answer and a double count.",
  },
  {
    n: 9, type: "short",
    question: "A weather service reports: P(snow) = 0.45, P(wind) = 0.35, and P(snow and wind) = 0.20 for tomorrow. Find P(snow or wind) and P(neither snow nor wind).",
    answer: "P(snow or wind) = 0.60; P(neither) = 0.40", accept: ["0.60; 0.40", "0.6; 0.4"],
    hints: [
      "The \"and\" probability is handed to you - which rule form does that force, and what is the second answer's relationship to the first?",
      "The events overlap (snow and wind co-occur with probability 0.20 ≠ 0). \"Neither\" is the complement of the union.",
      "Add the two event probabilities, subtract the intersection; then subtract the union from 1.",
    ],
    wrongFeedback:
      "Addition rule: 0.45 + 0.35 - 0.20 = 0.60. Neither is the complement of the union: 1 - 0.60 = 0.40.",
  },
  {
    visual: {"kind": "array", "layout": "grid", "rows": 2, "cols": 10, "cell": "tile", "rowLabels": ["Heads", "Tails"], "caption": "The gate table: 2 rows (the coin: Heads, then Tails) by 10 columns (the spinner's sections 1 to 10, left to right) — part (a)'s sample space, 20 equally likely pairs, no cell marked. For part (b), fix the coin to the Heads row and count its even-section cells. For part (c), count the union in two blocks — every cell of event A, plus the B cells that are not already in A — and check the count against the addition rule."},
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A game uses a spinner with 10 equal sections numbered 1 to 10, and a coin flip. Let A = the spinner lands on an even number, and B = the coin lands heads. (a) How many combined outcomes are in the sample space? (b) Find P(A ∩ B) by counting. (c) Find P(A ∪ B), and verify it by counting.",
    answer: "20 outcomes; P(A) = 1/4; P(A or B) = 3/4", accept: ["20; 5/20; 15/20", "20 outcomes; P(A) = 1/4; P(A or B) = 3/4"],
    hints: [
      "Three parts, three tools: sample-space size by multiplication; intersection by counting favourable pairs; union by the addition rule, then audited by a region-style count.",
      "For (b), the favourable pairs need an even section AND heads - fix the coin first, then choose the section. For (c)'s count, split the union into \"A pairs\" and \"B pairs that are not already in A.\"",
      "Count the pairs for (a) and (b) directly; for (c), run the rule with P(A), P(B) and your part (b) answer, then recount the union in two blocks and compare.",
    ],
    wrongFeedback:
      "The sample space is 4 coin outcomes x 5 die faces = 20 pairs. A holds for the 5 pairs (even, H), so P(A) = 5/20 = 1/4. For the union use the addition rule: 1/2 + 1/2 - 1/4 = 3/4 = 15/20 - the 1/4 overlap (both events) is subtracted once.",
  },
];
