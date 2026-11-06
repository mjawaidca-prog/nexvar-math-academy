// Lesson C10U08 L5 - transcribed from curriculum/content/C10U08-systems.md
import type { PracticeItem } from "../u04";
import type { C10U08LessonData } from "./index";

export const C10U08L5_GOAL =
  "I can model a real situation as a system of two equations and state what the solution means in that situation.";

export const C10U08L5_VOCAB = [
  { term: "Model", def: "a system of equations that represents a situation; the equations are the situation, translated." },
  { term: "Let statement", def: "the sentence that declares what each variable stands for, with units: \"Let v = the number of visits.\"" },
  { term: "Break-even point", def: "the solution of a cost-comparison system: the usage level where two options cost exactly the same." },
  { term: "Restriction", def: "a limit the context places on a variable (e.g. gigabytes >= 0, tickets are whole numbers); a mathematical solution outside the restriction is not an answer to the problem." },
];

export const C10U08L5_TEACHING: C10U08LessonData["teaching"] = {
  workedExample:
    "Two gyms, with C the total cost in dollars for v visits: Gym A: C = 30 + 8v (a $30 sign-up fee, then $8 per visit). Gym B: C = 10v + 10 (a $10 sign-up fee, then $10 per visit). Step 1: Both equations are already solved for C, so set them equal: 30 + 8v = 10v + 10. Step 2: Solve: 20 = 2v, so v = 10; then C = 30 + 8(10) = 110. Check: 10(10) + 10 = 110 ✓. Step 3: INTERPRET. At 10 visits the gyms cost the same, $110. Under 10 visits, Gym B is cheaper (lower fee); over 10 visits, Gym A is cheaper (lower per-visit rate). The coordinates are not the answer - the recommendation is.",
  selfExplanation: {
    prompt: "Why is reporting just '(10, 110)' an incomplete answer to the gym problem?",
    choices: [
      "Because the problem asks for a decision - the point only matters once you say what each coordinate means and which gym wins on each side of it",
      "Because the coordinates are the answer, and the question only asked for the point",
      "Because a solution must be reported with no units attached",
    ],
    answer: "Because the problem asks for a decision - the point only matters once you say what each coordinate means and which gym wins on each side of it",
  },
  paired:
    "Two phone plans: Plan P: C = 25 + 3g; Plan Q: C = 15 + 5g, where g is gigabytes of data. Find the break-even point and interpret it. -> 25 + 3g = 15 + 5g -> 10 = 2g -> g = 5; C = 25 + 3(5) = 40. Break-even (5, 40): at 5 GB both plans cost $40; below 5 GB, Plan Q (lower fee) is cheaper; above 5 GB, Plan P (lower per-GB rate) is cheaper. Check: 25 + 15 = 40 ✓ and 15 + 25 = 40 ✓",
  faded:
    "\"Taxi X: C = 4 + 2.5d; Taxi Y: C = 2 + 3d (d in km). Setting them equal: 4 + 2.5d = 2 + 3d gives 2 = ___d, so the trips tie at d = ___ km, costing $___.\" -> 0.5; 4; 14",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 12],
      yRange: [0, 120],
      yStep: 20,
      axisLabels: { x: "visits", y: "cost ($)" },
      lines: [
        { p1: [0, 30], p2: [10, 110], tone: "a", label: "C = 30 + 8v" },
        { p1: [0, 10], p2: [10, 110], tone: "b", label: "C = 10v + 10" },
      ],
      points: [{ at: [10, 110], label: "(10, 110)", tone: "result", ring: true }],
      caption:
        "Break-even at 10 visits, $110: before it the pay-per-visit gym is cheaper, after it the membership wins.",
    },
    paired: {
      kind: "graph",
      xRange: [0, 8],
      yRange: [0, 50],
      axisLabels: { x: "data (GB)", y: "cost ($)" },
      lines: [
        { p1: [0, 25], p2: [8, 49], tone: "a", label: "C = 25 + 3g" },
        { p1: [0, 15], p2: [8, 55], tone: "b", label: "C = 15 + 5g" },
      ],
      points: [{ at: [5, 40], label: "(5, 40)", tone: "result", ring: true }],
      caption: "The plans cost the same — $40 — at exactly 5 GB of data.",
    },
  },
};

