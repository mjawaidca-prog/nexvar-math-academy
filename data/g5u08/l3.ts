// Lesson G5U08 L3 - transcribed from curriculum/content/G5U08-expressions-equations.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U08L3_GOAL =
  "I can translate a sentence or a real situation into an equation with one or two operations - using coefficient form (4n) and fraction form (n/5) - with an equals sign that states the two sides have the same value.";

export const G5U08L3_VOCAB = [
  { term: "Equation", def: "a statement with an equals sign saying two expressions have the same value, like n + 6 = 15." },
  { term: "Unknown value", def: "the value the variable stands for in a situation; the equation is written to find it." },
  { term: "Operation", def: "one of add, subtract, multiply, divide; an equation in this unit uses one or two of them on the variable's side." },
  { term: "Represent", def: "to show a situation in symbols: the equation represents the story." },
];

export const G5U08L3_TEACHING = {
  workedExample:
    "Sentence: \"A number plus 6 is 15.\" Step 1: The unknown is \"a number\" - call it n. Step 2: \"Plus 6\" attaches to the number: n + 6. Step 3: \"Is\" is the equals sign, and 15 is the other side: n + 6 = 15. More forms, quickly: \"A number divided by 3 is 7\" -> n/3 = 7 (fraction notation from L1 - the variable is divided by the number). \"Nine less than a number is 20\" -> n - 9 = 20 (the number loses 9; it is not 9 - n). Balance view, in words: the left pan holds the expression built from the unknown; the right pan holds the stated total. The equation claims the pans balance.",
  selfExplanation: {
    prompt: "In \"nine less than a number,\" why is the equation n - 9 and not 9 - n?",
    choices: [
      "Because the starting amount is the unknown number; 9 is taken FROM it. 9 - n would start from 9",
      "Because the bigger symbol always goes first",
      "Because subtraction is written in the order the words are heard: nine first",
    ],
    answer: "Because the starting amount is the unknown number; 9 is taken FROM it. 9 - n would start from 9",
  },
  paired: "Write the equation: \"A number multiplied by 5 is 30\" -> 5n = 30",
  faded:
    "\"'A number minus 8 is 14' -> ___ = 14\" -> n - 8",
  visuals: {
    workedExample: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "n" }, { count: 6 }], label: "a number plus 6" },
      right: { groups: [{ count: 15 }], label: "15" },
      caption:
        "The left pan holds the expression built from the unknown — a covered box and 6 counters; the right pan holds the stated total, 15. The equation claims the pans balance: n + 6 = 15.",
    } satisfies VisualSpec,
    paired: {
      kind: "balance",
      left: { groups: [{ boxes: 5, boxLabel: "n" }], label: "a number multiplied by 5" },
      right: { groups: [{ count: 30 }], label: "30" },
      caption:
        "Five covered boxes — 5 groups of the unknown — balance 30 counters: 5n = 30.",
    } satisfies VisualSpec,
  },
};

