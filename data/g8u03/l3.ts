// Lesson G8U03 L3 - transcribed from curriculum/content/G8U03-proportionality.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G8U03L3_GOAL =
  "I can recognize the constant of proportionality in its three working costumes - unit rate (per one unit), scale factor (drawing compared to actual), and slope (rise over run on a graph through the origin) - and translate a problem into whichever name it is wearing.";

export const G8U03L3_VOCAB = [
  { term: "Unit rate", def: "k stated with a denominator of ONE unit: $2.40 per 1 L, 90 words per 1 min. \"Per\" is the sound of a unit rate." },
  { term: "Scale factor", def: "the k of a drawing or model: scale factor = drawing length ÷ actual length (same units). A scale factor of 2.5 enlarges; 1/30 shrinks." },
  { term: "Slope", def: "on a graph, the steepness number: slope = rise ÷ run between two points. On a proportional graph (a line through the origin), slope is exactly k." },
];

export const G8U03L3_TEACHING = {
  workedExample:
    "Worked example 1 (unit rate). 500 g of nuts cost $7.50. Price p is proportional to mass m: k = p/m = 7.50/500 = $0.015 per gram. Stated per kilogram instead: $15.00 per kg. A UNIT RATE is k with the second quantity normalized to 1 - the \"per\" number a shopper actually compares. Worked example 2 (scale factor). A model car's length is 8 cm; the real car is 320 cm. Scale factor = drawing ÷ actual = 8/320 = 1/40 = 0.025. Read it as a k statement: model length = 0.025 × actual length. Equivalently the real car is 40 × the model (320/8 = 40) - the reciprocal direction, as always.",
  selfExplanation: {
    prompt: "Why are a unit rate and a scale factor both 'k'?",
    choices: [
      "Each is a constant multiple: price = k x mass and drawing = k x actual - same structure, different costumes",
      "Because both involve centimetres",
      "Because both are computed by dividing the larger quantity by the smaller one",
    ],
    answer: "Each is a constant multiple: price = k x mass and drawing = k x actual - same structure, different costumes",
  },
  paired: "A photo is enlarged: original width 10 cm becomes a print width of 25 cm. Find the scale factor (print ÷ original). -> 25/10 = 2.5 - an enlargement, since k > 1.",
  faded:
    "\"Unit rate: 240 words typed in 4 min → ___ words per min, and that number is the ___ of the relationship.\" -> 60; constant of proportionality (k)",
  visuals: {
    workedExample: {
      kind: "doubleLine",
      top: { label: "Mass (g)", max: 500, marks: [{ value: 500, text: "500" }] },
      bottom: { label: "Price ($)", max: 7.5, marks: [{ value: 7.5, text: "7.50" }] },
      caption:
        "The nuts pair aligned: 500 g ↔ $7.50. Normalize the top line to 1 and k reads $0.015 per gram — $15.00 per kg. The second example wears the same structure: model = (1/40) × actual.",
    } satisfies VisualSpec,
    paired: {
      kind: "doubleLine",
      top: { label: "Original (cm)", max: 10, marks: [{ value: 10, text: "10" }] },
      bottom: { label: "Print (cm)", max: 25, marks: [{ value: 25, text: "25" }] },
      caption:
        "Original against print, aligned: the scale factor is print ÷ original — one division of the aligned pair. It is greater than 1: an enlargement.",
    } satisfies VisualSpec,
  },
};

