// Lesson T3U01 L3 - transcribed from curriculum/content/T3U01-si-measurement.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U01L3_GOAL =
  "I can convert between SI units in both directions by counting ladder steps - multiply going down to smaller units, divide coming up to larger units - and explain why SI measurements are written as decimals instead of fractions.";

export const T3U01L3_VOCAB = [
  { term: "Convert", def: "to rewrite the same measurement in a different unit. The amount does not change; only its name does." },
  { term: "Equivalent measurement", def: "two measurements of exactly the same amount in different units: 1.5 m and 150 cm are equivalent." },
  { term: "Ladder step", def: "one move between neighbouring units on the prefix ladder; each step is worth exactly x10 or /10." },
];

export const T3U01L3_TEACHING = {
  workedExample:
    "Convert 3.2 m to centimetres using BOTH representations. Ladder: metre -> centimetre is two steps down, and each step is x10, so the conversion is x100: 3.2 x 100 = 320 cm. Proportion table (same fact, second representation): 100 cm / 1 m = ? cm / 3.2 m - scale the unit rate by 3.2: 100 x 3.2 = 320 cm. Same answer, as it must be. Notice WHY the point slides: the unit got smaller, so it takes MORE of them to measure the same length. Smaller unit, bigger number - always.",
  selfExplanation: {
    prompt: "Converting 0.45 km to metres gives a bigger number (450) because...",
    choices: [
      "A metre is a smaller unit than a kilometre, so more metres are needed to cover the same distance",
      "Multiplication always makes numbers bigger",
      "Because dividing by 1000 always makes the number bigger",
    ],
    answer: "A metre is a smaller unit than a kilometre, so more metres are needed to cover the same distance",
  },
  paired: "Convert 0.45 km to metres -> 3 steps down (km -> m), x1000: 0.45 x 1000 = 450 m",
  faded:
    "\"Convert 2.05 m to millimetres: two steps to cm, one more to mm, so x1000 altogether: 2.05 x 1000 = ___ mm.\" -> 2050 mm",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["Metres (m)", "Centimetres (cm)"],
      columns: [
        {
          top: "1",
          bottom: "100"
        },
        {
          top: "3.2",
          bottom: "320"
        }
      ],
      caption: "The proportion table from the worked example: 100 centimetres per 1 metre, scaled by 3.2, gives 320 centimetres. The ladder says the same thing in two steps of ×10 — the unit got smaller, so the number got bigger."
    } satisfies VisualSpec,
    paired: {
      kind: "ratioTable",
      rowLabels: ["Kilometres (km)", "Metres (m)"],
      columns: [
        {
          top: "1",
          bottom: "1000"
        },
        {
          top: "0.45",
          bottom: "450"
        }
      ],
      caption: "Kilometre to metre is three steps down, ×1000: the table scales the unit rate by 0.45 and lands on 450 metres."
    } satisfies VisualSpec,
  },
};

