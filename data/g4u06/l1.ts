// Lesson G4U06 L1 - transcribed from curriculum/content/G4U06-percentages.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U06L1_GOAL =
  "I can read and write a percent: the percent sign (%) means \"out of 100,\" and 1% is one hundredth of a whole.";

export const G4U06L1_VOCAB = [
  { term: "Percent", def: "a way of naming a part of a whole as a number out of 100: \"per cent\" means \"out of each hundred.\"" },
  { term: "Percent sign (%)", def: "the symbol written after a number to show it is a percent, like 25%." },
  { term: "Hundredth", def: "one of 100 equal parts of a whole; one small square of a hundred grid." },
  { term: "Whole", def: "the entire amount; on a hundred grid the whole is all 100 squares, and as a percent the whole is 100%." },
];

export const G4U06L1_TEACHING = {
  workedExample:
    "A hundred grid has 37 small squares shaded. What percent is shaded? Step 1: The whole grid is 100 equal small squares - the whole is 100 parts. Step 2: Count the shaded squares: 37. Step 3: 37 out of 100 is 37%. Say it: \"thirty-seven percent\" means \"37 out of each 100.\" Model both ways, side by side: the hundred grid with 37 squares shaded AND a bar cut into 100 equal parts with 37 parts shaded - and, because a fraction name is one step away, 37/100 at its point on the pre-segmented 0-2 number line (between 0 and 1/2, nearer to 1/2 than to 0). Say the anchor fact until it is automatic: one small square = one hundredth = 1%.",
  selfExplanation: {
    prompt: "Why does 37% mean 37 out of 100 and not 37 out of 10?",
    choices: [
      "Percent means 'out of each hundred' - it is built into the word",
      "Because 100 is a bigger number",
    ],
    answer: "Percent means 'out of each hundred' - it is built into the word",
  },
  paired: "A hundred grid has 52 squares shaded. What percent is shaded? -> 52%",
  faded:
    "\"A grid has 8 full rows of 10 squares shaded. That is 8 x 10 = ___ squares, so the shaded part is ___%.\" -> 80 squares; 80%",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "grid",
      rows: 10, cols: 10,
      cell: "tile",
      filledCells: 37,
      caption: "37 small squares of the hundred grid are shaded: 37 out of 100 is 37% — the same amount named 37/100.",
    } satisfies VisualSpec,
    paired: {
      kind: "array",
      layout: "grid",
      rows: 10, cols: 10,
      cell: "tile",
      filledCells: 52,
      caption: "Count the shaded squares: 52 out of 100 is 52%.",
    } satisfies VisualSpec,
  },
};

