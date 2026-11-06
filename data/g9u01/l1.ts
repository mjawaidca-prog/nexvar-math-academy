// Lesson G9U01 L1 - transcribed from curriculum/content/G9U01-real-numbers-sets.md
import type { PracticeItem } from "../u04";

export const G9U01L1_GOAL =
  "I can name the number sets, describe each one, and place any real number in the smallest set it belongs to - and justify the placement.";

export const G9U01L1_VOCAB = [
  { term: "Set", def: "a collection of elements (objects). A set is written in braces: A = {2, 4, 6, 8}." },
  { term: "Rational number", def: "a number that can be written as a/b, where a and b are integers and b ≠ 0. Every terminating or repeating decimal is rational. The set of rationals is Q." },
  { term: "Irrational number", def: "a number that CANNOT be written as a ratio of two integers. Its decimal never terminates and never repeats. The set of irrationals is Q′." },
  { term: "Real number", def: "every number on the number line: rationals and irrationals together. The set of reals is R." },
];

export const G9U01L1_TEACHING = {
  workedExample:
    "Build the chain with one number per region. Step 1: 4 is a natural number (N = {1, 2, 3, ...}), so 4 ∈ N. Step 2: 0 is not natural in our convention, but 0 joins the whole numbers - the natural numbers together with 0. Every natural number is also whole. Step 3: -6 is an integer (Z = {..., -2, -1, 0, 1, 2, ...}). Every whole number is an integer. Step 4: 3/4 is a rational number - it is already written as a ratio of integers. Every integer is rational too, because n = n/1. Step 5: √2 cannot be written as a ratio of integers, so √2 is irrational (Q′). Step 6: All five numbers are real numbers (R): R is Q and Q′ together. Say it plainly: the sets nest - N ⊆ whole ⊆ Z ⊆ Q ⊆ R, and Q′ ⊆ R. Q and Q′ share no numbers at all; together they fill R.",
  selfExplanation: {
    prompt: "Why is every natural number automatically an integer, but not every integer a natural number?",
    choices: [
      "The integers contain all the natural numbers plus 0 and the negatives; a negative integer like -3 is in Z but not in N",
      "Natural numbers are bigger than integers",
      "Because natural numbers are a separate set that sits beside the integers",
    ],
    answer: "The integers contain all the natural numbers plus 0 and the negatives; a negative integer like -3 is in Z but not in N",
  },
  paired: "Does -11 belong to N? To Z? To R? -> No; yes; yes (-11 is a negative integer, and every integer is real).",
  faded:
    "\"The number 0 belongs to these sets: whole numbers, ______, ______ and ______, but not to ______ or ______.\" -> integers (Z); rationals (Q); reals (R); naturals (N); irrationals (Q′)",
};

