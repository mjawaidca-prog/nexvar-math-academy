// Lesson G7U03 L1 - transcribed from curriculum/content/G7U03-L1-adding-fractions.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U03L1_GOAL =
  "I can add any two positive fractions - like or unlike denominators - by rewriting them with the least common denominator, and I can explain why the denominators are never added.";

export const G7U03L1_VOCAB = [
  { term: "Least common denominator (LCD)", def: "the smallest number that both denominators divide into evenly; the common denominator we choose first in Grade 7." },
  { term: "Equivalent fraction", def: "a different name for the same amount (5/6 = 10/12); the value does not change when numerator and denominator are multiplied by the same number." },
  { term: "Sum", def: "the result of an addition." },
  { term: "Simplify", def: "rewrite a fraction in lowest terms by dividing numerator and denominator by the same number." },
];

export const G7U03L1_TEACHING = {
  workedExample:
    "Add 5/12 + 3/4. Step 1: The parts are different sizes - twelfths and quarters cannot be counted together yet. Step 2: 12 is a multiple of 4, so the denominators are related. Rewrite 3/4 in twelfths: 3/4 = 9/12. The amount did not change - only the size of the parts. Step 3: Now both fractions name twelfths. Add the numerators, keep the denominator: 5/12 + 9/12 = 14/12. Simplify: 14/12 = 7/6 = 1 1/6. The sum is bigger than 1 - that is fine. Both models agree: a bar split in twelfths with 5 twelfths + 9 twelfths shaded, and a 0-2 number line marked in twelfths - jump 5/12 from 0, then jump 9/12 more, land on 14/12 = 1 1/6. Say it plainly: the denominator names the size of the parts. We never add denominators, because we are counting parts, not changing their size.",
  selfExplanation: {
    prompt: "Why do we change 3/4 into 9/12 before adding?",
    choices: [
      "Both fractions must name the same size of part before the numerators can be counted together",
      "Answers must always be written in twelfths",
      "Because twelfths are the unit this textbook always uses",
    ],
    answer: "Both fractions must name the same size of part before the numerators can be counted together",
  },
  paired: "3/10 + 2/5 -> 2/5 = 4/10, so 3/10 + 4/10 = 7/10",
  faded:
    "\"7/9 + 1/3: 1/3 = 3/9, so 7/9 + 3/9 = ___\" -> 10/9 = 1 1/9",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [
        {
          label: "5/12 + 9/12",
          parts: 12,
          shaded: 5,
          shadedB: 9
        }
      ],
      line: {
        divisions: 12,
        points: [
          {
            at: {
              n: 5,
              d: 12
            },
            label: "5/12"
          },
          {
            at: {
              n: 14,
              d: 12
            },
            label: "14/12 = 1 1/6",
            tone: "result"
          }
        ],
        jumps: [
          {
            from: {
              n: 0,
              d: 1
            },
            to: {
              n: 5,
              d: 12
            },
            label: "5/12"
          },
          {
            from: {
              n: 5,
              d: 12
            },
            to: {
              n: 14,
              d: 12
            },
            label: "+ 9/12"
          }
        ]
      },
      caption: "Both models agree. On the bar: 5 twelfths, then 9 more twelfths (3/4 rewritten as 9/12 — the amount did not change, only the size of the parts). On the line: jump 5/12, then 9/12 more, and land on 14/12 = 1 1/6. The denominator names the size of the parts — we never add denominators."
    } satisfies VisualSpec,
    paired: {
      kind: "fraction",
      bars: [
        {
          label: "3/10 + 4/10",
          parts: 10,
          shaded: 3,
          shadedB: 4
        }
      ],
      line: {
        divisions: 10,
        points: [
          {
            at: {
              n: 3,
              d: 10
            },
            label: "3/10"
          },
          {
            at: {
              n: 7,
              d: 10
            },
            label: "7/10",
            tone: "result"
          }
        ],
        jumps: [
          {
            from: {
              n: 3,
              d: 10
            },
            to: {
              n: 7,
              d: 10
            },
            label: "+ 4/10"
          }
        ]
      },
      caption: "2/5 rewritten in tenths is 4/10, so the bar counts 3 tenths + 4 tenths and the line jumps from 3/10 by 4/10 more: 7/10."
    } satisfies VisualSpec,
  },
};

