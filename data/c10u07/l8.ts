// Lesson C10U07 L8 - transcribed from curriculum/content/C10U07-linear-relations-functions.md
import type { PracticeItem } from "../u04";
import type { C10U07LessonData } from "./index";

export const C10U07L8_GOAL =
  "I can rewrite a linear relation among slope-intercept form, general form (integers, A >= 0), and slope-point form; recognize equivalent equations of the same line; and extract slope and intercepts from any form.";

export const C10U07L8_VOCAB = [
  { term: "Slope-intercept form", def: "y = mx + b: displays the slope m and the y-intercept b directly." },
  { term: "General form", def: "Ax + By + C = 0, with A, B, C integers and A >= 0 by convention (if A = 0, it is written By + C = 0 with B > 0)." },
  { term: "Slope-point form", def: "y - y1 = m(x - x1): displays the slope m and one point (x1, y1) on the line." },
  { term: "Equivalent linear relations", def: "different equations that have exactly the same graph (every point satisfying one satisfies the others)." },
];

export const C10U07L8_TEACHING: C10U07LessonData["teaching"] = {
  workedExample:
    "Convert y = 2x + 3 to general form. Move everything to one side: subtract 2x and 3 - or, keeping A positive, write 2x - y + 3 = 0. Check the convention: A = 2, B = -1, C = 3 - all integers, A >= 0. Verify equivalence with a point: (0, 3) is on y = 2x + 3; in the general form: 2(0) - 3 + 3 = 0. With a fraction: y = (1/2)x - 4. First clear the fraction by multiplying everything by 2: 2y = x - 8. Then rearrange: x - 2y - 8 = 0 (A = 1 >= 0).",
  selfExplanation: {
    prompt: "Multiplying every term by 2 when clearing a fraction does not change the line because...",
    choices: [
      "It produces an equivalent equation - the same points satisfy it, since both sides were scaled equally",
      "Fractions are not allowed in any equation",
      "Because moving a term across the equals sign never changes its sign",
    ],
    answer: "It produces an equivalent equation - the same points satisfy it, since both sides were scaled equally",
  },
  paired:
    "Convert y = -3x + 1 to general form. -> 3x + y - 1 = 0 (add 3x to both sides: 3x + y = 1, then subtract 1)",
  faded:
    "\"Convert y = 4x - 5 to general form: ___ x - y - ___ = 0.\" -> 4x - y - 5 = 0",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [-1, 3],
      yRange: [-1, 8],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [0, 3],
          p2: [2, 7],
          tone: "a",
          label: "y = 2x + 3",
        },
        {
          p1: [0, 3],
          p2: [2, 7],
          tone: "a",
          label: "2x − y + 3 = 0",
          coincident: true,
        },
      ],
      points: [
        {
          at: [0, 3],
          label: "(0, 3)",
        },
      ],
      caption: "One line wearing two names: the solid line is y = 2x + 3, and the dashed line drawn exactly on top of it is its general form, 2x − y + 3 = 0. They are not two lines — every point of one is a point of the other, which is what equivalent means. The marked point (0, 3) checks in both forms: 2(0) − 3 + 3 = 0.",
    },
    paired: {
      kind: "graph",
      xRange: [-1, 2],
      yRange: [-3, 4],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [0, 1],
          p2: [1, -2],
          tone: "a",
          label: "y = −3x + 1",
        },
        {
          p1: [0, 1],
          p2: [1, -2],
          tone: "a",
          label: "3x + y − 1 = 0",
          coincident: true,
        },
      ],
      points: [
        {
          at: [0, 1],
          label: "(0, 1)",
        },
      ],
      caption: "The paired conversion drawn: y = −3x + 1 as a solid line, and 3x + y − 1 = 0 dashed exactly over it — one line, two forms. Adding 3x to both sides and subtracting 1 moved the terms; it never moved the line.",
    },
  },
};

