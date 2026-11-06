// Lesson U09 L4 - transcribed from curriculum/content/U09-L4-writing-an-equation-for-a-function.md
import type { PracticeItem } from "../u04";
import type { U09LessonData } from "./index";

export const U09L4_GOAL =
  "I can write an equation for a function - like d = 15t - explain what every letter and number in it means, and use the equation to calculate outputs for any input.";

export const U09L4_VOCAB = [
  { term: "Equation", def: "a statement with an equals sign that gives the dependent value from the independent value, like d = 15t." },
  { term: "Variable", def: "a letter in an equation that stands for a changing quantity. In d = 15t, t stands for the time in hours and d stands for the distance in kilometres." },
  { term: "Function rule", def: "the same rule as before, now written as an equation instead of in words: \"multiply by 15\" becomes d = 15t." },
  { term: "Substitute", def: "to put a number in place of a letter in an equation and calculate, like putting t = 4 into d = 15t to get d = 60." },
];

export const U09L4_TEACHING: U09LessonData["teaching"] = {
  workedExample:
    "A bus travels 15 km every hour. The equation is d = 15t, where t is the time in hours (independent) and d is the distance in kilometres (dependent). Step 1: Read the equation in words: \"distance equals 15 times the time\". The 15 is the number of kilometres travelled in each hour. Step 2: Substitute t = 4: d = 15 x 4 = 60 km. Step 3: Check against the table and the graph: the table row 4 -> 60 and the point (4, 60) say the same thing three ways - words, table, graph, equation all describe one function.",
  selfExplanation: {
    prompt: "In the equation C = 6n for the cost of notebooks at $6 each, the letter n is...",
    choices: [
      "n is the total cost",
      "n is the number of notebooks - the independent variable you choose",
      "n is the price of one notebook",
    ],
    answer: "n is the number of notebooks - the independent variable you choose",
  },
  paired: "Each bag of feed has a mass of 4 kg: m = 4b. Find m when b = 7. -> m = 4 x 7 = 28 kg",
  faded:
    "\"P = 9h (pay in dollars for h hours). When h = 5, P = 9 x 5 = ___.\" -> $45",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 75],
      xStep: 1,
      yStep: 15,
      axisLabels: { x: "t — time (h)", y: "d — distance (km)" },
      lines: [
        { p1: [0, 0], p2: [4, 60], tone: "a", label: "d = 15t" },
      ],
      points: [
        { at: [4, 60], label: "(4, 60)", tone: "result" },
      ],
      caption: "The bus's function on the plane: the line d = 15t, distance equals 15 times the time. The marked point is the substitution from Step 2 — at t = 4 the line is at (4, 60), so d = 60 km, the same value the table row 4 → 60 gives.",
    },
    paired: {
      kind: "ratioTable",
      rowLabels: ["Bags (b)", "Mass m (kg)"],
      columns: [
        { top: "1", bottom: "4" },
        { top: "7", bottom: "28" },
      ],
      highlightCol: 1,
      caption: "m = 4b as a table: each bag is 4 kg, so the highlighted column is the substitution — b = 7 gives m = 4 × 7 = 28 kg.",
    },
  },
};

