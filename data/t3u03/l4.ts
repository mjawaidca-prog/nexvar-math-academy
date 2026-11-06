// Lesson T3U03 L4 - transcribed from curriculum/content/T3U03-linear-measurement.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U03L4_GOAL =
  "I can add, subtract, multiply and divide decimal and fractional measurements accurately, build a real situation where a fractional measurement is divided by a fraction (3.7), judge whether a measurement answer is reasonable (3.9), and isolate an unknown in the perimeter/circumference formulas (A1).";

export const T3U03L4_VOCAB = [
  { term: "Mixed number", def: "a whole number with a fraction: 3 5/8 in. Tape measures speak in mixed numbers; so do cut lists." },
  { term: "Common denominator", def: "the shared fraction size that lets two fractions be added or subtracted: eighths with eighths, never eighths with quarters directly." },
  { term: "Reasonableness check", def: "estimating the answer BEFORE or AFTER computing (rounding each measurement to a nearby whole number) and comparing. A measurement answer that fails this check is wrong, however neat the arithmetic looks." },
];

export const T3U03L4_TEACHING = {
  workedExample:
    "Two boards are joined end to end: 3 5/8 in and 2 3/4 in. Total length? Step 1 (common denominator): quarters must become eighths: 2 3/4 = 2 6/8. Step 2: Add wholes and parts: 3 + 2 = 5; 5/8 + 6/8 = 11/8. Step 3: 11/8 is more than a whole: 11/8 = 1 3/8, so the total is 5 + 1 3/8 = 6 3/8 in. Verify by estimating: about 3.6 + 2.75 ≈ 6.4, close.",
  selfExplanation: {
    prompt: "Why rewrite 3/4 as 6/8 before adding?",
    choices: [
      "Fractions can only be added when their parts are the same size - eighths to eighths",
      "Bigger numerators make the sum bigger",
      "Because eighths are bigger than quarters, so the answer must be in eighths",
    ],
    answer: "Fractions can only be added when their parts are the same size - eighths to eighths",
  },
  paired: "4 1/2 in + 1 3/8 in -> 5 7/8 in (4 4/8 + 1 3/8 = 5 7/8)",
  faded:
    "\"Trim: 5 1/4 in - 2 5/8 in. Rename: 5 2/8 - 2 5/8. The top fraction is smaller - regroup 1 whole: 4 10/8 - 2 5/8 = ___ in.\" -> 2 5/8 in",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [
        {
          label: "5/8 in",
          parts: 8,
          shaded: 5,
          tone: "a"
        },
        {
          label: "3/4 in",
          parts: 4,
          shaded: 3,
          tone: "b"
        }
      ],
      caption: "The two boards' fraction parts, each bar one inch: the first board adds 5 of 8 equal parts (tone a); the second adds 3 of 4 equal parts (tone b). Quarters become eighths — 3/4 is 6/8 — so the parts can be added: the total length is 6 3/8 in."
    } satisfies VisualSpec,
    paired: {
      kind: "fraction",
      bars: [
        {
          label: "1/2 in",
          parts: 2,
          shaded: 1,
          tone: "a"
        },
        {
          label: "3/8 in",
          parts: 8,
          shaded: 3,
          tone: "b"
        }
      ],
      caption: "The paired sum's fraction parts, each bar one inch: 1/2 (tone a) and 3/8 (tone b). In eighths the first is 4/8, and the total is 5 7/8 in."
    } satisfies VisualSpec,
  },
};