export const T3U01L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Convert 4.6 m to centimetres.",
    answer: "460 cm",
    hints: [
      "How many ladder steps from metres down to centimetres, and what is each step worth?",
      "Two steps of x10 make x100. The unit shrinks, so the number must grow.",
      "Multiply 4.6 by 100 by sliding the point two places.",
    ],
    wrongFeedback:
      "Metre to centimetre is two steps down: x100. 4.6 x 100 = 460 cm - the point moves two places right.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Metres (m)", "Centimetres (cm)"],
      columns: [
        {
          top: "1",
          bottom: "100"
        },
        {
          top: "4.6",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The first column is the ladder fact: 1 metre is 100 centimetres. Convert 4.6 metres — the ? is its length in centimetres."
    },
  },
  {
    n: 2, type: "short",
    question: "Convert 920 mm to metres.",
    answer: "0.92 m",
    hints: [
      "Count the steps up from milli to the base unit.",
      "Three steps up means divide by 10 x 10 x 10.",
      "Slide the point three places left in 920 and fill the gap after the point.",
    ],
    wrongFeedback:
      "Millimetre to metre is three steps up: /1000. 920 / 1000 = 0.92 m - the bigger unit means a smaller number.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Millimetres (mm)", "Metres (m)"],
      columns: [
        {
          top: "1000",
          bottom: "1"
        },
        {
          top: "920",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The first column is the ladder fact: 1000 millimetres make 1 metre. Convert 920 millimetres — the ? is its length in metres, and it must come out smaller than 1."
    },
  },
  {
    n: 3, type: "mc",
    question: "0.08 km is the same length as:",
    choices: ["8 m", "80 m", "800 m", "0.8 m"], answer: "80 m",
    hints: [
      "How many steps, and in which direction, from km to m?",
      "Three steps down = x1000. Apply it to 0.08 and watch the point.",
      "0.08 with the point moved three places right lands between the choices - find it.",
    ],
    wrongFeedback:
      "Kilometre to metre is three steps down: x1000. 0.08 x 1000 = 80 m. A multiplies by 100 only (two steps); C by 10,000.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Kilometres (km)", "Metres (m)"],
      columns: [
        {
          top: "1",
          bottom: "1000"
        },
        {
          top: "0.08",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The first column is the ladder fact: 1 kilometre is 1000 metres. The ? is 0.08 kilometres in metres — compute it, then match it to a choice."
    },
  },
  {
    n: 4, type: "short",
    question: "Convert 3.75 L to millilitres.",
    answer: "3750 mL",
    hints: [
      "Count steps down from the base unit to milli.",
      "Three steps = x1000. The number must grow because the unit shrank.",
      "Slide the point three places right in 3.75, adding a zero to fill the last place.",
    ],
    wrongFeedback:
      "Litre to millilitre is three steps down: x1000. 3.75 x 1000 = 3750 mL.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Litres (L)", "Millilitres (mL)"],
      columns: [
        {
          top: "1",
          bottom: "1000"
        },
        {
          top: "3.75",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The first column is the ladder fact: 1 litre is 1000 millilitres. The ? is 3.75 litres in millilitres."
    },
  },
  {
    n: 5, type: "short",
    question:
      "A seamstress cuts ribbon from a 2.35 m roll for a graduation sash. The pattern is written in centimetres. How many centimetres of ribbon does she have?",
    answer: "235 cm",
    hints: [
      "Which ladder move turns metres into centimetres?",
      "Two steps down: multiply by 100.",
      "Slide the point in 2.35 two places and read the result.",
    ],
    wrongFeedback:
      "2.35 m x 100 = 235 cm. Two steps down, point two places right.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Metres (m)", "Centimetres (cm)"],
      columns: [
        {
          top: "1",
          bottom: "100"
        },
        {
          top: "2.35",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The ribbon roll, in the pattern's unit: 1 metre is 100 centimetres, and the roll holds 2.35 metres. The ? is the ribbon she has, in centimetres."
    },
  },
  {
    n: 6, type: "short",
    question: "Convert 6400 g to kilograms.",
    answer: "6.4 kg",
    hints: [
      "How many steps up is kilo from the base unit?",
      "Three steps up = divide by 1000. The number should shrink.",
      "Slide the point in 6400 three places left.",
    ],
    wrongFeedback:
      "Gram to kilogram is three steps up: /1000. 6400 / 1000 = 6.4 kg. Watch the trailing zeros - they cancel with the division, they are not dropped carelessly.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Grams (g)", "Kilograms (kg)"],
      columns: [
        {
          top: "1000",
          bottom: "1"
        },
        {
          top: "6400",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The first column is the ladder fact: 1000 grams make 1 kilogram. The ? is 6400 grams in kilograms — a smaller number, because the unit got bigger."
    },
  },
  {
    n: 7, type: "short",
    question: "A doorway measures 205 cm tall. A furniture ad lists door heights in metres. Write 205 cm in metres.",
    answer: "2.05 m",
    hints: [
      "Centimetres to metres: how many steps, which operation?",
      "Two steps up: divide by 100. The answer should be a little over 2.",
      "Divide 205 by 100 by sliding the point two places; keep any zero that lands inside the number.",
    ],
    wrongFeedback:
      "205 / 100 = 2.05 m. Do not drop the zero in the middle: 2.5 m would be 250 cm - a much taller door.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Centimetres (cm)", "Metres (m)"],
      columns: [
        {
          top: "100",
          bottom: "1"
        },
        {
          top: "205",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The doorway, in the ad's unit: 100 centimetres make 1 metre, and the door is 205 centimetres tall. The ? is its height in metres — a little over 2."
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo converts 5.2 km to metres and writes 520 m. He says: \"I moved the point the same way I do for metres to centimetres.\" Find Leo's mistake and give the correct conversion.",
    answer: "5.2 km = 5200 m - kilometre to metre is three ladder steps (x1000), not two",
    accept: ["Leo's mistake: he used the metre-to-centimetre move (two places, x100) for a kilometre-to-metre conversion, which is THREE ladder steps (km -> hm -> dam -> m). 5.2 x 1000 = 5200 m. His answer is ten times too small.", "5200 m"],
    hints: [
      "Walk the ladder out loud from kilo down to the base unit, counting rungs.",
      "Three rungs means the point moves three places, multiplying by 10 x 10 x 10.",
      "Apply the three-place slide to 5.2 and compare with Leo's 520.",
    ],
    wrongFeedback:
      "Kilometre to metre is THREE ladder steps (x1000), not the two steps of metre to centimetre (x100). 5.2 x 1000 = 5200 m - Leo's answer is ten times too small.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Kilometres (km)", "Metres (m)"],
      columns: [
        {
          top: "1",
          bottom: "1000"
        },
        {
          top: "5.2",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The correct ladder fact for Leo's conversion: 1 kilometre is 1000 metres — three steps, not the two steps of metres to centimetres. The ? is 5.2 kilometres in metres. Leo's 520 came from using the wrong column of the ladder."
    },
  },
  {
    n: 9, type: "short",
    question:
      "Two boards are on the rack: Board A is 1.8 m long; Board B is 1750 mm long. Which board is longer, and by how many centimetres?",
    answer: "Board A is longer, by 5 cm", accept: ["Board A, by 5 cm", "A is longer by 5 cm"],
    hints: [
      "The boards are named in different units. What must happen before any comparison?",
      "Pick centimetres. A: x100 from metres. B: /10 from millimetres.",
      "Subtract the smaller converted length from the larger.",
    ],
    wrongFeedback:
      "Convert first, compare second: A = 1.8 m = 180 cm; B = 1750 mm = 175 cm. Difference: 180 - 175 = 5 cm. Comparing 1.8 with 1750 directly compares names, not lengths.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Convert 0.035 km to metres. (b) A soup kitchen pot holds 4800 mL. A batch of stock needs 0.6 L. How many full batches fit in the pot?",
    answer: "(a) 35 m (b) 8 batches", accept: ["35 m; 8 batches", "(a) 35 m. (b) 8 batches"],
    hints: [
      "For (a), count the steps from km to m. For (b), the pot and the batch are in different units - convert the pot into litres first.",
      "(a) x1000 moves the point three places. (b) 4800 / 1000 gives the pot in litres; then divide by the batch size 0.6.",
      "(a) The point lands just past the 5. (b) Ask: 0.6 x how many = the pot's litres? Count it in six-tenths.",
    ],
    wrongFeedback:
      "For (a): three steps down, 0.035 x 1000 = 35 m. For (b): convert to one unit first - 4800 mL = 4.8 L - then 4.8 / 0.6 = 8 batches exactly.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Kilometres (km)", "Metres (m)"],
      columns: [
        {
          top: "1",
          bottom: "1000"
        },
        {
          top: "0.035",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "For part (a): 1 kilometre is 1000 metres, and the distance is 0.035 kilometres. The ? is that distance in metres. (Part (b) converts the pot to litres first, then divides by the batch size.)"
    },
  },
];
