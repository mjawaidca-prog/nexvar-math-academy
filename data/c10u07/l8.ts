// Lesson C10U07 L8 - transcribed from curriculum/content/C10U07-linear-relations-functions.md
import type { PracticeItem } from "../u04";

export const C10U07L8_GOAL =
  "I can rewrite a linear relation among slope-intercept form, general form (integers, A >= 0), and slope-point form; recognize equivalent equations of the same line; and extract slope and intercepts from any form.";

export const C10U07L8_VOCAB = [
  { term: "Slope-intercept form", def: "y = mx + b: displays the slope m and the y-intercept b directly." },
  { term: "General form", def: "Ax + By + C = 0, with A, B, C integers and A >= 0 by convention (if A = 0, it is written By + C = 0 with B > 0)." },
  { term: "Slope-point form", def: "y - y1 = m(x - x1): displays the slope m and one point (x1, y1) on the line." },
  { term: "Equivalent linear relations", def: "different equations that have exactly the same graph (every point satisfying one satisfies the others)." },
];

export const C10U07L8_TEACHING = {
  workedExample:
    "Convert y = 2x + 3 to general form. Move everything to one side: subtract 2x and 3 - or, keeping A positive, write 2x - y + 3 = 0. Check the convention: A = 2, B = -1, C = 3 - all integers, A >= 0. Verify equivalence with a point: (0, 3) is on y = 2x + 3; in the general form: 2(0) - 3 + 3 = 0. With a fraction: y = (1/2)x - 4. First clear the fraction by multiplying everything by 2: 2y = x - 8. Then rearrange: x - 2y - 8 = 0 (A = 1 >= 0).",
  selfExplanation: {
    prompt: "Multiplying every term by 2 when clearing a fraction does not change the line because...",
    choices: [
      "It produces an equivalent equation - the same points satisfy it, since both sides were scaled equally",
      "Fractions are not allowed in any equation",
    ],
    answer: "It produces an equivalent equation - the same points satisfy it, since both sides were scaled equally",
  },
  paired:
    "Convert y = -3x + 1 to general form. -> 3x + y - 1 = 0 (add 3x to both sides: 3x + y = 1, then subtract 1)",
  faded:
    "\"Convert y = 4x - 5 to general form: ___ x - y - ___ = 0.\" -> 4x - y - 5 = 0",
};

