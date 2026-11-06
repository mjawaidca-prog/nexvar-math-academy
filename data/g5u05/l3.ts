// Lesson G5U05 L3 - transcribed from curriculum/content/G5U05-improper-mixed.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U05L3_GOAL =
  "I can compare and order fractions - including improper fractions and mixed numbers - by testing them against the benchmarks 0, 1/2, and 1, and by counting parts when the denominator is the same.";

export const G5U05L3_VOCAB = [
  { term: "Benchmark", def: "a known number used as a measuring post for comparison: 0, 1/2, and 1 are the benchmarks in this lesson." },
  { term: "Compare", def: "decide whether one number is greater than (>), less than (<), or equal to (=) another." },
  { term: "Greater than (>)", def: "the first number is larger: 7/8 > 1/2." },
  { term: "Less than (<)", def: "the first number is smaller: 3/10 < 1/2." },
];

export const G5U05L3_TEACHING = {
  workedExample:
    "Compare 5/12 with 1/2. Step 1: Half of the whole means half of the parts. The whole has 12 parts, so half the whole is 6 parts: 6/12 = 1/2. Step 2: 5/12 counts only 5 parts - fewer than 6. So 5/12 < 1/2. Step 3: The equal case matters too: with denominator 8, half the whole is 4 parts, so 4/8 = 1/2 exactly. The test, said plainly: compare the numerator with HALF the denominator. Less than half -> less than 1/2. Equal to half -> equal to 1/2. More than half -> greater than 1/2. On the number line, 5/12 stops just before the 1/2 post - the picture and the test agree.",
  selfExplanation: {
    prompt: "To test 7/10 against 1/2, what do you compare?",
    choices: [
      "The numerator 7 against half the denominator: half of 10 is 5, and 7 > 5",
      "The numerator 7 with the denominator 10 - 7 is less than 10, so 7/10 < 1/2",
      "The denominator 10 with half of the numerator, which is 3.5 - 10 is more, so 7/10 < 1/2",
    ],
    answer: "The numerator 7 against half the denominator: half of 10 is 5, and 7 > 5",
  },
  paired: "Compare 3/8 with 1/2 -> half of 8 is 4; 3 < 4, so 3/8 < 1/2",
  faded:
    "\"7/8 against 1/2: half of 8 is ___, and 7 is ___ than that, so 7/8 ___ 1/2.\" -> 4; more; >\n\nTwo more comparison moves. Against 1: a fraction is greater than 1 exactly when its numerator is greater than its denominator - 13/6 counts 13 parts where only 6 make a whole, so 13/6 > 1. Same denominator: the parts are the same size, so count them - 6/4 counts more quarters than 3/4, so 6/4 > 3/4, on either side of 1. Mixed numbers: compare the whole-number parts first - 2 1/5 is past 2, while 1 4/5 has not reached 2, so 2 1/5 > 1 4/5 no matter what the fraction parts say.",
  visuals: {
    workedExample: { kind: "fraction", bars: [{ label: "5/12", parts: 12, shaded: 5, benchmark: { at: { n: 6, d: 12 }, label: "1/2" } }], line: { divisions: 12, points: [{ at: { n: 1, d: 2 }, label: "1/2" }, { at: { n: 5, d: 12 }, label: "5/12" }] }, caption: "Half of 12 parts is 6 parts. 5/12 stops one part short of the halfway line — so 5/12 < 1/2." } satisfies VisualSpec,
    paired: { kind: "fraction", bars: [{ label: "3/8", parts: 8, shaded: 3, benchmark: { at: { n: 1, d: 2 }, label: "1/2" } }], caption: "Half of 8 parts is 4 parts; 3/8 has shaded only 3 — less than half." } satisfies VisualSpec,
  },
};

