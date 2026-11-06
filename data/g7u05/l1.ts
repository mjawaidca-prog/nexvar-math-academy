// Lesson G7U05 L1 - transcribed from curriculum/content/G7U05-L1-patterns-to-linear-relations.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U05L1_GOAL =
  "I can describe a pattern in words and as a linear relation - and use the relation to find any term, not just the next one.";

export const G7U05L1_VOCAB = [
  { term: "Pattern rule", def: "a description of how to get each term of a pattern from the one before (e.g. \"start at 4, add 3\")." },
  { term: "Linear relation", def: "a rule that connects two quantities so that when one grows by equal steps, the other grows by equal steps too; written with a variable, e.g. t = 3n + 1." },
  { term: "Variable", def: "a letter that stands for a changing number (n = the figure number)." },
  { term: "Term number / term value", def: "the position of a term (1st, 2nd, 3rd...) is the term number; the term itself (4, 7, 10...) is the term value." },
];

export const G7U05L1_TEACHING = {
  workedExample:
    "Squares in a row, built from matchsticks. Figure 1 uses 4 sticks, Figure 2 uses 7, Figure 3 uses 10. Step 1: Look at the GROWTH: 4 -> 7 -> 10. Each new square adds exactly 3 sticks, because the new square shares one side with the square before it. Step 2: Growth of 3 means the term number is multiplied by 3: 3n. Step 3: Test it: 3(1) = 3, but Figure 1 has 4 sticks. There is 1 extra stick - the very first side that starts the row. So the relation is t = 3n + 1. Step 4: Check all three figures: 3(1) + 1 = 4, 3(2) + 1 = 7, 3(3) + 1 = 10. Table: term numbers 1, 2, 3 across the top; values 4, 7, 10 below them - the values climb by 3 every column, and the graph of these points (later in this unit) will be a straight line. That is what \"linear\" means. Say it plainly: a pattern rule tells you how to get the NEXT term. A linear relation tells you how to get ANY term directly from its term number.",
  selfExplanation: {
    prompt: "In t = 3n + 1, why is there a +1?",
    choices: [
      "Each square adds 3 sticks, and there is 1 extra stick that starts the row",
      "Because the first figure has 1 square",
      "Because n starts at 1, so every linear relation needs a +1",
    ],
    answer: "Each square adds 3 sticks, and there is 1 extra stick that starts the row",
  },
  paired: "Dots in rows: Figure 1 has 5 dots, Figure 2 has 9, Figure 3 has 13. Write the relation. -> d = 4n + 1 (growth is 4, and 4(1) = 4 needs +1 more; check: 4(3) + 1 = 13)",
  faded:
    "\"A pattern has values 6, 11, 16 for term numbers 1, 2, 3. Growth is 5, so the relation is v = 5n + ___\" -> 1 (5(1) + 1 = 6)",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["Figure", "Sticks"],
      columns: [{ top: "1", bottom: "4" }, { top: "2", bottom: "7" }, { top: "3", bottom: "10" }],
      caption:
      "The matchstick squares poured into a table: figure numbers across the top, stick counts below. The values climb by 3 every column — growth 3 gives 3n, and the extra starting stick gives t = 3n + 1.",
    } satisfies VisualSpec,
    paired: {
      kind: "ratioTable",
      rowLabels: ["Figure", "Dots"],
      columns: [{ top: "1", bottom: "5" }, { top: "2", bottom: "9" }, { top: "3", bottom: "13" }],
      caption:
      "Figure numbers 1, 2, 3 with dot counts 5, 9, 13. The counts climb by 4, and 4(1) needs +1 more: d = 4n + 1.",
    } satisfies VisualSpec,
  },
};

