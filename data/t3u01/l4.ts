// Lesson T3U01 L4 - transcribed from curriculum/content/T3U01-si-measurement.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U01L4_GOAL =
  "I can convert SI measurements to imperial units by setting up a proportion from a provided conversion factor, use the temperature formulas in both directions, and give a sensible approximation when an exact answer is not needed.";

export const T3U01L4_VOCAB = [
  { term: "Proportion", def: "two equivalent fractions set equal: when 1 in = 2.54 cm, then (inches / 1) = (centimetres / 2.54)." },
  { term: "Conversion factor", def: "the provided fact that links two units: 1 inch = 2.54 cm. Factors are GIVEN in this course, never memorized." },
  { term: "Unit rate", def: "the \"per one\" value: 2.54 cm per inch. Scaling the unit rate by the amount you have is the whole conversion." },
  { term: "Approximation", def: "a close-enough value, marked with ≈, used when an exact conversion is unnecessary (1 inch ≈ 2.5 cm)." },
];

export const T3U01L4_TEACHING = {
  workedExample:
    "A Canadian plan gives a shelf depth of 45 cm; a US pattern book works in inches. Provided factor: 1 inch = 2.54 cm. Build the proportion from the unit rate: every 1 inch matches 2.54 cm, so inches = centimetres / 2.54. 45 / 2.54 = 17.716... -> ≈ 17.7 in. Read the direction off the factor: centimetres are the smaller unit, so the inch count must be SMALLER than 45 - division is the right move, and 17.7 passes the reasonableness check. Second example, longer distance: a trail of 120 km in miles, factor 1 mile ≈ 1.6093 km: miles = 120 / 1.6093 = 74.566... -> ≈ 74.6 mi. Same shape every time: amount / (factor per unit).",
  selfExplanation: {
    prompt: "To convert centimetres to inches we DIVIDE by 2.54 because...",
    choices: [
      "Each inch contains 2.54 cm, so the question is how many groups of 2.54 cm fit - division",
      "Because division is always used when leaving the SI system",
      "Because centimetres are bigger than inches, so fewer of them are needed",
    ],
    answer: "Each inch contains 2.54 cm, so the question is how many groups of 2.54 cm fit - division",
  },
  paired: "Convert 30 cm to inches (1 in = 2.54 cm) -> 30 / 2.54 = 11.81... -> ≈ 11.8 in",
  faded:
    "\"Convert 200 cm to inches: inches = 200 / ___ = ___ in (nearest tenth).\" -> 2.54; 78.7",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["Centimetres (cm)", "Inches (in)"],
      columns: [
        {
          top: "2.54",
          bottom: "1"
        },
        {
          top: "45",
          bottom: "17.7"
        }
      ],
      caption: "The proportion from the worked example: every 1 inch contains 2.54 centimetres, so 45 centimetres holds 45 divided by 2.54, about 17.7 inches. The second example has the same shape: 120 kilometres divided by 1.6093 kilometres per mile is about 74.6 miles."
    } satisfies VisualSpec,
    paired: {
      kind: "ratioTable",
      rowLabels: ["Centimetres (cm)", "Inches (in)"],
      columns: [
        {
          top: "2.54",
          bottom: "1"
        },
        {
          top: "30",
          bottom: "≈ 11.8"
        }
      ],
      caption: "The paired conversion in table form: 2.54 centimetres per inch, and 30 centimetres to convert. Dividing gives about 11.8 inches."
    } satisfies VisualSpec,
  },
};

