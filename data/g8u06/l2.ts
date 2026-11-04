// Lesson G8U06 L2 - transcribed from curriculum/content/G8U06-inequalities.md
import type { PracticeItem } from "../u04";

export const G8U06L2_GOAL =
  "I can test any value in an inequality - substituting carefully, evaluating both sides, and letting the true/false result decide - including boundary values, negatives, fractions and decimals.";

export const G8U06L2_VOCAB = [
  { term: "Solution (of an inequality)", def: "any value of the variable that makes the inequality a true statement. There are usually infinitely many." },
  { term: "Substitute", def: "replace the variable with a chosen value, keeping every operation and sign exactly as written." },
  { term: "Verify", def: "carry out the substitution and the comparison, and state the verdict: solution or not a solution." },
  { term: "Boundary value", def: "the number the variable is compared with; testing it separates strict from non-strict behaviour." },
];

export const G8U06L2_TEACHING = {
  workedExample:
    "Is 5 a solution of x + 4 ≤ 9? Step 1 (substitute): replace x with 5: 5 + 4 ≤ 9. Step 2 (evaluate): 5 + 4 = 9, so the statement is 9 ≤ 9. Step 3 (compare): ≤ means \"less than or equal to\" - 9 is equal to 9, so the statement is TRUE. Step 4 (verdict): 5 is a solution. Notice: 5 is exactly the boundary case, and it passes because the inequality is non-strict.",
  selfExplanation: {
    prompt: "In the check 9 ≤ 9, the verdict is \"true\" because...",
    choices: [
      "≤ accepts equality as well as \"less than\"",
      "Equal numbers are close enough",
    ],
    answer: "≤ accepts equality as well as \"less than\"",
  },
  paired: "Is 6 a solution of 2x - 1 < 10? -> No: 2(6) - 1 = 11, and 11 < 10 is false.",
  faded:
    "\"Is 1/2 a solution of x - 3 ≥ -3? Substitute: 1/2 - 3 = ______. Compare with -3: the statement is ______, so 1/2 ______ a solution.\" -> -2.5; true (-2.5 ≥ -3); is",
};

