// Lesson G7U01 L8 - transcribed from curriculum/content/G7U01-L8-ordering-clinic.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U01L8_GOAL =
  "I can order long mixed lists of fractions, decimals and whole numbers quickly and accurately - choosing the fastest strategy per item, and catching the standard traps: padding, repeating decimals, and conversions in disguise.";

export const G7U01L8_VOCAB = [
  { term: "Strategy", def: "a chosen plan of attack: benchmarks for rough sorting, conversion for exact order. Picking the strategy is part of the skill." },
  { term: "Trap pair", def: "two numbers designed to fool a shortcut: 0.8 and 5/6 look alike but are not equal." },
  { term: "Disguised number", def: "a value written in an unexpected form, like 6/5 hiding the decimal 1.2." },
];

export const G7U01L8_TEACHING = {
  workedExample:
    "Order from least to greatest: 0.4, 5/8, 1.1, 0.95, 3/5. Step 1 (zones): Benchmarks 1/2 and 1 split the list. Below 1/2: 0.4. Between 1/2 and 1: 5/8, 0.95, 3/5. Above 1: 1.1. Step 2 (convert inside the busy zone): 5/8 = 0.625; 3/5 = 0.6. Zone order: 0.6 (3/5) < 0.625 (5/8) < 0.95. Step 3 (assemble): 0.4 < 3/5 < 5/8 < 0.95 < 1.1. Say it plainly: never convert all five numbers. Zones first - most numbers place themselves - then spend your conversion work only where numbers are crowded.",
  selfExplanation: {
    prompt: "Why not just convert everything to decimals immediately?",
    choices: [
      "Converting is always wrong",
      "Zone-sorting places most numbers for free, so conversion effort goes only to crowded zones - faster and fewer slip-ups",
      "Because fractions and decimals can never be compared accurately",
    ],
    answer: "Zone-sorting places most numbers for free, so conversion effort goes only to crowded zones - faster and fewer slip-ups",
  },
  paired: "Order from least to greatest: 0.3, 2/5, 0.55, 4/5 -> 0.3 < 2/5 < 0.55 < 4/5",
  faded:
    "\"Order: 1.4, 7/5, 1.35. First convert: 7/5 = 1.4 exactly - a tie, two forms of one number. So the order is 1.35 < ___ = ___\" -> 1.4; 7/5 (ties are real answers: equal numbers share a rank)",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 0,
      max: 1.2,
      step: 0.1,
      points: [
        {
          value: 0.4,
          label: "0.4"
        },
        {
          value: 0.5,
          label: "1/2",
          tone: "attention"
        },
        {
          value: 0.6,
          label: "3/5"
        },
        {
          value: 0.625,
          label: "5/8"
        },
        {
          value: 0.95,
          label: "0.95"
        },
        {
          value: 1,
          label: "1",
          tone: "attention"
        },
        {
          value: 1.1,
          label: "1.1"
        }
      ],
      caption: "Zones first: the gold benchmarks 1/2 and 1 split the list — 0.4 below 1/2; 3/5, 5/8 and 0.95 in the busy middle zone; 1.1 above 1. Conversion work (5/8 = 0.625, 3/5 = 0.6) is spent only inside the crowded zone."
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 0,
      max: 1,
      step: 0.1,
      points: [
        {
          value: 0.3,
          label: "0.3"
        },
        {
          value: 0.4,
          label: "2/5"
        },
        {
          value: 0.55,
          label: "0.55"
        },
        {
          value: 0.8,
          label: "4/5"
        }
      ],
      caption: "The paired list plotted, fractions under their own names: 2/5 at 0.4 and 4/5 at 0.8. Two conversions place all four numbers, and the line carries the order."
    } satisfies VisualSpec,
  },
};

