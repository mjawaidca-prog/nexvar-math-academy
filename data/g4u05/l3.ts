// Lesson G4U05 L3 - transcribed from curriculum/content/G4U05-fraction-equivalence.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U05L3_GOAL =
  "I can compare and order fractions using the same denominator, the same numerator, the benchmark 1/2, or renaming one fraction so the parts match.";

export const G4U05L3_VOCAB = [
  { term: "Compare", def: "to decide which of two numbers is bigger, smaller, or if they are equal." },
  { term: "Benchmark", def: "a known fraction you measure others against; our main benchmark is 1/2." },
  { term: "Order", def: "to list numbers from smallest to biggest (or biggest to smallest)." },
];

export const G4U05L3_TEACHING = {
  workedExample:
    "Worked example 1: Which is bigger, 3/8 or 5/8? Step 1: The denominators are the same - both name eighths, the same size of part. Step 2: Count the parts: 5 parts is more than 3 parts. 5/8 is bigger. Worked example 2: Which is bigger, 2/3 or 2/5? Step 1: The numerators are the same - both count 2 parts. Step 2: But the parts are different sizes. Thirds are bigger parts than fifths (a whole cut into 3 gives bigger pieces than a whole cut into 5). Step 3: 2 big parts beat 2 small parts. 2/3 is bigger. Say the rule plainly: same numerator -> the fraction with the SMALLER denominator is bigger, because its parts are bigger. Worked example 3: Which is bigger, 5/6 or 2/3? Step 1: The denominators do not match and the numerators do not match, so rename one fraction so the parts match. Step 2: Rename 2/3 in sixths: each third cut in half gives 4/6. Step 3: Now both count sixths: 5/6 > 4/6, so 5/6 is bigger. And check with the benchmark: 2/3 and 5/6 are both more than 1/2, so the benchmark alone cannot split them - renaming can. Model both ways: bars in thirds and sixths with the same shading, AND the 0-2 line: 2/3 and 4/6 at one point, 5/6 one sixth-step to its right.",
  selfExplanation: {
    prompt: "Why is 2/5 smaller than 2/3, even though 5 is bigger than 3?",
    choices: [
      "More parts means each part is smaller - and we have only 2",
      "5 is a bigger number so the fraction should be bigger",
      "5 is bigger than 3, so each fifth must be bigger than each third",
    ],
    answer: "More parts means each part is smaller - and we have only 2",
  },
  paired: "Which is bigger, 4/9 or 7/9? -> 7/9 (same size parts, more of them)",
  faded:
    "\"Compare 3/4 and 3/8: same numerator, so compare the parts - quarters are ___ than eighths, so 3/4 is ___.\" -> bigger; bigger",
  visuals: {
    workedExample: { kind: "fraction", bars: [{ label: "2/3", parts: 3, shaded: 2 }, { label: "4/6", parts: 6, shaded: 4 }, { label: "5/6", parts: 6, shaded: 5, tone: "b" }], line: { divisions: 6, points: [{ at: { n: 4, d: 6 }, label: "2/3 = 4/6" }, { at: { n: 5, d: 6 }, label: "5/6", tone: "b" }] }, caption: "Bars in thirds and sixths with the same shading: 2/3 and 4/6 are one point, and 5/6 sits one sixth-step to its right — so 5/6 is bigger." } satisfies VisualSpec,
    paired: { kind: "fraction", bars: [{ label: "4/9", parts: 9, shaded: 4 }, { label: "7/9", parts: 9, shaded: 7, tone: "b" }], caption: "Same part size — ninths — so the bigger count wins: 7/9 > 4/9." } satisfies VisualSpec,
  },
};

