// Lesson T3U01 L2 - transcribed from curriculum/content/T3U01-si-measurement.md
import type { PracticeItem } from "../u04";

export const T3U01L2_GOAL =
  "I can name the SI unit family for length, area, volume, capacity, mass and temperature, and state how the units inside each family are related - including why area steps multiply by 100 and volume/capacity steps by 1000.";

export const T3U01L2_VOCAB = [
  { term: "Capacity", def: "how much a container holds, measured in litres (L) and millilitres (mL). Capacity is volume, measured from the inside." },
  { term: "Volume", def: "the space a solid takes up, measured in cubic units: cm3, m3." },
  { term: "Mass", def: "the amount of matter in an object, measured in grams (g), kilograms (kg) and tonnes (t)." },
  { term: "Tonne (t)", def: "the large mass unit: 1 t = 1000 kg. (Not the same as the imperial ton in T3U02.)" },
];

export const T3U01L2_TEACHING = {
  workedExample:
    "Two families, one pattern. Length is built on the metre: km - m - (and below) dm, cm, mm; each step multiplies or divides by 10, so 1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm. Mass is built on the gram, with the kilogram as the working base unit you'll meet most: 1 kg = 1000 g, 1 g = 1000 mg, and for truck-sized masses, 1 tonne = 1000 kg. Notice mass uses the same tens - the ladder shape never changes inside SI, only the unit names do.",
  selfExplanation: {
    prompt: "1 m = 100 cm but 1 kg = 1000 g. Both are SI, so why different counts?",
    choices: [
      "The number of ladder steps differs: metre to centimetre is two steps (10 x 10), kilogram to gram is three steps (10 x 10 x 10) - the step size is always ten",
      "Mass units are just built differently from length units",
    ],
    answer: "The number of ladder steps differs: metre to centimetre is two steps (10 x 10), kilogram to gram is three steps (10 x 10 x 10) - the step size is always ten",
  },
  paired: "How many milligrams are in 1 kilogram? -> Steps: kg -> g is x1000, g -> mg is x1000, so 1 kg = 1000 x 1000 = 1,000,000 mg",
  faded:
    "\"1 km = ___ m, so 1 km = ___ cm (two more steps of x10 each: m -> dm -> cm).\" -> 1000; 100,000",
};

