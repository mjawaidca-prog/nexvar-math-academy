// Lesson G8U06 L4 - transcribed from curriculum/content/G8U06-inequalities.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U06L4_GOAL =
  "I can move between all three faces of an inequality - symbols, number-line model, and real situation - and I can verify any claim about solutions by substitution. I interpret inequalities; I do not solve them (that is Grade 9).";

export const G8U06L4_VOCAB = [
  { term: "Solution set", def: "the collection of ALL values that make an inequality true; on the number line it is the whole shaded ray, not a list." },
  { term: "Interpret", def: "read off what an inequality says (its type, its model, its solutions, its situation) without changing it into a solved form." },
];

export const G8U06L4_TEACHING = {
  workedExample:
    "Take the situation \"A ferry takes at most 60 cars.\" Face 1 (symbols): c = number of cars; \"at most\" includes the boundary -> c ≤ 60. Face 2 (model): closed dot at 60, shading left (all counts from 0 up to 60 in context). Face 3 (solutions): 60 is a solution (60 ≤ 60); 61 is not (61 ≤ 60); 45 is (45 ≤ 60). Say it plainly: symbols, model and situation are three writings of one fact - fluency is converting in ANY direction, not just words -> symbols.",
  selfExplanation: {
    prompt: "The model of c ≤ 60 has a closed dot because...",
    choices: [
      "The situation allows exactly 60 cars, so 60 is a solution",
      "Models of situations always use closed dots",
      "Because 60 is where the shading stops, and stopping points are closed",
    ],
    answer: "The situation allows exactly 60 cars, so 60 is a solution",
  },
  paired: "A ray has an open dot at 10, shading right. Write the inequality and invent a matching situation. -> x > 10; e.g. \"Entry is for children over 10\" or \"The temperature rose above 10 °C\" - any strict \"more than 10\" situation.",
  faded:
    "\"Situation: 'A tank must hold more than 500 L to start the pump.' Symbols: V ______ 500 (V in litres). Model: ______ dot at 500, shading ______.\" -> >; open; right",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 0, max: 70, step: 10,
      points: [{ value: 45, label: "45" }, { value: 60, label: "60 — boundary" }, { value: 61, label: "61" }],
      ray: { from: 60, filled: true, direction: "left", label: "c ≤ 60" },
      caption:
        "The three checked counts placed against the boundary, 60: 45 sits under it, 60 sits exactly on it, and 61 sits one past it. At most includes its boundary, so the first two counts ride and the third does not. Face 2 is drawn on the same line: a closed dot at 60 with the shading running left — in context, every count from 0 up to 60.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 0, max: 20, step: 5,
      ray: { from: 10, filled: false, direction: "right", label: "x > 10" },
      caption:
        "The paired model, drawn: an open dot at 10 with the ray running right — every value greater than 10, with 10 itself shut out by the open dot.",
    } satisfies VisualSpec,
  },
};