export const G7U01L8_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Order from least to greatest: 0.7, 2/3, 0.75.",
    answer: "2/3 < 0.7 < 0.75", accept: ["2/3, 0.7, 0.75"],
    hints: [
      "One fraction to convert - use the thirds family.",
      "2/3 = 0.666...; compare with 0.700 and 0.750.",
      "0.666... < 0.700 < 0.750, so 2/3 is the smallest.",
    ],
    wrongFeedback:
      "Convert the one fraction: 2/3 = 0.666... Pad the decimals to compare: 0.700 and 0.750. Reading in order, 0.666... < 0.700 < 0.750, so the order is 2/3 < 0.7 < 0.75.",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 1,
      step: 0.1,
      points: [
        {
          value: 0.667,
          label: "2/3"
        },
        {
          value: 0.7,
          label: "0.7"
        },
        {
          value: 0.75,
          label: "0.75"
        }
      ],
      caption: "One conversion does it: 2/3 from the thirds family, plotted at 0.666…. Compare it against 0.700 and 0.750 on the line."
    },
  },
  {
    n: 2, type: "short",
    question: "Which is greater: 0.125 or 1/9?",
    answer: "0.125", accept: ["0.125 - since 1/9 = 0.111..., which is less than 0.125"],
    hints: [
      "Convert the fraction - which family is 1/9 in?",
      "Ninths: 1/9 = 0.111... Pad the other: 0.125. Compare hundredths: 1 vs 2.",
      "0.111... < 0.125, so 0.125 is greater - the \"rounder\" number wins this time.",
    ],
    wrongFeedback:
      "Convert the fraction with the ninths pattern: 1/9 = 0.111... Now compare place by place with 0.125 - the hundredths digit settles it (1 against 2). 0.125 is greater.",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 0.5,
      step: 0.1,
      points: [
        {
          value: 0.111,
          label: "1/9"
        },
        {
          value: 0.125,
          label: "0.125"
        }
      ],
      caption: "1/9 plotted at 0.111…, from the ninths family, beside 0.125. Compare hundredths: 1 against 2 — the 'rounder' number is the greater one this time."
    },
  },
  {
    n: 3, type: "mc",
    question: "Which is the SMALLEST?",
    choices: ["0.505", "1/2", "0.55", "5/9"], answer: "1/2",
    hints: [
      "Convert the fractions to decimals: 1/2 and 5/9.",
      "1/2 = 0.500; 5/9 = 0.555... Now four decimals: 0.505, 0.500, 0.550, 0.556.",
      "The smallest is 0.500 - 1/2. (0.505 is the digit-count trap: 505 thousandths > 500 thousandths.)",
    ],
    wrongFeedback:
      "Convert both fractions before ranking: 1/2 = 0.500 and 5/9 = 0.555... In thousandths the list reads 0.505, 0.500, 0.550, 0.556 - the smallest is 0.500, which is 1/2. (0.505 is the digit-count trap: 505 thousandths is MORE than 500.)",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 1,
      step: 0.1,
      points: [
        {
          value: 0.5,
          label: "1/2"
        },
        {
          value: 0.505,
          label: "0.505"
        },
        {
          value: 0.55,
          label: "0.55"
        },
        {
          value: 0.556,
          label: "5/9"
        }
      ],
      caption: "All four choices plotted at thousandths: 0.500, 0.505, 0.550, 0.556. The digit-count trap is visible — 505 thousandths is MORE than 500 thousandths, so the leftmost point is not 0.505."
    },
  },
  {
    n: 4, type: "short",
    question: "Order from least to greatest: 3.07, 3.7, 3.007, 3.77.",
    answer: "3.007 < 3.07 < 3.7 < 3.77", accept: ["3.007, 3.07, 3.7, 3.77"],
    hints: [
      "All share the whole part 3 - the fight is in the decimal parts. Pad them all.",
      "As thousandths past the point: 3.007 has 7, 3.07 has 70, 3.7 has 700, 3.77 has 770 - compare carefully by place value.",
      "Thousandths counts: 3.007 (7) < 3.07 (70) < 3.7 (700) < 3.77 (770).",
    ],
    wrongFeedback:
      "The whole parts all tie at 3, so pad the decimal parts to thousandths and compare the counts: 3.007 carries 7, 3.07 carries 70, 3.7 carries 700, 3.77 carries 770. Order: 3.007 < 3.07 < 3.7 < 3.77.",
    visual: {
      kind: "placeValue",
      variant: "compare",
      numbers: ["3.007", "3.07", "3.7", "3.77"],
      highlightFirstDifference: true,
      caption: "All four share the whole part 3, so the fight is in the decimal parts. Stacked and aligned on the point, the first differing column is ringed — compare place by place, or as thousandths past the point: 7, 70, 700, 770."
    },
  },
  {
    n: 5, type: "short",
    question: "Three long jumpers record 4.85 m, 4 4/5 m and 4.58 m. Rank them 1st, 2nd, 3rd (longest jump wins).",
    answer: "1st: 4.85 m; 2nd: 4 4/5 m (4.8 m); 3rd: 4.58 m", accept: ["4.85 m, 4 4/5 m, 4.58 m", "4.85, 4.8, 4.58"],
    hints: [
      "One jump is disguised as a fraction - convert it.",
      "4 4/5 = 4.8 = 4.80. Now: 4.85, 4.80, 4.58.",
      "Greatest first: 4.85 > 4.80 > 4.58.",
    ],
    wrongFeedback:
      "Convert the disguised jump first: 4 4/5 = 4.8 = 4.80 m. The longest jump wins, so rank greatest first: 4.85 m is 1st, 4 4/5 m is 2nd, 4.58 m is 3rd.",
    visual: {
      kind: "numberLine",
      min: 4,
      max: 5,
      step: 0.1,
      points: [
        {
          value: 4.58,
          label: "4.58 m"
        },
        {
          value: 4.8,
          label: "4 4/5 m"
        },
        {
          value: 4.85,
          label: "4.85 m"
        }
      ],
      caption: "One jump was disguised: 4 4/5 m is plotted at 4.80. With all three in decimal form — 4.85, 4.80, 4.58 — the podium reads off the line from the right, longest first."
    },
  },
  {
    n: 6, type: "short",
    question: "Write < or > to make it true: 7/12 ___ 0.6.",
    answer: "<", accept: ["7/12 < 0.6"],
    hints: [
      "Convert 7/12 by division, or benchmark it: is 7/12 above or below 0.6 = 3/5?",
      "Divide: 7 / 12 = 0.5833... Compare with 0.600.",
      "0.5833... < 0.600, so the sign is <.",
    ],
    wrongFeedback:
      "Convert before choosing the sign: 7 / 12 = 0.5833... Compare with 0.600 - 7/12 falls short of 0.6, so the true statement is 7/12 < 0.6.",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 1,
      step: 0.1,
      points: [
        {
          value: 0.583,
          label: "7/12"
        },
        {
          value: 0.6,
          label: "0.6"
        }
      ],
      caption: "7/12 plotted at 0.5833…, from dividing 7 by 12, beside 0.6 = 0.600. The sign you write is decided by which point sits further right."
    },
  },
  {
    n: 7, type: "short",
    question: "Name a decimal with two decimal places that lies between 5/8 and 0.7. (Any correct value earns the mark.)",
    answer: "0.65", accept: ["0.63", "0.64", "0.65", "0.66", "0.67", "0.68", "0.69"],
    hints: [
      "Convert the fraction to find the true left wall.",
      "5/8 = 0.625. You need a hundredths number > 0.625 and < 0.7.",
      "0.65 sits inside (0.625, 0.7). Valid.",
    ],
    wrongFeedback:
      "Find the true left wall first: 5/8 = 0.625, not 0.6. A two-decimal-place answer must sit above 0.625 and below 0.7 - any of 0.63 through 0.69 works (0.65 is one). A value like 0.62 fails: it slips under the wall.",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 1,
      step: 0.1,
      points: [
        {
          value: 0.625,
          label: "5/8"
        },
        {
          value: 0.7,
          label: "0.7"
        }
      ],
      bracket: {
        from: 0.625,
        to: 0.7,
        label: "between"
      },
      caption: "The true left wall first: 5/8 converts to 0.625. The bracket is the open window (0.625, 0.7) — any decimal strictly inside it earns the mark, and hundredths give you room."
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Lena needs to compare 3/4 and 0.5. She writes: \"3/4 = 0.34, and 0.34 < 0.5, so 3/4 < 0.5.\" Find Lena's mistake and give the correct comparison.",
    answer: "3/4 > 0.5", accept: ["Lena built her decimal from the fraction's digits in order (3 then 4) instead of converting. 3/4 = 75/100 = 0.75, and 0.75 > 0.5 - the correct comparison is 3/4 > 0.5.", "3/4 is greater"],
    hints: [
      "Sanity-check with a benchmark first: is 3/4 above or below 1/2?",
      "3/4 > 1/2 = 0.5 already contradicts Lena. Now find her slip: compare 0.34 with the true conversion 3 / 4.",
      "3/4 = 0.75. Lena stitched the digits 3 and 4 into a decimal - digits are not a conversion. Correct: 3/4 > 0.5.",
    ],
    wrongFeedback:
      "A fraction's digits are not a decimal. Convert properly: scale to hundredths or divide. 3/4 = 0.75 - and a benchmark check (3/4 > 1/2) would have caught the error instantly.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "3/4",
          parts: 4,
          shaded: 3
        }
      ],
      line: {
        divisions: 4,
        points: [
          {
            at: {
              n: 1,
              d: 2
            },
            label: "1/2 = 0.5"
          },
          {
            at: {
              n: 3,
              d: 4
            },
            label: "3/4",
            tone: "a"
          }
        ]
      },
      caption: "Benchmark sanity check first: 3/4 shades 3 of 4 parts — visibly MORE than half the bar — and its point sits right of 1/2 = 0.5 on the line. Lena's 0.34 was built by stitching the fraction's digits together; digits are not a conversion. The true conversion is 3/4 = 0.75."
    },
  },
  {
    n: 9, type: "short",
    question: "Order from least to greatest: 5/6, 0.83, 0.803, 0.8.",
    answer: "0.8 < 0.803 < 0.83 < 5/6", accept: ["0.8, 0.803, 0.83, 5/6"],
    hints: [
      "Convert the fraction - sixths family. Everything will live between 0.80 and 0.84.",
      "5/6 = 0.8333... Pad the rest to thousandths: 0.800, 0.803, 0.830.",
      "0.800 < 0.803 < 0.830 < 0.833... - the repeating decimal takes the top spot.",
    ],
    wrongFeedback:
      "Convert the fraction - 5/6 = 0.8333... - then pad the rest to thousandths: 0.800, 0.803, 0.830. Reading across: 0.8 < 0.803 < 0.83 < 5/6. The repeating decimal takes the top spot.",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 1,
      step: 0.1,
      points: [
        {
          value: 0.8,
          label: "0.8"
        },
        {
          value: 0.803,
          label: "0.803"
        },
        {
          value: 0.83,
          label: "0.83"
        },
        {
          value: 0.833,
          label: "5/6"
        }
      ],
      caption: "Everything lives between 0.80 and 0.84. 5/6 is plotted at its repeating decimal, 0.8333… — padded to thousandths, the rest read 0.800, 0.803, 0.830, and the repeating decimal takes the top spot."
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Order from least to greatest: 0.6, 2/3, 0.67, 7/10.",
    answer: "0.6 < 2/3 < 0.67 < 7/10", accept: ["0.6, 2/3, 0.67, 7/10"],
    hints: [
      "Convert both fractions. One repeats - expand it to thousandths before placing it.",
      "2/3 = 0.666...; 7/10 = 0.7. List: 0.600, 0.666..., 0.670, 0.700.",
      "The repeating 0.666... slips in just below 0.670 - that gap of 0.004 is the whole question. Order: 0.6, 2/3, 0.67, 7/10.",
    ],
    wrongFeedback:
      "0.67 is a rounding of 2/3, not 2/3. 2/3 = 0.666..., which is LESS than 0.67. Expand repeating decimals to thousandths before you rank them.",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 1,
      step: 0.1,
      points: [
        {
          value: 0.6,
          label: "0.6"
        },
        {
          value: 0.667,
          label: "2/3"
        },
        {
          value: 0.67,
          label: "0.67"
        },
        {
          value: 0.7,
          label: "7/10"
        }
      ],
      caption: "The trap pair plotted side by side: 2/3 at 0.666… and 0.67 at 0.670. 0.67 is a ROUNDING of 2/3, not 2/3 — expanded to thousandths, the repeating decimal slips in just below 0.670, and that gap of 0.004 is the whole question."
    },
  },
];
