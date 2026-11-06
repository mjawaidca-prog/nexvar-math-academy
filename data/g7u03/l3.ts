// Lesson G7U03 L3 - transcribed from curriculum/content/G7U03-L3-subtracting-fractions.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U03L3_GOAL =
  "I can subtract any two positive fractions by rewriting them with a common denominator, jumping back on the number line - and I can check my answer is sensible with benchmarks.";

export const G7U03L3_VOCAB = [
  { term: "Difference", def: "the result of a subtraction; how much is left, or how far apart two amounts are." },
  { term: "Benchmark", def: "a familiar reference fraction - 0, 1/2, 1 - used to estimate and check whether an answer is a sensible size." },
  { term: "Common denominator", def: "the same denominator for both fractions, so both name the same size of part (LCD from L1)." },
  { term: "Simplest form", def: "a fraction rewritten in lowest terms (6/9 in simplest form is 2/3)." },
];

export const G7U03L3_TEACHING = {
  workedExample:
    "Subtract 7/8 - 1/4. Step 1: The parts are different sizes. You can only count back parts that match the parts you start with, so rewrite 1/4 in eighths: 1/4 = 2/8. Step 2: 7/8 - 2/8 = 5/8. Both models agree: an eighths bar with 7 parts shaded and 2 crossed out, and a 0-2 number line in eighths - start at 7/8, jump back 2/8, land on 5/8. Say it plainly: subtraction counts back parts of the same size. The denominator does not change, because the size of the parts does not change.",
  selfExplanation: {
    prompt: "Why must 1/4 become 2/8 before subtracting?",
    choices: [
      "You can only count back parts that are the same size as the parts you start with",
      "Eighths always give bigger answers than quarters",
      "Because eighths are the unit this lesson always subtracts in",
    ],
    answer: "You can only count back parts that are the same size as the parts you start with",
  },
  paired: "5/6 - 1/3 -> 1/3 = 2/6, so 5/6 - 2/6 = 3/6 = 1/2",
  faded:
    "\"11/12 - 3/4: 3/4 = 9/12, so 11/12 - 9/12 = ___\" -> 2/12 = 1/6",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [
        {
          label: "7/8 − 2/8",
          parts: 8,
          shaded: 7,
          crossedOut: 2
        }
      ],
      line: {
        divisions: 8,
        points: [
          {
            at: {
              n: 7,
              d: 8
            },
            label: "7/8"
          },
          {
            at: {
              n: 5,
              d: 8
            },
            label: "5/8",
            tone: "result"
          }
        ],
        jumps: [
          {
            from: {
              n: 7,
              d: 8
            },
            to: {
              n: 5,
              d: 8
            },
            label: "− 2/8"
          }
        ]
      },
      caption: "Both models agree. 1/4 rewritten in eighths is 2/8; on the bar, 7 parts shaded and 2 crossed out; on the line, start at 7/8 and jump back 2/8 to land on 5/8. The denominator does not change, because the size of the parts does not change."
    } satisfies VisualSpec,
    paired: {
      kind: "fraction",
      bars: [
        {
          label: "5/6 − 2/6",
          parts: 6,
          shaded: 5,
          crossedOut: 2
        }
      ],
      caption: "1/3 rewritten in sixths is 2/6: shade 5 sixths, cross out 2 — what remains is 3/6 = 1/2."
    } satisfies VisualSpec,
  },
};