export const G4U06L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "On a hundred grid, 43 of the 100 small squares are shaded. What percent is shaded?",
    answer: "43%",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10, cols: 10,
      cell: "tile",
      filledCells: 43,
      caption: "Count the shaded squares in rows of 10: 4 full rows and 3 more. That count out of 100, with a % sign, is ?",
    },
    hints: [
      "A percent is a count out of how many?",
      "On the grid, count the shaded squares in rows of 10: 4 full rows and 3 more.",
      "40 + 3 shaded squares out of 100 - write that count with a % sign.",
    ],
    wrongFeedback:
      "Count the shaded squares, then write that count with the % sign. A percent is always a count out of 100 - 43 squares out of 100 is 43%, not 430% and not 4.3%.",
  },
  {
    n: 2, type: "short",
    question: "On a hundred grid, exactly 1 small square is shaded. What percent is shaded?",
    answer: "1%",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10, cols: 10,
      cell: "tile",
      filledCells: 1,
      caption: "One small square is one hundredth of the whole grid. One hundredth as a percent is ?",
    },
    hints: [
      "What fraction of the whole grid is one small square?",
      "One square is one hundredth, and the lesson's anchor fact renames one hundredth as a percent.",
      "One hundredth = ?%",
    ],
    wrongFeedback:
      "One square is one hundredth of the whole grid. One hundredth IS one percent - that is the anchor fact of this lesson.",
  },
  {
    n: 3, type: "mc",
    question: "50% means:",
    choices: ["50 out of 10", "50 out of 100", "5 out of 100", "100 out of 50"], answer: "50 out of 100",
    hints: [
      "What whole does a percent always count out of?",
      "Picture the grid: 50% shades exactly half - how many squares is half of the grid?",
      "Half of 100 is 50 squares, so 50% is 50 out of ?.",
    ],
    wrongFeedback:
      "Percent always means out of 100. C (5 out of 100) is 5%. D turns the numbers around - the whole (100) is what we count out of.",
  },
  {
    n: 4, type: "short",
    question: "On a hundred grid, 6 full rows of 10 squares are shaded (and nothing else). What percent is shaded?",
    answer: "60%",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10, cols: 10,
      cell: "tile",
      filledCells: 60,
      caption: "6 full rows of 10 squares are shaded — and nothing else. The shaded count out of 100 is ?",
    },
    hints: [
      "How many squares are in one full row of the grid?",
      "Count: 6 rows of 10 squares. Multiply to get the shaded count.",
      "6 x 10 = ? shaded squares out of 100 - write that count as a percent.",
    ],
    wrongFeedback:
      "Count the squares first: 6 rows x 10 squares = 60 squares. 60 out of 100 is 60%. (6% would be only 6 single squares.)",
  },
  {
    n: 5, type: "short",
    question: "A tablet shows its battery at 64%. How many parts out of 100 of the charge are left?",
    answer: "64 out of 100",
    hints: [
      "In 64%, what does the number 64 count?",
      "The battery bar is cut into 100 parts; the percent sign tells you how many of those parts are shaded.",
      "The count out of 100 is the number written before the % sign.",
    ],
    wrongFeedback:
      "The number in front of the % sign IS the count out of 100. 64% = 64 parts out of 100 parts of charge.",
  },
  {
    n: 6, type: "short",
    question: "A hundred grid is completely shaded - all 100 squares. What percent is shaded?",
    answer: "100%",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10, cols: 10,
      cell: "tile",
      filledCells: 100,
      caption: "The whole grid is shaded: every one of the 100 squares. The percent for one whole is ?",
    },
    hints: [
      "When the whole grid is shaded, what fraction of it is shaded?",
      "The whole is 100 parts out of 100 parts.",
      "100 out of 100, written as a percent, is ?%",
    ],
    wrongFeedback:
      "The whole grid is the whole amount. All 100 parts out of 100 is 100% - the percent for one whole.",
  },
  {
    n: 7, type: "mc",
    question: "Which is more: 23% or 32%?",
    choices: ["23%", "32%", "They are equal"], answer: "32%",
    visual: {
      kind: "numberLine",
      min: 0, max: 100, step: 10,
      points: [{ value: 23, label: "23%", tone: "a" }, { value: 32, label: "32%", tone: "b" }],
      caption: "Both percents count out of the same whole of 100, so their points can be compared directly: the point further right is more: ?",
    },
    hints: [
      "Both percents count out of the same whole. What counts can you compare directly?",
      "Shade both amounts on grids: which grid has more squares shaded?",
      "23 squares versus 32 squares - the bigger count is the bigger percent.",
    ],
    wrongFeedback:
      "Both are counts out of the same whole of 100. 32 squares shaded is more than 23 squares shaded - compare the counts.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jay says: \"45% means 45 out of 1000, because percent has lots of zeros.\" Find Jay's mistake and say what 45% really means.",
    answer: "45 out of 100", accept: ["Jay used the wrong whole. Percent means out of 100 - exactly two zeros' worth, one hundred. 45% means 45 out of 100.", "45% means 45 out of 100", "45%", "45/100"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10, cols: 10,
      cell: "tile",
      filledCells: 45,
      caption: "The grid holds exactly 100 squares, and 45 of them are shaded. 45% means 45 out of ? — there is no room in this grid for Jay's 1000.",
    },
    hints: [
      "How many zeros belong to the whole in a percent - is it 100 or 1000?",
      "On the grid there are exactly 100 squares. 45% shades 45 of them. Where would \"45 out of 1000\" even fit?",
      "Percent is out of 100: 45% is 45 out of ?.",
    ],
    wrongFeedback:
      "\"Cent\" in percent points to one hundred, like 100 cents in a dollar. 45 out of 1000 would be a much smaller amount - only 4.5 squares of the grid.",
  },
  {
    n: 9, type: "short",
    question: "A survey asks 100 students how they get to school. 17 students walk. What percent of the students walk?",
    answer: "17%",
    hints: [
      "How big is the whole group in this problem?",
      "The whole group is exactly 100 students, so the walkers are a count out of 100.",
      "17 out of 100, written as a percent, is ?%",
    ],
    wrongFeedback:
      "The group is exactly 100 students, so the count out of 100 is the percent itself: 17 out of 100 = 17%.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A hundred grid has 26 squares shaded red. All the other squares are shaded blue. What percent of the grid is blue?",
    answer: "74%",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10, cols: 10,
      cell: "tile",
      filledCells: 26,
      caption: "The 26 shaded squares are the red part. The blue part is every square that is left — count the empties: ?",
    },
    hints: [
      "The grid has two colours and one whole. How many squares are there in all?",
      "Blue squares = all squares - red squares. Count what is left.",
      "100 - 26 = ? squares blue, out of 100 - write that count as a percent.",
    ],
    wrongFeedback:
      "The blue part is what is left of the whole: 100 - 26 = 74 squares. 74 out of 100 is 74%. If you answered 26%, you named the red part again.",
  },
];
