// Lesson G9U07 L2 - transcribed from curriculum/content/G9U07-linear-functions.md
import type { PracticeItem } from "../u04";
import type { G9U07LessonData } from "./index";

export const G9U07L2_GOAL =
  "I can compute the slope between two points of a real-world linear function and interpret it as a RATE OF CHANGE WITH UNITS - including negative rates - and I can compare two functions by their rates.";

export const G9U07L2_VOCAB = [
  { term: "Slope", def: "the steepness number of a line: how much the output changes when the input grows by 1." },
  { term: "Rate of change", def: "slope wearing its context: the change in the output quantity per one unit of the input quantity, e.g. 30 litres per minute." },
  { term: "Rise", def: "the change in the output between two points (change in output). It can be negative." },
  { term: "Run", def: "the change in the input between two points (change in input). Slope = rise / run." },
];

export const G9U07L2_TEACHING: G9U07LessonData["teaching"] = {
  workedExample:
    "A tank is being filled. At 0 minutes it holds 40 L; at 5 minutes it holds 190 L. Step 1: Rise = change in output = 190 - 40 = 150 L. Run = change in input = 5 - 0 = 5 min. Step 2: Slope = rise / run = 150 / 5 = 30. Step 3: ATTACH THE UNITS: the slope is 30 litres per minute. That sentence is the answer a bare \"30\" is not: it says what grows (litres), by how much (30), per what (each minute). In function form the filling is V(t) = 30t + 40.",
  selfExplanation: {
    prompt: "A slope computed as change in distance / change in time has units...",
    choices: [
      "kilometres",
      "kilometres per hour",
      "Hours per kilometre",
    ],
    answer: "kilometres per hour",
  },
  paired: "A reader's page count: at 2 hours they are on page 30; at 6 hours, page 110. Find the reading rate. -> Rise = 110 - 30 = 80 pages; run = 6 - 2 = 4 h; rate = 80 / 4 = 20 pages per hour.",
  faded:
    "\"Points (0, 15) and (3, 60): slope = (60 - 15) / ___ = ___\" -> 3; 15",
  visuals: {
      workedExample: {"kind": "graph", "xRange": [0, 5], "yRange": [0, 200], "xStep": 1, "yStep": 20, "axisLabels": {"x": "time (min)", "y": "volume V (L)"}, "lines": [{"p1": [0, 40], "p2": [5, 190], "tone": "a"}], "points": [{"at": [0, 40], "label": "(0, 40)"}, {"at": [5, 190], "label": "(5, 190)"}], "caption": "The filling tank's two measurements joined by their line: (0, 40) and (5, 190). Rise = 190 − 40 = 150 litres; run = 5 minutes; slope = 150 / 5 = 30 — and the answer is the sentence, not the number: 30 litres per minute. In function form, V(t) = 30t + 40."},
      paired: {"kind": "graph", "xRange": [0, 6], "yRange": [0, 120], "xStep": 1, "yStep": 10, "axisLabels": {"x": "time (h)", "y": "page"}, "lines": [{"p1": [2, 30], "p2": [6, 110], "tone": "a"}], "points": [{"at": [2, 30], "label": "(2, 30)"}, {"at": [6, 110], "label": "(6, 110)"}], "caption": "The reader's two page marks: (2, 30) and (6, 110). Rise = 80 pages over a run of 4 hours — the rate is 20 pages per hour. Both differences must come from the SAME pair of points; mixing points is how rates go wrong."},
  },
};

