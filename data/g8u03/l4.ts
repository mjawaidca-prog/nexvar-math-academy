// Lesson G8U03 L4 - transcribed from curriculum/content/G8U03-proportionality.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U03L4_GOAL =
  "I can decide whether a relationship is proportional - from a table by the constant-quotient test, from a graph by the straight-line-through-the-origin test - and I can explain exactly which row or which point breaks a non-proportional relationship.";

export const G8U03L4_VOCAB = [
  { term: "Constant-quotient test", def: "the table test for proportionality: compute y/x for every row; the relationship is proportional only if every quotient is the same number (that number is k)." },
  { term: "Origin", def: "the point (0, 0) where the axes cross. A proportional graph must pass through it, because y = k·x forces y = 0 when x = 0." },
  { term: "Additive pattern", def: "a table where a quantity grows by the same ADDITION each step (+4, +8...). It can look orderly and still not be proportional - growth by adding is not growth by multiplying." },
  { term: "Non-example", def: "a case that fails a definition on purpose, kept around to sharpen the definition: a straight line through (0, 2) is the standard non-example of a proportional graph." },
];

export const G8U03L4_TEACHING = {
  workedExample:
    "Table P: x: 1, 2, 3, 4 → y: 5, 10, 15, 21. Step 1: Run the constant-quotient test: 5/1 = 5, 10/2 = 5, 15/3 = 5, 21/4 = 5.25. Step 2: Three rows agree and the fourth refuses. Verdict: NOT proportional - there is no k, because a constant that fails once is not a constant. Step 3: The repaired table (y: 5, 10, 15, 20) passes every row with k = 5 and the equation y = 5x. One row's difference - 21 vs 20 - is the whole distance between \"proportional\" and \"not.\"",
  selfExplanation: {
    prompt: "The first three rows of Table P agree on k = 5. Why isn't that enough?",
    choices: [
      "Proportionality is a claim about EVERY pair in the relationship; a single pair with a different quotient is a counterexample that kills the claim",
      "Because tables must have five rows to count",
      "Because k must be recalculated from the last row, which overrules the earlier rows",
    ],
    answer: "Proportionality is a claim about EVERY pair in the relationship; a single pair with a different quotient is a counterexample that kills the claim",
  },
  paired: "Table: x: 3, 6, 9 → y: 2, 4, 6. Proportional? If so, find k. -> Proportional: quotients 2/3, 4/6 = 2/3, 6/9 = 2/3 - all equal, so k = 2/3 and y = (2/3)x.",
  faded:
    "\"x: 2, 5, 8 → y: 7, 17.5, 28. Quotients: 7/2 = 3.5, 17.5/5 = ___, 28/8 = 3.5. The relationship is ___________ with k = ___.\" -> 3.5; proportional; 3.5",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["x", "y"],
      columns: [{ top: "1", bottom: "5" }, { top: "2", bottom: "10" }, { top: "3", bottom: "15" }, { top: "4", bottom: "21" }],
      caption:
        "Table P in full: quotients 5, 5, 5 — then 21/4 = 5.25. Three rows agree and the fourth refuses: a constant that fails once is not a constant. Repaired to 20, every row returns k = 5.",
    } satisfies VisualSpec,
    paired: {
      kind: "ratioTable",
      rowLabels: ["x", "y"],
      columns: [{ top: "3", bottom: "2" }, { top: "6", bottom: "4" }, { top: "9", bottom: "6" }],
      caption:
        "Every column the same stretch: 2/3, 4/6, 6/9 all reduce to 2/3. Proportional, with k = 2/3 and y = (2/3)x.",
    } satisfies VisualSpec,
  },
};

