// Lesson G3U06 L5 - transcribed from curriculum/content/G3U06-fractions.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U06L5_GOAL =
  "I can compare two fractions of the SAME whole: with the same denominator, more parts is more; with the same numerator, the bigger denominator means smaller parts - and I can write the comparison with < or >.";

export const G3U06L5_VOCAB = [
  { term: "Same whole", def: "comparisons in this lesson are only fair when both fractions come from wholes of the same size." },
  { term: "Greater than (>)", def: "the symbol for \"is more than\": 6/7 > 4/7 reads \"six sevenths is greater than four sevenths.\"" },
  { term: "Less than (<)", def: "the symbol for \"is less than\": 4/7 < 6/7. The symbol always points at the smaller amount." },
];

export const G3U06L5_TEACHING = {
  workedExample:
    "Two strips, THE SAME SIZE - the same whole. Both are split into 7 equal parts. Strip A has 4/7 shaded. Strip B has 6/7 shaded. The parts are the SAME SIZE in both strips (both are sevenths of the same whole). So the comparison is just a count: 6 parts is more than 4 parts. 6/7 > 4/7. Rule: same denominator, same whole - the bigger numerator is the bigger fraction. You are counting identical parts.",
  selfExplanation: {
    prompt: "Why can we compare 4/7 and 6/7 just by counting parts?",
    choices: [
      "Both count sevenths of the same whole, so the parts are the same size - only the count differs",
      "Because 6 is always the winner",
    ],
    answer: "Both count sevenths of the same whole, so the parts are the same size - only the count differs",
  },
  paired: "Same whole, split into ninths: compare 5/9 and 3/9. -> 5/9 > 3/9 (5 parts of the same size beats 3)",
  faded:
    "\"Same whole, eighths: 2/8 ___ 7/8 (write < or >).\" -> <",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [
        { label: "4/7", parts: 7, shaded: 4 },
        { label: "6/7", parts: 7, shaded: 6, tone: "b" },
      ],
      caption: "Same whole, same split: the parts are the same size in both strips, so just count them. 6 parts is more than 4 parts — 6/7 > 4/7.",
    } satisfies VisualSpec,
    paired: {
      kind: "fraction",
      bars: [
        { label: "5/9", parts: 9, shaded: 5 },
        { label: "3/9", parts: 9, shaded: 3, tone: "b" },
      ],
      caption: "Ninths of the same whole: 5 parts of the same size beats 3 parts — 5/9 > 3/9.",
    } satisfies VisualSpec,
  },
};

