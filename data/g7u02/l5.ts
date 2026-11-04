// Lesson G7U02 L5 - transcribed from curriculum/content/G7U02-L5-percent-problems.md
import type { PracticeItem } from "../u04";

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
    "Two problems, same skeleton: (P1) \"15% of 80\" - the whole (80) is given; the PART is unknown. L4 chunking: 10% = 8, 5% = 4, part = 12. (P2) \"A number's 15% is 12\" - the PART (12) is given; the WHOLE is unknown. Chunking in reverse does not directly work, because the chunks must be built from the whole we do not have. Step 1 of every percent problem: ask \"is the 100% amount given, or is it the mystery?\" Step 2: If the whole is given - L4 direction. If the whole is the mystery - unit-chunk method (Chunk B). Say it plainly: most percent errors are direction errors. Label the given percent, the given amount, and the unknown BEFORE any arithmetic.",
  selfExplanation: {
    prompt: "\"24 students is 60% of the class\" - the unknown is...",
    choices: [
      "The part",
      "The whole (the full class size), because 24 is described as a percent OF something bigger",
    ],
    answer: "The whole (the full class size), because 24 is described as a percent OF something bigger",
  },
  paired: "\"45% of 200\" - direction? -> Part unknown (whole 200 given) -> part = 90.",
  faded:
    "\"'8 is 20% of a number': given percent = ___%, given amount = ___ (the part), unknown = the ___\" -> 20; 8; whole",
};

export const G7U02L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find 15% of 80.",
    answer: "12",
    hints: [
      "Direction check: is the whole given? Then this is an L4 build.",
      "Chunks: 10% of 80 = 8; 5% = half of that = 4.",
      "8 + 4 = 12.",
    ],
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
  },
  {
    n: 4, type: "short",
    question: "8 is 20% of what number?",
    answer: "40",
    hints: [
      "Direction: whole unknown. 20% is how many 10% chunks?",
      "One 10% chunk = 8 / 2 = 4.",
      "Whole = 10 x 4 = 40. Check: 20% of 40 = 8.",
    ],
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
  },
  {
    n: 6, type: "short",
    question: "Find 45% of 200.",
    answer: "90",
    hints: [
      "Whole given - L4 direction. Split 45% into chunks: 40% + 5% works well.",
      "10% of 200 = 20, so 40% = 80 and 5% = 10.",
      "45% = 40% + 5% = 80 + 10 = 90.",
    ],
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
  },
];
