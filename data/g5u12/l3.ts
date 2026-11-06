// Lesson G5U12 L3 - transcribed from curriculum/content/G5U12-arithmetic-sequences.md (Lesson L3)
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U12L3_GOAL =
  "I can turn a table of values into ordered pairs (position, term), plot them on a first-quadrant coordinate grid, describe the graph of an arithmetic sequence as points on a straight line, and read terms - including future terms - from the graph.";

export const G5U12L3_VOCAB = [
  { term: "Ordered pair", def: "the two numbers that name one point, written (position, term): position FIRST (distance from the vertical axis), term SECOND (distance from the horizontal axis)." },
  { term: "Plot", def: "to place a point on the grid at its ordered pair: move across by the first number, then up by the second." },
  { term: "Straight line", def: "the points of an arithmetic sequence, if connected in order, lie on one straight line - never a curve, never scattered. This is the graph's signature." },
];

export const G5U12L3_TEACHING = {
  workedExample:
    "Graph the sequence 2, 4, 6, 8. Step 1: Table - Position: 1, 2, 3, 4 - Term: 2, 4, 6, 8. Step 2: Each row becomes ONE ordered pair, (position, term): (1, 2), (2, 4), (3, 6), (4, 8). Step 3: Plot them on a first-quadrant grid: across by the position, up by the term. Step 4: Look at the four points: they climb evenly and fit exactly on a straight line. That is not a coincidence - the constant difference (+2 each step) makes the points rise by the same amount for each step across, and equal rises make a straight line. The graph of an arithmetic sequence is a straight line of points. Say it plainly: position -> across, term -> up, and the constant difference is the steady climb that straightens the line.",
  selfExplanation: {
    prompt: "The ordered pair for position 3, term 6 is written...",
    choices: [
      "(6, 3)",
      "(3, 6)",
      "Either order is fine - (3, 6) and (6, 3) name the same point",
    ],
    answer: "(3, 6)",
  },
  paired: "Sequence 5, 10, 15: ordered pairs for positions 1-3 -> (1, 5), (2, 10), (3, 15)",
  faded:
    "\"Sequence 3, 6, 9, 12: pairs are (1, 3), (2, 6), (3, ___), (4, 12)\" -> (3, 9)",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 5], yRange: [0, 10], xStep: 1, yStep: 2,
      axisLabels: { x: "position", y: "term" },
      lines: [
        { p1: [1, 2], p2: [4, 8], tone: "a" },
      ],
      points: [
        { at: [1, 2], label: "(1, 2)" },
        { at: [2, 4], label: "(2, 4)" },
        { at: [3, 6], label: "(3, 6)" },
        { at: [4, 8], label: "(4, 8)" },
      ],
      caption:
        "Each table row becomes one ordered pair — position across, term up: (1, 2), (2, 4), (3, 6), (4, 8). The four points climb evenly on one straight line, because the constant difference, +2, makes the same rise for every step across.",
    } satisfies VisualSpec,
    paired: {
      kind: "graph",
      xRange: [0, 4], yRange: [0, 20], xStep: 1, yStep: 5,
      axisLabels: { x: "position", y: "term" },
      lines: [
        { p1: [1, 5], p2: [3, 15], tone: "a" },
      ],
      points: [
        { at: [1, 5], label: "(1, 5)" },
        { at: [2, 10], label: "(2, 10)" },
        { at: [3, 15], label: "(3, 15)" },
      ],
      caption:
        "The sequence 5, 10, 15 as ordered pairs for positions 1 to 3: (1, 5), (2, 10), (3, 15) — position first, term second, every time.",
    } satisfies VisualSpec,
  },
};

