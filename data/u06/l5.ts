// Lesson U06 L5 - transcribed from curriculum/content/U06-L5-simplifying-both-sides.md
import type { PracticeItem } from "../u04";
import type { U06LessonData } from "./index";

export const U06L5_GOAL =
  "I can simplify each side of an equation separately - combining like terms and evaluating number-only parts on that side - so the equation is ready to solve, without changing what the equation says.";

export const U06L5_VOCAB = [
  { term: "Equation", def: "a statement that two expressions are equal, with an equals sign: 5x + 3 = 18." },
  { term: "Side", def: "everything on one side of the equals sign: the left side or the right side." },
  { term: "Balance", def: "the picture of an equation as a scale: both sides must stay equal, so each side is tidied on its own tray." },
  { term: "Simplify (a side)", def: "rewrite one side by combining its like terms and evaluating its number-only parts, without touching the other side." },
];

export const U06L5_TEACHING: U06LessonData["teaching"] = {
  workedExample:
    "Simplify the left side of 4 + 3x + 2 = 24. Step 1: Work ONLY on the left tray. Sort its terms: x-terms (3x) and constants (4, 2). Step 2: Combine the constants: 4 + 2 = 6. The left side becomes 3x + 6. Step 3: The equation now reads 3x + 6 = 24. The right side was never touched. On the balance, the left tray held a 4-block, an x-bundle, and a 2-block; the two blocks are stacked into one 6-block - same total weight, the beam never moved. Simplifying a side tidies that side's OWN terms; nothing crosses the equals sign in this lesson.",
  selfExplanation: {
    prompt: "Simplifying one side of an equation means...",
    choices: [
      "Combining like terms on that side only",
      "Moving terms across the equals sign to the other side",
      "Crossing out matching terms on both sides",
    ],
    answer: "Combining like terms on that side only",
  },
  paired: "Simplify the left side: 7y - 2y = 15 -> 5y = 15",
  faded:
    "\"6 + 4m + 2m = 30 simplifies to ___m + 6 = 30\" -> 6",
  visuals: {
    workedExample: {
      kind: "balance",
      left: { groups: [{ count: 4 }, { boxes: 3, boxLabel: "x" }, { count: 2 }], label: "4 + 3x + 2" },
      right: { groups: [{ count: 24 }], label: "24" },
      caption: "The balance before tidying: the left pan holds a 4-block, three x-boxes and a 2-block, exactly as written in 4 + 3x + 2; the right pan holds 24. The two blocks on the left are one pile — stack them into a single 6-block and the left side reads 3x + 6, with the beam unmoved.",
    },
  },
};

