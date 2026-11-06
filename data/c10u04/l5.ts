// Lesson C10U04 L5 - transcribed from curriculum/content/C10U04-factors-roots.md
import type { PracticeItem } from "../u04";

export const C10U04L5_GOAL =
  "I can sort any real number into its most specific family — natural, whole, integer, rational, or irrational — and I can order a mixed set of numbers, including irrationals, on a number line.";

export const C10U04L5_VOCAB = [
  { term: "Natural numbers", def: "the counting numbers: 1, 2, 3, …" },
  { term: "Whole numbers", def: "the naturals together with 0: 0, 1, 2, 3, …" },
  { term: "Integers", def: "the whole numbers and their negatives: …, −2, −1, 0, 1, 2, …" },
  { term: "Real numbers", def: "every number on the number line: all rationals and all irrationals together." },
];

export const C10U04L5_TEACHING = {
  workedExample:
    "Give the most specific family for each: −8, 0, 3/4, √5, 12, √81. Step 1: Evaluate first: √81 = 9. Never classify a radical before you know its value. Step 2: Walk the nesting boxes, most specific first. 12 and √81 = 9 are counting numbers -> natural (and therefore also whole, integer, rational, real). Step 3: 0 is whole but not natural. −8 is an integer but not whole. 3/4 is rational but not an integer. √5 is irrational (5 is not a perfect square) — it sits outside the rational box but inside the reals. Say it plainly: the families nest. Every natural is an integer; every integer is rational; rationals and irrationals together make the reals. Classify the VALUE, not the costume it arrives in.",
  selfExplanation: {
    prompt: "Why is √81 classified as a natural number when it is written with a radical sign?",
    choices: [
      "Because classification follows the value: √81 = 9, and 9 is a counting number — the radical was just its outfit",
      "Because all radicals count as naturals",
      "Because any number written with a radical sign is irrational until it is simplified away",
    ],
    answer: "Because classification follows the value: √81 = 9, and 9 is a counting number — the radical was just its outfit",
  },
  paired: "Most specific family for: −3/1, √36, 0.5, −√4. -> −3/1 = −3: integer. √36 = 6: natural. 0.5: rational. −√4 = −2: integer.",
  faded:
    "\"√49 belongs to the naturals because √49 = ___, and 6/2 belongs to the naturals because 6/2 = ___ — in both cases the ___ decides, not the form.\" -> 7; 3; value",
};