export const G4U05L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Which is bigger: 5/11 or 8/11?",
    answer: "8/11",
    visual: { kind: "fraction", bars: [{ label: "5/11", parts: 11, shaded: 5 }, { label: "8/11", parts: 11, shaded: 8, tone: "b" }], caption: "Both bars count elevenths — the same size of part. The bigger count of parts wins: ?" },
    hints: [
      "Do the two fractions name the same size of part?",
      "On the bar, shade both: which shading covers more elevenths?",
      "Same denominator - the bigger numerator wins: 8 parts or 5 parts?",
    ],
    wrongFeedback:
      "The parts are the same size (elevenths). Just count them: 8 parts is more than 5 parts.",
  },
  {
    n: 2, type: "short",
    question: "Which is bigger: 3/4 or 3/7?",
    answer: "3/4",
    visual: { kind: "fraction", bars: [{ label: "3/4", parts: 4, shaded: 3 }, { label: "3/7", parts: 7, shaded: 3, tone: "b" }], caption: "Both bars count 3 parts — but quarters are bigger parts than sevenths. 3 big parts beat 3 small parts: ?" },
    hints: [
      "What is the same about these fractions, and what is different?",
      "Draw two bars: one in quarters, one in sevenths. The parts in which bar are bigger?",
      "Both count 3 parts - 3 big parts (quarters) beat 3 small parts (sevenths).",
    ],
    wrongFeedback:
      "Both count 3 parts, but quarters are bigger parts than sevenths. A bigger denominator means SMALLER parts - not a bigger fraction.",
  },
  {
    n: 3, type: "mc",
    question: "Which fraction is LESS than 1/2?",
    choices: ["3/4", "2/3", "3/8", "5/8"], answer: "3/8",
    hints: [
      "Compare each choice with 1/2. Half of the denominator is the clue.",
      "For D: half of 8 is 4 - is 5 more or less than 4? For C: is 3 more or less than half of 8?",
      "The only numerator smaller than half its denominator is 3 out of 8.",
    ],
    wrongFeedback:
      "Use the benchmark: A is 3 of 4 parts (more than half), B is 2 of 3 (more than half), D is 5/8 and half of 8 is 4, so 5/8 > 1/2. In C, 3 parts out of 8 is less than half of 8.",
  },
  {
    n: 4, type: "short",
    question: "Compare 4/6 and 2/3. Use <, >, or =.",
    answer: "=", accept: ["4/6 = 2/3", "equal", "They are equal"],
    visual: { kind: "fraction", bars: [{ label: "4/6", parts: 6, shaded: 4 }, { label: "2/3", parts: 3, shaded: 2, tone: "b" }], caption: "Two names, one shaded length: the bars line up exactly. The sign that fits is ?" },
    hints: [
      "Could these be the same number with different names?",
      "Simplify 4/6 on the bar: divide both numbers by 2.",
      "4 / 2 = 2 and 6 / 2 = 3 - compare that name with 2/3 and choose <, >, or =.",
    ],
    wrongFeedback:
      "Rename before you decide: 4/6 simplifies to 2/3 - they are the same point on the line. Equal is an answer too.",
  },
  {
    n: 5, type: "short",
    question: "Mia ate 3/6 of a pie. Leo ate 1/2 of the same pie. Who ate more?",
    answer: "Neither - they ate the same amount", accept: ["They ate the same amount (3/6 = 1/2)", "Equal", "Neither"],
    visual: { kind: "fraction", bars: [{ label: "3/6", parts: 6, shaded: 3, benchmark: { at: { n: 1, d: 2 }, label: "1/2" } }, { label: "1/2", parts: 2, shaded: 1, tone: "b" }], caption: "Mia's 3/6 reaches exactly to the benchmark rule at 1/2 — the same length as Leo's bar. Who ate more: ?" },
    hints: [
      "Before deciding, rename one of the fractions.",
      "Simplify Mia's 3/6: divide both numbers by 3.",
      "Mia's share becomes 1/2 - exactly Leo's share, so the amounts are equal.",
    ],
    wrongFeedback:
      "Do not be fooled by the bigger numbers: 3/6 simplifies to 1/2. Same point on the line, same amount of pie.",
  },
  {
    n: 6, type: "short",
    question: "Order from smallest to biggest: 1/4, 3/4, 1/2.",
    answer: "1/4, 1/2, 3/4", accept: ["1/4,1/2,3/4", "1/4 < 1/2 < 3/4", "1/4 1/2 3/4"],
    visual: { kind: "fraction", bars: [], line: { divisions: 4, points: [{ at: { n: 1, d: 4 }, label: "1/4" }, { at: { n: 1, d: 2 }, label: "1/2" }, { at: { n: 3, d: 4 }, label: "3/4" }] }, caption: "All three points on one line in quarters. Read them left to right to order them: ?" },
    hints: [
      "Which of the three is less than 1/2, which is exactly 1/2, which is more?",
      "Place all three on the 0-2 line: order on the line is the order of the numbers.",
      "1/4 < 1/2 < 3/4 - write them in that order.",
    ],
    wrongFeedback:
      "Put them on the line: 1/4 is a quarter of the way, 1/2 is halfway, 3/4 is three quarters of the way to 1.",
  },
  {
    n: 7, type: "mc",
    question: "Which is bigger: 5/6 or 5/8?",
    choices: ["5/8", "5/6", "They are equal"], answer: "5/6",
    visual: { kind: "fraction", bars: [{ label: "5/6", parts: 6, shaded: 5 }, { label: "5/8", parts: 8, shaded: 5, tone: "b" }], caption: "Both bars count 5 parts. Sixths are bigger parts than eighths, so one bar's shading reaches further: ?" },
    hints: [
      "The numerators match. What decides it - the size of the parts.",
      "On the bars, which parts are bigger: sixths or eighths?",
      "5 bigger parts beat 5 smaller parts.",
    ],
    wrongFeedback:
      "Same numerator: 5 parts each. Sixths are bigger parts than eighths, so 5 sixths is more than 5 eighths.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom says: \"1/4 is bigger than 1/2, because 4 is bigger than 2.\" Find Tom's mistake and say which fraction is really bigger.",
    answer: "1/2 is bigger", accept: ["Tom compared the denominators as if they were amounts. The denominator counts equal parts of one whole: more parts means each part is SMALLER. 1/2 is bigger - one half is two quarters (1/2 = 2/4).", "1/2"],
    visual: { kind: "fraction", bars: [{ label: "1/4", parts: 4, shaded: 1 }, { label: "1/2", parts: 2, shaded: 1, tone: "b" }], caption: "One part each — but a half is a much bigger part than a quarter. 1/2 > 1/4." },
    hints: [
      "What does the denominator 4 actually count?",
      "On the bar, shade 1/2. Now cut the same bar into quarters: how many quarters does the half cover?",
      "The half covers 2 quarters, so 1/2 = 2/4, which is more than 1/4. Tom compared the wrong numbers.",
    ],
    wrongFeedback:
      "The denominator is not an amount - it tells how many equal parts the whole was cut into. Cutting into 4 makes smaller pieces than cutting into 2. Check the bar: one half covers two quarters.",
  },
  {
    n: 9, type: "short",
    question: "One rope is 7/10 of a metre long. Another rope is 6/5 of a metre long. Which rope is longer?",
    answer: "The 6/5 m rope", accept: ["6/5 m rope", "The 6/5 rope (6/5 = 12/10, and 12/10 > 7/10)", "6/5"],
    visual: { kind: "fraction", bars: [{ label: "7/10", parts: 10, shaded: 7 }, { label: "1 whole", parts: 5, shaded: 5, tone: "b" }, { label: "6/5", parts: 5, shaded: 1, tone: "b" }], caption: "One rope is part of a whole; the other runs a whole bar and 1 more fifth — past 1 m. The longer rope is ?" },
    hints: [
      "One of these fractions is past 1 whole. Which one - how can you tell from its numerator and denominator?",
      "Rename 6/5 in tenths on the bar: each fifth is 2 tenths.",
      "6/5 = 12/10. Compare 12/10 and 7/10.",
    ],
    wrongFeedback:
      "6/5 counts more parts than make a whole, so it is longer than 1 m - and 7/10 of a metre is shorter than 1 m. Renaming confirms it: 6/5 = 12/10 > 7/10.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Order from biggest to smallest: 2/3, 1/2, 5/6.",
    answer: "5/6, 2/3, 1/2", accept: ["5/6,2/3,1/2", "5/6 > 2/3 > 1/2", "5/6 2/3 1/2"],
    visual: { kind: "fraction", bars: [], line: { divisions: 6, points: [{ at: { n: 1, d: 2 }, label: "1/2" }, { at: { n: 2, d: 3 }, label: "2/3" }, { at: { n: 5, d: 6 }, label: "5/6" }] }, caption: "On the line the order reads itself: 1/2, then 2/3, then 5/6." },
    hints: [
      "Rename all three with one denominator. Which denominator works for 3, 2 and 6?",
      "In sixths: 2/3 = 4/6, 1/2 = 3/6, 5/6 stays. Place them on the line.",
      "Numerators in sixths: 5, 4, 3 - match them back to the original names, biggest first.",
    ],
    wrongFeedback:
      "Rename all three in sixths: 2/3 = 4/6, 1/2 = 3/6, 5/6 = 5/6. Now order the numerators: 5, 4, 3.",
  },
];