export const C10U07L8_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Rewrite y = (1/2)x - 4 in general form, following the convention (integers, A >= 0).",
    answer: "x - 2y - 8 = 0",
    accept: ["x - 2y - 8 = 0"],
    hints: [
      "Clear the fraction first - multiply every term by 2.",
      "2y = x - 8. Now bring all terms to one side, keeping A positive: x - 2y - 8 = 0.",
      "x - 2y - 8 = 0 (check with (0, -4): 0 + 8 - 8 = 0).",
    ],
  },
  {
    n: 2, type: "short",
    question: "Rewrite 3x + 2y - 6 = 0 in slope-intercept form.",
    answer: "y = -3/2 x + 3",
    accept: ["y = -3/2 x + 3", "y = -1.5x + 3"],
    hints: [
      "Isolate y: move the x-term and the constant to the right.",
      "2y = -3x + 6. Divide every term by 2.",
      "y = -3/2 x + 3.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which is the general form of y = -x + 5, following the convention?",
    choices: ["-x - y + 5 = 0", "x + y - 5 = 0", "x + y + 5 = 0", "y = x - 5"],
    answer: "x + y - 5 = 0",
    hints: [
      "General form needs all terms on one side AND A >= 0.",
      "Move x left: x + y = 5 -> x + y - 5 = 0. The first option has a negative A; the third has the constant's sign wrong; the fourth is not general form and is a different line.",
      "x + y - 5 = 0.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Write the slope-point form of the line with slope -2 through (3, 4).",
    answer: "y - 4 = -2(x - 3)",
    accept: ["y - 4 = -2(x - 3)"],
    hints: [
      "Substitute m, x1, y1 into y - y1 = m(x - x1) - mind the signs: x - 3 because x1 = 3.",
      "y - 4 = -2(x - 3).",
      "As stated.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Convert y - 1 = (2/3)(x + 3) to slope-intercept form.",
    answer: "y = (2/3)x + 3",
    accept: ["y = (2/3)x + 3", "y = 2/3 x + 3"],
    hints: [
      "Expand the bracket: (2/3)(x + 3) = (2/3)x + 2.",
      "y - 1 = (2/3)x + 2 -> add 1 to both sides.",
      "y = (2/3)x + 3. (Check with x = -3: (2/3)(-3) + 3 = 1 - the point (-3, 1) is the form's built-in point.)",
    ],
  },
  {
    n: 6, type: "mc",
    question: "Which of the following are equivalent to y = 2x - 6?",
    choices: ["2x - y - 6 = 0", "y - 4 = 2(x - 5)", "x - (1/2)y - 3 = 0", "All of A-C"],
    answer: "All of A-C",
    hints: [
      "Test each: convert to slope-intercept form, or substitute a known point such as (0, -6).",
      "The first rearranges to y = 2x - 6. The second expands to y = 2x - 10 + 4 = 2x - 6. The third doubles to 2x - y - 6 = 0 - the same as the first.",
      "All three are the same line.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A line is given in general form: 2x + y - 4 = 0. Find its slope and both intercepts, to describe its graph.",
    answer: "y = -2x + 4: slope -2; y-intercept (0, 4); x-intercept (2, 0).",
    accept: ["Slope -2; intercepts (0, 4) and (2, 0)", "-2; (0, 4); (2, 0)"],
    hints: [
      "Convert to slope-intercept form first - every fact is readable there.",
      "y = -2x + 4. Slope -2, b = 4. x-intercept: 0 = -2x + 4 -> x = 2.",
      "Slope -2; intercepts (0, 4) and (2, 0).",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Converting y = -3x + 1 to general form, Ana writes 3x + y + 1 = 0. Find her error and give the correct form, verifying with the point (0, 1).",
    answer: "Ana moved the constant with the wrong sign. Correct: 3x + y - 1 = 0. Verification: the line passes through (0, 1); Ana's form gives 0 + 1 + 1 = 2, not 0, while the correct form gives 0 + 1 - 1 = 0.",
    accept: ["3x + y - 1 = 0", "Ana changed the constant's sign wrongly; correct form 3x + y - 1 = 0"],
    hints: [
      "Test Ana's equation with a point you know is on the line, e.g. (0, 1).",
      "Ana's: 3(0) + 1 + 1 = 2, not 0 - her equation describes a different line; the slip is the sign of the constant when it crosses the equals sign.",
      "3x + y - 1 = 0, verified at (0, 1).",
    ],
  },
  {
    n: 9, type: "short",
    question: "Write the vertical line x = -2 and the horizontal line y = 5 in general form, following the convention.",
    answer: "x + 2 = 0 (A = 1, B = 0); y - 5 = 0 (A = 0 case: written By + C = 0 with B = 1 > 0).",
    accept: ["x + 2 = 0; y - 5 = 0", "x + 2 = 0 and y - 5 = 0"],
    hints: [
      "General form allows a missing variable - that term's coefficient is 0.",
      "x = -2 -> x + 2 = 0. y = 5 -> y - 5 = 0.",
      "As stated; both follow the integer / A >= 0 convention.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A line is given in slope-point form: y + 2 = 4(x - 1). (a) Write it in slope-intercept form. (b) Write it in general form. (c) Verify both answers using the point (1, -2).",
    answer: "(a) y = 4x - 6. (b) 4x - y - 6 = 0. (c) Point (1, -2): slope-intercept: 4(1) - 6 = -2; general: 4(1) - (-2) - 6 = 0 - both check out.",
    accept: ["(a) y = 4x - 6 (b) 4x - y - 6 = 0", "y = 4x - 6; 4x - y - 6 = 0"],
    hints: [
      "The built-in point of slope-point form is (1, -2); expand the bracket to start part (a).",
      "y + 2 = 4x - 4 -> y = 4x - 6. For (b), move all terms left: 4x - y - 6 = 0.",
      "Verify (1, -2) in both forms - both check out.",
    ],
  },
];
