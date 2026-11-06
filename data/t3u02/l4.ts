// Lesson T3U02 L4 - transcribed from curriculum/content/T3U02-imperial-measurement.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U02L4_GOAL =
  "I can convert imperial measurements into SI with the provided factors - including °F to °C with the reverse formula - and give quick, honest approximations in both directions when an exact answer is not needed.";

export const T3U02L4_VOCAB = [
  { term: "Approximation anchor", def: "a rounded factor kept in your head for estimates: 1 in ≈ 2.5 cm, 1 kg ≈ 2.2 lb, 1 L ≈ 1/4 US gal, 1 km ≈ 0.6 mi." },
  { term: "Exact factor", def: "the official provided value, used when the answer matters: 1 in = 2.54 cm." },
  { term: "Estimate first", def: "the habit of approximating before computing exactly, so a wrong-direction answer gets caught." },
  { term: "Safe side", def: "the direction of error you would rather have: for a luggage limit, an estimate that reads slightly HEAVY protects you." },
];

export const T3U02L4_TEACHING = {
  workedExample:
    "Example 1 (length): A wrench is 10 in long. Provided factor: 1 in = 2.54 cm. Each inch CONTRIBUTES 2.54 cm, so centimetres = 10 x 2.54 = 25.4 cm. Compare T3U01's direction: going cm -> in we divided (counting groups); going in -> cm we multiply (building the total). The factor sentence decides: '1 inch IS 2.54 centimetres' - scaling up the count of inches scales the centimetres with it. Example 2 (speed/distance): A US speed limit sign reads 60 mph. In kilometres per hour: 60 x 1.6093 = 96.558 -> ≈ 96.6 km/h - which is why a Canadian driver glancing at a US sign should think 'a bit over one-and-a-half times.' Example 3 (temperature, reverse formula): Convert 77°F to Celsius with the provided °C = (5/9) x (°F - 32): subtract first - 77 - 32 = 45 - then (5/9) x 45 = 25°C. The brackets exist because the shift must come off BEFORE the rescaling; T3U01's forward trip (25°C -> 77°F) proves the round trip works.",
  selfExplanation: {
    prompt: "In the °F -> °C formula, the subtraction must happen before the multiplication because...",
    choices: [
      "The 32 is Fahrenheit's zero-shift: you have to remove the shift at Fahrenheit's scale before rescaling the degrees to Celsius size",
      "Subtraction is always done before multiplication in mathematics",
      "Because 32 is the multiplier that converts Fahrenheit degrees to Celsius size",
    ],
    answer: "The 32 is Fahrenheit's zero-shift: you have to remove the shift at Fahrenheit's scale before rescaling the degrees to Celsius size",
  },
  paired: "Convert 8 in to centimetres (1 in = 2.54 cm) -> 8 x 2.54 = 20.32 cm",
  faded:
    "\"Convert 41°F to Celsius: °C = (5/9) x (41 - 32) = (5/9) x ___ = ___ °C.\" -> 9; 5",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["Inches (in)", "Centimetres (cm)"],
      columns: [
        {
          top: "1",
          bottom: "2.54"
        },
        {
          top: "10",
          bottom: "25.4"
        }
      ],
      caption: "Example 1 in table form: each inch contributes 2.54 centimetres, so the 10-inch wrench is 25.4 centimetres. The worked example's other conversions have the same shape: 60 mph × 1.6093 is about 96.6 km/h, and 77°F becomes 25°C by the reverse temperature formula."
    } satisfies VisualSpec,
    paired: {
      kind: "ratioTable",
      rowLabels: ["Inches (in)", "Centimetres (cm)"],
      columns: [
        {
          top: "1",
          bottom: "2.54"
        },
        {
          top: "8",
          bottom: "20.32"
        }
      ],
      caption: "The paired conversion: 8 inches at 2.54 centimetres per inch is 20.32 centimetres."
    } satisfies VisualSpec,
  },
};

