// Lesson G7U03 L2 - transcribed from curriculum/content/G7U03-L2-adding-mixed-numbers.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U03L2_GOAL =
  "I can add two mixed numbers by adding the whole-number parts and the fractional parts - and when the fractional parts add to more than 1, I regroup the extra whole.";

export const G7U03L2_VOCAB = [
  { term: "Mixed number", def: "a number made of a whole-number part and a fractional part, like 2 3/5." },
  { term: "Fractional part", def: "the fraction piece of a mixed number (in 2 3/5, the fractional part is 3/5)." },
  { term: "Regroup", def: "trade one whole for an equal set of parts (1 = 6/6), or trade a set of parts equal to 1 for a whole, without changing the value." },
  { term: "Simplify", def: "rewrite a fraction in lowest terms." },
];

export const G7U03L2_TEACHING = {
  workedExample:
    "Add 2 3/5 + 1 1/5. Step 1: A mixed number is a sum: 2 3/5 means 2 + 3/5. So whole parts can join whole parts and fractional parts can join fractional parts. Step 2: Wholes: 2 + 1 = 3. Fractions: 3/5 + 1/5 = 4/5. Step 3: The sum is 3 4/5. Both models agree: two whole bars + a fifths bar with 3 + 1 parts shaded, and a 0-4 number line in fifths - start at 2 3/5, jump 1 whole, then jump 1/5 more, land on 3 4/5. Say it plainly: like parts join like parts - wholes with wholes, fifths with fifths.",
  selfExplanation: {
    prompt: "Why can the whole-number parts and the fractional parts be added separately?",
    choices: [
      "A mixed number is a sum of its whole part and its fraction part, so like parts can be combined",
      "Whole numbers and fractions are the same thing",
      "Because mixed numbers must be converted to improper fractions before anything can be added",
    ],
    answer: "A mixed number is a sum of its whole part and its fraction part, so like parts can be combined",
  },
  paired: "3 1/4 + 2 5/8 -> in eighths: 3 2/8 + 2 5/8 = 5 7/8",
  faded:
    "\"4 2/3 + 1 1/6: in sixths, 4 4/6 + 1 1/6 = 5 ___\" -> 5/6 (the sum is 5 5/6)",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [
        {
          label: "3/5 + 1/5",
          parts: 5,
          shaded: 3,
          shadedB: 1
        }
      ],
      line: {
        max: 4,
        divisions: 5,
        points: [
          {
            at: {
              n: 13,
              d: 5
            },
            label: "2 3/5"
          },
          {
            at: {
              n: 19,
              d: 5
            },
            label: "3 4/5",
            tone: "result"
          }
        ],
        jumps: [
          {
            from: {
              n: 13,
              d: 5
            },
            to: {
              n: 18,
              d: 5
            },
            label: "+ 1"
          },
          {
            from: {
              n: 18,
              d: 5
            },
            to: {
              n: 19,
              d: 5
            },
            label: "+ 1/5"
          }
        ]
      },
      caption: "Like parts join like parts. The bar joins the fractional parts: 3/5 + 1/5 = 4/5. The line joins the journey: start at 2 3/5, jump the whole, then jump 1/5 more, and land on 3 4/5 — wholes 2 + 1 = 3, fifths 3 + 1 = 4."
    } satisfies VisualSpec,
    paired: {
      kind: "fraction",
      bars: [
        {
          label: "1/4 + 5/8 in eighths",
          parts: 8,
          shaded: 2,
          shadedB: 5
        }
      ],
      line: {
        max: 6,
        divisions: 8,
        points: [
          {
            at: {
              n: 13,
              d: 4
            },
            label: "3 1/4"
          },
          {
            at: {
              n: 47,
              d: 8
            },
            label: "5 7/8",
            tone: "result"
          }
        ],
        jumps: [
          {
            from: {
              n: 13,
              d: 4
            },
            to: {
              n: 21,
              d: 4
            },
            label: "+ 2"
          },
          {
            from: {
              n: 21,
              d: 4
            },
            to: {
              n: 47,
              d: 8
            },
            label: "+ 5/8"
          }
        ]
      },
      caption: "In eighths, the fractional parts are 2/8 + 5/8 = 7/8, and the line makes the whole-number jumps visible: 3 1/4, up 2 wholes, up 5/8 more — 5 7/8."
    } satisfies VisualSpec,
  },
};

