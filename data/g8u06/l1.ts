// Lesson G8U06 L1 - transcribed from curriculum/content/G8U06-inequalities.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U06L1_GOAL =
  "I can tell whether an inequality is strict or non-strict, and I can model any inequality with <, >, ≤ or ≥ on a number line - the right dot, at the right number, shading the right way.";

export const G8U06L1_VOCAB = [
  { term: "Inequality", def: "a comparison of two numbers or expressions using <, >, ≤ or ≥. Unlike an equation, it usually has a whole range of solutions, not one value." },
  { term: "Strict inequality", def: "uses < or >. The boundary value itself does NOT make it true: 3 > 3 is false." },
  { term: "Non-strict inequality", def: "uses ≤ or ≥. The boundary value DOES make it true, because \"or equal to\" is included: 3 ≥ 3 is true." },
  { term: "Ray", def: "the number-line picture of an inequality: a dot at the boundary value with shading running off in one direction, forever." },
];

export const G8U06L1_TEACHING = {
  workedExample:
    "Compare x > 3 and x ≥ 3 by testing the boundary, 3 itself. Step 1: Substitute 3 into x > 3: is 3 > 3 true? No - a number is never greater than itself. So 3 is not a solution of x > 3. The inequality is strict. Step 2: Substitute 3 into x ≥ 3: is 3 ≥ 3 true? Yes - ≥ means \"greater than or equal to,\" and 3 is equal to 3. So 3 is a solution of x ≥ 3. The inequality is non-strict. Step 3: Test a value past the boundary, 4: 4 > 3 true, 4 ≥ 3 true - both work. The two inequalities differ at exactly one point: the boundary itself. Say it plainly: the whole strict/non-strict question is settled by one test - does the boundary value itself work?",
  selfExplanation: {
    prompt: "x ≤ 10 is non-strict because...",
    choices: [
      "The boundary 10 is itself a solution: 10 ≤ 10 is true",
      "≤ is a friendlier symbol",
      "Because 10 is the largest solution, and largest values are always included",
    ],
    answer: "The boundary 10 is itself a solution: 10 ≤ 10 is true",
  },
  paired: "Classify x < -2 as strict or non-strict, and test the boundary to prove it. -> Strict: -2 < -2 is false, so -2 is not a solution.",
  faded:
    "\"For x ≥ -5: substitute the boundary -5: -5 ≥ -5 is ______ (true/false), so -5 ______ (is / is not) a solution, and the inequality is ______.\" -> true; is; non-strict",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 0, max: 6, step: 1,
      points: [{ value: 3, label: "3 — boundary" }, { value: 4, label: "4" }],
      caption:
        "The two numbers the boundary test uses, placed on the line: 3, the boundary itself, and 4, one step past it. Everything in this lesson is decided at 3 — past the boundary, the two inequalities agree.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: -5, max: 1, step: 1,
      points: [{ value: -2, label: "-2 — boundary" }],
      caption:
        "The boundary, −2, on the line. Test it in the symbol: −2 < −2 is false, so the boundary is excluded — the mark of a strict inequality.",
    } satisfies VisualSpec,
  },
};

