// Lesson G8U10 L4 - transcribed from curriculum/content/G8U10-linear-functions.md
import type { PracticeItem } from "../u04";
import type { G8U10LessonData } from "./index";

export const G8U10L4_GOAL =
  "I can compare lines by their slopes - equal slopes (with different intercepts) mean parallel, and slopes that are negative reciprocals mean perpendicular - and I can prove that a linear function with slope m != 0 has exactly one x-intercept.";

export const G8U10L4_VOCAB = [
  { term: "Parallel lines", def: "lines in a plane that never meet; for graphs, they have equal slopes and different y-intercepts." },
  { term: "Perpendicular lines", def: "lines that meet at a right angle (90 degrees)." },
  { term: "Negative reciprocal", def: "of a slope m: flip the fraction and change the sign. The negative reciprocal of 3 is -1/3; of -2/5 it is 5/2. Perpendicular slopes are negative reciprocals of each other, and their product is -1." },
  { term: "Exactly one solution", def: "an equation like mx = -b (m != 0) has a single value of x that works; this is the engine of the x-intercept proof in this lesson." },
];

export const G8U10L4_TEACHING: G8U10LessonData["teaching"] = {
  workedExample:
    "Line 1 is y = 2x + 1. Line 2 is described by two points: (0, -3) and (2, 1). Step 1: Line 2's slope: rise = 1 - (-3) = 4, run = 2, slope = 2. Step 2: The slopes are equal (2 and 2) and the y-intercepts differ (1 vs -3), so the lines climb identically and start at different heights - they can never meet. They are parallel. Now turn one line: the line y = -(1/2)x + 4 has slope -1/2. Compare with slope 2: -1/2 is the negative reciprocal of 2 (flip 2/1 to 1/2, change the sign), and 2 x (-1/2) = -1. Lines whose slopes multiply to -1 meet at a right angle: they are perpendicular. Say it plainly: slope comparison is a complete test. Equal -> parallel. Negative reciprocals -> perpendicular. Anything else -> the lines meet at some ordinary angle.",
  selfExplanation: {
    prompt: "Slopes 3 and -3 are NOT perpendicular because...",
    choices: [
      "Perpendicular needs the negative reciprocal (-1/3), not just the opposite sign",
      "Perpendicular lines must both have positive slopes",
      "Because opposite slopes always make the lines parallel instead",
    ],
    answer: "Perpendicular needs the negative reciprocal (-1/3), not just the opposite sign",
  },
  paired: "Are the lines y = 3x - 2 and the line through (0, 5) and (1, 8) parallel? -> Yes - the second line's slope is (8 - 5)/(1 - 0) = 3, equal to the first line's slope, and the intercepts differ (5 vs -2).",
  faded:
    "\"A line perpendicular to y = 5x + 1 has slope ___\" -> -1/5",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [-1, 4],
      yRange: [-4, 8],
      xStep: 1,
      yStep: 1,
      lines: [{ p1: [0, 1], p2: [3, 7], tone: "a", label: "y = 2x + 1" }, { p1: [0, -3], p2: [2, 1], tone: "b" }],
      points: [{ at: [0, -3], label: "(0, −3)" }, { at: [2, 1], label: "(2, 1)" }],
      caption: "Line 1 (tone a) is y = 2x + 1. Line 2 (tone b) is drawn through its two given points, (0, −3) and (2, 1): its slope is (1 − (−3)) / 2 = 2. Equal slopes, different y-intercepts (1 vs −3) — the lines climb identically from different heights and can never meet: parallel. (The worked example's second act — a line of slope −½, the negative reciprocal of 2 — is carried in the text; two lines fill this figure.)",
    },
    paired: {
      kind: "graph",
      xRange: [-1, 3],
      yRange: [-3, 9],
      xStep: 1,
      yStep: 1,
      lines: [{ p1: [0, -2], p2: [2, 4], tone: "a", label: "y = 3x − 2" }, { p1: [0, 5], p2: [1, 8], tone: "b" }],
      points: [{ at: [0, 5], label: "(0, 5)" }, { at: [1, 8], label: "(1, 8)" }],
      caption: "The second line (tone b) through (0, 5) and (1, 8) has slope (8 − 5) / (1 − 0) = 3 — equal to y = 3x − 2's slope — and its intercept, 5, differs from −2. Equal slopes, different intercepts: yes, parallel.",
    },
  },
};

