// Lesson G7U01 L5 - transcribed from curriculum/content/G7U01-L5-terminating-decimals-and-fractions.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U01L5_GOAL =
  "I can convert a fraction to a terminating decimal and a terminating decimal back to a fraction in lowest terms - and I can predict from the denominator whether a fraction's decimal will terminate.";

export const G7U01L5_VOCAB = [
  { term: "Terminating decimal", def: "a decimal that ends: 0.75 and 0.375 terminate; they do not go on forever." },
  { term: "Numerator", def: "the number above the line in a fraction: in 3/4 it is 3 (counts the parts taken)." },
  { term: "Denominator", def: "the number below the line: in 3/4 it is 4 (names the size of the parts)." },
  { term: "Lowest terms", def: "a fraction whose numerator and denominator share no factor except 1: 9/20 is in lowest terms; 45/100 is not." },
];

export const G7U01L5_TEACHING = {
  workedExample:
    "Write 3/4 as a decimal - two ways. Step 1 (equivalent-fraction way): quarters can become hundredths. 4 x 25 = 100, so 3/4 = 75/100 = 0.75. Step 2 (division way): a fraction IS a division: 3 / 4. 4 goes into 3.00 exactly 0.75 times - the division finishes, with nothing left over. Step 3: On the equivalence bar, 3 of 4 equal parts and 75 of 100 equal parts shade the same length; on the number line both land on the same point, 0.75. Say it plainly: a decimal is just a fraction whose denominator is a power of 10. If you can scale the denominator to 10, 100 or 1,000, the decimal terminates.",
  selfExplanation: {
    prompt: "3/4 = 0.75 works because...",
    choices: [
      "75 is 3 x 25 and 100 is 4 x 25 - scaling both parts of the fraction by 25 keeps its value",
      "4 and 75 are both odd numbers",
      "Because the digits after the decimal point name the denominator for every fraction",
    ],
    answer: "75 is 3 x 25 and 100 is 4 x 25 - scaling both parts of the fraction by 25 keeps its value",
  },
  paired: "Write 2/5 as a decimal. -> 2/5 = 4/10 = 0.4",
  faded:
    "\"7/20: 20 x 5 = 100, so 7/20 = ___/100 = ___\" -> 35; 0.35",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "grid",
      rows: 10,
      cols: 10,
      cell: "tile",
      filledCells: 75,
      caption: "The hundredths grid: 75 of its 100 cells filled is 75/100 — and it covers exactly the same amount as 3 of 4 parts, so 3/4 = 75/100 = 0.75. A decimal is a fraction whose denominator is a power of 10."
    } satisfies VisualSpec,
    paired: {
      kind: "fraction",
      bars: [
        {
          label: "2/5",
          parts: 5,
          shaded: 2
        }
      ],
      line: {
        divisions: 10,
        points: [
          {
            at: {
              n: 2,
              d: 5
            },
            label: "2/5",
            sublabel: "0.4"
          }
        ]
      },
      caption: "2 of 5 parts on the bar, and the same point on the line wearing both names: 2/5 = 4/10 = 0.4. Fifths reach tenths with a multiplier of 2."
    } satisfies VisualSpec,
  },
};