export const G7U03L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Subtract: 8/9 - 5/9 = ___",
    answer: "1/3", accept: ["3/9"],
    hints: [
      "Do these fractions already share a denominator?",
      "On the ninths bar, 8 parts shaded, cross out 5 - how many ninths remain, in simplest form?",
      "8/9 - 5/9 = 3/9 = 1/3.",
    ],
    wrongFeedback:
      "The denominators already match, so count back ninths: 8/9 - 5/9 = 3/9. Then give simplest form - numerator and denominator both divide by 3: 1/3.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "8/9 − 5/9",
          parts: 9,
          shaded: 8,
          crossedOut: 5
        }
      ],
      caption: "Same denominator already: 8 ninths shaded, cross out 5. Count what remains, then write it in simplest form."
    },
  },
  {
    n: 2, type: "short",
    question: "Subtract: 9/10 - 3/5 = ___",
    answer: "3/10",
    hints: [
      "Are 10 and 5 related? What do you rewrite?",
      "In tenths: 3/5 = 6/10; start at 9/10 on the line and jump back 6/10.",
      "9/10 - 6/10 = 3/10.",
    ],
    wrongFeedback:
      "Tenths and fifths are related - rewrite the fifths as tenths first: 3/5 = 6/10. Then jump back on the line: 9/10 - 6/10 = 3/10.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "9/10 − 6/10",
          parts: 10,
          shaded: 9,
          crossedOut: 6
        }
      ],
      line: {
        divisions: 10,
        points: [
          {
            at: {
              n: 9,
              d: 10
            },
            label: "9/10"
          },
          {
            at: {
              n: 3,
              d: 10
            },
            label: "?",
            tone: "attention"
          }
        ],
        jumps: [
          {
            from: {
              n: 9,
              d: 10
            },
            to: {
              n: 3,
              d: 10
            },
            label: "− 6/10"
          }
        ]
      },
      caption: "10 and 5 are related: 3/5 in tenths is 6/10. Start at 9/10 on the line and jump back 6/10 to the ? — the bar shows the same take-away with 6 parts crossed out."
    },
  },
  {
    n: 3, type: "mc",
    question: "Subtract: 5/6 - 3/8 = ___",
    choices: ["2/2", "11/24", "1/4", "13/24"], answer: "11/24",
    hints: [
      "Benchmark check first: 5/6 is close to 1 and 3/8 is close to 1/2, so the answer should be near 1/2. Which options survive?",
      "LCD 24: 5/6 = 20/24 and 3/8 = 9/24 on the bar.",
      "20/24 - 9/24 = 11/24. (Option A subtracts straight across.)",
    ],
    wrongFeedback:
      "You subtracted the denominators. The denominator names the size of the parts - it is never subtracted. Rewrite both fractions with a common denominator, then subtract only the numerators.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "5/6 − 3/8 in twenty-fourths",
          parts: 24,
          shaded: 20,
          crossedOut: 9
        }
      ],
      caption: "Benchmark first: 5/6 is close to 1 and 3/8 is close to 1/2, so the answer should be near 1/2. In twenty-fourths: 20 parts shaded, cross out 9. (Option A subtracts straight across — denominators are never subtracted.)"
    },
  },
  {
    n: 4, type: "short",
    question: "Subtract: 7/9 - 2/5 = ___",
    answer: "17/45",
    hints: [
      "What is the LCD of 9 and 5?",
      "In forty-fifths: 7/9 = 35/45 and 2/5 = 18/45; jump back 18/45 on the line.",
      "35/45 - 18/45 = 17/45.",
    ],
    wrongFeedback:
      "9 and 5 share no factors, so the LCD is 45: rewrite both - 7/9 = 35/45 and 2/5 = 18/45 - then subtract only the numerators: 35/45 - 18/45 = 17/45.",
  },
  {
    n: 5, type: "short",
    question: "A ribbon is 5/6 m long. You cut off a piece 1/4 m long. How much ribbon is left?",
    answer: "7/12 m", accept: ["7/12"],
    hints: [
      "Taking away a piece - which operation, and what is being taken from what?",
      "LCD 12: 5/6 = 10/12 and 1/4 = 3/12 on the bar.",
      "10/12 - 3/12 = 7/12 m.",
    ],
    wrongFeedback:
      "Cutting a piece off means subtract - after the parts match: the LCD is 12, so 5/6 = 10/12 and 1/4 = 3/12. Then 10/12 - 3/12 = 7/12 m of ribbon left.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "5/6 − 1/4 in twelfths",
          parts: 12,
          shaded: 10,
          crossedOut: 3
        }
      ],
      caption: "Cutting off a piece is subtraction: in twelfths, 10 parts of ribbon shaded, cross out the 3 parts cut away. What remains uncrossed is what is left."
    },
  },
  {
    n: 6, type: "mc",
    question: "Subtract: 11/15 - 1/3 = ___",
    choices: ["10/12", "2/5", "10/15", "3/5"], answer: "2/5",
    hints: [
      "Does 1/3 need rewriting before it can be taken from fifteenths?",
      "1/3 = 5/15; on the fifteenths bar, 11 parts shaded, cross out 5.",
      "11/15 - 5/15 = 6/15 = 2/5. (Option C subtracts the numerators without converting 1/3.)",
    ],
    wrongFeedback:
      "The numerators can only be counted together once both fractions name the same size of part. 1/3 is 5/15 - convert first, then subtract.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "11/15 − 5/15",
          parts: 15,
          shaded: 11,
          crossedOut: 5
        }
      ],
      caption: "1/3 must be rewritten before it can be taken from fifteenths: 1/3 = 5/15. Shade 11 fifteenths, cross out 5, then simplify what remains. (Option C subtracts without converting.)"
    },
  },
  {
    n: 7, type: "short",
    question: "Subtract: 13/16 - 5/8 = ___",
    answer: "3/16",
    hints: [
      "Which fraction needs rewriting, and into what?",
      "5/8 = 10/16; start at 13/16 on the line, jump back 10/16.",
      "13/16 - 10/16 = 3/16.",
    ],
    wrongFeedback:
      "Only the eighths need rewriting here: 5/8 = 10/16. Then jump back from 13/16 by 10/16 on the line: 3/16 remain.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "13/16 − 10/16",
          parts: 16,
          shaded: 13,
          crossedOut: 10
        }
      ],
      line: {
        divisions: 16,
        points: [
          {
            at: {
              n: 13,
              d: 16
            },
            label: "13/16"
          },
          {
            at: {
              n: 3,
              d: 16
            },
            label: "?",
            tone: "attention"
          }
        ],
        jumps: [
          {
            from: {
              n: 13,
              d: 16
            },
            to: {
              n: 3,
              d: 16
            },
            label: "− 10/16"
          }
        ]
      },
      caption: "5/8 rewritten is 10/16: start at 13/16 on the line, jump back 10/16 to the ?, and the bar's 10 crossed parts tell the same story."
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya says: \"2/3 - 1/4 = 1, because 2 - 1 = 1 and 4 - 3 = 1, so the answer is 1/1.\" Find Priya's mistake and write the correct difference.",
    answer: "5/12",
    hints: [
      "Use benchmarks: 2/3 - 1/4 must be less than 2/3. Is Priya's answer? What did she do to the denominators?",
      "Rewrite both fractions in twelfths on the bar: 2/3 = 8/12 and 1/4 = 3/12.",
      "8/12 - 3/12 = 5/12.",
    ],
    wrongFeedback:
      "You subtracted the denominators. The denominator names the size of the parts - it is never subtracted. Rewrite both fractions with a common denominator, then subtract only the numerators.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "2/3 − 1/4 in twelfths",
          parts: 12,
          shaded: 8,
          crossedOut: 3
        }
      ],
      caption: "Benchmark check: the difference must be LESS than 2/3, and Priya's answer of 1 is not. In twelfths: 8 parts shaded, cross out 3 — Priya subtracted the denominators (4 − 3) as well as the numerators, and denominators are never subtracted."
    },
  },
  {
    n: 9, type: "short",
    question: "A jug holds 7/8 L of juice. You pour out 2/5 L. How much juice is left in the jug?",
    answer: "19/40 L", accept: ["19/40"],
    hints: [
      "Estimate with benchmarks: 7/8 is close to 1, 2/5 is close to 1/2 - the answer should be near 1/2.",
      "LCD 40: 7/8 = 35/40 and 2/5 = 16/40 on the bar.",
      "35/40 - 16/40 = 19/40 L.",
    ],
    wrongFeedback:
      "Estimate first - close to 1 minus close to 1/2 should land near 1/2 - then compute with the LCD 40: 7/8 = 35/40 and 2/5 = 16/40. 35/40 - 16/40 = 19/40 L, right by the estimate.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - unlike denominators, simplest form",
    question: "Subtract: 5/6 - 3/10 = ___. Give the answer in simplest form.",
    answer: "8/15", accept: ["16/30"],
    hints: [
      "What is the LCD of 6 and 10?",
      "In thirtieths: 5/6 = 25/30 and 3/10 = 9/30; jump back on the line, then simplify what is left.",
      "25/30 - 9/30 = 16/30 = 8/15.",
    ],
    wrongFeedback:
      "Rewrite both fractions in thirtieths first: 5/6 = 25/30 and 3/10 = 9/30. Subtract only the numerators - 16/30 - then divide numerator and denominator by 2 for simplest form: 8/15.",
  },
];