export const G8U10L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Line A: y = 5x - 1. Line B: y = 5x + 7. Are the lines parallel, perpendicular, or neither?",
    answer: "Parallel - equal slopes (5 and 5) and different y-intercepts.", accept: ["Parallel"],
    hints: [
      "Read each line's slope from its equation.",
      "Both slopes are 5; the intercepts are -1 and +7.",
      "Equal slopes with different intercepts is the definition of one of the three relationships - name it.",
    ],
    wrongFeedback:
      "Compare the two ingredients separately: slopes first, then intercepts. Equal slopes alone don't finish the job if the intercepts also match.",
    visual: {
      kind: "graph",
      xRange: [-2, 2],
      yRange: [-8, 14],
      xStep: 1,
      yStep: 2,
      lines: [
        { p1: [-1, -6], p2: [1, 4], tone: "a", label: "y = 5x − 1" },
        { p1: [-1, 2], p2: [1, 12], tone: "b", label: "y = 5x + 7" },
      ],
      caption: "Both lines drawn. Compare the two ingredients separately: first the slopes (read each coefficient), then the y-intercepts. Equal slopes finish the job only if the intercepts also differ — name the relationship.",
    },
  },
  {
    n: 2, type: "short",
    question: "Give the slope of a line perpendicular to y = 3x + 2.",
    answer: "-1/3",
    hints: [
      "You need the negative reciprocal of 3.",
      "Write 3 as the fraction 3/1 before flipping it.",
      "Flip 3/1 and attach a negative sign.",
    ],
    wrongFeedback:
      "Flip the fraction AND change the sign: the negative reciprocal of 3 (which is 3/1) is -1/3, not -3.",
    visual: {
      kind: "graph",
      xRange: [-1, 3],
      yRange: [-3, 9],
      xStep: 1,
      yStep: 1,
      lines: [{ p1: [0, 2], p2: [2, 8], tone: "a", label: "y = 3x + 2" }],
      caption: "The given line, y = 3x + 2. Its perpendicular is NOT drawn — its slope is your answer. You need the negative reciprocal of 3: write 3 as 3/1, flip it, and change the sign.",
    },
  },
  {
    n: 3, type: "mc",
    question: "Which line is perpendicular to y = -2x + 5?",
    choices: ["y = -2x - 1", "y = 2x + 3", "y = (1/2)x + 1", "y = -(1/2)x + 4"], answer: "y = (1/2)x + 1",
    hints: [
      "First compute the target slope: the negative reciprocal of -2.",
      "Flipping -2/1 gives -1/2; changing the sign gives +1/2.",
      "Find the option whose x-coefficient is +1/2.",
    ],
    wrongFeedback:
      "The perpendicular slope must be the negative reciprocal of -2, which is +1/2. A has the same slope (parallel); B and D keep the wrong sign after flipping.",
  },
  {
    n: 4, type: "short",
    question: "A line is parallel to y = -4x + 9 and passes through (0, -2). Write its equation.",
    answer: "y = -4x - 2", accept: ["y=-4x-2"],
    hints: [
      "What does a parallel line copy from the original, and what does it change?",
      "The slope -4 is copied; the new line crosses the y-axis at the given point, so b = -2.",
      "Assemble y = mx + b with the copied slope and the new intercept.",
    ],
    wrongFeedback:
      "Parallel lines keep the slope; the point given sits on the y-axis, so it hands you the new intercept directly.",
    visual: {
      kind: "graph",
      xRange: [-1, 3],
      yRange: [-3, 10],
      xStep: 1,
      yStep: 1,
      lines: [{ p1: [0, 9], p2: [2, 1], tone: "a", label: "y = −4x + 9" }],
      points: [{ at: [0, -2], label: "(0, −2)" }],
      caption: "The original line (tone a), and the marked point (0, −2) the new line must pass through. A parallel line COPIES the slope and changes the intercept — and because the given point sits on the y-axis, it hands you the new b directly. The new line is yours to write, so it is not drawn.",
    },
  },
  {
    n: 5, type: "short",
    question: "A garden path follows the line y = (3/4)x + 2. A second path crosses it at a right angle. What is the slope of the second path?",
    answer: "-4/3",
    hints: [
      "\"Right angle\" is the everyday phrase for which relationship?",
      "That relationship is decided by slopes: negative reciprocals.",
      "Flip the fraction 3/4 and change its sign.",
    ],
    wrongFeedback:
      "\"Right angle\" is the everyday word for perpendicular. Flip 3/4 and change its sign.",
    visual: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 6],
      xStep: 1,
      yStep: 1,
      axisLabels: { x: "distance (m)", y: "height (m)" },
      lines: [{ p1: [0, 2], p2: [4, 5], tone: "a", label: "y = (3/4)x + 2" }],
      caption: "The garden path: y = (3/4)x + 2. The second path crosses it at a right angle — 'right angle' is the everyday phrase for perpendicular, and perpendicular is decided by slopes: flip the fraction 3/4 and change its sign.",
    },
  },
  {
    n: 6, type: "short",
    question: "Find the x-intercept of y = 5x + 15 as an ordered pair.",
    answer: "(-3, 0)", accept: ["(-3,0)"],
    hints: [
      "An x-intercept has y = 0. Put 0 in for y.",
      "0 = 5x + 15 gives 5x = -15.",
      "Divide -15 by 5 and write the result as a point with 0 in the second position.",
    ],
    wrongFeedback:
      "Set y = 0: 5x + 15 = 0, so 5x = -15. Don't drop the sign - a line with positive slope and positive intercept crosses the x-axis on the negative side.",
    visual: {
      kind: "graph",
      xRange: [-4, 1],
      yRange: [-5, 20],
      xStep: 1,
      yStep: 5,
      lines: [{ p1: [-3, 0], p2: [0, 15], tone: "a", label: "y = 5x + 15" }],
      points: [{ at: [0, 15] }],
      caption: "The line y = 5x + 15, with its y-axis crossing marked. The x-intercept is NOT marked: it has y = 0, so set y = 0 and solve 5x = −15 — and don't drop the sign: a line with positive slope and positive intercept crosses the x-axis on the negative side.",
    },
  },
  {
    n: 7, type: "mc",
    question: "How many x-intercepts does the graph of y = -2x + 6 have?",
    choices: ["0", "1", "2", "Infinitely many"], answer: "1",
    hints: [
      "Check the condition from the proof: is the slope zero or not?",
      "The slope is -2, not zero, so mx = -b will have a solution - and equations like it never have two.",
      "Pick the count that \"exactly one solution\" describes.",
    ],
    wrongFeedback:
      "The slope is -2 != 0, so the proof applies: mx = -b has exactly one solution. (Here it is x = 3.)",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"The lines y = 2x + 1 and y = -2x + 4 are perpendicular, because their slopes are opposites.\" Find the error and state the correct relationship.",
    answer: "Neither parallel nor perpendicular", accept: ["Neither", "Error: perpendicular requires negative RECIPROCALS. The negative reciprocal of 2 is -1/2, not -2. These lines are neither parallel nor perpendicular."],
    hints: [
      "Multiply the two slopes: 2 x (-2). What should the product be for perpendicular lines?",
      "The product here is -4. Perpendicular needs -1.",
      "The missing ingredient is the reciprocal: the slope perpendicular to 2 is built from 1/2 with a sign change - so Sam's pair fails, and the lines are in the third category.",
    ],
    wrongFeedback:
      "Opposite signs are only half the recipe. What must you do to the fraction itself? Check the product: 2 x (-2) = -4, not -1.",
    visual: {
      kind: "graph",
      xRange: [-1, 3],
      yRange: [-1, 8],
      xStep: 1,
      yStep: 1,
      lines: [
        { p1: [0, 1], p2: [2, 5], tone: "a", label: "y = 2x + 1" },
        { p1: [0, 4], p2: [2, 0], tone: "b", label: "y = −2x + 4" },
      ],
      caption: "Sam's two lines drawn. Opposite slopes are only half the perpendicular recipe — multiply them: 2 × (−2) = −4, and perpendicular needs −1. The missing ingredient is the reciprocal: the slope perpendicular to 2 is built from 1/2 with a sign change. So which of the three relationships is this?",
    },
  },
  {
    n: 9, type: "short",
    question: "Using y = mx + b with m != 0, explain why the graph cannot have TWO different x-intercepts.",
    answer: "Setting y = 0 gives mx = -b, which has exactly one solution, x = -b/m. Two different x-intercepts would need two different solutions to that one equation - impossible.", accept: ["mx = -b has exactly one solution (x = -b/m), so there can be only one x-intercept", "mx = -b has just one solution"],
    hints: [
      "Start from the definition of an x-intercept: y = 0.",
      "Substituting into y = mx + b and rearranging gives mx = -b.",
      "Since m != 0, divide: there is only one possible x. Two intercepts would mean two solutions to that equation - state why that cannot happen.",
    ],
    wrongFeedback:
      "Build the argument from the definition: an x-intercept is where y = 0. Substitute, rearrange, and count the solutions.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A classmate claims: \"The line y = 4 has an x-intercept, because every line crosses both axes.\" Evaluate the claim.",
    answer: "False - y = 4 has no x-intercept", accept: ["The claim is false. y = 4 is horizontal (m = 0). Setting y = 0 gives 0 = 4, which has NO solution, so the line never meets the x-axis. The exactly-one-x-intercept result requires m != 0.", "False - y = 4 has no x-intercept because m = 0", "The claim is false; y = 4 never crosses the x-axis", "y = 4 never meets the x-axis"],
    hints: [
      "Apply the proof's first step to y = 4: set y = 0.",
      "You get the statement 0 = 4. Can any x make that true?",
      "The proof breaks at the division step because the slope here is 0 - connect that failure to the missing x-intercept.",
    ],
    wrongFeedback:
      "Test the claim with the proof's own method: set y = 0 in y = 4 and try to solve. What goes wrong, and which condition of the proof has failed?",
    visual: {
      kind: "graph",
      xRange: [-3, 3],
      yRange: [-1, 6],
      xStep: 1,
      yStep: 1,
      lines: [{ p1: [-3, 4], p2: [3, 4], tone: "a", label: "y = 4" }],
      caption: "The line y = 4: flat, at height 4, running parallel to the x-axis below it — it never comes down to meet it. Test the claim with the proof's own method: set y = 0 in y = 4 and try to solve. Which condition of the proof has failed?",
    },
  },
];
