// Lesson G9U07 L4 - transcribed from curriculum/content/G9U07-linear-functions.md
import type { PracticeItem } from "../u04";
import type { G9U07LessonData } from "./index";

export const G9U07L4_GOAL =
  "I can use everything in this unit on unfamiliar problems: generate an arithmetic sequence by restricting a function's domain to the natural numbers, predict values by interpolation and extrapolation (and say which I am doing), and move freely among situations, tables, graphs and function notation.";

export const G9U07L4_VOCAB = [
  { term: "Interpolation", def: "predicting a value BETWEEN points you already have." },
  { term: "Extrapolation", def: "predicting a value BEYOND the points you have. It assumes the pattern continues - sometimes it doesn't, so extrapolated values carry risk." },
];

export const G9U07L4_TEACHING: G9U07LessonData["teaching"] = {
  workedExample:
    "Take the function f(x) = 4x + 3 and restrict its domain to the natural numbers n = 1, 2, 3, 4, ... Step 1: Evaluate at consecutive natural numbers: f(1) = 7; f(2) = 11; f(3) = 15; f(4) = 19. Step 2: The outputs form a SEQUENCE: 7, 11, 15, 19, ... Each term grows by the same amount: 11 - 7 = 4, 15 - 11 = 4, 19 - 15 = 4 - an arithmetic sequence with common difference 4. Step 3: Notice WHERE the 4 lives: it is the coefficient of x - the slope. A linear function's slope becomes the sequence's common difference, and the constant (3) is the value \"before the first term\" (f(0)), which is why the first term is 3 + 4 = 7, not 3.",
  selfExplanation: {
    prompt: "Why is the domain of a sequence function the natural numbers rather than the reals?",
    choices: [
      "Because term numbers are counted - there is a 1st, 2nd, 3rd term, but no 2.6th term",
      "Because sequences only use whole-number outputs",
      "Because the outputs, not the inputs, are what get counted",
    ],
    answer: "Because term numbers are counted - there is a 1st, 2nd, 3rd term, but no 2.6th term",
  },
  paired: "Generate the first four terms of the sequence from a(n) = 2n + 9, and state the common difference. -> a(1) = 11; a(2) = 13; a(3) = 15; a(4) = 17 - 11, 13, 15, 17; difference 2.",
  faded:
    "\"a(n) = 7n - 1: a(1) = ___, a(2) = ___, a(3) = ___. Common difference: ___\" -> 6; 13; 20; 7",
  visuals: {
      workedExample: {"kind": "graph", "xRange": [0, 5], "yRange": [0, 22], "xStep": 1, "yStep": 2, "axisLabels": {"x": "term number n", "y": "term a(n)"}, "points": [{"at": [1, 7], "label": "a(1) = 7"}, {"at": [2, 11], "label": "a(2) = 11"}, {"at": [3, 15], "label": "a(3) = 15"}, {"at": [4, 19], "label": "a(4) = 19"}], "caption": "The sequence from f(x) = 4x + 3, plotted as separate points at n = 1, 2, 3, 4 — deliberately NOT joined by a line: there is no 2.6th term, so the graph of a sequence is dots, not a line. The outputs 7, 11, 15, 19 climb by 4 each time — the common difference is the function's slope, and the constant 3 is the value BEFORE the first term (a(0)), which is why the first term is 3 + 4 = 7."},
      paired: {"kind": "graph", "xRange": [0, 5], "yRange": [0, 20], "xStep": 1, "yStep": 2, "axisLabels": {"x": "term number n", "y": "term a(n)"}, "points": [{"at": [1, 11], "label": "a(1) = 11"}, {"at": [2, 13], "label": "a(2) = 13"}, {"at": [3, 15], "label": "a(3) = 15"}, {"at": [4, 17], "label": "a(4) = 17"}], "caption": "The paired sequence a(n) = 2n + 9 as four separate points: 11, 13, 15, 17. Each term adds the same amount — the coefficient 2 — so the common difference is 2. The points are not joined: term numbers are counted, never measured."},
  },
};