export const U09L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Use the equation d = 12t. What is d when t = 6?",
    answer: "72 km", accept: ["72", "d = 72"],
    hints: [
      "Which letter do you substitute into, and what does the equation tell you to do with it?",
      "d = 12 x t, so replace t with 6 and multiply.",
      "d = 12 x 6 = 72 km.",
    ],
    wrongFeedback:
      "Substitute and multiply: d = 12 x 6 = 72 km.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Time t (h)", "Distance d (km)"],
      columns: [
        { top: "1", bottom: "12" },
        { top: "6", bottom: "?" },
      ],
      highlightCol: 1,
      caption: "d = 12t: in 1 hour the distance is 12 km. Substitute t = 6 in the highlighted column — the distance is marked ?.",
    },
  },
  {
    n: 2, type: "short",
    question: "A baker puts 24 buns on every tray. Write an equation for the total number of buns B made with t trays, and say what each letter means.",
    answer: "B = 24t", accept: ["B = 24 x t", "B = 24t, where t is the number of trays and B is the total number of buns"],
    hints: [
      "What is the rule in words first?",
      "Each tray multiplies the count by 24; the total (dependent) letter goes alone on the left.",
      "B = 24 x t = 24t.",
    ],
    wrongFeedback:
      "Dependent letter alone on the left, rate times the independent letter: B = 24t - B is the total number of buns, t the number of trays.",
  },
  {
    n: 3, type: "mc",
    question: "Each movie ticket costs $7. Which equation gives the total cost C for n tickets?",
    choices: ["C = 7 + n", "C = 7n", "n = 7C", "C = n / 7"],
    answer: "C = 7n",
    hints: [
      "For 1 ticket the cost is $7; for 2 it is $14. Is the total found by adding or multiplying?",
      "Each ticket adds another $7, so the total is the number of tickets times 7, with C alone on the left.",
      "C = 7n.",
    ],
    wrongFeedback:
      "Each ticket repeats the $7 - multiplication, with the total alone on the left: C = 7n. (Test n = 2: $14.)",
  },
  {
    n: 4, type: "short",
    question: "In the equation P = 11h for a job, what does the number 11 mean in the situation?",
    answer: "$11 per hour", accept: ["The pay rate: $11 earned for each hour worked", "11 dollars per hour", "$11 for each hour worked"],
    hints: [
      "Set h = 1 and calculate P. What have you found?",
      "When h = 1, P = 11 - that is the pay for a single hour.",
      "The number in front of the letter is the amount per one unit of the independent variable: $11 per hour.",
    ],
    wrongFeedback:
      "Set h = 1: P = 11 - the number in front of the letter is the amount per one unit: $11 per hour.",
  },
  {
    n: 5, type: "short",
    question: "Each crate holds 18 eggs. The equation is E = 18c, where c is the number of crates. How many eggs are in 4 crates?",
    answer: "72 eggs", accept: ["72"],
    hints: [
      "Which value are you given, the crates or the eggs? Which letter is it?",
      "Substitute c = 4 into E = 18c.",
      "E = 18 x 4 = 72 eggs.",
    ],
    wrongFeedback:
      "Substitute c = 4: E = 18 x 4 = 72 eggs.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Crates (c)", "Eggs (E)"],
      columns: [
        { top: "1", bottom: "18" },
        { top: "4", bottom: "?" },
      ],
      highlightCol: 1,
      caption: "E = 18c: one crate holds 18 eggs. Substitute c = 4 in the highlighted column — the number of eggs is marked ?.",
    },
  },
  {
    n: 6, type: "short",
    question: "A table shows: weeks 1 -> $10 saved, 2 -> $20, 3 -> $30. Write an equation for the total savings S after w weeks.",
    answer: "S = 10w", accept: ["S=10w", "S = 10 x w"],
    hints: [
      "Find the rule in words from the table first.",
      "Each week multiplies the savings by 10; savings is the dependent letter.",
      "S = 10 x w = 10w.",
    ],
    wrongFeedback:
      "Each week multiplies savings by 10, savings dependent: S = 10w.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Weeks (w)", "Savings S ($)"],
      columns: [
        { top: "1", bottom: "10" },
        { top: "2", bottom: "20" },
        { top: "3", bottom: "30" },
      ],
      caption: "The table from the question. Each savings value is its week number times the same amount — the equation you write has to produce exactly these three columns.",
    },
  },
  {
    n: 7, type: "mc",
    question: "Which situation matches the equation A = 4s?",
    choices: [
      "You start with 4 apples and add s more",
      "Each of the s bags holds 4 apples, and A is the total number of apples",
      "A is 4 less than s",
      "s groups of A make 4",
    ],
    answer: "Each of the s bags holds 4 apples, and A is the total number of apples",
    hints: [
      "In A = 4s, is the 4 added, or multiplied by s?",
      "The equation multiplies: A is 4 for each s. Look for the situation with \"each\".",
      "Only the bags situation has 4 for each of the s bags.",
    ],
    wrongFeedback:
      "The 4 multiplies s - look for 'each': each of the s bags holds 4 apples, A the total.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "For \"each box holds 6 pens\", Ben wrote the equation P = 6 + b. Find his mistake and write the correct equation.",
    answer: "P = 6b", accept: ["P=6b"],
    hints: [
      "Test Ben's equation with b = 1. Does it give 6 pens?",
      "The word \"each\" means the 6 repeats for every box - that is multiplication, not addition.",
      "Correct equation: P = 6b.",
    ],
    wrongFeedback:
      "The word 'each' is the clue: 6 pens in each box means the 6 repeats for every box - that is multiplication. Test your equation with 1 box: it must give exactly 6.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Boxes (b)", "Pens (P)"],
      columns: [
        { top: "1", bottom: "6" },
        { top: "2", bottom: "12" },
        { top: "3", bottom: "18" },
      ],
      caption: "What 'each box holds 6 pens' actually gives: 1 box → 6 pens, 2 boxes → 12, 3 boxes → 18. Test Ben's equation, P = 6 + b, against these columns — at b = 1 it gives 7, not 6.",
    },
  },
  {
    n: 9, type: "short",
    question: "A train's distance is given by d = 20t (d in kilometres, t in hours). Find the distance travelled after 3 hours and after 7 hours.",
    answer: "60 km and 140 km", accept: ["60, 140", "60 km; 140 km", "60 km, 140 km"],
    hints: [
      "The same equation is used twice, with two different t values.",
      "Substitute t = 3, then t = 7, and multiply by 20 each time.",
      "d = 20 x 3 = 60 km; d = 20 x 7 = 140 km.",
    ],
    wrongFeedback:
      "Use the equation twice: d = 20 x 3 = 60 km; d = 20 x 7 = 140 km.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Time t (h)", "Distance d (km)"],
      columns: [
        { top: "1", bottom: "20" },
        { top: "3", bottom: "?" },
        { top: "7", bottom: "?" },
      ],
      caption: "d = 20t: in 1 hour the train covers 20 km. The same equation is used twice — the distances for t = 3 and t = 7 are both marked ?.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - write the equation from a table, then use it",
    question: "A table shows: hours worked 1 -> $14 pay, 2 -> $28, 3 -> $42, 4 -> $56. a) Write an equation for the pay P for h hours. b) Use it to find the pay for 8 hours.",
    answer: "P = 14h; $112", accept: ["P=14h; 112", "P = 14h, $112", "P = 14h; 112"],
    hints: [
      "First find the rule in words: what is each hour worth?",
      "Each output is the hours x 14, so the equation is P = 14h with P alone on the left.",
      "Substitute h = 8: 14 x 8 = $112.",
    ],
    wrongFeedback:
      "Each hour is worth the same $14, so pay = hours x 14: P = 14h. Use it: 14 x 8 = $112 for 8 hours. Test the equation at h = 1 before trusting it at h = 8.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Hours worked (h)", "Pay P ($)"],
      columns: [
        { top: "1", bottom: "14" },
        { top: "2", bottom: "28" },
        { top: "3", bottom: "42" },
        { top: "4", bottom: "56" },
        { top: "8", bottom: "?" },
      ],
      highlightCol: 4,
      caption: "The table from the question, extended to 8 hours. Each pay value is its hours times the same hourly amount — that amount is the number your equation needs, and the pay for 8 hours is marked ?.",
    },
  },
];