export const U06L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Simplify the left side: 5x + 3x = 16. Write the simplified equation.",
    answer: "8x = 16", accept: ["8x=16"],
    hints: [
      "Stay on the left tray: which terms are like terms there?",
      "One pile: 5 x-arrows + 3 x-arrows.",
      "5x + 3x = 8x, so 8x = 16.",
    ],
    wrongFeedback:
      "Combine only the like terms on the left tray: 5x + 3x = 8x, and the right side stays 16 - 8x = 16.",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 5, boxLabel: "x" }, { boxes: 3, boxLabel: "x" }], label: "5x + 3x" },
      right: { groups: [{ count: 16 }], label: "16" },
      caption: "Stay on the left pan: two groups of x-boxes, 5 and 3, and nothing else. Like terms combine — count the x-boxes into one group. The right pan is never touched.",
    },
  },
  {
    n: 2, type: "short",
    question: "Simplify the left side: 9 + 2y + 4 = 25. Write the simplified equation.",
    answer: "2y + 13 = 25", accept: ["2y+13=25", "13 + 2y = 25"],
    hints: [
      "On the left tray, which pieces combine - the constants or the y-terms?",
      "Constants pile: 9 + 4. The 2y waits, unchanged.",
      "9 + 4 = 13, so 2y + 13 = 25.",
    ],
    wrongFeedback:
      "Only the constants combine: 9 + 4 = 13, and the 2y waits unchanged - 2y + 13 = 25.",
    visual: {
      kind: "balance",
      left: { groups: [{ count: 9 }, { boxes: 2, boxLabel: "y" }, { count: 4 }], label: "9 + 2y + 4" },
      right: { groups: [{ count: 25 }], label: "25" },
      caption: "One pan, two piles: the blocks 9 and 4 are the constant pile, and the two y-boxes wait unchanged. Combine only the blocks — the y-boxes are a different pile.",
    },
  },
  {
    n: 3, type: "mc",
    question: "The equation 6m - 2m + 5 = 21 simplifies to:",
    choices: ["4m + 5 = 21", "8m + 5 = 21", "4m = 21", "11m = 21"], answer: "4m + 5 = 21",
    hints: [
      "Left tray only: combine the m-terms; what happens to the + 5?",
      "6m - 2m = 4m; the constant 5 survives on its own pile.",
      "4m + 5 = 21. (One choice drops the constant; another merges it into the m's.)",
    ],
    wrongFeedback:
      "The 5 has no m - it belongs to the constant pile. On one side, only LIKE terms combine: 6m - 2m + 5 = 4m + 5.",
  },
  {
    n: 4, type: "short",
    question: "Simplify both sides: 3 + 4 + y = 2 x 6. Write the simplified equation.",
    answer: "y + 7 = 12", accept: ["y+7=12"],
    hints: [
      "Two trays, two tidying jobs - do them one at a time.",
      "Left: 3 + 4 = 7, so y + 7. Right: 2 x 6 evaluates to 12.",
      "y + 7 = 12.",
    ],
    wrongFeedback:
      "Tidy each tray on its own: left 3 + 4 = 7, so y + 7; right 2 x 6 = 12. Simplified: y + 7 = 12 - nothing crosses the equals sign.",
    visual: {
      kind: "balance",
      left: { groups: [{ count: 3 }, { count: 4 }, { boxes: 1, boxLabel: "y" }], label: "3 + 4 + y" },
      right: { groups: [{ count: 6 }, { count: 6, tone: "b" }], label: "2 x 6" },
      caption: "Two pans, two tidying jobs. Left: two blocks, 3 and 4, and one y-box. Right: 2 x 6 drawn as two groups of 6 counters. Tidy each pan on its own — nothing crosses the equals sign.",
    },
  },
  {
    n: 5, type: "short",
    question: "A balance scale has, on its left tray, two weights of w kg each, another single w kg weight, and a 3 kg weight. The right tray holds 15 kg. Write the equation and simplify the left side.",
    answer: "3w + 3 = 15", accept: ["3w+3=15"],
    hints: [
      "Write every left-tray weight as a term first: w, w, w, and 3.",
      "Sort the left tray into piles: w-weights and the constant.",
      "Three w's make 3w; the 3 stands alone: 3w + 3 = 15.",
    ],
    wrongFeedback:
      "Write the tray first: w + w + w + 3. Three w's combine to 3w and the 3 kg stays a constant: 3w + 3 = 15.",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 3, boxLabel: "w" }, { count: 3 }], label: "w + w + w + 3" },
      right: { groups: [{ count: 15 }], label: "15" },
      caption: "The scale in the story, drawn as described: the left pan holds three separate w weights and one 3 kg weight; the right pan holds 15 kg. Sort the left pan into piles — the w weights together, the 3 alone.",
    },
  },
  {
    n: 6, type: "short",
    question: "Simplify both sides: 8a + 2 = 5 + 5 + a + a. Write the simplified equation.",
    answer: "8a + 2 = 2a + 10", accept: ["8a+2=2a+10", "8a + 2 = 10 + 2a"],
    hints: [
      "Left tray: is there anything to combine? Right tray: sort its terms into piles.",
      "Left is already simple (one a-term, one constant). Right: constants 5 + 5 = 10; a-terms a + a = 2a.",
      "8a + 2 = 2a + 10.",
    ],
    wrongFeedback:
      "Tidy each tray separately: the left is already simple; on the right, 5 + 5 = 10 and a + a = 2a - 8a + 2 = 2a + 10.",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 8, boxLabel: "a" }, { count: 2 }], label: "8a + 2" },
      right: { groups: [{ count: 5 }, { count: 5 }, { boxes: 2, boxLabel: "a" }], label: "5 + 5 + a + a" },
      caption: "Left pan first: eight a-boxes and a 2-block — already one pile of each kind. Right pan: two 5-blocks and two single a-boxes. Tidy the right pan's two piles; the left pan needs nothing.",
    },
  },
  {
    n: 7, type: "mc",
    question: "Which equation is the simplified form of 4n + n + 7 = 3 + 9?",
    choices: ["5n + 7 = 12", "4n + 7 = 12", "5n = 12", "5n + 7 = 10"], answer: "5n + 7 = 12",
    hints: [
      "Left tray: 4n + n - remember a lone n is 1n. Right tray: 3 + 9.",
      "Left becomes 5n + 7 (the 7 is a constant and stays); right becomes 12.",
      "5n + 7 = 12.",
    ],
    wrongFeedback:
      "A bare n is 1n. 4n + n is 4n + 1n = 5n - and the constant 7 stays on its own pile: 5n + 7 = 12.",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 4, boxLabel: "n" }, { boxes: 1, boxLabel: "n" }, { count: 7 }], label: "4n + n + 7" },
      right: { groups: [{ count: 3 }, { count: 9, tone: "b" }], label: "3 + 9" },
      caption: "Left pan: four n-boxes, one lone n-box — a bare n is still one n — and a 7-block that belongs to neither n pile. Right pan: a 3-block and a 9-block, one number-only job. Simplify each pan separately.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai simplifies the equation 5x + 3 + 2x = 28 and writes 10x = 28, saying \"5 + 3 + 2 = 10, so it's 10x.\" Find Kai's mistake and write the correctly simplified equation.",
    answer: "7x + 3 = 28", accept: ["7x+3=28"],
    hints: [
      "Sort the left tray into piles. How many piles, and which numbers belong to each?",
      "The 3 sits on the constant pile - it has no x. Kai swept it into the x pile.",
      "x-pile: 5x + 2x = 7x; constant pile: 3. Correct: 7x + 3 = 28.",
    ],
    wrongFeedback:
      "The 3 has no x - it belongs to the constant pile. On one side, only LIKE terms combine: 5x + 3 + 2x = 7x + 3.",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 5, boxLabel: "x" }, { count: 3 }, { boxes: 2, boxLabel: "x" }], label: "5x + 3 + 2x" },
      right: { groups: [{ count: 28 }], label: "28" },
      caption: "The left pan as written: five x-boxes, a 3-block, then two more x-boxes. Kai swept all three numbers into the x pile — but the 3-block has no x on it. Sort the pan into its two true piles before you combine anything.",
    },
  },
  {
    n: 9, type: "short",
    question: "The perimeter of a rectangle is written as x + 4 + x + 4 (two lengths x, two widths 4). The perimeter is 28. Write the equation and simplify the left side.",
    answer: "2x + 8 = 28", accept: ["2x+8=28"],
    hints: [
      "The left side is one tray holding four terms - sort them.",
      "x-pile: x + x = 2x. Constant pile: 4 + 4 = 8.",
      "2x + 8 = 28.",
    ],
    wrongFeedback:
      "Sort the four terms into piles: x + x = 2x and 4 + 4 = 8, so the equation is 2x + 8 = 28.",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "x" }, { count: 4 }, { boxes: 1, boxLabel: "x" }, { count: 4 }], label: "x + 4 + x + 4" },
      right: { groups: [{ count: 28 }], label: "28" },
      caption: "The perimeter on one pan, in the order written: an x-box, a 4-block, an x-box, a 4-block. Gather the two x-boxes into one pile and the two 4-blocks into another — the right pan, 28, is untouched.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - simplify both sides fully",
    question: "Simplify both sides: 6y - y + 4 = 9 + 11 - 5. Write the simplified equation.",
    answer: "5y + 4 = 15", accept: ["5y+4=15"],
    hints: [
      "Left tray: 6y - y - recall a lone y is 1y. Right tray: a number-only chain - evaluate it in order.",
      "Left: 6y - 1y = 5y, and + 4 stays. Right: 9 + 11 - 5 = 15.",
      "5y + 4 = 15.",
    ],
    wrongFeedback:
      "Check BOTH trays before you write the final equation - a number-only side like 9 + 11 - 5 still needs evaluating: 5y + 4 = 15.",
  },
];
