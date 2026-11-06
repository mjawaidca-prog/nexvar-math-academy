// Lesson G7U02 L5 - transcribed from curriculum/content/G7U02-L5-percent-problems.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U02L5_GOAL =
  "I can solve percent problems in BOTH directions: find the part when I know the whole (L4), and find the whole when I know the part - by first finding what 10% or 1% of the whole must be, then scaling up to 100%.";

export const G7U02L5_VOCAB = [
  { term: "Whole", def: "the full amount, the 100% (from L4)." },
  { term: "Part", def: "the amount a percent picks out (from L4)." },
  { term: "Unit chunk", def: "the value of a small friendly percent (usually 10% or 1%) of the unknown whole, found first and then scaled." },
  { term: "Scale up", def: "multiply a unit chunk to reach 100%: if 10% is worth 8, then 100% is worth 10 x 8 = 80." },
];

export const G7U02L5_TEACHING = {
  workedExample:
    "Two problems, same skeleton: (P1) \"15% of 80\" - the whole (80) is given; the PART is unknown. L4 chunking: 10% = 8, 5% = 4, part = 12. (P2) \"A number's 15% is 12\" - the PART (12) is given; the WHOLE is unknown. Chunking in reverse does not directly work, because the chunks must be built from the whole we do not have. Step 1 of every percent problem: ask \"is the 100% amount given, or is it the mystery?\" Step 2: If the whole is given - L4 direction. If the whole is the mystery - unit-chunk method. Say it plainly: most percent errors are direction errors. Label the given percent, the given amount, and the unknown BEFORE any arithmetic.",
  selfExplanation: {
    prompt: "\"24 students is 60% of the class\" - the unknown is...",
    choices: [
      "The part",
      "The whole (the full class size), because 24 is described as a percent OF something bigger",
      "Because the whole is whatever percent the class decided to report",
    ],
    answer: "The whole (the full class size), because 24 is described as a percent OF something bigger",
  },
  paired: "\"45% of 200\" - direction? -> Part unknown (whole 200 given) -> part = 90.",
  faded:
    "\"'8 is 20% of a number': given percent = ___%, given amount = ___ (the part), unknown = the ___\" -> 20; 8; whole",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 15,
      caption: "One grid, two directions. (P1) Whole 80 given: the shaded 15% is the unknown part — 10% = 8 and 5% = 4 build it. (P2) Part 12 given as this same shaded 15%: now the WHOLE grid is the mystery. Step 1 of every percent problem: is the 100% amount given, or is it the mystery?"
    } satisfies VisualSpec,
    paired: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 45,
      caption: "Direction check: the whole, 200, is given, so the shaded 45% is the unknown part — an L4 build. The whole grid is known here; that is what makes this direction the easy one."
    } satisfies VisualSpec,
  },
};