export const T3U01L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Convert 60 cm to inches. (1 in = 2.54 cm; nearest tenth.)",
    answer: "≈ 23.6 in", accept: ["23.6 in"],
    hints: [
      "The factor says 1 inch contains how many centimetres? So is one inch bigger or smaller than one centimetre?",
      "Bigger unit -> smaller count -> the operation is division by the factor.",
      "Divide 60 by 2.54 and round to the nearest tenth.",
    ],
    wrongFeedback:
      "Inches = 60 / 2.54 = 23.62... ≈ 23.6 in. If you multiplied, your answer (152.4) says the shelf is over 150 inches long - bigger number, wrong direction: inches are the bigger unit, so the count must shrink.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Centimetres (cm)", "Inches (in)"],
      columns: [
        {
          top: "2.54",
          bottom: "1"
        },
        {
          top: "60",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The given factor: 1 inch contains 2.54 centimetres. The ? is how many inches are in 60 centimetres, to the nearest tenth."
    },
  },
  {
    n: 2, type: "short",
    question: "Convert 5 km to miles. (1 mi ≈ 1.6093 km; nearest tenth.)",
    answer: "≈ 3.1 mi", accept: ["3.1 mi"],
    hints: [
      "Which is the longer unit, the mile or the kilometre?",
      "Longer unit, smaller count: divide the kilometres by the km-per-mile factor.",
      "5 / 1.6093 - your answer should land just above 3.",
    ],
    wrongFeedback:
      "Miles = 5 / 1.6093 = 3.106... ≈ 3.1 mi. A mile is LONGER than a kilometre, so 5 km must be fewer than 5 miles.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Kilometres (km)", "Miles (mi)"],
      columns: [
        {
          top: "1.6093",
          bottom: "1"
        },
        {
          top: "5",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The given factor: 1 mile is about 1.6093 kilometres. The ? is 5 kilometres in miles, to the nearest tenth — fewer than 5, because a mile is the longer unit."
    },
  },
  {
    n: 3, type: "mc",
    question: "A rope is 100 m long. Using 1 yd ≈ 0.9144 m, its length in yards (nearest tenth) is:",
    choices: ["91.4 yd", "109.4 yd", "110.4 yd", "90.4 yd"], answer: "109.4 yd",
    hints: [
      "Is a yard longer or shorter than a metre? So should the count be more or less than 100?",
      "Shorter unit -> bigger count -> divide by 0.9144.",
      "100 / 0.9144 lands just under 109.4 - find the matching choice.",
    ],
    wrongFeedback:
      "Yards = 100 / 0.9144 = 109.36... ≈ 109.4 yd. A is the factor itself multiplied by 100 (100 x 0.9144) - that converts in the wrong direction; a yard is slightly SHORTER than a metre, so the yard count is slightly MORE than 100.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Metres (m)", "Yards (yd)"],
      columns: [
        {
          top: "0.9144",
          bottom: "1"
        },
        {
          top: "100",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The given factor: 1 yard is about 0.9144 metres. The rope is 100 metres; the ? is its length in yards — compute it, then match it to a choice."
    },
  },
  {
    n: 4, type: "short",
    question: "A health chart lists normal body temperature as 37°C. Convert it to Fahrenheit. (°F = (9/5) x °C + 32.)",
    answer: "98.6°F", accept: ["98.6 F", "98.6 degrees Fahrenheit"],
    hints: [
      "The formula has two operations. Which comes first?",
      "Multiply 37 by 9/5 (= 1.8): 37 x 1.8 = 66.6.",
      "Add the shift: 66.6 + 32.",
    ],
    wrongFeedback:
      "(9/5) x 37 = 66.6, then + 32 = 98.6°F. Both steps are required: scale by 9/5 AND shift by 32.",
  },
  {
    n: 5, type: "short",
    question:
      "A Canadian hiker's map shows a 12.5 km loop. Her US friend wants the distance in miles for his fitness app. Convert it. (1 mi ≈ 1.6093 km; nearest tenth.)",
    answer: "≈ 7.8 mi", accept: ["7.8 mi"],
    hints: [
      "Set up the proportion: miles = kilometres / (km per mile).",
      "Divide 12.5 by 1.6093.",
      "Round to the nearest tenth, then sanity-check: is your mile count smaller than 12.5?",
    ],
    wrongFeedback:
      "12.5 / 1.6093 = 7.767... ≈ 7.8 mi. The mile count must be smaller than the kilometre count, because each mile covers more ground.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Kilometres (km)", "Miles (mi)"],
      columns: [
        {
          top: "1.6093",
          bottom: "1"
        },
        {
          top: "12.5",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The hiker's loop, in her friend's unit: 1 mile is about 1.6093 kilometres, and the loop is 12.5 kilometres. The ? is the loop in miles, to the nearest tenth."
    },
  },
  {
    n: 6, type: "short",
    question: "A door is about 80 inches tall. Using the approximation 1 in ≈ 2.5 cm, give its height in centimetres.",
    answer: "≈ 200 cm", accept: ["200 cm"],
    hints: [
      "This time you go FROM inches TO centimetres, so each inch ADDS about 2.5 cm. Which operation builds centimetres out of inches?",
      "Multiply the inch count by the approximate per-inch value.",
      "80 x 2.5 = 8 x 25 with the point placed - about two metres of door.",
    ],
    wrongFeedback:
      "Approximation accepted here - but the operation still matters: 80 x 2.5 = 200 cm. (Dividing would say the door is 32 cm tall - knee height.)",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Inches (in)", "Centimetres (cm)"],
      columns: [
        {
          top: "1",
          bottom: "≈ 2.5"
        },
        {
          top: "80",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "This time the table builds upward: each of the door's 80 inches adds about 2.5 centimetres. The ? is the door's approximate height in centimetres."
    },
  },
  {
    n: 7, type: "short",
    question: "A Calgary cold snap hits -10°C. Convert to Fahrenheit. (°F = (9/5) x °C + 32.)",
    answer: "14°F", accept: ["14 F", "14 degrees Fahrenheit"],
    hints: [
      "Work the formula in order: first the multiplication, including the negative sign.",
      "(9/5) x (-10) is negative eighteen.",
      "Add 32 to -18 - the result is still a January-plausible Fahrenheit temperature.",
    ],
    wrongFeedback:
      "(9/5) x (-10) = -18, then -18 + 32 = 14°F. The formula handles the negative - multiply first, then add 32. (A Canadian fun fact to check your answer: -40 is the same in both systems.)",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia converts 254 cm to inches like this: 254 x 2.54 = 645.16, and writes \"645.16 in.\" Find Mia's mistake and give the correct conversion. (1 in = 2.54 cm.)",
    answer: "100 in - she multiplied by the factor instead of dividing (254 / 2.54)",
    accept: ["Mia's mistake: she multiplied by the factor instead of dividing. The factor says each inch CONTAINS 2.54 cm, so the question is how many 2.54 cm groups fit in 254 cm: 254 / 2.54 = 100 in exactly.", "100 in"],
    hints: [
      "Reasonableness first: 254 cm is about 2.5 m. Can that really be 645 inches, when a door is about 80 inches?",
      "Read the factor aloud: 'one inch is 2.54 centimetres.' To count inches inside centimetres, you group the centimetres by 2.54 - grouping is which operation?",
      "Divide 254 by 2.54; the answer is a whole number of inches.",
    ],
    wrongFeedback:
      "The factor says each inch CONTAINS 2.54 cm, so count the groups of 2.54 in 254: divide, 254 / 2.54 = 100 in. Multiplying builds centimetres out of inches - the wrong direction here.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Centimetres (cm)", "Inches (in)"],
      columns: [
        {
          top: "2.54",
          bottom: "1"
        },
        {
          top: "254",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The given factor: each inch contains 2.54 centimetres, so counting inches inside 254 centimetres is a grouping question. The ? is the correct inch count. Mia multiplied instead — her 645.16 is not in this table."
    },
  },
  {
    n: 9, type: "short",
    question:
      "A climbing rope is sold in Canada as 450 cm. A US climber's guidebook lists rope lengths in yards. Convert 450 cm to yards. (Walk through metres: 1 yd ≈ 0.9144 m; nearest tenth.)",
    answer: "≈ 4.9 yd", accept: ["4.9 yd"],
    hints: [
      "The given factor mentions metres, but your measurement is in centimetres. What is the first move?",
      "Convert 450 cm to metres (two ladder steps up), THEN apply the factor as a division.",
      "Your metre value divided by 0.9144 lands just under 5 yards.",
    ],
    wrongFeedback:
      "The factor is per metre, so convert inside SI first: 450 cm = 4.5 m. Then 4.5 / 0.9144 = 4.921... ≈ 4.9 yd. Feeding centimetres straight into the per-metre factor is the multistep trap.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Convert 30°C to Fahrenheit. (b) A US weather app reports 68°F. Using °C = (5/9) x (°F - 32), convert it to Celsius and state what kind of day it describes in Calgary terms.",
    answer: "(a) 86°F (b) 20°C - a mild, pleasant day", accept: ["86°F; 20°C - a mild, pleasant day", "(a) 86°F. (b) 20°C - a mild, pleasant day (room temperature)"],
    hints: [
      "For (a), run the forward formula in order. For (b), notice the brackets in the reverse formula: which operation do they force first?",
      "(a) 30 x 1.8 = 54, plus the shift. (b) 68 - 32 = 36, and 36 is chosen because 5/9 of it is exact.",
      "(a) 54 + 32. (b) (5/9) x 36 - divide 36 by 9 first, then multiply by 5.",
    ],
    wrongFeedback:
      "For (a): (9/5) x 30 + 32 = 54 + 32 = 86°F. For (b): subtract FIRST - (68 - 32) = 36 - then (5/9) x 36 = 20°C. Multiplying before subtracting is the reverse-formula trap.",
  },
];
