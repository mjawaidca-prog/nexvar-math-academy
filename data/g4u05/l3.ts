// Lesson G4U05 L3 - transcribed from curriculum/content/G4U05-fraction-equivalence.md
import type { PracticeItem } from "../u04";

export const G4U05L3_GOAL =
  "I can compare and order fractions using the same denominator, the same numerator, the benchmark 1/2, or renaming one fraction so the parts match.";

export const G4U05L3_VOCAB = [
  { term: "Compare", def: "to decide which of two numbers is bigger, smaller, or if they are equal." },
  { term: "Benchmark", def: "a known fraction you measure others against; our main benchmark is 1/2." },
  { term: "Order", def: "to list numbers from smallest to biggest (or biggest to smallest)." },
];

export const G4U05L3_TEACHING = {
  workedExample:
    "Worked example 1: Which is bigger, 3/8 or 5/8? Step 1: The denominators are the same - both name eighths, the same size of part. Step 2: Count the parts: 5 parts is more than 3 parts. 5/8 is bigger. Worked example 2: Which is bigger, 2/3 or 2/5? Step 1: The numerators are the same - both count 2 parts. Step 2: But the parts are different sizes. Thirds are bigger parts than fifths (a whole cut into 3 gives bigger pieces than a whole cut into 5). Step 3: 2 big parts beat 2 small parts. 2/3 is bigger. Model both ways: bars with the same shading count but different part sizes, AND the 0-2 line: 2/3 sits to the right of 2/5 - bigger numbers sit further right. Say the rule plainly: same numerator -> the fraction with the SMALLER denominator is bigger, because its parts are bigger.",
  selfExplanation: {
    prompt: "Why is 2/5 smaller than 2/3, even though 5 is bigger than 3?",
    choices: [
      "More parts in the whole means each part is smaller, and we only have 2 of them",
      "5 is a bigger number so the fraction should be bigger",
    ],
    answer: "More parts in the whole means each part is smaller, and we only have 2 of them",
  },
  paired: "Which is bigger, 4/9 or 7/9? -> 7/9 (same size parts, more of them)",
  faded:
    "\"Compare 3/4 and 3/8: same numerator, so compare the parts - quarters are ___ than eighths, so 3/4 is ___.\" -> bigger; bigger",
};

export const G4U05L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Which is bigger: 3/8 or 5/8?",
    answer: "5/8",
    hints: [
      "Do the two fractions name the same size of part?",
      "On the bar, shade both: which shading covers more eighths?",
      "Same denominator - the bigger numerator wins: 5 parts or 3 parts?",
    ],
    wrongFeedback:
      "The parts are the same size (eighths). Just count them: 5 parts is more than 3 parts.",
  },
  {
    n: 2, type: "short",
    question: "Which is bigger: 2/3 or 2/5?",
    answer: "2/3",
    hints: [
      "What is the same about these fractions, and what is different?",
      "Draw two bars: one in thirds, one in fifths. The parts in which bar are bigger?",
      "Both count 2 parts - 2 big parts (thirds) beat 2 small parts (fifths).",
    ],
    wrongFeedback:
      "Both count 2 parts, but thirds are bigger parts than fifths. A bigger denominator means SMALLER parts - not a bigger fraction.",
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
    answer: "1/4, 1/2, 3/4",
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
    question: "One rope is 7/10 of a metre long. Another rope is 3/5 of a metre long. Which rope is longer?",
    answer: "The 7/10 m rope", accept: ["7/10 m rope", "The 7/10 rope (3/5 = 6/10, and 7/10 > 6/10)", "7/10"],
    hints: [
      "The denominators do not match - rename one fraction.",
      "Rename 3/5 in tenths on the bar: each fifth is 2 tenths.",
      "3/5 = 6/10. Compare 7/10 and 6/10.",
    ],
    wrongFeedback:
      "Rename 3/5 in tenths first: 3/5 = 6/10. Now the parts match and 7 tenths beats 6 tenths.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Order from biggest to smallest: 2/3, 1/2, 5/6.",
    answer: "5/6, 2/3, 1/2",
    hints: [
      "Rename all three with one denominator. Which denominator works for 3, 2 and 6?",
      "In sixths: 2/3 = 4/6, 1/2 = 3/6, 5/6 stays. Place them on the line.",
      "Numerators in sixths: 5, 4, 3 - match them back to the original names, biggest first.",
    ],
    wrongFeedback:
      "Rename all three in sixths: 2/3 = 4/6, 1/2 = 3/6, 5/6 = 5/6. Now order the numerators: 5, 4, 3.",
  },
];