export const G5U08L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write the equation: \"A number increased by 9 is 21.\" Use n for the number.",
    answer: "n + 9 = 21",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "n" }, { count: 9 }], label: "a number increased by 9" },
      right: { groups: [{ count: 21 }], label: "21" },
      caption:
        "Build the left pan from the sentence in order: the unknown first, then what the sentence does to it. The right pan is the sentence's total. Write the equation the pans show.",
    },
    hints: [
      "What is unknown, and what happens to it in the sentence?",
      "Build the left side in sentence order: number, then the operation the sentence names.",
      "Write n, then + (the amount), then = (the total from the sentence).",
    ],
    wrongFeedback:
      "\"Increased by 9\" adds 9 to the number. The \"is\" becomes the equals sign.",
  },
  {
    n: 2, type: "short",
    question: "Write the equation: \"A number multiplied by 4 is 28.\" Use n.",
    answer: "4n = 28",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 4, boxLabel: "n" }], label: "a number multiplied by 4" },
      right: { groups: [{ count: 28 }], label: "28" },
      caption:
        "The left pan is groups of the unknown — the box count is the coefficient, written in front of the letter with no sign. The right pan is the total.",
    },
    hints: [
      "\"Multiplied by 4\" - how did L1 say to write a product with a variable?",
      "Coefficient form: the count of groups goes in front of the letter.",
      "Write 4 directly in front of n, then = and the total.",
    ],
    wrongFeedback:
      "Multiplied by 4 is coefficient form: 4n - no multiplication sign.",
  },
  {
    n: 3, type: "short",
    question: "Write the equation: \"A number divided by 5 is 6.\" Use n.",
    answer: "n/5 = 6",
    hints: [
      "Which is divided - the number, or the 5?",
      "Fraction notation from L1: the thing being divided sits on top of the fraction bar.",
      "Write n over 5, then = and the result from the sentence.",
    ],
    wrongFeedback:
      "The number is divided BY 5, so the number is the numerator: n/5. Not 5/n and not 5 / n.",
  },
  {
    n: 4, type: "short",
    question: "Write the equation: \"Seven less than a number is 13.\" Use n.",
    answer: "n - 7 = 13",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "n" }, { count: 7, crossed: 7 }], label: "seven less than a number" },
      right: { groups: [{ count: 13 }], label: "13" },
      caption:
        "The left pan starts from the unknown box; the 7 counters are crossed — taken away FROM it. Starting from 7 instead would put the box's counters on the wrong pan.",
    },
    hints: [
      "\"Less than a number\": which amount do we start with?",
      "The unknown is the starting amount; 7 is taken away from it. Picture n counters with 7 removed.",
      "Write n, then - (the amount taken), then = (what remains).",
    ],
    wrongFeedback:
      "\"Less than a number\" takes 7 away FROM the number: n - 7. Writing 7 - n starts from 7.",
  },
  {
    n: 5, type: "mc",
    question: "\"A number times 3, plus 5, equals 26\" is written:",
    choices: ["3n + 5 = 26", "3n - 5 = 26", "n/3 + 5 = 26", "5n + 3 = 26"], answer: "3n + 5 = 26",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 3, boxLabel: "n" }, { count: 5 }], label: "a number times 3, plus 5" },
      right: { groups: [{ count: 26 }], label: "26" },
      caption:
        "Translate the sentence one piece at a time onto the pans: groups of the unknown first, then the added counters, balancing the total. Match the pans to one of the choices.",
    },
    hints: [
      "Translate the sentence one piece at a time: \"times 3\" first.",
      "Then \"plus 5\" adds a constant term to the product. Only one option has both pieces in that order.",
      "Eliminate C (divides instead of multiplies) and D (swaps the 3 and 5); choose between A and B by the word \"plus.\"",
    ],
    wrongFeedback:
      "Follow the sentence in order: times 3 -> 3n; plus 5 -> + 5; equals 26.",
  },
  {
    n: 6, type: "mc",
    question: "Each box holds 6 muffins. A bakery packs some boxes and has 48 muffins in total. Which equation finds the number of boxes b?",
    choices: ["6b = 48", "b + 6 = 48", "48b = 6", "b/6 = 48"], answer: "6b = 48",
    hints: [
      "What is unknown here - the muffins per box, or the number of boxes?",
      "Total = (boxes) x (muffins in each box). b is the boxes.",
      "Write b multiplied by 6 in coefficient form, equal to the total 48.",
    ],
    wrongFeedback:
      "Boxes x 6 muffins each = 48. The multiplication is between the boxes and the 6.",
  },
  {
    n: 7, type: "short",
    question: "After spending $8, Jen has $17 left. Write an equation for the money m Jen started with.",
    answer: "m - 8 = 17",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 1, boxLabel: "m" }, { count: 8, crossed: 8 }], label: "the money Jen started with, minus $8 spent" },
      right: { groups: [{ count: 17 }], label: "$17 left" },
      caption:
        "Start, change, end on the pans: the unknown starting amount, the spent $8 crossed out, and the $17 that remains on the other pan.",
    },
    hints: [
      "Start, change, end: what did Jen start with, what changed, what is left?",
      "The equation reads start - change = end. The start is the unknown m.",
      "Write m, then - (the amount spent), then = (the amount left).",
    ],
    wrongFeedback:
      "She started with m, spent 8 (subtract), and 17 remains. The spending leaves her side; it is not added.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For \"a number divided by 4 is 9,\" Ben writes 4 / n = 9. Find Ben's error and write the equation correctly.",
    answer: "n/4 = 9", accept: ["Error: Ben put the number doing the dividing where the unknown belongs - in 4 / n the 4 is divided by the unknown. The unknown is what gets divided: n/4 = 9."],
    hints: [
      "In Ben's equation, what is being divided by what? Say his equation in words.",
      "The sentence says the NUMBER is divided by 4. In fraction notation the divided thing is the numerator.",
      "The correct left side is n over 4; write it with = 9.",
    ],
    wrongFeedback:
      "Read it as \"n split into 4 equal parts is 9.\" The thing being split is the unknown.",
  },
  {
    n: 9, type: "short",
    question: "Write the equation: \"Five more than twice a number is 19.\" Use n.",
    answer: "2n + 5 = 19",
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 2, boxLabel: "n" }, { count: 5 }], label: "five more than twice a number" },
      right: { groups: [{ count: 19 }], label: "19" },
      caption:
        "\"Twice\" builds the boxes first; \"five more\" adds the counters after. The pans hold the two terms in the sentence's own order.",
    },
    hints: [
      "\"Twice\" first: how is that written? Then what does \"five more than\" add?",
      "Arrow chain: n -> (x2) -> (+5) -> 19. The equation is that chain with an equals sign.",
      "Write 2n, then + (the 'five more'), then = 19.",
    ],
    wrongFeedback:
      "\"Twice a number\" is 2n. \"Five more than\" adds 5 to that: 2n + 5.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A taxi ride costs $3 to start plus $2 per kilometre. The total cost of a ride is $15. Write an equation for the number of kilometres k.",
    answer: "2k + 3 = 15", accept: ["3 + 2k = 15", "3 + 2k=15"],
    visual: {
      kind: "balance",
      left: { groups: [{ boxes: 2, boxLabel: "k" }, { count: 3 }], label: "kilometres at $2 each, plus the $3 start charge" },
      right: { groups: [{ count: 15 }], label: "$15 total cost" },
      caption:
        "The per-kilometre charge multiplies the unknown — it builds the boxes. The start charge is paid once — it is the loose counters. The total cost balances them.",
    },
    hints: [
      "Which charge depends on the kilometres, and which is charged once?",
      "Per-kilometre charges multiply the variable; the one-time charge is the constant term; the total is the right side.",
      "Write (rate)(k) + (start charge) = (total).",
    ],
    wrongFeedback:
      "Per-kilometre money multiplies k (2k); the start charge is paid once (+3); the total is the other side.",
  },
];