export const G8U03L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Table: x: 4, 8, 12 → y: 6, 12, 18. Is the relationship proportional? If yes, give k.",
    answer: "Yes - k = 1.5", accept: ["Yes - quotients 6/4 = 12/8 = 18/12 = 1.5 in every row, so k = 1.5", "Yes, k = 1.5"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["x", "y"],
      columns: [{ top: "4", bottom: "6" }, { top: "8", bottom: "12" }, { top: "12", bottom: "18" }],
      caption:
        "Run the constant-quotient test on all three columns, not just the first — reduce each quotient and compare the stretches.",
    },
    hints: [
      "Run the constant-quotient test row by row - all three, not just the first.",
      "In the table, each column should be the same stretch of the last; compare the stretches 6/4, 12/8, 18/12 after reducing each.",
      "All three reduce to 3/2 = 1.5 - the stretch never changes.",
    ],
    wrongFeedback: "Run all three rows, not just the first: 6/4 = 12/8 = 18/12 = 1.5. Every quotient reduces to the same stretch, so the verdict is yes with k = 1.5 - a verdict without the quotient audit is a guess.",
  },
  {
    n: 2, type: "short",
    question: "Table: x: 2, 3, 4 → y: 8, 12, 15. Is the relationship proportional? Justify.",
    answer: "No - 15/4 = 3.75 ≠ 4", accept: ["No - 8/2 = 4 and 12/3 = 4, but 15/4 = 3.75 ≠ 4. The third row breaks the constant."],
    visual: {
      kind: "ratioTable",
      rowLabels: ["x", "y"],
      columns: [{ top: "2", bottom: "8" }, { top: "3", bottom: "12" }, { top: "4", bottom: "15" }],
      caption:
        "The first two columns agree — the audit is not finished. The third column's quotient is the one on trial.",
    },
    hints: [
      "The first two rows agree - the audit isn't finished. What does row three return?",
      "Two matching quotients can be a coincidence; the test is designed to keep going until a row disagrees or the table ends.",
      "15 ÷ 4 = 3.75, not 4 - no single k serves all three rows.",
    ],
    wrongFeedback: "The first two rows agree at 4, and that is exactly the trap: the third row returns 15/4 = 3.75, not 4. One disagreeing row kills the constant - the answer is No, with 3.75 vs 4 as the evidence.",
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
    wrongFeedback: "Quotients decide every table: the winner runs 3, 3, 3. The +3 additive table is the bait - steady growth is not proportionality - and the other two tables each hide one row that breaks (17/6 and 7/3).",
  },
  {
    n: 4, type: "short",
    question: "A graph shows the points (0, 0), (2, 6), (3, 9), (5, 15). Is the relationship proportional? If yes, give k and the equation.",
    answer: "Yes - k = 3 and the equation is y = 3x", accept: ["Yes - the points lie on a straight line through the origin with quotients 6/2 = 9/3 = 15/5 = 3, so k = 3 and the equation is y = 3x"],
    visual: {
      kind: "graph",
      xRange: [0, 6], yRange: [0, 18], xStep: 1, yStep: 3,
      axisLabels: { x: "x", y: "y" },
      lines: [{ p1: [0, 0], p2: [5, 15], tone: "a" }],
      points: [{ at: [0, 0] }, { at: [2, 6] }, { at: [3, 9] }, { at: [5, 15] }],
      caption:
        "The graphed points from the question: straight? through the origin? Then confirm with quotients — each point's y/x must return the same k, which is also the line's slope.",
    },
    hints: [
      "Two checks for graphs: straight line? through the origin? Then confirm with quotients.",
      "The points climb 3 for every 1 across, starting at (0, 0) - sketch that staircase: it never changes steepness.",
      "All three quotients equal 3, which is both k and the slope; y = 3x names the line.",
    ],
    wrongFeedback: "A proportional graph needs both checks - straight line AND through the origin - then quotients confirm: 6/2 = 9/3 = 15/5 = 3. So k = 3 and the equation names the line: y = 3x.",
  },
  {
    n: 5, type: "short",
    question: "A taxi charges a $3 flag drop plus $2 per kilometre. Fares: 1 km → $5, 2 km → $7, 5 km → $13. Is the fare proportional to the distance? Explain using quotients, and connect your answer to the graph.",
    answer: "No - quotients 5, 3.5, 2.6 are not constant, and the fare line starts at (0, 3), missing the origin", accept: ["No. Quotients: 5/1 = 5, 7/2 = 3.5, 13/5 = 2.6 - not constant, so there is no k. On a graph the fare line would start at (0, 3) - the $3 you pay for travelling zero kilometres - missing the origin, exactly the signature of a fixed charge.", "No - quotients are not constant"],
    visual: {
      kind: "graph",
      xRange: [0, 6], yRange: [0, 15], xStep: 1, yStep: 3,
      axisLabels: { x: "distance (km)", y: "fare ($)" },
      lines: [{ p1: [0, 3], p2: [5, 13], tone: "a" }],
      points: [{ at: [0, 3], label: "(0, $3)" }, { at: [1, 5] }, { at: [2, 7] }, { at: [5, 13] }],
      caption:
        "The fare line starts at (0, $3) — the $3 paid for travelling zero kilometres — and misses the origin. That crossing is the graph's signature of the fixed charge; the falling quotients say the same thing.",
    },
    hints: [
      "Proportionality demands ONE quotient. Compute all three fares per kilometre and compare.",
      "Graph-think: at distance 0 the fare is not 0 - where does the line cross the vertical axis, and what does that crossing mean in dollars?",
      "The quotients fall (5, 3.5, 2.6) because the fixed $3 is being spread thinner - a fixed charge and proportionality cannot coexist.",
    ],
    wrongFeedback: "Compute all three quotients: 5/1 = 5, 7/2 = 3.5, 13/5 = 2.6 - they fall as the fixed $3 spreads thinner, so no single k exists. On the graph that fixed charge is the start at (0, 3): the line misses the origin, so the fare is not proportional.",
  },
  {
    n: 6, type: "short",
    question: "A straight line passes through (0, 0) and (7, 2). Is the relationship it graphs proportional, and if so, what is k?",
    answer: "Yes - k = 2/7", accept: ["Yes - a straight line through the origin is a proportional graph, with k = 2/7 ≈ 0.286", "Yes, k = 2/7"],
    visual: {
      kind: "graph",
      xRange: [0, 8], yRange: [0, 3], xStep: 1, yStep: 1,
      lines: [{ p1: [0, 0], p2: [7, 2], tone: "a" }],
      points: [{ at: [7, 2], label: "(7, 2)" }],
      caption:
        "The line from the question: straight, and through the origin — both graph checks handed to you. k is its slope: the rise from the origin to (7, 2) over the run to it.",
    },
    hints: [
      "Run the two graph checks: straight? origin? Both are handed to you in the wording.",
      "k is the slope of that line: rise from the origin to (7, 2) over the run to it.",
      "Rise 2 over run 7 gives k = 2/7 - a fractional k, exactly like the reciprocal constants of L2.",
    ],
    wrongFeedback: "Both graph checks are handed to you - straight line, through the origin - so it IS proportional, and k is the slope from the origin: rise 2 over run 7, k = 2/7. A fractional k below 1 is normal; flipping it to 7/2 measures the reverse direction.",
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
    wrongFeedback: "Test each option for the origin: three start at (0, 0). The line through (0, 3) and (2, 9) crosses the vertical axis at y = 3 when x = 0 - at zero input the output is not zero, so no constant quotient can exist.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai examines the table x: 1, 2, 3 → y: 4, 8, 12 and says: \"Each y is the previous y plus 4, so it's proportional with k = 4.\" His conclusion happens to be right, but his reason is wrong. (a) Give the correct reason this table IS proportional. (b) Show his 'adding' reason failing on the table x: 1, 2, 3 → y: 5, 9, 14.",
    answer: "(a) Constant quotients 4, 4, 4 (b) Quotients 5, 4.5, 4.67 - not constant, not proportional", accept: ["(a) 4/1 = 8/2 = 12/3 = 4 (b) 5, 4.5, 4.67 - not proportional", "Constant quotients, not constant differences; (b) not proportional"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["x", "y"],
      columns: [{ top: "1", bottom: "4" }, { top: "2", bottom: "8" }, { top: "3", bottom: "12" }],
      caption:
        "Kai's table: it grows by +4 — and so does the second table in the question (5, 9, 14), whose quotients you must also line up. A test that passes both tables cannot tell them apart; the quotient test can.",
    },
    hints: [
      "Two different \"constancies\" are on trial: constant difference vs constant quotient. Compute both tables' quotients.",
      "Table one grows by steady +4 steps, and table two starts the same way (+4, then +5) - an adding story cannot certify either table. The quotient test can: line the quotients up for both tables and compare.",
      "Table one: 4, 4, 4 (pass). Table two: 5, 4.5, 4.67 (fail). A test that passes a non-proportional table is the wrong test.",
    ],
    wrongFeedback: "Adding is the wrong constancy. Proportionality is constant QUOTIENTS: table one returns 4, 4, 4, so it is proportional - but the second table's quotients run 5, 4.5, 4.67, so it is not. A test based on adding cannot tell the two tables apart.",
  },
  {
    n: 9, type: "short",
    question: "Fill in the missing value so the table stays proportional: x: 3, 9, ? → y: 7, 21, 35.",
    answer: "x = 15", accept: ["15 (k = 7/3 from the first column; x = 35 ÷ (7/3) = 35 × (3/7) = 15)", "15"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["x", "y"],
      columns: [{ top: "3", bottom: "7" }, { top: "9", bottom: "21" }, { top: "?", bottom: "35" }],
      highlightCol: 2,
      caption:
        "Extract k from a complete column and audit it on the second — then run the equation backwards into the ? column: x = y ÷ k.",
    },
    hints: [
      "You need k before you can repair a table: extract it from a complete column.",
      "Check k on the second column (21/9 = 7/3 ✓), then run the equation backwards: x = y ÷ k.",
      "k = 7/3, so x = 35 × 3/7 = 15 - and the audit closes: 35/15 = 7/3 ✓.",
    ],
    wrongFeedback: "Extract k from a complete column first: 7/3, audited by 21/9 = 7/3. Then run the relationship backwards for the missing x: x = 35 / (7/3) = 35 x 3/7 = 15. Multiplying by k instead would grow y, not recover x.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A classmate claims the relationship (x, y) = (2, 9), (4, 18), (6, 30) is proportional with k = 4.5. Give a verdict with evidence. If it is not proportional, change ONLY the last y-value to make it proportional with k = 4.5.",
    answer: "Not proportional - 30/6 = 5 ≠ 4.5; change 30 to 27", accept: ["Not proportional: 9/2 = 4.5 and 18/4 = 4.5, but 30/6 = 5 ≠ 4.5. The last pair breaks the constant. Changing 30 to 4.5 × 6 = 27 repairs the table: quotients 4.5, 4.5, 4.5.", "Not proportional; 27"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["x", "y"],
      columns: [{ top: "2", bottom: "9" }, { top: "4", bottom: "18" }, { top: "6", bottom: "30" }],
      caption:
        "The claimed k = 4.5 lives or dies on the pair nobody checked. Audit all three columns; the repair, if one is needed, is forced by the constant itself.",
    },
    hints: [
      "Audit all three pairs - the claim lives or dies on the pair nobody checked.",
      "Two pairs vote for k = 4.5; run the third pair's quotient and compare it against the claim, not against your hopes.",
      "30 ÷ 6 = 5 convicts the table; the repair is forced by the constant itself: y must equal 4.5 × 6 = 27.",
    ],
    wrongFeedback: "Check the pair nobody checked: 30/6 = 5, not 4.5, so the claim fails and the table is not proportional as written. Repair only the last value with the claimed constant: 4.5 x 6 = 27.",
  },
];
