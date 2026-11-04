// Lesson G7U05 L1 - transcribed from curriculum/content/G7U05-L1-patterns-to-linear-relations.md
import type { PracticeItem } from "../u04";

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
    ],
    answer: "Each square adds 3 sticks, and there is 1 extra stick that starts the row",
  },
  paired: "Dots in rows: Figure 1 has 5 dots, Figure 2 has 9, Figure 3 has 13. Write the relation. -> d = 4n + 1 (growth is 4, and 4(1) = 4 needs +1 more; check: 4(3) + 1 = 13)",
  faded:
    "\"A pattern has values 6, 11, 16 for term numbers 1, 2, 3. Growth is 5, so the relation is v = 5n + ___\" -> 1 (5(1) + 1 = 6)",
};

export const G7U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Triangles in a row are built from matchsticks: Figure 1 uses 3 sticks, Figure 2 uses 5, Figure 3 uses 7. How many sticks does Figure 4 use?",
    answer: "9",
    hints: [
      "By how much does the stick count grow from figure to figure?",
      "3, 5, 7 - each figure adds 2 sticks. Continue the pattern one more step.",
      "7 + 2 = 9.",
    ],
  },
  {
    n: 2, type: "short",
    question: "For the same triangle pattern (3, 5, 7 for Figures 1, 2, 3), write the linear relation for sticks m and figure number n.",
    answer: "m = 2n + 1", accept: ["m=2n+1", "m = 2n+1", "m= 2n + 1"],
    hints: [
      "The growth is 2 - which part of the relation does growth control?",
      "Start with 2n, then test n = 1: 2(1) = 2, but Figure 1 has 3. What must be added?",
      "m = 2n + 1. Check: 2(3) + 1 = 7.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "What is the next term of the pattern 4, 7, 10, 13, ...?",
    choices: ["15", "16", "17", "14"], answer: "16",
    hints: [
      "Find the growth: subtract consecutive terms.",
      "7 - 4 = 3, 10 - 7 = 3 - the pattern adds 3 each time.",
      "13 + 3 = 16.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A savings jar holds $10 in Week 0, $15 in Week 1, $20 in Week 2. How much is in the jar in Week 5?",
    answer: "$35", accept: ["35", "35 dollars"],
    hints: [
      "How much is added each week?",
      "The jar grows by $5 a week: A = 5w + 10.",
      "A = 5(5) + 10 = 35 dollars.",
    ],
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
  },
  {
    n: 7, type: "short",
    question: "A dot pattern has 5 dots in Figure 1, 9 in Figure 2, 13 in Figure 3. How many dots are in Figure 10?",
    answer: "41",
    hints: [
      "Drawing Figure 10 would take forever - what tool from this lesson skips the drawing?",
      "Growth is 4 and the relation is d = 4n + 1.",
      "d = 4(10) + 1 = 41.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam looks at the matchstick squares (Figure 1: 4 sticks, Figure 2: 7, Figure 3: 10) and writes t = 3n. He says Figure 4 will use 12 sticks. Find Sam's mistake and give the correct relation and the correct count for Figure 4.",
    answer: "t = 3n + 1; Figure 4 uses 13 sticks",
    accept: ["Sam used only the growth - his relation fails at Figure 1: 3(1) = 3, but Figure 1 has 4 sticks. Correct relation: t = 3n + 1, so Figure 4 uses 13 sticks", "t = 3n + 1, 13 sticks", "13"],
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
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - build and use a relation",
    question: "A pattern has values 6, 11, 16 for term numbers 1, 2, 3. Write the linear relation, then use it to find the 8th term.",
    answer: "v = 5n + 1; the 8th term is 41",
    accept: ["v=5n+1; 41", "v = 5n + 1, 41", "v = 5n + 1; 41"],
    hints: [
      "What is the growth, and what does it become in the relation?",
      "Growth 5 -> 5n. Test n = 1: 5(1) = 5, but the value is 6 - a constant is missing.",
      "v = 5n + 1 (check: 5(3) + 1 = 16). Term 8: 5(8) + 1 = 41.",
    ],
  },
];
