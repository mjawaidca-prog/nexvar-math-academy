// Lesson G9U04 L3 - transcribed from curriculum/content/G9U04-quadratics-inequalities.md
import type { PracticeItem } from "../u04";

export const G9U04L3_GOAL =
  "I can explain what the solution set of a linear inequality is - an infinite range of values, not a single number - test whether a given value is a solution, and solve simple linear inequalities using the addition and positive-multiplication properties, verifying with a member and a non-member.";

export const G9U04L3_VOCAB = [
  { term: "Inequality", def: "a statement comparing two expressions with <, >, ≤, or ≥, like 3x - 2 < 20 (review from Grade 8)." },
  { term: "Solution set", def: "the set of ALL values that make the inequality true. For an equation it was a list you could finish; for an inequality it is a range you describe." },
  { term: "Satisfies", def: "a value satisfies an inequality if substituting it makes the statement true: 6 satisfies 3x - 2 < 20 because 16 < 20." },
  { term: "Boundary value", def: "the value where the two sides would be EQUAL (for 3x ≥ 12, the boundary is x = 4, because 3(4) = 12). Whether the boundary itself counts as a solution depends on the symbol: ≤ and ≥ include it; < and > exclude it." },
];

export const G9U04L3_TEACHING = {
  workedExample:
    "Which of -2, 0, 3, 6 satisfy 2x - 1 ≥ 5? Test each by substitution: -2: 2(-2) - 1 = -5. Is -5 ≥ 5? No. 0: 2(0) - 1 = -1. Is -1 ≥ 5? No. 3: 2(3) - 1 = 5. Is 5 ≥ 5? YES - ≥ includes equality. 6: 2(6) - 1 = 11. Is 11 ≥ 5? Yes. Say it plainly: an equation's solution was a value you could point at. An inequality's solution is a whole crowd - every value on one side of a boundary. You never list them all; you describe the set, and you test membership one value at a time by substitution.",
  selfExplanation: {
    prompt: "3 satisfies 2x - 1 ≥ 5 even though it makes the two sides equal, because...",
    choices: [
      "The symbol ≥ means \"greater than OR equal to\" - equality is included",
      "Rounding is allowed in inequalities",
    ],
    answer: "The symbol ≥ means \"greater than OR equal to\" - equality is included",
  },
  paired: "Is 0 a solution of 5 - 2x > 1? -> Yes: 5 - 2(0) = 5, and 5 > 1 (and note the strict symbol: equality would NOT have counted)",
  faded:
    "\"Test x = 2 in x - 7 < -4: 2 - 7 = -5, and the statement -5 < -4 is ___ (true/false), so 2 ___ (is/is not) a solution.\" -> true; is",
};

