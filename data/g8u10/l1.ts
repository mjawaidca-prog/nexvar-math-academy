// Lesson G8U10 L1 - transcribed from curriculum/content/G8U10-linear-functions.md
import type { PracticeItem } from "../u04";

export const G8U10L1_GOAL =
  "I can tell whether a relationship is a linear function by checking for a constant rate of change, and I can recognize the graph of a linear function as a non-vertical straight line (or points on one).";

export const G8U10L1_VOCAB = [
  { term: "Function", def: "a rule that gives exactly one output for each input." },
  { term: "Linear function", def: "a function whose rate of change is constant; its graph is a non-vertical straight line, or a set of points on one." },
  { term: "Rate of change", def: "how much the output changes when the input increases by a fixed amount (for now: the constant difference between consecutive outputs)." },
  { term: "Non-linear graph", def: "a graph that is not a straight line: a curve, or points that do not line up." },
];

export const G8U10L1_TEACHING = {
  workedExample:
    "A candle is 14 cm tall when lit. Its height is measured every hour: (0 h, 14 cm), (1 h, 12 cm), (2 h, 10 cm), (3 h, 8 cm). Step 1: Check the output differences: 12 - 14 = -2, 10 - 12 = -2, 8 - 10 = -2. Step 2: The difference is the same every step - the rate of change is constant, -2 cm per hour. That is the signature of a linear function. Step 3: Plot the four points in words: they sit on one straight line slanting downward. A function is linear exactly when its points line up like this. Say it plainly: linear is not a compliment meaning \"nice and increasing\" - it is a precise claim: equal input steps always produce equal output steps.",
  selfExplanation: {
    prompt: "The candle's height is a linear function of time because...",
    choices: [
      "The output changes by the same amount (-2 cm) for every equal step in the input",
      "The candle is getting shorter",
    ],
    answer: "The output changes by the same amount (-2 cm) for every equal step in the input",
  },
  paired: "A plant's height is measured weekly: (0, 3 cm), (1, 5 cm), (2, 7 cm), (3, 9 cm). Is height a linear function of time? -> Yes - differences are +2, +2, +2: a constant rate of change of 2 cm per week.",
  faded:
    "\"Points (0, 4), (1, 9), (2, 14), (3, ___) lie on a straight line with constant difference 5. The missing output is\" -> 19",
};

