// Lesson G8U03 L4 - transcribed from curriculum/content/G8U03-proportionality.md
import type { PracticeItem } from "../u04";

export const G8U03L4_GOAL =
  "I can decide whether a relationship is proportional - from a table by the constant-quotient test, from a graph by the straight-line-through-the-origin test - and I can explain exactly which row or which point breaks a non-proportional relationship.";

export const G8U03L4_VOCAB = [
  { term: "Constant-quotient test", def: "the table test for proportionality: compute y/x for every row; the relationship is proportional only if every quotient is the same number (that number is k)." },
  { term: "Origin", def: "the point (0, 0) where the axes cross. A proportional graph must pass through it, because y = k·x forces y = 0 when x = 0." },
  { term: "Additive pattern", def: "a table where a quantity grows by the same ADDITION each step (+4, +8...). It can look orderly and still not be proportional - growth by adding is not growth by multiplying." },
  { term: "Non-example", def: "a case that fails a definition on purpose, kept around to sharpen the definition: a straight line through (0, 3) is the standard non-example of a proportional graph." },
];

export const G8U03L4_TEACHING = {
  workedExample:
    "Table P: x: 1, 2, 3, 4 → y: 5, 10, 15, 21. Step 1: Run the constant-quotient test: 5/1 = 5, 10/2 = 5, 15/3 = 5, 21/4 = 5.25. Step 2: Three rows agree and the fourth refuses. Verdict: NOT proportional - there is no k, because a constant that fails once is not a constant. Step 3: The repaired table (y: 5, 10, 15, 20) passes every row with k = 5 and the equation y = 5x. One row's difference - 21 vs 20 - is the whole distance between \"proportional\" and \"not.\"",
  selfExplanation: {
    prompt: "The first three rows of Table P agree on k = 5. Why isn't that enough?",
    choices: [
      "Proportionality is a claim about EVERY pair in the relationship; a single pair with a different quotient is a counterexample that kills the claim",
      "Because tables must have five rows to count",
    ],
    answer: "Proportionality is a claim about EVERY pair in the relationship; a single pair with a different quotient is a counterexample that kills the claim",
  },
  paired: "Table: x: 3, 6, 9 → y: 2, 4, 6. Proportional? If so, find k. -> Proportional: quotients 2/3, 4/6 = 2/3, 6/9 = 2/3 - all equal, so k = 2/3 and y = (2/3)x.",
  faded:
    "\"x: 2, 5, 8 → y: 7, 17.5, 28. Quotients: 7/2 = 3.5, 17.5/5 = ___, 28/8 = 3.5. The relationship is ___________ with k = ___.\" -> 3.5; proportional; 3.5",
};

