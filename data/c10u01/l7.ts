// Lesson C10U01 L7 - transcribed from curriculum/content/C10U01-measurement-systems.md
import type { PracticeItem } from "../u04";
import type { C10U01LessonData } from "./index";

export const C10U01L7_GOAL =
  "I can move through a mixed measurement problem - choosing units, converting with provided factors, applying perimeter or circumference, and checking reasonableness - without being told which tool to use first.";

export const C10U01L7_VOCAB = [
  { term: "Clinic set", def: "a mixed practice set where the first skill is recognizing WHICH tool the problem needs; no labels, like real work." },
  { term: "Reasonableness check", def: "the final step of every problem in this unit: compare the answer to a referent or an estimate before accepting it." },
];

export const C10U01L7_TEACHING: C10U01LessonData["teaching"] = {
  workedExample:
    "\"A bedroom is 4 m by 3.5 m. Baseboards are fitted to all walls except a 0.9 m door opening. How many metres of baseboard?\" Triage: asked for metres; all data already in metres - no conversion. Tool: perimeter with an adjustment. P = 2(4 + 3.5) = 15 m; minus the door: 15 - 0.9 = 14.1 m. Reasonableness: four walls of a small bedroom are about 15 m.",
  selfExplanation: {
    prompt: "Why is \"which units, and are they consistent?\" the first question, before \"which formula?\"",
    choices: [
      "A correct formula on mixed units gives a confidently wrong answer that no later step can catch",
      "Because formulas already correct for mixed units",
      "Because unit checks only matter when the answer looks wrong",
    ],
    answer: "A correct formula on mixed units gives a confidently wrong answer that no later step can catch",
  },
  paired: "Third side of a triangle with perimeter 30 in and two sides 11 in and 8 in -> 11 in (30 - 11 - 8)",
  faded:
    "\"2.5 yd -> in: 2.5 x 36 = ___ in\" -> 90 in",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 4, h: 3.5, sideLabels: ["4 m", "3.5 m", "4 m", "3.5 m"] },
      ],
      caption:
        "The bedroom, 4 m by 3.5 m. Baseboards follow the boundary: P = 2 × (4 + 3.5) = 15 m, minus the 0.9 m door opening = 14.1 m. All the data was already in metres — the triage step found no conversion to do.",
    },
    paired: {
      kind: "polygons",
      shapes: [
        { preset: "scaleneTriangle", sideLabels: ["8 in", "?", "11 in"] },
      ],
      caption:
        "The triangle with perimeter 30 in: two sides are 11 in and 8 in, so the third side is 30 − 11 − 8 = 11 in.",
    },
  },
};

