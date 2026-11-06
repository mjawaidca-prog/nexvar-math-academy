// Lesson G4U12 L2 - transcribed from curriculum/content/G4U12-statistics-scale.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U12L2_GOAL =
  "I can use many-to-one correspondence: read the key to learn what ONE symbol stands for, use multiplication and division with the key to move between symbols and real counts, handle half symbols, and choose a sensible key or axis scale for big counts.";

export const G4U12L2_VOCAB = [
  { term: "Many-to-one correspondence", def: "when ONE symbol or ONE step on a graph stands for MANY things. One symbol, many books." },
  { term: "Scale", def: "the pattern of numbers a graph counts by: a key that says each symbol = 10, or an axis labelled 0, 10, 20, 30." },
  { term: "Key", def: "the note beside a pictograph that tells what each symbol stands for. No key, no reading the graph." },
  { term: "Symbol", def: "the little picture in a pictograph row. Its value comes from the key, never from the picture itself." },
];

export const G4U12L2_TEACHING = {
  workedExample:
    "Four classes counted the books they read in one month: Maple 40, Birch 30, Cedar 50, Pine 20. Step 1: A one-to-one pictograph would need 50 symbols in the Cedar row - slow to draw and easy to miscount. Too many symbols is a real problem. Step 2: Choose a KEY: each symbol = 10 books. Now divide each count by 10 to get rows: Maple 40 / 10 = 4 symbols; Birch 3; Cedar 5; Pine 2. Step 3: Read it back with multiplication: a row of 5 symbols x 10 books each = 50 books. The total is 40 + 30 + 50 + 20 = 140 books. Say it plainly: the KEY is the exchange rate between symbols and real things. Symbols -> real: multiply by the key. Real -> symbols: divide by the key. And a graph without a key cannot be read at all.",
  selfExplanation: {
    prompt: "Why did the class choose a key of 10 instead of drawing all 140 books one by one?",
    choices: [
      "One-to-one rows would be too long to draw and count reliably for counts this big",
      "Because a key of 10 makes the counts bigger",
    ],
    answer: "One-to-one rows would be too long to draw and count reliably for counts this big",
  },
  paired: "A new class, Aspen, read 60 books. With the same key (each symbol = 10 books), how many symbols go in Aspen's row? -> 6 symbols (60 / 10)",
  faded:
    "\"A row in this pictograph has 4 symbols. Real books = 4 x 10 = ___ books. The class with that row is ___.\" -> 40 books; Maple",
  visuals: {
    workedExample: {
      kind: "pictograph",
      symbol: "★", symbolName: "star",
      rows: [
        { label: "Maple", count: 4 },
        { label: "Birch", count: 3 },
        { label: "Cedar", count: 5 },
        { label: "Pine", count: 2 },
      ],
      keyText: "each ★ stands for 10 books",
      caption: "The books pictograph with its key: divide each count by 10 to get the rows — Maple 4 symbols, Birch 3, Cedar 5, Pine 2. Read a row back by multiplying its symbols by the key.",
    } satisfies VisualSpec,
    paired: {
      kind: "pictograph",
      symbol: "★", symbolName: "star",
      rows: [{ label: "Aspen", count: 6 }],
      keyText: "each ★ stands for 10 books",
      caption: "Aspen's row in the same pictograph: 60 books ÷ the key of 10 makes 6 symbols.",
    } satisfies VisualSpec,
  },
};