export const G8U03L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Table: x: 4, 8, 12 → y: 6, 12, 18. Is the relationship proportional? If yes, give k.",
    answer: "Yes - k = 1.5", accept: ["Yes - quotients 6/4 = 12/8 = 18/12 = 1.5 in every row, so k = 1.5", "Yes, k = 1.5"],
    hints: [
      "Run the constant-quotient test row by row - all three, not just the first.",
      "In the table, each column should be the same stretch of the last; compare the stretches 6/4, 12/8, 18/12 after reducing each.",
      "All three reduce to 3/2 = 1.5 - the stretch never changes.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Table: x: 2, 3, 4 → y: 8, 12, 15. Is the relationship proportional? Justify.",
    answer: "No - 15/4 = 3.75 ≠ 4", accept: ["No - 8/2 = 4 and 12/3 = 4, but 15/4 = 3.75 ≠ 4. The third row breaks the constant.", "No"],
    hints: [
      "The first two rows agree - the audit isn't finished. What does row three return?",
      "Two matching quotients can be a coincidence; the test is designed to keep going until a row disagrees or the table ends.",
      "15 ÷ 4 = 3.75, not 4 - no single k serves all three rows.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which table shows a proportional relationship?",
    choices: ["(1, 4), (2, 7), (3, 10)", "(2, 6), (4, 12), (5, 15)", "(3, 9), (6, 17), (9, 27)", "(1, 2), (2, 4), (3, 7)"], answer: "(2, 6), (4, 12), (5, 15)",
    hints: [
      "Compute every quotient in every table - the winner passes all rows.",
      "Watch for the traps: the first grows by +3 (additive), the third has one row off (17/6 ≈ 2.83), the fourth's last row breaks (7/3 ≈ 2.33).",
      "The second table's quotients are 3, 3, 3 - the only table whose stretch never changes.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A graph shows the points (0, 0), (2, 6), (3, 9), (5, 15). Is the relationship proportional? If yes, give k and the equation.",
    answer: "Yes - k = 3 and the equation is y = 3x", accept: ["Yes - the points lie on a straight line through the origin with quotients 6/2 = 9/3 = 15/5 = 3, so k = 3 and the equation is y = 3x"],
    hints: [
      "Two checks for graphs: straight line? through the origin? Then confirm with quotients.",
      "The points climb 3 for every 1 across, starting at (0, 0) - sketch that staircase: it never changes steepness.",
      "All three quotients equal 3, which is both k and the slope; y = 3x names the line.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A taxi charges a $3 flag drop plus $2 per kilometre. Fares: 1 km → $5, 2 km → $7, 5 km → $13. Is the fare proportional to the distance? Explain using quotients, and connect your answer to the graph.",
    answer: "No", accept: ["No. Quotients: 5/1 = 5, 7/2 = 3.5, 13/5 = 2.6 - not constant, so there is no k. On a graph the fare line would start at (0, 3) - the $3 you pay for travelling zero kilometres - missing the origin, exactly the signature of a fixed charge.", "No - quotients are not constant"],
    hints: [
      "Proportionality demands ONE quotient. Compute all three fares per kilometre and compare.",
      "Graph-think: at distance 0 the fare is not 0 - where does the line cross the vertical axis, and what does that crossing mean in dollars?",
      "The quotients fall (5, 3.5, 2.6) because the fixed $3 is being spread thinner - a fixed charge and proportionality cannot coexist.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A straight line passes through (0, 0) and (7, 2). Is the relationship it graphs proportional, and if so, what is k?",
    answer: "Yes - k = 2/7", accept: ["Yes - a straight line through the origin is a proportional graph, with k = 2/7 ≈ 0.286", "Yes, k = 2/7"],
    hints: [
      "Run the two graph checks: straight? origin? Both are handed to you in the wording.",
      "k is the slope of that line: rise from the origin to (7, 2) over the run to it.",
      "Rise 2 over run 7 gives k = 2/7 - a fractional k, exactly like the reciprocal constants of L2.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "Which graph does NOT show a proportional relationship?",
    choices: ["A straight line through (0, 0) and (2, 8)", "A straight line through (0, 3) and (2, 9)", "A straight line through (0, 0) and (5, 5)", "The points (0, 0), (1, 4), (2, 8), (3, 12)"], answer: "A straight line through (0, 3) and (2, 9)",
    hints: [
      "Apply both tests to each option: straight? through (0, 0)?",
      "Three options start at the origin (the point list's quotients are 4, 4, 4). One option's line crosses the vertical axis ABOVE the origin.",
      "The line through (0, 3) crosses at (0, 3): at x = 0, y = 3 ≠ 0, so no constant quotient exists - it is the non-example.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai examines the table x: 1, 2, 3 → y: 4, 8, 12 and says: \"Each y is the previous y plus 4, so it's proportional with k = 4.\" His conclusion happens to be right, but his reason is wrong. (a) Give the correct reason this table IS proportional. (b) Show his 'adding' reason failing on the table x: 1, 2, 3 → y: 5, 9, 13.",
    answer: "(a) The quotients are constant: 4/1 = 8/2 = 12/3 = 4 (b) The second table's quotients are 5, 4.5, ≈ 4.33 - not constant, so it is NOT proportional", accept: ["(a) The quotients are constant: 4/1 = 8/2 = 12/3 = 4. THAT is why it is proportional, with k = 4 - constant QUOTIENT, not constant difference. (b) In the second table y also grows by +4 each step, but the quotients are 5, 9/2 = 4.5, 13/3 ≈ 4.33 - not constant, so that table is NOT proportional. Constant differences describe additive patterns; proportionality is multiplicative."],
    hints: [
      "Two different \"constancies\" are on trial: constant difference vs constant quotient. Compute both tables' quotients.",
      "Both tables grow by +4s - so the +4 test cannot tell them apart. The quotient test can: line the quotients up for both tables and compare.",
      "Table one: 4, 4, 4 (pass). Table two: 5, 4.5, 4.33 (fail). A test that passes a non-proportional table is the wrong test.",
    ],
  },
  {
    n: 9, type: "short",
    question: "Fill in the missing value so the table stays proportional: x: 3, 9, ? → y: 7, 21, 35.",
    answer: "x = 15", accept: ["15 (k = 7/3 from the first column; x = 35 ÷ (7/3) = 35 × (3/7) = 15)", "15"],
    hints: [
      "You need k before you can repair a table: extract it from a complete column.",
      "Check k on the second column (21/9 = 7/3 ✓), then run the equation backwards: x = y ÷ k.",
      "k = 7/3, so x = 35 × 3/7 = 15 - and the audit closes: 35/15 = 7/3 ✓.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A classmate claims the relationship (x, y) = (2, 9), (4, 18), (6, 30) is proportional with k = 4.5. Give a verdict with evidence. If it is not proportional, change ONLY the last y-value to make it proportional with k = 4.5.",
    answer: "Not proportional - 30/6 = 5 ≠ 4.5; change 30 to 27", accept: ["Not proportional: 9/2 = 4.5 and 18/4 = 4.5, but 30/6 = 5 ≠ 4.5. The last pair breaks the constant. Changing 30 to 4.5 × 6 = 27 repairs the table: quotients 4.5, 4.5, 4.5."],
    hints: [
      "Audit all three pairs - the claim lives or dies on the pair nobody checked.",
      "Two pairs vote for k = 4.5; run the third pair's quotient and compare it against the claim, not against your hopes.",
      "30 ÷ 6 = 5 convicts the table; the repair is forced by the constant itself: y must equal 4.5 × 6 = 27.",
    ],
  },
];