export const G7U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Add: 1 2/7 + 3 3/7 = ___",
    answer: "4 5/7", accept: ["33/7"],
    hints: [
      "Which parts join first - wholes or sevenths?",
      "Wholes: 1 + 3 = 4; sevenths bar: 2 + 3 = 5 sevenths.",
      "1 2/7 + 3 3/7 = 4 5/7.",
    ],
    wrongFeedback:
      "Add like parts to like parts: the wholes join (1 + 3 = 4) and the sevenths join (2 + 3 = 5 sevenths, same denominator). The sum is 4 5/7.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "2/7 + 3/7",
          parts: 7,
          shaded: 2,
          shadedB: 3
        }
      ],
      line: {
        max: 5,
        divisions: 7,
        points: [
          {
            at: {
              n: 9,
              d: 7
            },
            label: "1 2/7"
          },
          {
            at: {
              n: 33,
              d: 7
            },
            label: "?",
            tone: "attention"
          }
        ],
        jumps: [
          {
            from: {
              n: 9,
              d: 7
            },
            to: {
              n: 30,
              d: 7
            },
            label: "+ 3"
          },
          {
            from: {
              n: 30,
              d: 7
            },
            to: {
              n: 33,
              d: 7
            },
            label: "+ 3/7"
          }
        ]
      },
      caption: "Wholes join wholes (1 + 3) and sevenths join sevenths on the bar (2 + 3). The line walks the same sum from 1 2/7 to the ? landing."
    },
  },
  {
    n: 2, type: "short",
    question: "Add: 2 1/3 + 1 1/4 = ___",
    answer: "3 7/12", accept: ["43/12"],
    hints: [
      "The fractional parts have unlike denominators - what is the LCD of 3 and 4?",
      "In twelfths: 2 4/12 + 1 3/12; count the twelfths on the bar.",
      "Wholes 3, fractions 7/12: the sum is 3 7/12.",
    ],
    wrongFeedback:
      "The fractional parts need a common denominator before they can join - the LCD of 3 and 4 is 12: 1/3 = 4/12 and 1/4 = 3/12. Wholes give 3 and the twelfths give 7/12: the sum is 3 7/12.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "1/3 + 1/4 in twelfths",
          parts: 12,
          shaded: 4,
          shadedB: 3
        }
      ],
      line: {
        max: 4,
        divisions: 12,
        points: [
          {
            at: {
              n: 7,
              d: 3
            },
            label: "2 1/3"
          },
          {
            at: {
              n: 43,
              d: 12
            },
            label: "?",
            tone: "attention"
          }
        ],
        jumps: [
          {
            from: {
              n: 7,
              d: 3
            },
            to: {
              n: 10,
              d: 3
            },
            label: "+ 1"
          },
          {
            from: {
              n: 10,
              d: 3
            },
            to: {
              n: 43,
              d: 12
            },
            label: "+ 3/12"
          }
        ]
      },
      caption: "The fractional parts have unlike denominators: in twelfths they are 4/12 + 3/12 on the bar. Add the wholes on the line, then the twelfths, to reach the ?."
    },
  },
  {
    n: 3, type: "mc",
    question: "Add: 4 5/8 + 1 3/4 = ___",
    choices: ["5 8/12", "6 3/8", "5 3/8", "6 5/8"], answer: "6 3/8",
    hints: [
      "Rewrite 3/4 in eighths first. Do the fractional parts pass 1 whole?",
      "4 5/8 + 1 6/8: the eighths bar shows 11 eighths - that is 1 whole and 3 eighths.",
      "5 11/8 = 6 3/8. (Option C keeps 3/8 but forgets to add the regrouped whole.)",
    ],
    wrongFeedback:
      "Your fractional part, 11/8, is bigger than 1. Trade 8/8 for one whole and add it to the whole-number part - the answer grows by that whole.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "5/8 + 6/8",
          parts: 8,
          shaded: 5,
          shadedB: 3
        },
        {
          label: "and 3 eighths",
          parts: 8,
          shaded: 3,
          tone: "b"
        }
      ],
      caption: "In eighths (3/4 = 6/8), the fractional parts overflow one bar: 11 eighths in all. Trade 8/8 for one whole and add it to the wholes, 4 + 1 — the leftover eighths ride on the second bar."
    },
  },
  {
    n: 4, type: "short",
    question: "Add: 5 2/9 + 2 5/6 = ___",
    answer: "8 1/18", accept: ["145/18"],
    hints: [
      "What is the LCD of 9 and 6?",
      "In eighteenths: 5 4/18 + 2 15/18 = 7 19/18 on the bar - the fractional part passes a whole.",
      "7 19/18 = 8 1/18.",
    ],
    wrongFeedback:
      "Work in eighteenths (the LCD of 9 and 6): 5 4/18 + 2 15/18 = 7 19/18. The fractional part passes a whole - trade 18/18 for 1 and add it to the wholes: 8 1/18.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "2/9 + 5/6 in eighteenths",
          parts: 18,
          shaded: 4,
          shadedB: 14
        },
        {
          label: "and 1 eighteenth",
          parts: 18,
          shaded: 1,
          tone: "b"
        }
      ],
      caption: "In eighteenths the fractional parts are 4/18 + 15/18 — they pass a whole by a single eighteenth, carried on the second bar. Regroup that whole into the whole-number parts, 5 + 2 + 1."
    },
  },
  {
    n: 5, type: "short",
    question: "A carpenter joins a board 2 3/4 m long to a board 1 1/2 m long, end to end. How long is the joined board?",
    answer: "4 1/4 m", accept: ["17/4", "17/4 m", "4 1/4"],
    hints: [
      "What operation joins two lengths?",
      "In quarters: 2 3/4 + 1 2/4 = 3 5/4 on the line - 5/4 passes one whole.",
      "3 5/4 = 4 1/4 m.",
    ],
    wrongFeedback:
      "Joining lengths means add, working in quarters: 2 3/4 + 1 2/4 = 3 5/4. The fractional part 5/4 passes one whole - regroup it: the joined board is 4 1/4 m.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "3/4 + 2/4",
          parts: 4,
          shaded: 3,
          shadedB: 1
        },
        {
          label: "and 1 quarter",
          parts: 4,
          shaded: 1,
          tone: "b"
        }
      ],
      line: {
        max: 5,
        divisions: 4,
        points: [
          {
            at: {
              n: 11,
              d: 4
            },
            label: "2 3/4"
          },
          {
            at: {
              n: 17,
              d: 4
            },
            label: "?",
            tone: "attention"
          }
        ],
        jumps: [
          {
            from: {
              n: 11,
              d: 4
            },
            to: {
              n: 15,
              d: 4
            },
            label: "+ 1"
          },
          {
            from: {
              n: 15,
              d: 4
            },
            to: {
              n: 17,
              d: 4
            },
            label: "+ 2/4"
          }
        ]
      },
      caption: "Joined end to end, in quarters: 2 3/4 + 1 2/4. The fractional parts make 5/4 — past one whole — so the line's ? landing sits one whole further than the raw parts suggest."
    },
  },
  {
    n: 6, type: "mc",
    question: "Add: 3 4/5 + 2 3/10 = ___",
    choices: ["5 7/15", "6 1/10", "5 1/10", "6 7/10"], answer: "6 1/10",
    hints: [
      "Rewrite 4/5 in tenths. Then add the parts.",
      "3 8/10 + 2 3/10: the tenths bar shows 11 tenths = 1 whole + 1 tenth.",
      "5 11/10 = 6 1/10. (Option C is the no-regroup slip.)",
    ],
    wrongFeedback:
      "Rewrite 4/5 in tenths first: 3 8/10 + 2 3/10. The tenths add to 11 - more than a whole - so regroup: 5 11/10 = 6 1/10. Leaving the sum as 5 1/10 forgets the whole hiding in the tenths.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "4/5 + 3/10 in tenths",
          parts: 10,
          shaded: 8,
          shadedB: 2
        },
        {
          label: "and 1 tenth",
          parts: 10,
          shaded: 1,
          tone: "b"
        }
      ],
      caption: "In tenths (4/5 = 8/10), the fractional parts make 11 tenths — one whole plus 1 tenth on the overflow bar. Option C is the no-regroup slip: it keeps the whole and forgets the trade."
    },
  },
  {
    n: 7, type: "short",
    question: "Add: 6 5/12 + 3 7/18 = ___",
    answer: "9 29/36", accept: ["353/36"],
    hints: [
      "List multiples of 12 and 18 - what is the LCD?",
      "In thirty-sixths: 6 15/36 + 3 14/36; the fractional parts stay under 1 this time.",
      "Wholes 9, fractions 29/36: the sum is 9 29/36.",
    ],
    wrongFeedback:
      "The LCD of 12 and 18 is 36: rewrite as 6 15/36 + 3 14/36. Wholes give 9, and the fractional parts give 29/36 - under 1 this time, so nothing regroups: 9 29/36.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Noah says: \"2 2/3 + 1 3/4 = 3 5/7, because 2 + 1 = 3, 2 + 3 = 5, and 3 + 4 = 7.\" Find Noah's two mistakes and write the correct sum.",
    answer: "4 5/12", accept: ["53/12", "53/12 = 4 5/12"],
    hints: [
      "Check the size: 1 3/4 is more than 1 1/2, so the sum is more than 2 2/3 + 1 1/2 = 4 1/6. Can it really be as small as 3 5/7? What else did Noah do to the denominators?",
      "Rewrite both fractional parts in twelfths on the bar: 2/3 = 8/12 and 3/4 = 9/12 - the twelfths pass a whole.",
      "2 8/12 + 1 9/12 = 3 17/12 = 4 5/12.",
    ],
    wrongFeedback:
      "You added the denominators. Thirds and quarters are different sizes of part, so 2/3 + 3/4 cannot be counted until both name the same size of part. Convert to twelfths first, then add the parts.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "2/3 + 3/4 in twelfths",
          parts: 12,
          shaded: 8,
          shadedB: 4
        },
        {
          label: "and 5 twelfths",
          parts: 12,
          shaded: 5,
          tone: "b"
        }
      ],
      caption: "Noah's two mistakes, drawn: he added the denominators (thirds and quarters are different sizes of part) and lost the regroup. In twelfths the parts are 8/12 + 9/12 — they overflow the bar by 5 twelfths, and that overflow whole belongs to the answer."
    },
  },
  {
    n: 9, type: "short",
    question: "Tank A holds 3 7/10 L of water and Tank B holds 2 4/5 L. How much water do the two tanks hold altogether?",
    answer: "6 1/2 L", accept: ["13/2", "13/2 L", "6 1/2", "6 5/10 L"],
    hints: [
      "What operation combines the two amounts?",
      "In tenths: 3 7/10 + 2 8/10 = 5 15/10 on the line - regroup the 15 tenths.",
      "5 15/10 = 6 5/10 = 6 1/2 L.",
    ],
    wrongFeedback:
      "Combine the tanks with addition, in tenths: 3 7/10 + 2 8/10 = 5 15/10. The 15 tenths hide a whole (10 tenths) - regroup: 6 5/10 = 6 1/2 L altogether.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "7/10 + 8/10",
          parts: 10,
          shaded: 7,
          shadedB: 3
        },
        {
          label: "and 5 tenths",
          parts: 10,
          shaded: 5,
          tone: "b"
        }
      ],
      line: {
        max: 7,
        divisions: 10,
        points: [
          {
            at: {
              n: 37,
              d: 10
            },
            label: "3 7/10"
          },
          {
            at: {
              n: 13,
              d: 2
            },
            label: "?",
            tone: "attention"
          }
        ],
        jumps: [
          {
            from: {
              n: 37,
              d: 10
            },
            to: {
              n: 57,
              d: 10
            },
            label: "+ 2"
          },
          {
            from: {
              n: 57,
              d: 10
            },
            to: {
              n: 13,
              d: 2
            },
            label: "+ 8/10"
          }
        ]
      },
      caption: "Altogether means add. In tenths the fractional parts make 15/10 — regroup them on the bar (one whole plus 5 tenths) while the line walks 3 7/10 up by 2 wholes and 8/10 to the ?."
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - regrouping with unlike denominators",
    question: "Add: 4 11/12 + 3 5/8 = ___",
    answer: "8 13/24", accept: ["205/24"],
    hints: [
      "What is the LCD of 12 and 8?",
      "In twenty-fourths: 4 22/24 + 3 15/24 = 7 37/24 - count on the bar how many whole 24/24s hide in 37/24.",
      "7 37/24 = 8 13/24.",
    ],
    wrongFeedback:
      "With mixed numbers, find a common denominator for the fraction parts, add the wholes and the fractions separately - and if the fraction part comes out bigger than 1, carry the whole into the whole-number part.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "11/12 + 5/8 in twenty-fourths",
          parts: 24,
          shaded: 22,
          shadedB: 2
        },
        {
          label: "and 13 twenty-fourths",
          parts: 24,
          shaded: 13,
          tone: "b"
        }
      ],
      caption: "LCD 24: the fractional parts are 22/24 + 15/24 = 37/24. Count the whole 24/24 hiding inside 37/24 — it joins the wholes, 4 + 3 + 1, and 13 twenty-fourths remain on the overflow bar."
    },
  },
];