export const G8U03L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Grapes cost $13.50 for 3 kg. Find the unit rate, and state the relationship as price = k × mass.",
    answer: "Unit rate $4.50 per kg; price = 4.50 × mass", accept: ["k = 13.50/3 = 4.50, so price = 4.50 × mass; unit rate $4.50 per kg", "$4.50 per kg"],
    visual: {
      kind: "doubleLine",
      top: { label: "Mass (kg)", max: 3, marks: [{ value: 1, text: "1", emphasis: true }, { value: 3, text: "3" }] },
      bottom: { label: "Price ($)", max: 13.5, marks: [{ value: 13.5, text: "13.50" }] },
      caption:
        "'Per kg' means the mass must become the emphasized 1: divide the aligned pair (3 kg, $13.50) through by 3. The unit rate and k are the same number.",
    },
    hints: [
      "\"Per kg\" means the mass in the pair must become 1 - divide the pair (3 kg, $13.50) through by 3.",
      "On the double number line the unit tick is the whole point: (3, 13.50) → (1, ?).",
      "13.50 ÷ 3 = 4.50 - the unit rate and k are the same number wearing a \"per kg\" label.",
    ],
    wrongFeedback: "Per kg means the mass becomes 1: divide the whole pair by 3, so $13.50 / 3 = $4.50 per kg. The unit rate IS k here, so the relationship reads price = 4.50 x mass - not 13.50 x mass.",
  },
  {
    n: 2, type: "short",
    question: "A scale model of a building is 6 cm tall; the building is 1.8 m = 180 cm tall. Find the scale factor (model ÷ actual), as a fraction and as a ratio.",
    answer: "1/30, i.e. the scale 1 : 30", accept: ["Scale factor = 6/180 = 1/30", "1:30"],
    visual: {
      kind: "doubleLine",
      top: { label: "Model (cm)", max: 6, marks: [{ value: 6, text: "6" }] },
      bottom: { label: "Actual (cm)", max: 180, marks: [{ value: 180, text: "180" }] },
      caption:
        "Both lengths in centimetres — 1.8 m converted to 180 cm first — and aligned: the scale factor is the single division of model by actual, a shrinking factor.",
    },
    hints: [
      "Scale factor has a strict recipe: drawing length ÷ actual length, in the SAME units. What must happen to 1.8 m first?",
      "Line the two lengths up in centimetres on a double number line: 6 against 180 - the map between them is one division.",
      "Convert (1.8 m = 180 cm), then 6 ÷ 180 = 1/30 - a shrinking factor, as a model should have.",
    ],
    wrongFeedback: "Same units before dividing: 1.8 m is 180 cm, and only then does model / actual make sense: 6/180 = 1/30, the scale 1 : 30. Skipping the conversion (6/1.8) mixes centimetres with metres and invents a wrong factor.",
  },
  {
    n: 3, type: "mc",
    question: "A proportional graph passes through (0, 0) and (5, 20). Its slope is:",
    choices: ["0.25", "4", "20", "100"], answer: "4",
    visual: {
      kind: "graph",
      xRange: [0, 6], yRange: [0, 24], xStep: 1, yStep: 4,
      lines: [{ p1: [0, 0], p2: [5, 20], tone: "a" }],
      points: [{ at: [5, 20], label: "(5, 20)" }],
      caption:
        "The proportional graph from the question: it rises 20 while running 5 from the origin. Slope = rise ÷ run — the reciprocal is the classic inversion.",
    },
    hints: [
      "Slope = rise ÷ run: which coordinate is the rise here?",
      "The point (5, 20) sits 20 up and 5 across from the origin - the graph rises four units for each unit across.",
      "20 ÷ 5 = 4; the reciprocal (run ÷ rise) is the classic inversion.",
    ],
    wrongFeedback: "Slope is rise / run from the origin point: 20 / 5 = 4. The reciprocal, 5/20 = 0.25, is the classic inversion - and 20 and 100 are a coordinate and a product, not the steepness.",
  },
  {
    n: 4, type: "short",
    question: "A hose delivers 45 L in 3 min and 75 L in 5 min. (a) Find k as a unit rate. (b) How much water flows in 8 min?",
    answer: "(a) k = 15 L/min (b) 120 L", accept: ["(a) k = 45/3 = 15 L/min (audit: 75/5 = 15 ✓) (b) 15 × 8 = 120 L", "15 L/min; 120 L"],
    visual: {
      kind: "doubleLine",
      top: { label: "Time (min)", max: 5, marks: [{ value: 1, text: "1", emphasis: true }, { value: 3, text: "3" }, { value: 5, text: "5" }] },
      bottom: { label: "Water (L)", max: 75, marks: [{ value: 15, text: "15", emphasis: true }, { value: 45, text: "45" }, { value: 75, text: "75" }] },
      caption:
        "Both pairs collapse to the same emphasized unit tick (1 min, 15 L) — the audit passes. Eight minutes accumulate eight copies of the unit pair.",
    },
    hints: [
      "Audit before use: compute the rate from BOTH pairs - proportionality has to survive the second pair.",
      "Double number line: (3, 45) and (5, 75) both collapse to the unit tick (1, 15).",
      "The shared unit rate is 15; eight minutes accumulate eight copies of it: 120 L.",
    ],
    wrongFeedback: "Audit both pairs before using the rate: 45/3 = 15 and 75/5 = 15 agree, so k = 15 L/min is earned. Then 8 minutes deliver 15 x 8 = 120 L.",
  },
  {
    n: 5, type: "short",
    question: "Two pay-as-you-go phone plans are proportional (no fixed fee). Plan A: 200 min cost $10. Plan B's graph passes through (0, 0) and (100 min, $4). Which plan is cheaper per minute? Justify with k.",
    answer: "Plan B - Plan A k = $0.05/min, Plan B k = $0.04/min, so B is cheaper per minute", accept: ["Plan B. Plan A: k = 10/200 = $0.05 per min. Plan B: k = 4/100 = $0.04 per min. Since 0.04 < 0.05, B charges less for every minute.", "Plan B ($0.04/min < $0.05/min)"],
    visual: {
      kind: "graph",
      xRange: [0, 200], yRange: [0, 10], xStep: 50, yStep: 2,
      axisLabels: { x: "minutes", y: "cost ($)" },
      lines: [
        { p1: [0, 0], p2: [200, 10], tone: "a", label: "Plan A" },
        { p1: [0, 0], p2: [200, 8], tone: "b", label: "Plan B" },
      ],
      points: [{ at: [200, 10], label: "(200, $10)" }, { at: [100, 4], label: "(100, $4)" }],
      caption:
        "Both plans through the origin, each fixed by its given pair. 'Cheaper per minute' compares the two lines' steepness — reduce each pair to its per-minute k and the smaller k wins at every usage level.",
    },
    hints: [
      "\"Cheaper per minute\" is a unit-rate comparison: reduce each plan to its per-minute k.",
      "One plan hands you a pair (200, 10); the other hands you a graph point (100, 4) - both are (quantity, cost) pairs, so the same division applies.",
      "10 ÷ 200 = 0.05 and 4 ÷ 100 = 0.04 - the smaller k wins every minute, at every usage level.",
    ],
    wrongFeedback: "Cheaper per minute is a unit-rate contest: Plan A charges 10/200 = $0.05 per minute, Plan B charges 4/100 = $0.04 per minute. Comparing the sticker totals ($10 vs $4) without dividing by the minutes compares different amounts of service - B's smaller k wins.",
  },
  {
    n: 6, type: "short",
    question: "A proportional graph passes through (2, 3) and (6, 9) (and the origin). Compute its slope from the two given points, then confirm it with y/x at (6, 9).",
    answer: "Slope = 1.5; confirmation: 9/6 = 1.5", accept: ["Slope = (9 - 3)/(6 - 2) = 6/4 = 1.5; confirmation: 9/6 = 1.5 - the same, because the line passes through the origin"],
    visual: {
      kind: "graph",
      xRange: [0, 7], yRange: [0, 10], xStep: 1, yStep: 2,
      lines: [{ p1: [0, 0], p2: [6, 9], tone: "a" }],
      points: [{ at: [2, 3], label: "(2, 3)" }, { at: [6, 9], label: "(6, 9)" }],
      caption:
        "The graph from the question: the step from (2, 3) to (6, 9) climbs 6 while running 4 — the steepness lives in that step. Through the origin, y/x at a single point must return the same number.",
    },
    hints: [
      "Slope uses CHANGES: rise is the difference of the y's, run the difference of the x's.",
      "On the graph, the step from (2, 3) to (6, 9) climbs 6 while running 4 - the steepness lives in that step, not in either point alone.",
      "6 ÷ 4 = 1.5, and the origin shortcut y/x at (6, 9) returns 1.5 as well - the two computations must agree on a proportional graph.",
    ],
    wrongFeedback: "Slope runs on CHANGES: from (2, 3) to (6, 9) the rise is 6 and the run is 4, so slope = 6/4 = 1.5. Using one point alone skips the step between the points. The origin check agrees: 9/6 = 1.5.",
  },
  {
    n: 7, type: "mc",
    question: "Which change has the greatest scale factor (new ÷ original)?",
    choices: ["4 cm → 8 cm", "10 cm → 15 cm", "5 cm → 20 cm", "3 cm → 3 cm"], answer: "5 cm → 20 cm",
    hints: [
      "Compute new ÷ original for all four - scale factors are just four divisions.",
      "Sort the multipliers: 2, 1.5, 4, 1 - the maintained size (3 cm → 3 cm) is the landmark 1, and only one option beats doubling.",
      "20 ÷ 5 = 4 is the largest multiplier; the photo quadrupled in length.",
    ],
    wrongFeedback: "Scale factor is new / original for each change: 2, 1.5, 4, 1. The 3 cm to 3 cm option is the landmark 1 (no change), and only 5 cm to 20 cm quadruples - the greatest factor is 4.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "On a distance-time graph through (0, 0) and (4 h, 100 km), Rosa computes the slope as 4 ÷ 100 = 0.04 and announces \"the speed is 0.04 km/h.\" Find her error and give the correct speed.",
    answer: "25 km/h - Rosa inverted the slope", accept: ["Rosa inverted the slope. Slope = rise ÷ run = change in distance ÷ change in time = 100 ÷ 4 = 25 km/h. Her 0.04 is the reciprocal constant - hours per kilometre (0.04 h/km) - a true number, but not the speed.", "25 km/h"],
    visual: {
      kind: "graph",
      xRange: [0, 5], yRange: [0, 120], xStep: 1, yStep: 20,
      axisLabels: { x: "time (h)", y: "distance (km)" },
      lines: [{ p1: [0, 0], p2: [4, 100], tone: "a" }],
      points: [{ at: [4, 100], label: "(4 h, 100 km)" }],
      caption:
        "Rosa's graph: distance is the rise, time is the run. Her 0.04 is the same line read in the opposite direction — hours per kilometre, a true number, but not the speed.",
    },
    hints: [
      "Slope = rise/run: which quantity is graphed on the vertical axis, and what are the units of the answer you want?",
      "The pair (4 h, 100 km) collapses to the unit tick on the double number line: 1 h ↔ 25 km. Rosa's tick reads 1 km ↔ 0.04 h - the same line, opposite direction.",
      "Speed asks \"distance per time\": 100 ÷ 4 = 25, with units km/h; her division answered \"time per distance.\"",
    ],
    wrongFeedback: "Slope is rise over run - distance over time - not the other way round. Rosa computed hours per kilometre (0.04 h/km). The speed is 100 / 4 = 25 km/h.",
  },
  {
    n: 9, type: "short",
    question: "A line through the origin has slope 0.75 (and y = k·x). (a) Give two points on it besides (0, 0), with whole-number coordinates. (b) Write its equation.",
    answer: "(a) (4, 3) and (8, 6) (b) y = 0.75x", accept: ["(a) (4, 3) and (8, 6) (any (x, 0.75x) pair) (b) y = 0.75x"],
    hints: [
      "Points on the line satisfy y = 0.75x - pick x values that make y whole: multiples of 4.",
      "Ratio table for k = 3/4: the x row 4, 8 sits under the y row 3, 6 - the fraction form of the slope builds whole pairs.",
      "0.75 = 3/4, so x = 4 gives y = 3 and doubling gives (8, 6); the equation just names k: y = 0.75x.",
    ],
    wrongFeedback: "Points must satisfy y = 0.75x. Whole coordinates come from x-values that clear the fraction: 0.75 = 3/4, so x = 4 gives y = 3 and x = 8 gives y = 6. Swapping the coordinates inverts the slope - the equation in (b) is y = 0.75x.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A cyclist's distance-time graph is a straight line through (0, 0) and (3 h, 45 km). (a) Find the slope of the graph. (b) State the same constant as a unit rate, in words. (c) State it as a multiple: distance = ___ × time. (d) How far does the cyclist ride in 5.5 h?",
    answer: "(a) Slope = 15 (b) 15 km per hour (c) distance = 15 × time (d) 82.5 km", accept: ["(a) Slope = 45/3 = 15. (b) Unit rate: 15 km per hour. (c) distance = 15 × time. (d) 15 × 5.5 = 82.5 km.", "15; 15 km per hour; 15; 82.5 km"],
    visual: {
      kind: "graph",
      xRange: [0, 4], yRange: [0, 50], xStep: 1, yStep: 10,
      axisLabels: { x: "time (h)", y: "distance (km)" },
      lines: [{ p1: [0, 0], p2: [3, 45], tone: "a" }],
      points: [{ at: [3, 45], label: "(3 h, 45 km)" }],
      caption:
        "The cyclist's line through the origin and (3 h, 45 km). One constant, four costumes: its slope, its unit rate and its multiple are the same number — read it off the rise over the run.",
    },
    hints: [
      "One constant, four costumes - the number never changes, only its label. Start with rise ÷ run.",
      "The unit tick on the double number line (1 h, 15 km) is simultaneously the slope step, the unit rate, and the multiple.",
      "45 ÷ 3 = 15 fixes the constant; part (d) is that constant applied: 15 × 5.5 = 82.5.",
    ],
    wrongFeedback: "One constant wears all four costumes here: 45 / 3 = 15. That is the slope, the unit rate of 15 km per hour, and the multiple in distance = 15 x time - and it gives (d) 15 x 5.5 = 82.5 km.",
  },
];
