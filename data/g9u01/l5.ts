// Lesson G9U01 L5 - transcribed from curriculum/content/G9U01-real-numbers-sets.md
import type { PracticeItem } from "../u04";

export const G9U01L5_GOAL =
  "I can classify, notate, order and combine real numbers and sets without falling for the unit's standard traps: disguised values, boundary errors, double-counted unions and repeating decimals.";

export const G9U01L5_VOCAB = [
  { term: "Number-set chain", def: "N ⊆ whole ⊆ Z ⊆ Q ⊆ R, with Q′ ⊆ R and Q ∩ Q′ = ∅." },
  { term: "Set-builder notation", def: "{x | domain, rule}: apply BOTH parts; test the boundary." },
  { term: "Subset", def: "A ⊆ B when every element of A is in B; one counterexample defeats it." },
  { term: "Venn diagram", def: "nested regions for the number sets; overlapping regions for two sets' union and intersection." },
];

export const G9U01L5_TEACHING = {
  workedExample:
    "Classify -√16. Step 1: Evaluate the disguise: √16 = 4, so -√16 = -4. Step 2: Classify the VALUE: -4 is an integer (also rational and real). Say it plainly: sign and root symbol are decoration. Value first, set second.",
  selfExplanation: {
    prompt: "Why is 5/5 a natural number?",
    choices: [
      "Because 5/5 = 1 exactly, and 1 ∈ N - the value decides",
      "Because fractions are natural numbers",
      "Because fractions are a separate set from the natural numbers, whatever they equal",
    ],
    answer: "Because 5/5 = 1 exactly, and 1 ∈ N - the value decides",
  },
  paired: "Smallest set for √25 -> √25 = 5: natural (N).",
  faded:
    "\"-0.75 belongs to ______ and ______ only.\" -> rationals (Q); reals (R)",
};

