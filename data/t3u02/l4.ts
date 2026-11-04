// Lesson T3U02 L4 - transcribed from curriculum/content/T3U02-imperial-measurement.md
import type { PracticeItem } from "../u04";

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
    ],
    answer: "The 32 is Fahrenheit's zero-shift: you have to remove the shift at Fahrenheit's scale before rescaling the degrees to Celsius size",
  },
  paired: "Convert 8 in to centimetres (1 in = 2.54 cm) -> 8 x 2.54 = 20.32 cm",
  faded:
    "\"Convert 41°F to Celsius: °C = (5/9) x (41 - 32) = (5/9) x ___ = ___ °C.\" -> 9; 5",
};

export const T3U02L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Convert 8 in to centimetres. (1 in = 2.54 cm.)",
    answer: "20.32 cm",
    hints: [
      "Centimetres are smaller than inches, so the centimetre count will be bigger or smaller than 8?",
      "The factor is a building rate: centimetres per inch. Build the total.",
      "Multiply 8 by 2.54 - line up the decimal: 8 x 2.5 = 20, plus 8 x 0.04.",
    ],
    wrongFeedback:
      "Each inch contributes 2.54 cm: 8 x 2.54 = 20.32 cm. Dividing would shrink the count - but centimetres are the smaller unit, so the count must grow.",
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
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A checked-bag limit is 46 kg. A traveller's bag weighs 100 lb. (a) Estimate the mass in kilograms with the anchor 1 kg ≈ 2.2 lb. (b) Convert exactly (1 kg ≈ 2.2046 lb; nearest tenth) and state whether the bag is under the limit - and whether the estimate was on the safe side.",
    answer: "(a) ≈ 45.5 kg. (b) ≈ 45.4 kg - under the limit; the estimate read slightly high, so it erred on the safe side",
    accept: ["(a) 45.5 kg (b) 45.4 kg, under the 46 kg limit; estimate erred high = safe side", "45.5 kg; 45.4 kg; under the limit; safe side"],
    hints: [
      "For both parts: kilograms are bigger units than pounds, so the count shrinks - which operation, with which factor in each part?",
      "(a) Divide 100 by the anchor 2.2. (b) Divide 100 by the exact 2.2046 and round to the nearest tenth.",
      "Compare the two results with each other and with 46: which is bigger, and what does that ordering protect against?",
    ],
    wrongFeedback:
      "Both directions divide here (kilograms are the bigger unit): estimate 100 / 2.2 = 45.45... ≈ 45.5 kg; exact 100 / 2.2046 = 45.359... ≈ 45.4 kg. The anchor 2.2 understates the pounds per kilogram, which overstates the kilogram result - safe for a limit.",
  },
];
