// Lesson T3U04 L3 - transcribed from curriculum/content/T3U04-area-surface-area.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U04L3_GOAL =
  "I can convert area measurements between squared units - SI and imperial - by SQUARING the linear conversion factor (1 ft² = 144 in²), in both directions, including multistep conversions like yd² -> in².";

export const T3U04L3_VOCAB = [
  { term: "Area conversion factor", def: "the number you multiply or divide by to change an area's unit. It is the SQUARE of the linear factor: lengths convert by 12, areas by 12^2 = 144." },
  { term: "Squared unit", def: "a unit of area: in², ft², yd², cm², m². The little 2 is the whole lesson: two dimensions, two conversions." },
  { term: "Direction of conversion", def: "converting toward a SMALLER unit makes the number bigger (multiply); toward a LARGER unit makes it smaller (divide). Check every conversion against this rule." },
];

export const T3U04L3_TEACHING = {
  workedExample:
    "Convert 3 ft² to in². Step 1 (build the factor): 1 ft = 12 in, so one square foot is a square 12 in by 12 in: 1 ft² = 12 x 12 = 144 in². The linear factor 12 is squared because the unit itself is squared. Step 2 (direction): in² is the SMALLER unit, so the number grows - multiply. Step 3: 3 x 144 = 432 in². Verify by the rule: 432 > 3 (smaller unit, bigger number).",
  selfExplanation: {
    prompt: "Why is 1 yd² equal to 9 ft² and not 3 ft²?",
    choices: [
      "Each side converts: 1 yd = 3 ft, and area multiplies the two sides: 3 x 3",
      "Because 1 yd² is measured with a longer ruler than 1 ft²",
      "Because a yard is 3 feet long and area uses the same factor as length",
    ],
    answer: "Each side converts: 1 yd = 3 ft, and area multiplies the two sides: 3 x 3",
  },
  paired: "Convert 5 yd² to ft². -> 45 ft² (5 x 9)",
  faded:
    "\"Convert 2.5 ft² to in²: 2.5 x ___ = ___ in².\" -> 144; 360 in²",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["12 in", "12 in", "12 in", "12 in"],
          label: "one square foot, measured in inches",
          areaLabel: "144 in²"
        }
      ],
      caption: "One square foot, measured in inches: 12 in along every side, so the square holds 12 × 12 = 144 square inches. Scaling up: 3 ft² is 3 × 144 = 432 in². (The 144 unit squares themselves are not drawn one by one — the side labels carry the count.)"
    } satisfies VisualSpec,
    paired: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["3 ft", "3 ft", "3 ft", "3 ft"],
          label: "one square yard, measured in feet",
          areaLabel: "9 ft²"
        }
      ],
      caption: "One square yard, measured in feet: 3 ft along every side, area 3 × 3 = 9 ft². The paired conversion scales it: 5 yd² is 5 × 9 = 45 ft²."
    } satisfies VisualSpec,
  },
};