export const T3U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many centimetres are there in 1 metre?",
    answer: "100 cm", accept: ["100"],
    hints: [
      "How many steps down the ladder is centi from the base unit?",
      "Each step multiplies by 10: 10 x 10.",
      "Two steps of x10 give the count of centimetres in a metre.",
    ],
    wrongFeedback:
      "Metre to centimetre is two ladder steps down: 1 m = 10 dm = 100 cm. (10 is only the first step.)",
  },
  {
    n: 2, type: "mc",
    question: "Which unit is the base unit of length in SI?",
    choices: ["kilometre", "centimetre", "metre", "inch"], answer: "metre",
    hints: [
      "Which choice has no prefix attached to it?",
      "Kilo- and centi- are prefixes; strip them and one bare unit remains.",
      "One choice is not even metric. The bare SI unit left standing is the base unit.",
    ],
    wrongFeedback:
      "The metre is the base unit; kilometre and centimetre are the metre scaled by prefixes. The inch is imperial - not SI at all.",
  },
  {
    n: 3, type: "short",
    question: "How many grams are there in 1 kilogram?",
    answer: "1000 g", accept: ["1000"],
    hints: [
      "What number does the prefix kilo always stand for?",
      "Kilo = 10 x 10 x 10.",
      "A kilogram is that many single grams.",
    ],
    wrongFeedback:
      "Kilo means 1000 times the base unit, in every family: 1 kg = 1000 g.",
  },
  {
    n: 4, type: "short",
    question: "How many square centimetres are there in 1 square metre?",
    answer: "10,000 cm2", accept: ["10000 cm2", "10,000 cm²", "10000"],
    hints: [
      "How many centimetres fit along ONE edge of a square metre?",
      "The square is that many rows, each with that many centimetre squares.",
      "Multiply the edge count by itself: rows x squares per row.",
    ],
    wrongFeedback:
      "A square metre is 100 cm long AND 100 cm wide: 100 x 100 = 10,000 cm2. The answer 100 counts only one direction.",
  },
  {
    n: 5, type: "short",
    question:
      "A hall floor is measured for new flooring. The supplier wants the order in square metres, but the room's area was first paced out as \"about 400 square feet.\" Without converting (that skill is Lesson 4), answer this: which family of units does m2 belong to, and what are the two length units whose product makes one square metre?",
    answer: "The SI family; one metre x one metre", accept: ["m2 is an SI area unit; one square metre is one metre x one metre", "SI; m x m"],
    hints: [
      "What does the small raised 2 in m2 tell you about how the unit is built?",
      "Area = length x length. Name the SI length unit, then multiply it by itself.",
      "The family is SI, and the unit is the base length unit squared.",
    ],
    wrongFeedback:
      "Area units are built from two lengths multiplied: m2 = m x m. Square feet belong to the imperial family; square metres are the SI family, built on the metre.",
  },
  {
    n: 6, type: "short",
    question: "How many millilitres are there in 1 litre?",
    answer: "1000 mL", accept: ["1000"],
    hints: [
      "How many steps below the base unit is milli?",
      "Three steps, each /10 going down means the count in one litre is 10 x 10 x 10.",
      "Multiply the three tens for the count.",
    ],
    wrongFeedback:
      "Milli is three steps down in every family: 1 L = 1000 mL.",
  },
  {
    n: 7, type: "short",
    question: "A fish tank is a cube 10 cm x 10 cm x 10 cm. How many litres of water does it hold when full?",
    answer: "1 L",
    hints: [
      "Find the volume of the cube in cm3: edge x edge x edge.",
      "How many cm3 make one litre? Use the worked example's cube - this tank IS that cube.",
      "Divide the cm3 count by the cm3-per-litre count.",
    ],
    wrongFeedback:
      "Volume first: 10 x 10 x 10 = 1000 cm3. Capacity connects: 1000 cm3 is exactly 1 L (and 1 mL = 1 cm3, so the tank holds 1000 mL = 1 L).",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom says: \"1 m = 100 cm, so 1 m2 = 100 cm2. The number just carries over.\" Find Tom's mistake and give the correct value of 1 m2 in cm2.",
    answer: "1 m2 = 10,000 cm2 - area counts squares in two directions: 100 x 100",
    accept: ["Tom's mistake: he carried the length factor into area unchanged. Area counts squares in two directions: a square metre is 100 cm by 100 cm, so 1 m2 = 100 x 100 = 10,000 cm2.", "10,000 cm2"],
    hints: [
      "Draw Tom's square metre as a grid: how many centimetre squares fit along the top edge? Down the side?",
      "The total is rows x squares per row, not the edge count alone.",
      "Multiply the edge count by itself for the correct conversion.",
    ],
  },
  {
    n: 9, type: "short",
    question: "A delivery truck's load has a mass of 3.5 tonnes. Write this mass in kilograms.",
    answer: "3500 kg",
    hints: [
      "How many kilograms are in one tonne?",
      "The load is 3.5 of those units - multiply 3.5 by the per-tonne count.",
      "3 x 1000 for the whole tonnes, plus 0.5 x 1000 for the half tonne; add them.",
    ],
    wrongFeedback:
      "1 tonne = 1000 kg, so 3.5 t = 3.5 x 1000 = 3500 kg. Tonnes step to kilograms by thousands, not hundreds.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) How many litres are there in 1 cubic metre? (b) A water tank has a volume of 2.4 m3. How many litres of water does it hold?",
    answer: "1000 L; 2400 L", accept: ["(a) 1000 L. (b) 2400 L"],
    hints: [
      "For (a), chain the two facts you know: cm3 in a m3, and cm3 in a litre. For (b), use your (a) answer as the conversion rate.",
      "(a) 1,000,000 cm3 / 1000 cm3 per litre. (b) Multiply the m3 count by the litres-per-m3 rate.",
      "(a) The division gives a round thousand. (b) 2 x rate + 0.4 x rate, then add.",
    ],
    wrongFeedback:
      "For (a): 1 m3 = 1,000,000 cm3 and 1000 cm3 = 1 L, so 1 m3 = 1,000,000 / 1000 = 1000 L. For (b): 2.4 x 1000 = 2400 L.",
  },
];