export const G8U06L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which inequality is non-strict?",
    choices: ["x < 4", "x > -2", "x ≤ 9", "t > 3"], answer: "x ≤ 9", accept: ["x <= 9"],
    hints: [
      "Which symbol promises \"or equal to\"?",
      "Test the boundary in each option: does 9 satisfy x ≤ 9? Does 4 satisfy x < 4?",
      "Only ≤ (or ≥) includes its boundary.",
    ],
    wrongFeedback:
      "≤ and ≥ are the non-strict symbols - they carry \"or equal to\" with them. The other options use a bare < or >, so their boundary values fail their own test.",
  },
  {
    n: 2, type: "short",
    question: "Is x ≥ 6 strict or non-strict? Justify with the boundary value.",
    answer: "Non-strict", accept: ["Non-strict - 6 ≥ 6 is true, so 6 is itself a solution", "Non-strict, because 6 >= 6 is true"],
    hints: [
      "What is the boundary value here, and what happens when you substitute it?",
      "6 ≥ 6: the \"equal to\" half of ≥ makes this true.",
      "Boundary included -> non-strict.",
    ],
    wrongFeedback:
      "Run the boundary test before naming the type: substitute 6. If it works, the inequality is non-strict.",
  },
  {
    n: 3, type: "short",
    question: "Describe the number-line model of x < -1: the dot (open or closed, and where) and the shading direction.",
    answer: "Open dot at -1, shading to the left",
    visual: {
      kind: "numberLine",
      min: -4, max: 2, step: 1,
      ray: { from: -1, filled: false, direction: "left", label: "x < -1" },
      caption:
        "The model of x < −1, drawn: an open dot at −1 — the boundary itself is shut out — with the shading running left, over every smaller value.",
    },
    hints: [
      "Is -1 itself a solution of x < -1? That decides the dot.",
      "Numbers less than -1, like -3, sit on which side of -1?",
      "Open dot (boundary excluded), shade left (toward the smaller values).",
    ],
    wrongFeedback:
      "Two decisions were needed: < is strict, so the dot is open; \"less than\" values sit left of the boundary. Check each decision separately.",
  },
  {
    n: 4, type: "short",
    question: "A number line shows a closed dot at 4 with shading to the right. Write the inequality it models.",
    answer: "x ≥ 4", accept: ["x >= 4"],
    visual: {
      kind: "numberLine",
      min: 0, max: 8, step: 1,
      ray: { from: 4, filled: true, direction: "right", label: "x ≥ 4" },
      caption:
        "The ray in the question, drawn: a closed dot at 4 with the shading running right. Read the picture in two parts — the dot first (is the boundary in?), then the direction (which values?).",
    },
    hints: [
      "Closed dot - which two symbols include their boundary?",
      "Shading to the right means values greater than 4.",
      "Greater + equal-to included = ≥, so x ≥ 4.",
    ],
    wrongFeedback:
      "Read the picture in two parts: closed dot = \"or equal to\" is included; shading right = greater values. Combine them into one symbol.",
  },
  {
    n: 5, type: "mc",
    question: "Which value is a solution of x > 2.5?",
    choices: ["2.5", "2", "3", "-3"], answer: "3",
    hints: [
      "Test each option in x > 2.5, starting with the boundary option, 2.5.",
      "2.5 fails (not greater than itself); 2 and -3 are less than 2.5.",
      "Only 3 is greater than 2.5.",
    ],
    wrongFeedback:
      "2.5 is the classic trap: 2.5 > 2.5 is false - the boundary never solves a strict inequality. 2 and -3 are smaller than 2.5, so they fail too.",
  },
  {
    n: 6, type: "short",
    question: "A ray has an open dot at -3 and shades to the right. Write the inequality, then give one solution and one non-solution.",
    answer: "x > -3; solution 0; non-solution -3", accept: ["x > -3; e.g. solution 0 (0 > -3 is true), non-solution -3 (-3 > -3 is false) - any value right of -3 is a solution, any value at or left of -3 is not"],
    visual: {
      kind: "numberLine",
      min: -6, max: 3, step: 1,
      ray: { from: -3, filled: false, direction: "right", label: "x > -3" },
      caption:
        "The ray from the question, drawn: an open dot at −3 with the shading running right. The inequality and one solution and one non-solution are still yours to state — the boundary itself is the safest non-solution.",
    },
    hints: [
      "Open dot plus rightward shading - which symbol has both features?",
      "Solutions are all numbers to the right of -3, like -2 or 0.",
      "x > -3; solution 0; non-solution -3.",
    ],
    wrongFeedback:
      "Open dot = strict; shading right = greater. For the non-solution, the boundary itself is the safest choice.",
  },
  {
    n: 7, type: "short",
    question: "Describe the model of x ≤ 0, and state whether 0 is a solution.",
    answer: "Closed dot at 0, shading to the left; yes, 0 is a solution", accept: ["Closed dot at 0, shading to the left; yes, 0 is a solution (0 ≤ 0 is true)", "Closed dot at 0, shade left; 0 is a solution"],
    visual: {
      kind: "numberLine",
      min: -4, max: 3, step: 1,
      ray: { from: 0, filled: true, direction: "left", label: "x ≤ 0" },
      caption:
        "The model of x ≤ 0, drawn: a closed dot at 0 with the shading running left. The closed dot is the picture's way of saying the boundary itself counts as a solution.",
    },
    hints: [
      "Does ≤ include its boundary? That settles the dot and the yes/no.",
      "Values less than 0 sit to the left of 0.",
      "Closed dot at 0, shade left, 0 included.",
    ],
    wrongFeedback:
      "≤ is non-strict, so the dot is closed and the boundary counts as a solution; \"less than\" shading runs left.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mina models x > -4 with a closed dot at -4, shading to the right, and says: \"-4 is included because the ray starts there.\" Find Mina's mistake and describe the correct model.",
    answer: "Open dot at -4, shading to the right; -4 is not a solution", accept: ["The dot is wrong. x > -4 is strict, so -4 is NOT a solution (-4 > -4 is false) and the dot must be OPEN. Where a ray starts is not what decides inclusion - the symbol does. Correct model: open dot at -4, shading to the right (that part Mina had right).", "The dot must be open because -4 is not a solution"],
    visual: {
      kind: "numberLine",
      min: -8, max: 2, step: 1,
      ray: { from: -4, filled: true, direction: "right" },
      caption:
        "Mina's model, exactly as she drew it: a closed dot at −4 with the shading running right. One of those two decisions is wrong for x > −4 — find which one, and say why.",
    },
    hints: [
      "Substitute -4 into x > -4. Is the statement true?",
      "A false boundary means the boundary is excluded - which dot shows exclusion?",
      "Open dot at -4, shade right; -4 is not a solution.",
    ],
    wrongFeedback:
      "Inclusion is decided by substituting the boundary, never by where the drawing starts. Test -4 in the inequality before judging the dot.",
  },
  {
    n: 9, type: "short",
    question: "A thermostat keeps a greenhouse warmer than 18 °C overnight. Write the inequality for the temperature t (in °C), and state whether exactly 18 °C satisfies the rule.",
    answer: "t > 18; no, exactly 18 °C does not satisfy the rule", accept: ["t > 18; no - 18 > 18 is false, so exactly 18 °C does not satisfy \"warmer than 18\""],
    hints: [
      "Does the rule allow the temperature to equal 18?",
      "\"Warmer than 18\" means t must beat 18, not tie it.",
      "t > 18; 18 itself fails.",
    ],
    wrongFeedback:
      "\"Warmer than\" is a strict comparison: the boundary temperature itself breaks the rule, so the symbol is >, not ≥.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Model x ≤ -1.5: state the dot type, its position, and the shading direction. Then test x = -2 and x = 0, and state which is a solution and which is not.",
    answer: "Closed dot at -1.5, shading to the left; solution -2; non-solution 0", accept: ["Closed dot at -1.5, shading to the left. Solution, e.g. -2: -2 ≤ -1.5 is true (also -1.5 itself works: -1.5 ≤ -1.5 is true). Non-solution, e.g. 0: 0 ≤ -1.5 is false.", "Closed dot at -1.5, shade left; -2 is a solution, 0 is not", "Closed dot at -1.5, shading to the left; solution -1.5; non-solution 0", "Closed dot at -1.5, shade left; -3 is a solution, 1 is not"],
    visual: {
      kind: "numberLine",
      min: -4, max: 1, step: 0.5,
      ray: { from: -1.5, filled: true, direction: "left", label: "x ≤ -1.5" },
      caption:
        "The model of x ≤ −1.5, drawn: a closed dot at −1.5 with the shading running left. The tests still have to be run by substitution — judge −2 and 0 against the boundary.",
    },
    hints: [
      "Is -1.5 itself a solution of x ≤ -1.5? That fixes the dot.",
      "Solutions of a \"less than\" inequality sit on the left. Test -2 and 0 by substitution.",
      "Closed dot at -1.5, shade left; -2 works, 0 does not.",
    ],
    wrongFeedback:
      "Split the task: ≤ forces a closed dot; \"less than\" forces leftward shading; then any value at or left of -1.5 is a solution and any value right of it is not.",
  },
];
