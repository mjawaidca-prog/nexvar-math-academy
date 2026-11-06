// Lesson T3U01 L1 - transcribed from curriculum/content/T3U01-si-measurement.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U01L1_GOAL =
  "I can explain why the SI system was built on base ten, name the six prefixes from milli to kilo with their values, and match each prefix to its power of ten.";

export const T3U01L1_VOCAB = [
  { term: "SI system", def: "the Systeme International: the metric measurement system used in Canada and almost every country, built entirely on base ten." },
  { term: "Base unit", def: "the standard unit a family is built on: the metre for length, the gram for mass, the litre for capacity." },
  { term: "Prefix", def: "a word-part added in front of a base unit to scale it: kilo-, hecto-, deca-, deci-, centi-, milli-." },
  { term: "Power of ten", def: "how many tens are multiplied together: 100 is two tens (10 x 10); 1000 is three tens (10 x 10 x 10)." },
];

export const T3U01L1_TEACHING = {
  workedExample:
    "Before SI, every region had its own units, and converting between them meant memorizing a new number for every pair. In the 1790s, French scientists built one system on the number our counting system already uses: ten. They defined the metre, then made every other length by scaling it by tens: 1 kilometre = 1000 metres, 1 metre = 100 centimetres, 1 centimetre = 10 millimetres. The same ladder works for grams and litres, unchanged. Say it plainly: in SI there is only ever one question - 'how many tens?' - and the prefix answers it.",
  selfExplanation: {
    prompt: "SI conversions are simpler than imperial conversions because...",
    choices: [
      "Every SI unit is a power of ten times the base unit, so converting is just multiplying or dividing by 10, 100, 1000...",
      "SI units are newer",
      "Because SI prefixes all mean the same amount, so no conversion is needed",
    ],
    answer: "Every SI unit is a power of ten times the base unit, so converting is just multiplying or dividing by 10, 100, 1000...",
  },
  paired: "A pharmacist measures a dose in milligrams, a truck's load in kilograms, and a patient's height in centimetres. What one fact about SI makes all three measurements easy to compare? -> All three are powers of ten of a base unit, so the same x10 ladder converts any of them.",
  faded:
    "\"The gram family on the ladder: 1 kilogram = ___ grams, and 1 gram = ___ milligrams.\" -> 1000; 1000",
  visuals: {
    workedExample: {
      kind: "doubleLine",
      top: {
        label: "Kilometres (km)",
        max: 1,
        marks: [
          {
            value: 0,
            text: "0"
          },
          {
            value: 1,
            text: "1"
          }
        ]
      },
      bottom: {
        label: "Metres (m)",
        max: 1000,
        marks: [
          {
            value: 0,
            text: "0"
          },
          {
            value: 1000,
            text: "1000"
          }
        ]
      },
      caption: "One ladder link, drawn as two aligned scales: 1 kilometre lines up with 1000 metres. The same tens continue down the ladder — 1 metre is 100 centimetres, and 1 centimetre is 10 millimetres."
    } satisfies VisualSpec,
  },
};