export const G9U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Name the smallest set that contains 17.",
    answer: "Natural numbers (N)", accept: ["N", "The natural numbers", "Natural numbers"],
    hints: [
      "Is 17 a counting number, or something else first?",
      "Picture the nested Venn: which is the innermost region 17 lands in?",
      "17 ∈ N, and N is inside every other set named - the innermost region is the smallest set.",
    ],
    wrongFeedback:
      "17 counts upward from 1, so it starts in N. Smaller set wins: don't stop at 'integer' just because 17 is also one.",
  },
  {
    n: 2, type: "short",
    question: "Name ALL the sets that contain -8.",
    answer: "Integers (Z), rationals (Q), reals (R)", accept: ["Z, Q, R", "Integers, rationals and reals", "Integers (Z), rationals (Q) and reals (R)"],
    hints: [
      "Run the checklist: natural? whole? integer? rational? irrational? real?",
      "On the number line, -8 is a marked integer point; points like that are also a/b with b = 1.",
      "-8 passes integer, and every integer also passes rational and real - three sets.",
    ],
    wrongFeedback:
      "Negative numbers are never natural or whole. But -8 = -8/1, so it IS rational - integers are always rational.",
  },
  {
    n: 3, type: "mc",
    question: "Which number is irrational?",
    choices: ["0.121212...", "√5", "-7/3", "√16"], answer: "√5",
    hints: [
      "Test each option against the definition: can it be written as a/b?",
      "Evaluate or expand each: A repeats \"12\"; C is already a/b; D is a perfect-square root.",
      "Only one option has a decimal that never terminates and never repeats.",
    ],
    wrongFeedback:
      "A repeats, so it is rational. C is a ratio of integers. D is √16 = 4, a natural number. Only √5 can never be written as a ratio of integers.",
  },
  {
    n: 4, type: "short",
    question: "(a) Give a rational number that is NOT an integer. (b) Give an integer that is NOT a whole number.",
    answer: "(a) e.g. 2/3 (b) e.g. -1", accept: ["2/3 and -1", "(a) 2/3 (b) -1"],
    hints: [
      "For (a), you need a/b form but not a whole value; for (b), you need Z without reaching 0 or above.",
      "Think of the Venn: (a) lives in Q but outside Z; (b) lives in Z but outside the whole numbers.",
      "A fraction like 2/3 sits in the Q-only ring; a negative like -1 sits in the Z-only ring.",
    ],
    wrongFeedback:
      "(a) A fraction between integers works - it is a/b form but not in Z. (b) You need a negative: whole numbers stop at 0.",
  },
  {
    n: 5, type: "short",
    question: "A ribbon's length is √10 m. Is this length rational or irrational?",
    answer: "Irrational", accept: ["Irrational - 10 is not a perfect square, so √10's decimal never terminates and never repeats; it cannot be written as a/b"],
    visual: {
      kind: "numberLine",
      min: 2.5, max: 4.5, step: 0.5,
      points: [{ value: 3, label: "3 (3² = 9)" }, { value: 3.16, label: "?", tone: "attention" }, { value: 4, label: "4 (4² = 16)" }],
      caption:
        "The bracket the hints build: 9 < 10 < 16 traps √10 between 3 and 4, nearer 3 — it never lands on a whole number. Whether a number trapped like this can be written as a/b is the classification you must state.",
    },
    hints: [
      "Does √10 have an exact value? Which perfect squares bracket 10?",
      "9 < 10 < 16, so 3 < √10 < 4 - it never lands on a whole number, and its decimal goes on without repeating.",
      "A root of a non-perfect square cannot be written as a ratio of integers.",
    ],
    wrongFeedback:
      "Check whether the root evaluates exactly. √9 and √16 do; √10 does not - roots of non-perfect squares are irrational.",
  },
  {
    n: 6, type: "short",
    question: "True or false: \"Every integer is a rational number.\"",
    answer: "True", accept: ["True - -13 = -13/1, a ratio of two integers, so -13 ∈ Q"],
    hints: [
      "What form must a rational number take?",
      "Rewrite -13 with denominator 1.",
      "-13/1 has integer top and bottom with bottom ≠ 0, which is exactly the definition.",
    ],
    wrongFeedback:
      "Write the integer over 1. If it fits the form a/b with b ≠ 0, it is rational - and every integer fits.",
  },
  {
    n: 7, type: "mc",
    question: "Which statement is TRUE?",
    choices: ["Some irrational numbers are integers", "Every whole number is a natural number", "0 is a rational number", "π is rational"], answer: "0 is a rational number",
    hints: [
      "Test each statement against the Venn diagram, one region at a time.",
      "A claims an overlap that does not exist; B fails at the single number 0; D fails on π's decimal.",
      "Only one statement survives all four checks - find it by elimination.",
    ],
    wrongFeedback:
      "A: no - Q′ and Z share no numbers. B: 0 is whole but not natural (N starts at 1). D: π's decimal never repeats. C works because 0 = 0/1.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jae says: \"√9 is irrational because it is written with a square root sign.\" Find Jae's mistake and give the correct classification of √9.",
    answer: "√9 = 3, a natural number (N)", accept: ["Natural numbers (N)", "√9 = 3, a natural number (rational, real)", "Mistake: the symbol does not decide - the value does. √9 = 3 exactly, so √9 is a natural number"],
    hints: [
      "What is √9 worth, exactly?",
      "Evaluate first: √9 = 3. Now classify 3.",
      "Jae classified the symbol; classifying the value 3 puts it in the innermost set.",
    ],
    wrongFeedback:
      "Evaluate first, classify second. A root sign only signals irrationality when the root has no exact value, like √2 or √5.",
  },
  {
    n: 9, type: "short",
    question: "Overnight the temperature falls to -4.5 °C. To which sets does -4.5 belong? Name all of them.",
    answer: "Rationals (Q) and reals (R) only", accept: ["Q and R", "Rational and real", "Rationals and reals"],
    hints: [
      "Is -4.5 on an integer point, or between points?",
      "Between points rules out Z - but -4.5 = -9/2 fits a/b form.",
      "A terminating decimal is rational, and every rational is real: two sets.",
    ],
    wrongFeedback:
      "-4.5 sits between integers, so it is out of Z. But it terminates as a decimal, so it is a ratio (-9/2): rational, and therefore real.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Give the smallest set for each: 5/5, -0.25, √3, 0.",
    answer: "Natural; rational; irrational; whole", accept: ["5/5 = 1 -> natural numbers (N); -0.25 -> rationals (Q); √3 -> irrationals (Q′); 0 -> whole numbers", "Natural; rational; irrational; whole"],
    hints: [
      "Evaluate each disguise first: what is 5/5 worth?",
      "-0.25 terminates; √3 does not evaluate exactly; 0 is the whole-number boundary case.",
      "Innermost regions: 1 -> N; -0.25 -> Q; √3 -> Q′; 0 -> whole.",
    ],
    wrongFeedback:
      "Evaluate before you classify: 5/5 is just 1 in disguise, and 0 is whole but not natural. Justifications must use the definitions (a/b form, or decimal behaviour), not the way the number is written.",
  },
];