export const G8U06L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 7 a solution of x - 2 > 4? Show the substitution.",
    answer: "Yes", accept: ["Yes - 7 - 2 = 5, and 5 > 4 is true"],
    hints: [
      "Replace x with 7 everywhere it appears.",
      "7 - 2 = 5. Is 5 > 4?",
      "5 > 4 is true, so 7 is a solution.",
    ],
    wrongFeedback:
      "The routine is substitute, evaluate, compare, verdict - a \"yes\" needs the evaluated statement to be true, not just computed.",
  },
  {
    n: 2, type: "mc",
    question: "Which value is a solution of x ≤ -3?",
    choices: ["-2", "0", "-3", "3"], answer: "-3",
    hints: [
      "Test the boundary option first: does -3 satisfy x ≤ -3?",
      "-3 ≤ -3 is true (equality). -2 ≤ -3 is false.",
      "-3 works.",
    ],
    wrongFeedback:
      "-2 is the near-miss: -2 sits to the RIGHT of -3, so -2 ≤ -3 is false. Only values at or left of -3 qualify - and \"at\" counts because ≤ is non-strict.",
  },
  {
    n: 3, type: "short",
    question: "Is 0 a solution of 4x + 1 < 1? Show the substitution.",
    answer: "No", accept: ["No - 4(0) + 1 = 1, and 1 < 1 is false"],
    hints: [
      "Substitute 0: what is 4(0) + 1?",
      "The statement becomes 1 < 1. Is a number ever less than itself?",
      "1 < 1 is false, so 0 is not a solution.",
    ],
    wrongFeedback:
      "This is the strict boundary trap: the computed value landed exactly on the boundary, and < never accepts equality.",
  },
  {
    n: 4, type: "short",
    question: "Is -4 a solution of x/2 ≥ -2? Show the substitution.",
    answer: "Yes", accept: ["Yes - -4/2 = -2, and -2 ≥ -2 is true (equality, allowed by ≥)", "Yes, -2 >= -2 is true"],
    hints: [
      "x/2 with x = -4 means -4 / 2.",
      "-4 / 2 = -2. Compare -2 with -2 using ≥.",
      "-2 ≥ -2 is true, so -4 is a solution.",
    ],
    wrongFeedback:
      "Divide first, then compare: -4 / 2 = -2 exactly. Landing exactly on the boundary passes a non-strict test.",
  },
  {
    n: 5, type: "short",
    question: "Test x = 10 and x = 12 in 3x - 5 ≤ 25. Which are solutions?",
    answer: "x = 10 only", accept: ["x = 10 only - 3(10) - 5 = 25 and 25 ≤ 25 is true; 3(12) - 5 = 31 and 31 ≤ 25 is false", "10 is a solution; 12 is not"],
    hints: [
      "Substitute 10 first: 3(10) - 5 = ?",
      "25 ≤ 25 - true or false? Now substitute 12: 3(12) - 5 = 31.",
      "10 is a solution (boundary, non-strict); 12 is not.",
    ],
    wrongFeedback:
      "Run the full routine separately for each value; the two values were chosen to land one exactly on the boundary and one past it.",
  },
  {
    n: 6, type: "mc",
    question: "Which value is NOT a solution of -2x ≤ 8?",
    choices: ["-4", "0", "-5", "3"], answer: "-5",
    hints: [
      "Substitute each value; watch the signs when multiplying two negatives.",
      "-4 gives 8 ≤ 8, true. 0 gives 0 ≤ 8, true. -5 gives 10 ≤ 8 - true or false? 3 gives -6 ≤ 8, true.",
      "Only -5 fails - it is NOT a solution.",
    ],
    wrongFeedback:
      "Test all four - three pass. The trap is sign arithmetic: -2 x (-5) = +10, and 10 ≤ 8 is false. -4 passes exactly on the boundary: -2 x (-4) = 8 ≤ 8.",
  },
  {
    n: 7, type: "short",
    question: "Is 2.5 a solution of x + 1.5 > 4? Show the substitution.",
    answer: "No", accept: ["No - 2.5 + 1.5 = 4.0, and 4.0 > 4 is false"],
    hints: [
      "Add first: 2.5 + 1.5 = ?",
      "The statement is now 4 > 4. Compare a number with itself under a strict symbol.",
      "4 > 4 is false, so 2.5 is not a solution.",
    ],
    wrongFeedback:
      "The sum lands exactly on the boundary 4, and > is strict: equality is a fail, however close the decimals look.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Devon says: \"5 is NOT a solution of x - 2 ≥ 3, because 5 - 2 = 3 and 3 is not greater than 3.\" Find Devon's mistake and give the correct verdict.",
    answer: "5 IS a solution", accept: ["Devon's arithmetic is right but his comparison rule is wrong. ≥ means \"greater than OR EQUAL TO\": 3 ≥ 3 is true, so 5 IS a solution. He treated a non-strict inequality as if it were strict.", "Devon dropped the \"or equal to\"; 3 ≥ 3 is true, so 5 is a solution"],
    hints: [
      "Check Devon's arithmetic first: is 5 - 2 = 3?",
      "Now read the symbol: what does the line under ≥ add?",
      "3 ≥ 3 is true, so 5 is a solution; Devon dropped the \"or equal to.\"",
    ],
    wrongFeedback:
      "Separate the two steps: the evaluation (5 - 2 = 3) is correct - the error is in reading ≥. Equality passes a non-strict test.",
  },
  {
    n: 9, type: "short",
    question: "A delivery drone may carry a package only if its mass m (kg) satisfies m ≤ 2.5. Test a 2.5 kg package and a 2.75 kg package: which may fly?",
    answer: "The 2.5 kg package may fly; the 2.75 kg package may not", accept: ["The 2.5 kg package may fly (2.5 ≤ 2.5 is true - the limit itself is allowed); the 2.75 kg package may not (2.75 ≤ 2.5 is false)", "2.5 kg flies; 2.75 kg does not"],
    hints: [
      "Substitute 2.5: is 2.5 ≤ 2.5 true?",
      "Substitute 2.75: is 2.75 ≤ 2.5 true?",
      "2.5 kg flies (boundary allowed); 2.75 kg does not.",
    ],
    wrongFeedback:
      "\"May carry if m ≤ 2.5\" includes the exact limit, because ≤ is non-strict. Test each mass by substitution.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "For the inequality 5 - x < 3, test x = 1, x = 2 and x = 4. State which values are solutions, showing every substitution.",
    answer: "Only x = 4", accept: ["Only x = 4. x = 1: 5 - 1 = 4, and 4 < 3 is false. x = 2: 5 - 2 = 3, and 3 < 3 is false (strict boundary). x = 4: 5 - 4 = 1, and 1 < 3 is true.", "x = 4 only"],
    hints: [
      "Substitute x = 1 and x = 2 first; compare each result with 3.",
      "x = 1 gives 4 (fails); x = 2 gives 3 (fails - equal, but < is strict).",
      "x = 4 gives 1 < 3, true - only x = 4 is a solution.",
    ],
    wrongFeedback:
      "Three separate routines - do not let one verdict bleed into the next. Watch x = 2: it lands exactly on the boundary, and this symbol is strict.",
  },
];