export const G7U01L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 1/4 as a decimal.",
    answer: "0.25",
    hints: [
      "Can quarters be scaled to hundredths? What multiplier does 4 need?",
      "On the equivalence bar: 4 x 25 = 100, so scale the numerator by 25 as well.",
      "1/4 = 25/100 = 0.25.",
    ],
    wrongFeedback:
      "Scale quarters up to hundredths: 4 needs x 25 to reach 100, and the numerator scales by the same 25: 1 x 25 = 25. So 1/4 = 25/100 = 0.25.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "1/4",
          parts: 4,
          shaded: 1
        }
      ],
      caption: "1 of 4 equal parts. The decimal is found by scaling quarters to hundredths — the multiplier 4 needs is the work."
    },
  },
  {
    n: 2, type: "short",
    question: "Write 4/5 as a decimal.",
    answer: "0.8", accept: ["0.80"],
    hints: [
      "Fifths to tenths is the shortest hop - what multiplier?",
      "5 x 2 = 10; scale the numerator by the same 2.",
      "4/5 = 8/10 = 0.8.",
    ],
    wrongFeedback:
      "Use tenths - the shortest hop for fifths: 5 x 2 = 10, and the numerator scales by the same 2: 4 x 2 = 8. So 4/5 = 8/10 = 0.8.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "4/5",
          parts: 5,
          shaded: 4
        }
      ],
      caption: "4 of 5 parts. Fifths to tenths is the shortest hop: scale the denominator to 10 and the numerator by the same factor."
    },
  },
  {
    n: 3, type: "mc",
    question: "13/20 =",
    choices: ["0.13", "0.65", "1.3", "6.5"], answer: "0.65",
    hints: [
      "Get the denominator to 100 first - what is 20 x 5?",
      "13/20 = 65/100 on the bar. Now read 65/100 as a decimal - careful with the place value.",
      "65/100 = 0.65. (0.13 is 13/100; 6.5 is ten times too big.)",
    ],
    wrongFeedback:
      "Get to hundredths first: 20 x 5 = 100 and 13 x 5 = 65, so 13/20 = 65/100 = 0.65. Mind the place value - 0.13 would be 13/100, a different fraction.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "13/20",
          parts: 20,
          shaded: 13
        }
      ],
      caption: "13 of 20 parts on the bar. Get the denominator to 100 first, then read the result as a decimal — carefully, by place value."
    },
  },
  {
    n: 4, type: "short",
    question: "Write 0.6 as a fraction in lowest terms.",
    answer: "3/5",
    hints: [
      "What place is the 6 in? Say the decimal as a fraction out loud.",
      "0.6 = 6/10. Now simplify: both parts share a factor.",
      "6/10, dividing both parts by 2, gives 3/5.",
    ],
    wrongFeedback:
      "Read the decimal by its place value: 0.6 is six tenths, 6/10. Both parts share a factor of 2 - divide both by it to reach lowest terms: 3/5.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "6/10",
          parts: 10,
          shaded: 6
        }
      ],
      caption: "0.6 said out loud is six tenths — 6 of 10 parts. The lowest-terms answer comes from simplifying this bar's fraction, not from the bar itself."
    },
  },
  {
    n: 5, type: "short",
    question: "Write 0.125 as a fraction in lowest terms.",
    answer: "1/8",
    hints: [
      "How many decimal places - so the denominator is 10, 100 or 1,000?",
      "0.125 = 125/1000. 125 divides both parts: 125 / 125 and 1000 / 125.",
      "125/1000 = 1/8.",
    ],
    wrongFeedback:
      "Three decimal places means thousandths: 0.125 = 125/1000. Both parts divide by 125 - 125 / 125 = 1 and 1000 / 125 = 8 - giving 1/8 in lowest terms.",
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "0.125",
      highlightPlace: "thousandths",
      showExpanded: true,
      caption: "The ringed last digit sits in the thousandths place — that place names the starting denominator, 1,000. Simplifying 125/1000 is the remaining work."
    },
  },
  {
    n: 6, type: "short",
    question: "A hiking trail sign reads \"3/8 km to the falls.\" A GPS app shows distances in decimals. What should the app show, in kilometres?",
    answer: "0.375 km", accept: ["0.375"],
    hints: [
      "Convert the fraction: can eighths reach thousandths? 8 x 125 = 1,000.",
      "Scale the numerator by 125 as well: 3 x 125 = 375.",
      "3/8 = 375/1000 = 0.375 km.",
    ],
    wrongFeedback:
      "Eighths reach thousandths exactly: 8 x 125 = 1,000, and the numerator scales by the same 125: 3 x 125 = 375. So the app should show 3/8 = 375/1000 = 0.375 km.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "3/8",
          parts: 8,
          shaded: 3
        }
      ],
      caption: "3 of 8 parts of a kilometre. Eighths reach thousandths: 8 × 125 = 1,000 — scale the numerator by 125 as well."
    },
  },
  {
    n: 7, type: "short",
    question: "Write 11/25 as a decimal.",
    answer: "0.44",
    hints: [
      "25 x 4 = 100 - use that.",
      "Scale: 11 x 4 = 44 over 100.",
      "11/25 = 44/100 = 0.44.",
    ],
    wrongFeedback:
      "25 x 4 = 100, so scale the numerator by 4 as well: 11 x 4 = 44. That gives 11/25 = 44/100 = 0.44.",
    visual: {
      kind: "array",
      layout: "grid",
      rows: 5,
      cols: 5,
      cell: "tile",
      filledCells: 11,
      caption: "Twenty-fifths as a 5 × 5 grid: 11 of its 25 cells filled is 11/25. To write it as a decimal, scale twenty-fifths to hundredths — 25 × 4 = 100."
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jae writes: \"0.45 = 45/10, because there are 45 of them and the first place after the decimal point is tenths.\" Find Jae's mistake and write 0.45 correctly as a fraction in lowest terms.",
    answer: "9/20", accept: ["Jae used the wrong place value. The LAST digit of 0.45 sits in the hundredths place, so 0.45 = 45/100, which simplifies to 9/20 - not 45/10 (45/10 is 4.5, ten times too big).", "0.45 = 45/100 = 9/20"],
    hints: [
      "Read 0.45 out loud in place-value words. Which word do you say last?",
      "\"Forty-five hundredths\" - the denominator matches the last place named: hundredths -> 100.",
      "0.45 = 45/100 = 9/20. Jae's 45/10 would be \"forty-five tenths\" = 4.5.",
    ],
    wrongFeedback:
      "The denominator comes from the LAST place value, not the first. 0.45 is forty-five hundredths - read the whole decimal out loud and the denominator is the place you name last.",
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "0.45",
      highlightPlace: "hundredths",
      showExpanded: true,
      caption: "Read the expanded strip: 0.45 is 4 tenths + 5 hundredths — 'forty-five hundredths'. The denominator comes from the LAST place named, the ringed hundredths, not from the first place after the point."
    },
  },
  {
    n: 9, type: "short",
    question: "Which one terminates - 5/8 or 5/6? Answer with the terminating one's decimal value.",
    answer: "5/8: 0.625", accept: ["5/8 terminates: 0.625", "0.625"],
    hints: [
      "Factor both denominators. Look for any factor that is not 2 or 5.",
      "8 = 2 x 2 x 2 (clean). 6 = 2 x 3 (the 3 blocks it).",
      "5/8 = 625/1000 = 0.625 terminates; 5/6 repeats.",
    ],
    wrongFeedback:
      "Factor each denominator before converting: 8 = 2 x 2 x 2 - only 2s and 5s, so it terminates. 6 = 2 x 3, and the factor 3 can never be scaled away, so 5/6 repeats. The terminating one is 5/8 = 625/1000 = 0.625.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "5/8",
          parts: 8,
          shaded: 5
        },
        {
          label: "5/6",
          parts: 6,
          shaded: 5
        }
      ],
      caption: "Both candidates drawn. The bars cannot decide termination — factor the denominators: 8 is all 2s, while 6 carries a factor 3, and a factor other than 2 or 5 blocks termination."
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Write 0.84 as a fraction in lowest terms.",
    answer: "21/25",
    hints: [
      "Name the last place value in 0.84, and write the fraction that reading gives you.",
      "0.84 = 84/100. Both parts share a factor of 4.",
      "84/100, dividing both parts by 4, gives 21/25 - and 21 and 25 share nothing, so it is in lowest terms.",
    ],
    wrongFeedback:
      "Name the last place value: 0.84 is eighty-four hundredths, 84/100. Now reduce - both parts divide by 4: 84 / 4 = 21 and 100 / 4 = 25. 21/25, and 21 and 25 share no factor, so it is in lowest terms.",
    visual: {
      kind: "placeValue",
      variant: "values",
      number: "0.84",
      highlightPlace: "hundredths",
      showExpanded: true,
      caption: "The ringed last digit is in the hundredths place, so the reading is 'eighty-four hundredths': 84/100. Dividing both parts by their shared factor is the remaining work."
    },
  },
];