export const G9U01L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Give the smallest set containing -√25.",
    answer: "Integers (Z)", accept: ["Z", "Integers", "The integers"],
    hints: [
      "Strip the disguise: what is √25?",
      "Now attach the negative sign and classify the plain number -5.",
      "-5 is in Z, Q, R - the smallest of those is Z.",
    ],
    wrongFeedback:
      "Two disguises at once: evaluate the root (5), then apply the sign (-5). A negative integer is the value - classify that.",
  },
  {
    n: 2, type: "mc",
    question: "Which number belongs to Q but NOT to Z?",
    choices: ["-4", "0.5", "6/3", "√9"], answer: "0.5",
    hints: [
      "Evaluate C and D before judging them.",
      "6/3 = 2 ∈ Z; √9 = 3 ∈ Z; -4 ∈ Z.",
      "Only one option is a non-integer that still fits a/b form.",
    ],
    wrongFeedback:
      "C and D are disguises: 6/3 = 2 and √9 = 3, both integers. -4 is an integer. Only 0.5 is rational without being an integer.",
  },
  {
    n: 3, type: "short",
    question: "List {x | x ∈ Z, -4 < x ≤ -1}.",
    answer: "{-3, -2, -1}", accept: ["-3, -2, -1"],
    hints: [
      "Test each endpoint against its own symbol: -4 against <, -1 against ≤.",
      "-4 fails, -1 passes; list the integers from just above -4 up to -1.",
      "The list is -3, -2, -1.",
    ],
    wrongFeedback:
      "Mixed boundaries: -4 is EXCLUDED (strict <) but -1 is INCLUDED (≤). Negative sets are where boundary errors hide - test each endpoint against its symbol.",
  },
  {
    n: 4, type: "short",
    question: "True or false: \"Q′ ⊆ Q.\"",
    answer: "False", accept: ["False. Q′ and Q are disjoint subsets of R: Q ∩ Q′ = ∅, and Q ∪ Q′ = R", "False - Q and Q' are disjoint"],
    hints: [
      "Can one number be in both Q and Q′? What would its decimal have to do?",
      "A decimal can't both repeat and never repeat.",
      "The two sets partition R without overlapping: Q ∩ Q′ = ∅.",
    ],
    wrongFeedback:
      "No number is both rational and irrational - a decimal either repeats/terminates or it doesn't. Both sets sit inside R, side by side.",
  },
  {
    n: 5, type: "short",
    question: "A garden hose has length √15 m. Classify √15, and name the two consecutive integers it lies between.",
    answer: "Irrational; between 3 and 4", accept: ["Irrational, between 3 and 4", "Irrational; 3 and 4"],
    hints: [
      "Is 15 a perfect square? Which perfect squares surround it?",
      "9 < 15 < 16.",
      "Non-perfect square under a root -> irrational, and the root lies between 3 and 4.",
    ],
    wrongFeedback:
      "15 is not a perfect square, so the root never evaluates exactly - irrational. Bracket it: 3² = 9 < 15 < 16 = 4².",
  },
  {
    n: 6, type: "short",
    question: "Let A = {1, 2, 3} and B = {2, 3, 4, 5}. Find (a) A ∪ B (b) A ∩ B.",
    answer: "(a) {1, 2, 3, 4, 5} (b) {2, 3}", accept: ["A ∪ B = {1, 2, 3, 4, 5}; A ∩ B = {2, 3}", "{1, 2, 3, 4, 5} and {2, 3}"],
    hints: [
      "Which elements are on both lists?",
      "2 and 3 are shared; 1 is A-only; 4 and 5 are B-only.",
      "Intersection = the shared pair; union = all five numbers, shared ones once.",
    ],
    wrongFeedback:
      "Shared elements 2 and 3 go in the intersection, and appear ONCE in the union. If your union has 7 elements, the overlap was double-counted.",
  },
  {
    n: 7, type: "mc",
    question: "Which ordering is correct?",
    choices: ["0.3 < 1/3 < 0.34", "1/3 < 0.3 < 0.34", "0.34 < 1/3 < 0.35", "1/3 < 0.34 < 0.3"], answer: "0.3 < 1/3 < 0.34",
    hints: [
      "Convert 1/3 to a decimal with at least 4 places.",
      "1/3 ≈ 0.3333 - place it among 0.3, 0.34, 0.35.",
      "0.3 < 0.3333 < 0.34 fits exactly one option.",
    ],
    wrongFeedback:
      "1/3 = 0.3333... - it sits between 0.3 and 0.34, nearer 0.34 but below it. B and C both misplace it; convert to decimals before judging any ordering.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leah says: \"-√36 is irrational because it has a negative sign AND a square root sign.\" Find both errors and classify -√36 correctly.",
    answer: "-√36 = -6, an integer", accept: ["Integer (rational, real)", "-√36 = -6, an integer", "Error 1: the root evaluates - √36 = 6. Error 2: sign is irrelevant to rationality. -√36 = -6, an integer (rational, real)"],
    hints: [
      "Evaluate √36. Then ask: does a negative sign ever affect the a/b test?",
      "-√36 = -6 = -6/1.",
      "Both of Leah's 'reasons' are about appearance; the value -6 is an integer.",
    ],
    wrongFeedback:
      "Classify values, not decorations. Evaluate the root first, then ask the only question that matters: can the value be written as a/b? -6 = -6/1 - yes.",
  },
  {
    n: 9, type: "short",
    question: "Write in set-builder notation: the integers from -5 to 5 inclusive. State whether the set is finite or infinite.",
    answer: "{x | -5 ≤ x ≤ 5, x ∈ Z}; finite", accept: ["{x | x ∈ Z, -5 ≤ x ≤ 5}; finite (11 elements)", "{x | -5 <= x <= 5, x in Z}; finite"],
    hints: [
      "'Inclusive' translates to which inequality symbols?",
      "≤ on both sides, domain Z.",
      "Count -5, -4, ..., 5: eleven values - a list that ends is finite.",
    ],
    wrongFeedback:
      "'Inclusive' at both ends means ≤ twice. The set stops at both ends, so it is finite - count if unsure: -5 to 5 is 11 integers.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Consider the numbers -2, 0, 4/2, √8, 1.25. (a) Give the smallest set for each. (b) Order them from least to greatest.",
    answer: "(a) Z; whole; N; Q′; Q (b) -2 < 0 < 1.25 < 4/2 < √8", accept: ["(a) Z; whole; N; Q′; Q (b) -2, 0, 1.25, 4/2, √8", "-2 < 0 < 1.25 < 2 < √8"],
    hints: [
      "Evaluate 4/2 and estimate √8 (2.8² = 7.84, 2.83² ≈ 8.01) before anything else.",
      "Values: -2, 0, 2, ≈2.83, 1.25.",
      "Sorted: -2, 0, 1.25, 2, 2.83 - now attach the original forms.",
    ],
    wrongFeedback:
      "Evaluate every disguise before either part: 4/2 = 2 (natural, not 'a fraction, so rational-only'), and √8 ≈ 2.83 puts it last, past 2. Each part is marked on the evaluated values.",
  },
];