export const G4U12L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Books read in one month: Maple 40, Birch 30, Cedar 50, Pine 20. Using the books pictograph (key: each symbol = 10 books), how many symbols are in the rows for Birch and Pine together?",
    answer: "5 symbols", accept: ["5"],
    visual: {
      kind: "pictograph",
      symbol: "★", symbolName: "star",
      rows: [
        { label: "Maple", count: 4 },
        { label: "Birch", count: 3 },
        { label: "Cedar", count: 5 },
        { label: "Pine", count: 2 },
      ],
      keyText: "each ★ stands for 10 books",
      caption: "Real books -> symbols means divide by the key. Count the symbols in Birch's row and Pine's row and add them.",
    },
    hints: [
      "Are you moving from real books to symbols, or symbols to real books? Which operation does the key demand?",
      "Find Birch's and Pine's counts in the data table (30 and 20) and the key (10).",
      "Divide each count by the key and add: 30 / 10 + 20 / 10.",
    ],
    wrongFeedback:
      "Real -> symbols means DIVIDE by the key, for each class separately: Birch 30 / 10 = 3 symbols and Pine 20 / 10 = 2 symbols.",
  },
  {
    n: 2, type: "short",
    question: "Books pictograph: key each symbol = 10 books; counts Maple 40, Birch 30, Cedar 50, Pine 20. A row in the books pictograph shows 3 symbols. How many books is that?",
    answer: "30 books", accept: ["30"],
    hints: [
      "Moving from symbols to real books - multiply or divide by the key?",
      "Each symbol is worth 10 books, and there are 3 symbols in the row.",
      "The count is 3 x 10 books.",
    ],
    wrongFeedback:
      "Symbols -> real means MULTIPLY by the key. Each of the 3 symbols stands for 10 books.",
  },
  {
    n: 3, type: "mc",
    question: "Pine class read 20 books and is drawn with 2 symbols in the books pictograph. Each symbol stands for:",
    choices: ["2 books", "5 books", "10 books", "20 books"], answer: "10 books",
    hints: [
      "You know the real count (20) and the symbols (2). The key is hiding between them - how do you split 20 into 2 equal symbol-values?",
      "Each symbol carries the same share of the 20 books.",
      "One symbol's share is 20 / 2 books.",
    ],
    wrongFeedback:
      "Work backwards: 20 books squeezed into 2 symbols means each symbol carries 20 / 2 books. Option A confuses the number of symbols with the key.",
  },
  {
    n: 4, type: "short",
    question: "A fifth class, Aspen, read 60 books in the same month. How many books did the five classes read in all?",
    answer: "200 books", accept: ["200"],
    hints: [
      "\"In all\" - but in all of WHAT: symbols or books? The question asks for books.",
      "Use the data table's real counts plus Aspen's: 40, 30, 50, 20, 60. (Adding the symbols would give 20 - the trap.)",
      "Add in pairs: 40 + 60 = 100 and 30 + 50 + 20 = 100, then add the pair totals.",
    ],
    wrongFeedback:
      "Add the REAL counts from the data table (40, 30, 50, 20) plus Aspen's 60 - not the symbols. The total number of symbols (20) is not the total number of books.",
  },
  {
    n: 5, type: "short",
    question: "Suppose the books pictograph used a key of each symbol = 5 books instead. How many symbols would Maple class (40 books) need?",
    answer: "8 symbols", accept: ["8"],
    hints: [
      "The key got SMALLER (10 -> 5). Will Maple need more symbols or fewer than its current 4?",
      "Each symbol now carries only 5 books, so the same 40 books spread across more symbols.",
      "Symbols = 40 / 5.",
    ],
    wrongFeedback:
      "A smaller key means MORE symbols for the same count. Divide Maple's 40 books by the new key of 5.",
  },
  {
    n: 6, type: "short",
    question: "In the juice-box pictograph (key: each symbol = 2 juice boxes), Tuesday sold 9 juice boxes. How many symbols are in Tuesday's row, counting a half symbol?",
    answer: "4 1/2 symbols", accept: ["4½ symbols", "4.5 symbols"],
    hints: [
      "Divide 9 by the key, 2. What happens to the box that doesn't make a pair?",
      "9 = 8 + 1. Eight boxes make 4 whole symbols; the leftover 1 box is half of the key of 2.",
      "The row is 4 whole symbols plus one half symbol.",
    ],
    wrongFeedback:
      "9 is not divisible by 2: four pairs make 8, and the 1 leftover box is half of the key (half of 2), drawn as a half symbol.",
  },
  {
    n: 7, type: "short",
    question: "Juice-box pictograph: key each symbol = 2 juice boxes; Monday 6, Tuesday 9, Wednesday 4, Thursday 7. A row in the juice-box pictograph shows 3½ symbols. How many juice boxes were sold that day?",
    answer: "7 juice boxes", accept: ["7"],
    hints: [
      "Symbols -> real: multiply the whole row - including the half - by the key.",
      "3 whole symbols are worth 3 x 2 = 6, and the half symbol is worth half of 2 = 1.",
      "Add the two pieces: 6 + 1.",
    ],
    wrongFeedback:
      "Multiply the WHOLE row by the key, halves included: 3½ x 2. The half symbol contributes half of 2, which is 1.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Juice-box pictograph: key each symbol = 2 juice boxes; Monday 6, Tuesday 9, Wednesday 4, Thursday 7. Omar draws the juice-box pictograph but forgets to write the key. He says, \"The picture still shows everything - anyone can see Tuesday has 4½ symbols.\" How many juice boxes did Tuesday really sell?",
    answer: "9 juice boxes", accept: ["9"],
    hints: [
      "A reader sees \"4½ symbols\" for Tuesday. What number would they GUESS for boxes sold, and what is the truth?",
      "The truth (9 boxes) only appears when you multiply by the key - which is written nowhere on Omar's graph.",
      "The missing key is the graph's exchange rate: without it, symbols cannot be turned back into counts.",
    ],
    wrongFeedback:
      "Ask: from Omar's picture alone, could a reader ever discover that Tuesday sold 9 boxes? What single piece of writing would fix it?",
  },
  {
    n: 9, type: "short",
    question: "A bar graph's axis is labelled 0, 10, 20, 30, 40. A bar ends exactly halfway between the 20 and 30 lines. How many does the bar show?",
    answer: "25",
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 30], yStep: 10,
      bars: [{ label: "the bar", value: 25, tone: "a" }],
      axisLabels: { y: "count" },
      caption: "The bar ends halfway between the 20 line and the 30 line — halfway up a step of 10.",
    },
    hints: [
      "The bar stops between two labels. What are the two labels, and what number sits exactly halfway between them?",
      "The labels are 20 and 30, a step of 10; halfway adds half the step.",
      "Half of the step is 5, so the value is 20 + 5.",
    ],
    wrongFeedback:
      "Halfway between two axis labels means halfway between their numbers - and half of the 10-step from 20 to 30 is 5.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Four grades collected cans for recycling: Grade 1: 240 cans, Grade 2: 180 cans, Grade 3: 300 cans, Grade 4: 120 cans. (a) Why is a key of \"each symbol = 1 can\" a bad choice here? (b) Using a key of each symbol = 60 cans, how many symbols does each grade get?",
    answer: "(a) Rows would need 120 to 300 symbols each - far too many to draw or count reliably (b) Grade 1: 4 symbols, Grade 2: 3 symbols, Grade 3: 5 symbols, Grade 4: 2 symbols", accept: ["(a) Rows would need 120 to 300 symbols each - far too many to draw or count reliably; the graph would be huge and error-prone. (b) Grade 1: 4 symbols, Grade 2: 3 symbols, Grade 3: 5 symbols, Grade 4: 2 symbols (240 / 60 = 4; 180 / 60 = 3; 300 / 60 = 5; 120 / 60 = 2).", "4, 3, 5, 2 symbols"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 360], yStep: 60,
      bars: [
        { label: "Grade 1", value: 240 },
        { label: "Grade 2", value: 180 },
        { label: "Grade 3", value: 300, tone: "a" },
        { label: "Grade 4", value: 120 },
      ],
      axisLabels: { y: "cans" },
      caption: "Read each bar in 60-can steps — the key's size: the number of steps a bar climbs is the number of symbols its grade would get.",
    },
    hints: [
      "For (a): how long is the longest row if every can gets its own symbol? For (b): which operation turns cans into symbols?",
      "(a) Grade 3 alone would need 300 symbols. (b) Divide each grade's cans by 60.",
      "(b) 240 / 60 = 4 and 120 / 60 = 2 give you the pattern; do the same for 180 and 300.",
    ],
    wrongFeedback:
      "(a) Picture the longest one-to-one row: hundreds of symbols. (b) Real -> symbols always means divide by the key - do all four divisions with 60.",
  },
];