export const C10U08L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two internet plans: Plan A: C = 40 + 4g dollars for g gigabytes; Plan B: C = 64 + 2g. Find the break-even point and state what it means for a customer choosing between the plans.",
    answer: "(12, 88)",
    accept: ["(12, 88) - at 12 GB both cost $88", "(12, 88)"],
    hints: [
      "Both models are solved for C - the break-even is where the two expressions are equal.",
      "Set 40 + 4g equal to 64 + 2g and collect the g terms on one side.",
      "2g = 24 gives g = 12; the shared cost is 40 + 4(12) = $88.",
    ],
    wrongFeedback:
      "Set the two cost expressions equal - that is the break-even condition: 40 + 4g = 64 + 2g gives 2g = 24, so g = 12 and the shared cost is $88: (12, 88).",
    visual: {
      kind: "graph",
      xRange: [0, 16],
      yRange: [0, 120],
      axisLabels: { x: "data (GB)", y: "cost ($)" },
      lines: [
        { p1: [0, 40], p2: [16, 104], tone: "a", label: "C = 40 + 4g" },
        { p1: [0, 64], p2: [16, 96], tone: "b", label: "C = 64 + 2g" },
      ],
      points: [{ at: [12, 88], label: "(12, 88)", tone: "result", ring: true }],
      caption: "Break-even: 12 units, $88.",
    },
  },
  {
    n: 2, type: "mc",
    question: "For the system y = 3x - 2 and 2x + y = 13, the most efficient method - and the solution - is:",
    choices: [
      "Substitution, because one equation is already solved for y - solution (3, 7)",
      "Elimination, because the y-coefficients are opposites - solution (3, 7)",
      "Graphing, because a graph is always exact - solution (3, 7)",
    ],
    answer: "Substitution, because one equation is already solved for y - solution (3, 7)",
    hints: [
      "Method choice reads the system's SHAPE: is a variable isolated? Are coefficients opposite? Neither?",
      "y is sitting isolated in the first equation - that is a substitution invitation. (Elimination is wrong here: the y-coefficients are +1 and +1, not opposites. Graphing would work, but substitution finishes this system in one line.)",
      "Substituting: 2x + (3x - 2) = 13 gives 5x = 15, so x = 3; then y = 3(3) - 2 = 7.",
    ],
    wrongFeedback:
      "Read the system's shape: y is already isolated, which makes substitution the one-line method - and the solution is (3, 7), not (7, 3): coordinates are (x, y) in that order.",
  },
  {
    n: 3, type: "short",
    question: "A bakery sells muffins for $3 and cookies for $2. One morning it sells 50 items for a total of $126. Model the situation as a system (with a let statement) and solve it.",
    answer: "26 muffins and 24 cookies",
    accept: ["26 muffins and 24 cookies", "m = 26, c = 24"],
    hints: [
      "Two unknowns, two facts: how many items, and how much money. Write one equation per fact.",
      "Elimination fits: scale the count equation so the c-terms oppose the money equation's 2c.",
      "Scaling m + c = 50 by -2 and adding gives m = 126 - 100 = 26; then c = 50 - 26 = 24.",
    ],
    wrongFeedback:
      "Two facts, two equations: m + c = 50 and 3m + 2c = 126. Scaling the count equation by -2 and adding gives m = 26, so c = 24 - 26 muffins and 24 cookies.",
  },
  {
    n: 4, type: "short",
    question: "Solve x = y + 4 and 2x - y = 11 with the method the system's shape invites, and verify.",
    answer: "(7, 3)",
    accept: ["(7, 3)", "x = 7, y = 3"],
    hints: [
      "The first equation is a substitution gift - use it rather than rearranging anything.",
      "Replace x with (y + 4) in the second equation: 2(y + 4) - y = 11. Expand the bracket.",
      "y + 8 = 11 gives y = 3; then x = y + 4 = 7.",
    ],
    wrongFeedback:
      "x is already isolated - substitute it directly: 2(y + 4) - y = 11 gives y = 3; then x = 3 + 4 = 7. The solution is (7, 3).",
  },
  {
    n: 5, type: "short",
    question: "Printer 1 costs $120 to buy plus $0.05 per page: C = 120 + 0.05p. Printer 2 costs $60 plus $0.09 per page: C = 60 + 0.09p. At how many pages do the total costs tie, and what does the tie mean for someone printing more than that?",
    answer: "(1500, 195)",
    accept: ["(1500, 195) - tie at 1500 pages, $195", "(1500, 195)"],
    hints: [
      "\"Tie\" means equal total cost - set the two C expressions equal.",
      "Collect the p terms: 0.05p on one side, 0.09p on the other; the constants differ by 60.",
      "60 = 0.04p gives p = 1500 pages; the tied cost is 120 + 0.05(1500) = $195.",
    ],
    wrongFeedback:
      "Collect the page terms carefully: 120 - 60 = 0.09p - 0.05p, so 60 = 0.04p and p = 1500 pages; the tied cost is $195.",
    visual: {
      kind: "graph",
      xRange: [0, 2000],
      xStep: 500,
      yRange: [0, 200],
      yStep: 50,
      axisLabels: { x: "pages", y: "cost ($)" },
      lines: [
        { p1: [0, 120], p2: [2000, 220], tone: "a", label: "C = 120 + 0.05p" },
        { p1: [0, 60], p2: [2000, 240], tone: "b", label: "C = 60 + 0.09p" },
      ],
      points: [{ at: [1500, 195], label: "(1500, 195)", tone: "result", ring: true }],
      caption: "At 1,500 pages both printers have cost $195 all-in.",
    },
  },
  {
    n: 6, type: "short",
    question: "Solve 2x + 3y = 21 and 2x - 3y = 3 with the method the system's shape invites, and verify.",
    answer: "(6, 3)",
    accept: ["(6, 3)", "x = 6, y = 3"],
    hints: [
      "Scan the columns before solving: one column is already dressed for cancellation.",
      "+3y and -3y cancel on addition - no scaling, no isolating. Add the equations.",
      "4x = 24 gives x = 6; then 12 + 3y = 21 gives y = 3.",
    ],
    wrongFeedback:
      "The y-coefficients +3 and -3 are opposites - add: 4x = 24, so x = 6; then 12 + 3y = 21 gives y = 3.",
  },
  {
    n: 7, type: "short",
    question: "Service S charges a flat $14 per month: C = 14. Service T charges $8 per month plus $1.50 per movie: C = 8 + 1.5m. Treating these as a system, at how many movies do the services cost the same, and what is that cost?",
    answer: "(4, 14)",
    accept: ["(4, 14) - 4 movies, $14", "(4, 14)"],
    hints: [
      "One model is a constant - its graph is a horizontal line, and the system still solves the same way: where does the other model reach 14?",
      "Set 8 + 1.5m equal to 14 and undo: subtract 8 first.",
      "1.5m = 6 gives m = 4 movies; the shared cost is $14.",
    ],
    wrongFeedback:
      "Set the movie model equal to the flat fee: 8 + 1.5m = 14 gives 1.5m = 6, so m = 4 movies, at a cost of $14: (4, 14).",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Two data plans: Plan A: C = 5g + 55; Plan B: C = 2g + 46, for g gigabytes. Jae solves and reports a break-even at g = -3 - but gigabytes cannot be negative (g >= 0). For a real customer, which plan is cheaper?",
    answer: "Plan B is always cheaper",
    accept: ["g = -3 violates g >= 0; Plan B is always cheaper", "The plans never break even - Plan B is always cheaper", "Plan B is always cheaper", "g = -3 is impossible; Plan B is always cheaper"],
    hints: [
      "Verify Jae's algebra first - is (-3, 40) really on both lines? (5(-3) + 55 = 40 ✓ and 2(-3) + 46 = 40 ✓.) So the error is not in the solving. Where else can it live?",
      "Look at the first coordinate: g = -3. What does g count, and can it be negative?",
      "With g >= 0, the crossing never happens in the real situation; compare the plans at g = 0 ($46 vs $55) and compare their rates ($2 vs $5) - Plan B is cheaper now and never falls behind.",
    ],
    wrongFeedback:
      "The algebra is right and the conclusion is still wrong: g counts gigabytes, so g = -3 is outside the problem. At g = 0 Plan B is already cheaper ($46 < $55), and its per-GB rate is lower too - Plan B always wins.",
    visual: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 110],
      axisLabels: { x: "data (GB)", y: "cost ($)" },
      lines: [
        { p1: [0, 55], p2: [10, 105], tone: "a", label: "C = 5g + 55" },
        { p1: [0, 46], p2: [10, 66], tone: "b", label: "C = 2g + 46" },
      ],
      caption:
        "The lines would cross at g = −3 — outside the window, because a negative number of gigabytes cannot happen. For every g ≥ 0, one plan stays cheaper.",
    },
  },
  {
    n: 9, type: "short",
    question: "A jar holds 25 coins, all quarters and dimes, worth $4.60 in total. Model the jar as a system and solve it.",
    answer: "14 quarters and 11 dimes",
    accept: ["14 quarters and 11 dimes", "q = 14, d = 11"],
    hints: [
      "Decimals in a system are legal but clumsy - clearing them (x100 on the money equation) is a scaling move, and scaling is always legal.",
      "After clearing and simplifying, eliminate d: scale the count equation so its d-term opposes +2d.",
      "The elimination leaves 3q = 42, so q = 14 quarters; then d = 25 - 14 = 11.",
    ],
    wrongFeedback:
      "Clear the decimals first (money equation x100, then simplify): 5q + 2d = 92 against q + d = 25 scaled by -2 leaves 3q = 42 - 14 quarters and 11 dimes.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A theatre sells adult tickets for $14 and child tickets for $9. For one show, 200 tickets were sold and the revenue was $2205. How many of each were sold?",
    answer: "81 adult tickets and 119 child tickets",
    accept: ["81 adult tickets and 119 child tickets", "a = 81, c = 119"],
    hints: [
      "Two facts (how many tickets; how much money) become two equations. Decide the method by the system's shape: nothing is isolated, but one equation has all-1 coefficients - a scaling invitation.",
      "Scale a + c = 200 by -9 so the c-terms cancel against 9c; add the equations.",
      "5a = 2205 - 1800 = 405, so a = 81 adult tickets; then c = 200 - 81 = 119.",
    ],
    wrongFeedback:
      "Scale the count equation by -9 so the c-terms cancel against 9c: 5a = 2205 - 1800 = 405, so a = 81 adult tickets and c = 200 - 81 = 119 child tickets.",
  },
];