export const G9U07L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Evaluate f(-2) for f(x) = 3x + 7.",
    answer: "1", accept: ["f(-2) = 1"],
    hints: [
      "Substitution is the same routine with a negative input - where does the -2 go?",
      "3 x (-2) first: -6. Then add 7.",
      "f(-2) = 1. (A negative input is legal unless a CONTEXT restricts the domain - pure functions accept it.)",
    ],
    wrongFeedback:
      "Substitute -2: 3(-2) + 7 = -6 + 7 = 1.",
  },
  {
    n: 2, type: "short",
    question: "Generate the first four terms of the arithmetic sequence defined by a(n) = 5n - 2.",
    answer: "3, 8, 13, 18",
    hints: [
      "Term numbers start at n = 1. Evaluate four times.",
      "a(1) = 5 - 2 = 3; each next term adds the coefficient, 5.",
      "3, 8, 13, 18.",
    ],
    wrongFeedback:
      "Evaluate at n = 1, 2, 3, 4: 3, 8, 13, 18 - each term adds 5.",
  },
  {
    n: 3, type: "mc",
    question: "A student measures a plant's height in weeks 1, 2, 3, 4 and 5, then uses the pattern to estimate the height in week 8. This estimate is:",
    choices: ["an interpolation", "an extrapolation", "an evaluation at a measured point", "a domain restriction"], answer: "an extrapolation",
    hints: [
      "Is week 8 between the measured weeks, or beyond them?",
      "Beyond the last measurement (week 5) - the prediction extends the pattern past the data.",
      "Extrapolation - B.",
    ],
    wrongFeedback:
      "Estimating BEYOND the measured weeks is extrapolation; estimating between measured points would be interpolation.",
  },
  {
    n: 4, type: "short",
    question: "For g(x) = 7x - 5, find the input when the output is 65.",
    answer: "x = 10", accept: ["10"],
    hints: [
      "Output given -> run the rule backwards: undo in reverse order.",
      "Add 5: 70. Divide by 7.",
      "x = 10. Check: g(10) = 70 - 5 = 65.",
    ],
    wrongFeedback:
      "7x - 5 = 65, so 7x = 70 and x = 10.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 4], "yRange": [0, 12], "xStep": 1, "yStep": 2, "points": [{"at": [1, 4], "label": "(1, 4)"}, {"at": [3, 10], "label": "(3, 10)"}], "caption": "The two given points, plotted without a line — expressing the function is your work. Neither point sits at x = 0, so build the slope first (rise over run between these points), then recover the constant from EITHER point, and check your function against the other point."},
    n: 5, type: "short",
    question: "A linear function passes through (1, 4) and (3, 10). Express it in function notation.",
    answer: "f(x) = 3x + 1",
    hints: [
      "Neither point sits at x = 0, so build slope first, then recover the constant from EITHER point.",
      "Slope 3. Using (1, 4): 4 = 3 x 1 + b -> b = 1.",
      "f(x) = 3x + 1. (Check with the other point: f(3) = 9 + 1 = 10.)",
    ],
    wrongFeedback:
      "Slope: (10 - 4) / (3 - 1) = 3; then the constant: 4 = 3(1) + b gives b = 1: f(x) = 3x + 1.",
  },
  {
    n: 6, type: "short",
    question: "A tank drains by W(t) = 480 - 40t (litres after t hours). State the t-intercept and the W-intercept, and interpret each in context.",
    answer: "W-intercept 480: the tank starts with 480 L. t-intercept 12: the tank is empty after 12 hours", accept: ["W-intercept: 480 L (starting amount); t-intercept: 12 h (empty)"],
    hints: [
      "Intercepts are where a variable is ZERO: W-intercept at t = 0; t-intercept at W = 0. Compute each, then translate into tank language.",
      "W(0) = 480. For the other: 40t = 480.",
      "t = 12 h; the tank starts full at 480 L and empties at 12 h.",
    ],
    wrongFeedback:
      "Intercepts are the values at zero: W-intercept 480 (the starting 480 L, at t = 0); set W = 0: 40t = 480, so the t-intercept is 12 (empty after 12 hours). Both numbers need their meanings.",
  },
  {
    visual: {"kind": "numberLine", "min": 0, "max": 9, "step": 1, "bracket": {"from": 0, "to": 8, "label": "Domain: h from 0 to 8 hours"}, "caption": "The rental domain as a bracket: 0 to 8 hours, continuous — hours are measured, so the set is ∈ R, written {h | 0 ≤ h ≤ 8, h ∈ R}. The full-day cost is a separate evaluation: R(8) in R(h) = 15h + 20. Domain from the shop's rule; cost from the function."},
    n: 7, type: "short",
    question: "A snowboard rental costs R(h) = 15h + 20 dollars for h hours. The shop rents for at most 8 hours in a day. State the domain in set-builder notation and find the cost of a full-day rental.",
    answer: "D: {h | 0 ≤ h ≤ 8, h ∈ R}; R(8) = $140", accept: ["D: {h | 0 <= h <= 8, h in R}; R(8) = 140", "{h | 0 ≤ h ≤ 8, h ∈ R}; $140"],
    hints: [
      "Hours are MEASURED, rentals run 0 to 8 - set and bounds?",
      "∈ R, 0 ≤ h ≤ 8. Full day means h = 8: an evaluation.",
      "R(8) = $140.",
    ],
    wrongFeedback:
      "Hours are measured, so h ∈ R with 0 ≤ h ≤ 8: D: {h | 0 ≤ h ≤ 8, h ∈ R}. R(8) = 15 x 8 + 20 = $140.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia solves \"for f(x) = 2x + 9, find the input when the output is 25\" and writes: \"25 = 2x + 9, so 2x = 34, so x = 17.\" Find Mia's mistake and write the correct input.",
    answer: "x = 8", accept: ["Mia ADDED 9 instead of subtracting it (25 + 9 = 34). Correct: 2x = 25 - 9 = 16, so x = 8.", "8"],
    hints: [
      "Test her answer before hunting: put 17 into f. What comes out?",
      "f(17) = 43, not 25 - the error is upstream. Undoing \"+9\" means SUBTRACTING 9 from both sides: 25 - 9.",
      "2x = 16 -> x = 8.",
    ],
    wrongFeedback:
      "Undoing means applying the INVERSE operation. To undo +9 you subtract 9 - from BOTH sides. Test any solved input by putting it back into the function; Mia's 17 returns 43, not 25.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 6], "yRange": [15, 50], "xStep": 1, "yStep": 5, "axisLabels": {"x": "time (h)", "y": "temperature (°C)"}, "points": [{"at": [0, 20], "label": "(0, 20 °C)"}, {"at": [6, 44], "label": "(6, 44 °C)"}], "caption": "The liquid's two measured points: (0, 20 °C) and (6, 44 °C). No line is drawn — the two predictions are classified by WHERE they sit relative to these points: hour 4 lies BETWEEN them, hour 9 lies BEYOND them. Build the function from the points (rate, then start), evaluate at both hours, and name each kind of prediction."},
    n: 9, type: "short",
    question: "A liquid heats linearly: at 0 hours its temperature is 20 °C and at 6 hours it is 44 °C. (a) Find the temperature at 4 hours and name the kind of prediction. (b) Predict the temperature at 9 hours and name the kind.",
    answer: "(a) 36 °C - interpolation. (b) 56 °C - extrapolation", accept: ["(a) 36 °C, interpolation (b) 56 °C, extrapolation", "36 °C (interpolation); 56 °C (extrapolation)"],
    hints: [
      "Build the function first: rate from the two points, start from the point at t = 0.",
      "f(t) = 4t + 20. Hour 4 lies between 0 and 6; hour 9 lies beyond 6.",
      "f(4) = 36 (interpolation); f(9) = 56 (extrapolation - it assumes the heating rate continues).",
    ],
    wrongFeedback:
      "Rate: (44 - 20) / 6 = 4 degrees per hour, so T(t) = 4t + 20. (a) At 4 hours: 36 degrees - inside the data, an interpolation. (b) At 9 hours: 56 degrees - beyond the data, an extrapolation.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A streaming service charges a $15 sign-up fee plus $9 per month. (a) Write the cost in function notation. (b) Find the cost of 14 months. (c) Contracts run for whole months only, up to a maximum of 24 months: state the domain in set-builder notation. (d) A customer has a budget of $150: what is the greatest number of whole months they can buy?",
    answer: "C(m) = 9m + 15; $141; D: {m | 0 ≤ m ≤ 24, m ∈ Z}; 15 months", accept: ["(a) C(m) = 9m + 15 (b) $141 (c) {m | 0 ≤ m ≤ 24, m ∈ Z} (d) 15 months", "(a) C(m) = 9m + 15; (b) 141; (c) {m | 0 <= m <= 24, m in Z}; (d) 15"],
    hints: [
      "Four parts, four unit skills: build (fee + rate), evaluate, restrict (whole months - which set?), and run backwards against a budget.",
      "(b) 9 x 14 + 15 = 126 + 15. (c) counted months -> ∈ Z, 0 to 24. (d) Solve 9m + 15 = 150 at the boundary: m = 135 / 9 = 15.",
      "(a) C(m) = 9m + 15; (b) $141; (c) {m | 0 ≤ m ≤ 24, m ∈ Z}; (d) 15 months (the budget is met exactly).",
    ],
    wrongFeedback:
      "Four unit skills in order: build (fee 15, rate 9): C(m) = 9m + 15. Evaluate: C(14) = 126 + 15 = $141. Restrict: whole months are counted, so m ∈ Z with 0 ≤ m ≤ 24. Budget: 9m + 15 = 150 gives m = 15 exactly - 15 months.",
  },
];