export const G9U04L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 8 a solution of x - 3 > 4? Show the test.",
    answer: "Yes: 8 - 3 = 5, and 5 > 4", accept: ["Yes", "Yes, 5 > 4"],
    hints: [
      "\"Is a solution\" is a substitution question - what do you replace, and where?",
      "Replace x with 8 in the left side only, then compare the result with 4.",
      "Evaluate 8 - 3 and compare it with 4 using the strict symbol.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Is -2 a solution of 2x + 1 ≥ -3? Show the test.",
    answer: "Yes: 2(-2) + 1 = -3, and -3 ≥ -3 (the boundary counts because the symbol is ≥)",
    accept: ["Yes", "Yes, -3 ≥ -3"],
    hints: [
      "Substitute and evaluate the left side first - what number do you get?",
      "The result lands exactly ON the boundary -3. Does ≥ include its boundary?",
      "Evaluate 2(-2) + 1, then decide the ≥ statement with equality included.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which value is NOT a solution of x < 6?",
    choices: ["5.9", "0", "6", "-3"], answer: "6",
    hints: [
      "Test each value against the strict symbol - one of them fails.",
      "Three values are strictly less than 6; one is EQUAL to 6, and strict < excludes its boundary.",
      "Find the option whose value fails \"strictly less than 6.\"",
    ],
  },
  {
    n: 4, type: "short",
    question: "Solve x + 9 < 15.",
    answer: "x < 6",
    hints: [
      "Which inverse operation isolates x, and does the symbol change when you use it?",
      "Undo +9 by subtracting 9 from both sides; the addition property keeps the symbol.",
      "Subtract 9 from 15 and write the resulting range for x.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Solve 5x ≥ 35.",
    answer: "x ≥ 7",
    hints: [
      "x is multiplied by 5 - the inverse operation is...? And is 5 positive or negative?",
      "Dividing by a positive keeps ≥.",
      "Divide 35 by 5 and write the range with the unchanged symbol.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A bus can carry at most 48 students. 31 students are already aboard. Let n be the number of additional students who can board. Write an inequality for n and solve it.",
    answer: "31 + n ≤ 48, so n ≤ 17 - at most 17 more students", accept: ["n ≤ 17", "At most 17 more students"],
    hints: [
      "\"At most 48\" - which symbol says \"48 or fewer\"? Build: aboard already + n more ≤ capacity.",
      "31 + n ≤ 48. Undo the +31 the way L3 solves.",
      "Subtract 31 from 48 and state the answer as \"at most\" language.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Solve 2x - 3 > 7, then list three different solutions.",
    answer: "x > 5; any three values greater than 5 (e.g., 6, 7.5, 100)",
    accept: ["x > 5 (e.g. 6, 7, 8)"],
    hints: [
      "Two operations dress up x: +/- and x. Undo them in reverse order, as in equation solving.",
      "Add 3 first: 2x > 10. Then divide by the positive 2.",
      "Divide 10 by 2 for the boundary; then choose any three values strictly beyond it - a decimal and a large number both count.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lena says -3 is NOT a solution of x + 4 ≤ 1, \"because -3 + 4 = 1, and the answer has to be LESS than 1, not equal to it.\" Explain Lena's error and settle whether -3 is a solution.",
    answer: "Lena's reading of the symbol is wrong: ≤ means \"less than OR equal to,\" so equality counts. Test: -3 + 4 = 1, and 1 ≤ 1 is true - -3 IS a solution.",
    accept: ["-3 IS a solution (1 ≤ 1 is true)"],
    hints: [
      "Lena's arithmetic is right; her claim about the symbol is the suspect. What does the bar under ≤ add?",
      "The bar adds \"or equal to.\" Her computed value sits exactly on the boundary - and this symbol includes its boundary.",
      "Re-evaluate the statement -3 + 4 ≤ 1 with equality allowed, and state the corrected conclusion.",
    ],
    wrongFeedback:
      "The bar under the symbol is doing work: ≤ means \"less than OR EQUAL TO.\" The boundary value satisfies it - test -3 in x + 4 ≤ 1 and watch 1 ≤ 1 come out true.",
  },
  {
    n: 9, type: "short",
    question: "Movie tickets cost $12 each. Sam has $100 and must keep at least $16 for snacks. What is the greatest number of tickets Sam can buy? Model with an inequality and solve it.",
    answer: "7 tickets (12t + 16 ≤ 100, so 12t ≤ 84, so t ≤ 7)", accept: ["7 tickets", "t ≤ 7"],
    hints: [
      "Total spending is tickets plus the $16 kept aside, and it cannot pass $100. Let t be the tickets and write it.",
      "12t + 16 ≤ 100. Undo in reverse order: the +16 comes off first.",
      "Subtract 16 from 100, then divide by 12 - the result is the largest whole number of tickets.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Solve 4x - 7 < 21. Then verify your solution set by testing one value that should work and the boundary value, which should not.",
    answer: "4x < 28, so x < 7. Verification: member x = 6: 4(6) - 7 = 17 < 21. Boundary x = 7: 4(7) - 7 = 21 < 21 is false - correctly excluded by the strict symbol.",
    accept: ["x < 7"],
    hints: [
      "Undo in reverse order: which operation comes off first, the -7 or the x4?",
      "Add 7: 4x < 28. Divide by the positive 4 - symbol unchanged.",
      "Divide 28 by 4 for the boundary; then substitute the boundary itself and one smaller value into the ORIGINAL inequality, and read both results against the strict symbol.",
    ],
  },
];