export const G9U07L2_ITEMS: PracticeItem[] = [
  {
    visual: {"kind": "graph", "xRange": [0, 6], "yRange": [0, 220], "xStep": 1, "yStep": 20, "axisLabels": {"x": "time (h)", "y": "pay ($)"}, "lines": [{"p1": [2, 90], "p2": [6, 210], "tone": "a"}], "points": [{"at": [2, 90]}, {"at": [6, 210]}], "caption": "The worker's two pay totals plotted and joined: (2, 90) and (6, 210), coordinates unlabelled — read them off the axes. Her rate is the slope: change in pay over change in time. The two differences come from these two points and no others."},
    n: 1, type: "short",
    question: "A worker is paid per hour. After 2 hours she has earned $90 in total piece-rate pay; after 6 hours, $210. Find her rate of pay.",
    answer: "$30 per hour", accept: ["30 dollars per hour", "$30/hour"],
    hints: [
      "Rate = change in pay / change in time. Which differences do you need?",
      "Rise 210 - 90 = 120 dollars; run 6 - 2 = 4 hours.",
      "120 / 4 = $30 per hour.",
    ],
    wrongFeedback:
      "A rate is a quotient of CHANGES: (change in total pay) / (change in hours) between the two readings - it works out to $30 per hour. One total divided by its own hours is not the rate.",
  },
  {
    n: 2, type: "mc",
    question: "The slope of a distance-time graph (distance in km, time in hours) is measured in:",
    choices: ["km", "hours", "km per hour", "km x hours"], answer: "km per hour",
    hints: [
      "Slope = change in output / change in input. What are the output and input units here?",
      "km / hours - a \"per\" unit: kilometres for EACH hour.",
      "C. (A is the unit of distance itself; a rate is never a single bare unit.)",
    ],
    wrongFeedback:
      "Slope units divide like the quantities: kilometres / hours = kilometres per hour.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 4], "yRange": [0, 150], "xStep": 1, "yStep": 10, "axisLabels": {"x": "time (min)", "y": "volume (L)"}, "lines": [{"p1": [1, 50], "p2": [4, 140], "tone": "a"}], "points": [{"at": [1, 50]}, {"at": [4, 140]}], "caption": "The pump's two measurements: (1, 50) and (4, 140), read off the axes. Rise first or run first — but both from this same pair. Divide the litre change by the minute change and attach the units: litres per minute."},
    n: 3, type: "short",
    question: "A pump fills a tank. At 1 minute the tank holds 50 L; at 4 minutes it holds 140 L. Find the filling rate.",
    answer: "30 litres per minute", accept: ["30 L/min", "30 litres/min"],
    hints: [
      "Two points: (1, 50) and (4, 140). Rise first, or run first - but they must come from the SAME pair of points.",
      "Rise = 90 L; run = 3 min.",
      "90 / 3 = 30 litres per minute.",
    ],
    wrongFeedback:
      "(140 - 50) / (4 - 1) = 90 / 3 = 30 litres per minute. Divide the CHANGE in volume by the CHANGE in time.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 5], "yRange": [1100, 1800], "xStep": 1, "yStep": 100, "axisLabels": {"x": "time (h)", "y": "elevation (m)"}, "lines": [{"p1": [0, 1200], "p2": [5, 1700], "tone": "a"}], "points": [{"at": [0, 1200], "label": "(0, 1200)"}, {"at": [5, 1700], "label": "(5, 1700)"}], "caption": "The hiker's climb as a line from (0, 1200) to (5, 1700): a gain of 500 metres spread over 5 hours. 'Average rate' means exactly this — total change divided by total time — and its units are metres per hour."},
    n: 4, type: "short",
    question: "A hiker's elevation is 1200 m at the start of a climb and 1700 m after 5 hours of steady climbing. Find her average rate of elevation gain.",
    answer: "100 metres per hour", accept: ["100 m/h", "100 metres/hour"],
    hints: [
      "\"Average rate\" = total change / total time.",
      "Change = +500 m over 5 h.",
      "100 metres per hour.",
    ],
    wrongFeedback:
      "(1700 - 1200) / 5 = 100 metres per hour.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 4], "yRange": [500, 850], "xStep": 1, "yStep": 50, "axisLabels": {"x": "time (min)", "y": "volume (L)"}, "lines": [{"p1": [0, 800], "p2": [4, 560], "tone": "a"}], "points": [{"at": [0, 800], "label": "(0, 800)"}, {"at": [4, 560], "label": "(4, 560)"}], "caption": "The tank FALLS from (0, 800) to (4, 560) — a falling line, so expect a negative rate before you compute. Rise = final − initial, in that order: the order decides the sign. Say what the sign means in tank language."},
    n: 5, type: "short",
    question: "A tank holds 800 L at time 0 and 560 L at 4 minutes. Find the rate of change and say what the sign means.",
    answer: "-60 litres per minute - the tank is draining (losing) 60 L each minute", accept: ["-60 L/min; the tank is draining"],
    hints: [
      "Rise = FINAL - initial. Careful with the order - it decides the sign.",
      "560 - 800 = -240 L over 4 min.",
      "-60 L/min; negative because the amount is decreasing.",
    ],
    wrongFeedback:
      "Rate: (560 - 800) / 4 = -60 litres per minute. The sign is the meaning: negative means the amount is falling - the tank is draining (losing) 60 L each minute. Both parts are required.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 3], "yRange": [0, 130], "xStep": 1, "yStep": 10, "axisLabels": {"x": "time (h)", "y": "hourly charges ($)"}, "lines": [{"p1": [0, 50], "p2": [3, 110], "tone": "b", "label": "B: f(x) = 20x + 50"}], "points": [{"at": [0, 0], "label": "A: (0, 0)"}, {"at": [3, 75], "label": "A: (3, 75)"}], "caption": "Both companies' HOURLY charges on one grid. Company A is the two marked points — its rate hides in the slope between them. Company B (tone b) is its given function f(x) = 20x + 50: its rate is the coefficient, and the +50 is a fee, not a rate — it lifts B's line without steepening it. Compare slopes, not heights."},
    n: 6, type: "short",
    question: "Two cleaning companies quote by the hour. Company A's table: (0 h, $0 of hourly charges) and (3 h, $75 of hourly charges). Company B's hourly charge function is f(x) = 20x + 50. Which company has the higher HOURLY rate, and what is it?",
    answer: "Company A: $25 per hour", accept: ["Company A, $25 per hour (B's rate is $20 per hour)", "A: $25 per hour"],
    hints: [
      "The hourly rate is the SLOPE in each representation: A hides it in a table, B shows it as a coefficient. (B's +50 is a fee, not a rate.)",
      "A's rate = (75 - 0) / (3 - 0).",
      "A: $25/h > B: $20/h - company A has the higher rate.",
    ],
    wrongFeedback:
      "Read the rate as (change in hourly charges) / (change in hours) from the table: company A charges $25 per hour.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 10], "yRange": [0, 80], "xStep": 2, "yStep": 10, "axisLabels": {"x": "time (weeks)", "y": "height (cm)"}, "lines": [{"p1": [0, 20], "p2": [10, 70], "tone": "a"}], "points": [{"at": [0, 20], "label": "(0, 20)"}, {"at": [10, 70], "label": "(10, 70)"}], "caption": "The seedling's line through (0, 20) and (10, 70), exactly as the stem describes. Slope = rise over run from these two points — then translate the number into a sentence about the plant: how many centimetres it grows each week, from what starting height."},
    n: 7, type: "short",
    question: "A graph shows a seedling's height: the line passes through (0, 20) and (10, 70) (weeks, centimetres). Find the slope and interpret it in context.",
    answer: "5 centimetres per week - the seedling grows 5 cm each week", accept: ["5 cm per week", "5 centimetres/week; it grows 5 cm each week from a starting height of 20 cm"],
    hints: [
      "Slope = rise / run from the two given points; then translate the number into a sentence about the plant.",
      "Rise 50 cm, run 10 weeks.",
      "5 cm per week, from a starting height of 20 cm.",
    ],
    wrongFeedback:
      "Slope = (70 - 20) / 10 = 5 centimetres per week - the seedling grows 5 cm each week. A slope on a graph is a rate, with units.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 6], "yRange": [0, 25], "xStep": 1, "yStep": 5, "points": [{"at": [2, 5], "label": "(2, 5)"}, {"at": [6, 25], "label": "(6, 25)"}], "caption": "Ben's two points, plotted with no line and no slope triangle — the division is the whole question. His two differences (4 across, 20 up) are both correct; his ERROR is their order in the division. Slope is output change OVER input change: which of the two differences belongs on top? His 0.2 is the reciprocal — the tell-tale sign."},
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben computes the slope between (2, 5) and (6, 25) as (6 - 2) / (25 - 5) = 4 / 20 = 0.2. Find Ben's mistake and write the correct slope.",
    answer: "5", accept: ["Ben divided run by rise. Slope is rise / run: (25 - 5) / (6 - 2) = 20 / 4 = 5.", "Slope = 5"],
    hints: [
      "Ben's two differences are both correct - check their ORDER in the division. Which change belongs on top?",
      "Slope = change in output / change in input: the OUTPUT change (25 - 5) is the numerator.",
      "20 / 4 = 5. (His 0.2 is the reciprocal - the tell-tale sign of an inverted slope.)",
    ],
    wrongFeedback:
      "Slope is output-change OVER input-change: rise / run. Your answer is the reciprocal of the slope - flip the division. Check with the context: does the bigger number make sense as the rate?",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 3], "yRange": [50, 105], "xStep": 1, "yStep": 5, "axisLabels": {"x": "time (h)", "y": "battery (%)"}, "points": [{"at": [0, 100], "label": "(0, 100%)"}, {"at": [3, 55], "label": "(3, 55%)"}], "caption": "The battery's two readings: (0, 100%) and (3, 55%). The chart stops at 3 hours on purpose — the 5-hour prediction must be computed from the rate, not read off an extended line. Rate first (percent change over hours, with its sign), then apply that rate over 5 hours."},
    n: 9, type: "short",
    question: "A phone battery reads 100% at noon and 55% after 3 hours of use. Find the average rate of change, and predict the reading after 5 hours if the rate holds.",
    answer: "-15 percent per hour; after 5 hours: 25%", accept: ["-15% per hour; 25%", "-15 percent/hour; 25 percent"],
    hints: [
      "Rate first: percent change / hours. Then use the rate as a multiplier over 5 hours.",
      "Change = -45 points over 3 h -> -15 per hour. Over 5 hours the drop is 75 points.",
      "100 - 75 = 25%.",
    ],
    wrongFeedback:
      "Rate: (55 - 100) / 3 = -15 percent per hour (negative: the battery is draining). After 5 hours: 100 - 15 x 5 = 25%.",
  },
  {
    visual: {"kind": "graph", "xRange": [0, 9], "yRange": [0, 70], "xStep": 3, "yStep": 6, "axisLabels": {"x": "time x (weeks)", "y": "savings y ($)"}, "points": [{"at": [0, 12]}, {"at": [3, 30]}, {"at": [6, 48]}, {"at": [9, 66]}], "caption": "The savings table's four points, plotted without a line, coordinates read off the axes. The table gives you three chances to compute the same slope — use two different pairs and check they agree. The constant is the value at x = 0. Then interpret both numbers in jar language: what was there at the start, and what is added each week."},
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A savings jar starts with some money and grows steadily: x (weeks): 0, 3, 6, 9 -> y (dollars): 12, 30, 48, 66. Find the rate of change, write the function in function notation.",
    answer: "$6 per week; f(x) = 6x + 12", accept: ["6 dollars per week; f(x) = 6x + 12", "$6 per week; f(x) = 6x + 12 - the jar started with $12 and $6 is added each week"],
    hints: [
      "The table gives you three chances to compute the same slope - use two different pairs and check they agree.",
      "(48 - 12) / 6 = 6 also works: rise and run must come from the SAME two rows. The constant is the value at x = 0.",
      "f(x) = 6x + 12; $6 per week on top of a $12 start.",
    ],
    wrongFeedback:
      "Consecutive rows rise by 18 over 3 weeks: rate $6 per week. The value at x = 0 is the constant: f(x) = 6x + 12 - the jar started with $12 and gains $6 each week.",
  },
];