export const C10U04L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Give the most specific family (natural, whole, integer, rational, or irrational) for each: 0; −13; 12/4; √13; 0.5.",
    answer: "0: whole. −13: integer. 12/4: natural (12/4 = 3). √13: irrational. 0.5: rational.", accept: ["0: whole, −13: integer, 12/4: natural, √13: irrational, 0.5: rational"],
    wrongFeedback: "Evaluate the costumes first: 12/4 = 3, a counting number — natural. The rest: 0 is whole (not natural), −13 is an integer, √13 is irrational (13 is not a perfect square), and 0.5 is rational. Classify the VALUE, never the written form.",
    hints: [
      "Two of these are wearing costumes — evaluate them before classifying.",
      "Ask of each value: Is it a counting number? If not, is it 0? If not, is it a negative whole? If not, can it be written as a ratio of integers?",
      "12/4 simplifies to a counting number, and 13 is not a perfect square — those two settle the tricky pair.",
    ],
  },
  {
    n: 2, type: "short",
    question: "True or false, with a reason: \"Every integer is a rational number.\"",
    answer: "True", accept: ["True — any integer n can be written as the ratio n/1, so every integer is rational (the integer box sits inside the rational box)"],
    wrongFeedback: "Rational means writable as a ratio of two integers. Every integer n is n/1 — for example −7 = −7/1 — so every integer passes the test: true. The integer box sits inside the rational box.",
    hints: [
      "What is the test for being rational?",
      "Write −7 as a fraction with denominator 1. Does it pass?",
      "If the trick works for −7, it works for every integer — state the general form n = n/1.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which number is an integer but NOT a whole number?",
    choices: ["0", "−6", "6/3", "√9"], answer: "−6",
    wrongFeedback: "Evaluate the costumes: 6/3 = 2 and √9 = 3 are naturals, and 0 is whole. An integer that is NOT whole must be negative — only −6 qualifies.",
    hints: [
      "Whole numbers are 0 and the positives — you need something outside that set but inside the integers.",
      "Evaluate C and D: what whole values are hiding there?",
      "6/3 = 2 and √9 = 3 are naturals in costume; 0 is whole. One option is a negative whole value.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Order from least to greatest: 3, ∛30, 22/7, √10, 3.2.",
    answer: "3 < ∛30 < 22/7 < √10 < 3.2", accept: ["3, ∛30, 22/7, √10, 3.2"],
    wrongFeedback: "Approximate before ordering: ∛30 ≈ 3.11, 22/7 ≈ 3.143, √10 ≈ 3.16. Lined up — 3.00, 3.11, 3.143, 3.16, 3.20 — the order is 3 < ∛30 < 22/7 < √10 < 3.2. Guessing the irrationals' places is where this item bites.",
    hints: [
      "Approximate each irrational to two decimals before you touch the order.",
      "∛30: cube 3.1 and 3.2 (29.791 and 32.768) — 30 hugs the lower cube. √10 you know from L4.",
      "Line the decimals up: 3.00, 3.11, 3.143, 3.16, 3.20 — read the order off the line.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A carpenter cuts four pieces with lengths √14 m, 3.7 m, 15/4 m and 3.6 m. List the pieces from shortest to longest.",
    answer: "3.6 m, 3.7 m, √14 m, 15/4 m", accept: ["3.6 m < 3.7 m < √14 m < 15/4 m"],
    wrongFeedback: "Convert everything to decimals: 15/4 = 3.75 and √14 ≈ 3.74 (3.74² = 13.9876). The close call is the last pair — √14 falls just short of 3.75 — giving 3.6 m, 3.7 m, √14 m, 15/4 m.",
    hints: [
      "Convert the fraction to a decimal and approximate the radical.",
      "√14: 3.7² = 13.69 and 3.8² = 14.44 — 14 is closer to 13.69, so √14 ≈ 3.7; refine once: 3.74² = 13.9876.",
      "With √14 ≈ 3.74 and 15/4 = 3.75, the four decimals sort themselves — write the pieces in that order.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Which is larger, √7 or 8/3? Justify your answer by squaring.",
    answer: "8/3 is larger", accept: ["8/3 is larger ((√7)² = 7; (8/3)² = 64/9 = 7.111… > 7, and both numbers are positive, so the bigger square means the bigger number)"],
    wrongFeedback: "Square both (both numbers are positive): (√7)² = 7, while (8/3)² = 64/9 = 7.111…. The bigger square belongs to the bigger number, so 8/3 is larger than √7 — the decimals (2.646 vs 2.667) make this easy to call backwards.",
    hints: [
      "Decimals are close here (2.646 vs 2.667) — squaring makes the gap undeniable. What is (√7)² by definition?",
      "Square 8/3 carefully: numerator and denominator each get squared.",
      "Compare 7 with 64/9 as a decimal or by cross-multiplying (63/9 vs 64/9).",
    ],
  },
  {
    n: 7, type: "short",
    question: "Order from least to greatest: −2.5, −√5, −2.",
    answer: "−2.5 < −√5 < −2", accept: ["−2.5, −√5, −2"],
    wrongFeedback: "√5 ≈ 2.24, so −√5 ≈ −2.24. With negatives, the number FARTHEST from zero is the least: −2.5 < −√5 < −2. Ordering by absolute value without flipping is the trap.",
    hints: [
      "Find √5 first: 2.2² = 4.84 and 2.3² = 5.29 bracket it.",
      "√5 ≈ 2.24, so −√5 ≈ −2.24.",
      "On the negative side, the largest absolute value is the least number: place 2.5, 2.24 and 2.0 by distance from zero, then flip.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Dev classifies 22/7 as irrational, arguing: \"π is irrational, and 22/7 = π, so 22/7 is irrational.\" Find Dev's mistake and give the correct classification of 22/7.",
    answer: "22/7 is rational", accept: ["Dev's equality is false: 22/7 is only an approximation of π (22/7 ≈ 3.1429, while π ≈ 3.1416). 22/7 itself is a ratio of two integers, so by definition it is rational — its decimal, 3.142857142857…, repeats with period 6. π is irrational; its famous approximation is not."],
    wrongFeedback: "22/7 is NOT equal to π - it is a close approximation (3.1429… vs 3.1416…). Judge the number itself: 22/7 is a ratio of two integers, so it is rational, and its decimal repeats with period 6.",
    hints: [
      "Compute 22/7 as a decimal to six places and compare it with π ≈ 3.1416. Equal, or just close?",
      "Apply the definition directly: is 22/7 a ratio of two integers?",
      "A ratio of integers is rational no matter what it approximates — the classification belongs to the number itself, not to its famous neighbour.",
    ],
  },
  {
    n: 9, type: "mc",
    question: "Which set contains ONLY irrational numbers?",
    choices: ["{√3, π, √16}", "{√3, π, 0.1010010001…}", "{√3, ∛8, π}", "{π, 22/7, √5}"], answer: "{√3, π, 0.1010010001…}",
    wrongFeedback: "Each rival set hides one rational: √16 = 4 in the first, ∛8 = 2 in the third, and 22/7 (a ratio of two integers) in the fourth. The surviving set's decimal member never terminates and never repeats a block — all three of its members are irrational.",
    hints: [
      "Each wrong set has exactly one impostor — find a rational hiding in A, C and D.",
      "Evaluate the radicals: √16 and ∛8 come out whole. And Q8 just settled what 22/7 is.",
      "The surviving set's decimal member never terminates and never repeats a block.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A student claims: \"√(45/5) is irrational, because it is written with a radical sign.\" Decide whether the claim is correct, justify your decision, and state every family the number belongs to.",
    answer: "Wrong - √(45/5) = 3; natural (also whole, integer, rational, real)", accept: ["The claim is wrong - √(45/5) = 3, a natural number (also whole, integer, rational and real)", "Wrong; 3; natural", "The claim is wrong. Simplify inside first: 45/5 = 9, and √9 = 3. The number's value is 3, so it is rational — in fact it is a natural number, and therefore also whole, integer, rational and real. A radical sign in the form never decides the family; the value does."],
    wrongFeedback: "Simplify before you classify: 45/5 = 9 and √9 = 3. The VALUE is 3 - a natural number (also whole, integer, rational, real). A radical sign in the written form never decides the family; the value does.",
    hints: [
      "Before classifying any radical, what does this unit keep telling you to do first?",
      "Do the division under the radical: 45/5 = 9. Now the radicand is a perfect square.",
      "Evaluate the root; the value is a counting number — name every box in the organizer that contains it.",
    ],
  },
];