export const G7U02L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find 15% of 60.",
    answer: "9",
    hints: [
      "Direction check: is the whole given? Then this is an L4 build.",
      "Chunks: 10% of 60 = 6; 5% = half of that = 3.",
      "6 + 3 = 9.",
    ],
    wrongFeedback:
      "Direction check first: the whole (60) is given, so this is the L4 build - make the part from chunks: 10% of 60 = 6 and 5% = 3, so 15% = 6 + 3 = 9.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 15,
      caption: "The whole (60) is given, so shade-and-build: 15% is a 10% chunk plus a 5% chunk — 6 and 3."
    },
  },
  {
    n: 2, type: "short",
    question: "60% of a number is 36. Find the number.",
    answer: "60",
    hints: [
      "Direction: the whole is the mystery. How many 10% chunks make 60%?",
      "One 10% chunk = 36 / 6 = 6.",
      "Scale up: 100% = 10 x 6 = 60. Check: 60% of 60 = 36.",
    ],
    wrongFeedback:
      "The whole is the mystery here, so work through a unit chunk: 60% is six 10% chunks, making one chunk worth 36 / 6 = 6. Scale up to all ten chunks: the number is 60. Check: 60% of 60 = 36.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 60,
      caption: "The shaded 60% is GIVEN as 36 — so this grid's whole is the mystery. Shrink the shaded part to one 10% chunk (36 ÷ 6), then scale that chunk up to the full grid."
    },
  },
  {
    n: 3, type: "mc",
    question: "If 10% of a number is 7, the number is:",
    choices: ["17", "70", "700", "0.7"], answer: "70",
    hints: [
      "10% is one chunk of how many in the whole?",
      "The whole is ten chunks of 7.",
      "10 x 7 = 70. (700 would be the answer if 1% were 7 - but here 10% is 7.)",
    ],
    wrongFeedback:
      "10% is ONE chunk, and the whole is made of ten such chunks: 10 x 7 = 70. Read the given chunk carefully - 700 is the answer when 1% (one hundredth) is 7, not when 10% is.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 10,
      caption: "One row shaded, and that row is given as 7. The whole is ten rows of the same chunk — count the rows in the grid before choosing."
    },
  },
  {
    n: 4, type: "short",
    question: "9 is 20% of what number?",
    answer: "45",
    hints: [
      "Direction: whole unknown. 20% is how many 10% chunks?",
      "One 10% chunk = 9 / 2 = 4.5.",
      "Whole = 10 x 4.5 = 45. Check: 20% of 45 = 9.",
    ],
    wrongFeedback:
      "The whole is the mystery: 20% is two 10% chunks, so one chunk is worth 9 / 2 = 4.5. Scale up to ten chunks: the number is 45. Check: 20% of 45 = 9.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 20,
      caption: "The shaded 20% is given as 9, so the whole grid is unknown. 20% is two 10% chunks: halve 9 for one chunk, then scale up by ten."
    },
  },
  {
    n: 5, type: "short",
    question: "A hockey team won 18 games this season, and that was 75% of the games it played. How many games did the team play?",
    answer: "24 games", accept: ["24"],
    hints: [
      "Direction: 18 is the part; games played is the whole. 75% is three 25% chunks - use 25% as the unit chunk.",
      "One 25% chunk = 18 / 3 = 6 games.",
      "The whole is four 25% chunks: 4 x 6 = 24 games. Check: 75% of 24 = 18.",
    ],
    wrongFeedback:
      "Direction first: 18 games is the part (75%); the games played is the whole, so the answer must exceed 18. Use 25% chunks: 75% is three of them, so one chunk is 18 / 3 = 6 games, and the whole season is four chunks - 24 games. Check: 75% of 24 = 18.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 75,
      caption: "The shaded 75% is given as 18 games — the part. Use 25% (one quarter of the grid) as the unit chunk: 18 ÷ 3, then the whole is four such chunks."
    },
  },
  {
    n: 6, type: "short",
    question: "Find 35% of 200.",
    answer: "70",
    hints: [
      "Whole given - L4 direction. Split 35% into chunks: 25% + 10% works well.",
      "10% of 200 = 20, so 25% = 50 and another 10% = 20.",
      "35% = 25% + 10% = 50 + 20 = 70.",
    ],
    wrongFeedback:
      "The whole is given, so chunk the percent: 10% of 200 = 20, which makes 25% = 50. Build 35% as 25% + 10% = 50 + 20 = 70.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 35,
      caption: "Whole given (200), part unknown: build the shaded 35% as 30% + 5% — three rows plus half a row. One row of 200 is 20."
    },
  },
  {
    n: 7, type: "short",
    question: "30 students is 60% of a class. How many students are in the full class?",
    answer: "50 students", accept: ["50"],
    hints: [
      "Direction: whole unknown. How many 10% chunks in 60%?",
      "One 10% chunk = 30 / 6 = 5 students.",
      "Whole class = 10 x 5 = 50. Check: 60% of 50 = 30.",
    ],
    wrongFeedback:
      "The full class is the mystery: 60% is six 10% chunks, so one chunk holds 30 / 6 = 5 students. The whole class is ten chunks - 50 students. Check: 60% of 50 = 30.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 60,
      caption: "The shaded 60% is given as 30 students — the part, not the class. One 10% chunk is 30 ÷ 6; the full class is the whole grid, ten chunks."
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana reads: \"24 is 30% of a number - find the number.\" She calculates 24 / 100 x 30 = 7.2 and answers 7.2. Find Ana's mistake and give the correct number.",
    answer: "80", accept: ["Ana ran the L4 direction on a backwards problem: she found 30% OF 24 (a part), but 24 is already the part and the number (the whole) is the unknown. Correct: 30% is three 10% chunks, so one chunk = 24 / 3 = 8, and the whole = 10 x 8 = 80. Her sanity check should have caught it: the whole must be BIGGER than its 30% part, and 7.2 < 24.", "The number is 80"],
    hints: [
      "Direction check: in this problem, is 24 the whole or the part? What does that force the answer to be bigger or smaller than?",
      "Ana computed a part of 24. We need the opposite: shrink 24 to a 10% chunk, then scale up.",
      "24 / 3 = 8 per 10% chunk; whole = 80. Check: 30% of 80 = 24.",
    ],
    wrongFeedback:
      "Stop - direction first. The amount paired with the percent is the PART here, so the unknown whole must be BIGGER than it. Your calculation made it smaller, which means you ran the recipe backwards: shrink the part to a unit chunk, then scale up to 100%.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 30,
      caption: "Ana's direction error drawn: the shaded 30% is GIVEN as 24, so the whole grid must be BIGGER than 24 — her 7.2 is smaller, which is the tell. Shrink 24 to a 10% chunk (÷ 3), then scale up to the full grid."
    },
  },
  {
    n: 9, type: "short",
    question: "A trail crew has cleared 12 km of a trail, which is 40% of the whole trail. How long is the trail?",
    answer: "30 km", accept: ["30"],
    hints: [
      "Direction: 12 km is the part (40%); the trail's full length is the whole.",
      "40% is four 10% chunks: one chunk = 12 / 4 = 3 km.",
      "Whole trail = 10 x 3 = 30 km. Check: 40% of 30 = 12.",
    ],
    wrongFeedback:
      "12 km is the part (40%); the trail's full length is the whole. 40% is four 10% chunks, so one chunk is 12 / 4 = 3 km, and the whole trail is ten chunks: 30 km. Check: 40% of 30 = 12.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 40,
      caption: "The shaded 40% is given as 12 km of trail — the part. Four 10% chunks make the shade, so one chunk is 12 ÷ 4; the whole trail is ten chunks."
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A jacket has a discount of $15, and the discount is 25% of the original price. What was the original price?",
    answer: "$60", accept: ["60", "$60.00"],
    hints: [
      "Direction: the $15 discount is the part; the original price is the whole. 25% is how many chunks of the whole - quarters?",
      "25% is one quarter, so the whole is four parts of $15.",
      "4 x 15 = $60. Check: 25% of 60 = 15.",
    ],
    wrongFeedback:
      "Ask first: which amount is missing, the part or the price it came from? Here the $15 is 25% of the price, so the original price must come out BIGGER than $15. Double-check with 10%: 25% of the answer should be $15.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 25,
      caption: "The shaded quarter is given as $15 — the discount, a part. 25% is one quarter of the grid, so the original price, the whole grid, is four parts of $15."
    },
  },
];