export const G3U06L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Same whole: 3/8 ___ 5/8. Write < or >.",
    answer: "<", accept: ["3/8 < 5/8"],
    visual: {
      kind: "fraction",
      bars: [
        { label: "3/8", parts: 8, shaded: 3 },
        { label: "5/8", parts: 8, shaded: 5, tone: "b" },
      ],
      caption: "The denominators match, so the parts match in size. Compare the counts — then point the symbol at the smaller amount.",
    },
    hints: [
      "Are the denominators the same? Then the parts are the same size.",
      "So just compare the counts: 3 parts or 5 parts - which is more?",
      "The symbol points at the smaller amount: 3 parts is smaller, so 3/8 gets the point of the symbol.",
    ],
    wrongFeedback:
      "Same denominator: the parts are the same size, so just count. 3 parts is less than 5 parts.",
  },
  {
    n: 2, type: "short",
    question: "Same whole: which is greater, 5/9 or 2/9?",
    answer: "5/9",
    visual: {
      kind: "fraction",
      bars: [
        { label: "5/9", parts: 9, shaded: 5 },
        { label: "2/9", parts: 9, shaded: 2, tone: "b" },
      ],
      caption: "Both count ninths of the same whole. Compare the numerators as plain counts: 5 or 2.",
    },
    hints: [
      "Same denominator means the parts match in size.",
      "Compare the numerators as plain counts: 5 or 2.",
      "The fraction counting 5 ninths is the greater one.",
    ],
    wrongFeedback:
      "Both count ninths of the same whole. 5 of them is more than 2 of them.",
  },
  {
    n: 3, type: "mc",
    question: "Same whole: which comparison is true?",
    choices: ["3/10 > 7/10", "7/10 > 3/10", "3/10 > 3/10", "7/10 < 3/10"], answer: "7/10 > 3/10",
    visual: {
      kind: "fraction",
      bars: [
        { label: "7/10", parts: 10, shaded: 7 },
        { label: "3/10", parts: 10, shaded: 3, tone: "b" },
      ],
      caption: "Tenths of the same whole: 7 parts against 3 parts. Which comparison statement says what the bars show?",
    },
    hints: [
      "Tenths of the same whole: bigger count wins.",
      "7 parts vs 3 parts - which comparison statement says 7 beats 3?",
      "Only one choice has the 7-part fraction on the greater side.",
    ],
    wrongFeedback:
      "Same parts (tenths), different counts: 7 parts beats 3 parts. One choice claims a fraction beats itself.",
  },
  {
    n: 4, type: "short",
    question: "Same whole: 1/4 ___ 1/6. Write < or >.",
    answer: ">", accept: ["1/4 > 1/6"],
    visual: {
      kind: "fraction",
      bars: [
        { label: "1/4", parts: 4, shaded: 1 },
        { label: "1/6", parts: 6, shaded: 1, tone: "b" },
      ],
      caption: "One part each — so compare PART SIZES. The whole split into 4 makes the bigger single part; the symbol points at the smaller one.",
    },
    hints: [
      "The numerators match (1 part each). So compare PART SIZES.",
      "A whole split into 4 makes bigger parts than a whole split into 6.",
      "The 1/4 part is the bigger single part - the symbol points at 1/6.",
    ],
    wrongFeedback:
      "Same numerator (1 part each). Fourths are BIGGER parts than sixths - fewer parts in the same whole.",
  },
  {
    n: 5, type: "short",
    question: "Liam ate 5/8 of a pizza. Zoe ate 3/8 of a same-size pizza. Who ate more pizza?",
    answer: "Liam",
    visual: {
      kind: "fraction",
      bars: [
        { label: "Liam: 5/8", parts: 8, shaded: 5 },
        { label: "Zoe: 3/8", parts: 8, shaded: 3, tone: "b" },
      ],
      caption: "Same-size pizzas, same denominator: compare slice counts — 5 eighths against 3 eighths.",
    },
    hints: [
      "Are the pizzas the same size and the denominators the same? Yes to both.",
      "Then compare slice counts: 5 against 3.",
      "The person with 5 eighths ate more.",
    ],
    wrongFeedback:
      "Same whole size, same denominator: compare the counts. 5 slices' worth beats 3.",
  },
  {
    n: 6, type: "short",
    question: "Same whole: which is greater, 2/3 or 2/5?",
    answer: "2/3",
    visual: {
      kind: "fraction",
      bars: [
        { label: "2/3", parts: 3, shaded: 2 },
        { label: "2/5", parts: 5, shaded: 2, tone: "b" },
      ],
      caption: "Both count 2 parts — so compare the parts themselves. Thirds are bigger parts than fifths, so 2 of the bigger parts is the greater amount.",
    },
    hints: [
      "Same numerator: both count 2 parts. Compare the parts themselves.",
      "Thirds vs fifths: which split makes bigger parts?",
      "2 of the bigger parts is the greater amount.",
    ],
    wrongFeedback:
      "Same count (2 parts). Thirds are bigger parts than fifths, so 2 thirds is the bigger amount.",
  },
  {
    n: 7, type: "mc",
    question: "Same whole: which list is in order from smallest to greatest?",
    choices: ["2/5, 3/5, 4/5", "4/5, 3/5, 2/5", "3/5, 2/5, 4/5", "2/5, 4/5, 3/5"], answer: "2/5, 3/5, 4/5",
    hints: [
      "All fifths: order the counts 2, 3, 4 from smallest.",
      "Only one list grows count by count without jumping backwards.",
      "The list that starts at 2 parts and climbs 3, then 4 is in order.",
    ],
    wrongFeedback:
      "Same denominator: order by the counts - 2 parts, then 3, then 4.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia compares fractions of the same whole. She says: \"4/9 is greater than 4/6, because 9 is greater than 6.\" Find Nia's mistake and give the correct comparison.",
    answer: "4/9 < 4/6", accept: ["4/6 is greater. The numerators are the same (4 parts each), but ninths are SMALLER parts than sixths, so 4/9 < 4/6", "4/6 > 4/9"],
    visual: {
      kind: "fraction",
      bars: [
        { label: "4/9", parts: 9, shaded: 4 },
        { label: "4/6", parts: 6, shaded: 4, tone: "b" },
      ],
      caption: "Both bars count 4 parts. Look at the part SIZES: ninths are smaller parts than sixths — Nia compared the denominators as if they were counts.",
    },
    hints: [
      "Nia compared 9 and 6. But what do the denominators DO in a fraction?",
      "They set the part SIZE: ninths are smaller parts than sixths. Both fractions count 4 parts.",
      "4 small parts vs 4 bigger parts - the sixths win; rewrite her comparison correctly.",
    ],
    wrongFeedback:
      "Nia compared the denominators as if they were counts. With the same numerator, compare PART SIZES: more parts in the whole means smaller parts.",
  },
  {
    n: 9, type: "short",
    question: "Sam read 7/12 of a book. Mia read 5/12 of a same-size book. Who read more?",
    answer: "Sam",
    visual: {
      kind: "fraction",
      bars: [
        { label: "Sam: 7/12", parts: 12, shaded: 7 },
        { label: "Mia: 5/12", parts: 12, shaded: 5, tone: "b" },
      ],
      caption: "Same-size books, same denominator: 7 twelfths against 5 twelfths — compare the counts.",
    },
    hints: [
      "Same denominator (12) and same-size books: compare the counts.",
      "7 parts against 5 parts of the same size.",
      "The reader with 7 twelfths read more.",
    ],
    wrongFeedback:
      "Same denominator, same whole size: 7 parts beats 5 parts.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Same whole for both pairs. (a) Write the comparison: 6/11 ___ 4/11. (b) Write the comparison: 3/5 ___ 3/10.",
    answer: "(a) > (b) >", accept: ["6/11 > 4/11; 3/5 > 3/10", ">; >", ">, >", "> and >", "(a) > (b) >"],
    visual: {
      kind: "fraction",
      bars: [
        { label: "6/11", parts: 11, shaded: 6 },
        { label: "4/11", parts: 11, shaded: 4, tone: "b" },
        { label: "3/5", parts: 5, shaded: 3 },
        { label: "3/10", parts: 10, shaded: 3, tone: "b" },
      ],
      caption: "Two pairs, two rules. Pair (a): same denominator — count parts, 6 against 4. Pair (b): same numerator — compare part sizes, fifths against tenths.",
    },
    hints: [
      "Part (a): same denominator - count parts, 6 vs 4.",
      "Part (b): same numerator - compare part sizes, fifths vs tenths.",
      "In (a) the bigger count wins; in (b) the bigger parts (fifths) win. Both symbols face the same way here - check each on its own rule.",
    ],
    wrongFeedback:
      "Both must be right. (a) Same denominator - count parts. (b) Same numerator - fifths are bigger parts than tenths.",
  },
];