export const C10U07L8_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Rewrite y = (1/3)x + 2 in general form, following the convention (integers, A >= 0).",
    answer: "x - 3y + 6 = 0",
    accept: ["x - 3y + 6 = 0"],
    hints: [
      "Clear the fraction first - multiply every term by 3.",
      "3y = x + 6. Now bring all terms to one side, keeping A positive: x - 3y + 6 = 0.",
      "x - 3y + 6 = 0 (check with (0, 2): 0 - 6 + 6 = 0).",
    ],
    wrongFeedback: "Clear the fraction first: multiplying y = (1/3)x + 2 by 3 gives 3y = x + 6, and moving every term left gives x - 3y + 6 = 0. Check at (0, 2): 0 - 6 + 6 = 0.",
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
    wrongFeedback: "Isolate y: 2y = -3x + 6, then divide every term by 2: y = -3/2 x + 3. The slope is the x-coefficient AFTER isolating, not the 3 in the general form.",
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
    wrongFeedback: "Apply the convention (integers, A >= 0): x + y - 5 = 0. The option -x - y + 5 = 0 describes the same line but breaks the convention (A negative) - the stem asks for the conventional form.",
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
    wrongFeedback: "Slope-point form is y - y1 = m(x - x1) with the point (3, 4) and slope -2: y - 4 = -2(x - 3). The coordinates enter with MINUS signs - that is the form's built-in trap.",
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
    wrongFeedback: "Expand the slope-point form: y = (2/3)(x + 3) + 1 = (2/3)x + 2 + 1 = (2/3)x + 3. The built-in point is (-3, 1) - check your answer there: (2/3)(-3) + 3 = 1.",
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
    wrongFeedback: "Verify each form at a point on the line, e.g. (0, -6): 2(0) - (-6) - 6 = 0; (0, -6) in y - 4 = 2(x - 5) gives -10 = -10; 0 - (1/2)(-6) - 3 = 0. All three check out, so the answer is All of A-C - test each one; do not stop at the first that works.",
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
    wrongFeedback: "Convert first: 2x + y - 4 = 0 gives y = -2x + 4, so slope -2; y-intercept (0, 4); set y = 0 for the x-intercept (2, 0). All three descriptors come from the one conversion.",
    visual: {
      kind: "graph",
      xRange: [-1, 3],
      yRange: [-2, 6],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [0, 4],
          p2: [2, 0],
          tone: "a",
          label: "2x + y − 4 = 0",
        },
      ],
      caption: "The graph of the line as given, 2x + y − 4 = 0. Neither crossing is marked — describing this graph means producing the slope and both intercepts yourself, and the slope-intercept form is where all three are easiest to read.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Converting y = -2x + 5 to general form, Ana writes 2x + y + 5 = 0. Find her error and give the correct form, verifying with the point (0, 5).",
    answer: "2x + y - 5 = 0",
    accept: ["Ana moved the constant with the wrong sign. Correct: 2x + y - 5 = 0. Verification: the line passes through (0, 5); Ana's form gives 0 + 5 + 5 = 10, not 0, while the correct form gives 0 + 5 - 5 = 0.", "Ana changed the constant's sign wrongly; correct form 2x + y - 5 = 0"],
    hints: [
      "Test Ana's equation with a point you know is on the line, e.g. (0, 5).",
      "Ana's: 2(0) + 5 + 5 = 10, not 0 - her equation describes a different line; the slip is the sign of the constant when it crosses the equals sign.",
      "2x + y - 5 = 0, verified at (0, 5).",
    ],
    wrongFeedback: "Move the constant with its sign flipped by the move, not changed in place: y = -2x + 5 becomes 2x + y - 5 = 0. Check at (0, 5): Ana's form gives 10, not 0; the correct form gives 0.",
    visual: {
      kind: "graph",
      xRange: [-1, 3],
      yRange: [-2, 7],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [0, 5],
          p2: [2, 1],
          tone: "a",
          label: "y = −2x + 5",
        },
      ],
      points: [
        {
          at: [0, 5],
          label: "(0, 5)",
        },
      ],
      caption: "The line Ana started from, y = −2x + 5, with her checking point (0, 5) marked — the point the worked verification uses. Test Ana's general form at this point first: a correct form must give 0 there. Then write the correct form and run the same test on it.",
    },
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
    wrongFeedback: "Vertical line x = -2: general form x + 2 = 0 (B = 0). Horizontal line y = 5: y - 5 = 0 - the A = 0 case is written with B > 0 by the convention. Neither line has both terms.",
    visual: {
      kind: "graph",
      xRange: [-4, 2],
      yRange: [0, 6],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [-2, 0],
          p2: [-2, 6],
          tone: "a",
        },
        {
          p1: [-4, 5],
          p2: [2, 5],
          tone: "b",
        },
      ],
      caption: "The two special lines: the upright one (tone a) holds its x value at −2 everywhere, and the level one (tone b) holds its y value at 5. Each general form is missing one variable entirely — that missing term's coefficient is 0, and the convention still applies to the term that remains. (The crossing of the two lines is unmarked: it belongs to neither answer.)",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A line is given in slope-point form: y + 2 = 4(x - 1). (a) Write it in slope-intercept form. (b) Write it in general form. (c) Verify both answers using the point (1, -2).",
    answer: "(a) y = 4x - 6 (b) 4x - y - 6 = 0",
    accept: ["y = 4x - 6; 4x - y - 6 = 0", "(a) y = 4x - 6. (b) 4x - y - 6 = 0. (c) Point (1, -2): slope-intercept: 4(1) - 6 = -2; general: 4(1) - (-2) - 6 = 0 - both check out."],
    hints: [
      "The built-in point of slope-point form is (1, -2); expand the bracket to start part (a).",
      "y + 2 = 4x - 4 -> y = 4x - 6. For (b), move all terms left: 4x - y - 6 = 0.",
      "Verify (1, -2) in both forms - both check out.",
    ],
    wrongFeedback: "Expand the slope-point form: y + 2 = 4x - 4, so (a) y = 4x - 6. Then (b) 4x - y - 6 = 0. Verify both at the given point (1, -2) before you trust either form.",
  },
];