export const T3U03L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Add: 2 7/8 in + 3 1/4 in. Give the total as a mixed number.",
    answer: "6 1/8 in", accept: ["6 1/8"],
    hints: [
      "The denominators differ (8 and 4) - what must happen before anything is added?",
      "Work in eighths: rename the quarter measurement into eighths.",
      "Set it up: 2 7/8 + 3 2/8 = 5 ?/8, then rename the improper part into a whole and a remainder.",
    ],
    wrongFeedback:
      "You added numerators and denominators separately - fractions never add that way. Rename 1/4 as 2/8 first, then add eighths to eighths.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "7/8 in",
          parts: 8,
          shaded: 7,
          tone: "a"
        },
        {
          label: "1/4 in",
          parts: 4,
          shaded: 1,
          tone: "b"
        }
      ],
      caption: "The two measurements' fraction parts, each bar one inch: 7/8 (tone a) and 1/4 (tone b); the whole inches are 2 and 3. The sum is not drawn — first rename the quarter part into eighths so both parts are the same size."
    },
  },
  {
    n: 2, type: "short",
    question: "Subtract: 6 1/2 in - 2 7/8 in.",
    answer: "3 5/8 in", accept: ["3 5/8"],
    hints: [
      "Rename to eighths first. Then compare the two fraction parts: can the smaller one cover the bigger one?",
      "When it cannot, regroup: lend 1 whole (8/8) from the 6.",
      "Set it up: (5 + 12/8) - (2 + 7/8) = ? ?/8 in.",
    ],
    wrongFeedback:
      "4/8 is smaller than 7/8 - you must regroup one whole from the 6 as 8/8 before subtracting. Never subtract a bigger fraction from a smaller one by swapping them.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "1/2 in",
          parts: 2,
          shaded: 1,
          tone: "a"
        },
        {
          label: "7/8 in",
          parts: 8,
          shaded: 7,
          tone: "b"
        }
      ],
      caption: "The two measurements' fraction parts, each bar one inch: the amount taken from has 1/2 (tone a); the amount removed has 7/8 (tone b); the whole inches are 6 and 2. The difference is not drawn — in eighths, the first part is smaller than the second, so a whole must be regrouped."
    },
  },
  {
    n: 3, type: "short",
    question: "From a 10 ft board, cuts of 3 3/4 ft and 2 1/2 ft are removed. How much board is left?",
    answer: "3 3/4 ft", accept: ["3 3/4"],
    hints: [
      "Two removals from one board - combine them first, or remove one at a time? Either works if regrouping is careful.",
      "Total removed: 3 3/4 + 2 1/2 (rename halves as quarters).",
      "Set it up: 10 - (3 3/4 + 2 2/4) = 10 - ? = ? ft. Check by adding your leftover to the cuts: it must rebuild 10.",
    ],
    wrongFeedback:
      "Add the cuts first in eighths/quarters: 3 3/4 + 2 1/2 = 6 1/4, then subtract from 10. Removing the cuts one at a time without regrouping the 10 is where the extra half-foot crept in.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "3/4 ft",
          parts: 4,
          shaded: 3,
          tone: "a"
        },
        {
          label: "1/2 ft",
          parts: 2,
          shaded: 1,
          tone: "b"
        }
      ],
      caption: "The two cuts' fraction parts, each bar one foot: the first cut adds 3/4 ft (tone a) beyond its 3 whole feet; the second adds 1/2 ft (tone b) beyond its 2 whole feet. The board is 10 ft — how much is left is not drawn."
    },
  },
  {
    n: 4, type: "mc",
    question: "Two panels are stacked: a 5/8 in panel on a 3/4 in panel. Which computation gives the total thickness?",
    choices: ["5/8 + 3/4", "5/8 x 3/4", "3/4 - 5/8", "3/4 / 5/8"], answer: "5/8 + 3/4",
    hints: [
      "Picture the stack: does the total get thicker by combining, or thinner?",
      "'Combined thickness' is a sum of the two layer thicknesses.",
      "Eliminate: C shrinks it, D and B give less than one panel - a stack cannot be thinner than its thickest layer.",
    ],
    wrongFeedback:
      "Stacking ADDS thicknesses - the total is the sum of the two layers. Multiplying fractions would give a part of a part, thinner than either panel: impossible for a stack.",
  },
  {
    n: 5, type: "short",
    question: "Add the three decimal measurements: 3.75 m + 2.6 m + 0.85 m.",
    answer: "7.2 m", accept: ["7.2", "7.20 m"],
    hints: [
      "What alignment rule do decimal additions live by?",
      "Write 2.6 as 2.60 so hundredths line up under hundredths.",
      "Set it up in columns: 3.75 + 2.60 + 0.85 = ? m - then compare against the estimate 4 + 2.5 + 1 ≈ 7.5.",
    ],
    wrongFeedback:
      "Line up the decimal points and treat 2.6 as 2.60. Column slips and factor-of-ten slips are exactly what the reasonableness check (about 4 + 2.5 + 1 = 7.5) catches.",
  },
  {
    n: 6, type: "short",
    question: "A gap of 4 1/2 in is filled exactly by shims each 3/4 in thick. How many shims are needed?",
    answer: "6 shims", accept: ["6"],
    hints: [
      "'How many shims fit' - is that a grouping question or a combining question?",
      "Grouping a length into equal fractional pieces is division: total / piece size.",
      "Set it up: 9/2 / 3/4 = 9/2 x 4/3 = ? shims.",
    ],
    wrongFeedback:
      "You MULTIPLIED (4 1/2 x 3/4). Filling a gap with equal pieces asks 'how many pieces fit' - that is division. Dividing by 3/4 asks how many three-quarter groups live in 4 1/2.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "1/2 in",
          parts: 2,
          shaded: 1,
          tone: "a"
        },
        {
          label: "3/4 in",
          parts: 4,
          shaded: 3,
          tone: "b"
        }
      ],
      caption: "Each bar is one inch. The gap is 4 1/2 inches — its fraction part, 1/2, is tone a. One shim is 3/4 inch thick — tone b. How many shim thicknesses fit into the gap is not drawn; filling a length with equal pieces is a grouping question."
    },
  },
  {
    n: 7, type: "short",
    question: "Six trim pieces are each 7/8 in long. What is their total length?",
    answer: "5 1/4 in", accept: ["5 1/4"],
    hints: [
      "Six copies of the same length - which operation is repeated addition?",
      "6 x 7/8 = (6 x 7)/8.",
      "Set it up: 42/8, then rename as a mixed number: 42 / 8 = 5 remainder ?.",
    ],
    wrongFeedback:
      "Check: 6 x 7/8 means six copies of 7/8: 7 + 7 + 7 + 7 + 7 + 7 = 42 eighths = 5 1/4. (Adding 6 to 7/8 is not multiplying by 6.)",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "7/8 in",
          parts: 8,
          shaded: 7,
          tone: "a"
        },
        {
          label: "7/8",
          parts: 8,
          shaded: 7,
          tone: "a"
        },
        {
          label: "7/8",
          parts: 8,
          shaded: 7,
          tone: "a"
        },
        {
          label: "7/8",
          parts: 8,
          shaded: 7,
          tone: "a"
        },
        {
          label: "7/8",
          parts: 8,
          shaded: 7,
          tone: "a"
        },
        {
          label: "7/8",
          parts: 8,
          shaded: 7,
          tone: "a"
        }
      ],
      caption: "The six trim pieces, drawn separately, each bar one inch: every piece is 7/8 of an inch. Their combined length is not drawn — six copies of the same length is repeated addition."
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Riley adds 4 3/4 in + 3 5/8 in and writes 7 8/12 in. Find the error(s) and write the correct sum.",
    answer: "8 3/8 in",
    accept: ["8 3/8 in", "8 3/8", "Riley added numerators together and denominators together to get 8/12 instead of renaming to a common denominator. Correct: 4 6/8 + 3 5/8 = 7 11/8 = 8 3/8 in."],
    hints: [
      "Riley's fraction is 8/12. Where could an 8 on top and a 12 on the bottom come from, given 3/4 and 5/8?",
      "He added straight across: tops with tops, bottoms with bottoms. Legal addition renames first - to eighths.",
      "Set the correction up: 4 6/8 + 3 5/8 = 7 ?/8, then rename the improper fraction part.",
    ],
    wrongFeedback:
      "Never add across the fraction bar. Rename to a common denominator first: 4 3/4 = 4 6/8, then 4 6/8 + 3 5/8 = 7 11/8 = 8 3/8 in.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "3/4 in",
          parts: 4,
          shaded: 3,
          tone: "a"
        },
        {
          label: "5/8 in",
          parts: 8,
          shaded: 5,
          tone: "b"
        }
      ],
      caption: "The two measurements' fraction parts, each bar one inch: 3/4 (tone a) and 5/8 (tone b); the whole inches are 4 and 3. Riley's answer, 8/12, is not drawn — no bar here has 12 parts. Rename to a common part size before adding."
    },
  },
  {
    n: 9, type: "short",
    question: "(A1) A rectangular garden frame has perimeter 150 cm and length 45 cm. Find its width.",
    answer: "30 cm", accept: ["30 cm - 150 = 2(45 + w) so 45 + w = 75, then w = 30; verify: 2(45 + 30) = 150", "30"],
    hints: [
      "Write P = 2(l + w) with P and l filled in and w unknown. What wraps the bracket?",
      "Undo the x 2 on both sides first (preservation of equality), then undo the + 45.",
      "Set it up: 45 + w = 150 / 2 = ?; w = ? - 45 = ? cm. Verify inside 2(45 + w).",
    ],
    wrongFeedback:
      "The x 2 wraps the WHOLE bracket (45 + w): undo it first - 150 / 2 = 75 - and only then remove the 45.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 2,
          h: 1,
          sideLabels: ["45 cm", "?", "45 cm", "?"],
          label: "the garden frame",
          areaLabel: "perimeter 150 cm"
        }
      ],
      caption: "The garden frame: perimeter 150 cm, length 45 cm labelled on both long sides. The width — both short sides, marked ? — is yours to isolate, then verify by substitution. (The drawing is schematic; the labels carry the numbers.)"
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(A1) The circumference of a pulley is 157 cm. Find its radius.",
    answer: "25 cm", accept: ["25 cm - C = 2πr, 157 = 6.28 x r, so r = 157 / 6.28 = 25; verify: 2 x 3.14 x 25 = 157", "25"],
    hints: [
      "In C = 2πr, what single number multiplies r once π is 3.14?",
      "The coefficient is 2 x 3.14 = 6.28. Isolating r means dividing BOTH sides by that whole coefficient.",
      "Set it up: r = 157 / 6.28 = ? cm. Verify: 2 x 3.14 x ? must rebuild 157.",
    ],
    wrongFeedback:
      "That is the DIAMETER (157 / 3.14). The formula given is 2πr - the coefficient of r is 6.28, not 3.14. Divide by the whole coefficient that multiplies r.",
    visual: {
      kind: "circle",
      circumferenceLabel: "C = 157 cm",
      caption: "The pulley, with its circumference labelled: C = 157 cm. The radius is not drawn — in C = 2πr the whole coefficient of r is 2 × 3.14, and isolating r means dividing by all of it."
    },
  },
];