export const G8U06L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which inequality is strict?",
    choices: ["x ≤ 5", "x ≥ -1", "x < 5", "3 ≤ x"], answer: "x < 5",
    hints: [
      "Which options carry \"or equal to\" in their symbol, wherever the variable sits?",
      "The first, second and fourth options all use ≤ or ≥.",
      "Only x < 5 is a bare < - strict.",
    ],
    wrongFeedback:
      "3 ≤ x is the disguise: it is non-strict wearing its variable on the other side - the symbol still carries \"or equal to.\" Strict means a bare < or >.",
  },
  {
    n: 2, type: "short",
    question: "Describe the number-line model of x > -6.",
    answer: "Open dot at -6, shading to the right",
    visual: {
      kind: "numberLine",
      min: -10, max: 2, step: 1,
      ray: { from: -6, filled: false, direction: "right", label: "x > -6" },
      caption:
        "The model of x > −6, drawn: an open dot at −6 — the boundary fails its own test — with the shading running right, over −5, 0 and everything beyond.",
    },
    hints: [
      "Is -6 itself a solution? That fixes the dot.",
      "A solution like -2 sits on which side of -6?",
      "Open dot at -6, shade right.",
    ],
    wrongFeedback:
      "Strict symbol -> open dot; \"greater than\" values are to the right, including values like -5 and 0.",
  },
  {
    n: 3, type: "short",
    question: "A ray has a closed dot at 2.5 with shading to the left. Write the inequality.",
    answer: "x ≤ 2.5", accept: ["x <= 2.5"],
    visual: {
      kind: "numberLine",
      min: -1, max: 5, step: 0.5,
      ray: { from: 2.5, filled: true, direction: "left", label: "x ≤ 2.5" },
      caption:
        "The ray in the question, drawn: a closed dot at 2.5 with the shading running left. Read it in two parts — the dot settles whether the boundary is included; the direction settles which side holds the solutions.",
    },
    hints: [
      "Which symbols include their boundary?",
      "Which of those points toward smaller values?",
      "x ≤ 2.5.",
    ],
    wrongFeedback:
      "Closed dot = boundary included; leftward shading = smaller values. The two clues choose ≤ between them.",
  },
  {
    n: 4, type: "short",
    question: "Is -1 a solution of 2x + 3 > 0?",
    answer: "Yes", accept: ["Yes - 2(-1) + 3 = 1, and 1 > 0 is true"],
    hints: [
      "Substitute -1 for x: 2(-1) + 3 = ?",
      "-2 + 3 = 1. Compare 1 with 0.",
      "1 > 0 is true, so -1 is a solution.",
    ],
    wrongFeedback:
      "Multiply before adding: 2 x (-1) = -2, then -2 + 3 = 1. Sign slips in the first step are the usual cause.",
  },
  {
    n: 5, type: "mc",
    question: "Which value is a solution of x - 4 ≥ -1?",
    choices: ["2", "3", "0", "-3"], answer: "3",
    hints: [
      "Substitute each option and compare with -1.",
      "Only one lands at -1 or above: which?",
      "3 - 4 = -1 ≥ -1 is true.",
    ],
    wrongFeedback:
      "Test each: 2 gives -2 ≥ -1 (false), 3 gives -1 ≥ -1 (true - boundary equality), 0 gives -4, -3 gives -7. The winner passes exactly ON the boundary.",
  },
  {
    n: 6, type: "short",
    question: "From the set {-4, -1, 0, 3}, list all solutions of x + 1 < 2, showing each test.",
    answer: "{-4, -1, 0}", accept: ["{-4, -1, 0} - tests: -3 < 2 true, 0 < 2 true, 1 < 2 true, 4 < 2 false", "-4, -1 and 0"],
    hints: [
      "Add 1 to each candidate, one at a time.",
      "Compare each result with 2: -3, 0, 1, 4 - which are less than 2?",
      "{-4, -1, 0}.",
    ],
    wrongFeedback:
      "Every candidate gets its own substitution; do not stop after the first pass. 3 is the only failure (it produces 4).",
  },
  {
    n: 7, type: "short",
    question: "\"A pool requires swimmers to be at least 8 years old for the deep end.\" Let a = a swimmer's age in years. Write the inequality, and state whether a child who turns 8 today may use the deep end.",
    answer: "a ≥ 8; yes, a child who is exactly 8 may use the deep end", accept: ["a ≥ 8; yes - 8 ≥ 8 is true, so a child who is exactly 8 qualifies", "a >= 8; yes"],
    hints: [
      "Does \"at least 8\" include 8?",
      "Symbol: ≥. Test a = 8.",
      "a ≥ 8; yes, the child may swim.",
    ],
    wrongFeedback:
      "\"At least\" includes the birthday value itself. Turning 8 today means the age IS 8, and 8 passes ≥.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam models x ≤ -2 with an open dot at -2, shading to the left, and explains: \"≤ points left, so the dot is open.\" Find Sam's mistake, explain what is wrong with his reasoning, and describe the correct model.",
    answer: "Closed dot at -2, shading to the left", accept: ["The shading direction is right, but the dot is wrong: ≤ is non-strict and -2 IS a solution (-2 ≤ -2 is true), so the dot must be CLOSED. Sam's reasoning mixes up the two decisions - direction comes from \"less than/greater than\"; the dot comes from whether the boundary is included, and shading direction never decides the dot.", "The dot must be closed because -2 is a solution; shading left was correct"],
    visual: {
      kind: "numberLine",
      min: -6, max: 2, step: 1,
      ray: { from: -2, filled: false, direction: "left" },
      caption:
        "Sam's model, exactly as he drew it: an open dot at −2 with the shading running left. Grade the two decisions separately — one of them is right, and one is wrong.",
    },
    hints: [
      "Substitute -2 into x ≤ -2. True or false?",
      "A true boundary forces which dot? Was the leftward shading right for a \"less\" inequality?",
      "Closed dot at -2, shade left; direction was fine, dot and reasoning were not.",
    ],
    wrongFeedback:
      "Grade the two decisions separately: direction (correct) and dot (incorrect). Then attack the reasoning, not just the picture: no feature of ≤ \"points\" anywhere - ≤ compares values; position on the line does the pointing.",
  },
  {
    n: 9, type: "short",
    question: "A bridge sign reads \"Maximum mass: 5 t.\" Let m = a vehicle's mass in tonnes. Write the inequality, then state which of a 5 t truck and a 5.6 t truck may cross, with substitution checks.",
    answer: "m ≤ 5; the 5 t truck may cross; the 5.6 t truck may not", accept: ["m ≤ 5; the 5 t truck may cross (5 ≤ 5 is true - the maximum itself is legal); the 5.6 t truck may not (5.6 ≤ 5 is false)", "m <= 5; 5 t crosses, 5.6 t does not"],
    hints: [
      "Is the maximum mass itself legal on the bridge?",
      "Boundary included, masses at or below - which symbol?",
      "m ≤ 5; 5 t crosses, 5.6 t does not.",
    ],
    wrongFeedback:
      "A posted maximum is an \"at most\" cap: the cap is allowed, anything over is not. This is the L3 pattern with tonnes instead of hours or kilograms.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "For the inequality 3x + 2 > -4, test x = -2, x = -1 and x = 0. List the solutions, showing every substitution.",
    answer: "{-1, 0}", accept: ["Solutions {-1, 0}. x = -2: 3(-2) + 2 = -4, and -4 > -4 is false (strict boundary). x = -1: 3(-1) + 2 = -1, and -1 > -4 is true. x = 0: 3(0) + 2 = 2, and 2 > -4 is true.", "-1 and 0"],
    hints: [
      "Work the routine for x = -2 first: 3(-2) + 2 = ?",
      "-4 > -4 - can a number be greater than itself? Then test -1 and 0 the same way.",
      "-2 fails on the boundary; -1 and 0 pass: {-1, 0}.",
    ],
    wrongFeedback:
      "The deciding test is x = -2: it lands exactly on -4, and a strict symbol rejects equality even when the arithmetic is perfect.",
  },
];