export const G5U12L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write the ordered pairs for the sequence 3, 5, 7, 9 at positions 1, 2, 3, 4.",
    answer: "(1, 3), (2, 5), (3, 7), (4, 9)",
    hints: [
      "What are the two parts of an ordered pair here, and in which order?",
      "Position 1 pairs with term 3; position 2 pairs with term 5 - build each pair as (position, term).",
      "Write all four pairs in position order.",
    ],
    wrongFeedback:
      "(3, 1), (5, 2) ... means the pair was flipped - the position always comes FIRST, the term second.",
  },
  {
    n: 2, type: "short",
    question: "A sequence is graphed with points (1, 5), (2, 10), (3, 15), (4, 20). What is the term at position 4?",
    answer: "20",
    visual: {
      kind: "graph",
      xRange: [0, 5], yRange: [0, 20], yStep: 5,
      axisLabels: { x: "position", y: "term" },
      lines: [
        { p1: [1, 5], p2: [4, 20], tone: "a" },
      ],
      points: [
        { at: [1, 5] },
        { at: [2, 10] },
        { at: [3, 15] },
        { at: [4, 20], ring: true },
      ],
      caption: "The graphed sequence from the question. Find the ringed point whose position — its across number — is 4, then read its height: that height is the term at position 4.",
    },
    hints: [
      "Find the pair whose FIRST number is 4.",
      "In (position, term), read the second number of that pair.",
      "State that second number as the term.",
    ],
    wrongFeedback:
      "4 is the position, not the term - in the pair (4, 20) the SECOND number is the term.",
  },
  {
    n: 3, type: "mc",
    question: "The points of the graph of an arithmetic sequence:",
    choices: ["Form a curve", "Fit on a straight line", "Are scattered with no pattern", "Form a vertical line"], answer: "Fit on a straight line",
    hints: [
      "What stays constant in an arithmetic sequence, and what does a constant climb look like on a grid?",
      "Equal steps across with equal rises up produce points in a row - straight, not curved.",
      "Choose the option that describes points in one straight row.",
    ],
    wrongFeedback:
      "The constant difference forces an even climb - same rise for each step across - which is exactly a straight line.",
  },
  {
    n: 4, type: "short",
    question: "The points for the sequence 3, 6, 9, 12 are plotted and fit a straight line. Using the pattern, what is the term at position 6?",
    answer: "18",
    visual: {
      kind: "graph",
      xRange: [0, 7], yRange: [0, 20],
      axisLabels: { x: "position", y: "term" },
      lines: [
        { p1: [1, 3], p2: [4, 12], tone: "a" },
      ],
      points: [
        { at: [1, 3] },
        { at: [2, 6] },
        { at: [3, 9] },
        { at: [4, 12] },
      ],
      caption: "The plotted points for 3, 6, 9, 12 fit a straight line. The line continues the pattern past position 4 — extend the terms by +3 to reach position 6.",
    },
    hints: [
      "The line continues the pattern: extend the terms past position 4 (+3 each).",
      "Position 5: 15. Position 6: one more +3.",
      "Add 3 to position 5's term.",
    ],
    wrongFeedback:
      "15 is position 5's term - position 6 needs one more step of +3.",
  },
  {
    n: 5, type: "short",
    question: "A graph shows a tomato plant's height by week, with points (1, 10), (2, 13), (3, 16), (4, 19). (a) How tall is the plant at week 4? (b) How many centimetres does it grow each week?",
    answer: "(a) 19 cm (b) 3 cm per week", accept: ["(a) 19 cm. (b) 3 cm per week.", "19 cm; 3 cm per week", "19; 3"],
    visual: {
      kind: "graph",
      xRange: [0, 5], yRange: [0, 20],
      axisLabels: { x: "week", y: "height (cm)" },
      lines: [
        { p1: [1, 10], p2: [4, 19], tone: "a" },
      ],
      points: [
        { at: [1, 10] },
        { at: [2, 13] },
        { at: [3, 16] },
        { at: [4, 19] },
      ],
      caption: "The tomato plant's graph: across is the week, up is the height in centimetres. Part (a) reads the height of the week-4 point; part (b) is the climb from each point to the next.",
    },
    hints: [
      "Part (a): find the pair with first number 4 and read its second number.",
      "Part (b): subtract neighbouring terms - that difference repeats every week.",
      "Compute 13 - 10 for (b) after answering (a).",
    ],
    wrongFeedback:
      "For (b), the weekly growth is the constant difference of the TERMS (13 - 10), not a number read off a single point.",
  },
  {
    n: 6, type: "mc",
    question: "The sequence 4, 9, 14, 19 is graphed. Which point lies on its graph?",
    choices: ["(3, 9)", "(3, 14)", "(14, 3)", "(2, 4)"], answer: "(3, 14)",
    visual: {
      kind: "graph",
      xRange: [0, 5], yRange: [0, 20],
      axisLabels: { x: "position", y: "term" },
      lines: [
        { p1: [1, 4], p2: [4, 19], tone: "a" },
      ],
      points: [
        { at: [1, 4] },
        { at: [2, 9] },
        { at: [3, 14] },
        { at: [4, 19] },
      ],
      caption: "The graph of 4, 9, 14, 19. A point lies on this graph only if it pairs a position with THAT position's term — test each choice against the plotted points.",
    },
    hints: [
      "The point must be (position, that position's term). Check position 3's term in the sequence.",
      "Position 3 -> 14. Only one option is (3, 14).",
      "Choose it, after confirming C is the same numbers in the forbidden order.",
    ],
    wrongFeedback:
      "A pairs position 3 with position 2's term; C flips the pair; D pairs position 2 with 4, but position 2's term is 9.",
  },
  {
    n: 7, type: "short",
    question: "A graph shows the points (1, 7), (2, 8), (3, 9) of an arithmetic sequence. What is the next point (position 4)?",
    answer: "(4, 10)",
    visual: {
      kind: "graph",
      xRange: [0, 5], yRange: [0, 12],
      axisLabels: { x: "position", y: "term" },
      lines: [
        { p1: [1, 7], p2: [3, 9], tone: "a" },
      ],
      points: [
        { at: [1, 7] },
        { at: [2, 8] },
        { at: [3, 9] },
      ],
      caption: "The three graphed points climb by +1 each step across. The next point continues the line: one more step across, one more +1 up.",
    },
    hints: [
      "Read the terms off the pairs: 7, 8, 9. What is the constant difference?",
      "The next term is 9 + 1, and its position is 4.",
      "Write the pair as (4, next term).",
    ],
    wrongFeedback:
      "(4, 9) repeats the last term - the terms climb by +1, so position 4's term is 10.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rosa graphs the sequence 4, 7, 10, 13 and writes the points (4, 1), (7, 2), (10, 3), (13, 4). Find Rosa's mistake and write the correct points.",
    answer: "(1, 4), (2, 7), (3, 10), (4, 13)", accept: ["Rosa REVERSED every ordered pair - she wrote (term, position) instead of (position, term). Ordered pairs are always (position, term): the correct points are (1, 4), (2, 7), (3, 10), (4, 13)."],
    hints: [
      "In an ordered pair for a sequence graph, which quantity leads - the place or the number in that place?",
      "Rosa's first pair claims position 4 has term 1 - but position 4's term is 13. Rebuild each pair as (position, its term).",
      "Write the four corrected pairs in position order.",
    ],
    wrongFeedback:
      "If your correction still starts with the term, the flip survives - position is the across number and always leads.",
  },
  {
    n: 9, type: "short",
    question: "A graphed sequence has points (1, 6), (2, 12), (3, 18). Does the point (4, 24) belong on the same graph? Answer yes or no, with the reason.",
    answer: "Yes", accept: ["Yes. The terms are 6, 12, 18 (rule 6n, constant difference +6), so position 4's term is 24 - (4, 24) continues the same straight-line pattern.", "Yes - position 4's term is 24"],
    visual: {
      kind: "graph",
      xRange: [0, 5], yRange: [0, 30],
      axisLabels: { x: "position", y: "term" },
      lines: [
        { p1: [1, 6], p2: [3, 18], tone: "a" },
      ],
      points: [
        { at: [1, 6] },
        { at: [2, 12] },
        { at: [3, 18] },
      ],
      caption: "The three given points and their line. The offered point (4, 24) belongs only if it sits exactly where this line's pattern — terms 6, 12, 18, climbing by +6 — continues.",
    },
    hints: [
      "Extract the terms from the given points and find the constant difference.",
      "Extend one step: position 4's term must be 18 + 6.",
      "Compare that value with the 24 in the offered point.",
    ],
    wrongFeedback:
      "Deciding by \"24 looks big\" is not a check - extend the term pattern and compare.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A sequence is graphed with points (1, 9), (2, 14), (3, 19), (4, 24). (a) List the terms. (b) State the constant difference. (c) Find the term at position 8.",
    answer: "(a) 9, 14, 19, 24 (b) +5 (c) 44", accept: ["(a) 9, 14, 19, 24. (b) +5. (c) 44 (extend: position 5 -> 29, 6 -> 34, 7 -> 39, 8 -> 44).", "9, 14, 19, 24; +5; 44"],
    visual: {
      kind: "graph",
      xRange: [0, 5], yRange: [0, 25],
      axisLabels: { x: "position", y: "term" },
      lines: [
        { p1: [1, 9], p2: [4, 24], tone: "a" },
      ],
      points: [
        { at: [1, 9] },
        { at: [2, 14] },
        { at: [3, 19] },
        { at: [4, 24] },
      ],
      caption: "The graphed sequence from the question. Part (a) reads the height of each point, in position order. Part (b) is the climb between neighbouring points — the same climb the straight line makes all the way to position 8.",
    },
    hints: [
      "Terms are the SECOND numbers of the pairs; the difference is found between neighbouring terms.",
      "Extend from position 4 one position at a time, adding the difference, and write each term so no step is skipped.",
      "After position 7's term, add the difference once more for position 8.",
    ],
    wrongFeedback:
      "For (c), 39 is position 7 - count the extension steps from position 4 to position 8 (four steps of +5).",
  },
];