export const G5U05L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 3/10 greater than or less than 1/2? Complete: 3/10 ___ 1/2.",
    answer: "3/10 < 1/2", accept: ["<", "Less than 1/2"],
    hints: [
      "What is half of the denominator 10? Compare the numerator with that.",
      "On the bar in tenths, the halfway line is at 5/10 - where does 3/10 stop?",
      "The numerator 3 is less than half of 10, so write the sign that points to the smaller number.",
    ],
    wrongFeedback:
      "Do not compare 3 with 10. Compare 3 with half of 10 - that is the 1/2 test.",
  },
  {
    n: 2, type: "short",
    question: "Compare 13/6 and 1. Complete: 13/6 ___ 1.",
    answer: "13/6 > 1", accept: [">", "Greater than 1"],
    hints: [
      "Is the numerator greater than, equal to, or less than the denominator?",
      "On the line in sixths, 6/6 = 1 - keep counting sixths up to 13.",
      "13/6 counts past the whole, so write the sign for \"greater than.\"",
    ],
    wrongFeedback:
      "Six sixths make 1. Thirteen sixths is more than two wholes - it is well past 1.",
  },
  {
    n: 3, type: "mc",
    question: "Which fraction is greater than 1?",
    choices: ["7/9", "9/9", "12/11", "5/6"], answer: "12/11",
    hints: [
      "A fraction is greater than 1 when its numerator is greater than its denominator - check each option.",
      "9/9 is exactly 1, not greater.",
      "Only one option counts 12 parts of a size where 11 parts make the whole.",
    ],
    wrongFeedback:
      "Compare each numerator with its own denominator. Greater than 1 needs the numerator to win.",
  },
  {
    n: 4, type: "short",
    question: "Order from smallest to largest: 3/4, 1/4, 6/4, 2/4.",
    answer: "1/4, 2/4, 3/4, 6/4",
    hints: [
      "The denominator is the same - so what decides the order?",
      "On the line in quarters, place each fraction; notice 2/4 sits exactly at 1/2 and 6/4 sits past 1.",
      "List the fractions in the order of their counts of quarters: 1, 2, 3, then 6.",
    ],
    wrongFeedback:
      "With the same denominator, the fraction with more parts counted is the bigger number. Count the quarters.",
  },
  {
    n: 5, type: "short",
    question: "Write the correct sign: 2 1/5 ___ 1 4/5.",
    answer: ">", accept: ["2 1/5 > 1 4/5"],
    hints: [
      "Compare the whole-number parts first - what do you see?",
      "On the line, 1 4/5 is still inside the second whole, before 2; 2 1/5 is past 2.",
      "The whole-number parts already decide this one - write the sign.",
    ],
    wrongFeedback:
      "Do not start with the fraction parts. 2 wholes beats 1 whole plus any part smaller than a whole.",
  },
  {
    n: 6, type: "mc",
    question: "Which number is between 1/2 and 1?",
    choices: ["1/4", "5/8", "9/8", "3/8"], answer: "5/8",
    hints: [
      "Test each option against both benchmarks: it must beat 1/2 and stay under 1.",
      "Half of 8 is 4, so 5/8 is past halfway; and 5 < 8, so it has not reached 1 whole.",
      "Only one option passes both tests - the one worth 5 of the 8 parts.",
    ],
    wrongFeedback:
      "Run both tests on each option: numerator vs half the denominator (for 1/2), then numerator vs the whole denominator (for 1).",
  },
  {
    n: 7, type: "short",
    question: "(a) Compare 4/4 and 1. (b) Compare 7/8 and 1/2.",
    answer: "(a) 4/4 = 1 (b) 7/8 > 1/2", accept: ["4/4 = 1; 7/8 > 1/2"],
    hints: [
      "For (a): are the numerator and denominator equal? For (b): what is half of 8?",
      "(a) Four quarters rebuild the whole exactly. (b) Half of 8 is 4 parts; 7 parts is well past that on the line.",
      "Write = for (a); for (b), write the sign showing 7/8 beyond the halfway mark.",
    ],
    wrongFeedback:
      "Equal numerator and denominator always make exactly 1. For (b), the test is 7 against half of 8.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ava says: \"5/10 is less than 1/2, because 5 is less than 10.\" Find Ava's mistake and write the correct comparison.",
    answer: "5/10 = 1/2", accept: ["Ava compared the numerator with the whole denominator instead of with half of it. Half of 10 is 5, so 5/10 counts exactly half the parts: 5/10 = 1/2, not less.", "5/10 is equal to 1/2"],
    hints: [
      "The 1/2 test never compares the numerator with the full denominator - with what, then?",
      "On the bar in tenths, draw the halfway line: it falls after 5 shaded tenths - exactly where 5/10 ends.",
      "Write the comparison with the equal sign.",
    ],
    wrongFeedback:
      "Half of 10 is 5. A numerator equal to half the denominator means the fraction is exactly 1/2.",
  },
  {
    n: 9, type: "short",
    question: "Kai and his friend each have a 1 L bottle. Kai drank 3/8 of his bottle; his friend drank 5/8 of hers. Who drank more? Did either of them drink more than half a litre?",
    answer: "The friend drank more (5/8 > 3/8); the friend drank more than half a litre, Kai drank less than half", accept: ["Friend more; friend > 1/2 (5/8 > 4/8 = 1/2), Kai < 1/2 (3/8 < 1/2)", "The friend; only the friend drank more than half a litre"],
    hints: [
      "Same denominator - who counted more eighths? Then run the 1/2 test on each amount.",
      "Half of 8 is 4: on the bar, 3 eighths stops before the halfway line and 5 eighths passes it.",
      "Name the bigger drinker, then say which drinker passed the halfway line at 4/8.",
    ],
    wrongFeedback:
      "First compare the counts (5 eighths beats 3 eighths). Then compare each count with 4 - half of 8.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Three ribbons are measured against a 1 m stick: 4/8 m, 7/8 m, and 9/8 m. (a) Order the ribbons from shortest to longest. (b) Which ribbons are longer than half a metre?",
    answer: "(a) 4/8 m, 7/8 m, 9/8 m (b) 7/8 m and 9/8 m", accept: ["(a) 4/8, 7/8, 9/8 (b) 7/8 and 9/8 - 4/8 m is exactly half a metre, not longer"],
    hints: [
      "All three share a denominator - order by the counts. Then test each against 4/8 (half) and 8/8 (the whole metre).",
      "On the line in eighths, mark the posts 4/8 and 8/8; see where each ribbon lands relative to the posts.",
      "For (b), \"longer than half\" leaves out the ribbon that lands exactly on the halfway post - list the ones strictly past it.",
    ],
    wrongFeedback:
      "Watch the equal case: 4/8 is exactly half a metre. \"Longer than\" does not include \"equal to.\"",
  },
];