export const T3U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which prefix means 1000 times the base unit?",
    choices: ["centi", "kilo", "milli", "hecto"], answer: "kilo",
    hints: [
      "Which two prefixes make a unit smaller than the base unit? Cross them out.",
      "On the ladder, the prefixes above the base unit are kilo (1000), hecto (100), deca (10).",
      "The value 1000 is three tens multiplied - find the prefix with three steps above the base.",
    ],
    wrongFeedback:
      "Hecto is 100 times; centi and milli make the unit smaller, not bigger. Only kilo multiplies the base unit by 1000.",
  },
  {
    n: 2, type: "short",
    question: "Write the value of the prefix in \"centimetre\" as a decimal.",
    answer: "0.01",
    hints: [
      "Is centi above or below the base unit on the ladder, and by how many steps?",
      "Each step down divides by 10. Start at 1 and divide twice.",
      "1 -> 0.1 -> one more division gives the value with two decimal places.",
    ],
    wrongFeedback:
      "Centi is two steps below the base unit: 1 / 10 / 10 = 0.01. (0.1 is deci - only one step down.)",
  },
  {
    n: 3, type: "short",
    question: "Kilo is 10 x 10 x 10. How many tens are multiplied together to make the value of hecto?",
    answer: "2",
    hints: [
      "What number value does hecto stand for?",
      "Write that value as tens multiplied together.",
      "100 = 10 x 10 - count how many 10s appear.",
    ],
    wrongFeedback:
      "Hecto = 100, and 100 = 10 x 10 - count the tens: two.",
  },
  {
    n: 4, type: "short",
    question:
      "A hospital pharmacy measures liquid medicine in millilitres and a patient's mass in kilograms, while a road crew measures a highway job in kilometres. All three are using the same system. Explain, in one or two sentences, what makes it possible for one system to serve all three jobs.",
    answer: "SI scales one base unit by powers of ten with prefixes, so the same ladder (milli to kilo) fits tiny doses, body mass and highway distances - only the prefix changes.",
    accept: ["One base unit per family, scaled by powers of ten through prefixes, so one ladder serves all sizes", "One base unit, scaled by powers of ten"],
    hints: [
      "What do millilitres, kilograms and kilometres have in common structurally?",
      "Each is a base unit (litre, gram, metre) scaled by a prefix that is a power of ten.",
      "One ladder, three sizes: milli for the dose, kilo for the mass and the distance.",
    ],
    wrongFeedback:
      "Your answer needs the mechanism: one base unit per family, scaled by tens through prefixes. 'Because Canada uses metric' names the system but does not explain why it stretches from milligrams to kilometres.",
  },
  {
    n: 5, type: "mc",
    question: "Which measurement is the largest?",
    choices: ["1 hectogram", "1 kilogram", "1 decagram", "1 gram"], answer: "1 kilogram",
    hints: [
      "Express each choice in grams before comparing anything.",
      "Above the base unit: deca = 10, hecto = 100, kilo = 1000.",
      "The largest value in grams belongs to the prefix three steps up.",
    ],
    wrongFeedback:
      "Put all four on the ladder in grams: hectogram = 100 g, kilogram = 1000 g, decagram = 10 g, gram = 1 g. The kilogram is the only one in the thousands.",
  },
  {
    n: 6, type: "short",
    question:
      "True or false: \"The SI system was built on base ten so that converting between its units only ever needs multiplying or dividing by powers of ten.\"",
    answer: "True",
    hints: [
      "Think of the ladder: what number connects every pair of neighbouring rungs?",
      "Neighbouring rungs always differ by a factor of ten - for length, mass and capacity alike.",
      "If every step is x10 or /10, converting never needs any other number.",
    ],
    wrongFeedback:
      "That is exactly the design decision of the 1790s: every unit is 10, 100, 1000... times the next, so no unrelated conversion numbers exist inside SI.",
  },
  {
    n: 7, type: "short",
    question:
      "A nurse and a truck driver both measure with SI all day. (a) Name an SI unit the nurse might use for a patient's height. (b) Name an SI unit the truck driver might use for the mass of a full load.",
    answer: "Centimetres; kilograms", accept: ["(a) Centimetres (or metres). (b) Kilograms", "Metres; kilograms", "Centimetres (or metres); kilograms"],
    hints: [
      "Sort the two jobs by what is being measured: length vs mass.",
      "Length family is built on the metre; mass family is built on the gram.",
      "Pick a rung of each ladder that fits the size: person-height on the metre ladder, truck-load on the gram ladder near the top.",
    ],
    wrongFeedback:
      "Height is a length, so it takes a metre-family unit: centimetres or metres. Load mass takes a gram-family unit: kilograms.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya says: \"Centi means 100, so a centimetre must be 100 metres long - that's why there are so many of them in a metre.\" Find Priya's mistake and state the correct relationship between a centimetre and a metre.",
    answer: "1 cm = 0.01 m",
    accept: ["1 cm = 0.01 m", "Centi means one hundredth - 1 cm = 0.01 m; the prefix that multiplies by 100 is hecto", "Priya's mistake: she used the size of the count as the size of the unit. Centi means one hundredth - each centimetre is 0.01 m - and that is exactly why 100 of them fit into one metre. The prefix that multiplies by 100 is hecto, not centi."],
    hints: [
      "If one centimetre really were 100 m, how many centimetres would fit in a metre? Does \"so many of them fit\" still make sense?",
      "On the ladder, centi sits BELOW the base unit. Prefixes below make the unit smaller: 1 / 10 / 10.",
      "State centi's value as a decimal of a metre, and check: that value x 100 = 1 m.",
    ],
    wrongFeedback:
      "Centi sits BELOW the base unit: centi means one hundredth, so 1 cm = 0.01 m - that is why 100 centimetres fit in a metre. The prefix that multiplies by 100 is hecto.",
    visual: {
      kind: "doubleLine",
      top: {
        label: "Metres (m)",
        max: 1,
        marks: [
          {
            value: 0,
            text: "0"
          },
          {
            value: 1,
            text: "1"
          }
        ]
      },
      bottom: {
        label: "Centimetres (cm)",
        max: 100,
        marks: [
          {
            value: 0,
            text: "0"
          },
          {
            value: 100,
            text: "100"
          }
        ]
      },
      caption: "The two scales lined up: 1 metre is the same length as 100 centimetres — that is why so many centimetres fit into one metre. Use the alignment to judge Priya's claim: is one centimetre a big piece of a metre, or a small one?"
    },
  },
  {
    n: 9, type: "short",
    question: "Write these prefixes in order from smallest value to largest value: kilo, milli, centi, deca.",
    answer: "milli, centi, deca, kilo", accept: ["milli (0.001), centi (0.01), deca (10), kilo (1000)"],
    hints: [
      "Write the value beside each prefix before ordering anything.",
      "Two values are decimals below 1 and two are whole numbers above 1 - the decimals sort first.",
      "Within the decimals, more steps down means a smaller value: three steps (milli) beats two steps (centi) for smallest.",
    ],
    wrongFeedback:
      "Give every prefix its number first: milli 0.001, centi 0.01, deca 10, kilo 1000. Sorted by number, the two decimal prefixes come before the two whole-number prefixes.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) How many millimetres are there in 1 metre? (b) A lab measures out 2500 mL of water. Using the prefix meaning (milli = one thousandth), how many litres is that?",
    answer: "(a) 1000 mm (b) 2.5 L", accept: ["1000 mm; 2.5 L", "(a) 1000 mm. (b) 2.5 L"],
    hints: [
      "For (a), count the ladder steps from metre down to milli. For (b), find how many millilitres the prefix says are in one litre.",
      "(a) Three steps down, each worth a factor of 10: 10 x 10 x 10. (b) 2500 measured in thousands: how many full thousands, and what is left over?",
      "(a) Multiply the three tens for the count. (b) 2500 = 2 thousands + 500, and 500 mL is half a litre.",
    ],
    wrongFeedback:
      "For (a): milli is three steps below the base unit, so one metre holds 10 x 10 x 10 = 1000 millimetres. For (b): 1000 mL make 1 L, so 2500 mL is 2500 / 1000 = 2.5 L - the point moves three places.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Millilitres (mL)", "Litres (L)"],
      columns: [
        {
          top: "1000",
          bottom: "1"
        },
        {
          top: "2500",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "For part (b): the table's first column is the prefix meaning from the question — milli is one thousandth, so 1000 millilitres make 1 litre. The pot holds 2500 millilitres; the ? is how many litres that is. (Part (a), millimetres in a metre, uses the same ladder.)"
    },
  },
];