export const T3U04L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Convert 4 ft² to square inches.",
    answer: "576 in2", accept: ["576 in²", "576"],
    hints: [
      "Which is the smaller unit, in² or ft² - should the number grow or shrink?",
      "The area factor between ft² and in² is the squared linear factor: 12².",
      "Set it up: 4 x 144 = ? in².",
    ],
    wrongFeedback:
      "You used the LINEAR factor 12. Area factors are squared: 1 ft² = 144 in². Multiply by 144.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Square feet (ft²)", "Square inches (in²)"],
      columns: [
        {
          top: "1",
          bottom: "144"
        },
        {
          top: "4",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The area factor: 1 square foot is 144 square inches — the linear factor 12, squared. The ? is 4 square feet in square inches."
    },
  },
  {
    n: 2, type: "short",
    question: "Convert 7 yd² to square feet.",
    answer: "63 ft2", accept: ["63 ft²", "63"],
    hints: [
      "Draw one square yard: how many feet along each side?",
      "The factor is the side count multiplied by itself: 3 x 3.",
      "Set it up: 7 x 9 = ? ft².",
    ],
    wrongFeedback:
      "3 is the linear factor (1 yd = 3 ft). The area factor is 3² = 9: a square yard is 3 ft by 3 ft.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["3 ft", "3 ft", "3 ft", "3 ft"],
          label: "one square yard, measured in feet",
          areaLabel: "?"
        }
      ],
      caption: "One square yard, drawn: 3 feet along each side. Find this one square's area in square feet first — the ? — then scale it to the 7 square yards the question asks about."
    },
  },
  {
    n: 3, type: "short",
    question: "Convert 1.5 m² to square centimetres.",
    answer: "15,000 cm2", accept: ["15000 cm2", "15,000 cm²"],
    hints: [
      "How many centimetres along the side of a square metre? And the area factor is that number...?",
      "1 m² = 100 x 100 cm². Decimals use the same factor.",
      "Set it up: 1.5 x 10,000 = ? cm².",
    ],
    wrongFeedback:
      "You used 100 - the linear factor. For area it is 100² = 10,000. Decimals convert by the same squared factor.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Square metres (m²)", "Square centimetres (cm²)"],
      columns: [
        {
          top: "1",
          bottom: "10,000"
        },
        {
          top: "1.5",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The area factor: 1 square metre is 10,000 square centimetres — the linear factor 100, squared. The ? is 1.5 square metres in square centimetres."
    },
  },
  {
    n: 4, type: "mc",
    question: "1 m² is equal to:",
    choices: ["100 cm²", "1,000 cm²", "10,000 cm²", "10 cm²"], answer: "10,000 cm²",
    hints: [
      "Eliminate by dimension: which options are even AREAS (both sides converted)?",
      "A square metre is a square: 100 cm by 100 cm. Multiply the two sides.",
      "Compute the product 100 x 100 and match it to the options.",
    ],
    wrongFeedback:
      "That is 1 m in cm - a length fact. A square metre is 100 cm by 100 cm: the 100 is applied twice.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["100 cm", "100 cm", "100 cm", "100 cm"],
          label: "one square metre, measured in centimetres",
          areaLabel: "?"
        }
      ],
      caption: "One square metre, measured in centimetres: 100 cm along every side. Its area in square centimetres — the ? — is the two sides multiplied. Compute it, then match it to a choice."
    },
  },
  {
    n: 5, type: "short",
    question: "Convert 864 in² to square feet.",
    answer: "6 ft2", accept: ["6 ft²", "6"],
    hints: [
      "in² -> ft² moves to a LARGER unit: multiply or divide? And by the linear or the squared factor?",
      "Divide by 144.",
      "Set it up: 864 / 144 = ? ft² - check by multiplying your answer by 144.",
    ],
    wrongFeedback:
      "You divided by 12 - the linear factor. in² -> ft² divides by the AREA factor, 144. Check direction: ft² is bigger, so the number shrinks a lot.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Square inches (in²)", "Square feet (ft²)"],
      columns: [
        {
          top: "144",
          bottom: "1"
        },
        {
          top: "864",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The area factor, inverted: 144 square inches group into 1 square foot. The ? is 864 square inches in square feet — a smaller number, because the unit got bigger."
    },
  },
  {
    n: 6, type: "short",
    question: "A countertop has area 8 ft². A supplier quotes material by the square inch. How many square inches is the countertop?",
    answer: "1,152 in2", accept: ["1152 in2", "1,152 in²"],
    hints: [
      "Same conversion as Q1, new costume: ft² to in². Which factor?",
      "Smaller unit -> bigger number -> multiply by 144.",
      "Set it up: 8 x 144 = ? in².",
    ],
    wrongFeedback:
      "Same linear-factor slip: 8 x 12 prices less than a tenth of the material actually needed. Area conversions square the factor: 8 x 144.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Square feet (ft²)", "Square inches (in²)"],
      columns: [
        {
          top: "1",
          bottom: "144"
        },
        {
          top: "8",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The countertop, in the supplier's unit: 1 square foot is 144 square inches, and the countertop is 8 square feet. The ? is its area in square inches."
    },
  },
  {
    n: 7, type: "short",
    question: "Convert 36,000 cm² to square metres.",
    answer: "3.6 m2", accept: ["3.6 m²", "3.6"],
    hints: [
      "cm² -> m²: the number must grow or shrink? By what factor?",
      "Divide by the squared factor 10,000.",
      "Set it up: 36,000 / 10,000 = ? m².",
    ],
    wrongFeedback:
      "You divided by 100. The cm² -> m² divisor is 10,000, and the answer must be SMALLER than 36,000 - 360 m² is a house lot, not this surface.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Square centimetres (cm²)", "Square metres (m²)"],
      columns: [
        {
          top: "10,000",
          bottom: "1"
        },
        {
          top: "36,000",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The area factor, inverted: 10,000 square centimetres group into 1 square metre. The ? is 36,000 square centimetres in square metres."
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "\"Convert 5 ft² to in².\" Cara multiplies 5 x 12 = 60 and writes 60 in². Find her error and the correct conversion.",
    answer: "720 in2",
    accept: ["720 in2", "720 in²", "She used the linear factor 12 instead of the squared area factor 144. Correct: 5 x 144 = 720 in2."],
    hints: [
      "Cara's factor was 12. Where does 12 belong - lengths or areas?",
      "Areas square the linear factor: 12² = 144. Her 60 in² would be the count if only ONE dimension converted.",
      "Recompute: 5 x 144 = ? in², and write the error in one sentence.",
    ],
    wrongFeedback:
      "Areas convert by the SQUARED factor: 1 ft² = 144 in², because the 12 acts along both dimensions. 5 x 144 = 720 in² - the linear factor 12 belongs to lengths only.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["12 in", "12 in", "12 in", "12 in"],
          label: "one square foot, measured in inches",
          areaLabel: "?"
        }
      ],
      caption: "One square foot, measured in inches: 12 in along the top AND 12 in down the side — the conversion happens along both dimensions. The ? is one square foot in square inches; Cara's conversion of 5 square feet used 12 as if only one dimension converted."
    },
  },
  {
    n: 9, type: "short",
    question: "A garden plot has area 12 yd². Express its area in square feet, then in square inches.",
    answer: "108 ft2; 15,552 in2", accept: ["108 ft²; 15,552 in²", "108 ft2 and 15,552 in2", "108; 15552"],
    hints: [
      "Two conversions chained: yd² -> ft² -> in². What factor belongs to each leg?",
      "Leg 1: x 9 (3²). Leg 2: x 144 (12²).",
      "Set it up: 12 x 9 = ? ft²; then ? x 144 = ? in².",
    ],
    wrongFeedback:
      "Two conversions were asked. Chain them: yd² -> ft² (x 9), then ft² -> in² (x 144). Each step squares its own linear factor.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Square yards (yd²)", "Square feet (ft²)"],
      columns: [
        {
          top: "1",
          bottom: "9"
        },
        {
          top: "12",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The first leg of the chain: 1 square yard is 9 square feet, and the plot is 12 square yards. The ? is the plot in square feet — then convert that result to square inches with the 144 factor for the second answer."
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A classroom floor has area 56 m². A tile order is placed in square centimetres. How many cm² is the floor? Then check: one tile is 30 cm x 30 cm - what is one tile's area in cm²?",
    answer: "560,000 cm2; one tile = 900 cm2",
    accept: ["560,000 cm²; one tile = 900 cm²", "560000 cm2; 900 cm2"],
    hints: [
      "m² -> cm²: multiply by the linear factor or its square?",
      "The factor is 100² = 10,000. Then the tile: 30 x 30.",
      "Set it up: 56 x 10,000 = ? cm²; tile = ? cm² - and sanity-check the floor against the tile count.",
    ],
    wrongFeedback:
      "You used 100 - the linear factor again. 1 m² = 10,000 cm². (The tile check exposes it: at 5600 cm² the whole floor would be about 6 tiles.)",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Square metres (m²)", "Square centimetres (cm²)"],
      columns: [
        {
          top: "1",
          bottom: "10,000"
        },
        {
          top: "56",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The floor order, converted: 1 square metre is 10,000 square centimetres, and the floor is 56 square metres. The ? is the order in square centimetres. The check that follows prices one 30 cm by 30 cm tile — its area is a 30 × 30 square."
    },
  },
];
