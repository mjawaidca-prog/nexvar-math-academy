// Lesson C10U01 L7 - transcribed from curriculum/content/C10U01-measurement-systems.md
import type { PracticeItem } from "../u04";

export const C10U01L7_GOAL =
  "I can move through a mixed measurement problem - choosing units, converting with provided factors, applying perimeter or circumference, and checking reasonableness - without being told which tool to use first.";

export const C10U01L7_VOCAB = [
  { term: "Clinic set", def: "a mixed practice set where the first skill is recognizing WHICH tool the problem needs; no labels, like real work." },
  { term: "Reasonableness check", def: "the final step of every problem in this unit: compare the answer to a referent or an estimate before accepting it." },
];

export const C10U01L7_TEACHING = {
  workedExample:
    "\"A bedroom is 4 m by 3.5 m. Baseboards are fitted to all walls except a 0.9 m door opening. How many metres of baseboard?\" Triage: asked for metres; all data already in metres - no conversion. Tool: perimeter with an adjustment. P = 2(4 + 3.5) = 15 m; minus the door: 15 - 0.9 = 14.1 m. Reasonableness: four walls of a small bedroom are about 15 m.",
  selfExplanation: {
    prompt: "Why is \"which units, and are they consistent?\" the first question, before \"which formula?\"",
    choices: [
      "Because a correct formula on mixed units produces a confidently wrong answer, and no later step can catch it - only the reasonableness check can",
      "Because formulas don't matter",
    ],
    answer: "Because a correct formula on mixed units produces a confidently wrong answer, and no later step can catch it - only the reasonableness check can",
  },
  paired: "Third side of a triangle with perimeter 30 in and two sides 11 in and 8 in -> 11 in (30 - 11 - 8)",
  faded:
    "\"2.5 yd -> in: 2.5 x 36 = ___ in\" -> 90 in",
};

export const C10U01L7_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Convert 2.5 yd to inches. (Conversion card: 1 yd = 36 in.)",
    answer: "90 in",
    hints: [
      "Within imperial: which card factor connects yd to in directly?",
      "2.5 x 36.",
      "90 in.",
    ],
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
  },
  {
    n: 3, type: "short",
    question: "A triangle has perimeter 30 in. Two of its sides are 11 in and 8 in. Find the third side.",
    answer: "11 in",
    hints: [
      "Perimeter is the total - the third side is what's left after the known sides.",
      "30 - 11 - 8.",
      "11 in.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A bedroom is 4 m by 3.5 m. Baseboards are fitted to all four walls except a 0.9 m door opening. How many metres of baseboard are needed?",
    answer: "14.1 m",
    hints: [
      "Full perimeter first, then the adjustment - and check whether any conversion is needed (it isn't: all metres).",
      "2(4 + 3.5) = 15 m.",
      "15 - 0.9 = 14.1 m.",
    ],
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
  },
  {
    n: 6, type: "short",
    question: "A delivery truck is 8 ft tall. A parkade entrance is signed with a clearance of 2.4 m. Does the truck fit? Justify with a conversion. (Factor: 1 ft = 30.48 cm.)",
    answer: "No - the truck is 8 x 30.48 = 243.84 cm = 2.44 m tall, which exceeds the 2.4 m clearance by about 4 cm", accept: ["No. The truck is 2.44 m tall, which exceeds the 2.4 m clearance by about 4 cm.", "No"],
    hints: [
      "A decision needs both heights in one unit - convert the truck.",
      "8 x 30.48 = 243.84 cm = 2.44 m.",
      "2.44 > 2.4 - it does not fit.",
    ],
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
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Alex converts 5 km to miles by writing 5 x 1.609 = 8.05 mi. (Factor: 1 mi = 1.609 km.) Find Alex's mistake, give the correct conversion, and state the reasonableness check that would have caught it.",
    answer: "About 3.1 mi - the factor converts miles INTO kilometres, so Alex used it in the wrong direction; correct: 5 / 1.609 is about 3.1 mi. A mile is LONGER than a kilometre, so the number of miles must be SMALLER than the number of kilometres - 8.05 > 5 fails the check immediately", accept: ["The factor converts miles INTO kilometres; Alex used it in the wrong direction. Correct: 5 / 1.609 is about 3.1 mi. Reasonableness: a mile is LONGER than a kilometre, so the number of miles must be SMALLER than the number of kilometres - 8.05 > 5 fails the check immediately.", "About 3.1 mi"],
    hints: [
      "Compare sizes first: which unit is longer, the mile or the kilometre?",
      "Longer unit -> smaller count: divide by 1.609.",
      "5 / 1.609 is about 3.11 -> about 3.1 mi.",
    ],
    wrongFeedback:
      "Before you box it: bigger or smaller than what you started with - and is that the right direction? The check takes five seconds and catches the most common error in this unit.",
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
  },
];
