// Lesson G9U07 L1 - transcribed from curriculum/content/G9U07-linear-functions.md
import type { PracticeItem } from "../u04";
import type { G9U07LessonData } from "./index";

export const G9U07L1_GOAL =
  "I can take one real-world situation and move between its four representations - a description in words, a table, a described graph, and an equation in function notation - and I can evaluate f(a) and find the input when I am given the output.";

export const G9U07L1_VOCAB = [
  { term: "Function", def: "a relationship where each input has exactly ONE output." },
  { term: "Function notation", def: "writing a function as f(x) = (rule), e.g. f(x) = 2x + 3. The letter names the function; the value in parentheses is the input." },
  { term: "Input", def: "the value fed INTO the function (the x). It is chosen freely (within the domain, L3)." },
  { term: "Output", def: "the value the function RETURNS (the f(x)). f(3) is read \"f of 3\" and means the output when the input is 3 - it is NOT f times 3." },
];

export const G9U07L1_TEACHING: G9U07LessonData["teaching"] = {
  workedExample:
    "A plumber charges a $60 call-out fee plus $45 per hour of work. Let C(h) be the total cost, in dollars, of a job lasting h hours. Words: \"start at 60, then add 45 for every hour.\" Table: h = 0, 1, 2, 3, 4 -> C(h) = 60, 105, 150, 195, 240. Equation: C(h) = 45h + 60. The 60 is the value at h = 0 (the fee, paid before any work happens); the 45 is what each additional hour adds - the slope, wearing its units: $45 per hour. Evaluating: C(3) = 45 x 3 + 60 = 135 + 60 = 195 - \"a 3-hour job costs $195.\" Say the reading out loud: the INPUT goes inside the parentheses; the OUTPUT is the whole value f(input). C(3) = 195 is one complete sentence: input 3, output 195.",
  selfExplanation: {
    prompt: "In C(h) = 45h + 60, the number 60 represents...",
    choices: [
      "the cost per hour",
      "the cost before any hours are counted (the call-out fee)",
      "The total cost of the first hour of work",
    ],
    answer: "the cost before any hours are counted (the call-out fee)",
  },
  paired: "An electrician charges a $50 call-out fee plus $40 per hour. Write E(h) and find E(2). -> E(h) = 40h + 50; E(2) = 80 + 50 = 130 (a 2-hour job costs $130).",
  faded:
    "\"A gym charges a $30 sign-up fee plus $12 per month. M(m) = ___ m + ___. M(6) = ___\" -> 12; 30; 102",
  visuals: {
      workedExample: {"kind": "graph", "xRange": [0, 4], "yRange": [0, 260], "xStep": 1, "yStep": 20, "axisLabels": {"x": "time h (hours)", "y": "cost C ($)"}, "lines": [{"p1": [0, 60], "p2": [4, 240], "tone": "a", "label": "C(h) = 45h + 60"}], "points": [{"at": [0, 60], "label": "(0, 60)"}, {"at": [1, 105], "label": "(1, 105)"}, {"at": [2, 150], "label": "(2, 150)"}, {"at": [3, 195], "label": "(3, 195)"}, {"at": [4, 240], "label": "(4, 240)"}], "caption": "The plumber in all four representations at once: the table's five points plotted — (0, 60), (1, 105), (2, 150), (3, 195), (4, 240) — on the line C(h) = 45h + 60. The line starts at 60 (the call-out fee, paid at h = 0) and climbs 45 dollars per hour. Read C(3) = 195 off the marked point: input 3 inside the parentheses, output 195 as the whole value."},
      paired: {"kind": "graph", "xRange": [0, 3], "yRange": [0, 140], "xStep": 1, "yStep": 10, "axisLabels": {"x": "time h (hours)", "y": "cost E ($)"}, "lines": [{"p1": [0, 50], "p2": [2, 130], "tone": "a", "label": "E(h) = 40h + 50"}], "points": [{"at": [0, 50], "label": "(0, 50)"}, {"at": [2, 130], "label": "(2, 130)"}], "caption": "The electrician's line: it starts at (0, 50) — the $50 call-out fee — and passes through (2, 130). The climb from 50 to 130 over 2 hours is $40 per hour, so E(h) = 40h + 50, and the marked point is the evaluation itself: E(2) = 130, a 2-hour job costs $130."},
  },
};