export const G7U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Triangles in a row are built from matchsticks: Figure 1 uses 3 sticks, Figure 2 uses 5, Figure 3 uses 7. How many sticks does Figure 4 use?",
    answer: "9",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Figure", "Sticks"],
      columns: [{ top: "1", bottom: "3" }, { top: "2", bottom: "5" }, { top: "3", bottom: "7" }, { top: "4", bottom: "?" }],
      highlightCol: 3,
      caption:
      "The triangle pattern as a table: 3, 5, 7 sticks. Each figure adds the same number of sticks — carry that growth one more column into the ?.",
    },
    hints: [
      "By how much does the stick count grow from figure to figure?",
      "3, 5, 7 - each figure adds 2 sticks. Continue the pattern one more step.",
      "7 + 2 = 9.",
    ],
    wrongFeedback:
      "Count the growth: 3, 5, 7 climbs by 2 each figure, so Figure 4 is 7 + 2 = 9 sticks.",
  },
  {
    n: 2, type: "short",
    question: "For the same triangle pattern (3, 5, 7 for Figures 1, 2, 3), write the linear relation for sticks m and figure number n.",
    answer: "m = 2n + 1", accept: ["m=2n+1", "m = 2n+1", "m= 2n + 1"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Figure", "Sticks"],
      columns: [{ top: "1", bottom: "3" }, { top: "2", bottom: "5" }, { top: "3", bottom: "7" }],
      caption:
      "The same givens, 3, 5, 7, in table form. The growth between columns becomes the multiplier of n; test your relation against every column, starting with Figure 1.",
    },
    hints: [
      "The growth is 2 - which part of the relation does growth control?",
      "Start with 2n, then test n = 1: 2(1) = 2, but Figure 1 has 3. What must be added?",
      "m = 2n + 1. Check: 2(3) + 1 = 7.",
    ],
    wrongFeedback:
      "The growth is 2, so the relation starts 2n. Test n = 1: 2(1) = 2, but Figure 1 has 3 sticks - one more is needed: m = 2n + 1.",
  },
  {
    n: 3, type: "mc",
    question: "What is the next term of the pattern 2, 7, 12, 17, ...?",
    choices: ["20", "22", "24", "19"], answer: "22",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Position", "Term"],
      columns: [{ top: "1", bottom: "2" }, { top: "2", bottom: "7" }, { top: "3", bottom: "12" }, { top: "4", bottom: "17" }, { top: "5", bottom: "?" }],
      highlightCol: 4,
      caption:
      "The pattern 2, 7, 12, 17 as a table. Find the growth between neighbouring terms, then extend it one column into the ? at position 5.",
    },
    hints: [
      "Find the growth: subtract consecutive terms.",
      "7 - 2 = 5, 12 - 7 = 5 - the pattern adds 5 each time.",
      "17 + 5 = 22.",
    ],
    wrongFeedback:
      "Find the growth first: 7 - 2 = 5, and every step adds 5. The next term is 17 + 5 = 22.",
  },
  {
    n: 4, type: "short",
    question: "A savings jar holds $10 in Week 0, $15 in Week 1, $20 in Week 2. How much is in the jar in Week 5?",
    answer: "$35", accept: ["35", "35 dollars"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Week", "Amount ($)"],
      columns: [{ top: "0", bottom: "10" }, { top: "1", bottom: "15" }, { top: "2", bottom: "20" }, { top: "5", bottom: "?" }],
      highlightCol: 3,
      caption:
      "The jar's totals: Week 0 already holds $10, and each week adds the same amount. The ? column jumps straight to Week 5 — extend the weekly growth, do not count week by week from Week 2.",
    },
    hints: [
      "How much is added each week?",
      "The jar grows by $5 a week: A = 5w + 10.",
      "A = 5(5) + 10 = 35 dollars.",
    ],
    wrongFeedback:
      "The jar grows by $5 a week from a $10 start: A = 5w + 10. Week 5: 5(5) + 10 = $35.",
  },
  {
    n: 5, type: "short",
    question: "A plumber charges a $40 call-out fee plus $25 for each hour of work. Write a linear relation for the total cost C after h hours.",
    answer: "C = 25h + 40", accept: ["C=25h+40", "C = 25h+40", "C = 40 + 25h"],
    hints: [
      "Which charge is paid once, and which charge grows with hours?",
      "The growing part is 25 x h; the once-only fee is the constant.",
      "C = 25h + 40.",
    ],
    wrongFeedback:
      "The number multiplied by the variable must be the amount that repeats - the per-hour charge. The once-only fee stands alone.",
  },
  {
    n: 6, type: "mc",
    question: "A pattern starts at 3 and adds 4 each time: 3, 7, 11, ... Which relation gives the value v of term n?",
    choices: ["v = 4n - 1", "v = 3n + 4", "v = 4n + 3", "v = 3n"], answer: "v = 4n - 1",
    hints: [
      "Growth is 4, so in a correct relation n is multiplied by 4. That rules out B and D at once.",
      "Test the survivors at n = 1, where the value must be 3: A gives 4(1) - 1 = 3; C gives 4(1) + 3 = 7.",
      "Only A works - and it keeps working: 4(2) - 1 = 7, 4(3) - 1 = 11.",
    ],
    wrongFeedback:
      "Growth is 4, so n is multiplied by 4 - that rules out the 3n choices. Then test n = 1: the value must be 3, and only v = 4n - 1 gives 3.",
  },
  {
    n: 7, type: "short",
    question: "A dot pattern has 6 dots in Figure 1, 10 in Figure 2, 14 in Figure 3. How many dots are in Figure 10?",
    answer: "42",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Figure", "Dots"],
      columns: [{ top: "1", bottom: "6" }, { top: "2", bottom: "10" }, { top: "3", bottom: "14" }, { top: "10", bottom: "?" }],
      highlightCol: 3,
      caption:
      "The dot pattern's first three figures, 6, 10, 14. Figure 10 is too far to draw — the relation hidden in these columns jumps straight to the ? column.",
    },
    hints: [
      "Find the growth from Figure 1 to Figure 3 first - then build the relation instead of drawing.",
      "Growth is 4, so the relation starts 4n; test n = 1: 4(1) = 4, but Figure 1 has 6 dots, so the relation is d = 4n + 2.",
      "d = 4(10) + 2 = 42.",
    ],
    wrongFeedback:
      "Build the relation before substituting: growth 4 gives 4n, and testing n = 1 shows 2 more dots are needed, so d = 4n + 2. Figure 10: 4(10) + 2 = 42.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam looks at the matchstick squares (Figure 1: 4 sticks, Figure 2: 7, Figure 3: 10) and writes t = 3n. He says Figure 4 will use 12 sticks. Find Sam's mistake and give the correct relation and the correct count for Figure 4.",
    answer: "t = 3n + 1, 13 sticks",
    accept: ["t = 3n + 1; Figure 4 uses 13 sticks", "t = 3n + 1, 13", "Sam used only the growth - his relation fails at Figure 1: 3(1) = 3, but Figure 1 has 4 sticks. Correct relation: t = 3n + 1, so Figure 4 uses 13 sticks"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Figure", "Sticks"],
      columns: [{ top: "1", bottom: "4" }, { top: "2", bottom: "7" }, { top: "3", bottom: "10" }, { top: "4", bottom: "?" }],
      highlightCol: 3,
      caption:
      "The matchstick squares as a table: 4, 7, 10. Test Sam's t = 3n against these columns — it misses every one by the same amount. The ? column is Figure 4, found from the corrected relation.",
    },
    hints: [
      "Before trusting a relation, what should you test it against?",
      "Test t = 3n at n = 1, 2, 3 and compare with 4, 7, 10 - every value is 1 too small.",
      "Add the missing constant: t = 3n + 1; Figure 4: 13 sticks.",
    ],
    wrongFeedback:
      "Your relation has the growth but not the start. Test it at term 1: if it doesn't give the first value, a constant is missing.",
  },
  {
    n: 9, type: "short",
    question: "Renting a bike costs $8 plus $3 per hour. How much does a 6-hour rental cost?",
    answer: "$26", accept: ["26", "26 dollars"],
    hints: [
      "Write the relation first: which part is charged once?",
      "C = 3h + 8.",
      "C = 3(6) + 8 = 26 dollars.",
    ],
    wrongFeedback:
      "Split the cost into the once-only fee and the hourly part: C = 3h + 8. For 6 hours: 3(6) + 8 = $26.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - build and use a relation",
    question: "A pattern has values 7, 13, 19 for term numbers 1, 2, 3. Write the linear relation, then use it to find the 8th term.",
    answer: "v = 6n + 1; the 8th term is 49",
    accept: ["v=6n+1; 49", "v = 6n + 1, 49", "v = 6n + 1; 49"],
    visual: {
      kind: "ratioTable",
      rowLabels: ["Term number", "Value"],
      columns: [{ top: "1", bottom: "7" }, { top: "2", bottom: "13" }, { top: "3", bottom: "19" }, { top: "8", bottom: "?" }],
      highlightCol: 3,
      caption:
      "Values 7, 13, 19 for term numbers 1, 2, 3. The growth between columns builds the relation; the relation then jumps straight to the ? column at term 8.",
    },
    hints: [
      "What is the growth, and what does it become in the relation?",
      "Growth 6 -> 6n. Test n = 1: 6(1) = 6, but the value is 7 - a constant is missing.",
      "v = 6n + 1 (check: 6(3) + 1 = 19). Term 8: 6(8) + 1 = 49.",
    ],
    wrongFeedback:
      "Growth first: the values climb by 6, so the relation starts 6n. Test it at term 1 - 6(1) = 6, but the first value is 7, so add the missing 1: v = 6n + 1. Term 8 is 6(8) + 1 = 49.",
  },
];