export const G7U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Add: 4/9 + 2/9 = ___",
    answer: "2/3", accept: ["6/9"],
    hints: [
      "Do these fractions already share a denominator?",
      "One bar in ninths: shade 4 ninths, then 2 more - how many ninths, and how can that be simplified?",
      "Same denominator, so add numerators: 4/9 + 2/9 = 6/9 = 2/3.",
    ],
    wrongFeedback:
      "The denominators already match, so just count the parts: 4/9 + 2/9 = 6/9. Then simplify - numerator and denominator both divide by 3 - giving 2/3. The 9s are never added; the denominator names the part size, not a count.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "4/9 + 2/9",
          parts: 9,
          shaded: 4,
          shadedB: 2
        }
      ],
      caption: "One bar in ninths: 4 ninths shaded, then 2 more. Same denominator, so count the shaded parts together — then simplify what you count."
    },
  },
  {
    n: 2, type: "short",
    question: "Add: 3/8 + 1/4 = ___",
    answer: "5/8",
    hints: [
      "Are 8 and 4 related? Which is the multiple?",
      "Rewrite 1/4 in eighths on the bar: 1/4 = 2/8.",
      "3/8 + 2/8 = 5/8.",
    ],
    wrongFeedback:
      "Quarters and eighths are related - 8 is a multiple of 4 - so only one fraction needs rewriting: 1/4 = 2/8. Now both name eighths: 3/8 + 2/8 = 5/8.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "3/8 + 2/8",
          parts: 8,
          shaded: 3,
          shadedB: 2
        }
      ],
      caption: "8 and 4 are related: rewrite 1/4 in eighths (2/8) and the bar can count — 3 eighths plus 2 eighths of the same size."
    },
  },
  {
    n: 3, type: "mc",
    question: "Add: 5/6 + 1/4 = ___",
    choices: ["6/10", "13/12", "11/12", "5/6"], answer: "13/12",
    hints: [
      "What is the least common denominator of 6 and 4?",
      "In twelfths on the line: 5/6 = 10/12 and 1/4 = 3/12.",
      "10/12 + 3/12 = 13/12. (Option A adds straight across; option C converts only one fraction.)",
    ],
    wrongFeedback:
      "You added the denominators. The denominator names the size of the parts - adding 6 and 4 would change the parts themselves. Rewrite both fractions with a common denominator, then add only the numerators.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "5/6 = 10/12",
          parts: 12,
          shaded: 10
        }
      ],
      line: {
        divisions: 12,
        points: [
          {
            at: {
              n: 10,
              d: 12
            },
            label: "5/6"
          },
          {
            at: {
              n: 13,
              d: 12
            },
            label: "?",
            tone: "attention"
          }
        ],
        jumps: [
          {
            from: {
              n: 10,
              d: 12
            },
            to: {
              n: 13,
              d: 12
            },
            label: "+ 3/12 (1/4)"
          }
        ]
      },
      caption: "In twelfths on the line: 5/6 lands at 10/12, and 1/4 is a jump of 3/12 more. The ? landing is the sum — option A adds straight across, and option C converts only one fraction."
    },
  },
  {
    n: 4, type: "short",
    question: "Add: 2/3 + 3/10 = ___",
    answer: "29/30",
    hints: [
      "Are 3 and 10 related, or do you list multiples to find the LCD?",
      "LCD 30: on the bar in thirtieths, 2/3 = 20/30 and 3/10 = 9/30.",
      "20/30 + 9/30 = 29/30.",
    ],
    wrongFeedback:
      "3 and 10 share no factors, so the LCD is their product, 30: rewrite both fractions - 2/3 = 20/30 and 3/10 = 9/30 - then count thirtieths: 20/30 + 9/30 = 29/30.",
  },
  {
    n: 5, type: "short",
    question: "Two ribbons measure 7/10 m and 3/5 m. Laid end to end, how long are they together?",
    answer: "1 3/10 m", accept: ["13/10", "13/10 m", "1 3/10"],
    hints: [
      "What operation joins two lengths?",
      "Rewrite 3/5 in tenths on the bar: 3/5 = 6/10.",
      "7/10 + 6/10 = 13/10 = 1 3/10 m.",
    ],
    wrongFeedback:
      "Joining lengths means add - but tenths and fifths are different part sizes, so match them first: 3/5 = 6/10. Then 7/10 + 6/10 = 13/10 = 1 3/10 m.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "7/10 + 6/10",
          parts: 10,
          shaded: 7,
          shadedB: 3
        },
        {
          label: "and 3 tenths",
          parts: 10,
          shaded: 3,
          tone: "b"
        }
      ],
      caption: "End to end in tenths: 3/5 rewritten is 6/10, and the second addend overflows the first bar by 3 tenths onto the next — the total passes one whole metre."
    },
  },
  {
    n: 6, type: "mc",
    question: "Add: 4/7 + 2/3 = ___",
    choices: ["6/10", "26/21", "6/21", "12/21"], answer: "26/21",
    hints: [
      "7 and 3 share no factors, so what is the LCD?",
      "In twenty-firsts: 4/7 = 12/21 and 2/3 = 14/21.",
      "12/21 + 14/21 = 26/21 (= 1 5/21). (Option C adds the numerators without converting; option A adds straight across.)",
    ],
    wrongFeedback:
      "You added the denominators. The denominator names the size of the parts - adding 7 and 3 would change the parts themselves. Rewrite both fractions with a common denominator, then add only the numerators.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "4/7 = 12/21",
          parts: 21,
          shaded: 12
        },
        {
          label: "2/3 = 14/21",
          parts: 21,
          shaded: 14,
          tone: "b"
        }
      ],
      caption: "7 and 3 share no factors, so the LCD is 21: each addend drawn in twenty-firsts, 12 and 14. Counting parts of the same size together is the sum — the denominators are never added."
    },
  },
  {
    n: 7, type: "short",
    question: "Add: 5/12 + 7/18 = ___",
    answer: "29/36",
    hints: [
      "List multiples of 12 and 18 - what is the first number on both lists?",
      "LCD 36: 5/12 = 15/36 and 7/18 = 14/36 on the bar.",
      "15/36 + 14/36 = 29/36.",
    ],
    wrongFeedback:
      "List multiples to find the LCD: 12, 24, 36... and 18, 36... - the first number on both lists is 36. Rewrite: 5/12 = 15/36 and 7/18 = 14/36, then add only the numerators: 29/36.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Maya says: \"3/4 + 2/5 = 5/9, because 3 + 2 = 5 and 4 + 5 = 9.\" Find Maya's mistake and write the correct sum.",
    answer: "1 3/20", accept: ["23/20", "23/20 = 1 3/20"],
    hints: [
      "Check Maya's answer for size: 3/4 alone is already bigger than 5/9 - can a sum be smaller than one of its addends?",
      "Quarters and fifths are different sizes of part - rewrite both in twentieths first.",
      "3/4 = 15/20, 2/5 = 8/20, sum = 23/20 = 1 3/20.",
    ],
    wrongFeedback:
      "You added the denominators. The denominator names the size of the parts - adding 4 and 5 would change the parts themselves. Rewrite both fractions with a common denominator, then add only the numerators.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "3/4 + 2/5 in twentieths",
          parts: 20,
          shaded: 15,
          shadedB: 5
        },
        {
          label: "and 3 twentieths",
          parts: 20,
          shaded: 3,
          tone: "b"
        }
      ],
      caption: "Size check first: 3/4 alone already fills 15 twentieths — more than Maya's whole answer of 5/9. Rewritten in twentieths, the two addends overflow one bar together; Maya added the denominators and shrank the parts."
    },
  },
  {
    n: 9, type: "short",
    question: "A jug holds 3/4 L of water. You pour in another 5/8 L. How much water is in the jug now?",
    answer: "1 3/8 L", accept: ["11/8", "11/8 L", "1 3/8"],
    hints: [
      "Are 4 and 8 related? What is the LCD?",
      "In eighths: 3/4 = 6/8; count on the line from 6/8, jump 5/8 more.",
      "6/8 + 5/8 = 11/8 = 1 3/8 L.",
    ],
    wrongFeedback:
      "4 and 8 are related, so the LCD is 8: rewrite the quarters as eighths - 3/4 = 6/8 - then count on: 6/8 + 5/8 = 11/8 = 1 3/8 L.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "3/4 + 5/8 in eighths",
          parts: 8,
          shaded: 6,
          shadedB: 2
        },
        {
          label: "and 3 eighths",
          parts: 8,
          shaded: 3,
          tone: "b"
        }
      ],
      line: {
        divisions: 8,
        points: [
          {
            at: {
              n: 6,
              d: 8
            },
            label: "6/8"
          },
          {
            at: {
              n: 11,
              d: 8
            },
            label: "?",
            tone: "attention"
          }
        ],
        jumps: [
          {
            from: {
              n: 6,
              d: 8
            },
            to: {
              n: 11,
              d: 8
            },
            label: "+ 5/8"
          }
        ]
      },
      caption: "In eighths: 3/4 is 6/8, and the line counts on from 6/8 by 5/8 more. The ? landing passes 1 — the jug now holds more than a litre's worth of eighths."
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - unlike denominators, sum greater than 1",
    question: "Add: 7/8 + 5/6 = ___. Give a mixed number.",
    answer: "1 17/24", accept: ["41/24"],
    hints: [
      "List multiples of 8 and 6 to find the LCD.",
      "LCD 24: 7/8 = 21/24 and 5/6 = 20/24; on the 0-2 line the sum lands past 1.",
      "21/24 + 20/24 = 41/24 = 1 17/24.",
    ],
    wrongFeedback:
      "List multiples of 8 and 6 to find the LCD: 24. Rewrite both fractions in twenty-fourths - 7/8 = 21/24 and 5/6 = 20/24 - then add only the numerators: 41/24 = 1 17/24.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "7/8 = 21/24",
          parts: 24,
          shaded: 21
        },
        {
          label: "5/6 = 20/24",
          parts: 24,
          shaded: 20,
          tone: "b"
        }
      ],
      line: {
        divisions: 24,
        points: [
          {
            at: {
              n: 21,
              d: 24
            },
            label: "7/8"
          },
          {
            at: {
              n: 41,
              d: 24
            },
            label: "?",
            tone: "attention"
          }
        ],
        jumps: [
          {
            from: {
              n: 21,
              d: 24
            },
            to: {
              n: 41,
              d: 24
            },
            label: "+ 20/24"
          }
        ]
      },
      caption: "LCD 24: each addend drawn in twenty-fourths, and on the 0–2 line the second jump lands past 1 at the ?. A sum past 1 is written as a mixed number."
    },
  },
];