export const G9U07L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A taxi charges $4 at pickup plus $2 per kilometre. Write the cost function C(d) for a ride of d kilometres, and find the cost of a 9 km ride.",
    answer: "C(d) = 2d + 4; C(9) = $22", accept: ["C(d) = 2d + 4; C(9) = 22"],
    hints: [
      "Which charge is paid once, and which grows with the input?",
      "The growing part is the slope with units $2/km; the once-only part is the value at d = 0.",
      "C(d) = 2d + 4; C(9) = 18 + 4 = $22.",
    ],
    wrongFeedback:
      "Fee first, then rate times distance: C(d) = 2d + 4. Evaluate at 9: 2 x 9 + 4 = $22.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 4], "yRange": [0, 25], "xStep": 1, "yStep": 5, "points": [{"at": [0, 7]}, {"at": [1, 12]}, {"at": [2, 17]}, {"at": [3, 22]}], "caption": "The table's four points, plotted without a line. Two numbers decide the function: the height at x = 0, and the step from each point to the next. Measure both off the points, then choose the function whose constant and coefficient match them — one option swaps the two numbers."},
    n: 2, type: "mc",
    question: "Which function matches this table? x: 0, 1, 2, 3 -> y: 7, 12, 17, 22",
    choices: ["f(x) = 7x + 5", "f(x) = 5x + 7", "f(x) = 12x + 7", "f(x) = 5x - 7"], answer: "f(x) = 5x + 7",
    hints: [
      "Two numbers to find: the value at x = 0, and the step between consecutive outputs.",
      "At x = 0, y = 7 -> the constant is 7. Steps: 12 - 7 = 5 -> the coefficient is 5.",
      "f(x) = 5x + 7 - B. (A swaps the two numbers; C uses the second output as the rate.)",
    ],
    wrongFeedback:
      "The starting value (x = 0) is 7 - that is the constant. Each step adds 5: f(x) = 5x + 7.",
  },
  {
    n: 3, type: "short",
    question: "A car-share service charges a $25 sign-up fee plus $11 per month. Write the cost function M(m) for m months, and find the total paid after 5 months.",
    answer: "M(m) = 11m + 25; M(5) = $80", accept: ["M(m) = 11m + 25; M(5) = 80"],
    hints: [
      "Same structure as the plumber: fee first, then a per-month rate.",
      "M(5) = 11 x 5 + 25.",
      "55 + 25 = $80.",
    ],
    wrongFeedback:
      "Fee first, then the monthly rate times months: M(m) = 11m + 25. M(5) = 11 x 5 + 25 = 55 + 25 = $80.",
  },
  {
    n: 4, type: "short",
    question: "For f(x) = 5x - 3, find the input when the output is 22.",
    answer: "x = 5", accept: ["5"],
    hints: [
      "\"Output is 22\" means f(x) = 22: write the equation and undo.",
      "Undo in reverse order: add 3 (22 + 3 = 25), then divide by 5.",
      "x = 5. Check: f(5) = 25 - 3 = 22.",
    ],
    wrongFeedback:
      "Work backwards from the output: 5x - 3 = 22, so 5x = 25 and x = 5. Check: f(5) = 22.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 3], "yRange": [0, 14], "xStep": 1, "yStep": 2, "points": [{"at": [0, 7], "label": "(0, 7)"}, {"at": [2, 13], "label": "(2, 13)"}], "caption": "The two given points, plotted — no line, because writing the function is your work. One point hands you a number for free: the point at x = 0 IS the constant. The slope comes from the rise and run between the two points. Assemble f(x) in function notation."},
    n: 5, type: "short",
    question: "A linear function passes through (0, 7) and (2, 13). Express it in function notation.",
    answer: "f(x) = 3x + 7",
    hints: [
      "A point with x = 0 hands you one of the two numbers immediately. Which one?",
      "f(0) = 7 gives the constant. Slope from the two points: (13 - 7) / (2 - 0).",
      "f(x) = 3x + 7.",
    ],
    wrongFeedback:
      "Slope from the two points: (13 - 7) / 2 = 3; the value at 0 is 7: f(x) = 3x + 7.",
  },
  {
    n: 6, type: "mc",
    question: "The statement f(4) = 17 means:",
    choices: ["the input is 17 and the output is 4", "the input is 4 and the output is 17", "f x 4 = 17", "the function is named 17"], answer: "the input is 4 and the output is 17",
    hints: [
      "In f( ) = , which box holds the value you CHOSE, and which holds the value you GOT?",
      "The chosen value sits inside the parentheses; the result stands alone after the equals sign.",
      "Input 4, output 17 - B.",
    ],
    wrongFeedback:
      "f(4) = 17 reads: input 4 (inside the bracket), output 17 (the value). The input is not 17.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 4], "yRange": [0, 650], "xStep": 1, "yStep": 50, "axisLabels": {"x": "time t (min)", "y": "water W (L)"}, "lines": [{"p1": [0, 600], "p2": [4, 500], "tone": "a"}], "points": [{"at": [0, 600], "label": "(0, 600)"}], "caption": "The draining tank's line, W(t) = 600 − 25t, drawn only as far as t = 4 minutes — the chart stops there on purpose. The line falls 25 litres per minute. For 8 minutes, do not extend the picture by eye: evaluate — put t = 8 into the rule and compute what remains."},
    n: 7, type: "short",
    question: "A tank drains according to W(t) = 600 - 25t, where W is litres remaining after t minutes. How much water remains after 8 minutes?",
    answer: "400 L", accept: ["400", "400 litres"],
    hints: [
      "This is an evaluation: which letter gets the 8?",
      "W(8) = 600 - 25 x 8. The minus sign is the draining - the function falls as t grows.",
      "600 - 200 = 400 L.",
    ],
    wrongFeedback:
      "The litres remaining drop by 25 each minute: W(8) = 600 - 25 x 8 = 400 L.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sara evaluates f(x) = 4x + 1 at x = 3 and writes: \"f(3) = 4 x 3 + 1 = 13, so the input is 13 and the output is 3.\" Find Sara's mistake and state f(3) correctly.",
    answer: "Input 3, output 13", accept: ["Input 3, output 13", "The input is 3 and the output is 13"],
    hints: [
      "In her own calculation, which number did she CHOOSE to put in, and which number came OUT?",
      "She chose 3 (it went into the rule); 13 came out of the rule. In f(input) = output, the parentheses hold the choice.",
      "Input 3, output 13 - her labels are swapped.",
    ],
    wrongFeedback:
      "The number you CHOOSE goes inside the parentheses; the number the rule RETURNS stands after the equals sign. In f(3) = 13 you chose 3 and received 13.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 5], "yRange": [0, 35], "xStep": 1, "yStep": 5, "axisLabels": {"x": "time w (weeks)", "y": "savings S ($)"}, "points": [{"at": [0, 10], "label": "(0, 10)"}, {"at": [5, 30], "label": "(5, 30)"}], "caption": "The savings line's two given points: (0, 10) and (5, 30). No line is drawn — building it is your work, and week 8 is deliberately off this chart. Slope first (rise over run between the points), starting value from the point at w = 0, then evaluate at w = 8 with your function."},
    n: 9, type: "short",
    question: "A savings graph is a straight line through (0, 10) and (5, 30) (weeks, dollars). Write the function in function notation and find the savings after 8 weeks.",
    answer: "S(w) = 4w + 10; S(8) = $42", accept: ["S(w) = 4w + 10; S(8) = 42"],
    hints: [
      "Two points: build the slope first, then read the starting value off the point where w = 0.",
      "Slope 4 ($4/week); start 10: S(w) = 4w + 10.",
      "S(8) = 4 x 8 + 10 = 42.",
    ],
    wrongFeedback:
      "Slope: (30 - 10) / 5 = 4 per week; start 10: S(w) = 4w + 10. S(8) = 32 + 10 = $42.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 50], "yRange": [0, 1200], "xStep": 10, "yStep": 200, "axisLabels": {"x": "guests g", "y": "cost C ($)"}, "points": [{"at": [20, 500]}, {"at": [50, 1100]}], "caption": "The banquet hall's two known totals, plotted without a line: 20 guests cost $500; 50 guests cost $1100. Neither point sits at 0 guests, so BOTH numbers of the function must be built — the rate from the change between these points (change in cost over change in guests), then the fee by working backwards from either point. Cost for 35 guests comes from your function, not from reading between the dots."},
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A banquet hall charges a fixed booking fee plus a price per guest. For 20 guests the total is $500; for 50 guests the total is $1100. (a) Express the total cost in function notation. (b) Find the cost for 35 guests.",
    answer: "C(g) = 20g + 100; C(35) = $800", accept: ["(a) C(g) = 20g + 100 (b) $800", "C(g) = 20g + 100; $800"],
    hints: [
      "Neither point is at 0 guests, so BOTH numbers must be built: rate first (change in cost / change in guests), then work backwards to the fee.",
      "Rate = $20/guest. Fee: at 20 guests the per-guest part is 20 x 20 = 400, so the fee is 500 - 400 = 100.",
      "C(g) = 20g + 100; C(35) = 20 x 35 + 100 = $800.",
    ],
    wrongFeedback:
      "Rate first: (1100 - 500) / (50 - 20) = $20 per guest. Fee: 500 - 20 x 20 = 100. So C(g) = 20g + 100, and C(35) = 700 + 100 = $800.",
  },
];