export const T3U02L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Convert 6 in to centimetres. (1 in = 2.54 cm.)",
    answer: "15.24 cm",
    hints: [
      "Centimetres are smaller than inches, so the centimetre count will be bigger or smaller than 6?",
      "The factor is a building rate: centimetres per inch. Build the total.",
      "Multiply 6 by 2.54 - line up the decimal: 6 x 2.5 = 15, plus 6 x 0.04.",
    ],
    wrongFeedback:
      "Each inch contributes 2.54 cm: 6 x 2.54 = 15.24 cm. Dividing would shrink the count - but centimetres are the smaller unit, so the count must grow.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Inches (in)", "Centimetres (cm)"],
      columns: [
        {
          top: "1",
          bottom: "2.54"
        },
        {
          top: "6",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The given factor: each inch contributes 2.54 centimetres. The ? is 6 inches in centimetres."
    },
  },
  {
    n: 2, type: "short",
    question: "Convert 3 yd to metres. (1 yd ≈ 0.9144 m; nearest hundredth.)",
    answer: "≈ 2.74 m", accept: ["2.74 m"],
    hints: [
      "Is a yard longer or shorter than a metre? Use that to predict: more or less than 3 m?",
      "Scale the per-yard factor by 3.",
      "Round to the nearest hundredth and compare against your prediction.",
    ],
    wrongFeedback:
      "3 x 0.9144 = 2.7432 ≈ 2.74 m. A yard is a little SHORTER than a metre, so 3 yards must be a little less than 3 metres - a result above 3 means the operation flipped.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Yards (yd)", "Metres (m)"],
      columns: [
        {
          top: "1",
          bottom: "0.9144"
        },
        {
          top: "3",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The given factor: 1 yard is about 0.9144 metres. The ? is 3 yards in metres, to the nearest hundredth — a little less than 3, because a yard is a little shorter than a metre."
    },
  },
  {
    n: 3, type: "mc",
    question: "Water boils at 212°F. In Celsius, that is:",
    choices: ["100°C", "90°C", "110°C", "180°C"], answer: "100°C",
    hints: [
      "The formula's brackets come first: 212 - 32 = ?",
      "Rescale 180 by 5/9: divide by 9, then multiply by 5.",
      "The result is the round number Celsius was designed around.",
    ],
    wrongFeedback:
      "(5/9) x (212 - 32) = (5/9) x 180 = 100°C - by design: Celsius was built with water boiling at 100. D is the size of the Fahrenheit span (212 - 32) with no rescaling.",
  },
  {
    n: 4, type: "short",
    question: "A US oven recipe says \"bake at 95°F\" for proofing dough. Convert to Celsius. (°C = (5/9) x (°F - 32).)",
    answer: "35°C", accept: ["35 C", "35 degrees Celsius"],
    hints: [
      "Brackets first: 95 - 32.",
      "Divide the result by 9.",
      "Multiply that quotient by 5.",
    ],
    wrongFeedback:
      "(5/9) x (95 - 32) = (5/9) x 63 = 35°C. Seven nines are 63 - the numbers are built to come out clean when the brackets go first.",
  },
  {
    n: 5, type: "short",
    question:
      "A Canadian driving in Montana sees a speed limit sign: 65 mph. Her dashboard is in km/h. Convert the limit. (1 mi ≈ 1.6093 km; nearest tenth.)",
    answer: "≈ 104.6 km/h", accept: ["104.6 km/h"],
    hints: [
      "Miles are longer than kilometres, so the km/h number will be bigger or smaller than 65?",
      "Scale the per-mile factor by 65.",
      "Round to the nearest tenth; sanity-check against the x1.6 approximation (65 x 1.6 = 104).",
    ],
    wrongFeedback:
      "65 x 1.6093 = 104.6045 ≈ 104.6 km/h. Kilometres are the shorter unit, so the number grows - dividing would tell her to drive 40 km/h on a highway.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Miles (mi)", "Kilometres (km)"],
      columns: [
        {
          top: "1",
          bottom: "1.6093"
        },
        {
          top: "65",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The speed limit, in her dashboard's unit: each mile contributes about 1.6093 kilometres, and the limit is 65 mph. The ? is the limit in km/h, to the nearest tenth."
    },
  },
  {
    n: 6, type: "short",
    question: "A suitcase is 55 cm tall. Using the anchor 1 in ≈ 2.5 cm, estimate its height in inches.",
    answer: "≈ 22 in", accept: ["22 in"],
    hints: [
      "The anchor gives centimetres per inch. Counting inches inside 55 cm is a grouping problem - which operation?",
      "Divide 55 by 2.5 (hint: double both numbers to make it 110 / 5).",
      "State the estimate with ≈ - about twenty-two inches.",
    ],
    wrongFeedback:
      "55 / 2.5 = 22 in. With the anchor you divide centimetres by the per-inch value - same shape as the exact conversion, friendlier number.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Centimetres (cm)", "Inches (in)"],
      columns: [
        {
          top: "≈ 2.5",
          bottom: "1"
        },
        {
          top: "55",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The anchor, used for an estimate: about 2.5 centimetres group into 1 inch. The suitcase is 55 centimetres tall; the ? is its estimated height in inches."
    },
  },
  {
    n: 7, type: "short",
    question: "A jerry can holds 10 L. Using the anchor 1 L ≈ 1/4 US gal, estimate its capacity in US gallons.",
    answer: "≈ 2.5 US gal", accept: ["2.5 US gal", "≈ 2.5 gal"],
    hints: [
      "Each litre is about a quarter of a US gallon. Ten litres is ten quarters.",
      "Multiply 10 by 1/4.",
      "Give the estimate with ≈ and check it against L2's exact style: it should sit a little BELOW 2.64, since a quarter (0.25) slightly understates a litre's true share (0.264).",
    ],
    wrongFeedback:
      "10 x 1/4 = 2.5 US gal. The exact conversion is 2.64 - the anchor is close enough to choose which can to buy.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Litres (L)", "US gallons (gal)"],
      columns: [
        {
          top: "1",
          bottom: "1/4"
        },
        {
          top: "10",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The anchor: each litre is about 1/4 of a US gallon. The jerry can holds 10 litres; the ? is its estimated capacity in US gallons."
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Noah converts 50°F to Celsius like this: (5/9) x 50 - 32 = -4.2, and writes \"-4.2°C.\" Find Noah's mistake and give the correct conversion.",
    answer: "10°C - the brackets force subtracting 32 BEFORE multiplying: (5/9) x (50 - 32) = 10",
    accept: ["Noah's mistake: he multiplied before subtracting - the formula is °C = (5/9) x (°F - 32), and the brackets force the shift off FIRST. Correct: (5/9) x (50 - 32) = (5/9) x 18 = 10°C.", "10°C"],
    hints: [
      "Reasonableness first: 50°F is about 10 degrees above freezing in a system where 32 is freezing. Can the Celsius answer be BELOW zero?",
      "Look at the formula's brackets: what do they make you compute before the fraction touches anything?",
      "Subtract 32 from 50, then rescale: divide by 9, multiply by 5.",
    ],
    wrongFeedback:
      "The brackets force the shift off FIRST: °C = (5/9) x (°F - 32). (5/9) x (50 - 32) = (5/9) x 18 = 10°C. Multiplying before subtracting rescales the shift as well as the degrees.",
  },
  {
    n: 9, type: "short",
    question:
      "A US cookie recipe calls for 12 fl oz of milk. The Canadian cook's measuring cup is in millilitres. Convert 12 fl oz to millilitres. (1 fl oz (US) ≈ 29.5735 mL; nearest millilitre.)",
    answer: "≈ 355 mL", accept: ["355 mL"],
    hints: [
      "You HAVE fluid ounces and the factor gives millilitres per ounce. Build or divide?",
      "Multiply 12 by 29.5735 (12 x 30 minus 12 x 0.4265 gets you close).",
      "Round to the nearest millilitre; sanity-check against the metric cup (250 mL).",
    ],
    wrongFeedback:
      "12 x 29.5735 = 354.882 ≈ 355 mL. Handy check: that's just over the 250 mL metric cup - about a cup and a half, which matches 12 fl oz being 1 1/2 US cups.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Fluid ounces (fl oz)", "Millilitres (mL)"],
      columns: [
        {
          top: "1",
          bottom: "29.5735"
        },
        {
          top: "12",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The recipe amount, in the cook's unit: each fluid ounce contributes about 29.5735 millilitres, and the recipe calls for 12 fluid ounces. The ? is that amount in millilitres, to the nearest millilitre."
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A checked-bag limit is 46 kg. A traveller's bag weighs 100 lb. (a) Estimate the mass in kilograms with the anchor 1 kg ≈ 2.2 lb. (b) Convert exactly (1 kg ≈ 2.2046 lb; nearest tenth) and state whether the bag is under the limit - and whether the estimate was on the safe side.",
    answer: "(a) ≈ 45.5 kg (b) ≈ 45.4 kg - under the limit; the estimate erred high, the safe side",
    accept: ["45.5 kg; 45.4 kg; under the limit; safe side", "(a) 45.5 kg (b) 45.4 kg, under the 46 kg limit; estimate erred high = safe side"],
    hints: [
      "For both parts: kilograms are bigger units than pounds, so the count shrinks - which operation, with which factor in each part?",
      "(a) Divide 100 by the anchor 2.2. (b) Divide 100 by the exact 2.2046 and round to the nearest tenth.",
      "Compare the two results with each other and with 46: which is bigger, and what does that ordering protect against?",
    ],
    wrongFeedback:
      "Both directions divide here (kilograms are the bigger unit): estimate 100 / 2.2 = 45.45... ≈ 45.5 kg; exact 100 / 2.2046 = 45.359... ≈ 45.4 kg. The anchor 2.2 understates the pounds per kilogram, which overstates the kilogram result - safe for a limit.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Pounds (lb)", "Kilograms (kg)"],
      columns: [
        {
          top: "≈ 2.2046",
          bottom: "1"
        },
        {
          top: "100",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "For part (b), the exact conversion: about 2.2046 pounds group into 1 kilogram, and the bag weighs 100 pounds. The ? is its mass in kilograms, to the nearest tenth — compare it with the 46 kg limit and with part (a)'s anchor estimate."
    },
  },
];