export const G8U10L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A table shows x: 0, 1, 2, 3 with y: 3, 7, 11, 15. Is this a linear function? Give the constant change in y.",
    answer: "Yes, linear; the constant change is +4 per step.", accept: ["Yes - linear, constant change +4", "Yes, linear; constant change is 4 per step"],
    hints: [
      "Subtract each output from the next one.",
      "7 - 3 = 4, 11 - 7 = 4, 15 - 11 = 4 - the same number three times.",
      "A repeated difference means a constant rate of change, which is the definition of this kind of function.",
    ],
    wrongFeedback:
      "Check consecutive differences, not the size of the outputs: 7 - 3, 11 - 7, 15 - 11.",
  },
  {
    n: 2, type: "short",
    question: "Points on a graph: (1, 2), (2, 5), (3, 9), (4, 14). Do they lie on a straight line? Answer yes or no and justify with the outputs.",
    answer: "No - the differences are 3, 4, 5, which are not constant.", accept: ["No"],
    hints: [
      "Look at how much y grows between consecutive points.",
      "The growths are 3, then 4, then 5.",
      "For a straight line the growth must be identical at every step - compare the three growths.",
    ],
    wrongFeedback:
      "\"They go up\" is not the test. Compare each step's increase with the step before it.",
  },
  {
    n: 3, type: "mc",
    question: "Which table shows a linear function?",
    choices: [
      "x: 0,1,2,3 -> y: 5, 9, 14, 20",
      "x: 0,1,2,3 -> y: 2, 6, 10, 14",
      "x: 0,1,2,3 -> y: 1, 2, 4, 8",
      "x: 0,1,2,3 -> y: 10, 8, 5, 1",
    ], answer: "x: 0,1,2,3 -> y: 2, 6, 10, 14",
    hints: [
      "Work table by table, differences first.",
      "A: 4, 5, 6. C: 1, 2, 4. D: -2, -3, -4.",
      "One table's three differences are all 4 - that table is the linear one.",
    ],
    wrongFeedback:
      "Compute all three differences in each table. Only one table repeats the same difference three times.",
  },
  {
    n: 4, type: "short",
    question: "A vertical line passes through (3, 1) and (3, 5). Is it the graph of a function? Explain in one sentence.",
    answer: "No - the input 3 has more than one output, so it is not a function (and not a linear function).", accept: ["No"],
    hints: [
      "What does a function guarantee about outputs?",
      "On this line, the single input x = 3 is paired with outputs 1, 5, and everything between.",
      "A function allows exactly one output per input; count the outputs paired with 3.",
    ],
    wrongFeedback:
      "Ask what a function promises: exactly one output per input. How many outputs sit above x = 3 on this line?",
  },
  {
    n: 5, type: "short",
    question: "A tank drains at a constant rate. Volume: (0 min, 60 L), (2 min, 48 L), (4 min, 36 L). Is volume a linear function of time? What is the rate of change?",
    answer: "Yes, linear; the rate of change is -6 L per minute.", accept: ["-6 L/min", "Yes; -6 litres per minute", "Yes; 6 L/min decrease"],
    hints: [
      "How much volume is lost in each 2-minute step?",
      "60 -> 48 -> 36: a loss of 12 L per step, the same both times.",
      "Constant loss per equal step means linear; the per-minute rate is that loss split across 2 minutes.",
    ],
    wrongFeedback:
      "Equal time steps here are 2 minutes, so divide the volume change over each step by 2 to get the per-minute rate.",
  },
  {
    n: 6, type: "mc",
    question: "Which description matches a NON-linear function?",
    choices: [
      "Points climb by equal steps",
      "A curve that climbs faster and faster",
      "A straight horizontal line",
      "A straight line slanting downward",
    ], answer: "A curve that climbs faster and faster",
    hints: [
      "Which option does NOT describe a straight line?",
      "A and D are slanted straight lines; C is a flat straight line.",
      "The remaining option bends - a bending graph has a changing rate of change.",
    ],
    wrongFeedback:
      "A, C and D all describe straight lines. Non-linear means the graph is not a straight line at all.",
  },
  {
    n: 7, type: "short",
    question: "Points (0, 5), (2, 5), (4, 5), (6, 5) lie on a graph. Describe the graph and state its rate of change.",
    answer: "A horizontal line; the rate of change is 0.", accept: ["Horizontal line; rate of change 0", "Horizontal; 0"],
    hints: [
      "Read the y-coordinate of all four points.",
      "Every y is 5, so the line neither climbs nor falls.",
      "Change in y is 0 at every step, so the rate of change is that same number.",
    ],
    wrongFeedback:
      "The outputs never change. A line with unchanging height runs flat - what is \"rise\" when nothing rises?",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jayden says: \"The table (0, 2), (1, 4), (2, 8), (3, 16) shows a linear function because the outputs keep increasing.\" Find the error and state the correction.",
    answer: "Error: increasing is not the test. The differences are 2, 4, 8 - not constant - so the function is non-linear (the outputs double).", accept: ["Non-linear - the differences are 2, 4, 8, not constant", "Not linear"],
    hints: [
      "Jayden used \"increasing\" as his test. What is the real test?",
      "The differences here are 4 - 2 = 2, 8 - 4 = 4, 16 - 8 = 8.",
      "Increasing outputs with unequal differences curve upward - name what the differences do instead of staying constant.",
    ],
    wrongFeedback:
      "Doubling is a pattern, but is it a linear pattern? Write the three differences side by side.",
  },
  {
    n: 9, type: "short",
    question: "A weather balloon's height is recorded: (0 min, 100 m), (1 min, 130 m), (2 min, 160 m), (3 min, 195 m). Is height a linear function of time? Justify with numbers.",
    answer: "No - the increases are 30, 30, 35: the first two match but the third breaks the constant rate.", accept: ["No"],
    hints: [
      "Compute all three increases, not just the first.",
      "130 - 100 = 30, 160 - 130 = 30, 195 - 160 = 35.",
      "Linearity fails if even one step breaks the pattern - point to the step that breaks it.",
    ],
    wrongFeedback:
      "Two equal differences can be a coincidence. Linearity needs every step to match.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A printer prints at a constant rate. Its graph passes through (0 min, 0 pages) and (5 min, 40 pages), and all points between follow a straight path. (a) Is pages a linear function of time? (b) How many pages does the graph show at 8 minutes?",
    answer: "(a) Yes - constant rate, points on a straight line. (b) 64 pages (8 pages per minute x 8 minutes).", accept: ["(a) Yes (b) 64 pages", "Yes; 64 pages", "64 pages"],
    hints: [
      "For (a): what two facts are you told about the printing? For (b): how many pages per minute is that?",
      "40 pages in 5 minutes divides into equal minutes of printing.",
      "(b) Multiply the per-minute rate by 8 minutes.",
    ],
    wrongFeedback:
      "(a) \"Constant rate\" is the definition doing the work. (b) First find pages per minute from the 5-minute point, then scale to 8 minutes.",
  },
];