export const C10U01L7_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Convert 3.5 yd to inches. (Conversion card: 1 yd = 36 in.)",
    answer: "126 in",
    hints: [
      "Within imperial: which card factor connects yd to in directly?",
      "3.5 x 36.",
      "126 in.",
    ],
    wrongFeedback:
      "Use the direct card factor for inches: 3.5 x 36 = 126 in. 10.5 is this length in feet (3.5 x 3) - the target unit decides whether the factor is 3 or 36.",
    visual: {
      kind: "doubleLine",
      top: { label: "yards", max: 4, marks: [{ value: 0, text: "0" }, { value: 3.5, text: "3.5", emphasis: true }] },
      bottom: { label: "inches", max: 144, marks: [{ value: 0, text: "0" }, { value: 126, text: "?" }] },
      caption:
        "3.5 yards on the top line; its inch mark is ?. The card says 1 yd = 36 in — multiply.",
    },
  },
  {
    n: 2, type: "mc",
    question: "3.5 m expressed in centimetres is:",
    choices: ["35 cm", "350 cm", "3500 cm", "0.35 cm"], answer: "350 cm",
    hints: [
      "m -> cm: the count grows - by what factor?",
      "x100.",
      "350 cm. (35 cm used x10; 3500 cm used x1000.)",
    ],
    wrongFeedback:
      "Metres to centimetres is x100: 3.5 x 100 = 350 cm. 35 cm used x10, the centimetre-to-millimetre rung, and 3500 cm used x1000.",
    visual: {
      kind: "doubleLine",
      top: { label: "metres", max: 4, marks: [{ value: 0, text: "0" }, { value: 3.5, text: "3.5", emphasis: true }] },
      bottom: { label: "centimetres", max: 400, marks: [{ value: 0, text: "0" }, { value: 350, text: "?" }] },
      caption:
        "3.5 metres on the top line; the centimetre mark is ?. Metres to centimetres multiplies by 100 — read the matching choice.",
    },
  },
  {
    n: 3, type: "short",
    question: "A triangle has perimeter 42 in. Two of its sides are 13 in and 12 in. Find the third side.",
    answer: "17 in",
    hints: [
      "Perimeter is the total - the third side is what's left after the known sides.",
      "42 - 13 - 12.",
      "17 in.",
    ],
    wrongFeedback:
      "The third side is what is left of the total: 42 - 13 - 12 = 17 in. The perimeter is the whole 42 in, not a sum to build up again.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "scaleneTriangle", sideLabels: ["13 in", "?", "12 in"] },
      ],
      caption:
        "The triangle with perimeter 42 in. Two sides are labelled, 13 in and 12 in; the third side is the ?. Perimeter is the whole boundary — the three sides must add to 42.",
    },
  },
  {
    n: 4, type: "short",
    question: "A bedroom is 5 m by 3 m. Baseboards are fitted to all four walls except a 0.8 m door opening. How many metres of baseboard are needed?",
    answer: "15.2 m",
    hints: [
      "Full perimeter first, then the adjustment - and check whether any conversion is needed (it isn't: all metres).",
      "2(5 + 3) = 16 m.",
      "16 - 0.8 = 15.2 m.",
    ],
    wrongFeedback:
      "Perimeter first: 2(5 + 3) = 16 m, then subtract the 0.8 m door opening: 15.2 m. All the data are already in metres - no conversion is hiding here.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 5, h: 3, sideLabels: ["5 m", "3 m", "5 m", "3 m"] },
      ],
      caption:
        "The bedroom, 5 m by 3 m. The baseboard follows all four walls except a 0.8 m door opening: full perimeter first, then subtract the opening. The amount needed is ?.",
    },
  },
  {
    n: 5, type: "short",
    question: "A circle has circumference 94.2 cm. Find its radius. (Use pi = 3.14.)",
    answer: "15 cm", accept: ["15 cm (d = 94.2 / 3.14 = 30 cm; r = 30 / 2 = 15 cm)"],
    hints: [
      "Work backwards in two stages: circumference -> diameter -> radius.",
      "94.2 / 3.14 = 30 cm is the diameter.",
      "Halve it: r = 15 cm.",
    ],
    wrongFeedback:
      "Work backwards in two stages: d = 94.2 / 3.14 = 30 cm, then halve for the radius: 15 cm. 30 cm is the diameter, not the radius.",
    visual: {
      kind: "circle",
      circumferenceLabel: "C = 94.2 cm",
      radius: { label: "r = ?" },
      caption:
        "The circumference is given: 94.2 cm. The radius is the ?. Work backwards in two steps: C ÷ π gives the diameter, and the radius is half of that.",
    },
  },
  {
    n: 6, type: "short",
    question: "A delivery truck is 8 ft tall. A parkade entrance is signed with a clearance of 2.4 m. Does the truck fit? Justify with a conversion. (Factor: 1 ft = 30.48 cm.)",
    answer: "No - the truck is 8 x 30.48 = 243.84 cm = 2.44 m tall, which exceeds the 2.4 m clearance by about 4 cm", accept: ["No. The truck is 2.44 m tall, which exceeds the 2.4 m clearance by about 4 cm."],
    hints: [
      "A decision needs both heights in one unit - convert the truck.",
      "8 x 30.48 = 243.84 cm = 2.44 m.",
      "2.44 > 2.4 - it does not fit.",
    ],
    wrongFeedback:
      "Convert before deciding: 8 x 30.48 = 243.84 cm = 2.44 m. That is about 4 cm over the 2.4 m clearance, so the truck does not fit - the verdict needs that conversion behind it.",
    visual: {
      kind: "doubleLine",
      top: { label: "feet", max: 9, marks: [{ value: 0, text: "0" }, { value: 8, text: "8", emphasis: true }] },
      bottom: { label: "centimetres", max: 270, marks: [{ value: 0, text: "0" }, { value: 243.84, text: "?" }] },
      caption:
        "The truck's height: 8 feet on the top line, its centimetre mark ?. The factor is 1 ft = 30.48 cm. The parkade clearance is 2.4 m — convert the truck's height to metres as well, then compare the two numbers in the same unit.",
    },
  },
  {
    n: 7, type: "short",
    question: "Estimate the height of a two-storey house, and name the referent you used.",
    answer: "About 6 m; referent: one storey is about 3 m, doubled", accept: ["About 6 m (accept 5-8 m); referent: one storey is about 3 m (a door, 2 m, plus ceiling structure), doubled", "About 6 m"],
    hints: [
      "Build the estimate from a smaller referent: what's one storey?",
      "About 3 m per storey x 2.",
      "About 6 m.",
    ],
    wrongFeedback:
      "Build from one storey: about 3 m per storey x 2 = about 6 m. Name the referent - one storey, about 3 m - so the estimate can be checked.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Alex converts 5 km to miles by writing 5 x 1.609 = 8.05 mi. (Factor: 1 mi = 1.609 km.) Find Alex's mistake, give the correct conversion, and state the reasonableness check that would have caught it.",
    answer: "About 3.1 mi - the factor converts miles INTO kilometres, so Alex used it in the wrong direction; correct: 5 / 1.609 is about 3.1 mi. A mile is LONGER than a kilometre, so the number of miles must be SMALLER than the number of kilometres - 8.05 > 5 fails the check immediately", accept: ["The factor converts miles INTO kilometres; Alex used it in the wrong direction. Correct: 5 / 1.609 is about 3.1 mi. Reasonableness: a mile is LONGER than a kilometre, so the number of miles must be SMALLER than the number of kilometres - 8.05 > 5 fails the check immediately."],
    hints: [
      "Compare sizes first: which unit is longer, the mile or the kilometre?",
      "Longer unit -> smaller count: divide by 1.609.",
      "5 / 1.609 is about 3.11 -> about 3.1 mi.",
    ],
    wrongFeedback:
      "Before you box it: bigger or smaller than what you started with - and is that the right direction? The check takes five seconds and catches the most common error in this unit.",
    visual: {
      kind: "doubleLine",
      top: { label: "kilometres", max: 6, marks: [{ value: 0, text: "0" }, { value: 5, text: "5", emphasis: true }] },
      bottom: { label: "miles", max: 4, marks: [{ value: 0, text: "0" }, { value: 3.1, text: "?" }] },
      caption:
        "5 kilometres on the top line; the mile mark is ?. Alex multiplied by 1.609 and got 8.05 — but a mile is LONGER than a kilometre, so the number of miles must be SMALLER than 5. Any answer bigger than 5 fails that check before any arithmetic.",
    },
  },
  {
    n: 9, type: "mc",
    question: "A can has diameter 8 cm. Which is the best ESTIMATE of its circumference?",
    choices: ["8 cm", "16 cm", "25 cm", "80 cm"], answer: "25 cm",
    hints: [
      "Circumference is a little more than 3 diameters - estimate before computing.",
      "3 x 8 = 24, a little more -> near 25 (exact: 3.14 x 8 = 25.12).",
      "25 cm.",
    ],
    wrongFeedback:
      "Circumference is a little more than 3 diameters: 3 x 8 = 24, so about 25 cm (exactly 25.12 cm). 80 cm would be ten diameters - far too far around an 8 cm can.",
    visual: {
      kind: "circle",
      diameter: { label: "d = 8 cm" },
      circumferenceLabel: "C = ?",
      caption:
        "The can, diameter 8 cm. Estimate first: circumference is a little more than 3 diameters, so a little more than 24 cm. The best estimate among the choices is the one nearest 3.14 × 8.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A rectangular patio is 6 yd long and 4 yd wide. It is edged on all sides with bricks laid end to end, and each brick covers 8 in of edge. How many bricks are needed?",
    answer: "90 bricks", accept: ["90 bricks (P = 2(6 + 4) = 20 yd; 20 x 36 = 720 in; 720 / 8 = 90)"],
    hints: [
      "Perimeter first, in the given unit - then get it into the bricks' unit.",
      "20 yd = 720 in.",
      "720 / 8 = 90 bricks.",
    ],
    wrongFeedback:
      "Keep one unit all the way: P = 2(6 + 4) = 20 yd = 720 in. Each brick covers 8 in, so 720 / 8 = 90 bricks. Mixed units are where this problem hides its trap.",
    visual: {
      kind: "polygons",
      shapes: [
        { preset: "rectangle", w: 6, h: 4, sideLabels: ["6 yd", "4 yd", "6 yd", "4 yd"] },
      ],
      caption:
        "The patio, 6 yd by 4 yd. Bricks follow this whole boundary, each covering 8 in of edge: find the perimeter, get it into INCHES (the bricks' unit), then divide by 8.",
    },
  },
];
