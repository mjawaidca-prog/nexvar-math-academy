// Lesson T3U03 L3 - transcribed from curriculum/content/T3U03-linear-measurement.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U03L3_GOAL =
  "I can solve perimeter, circumference, and shipping (length + width + height) problems, choose the right operation before I compute (3.6), and rearrange the perimeter and circumference formulas to find a missing dimension (A1).";

export const T3U03L3_VOCAB = [
  { term: "Perimeter", def: "the total distance AROUND a flat shape: the sum of all its side lengths. For a rectangle, P = 2(l + w) - two lengths and two widths." },
  { term: "Circumference", def: "the perimeter of a circle: the distance around it. C = πd, or C = 2πr. It is a LENGTH (cm), never an area." },
  { term: "Length + width + height (L + W + H)", def: "the shipping measure: carriers add a parcel's three dimensions. It is not a volume and not a perimeter - just the sum of the three edges that meet at one corner." },
];

export const T3U03L3_TEACHING = {
  workedExample:
    "A rectangular garden is 6.5 m long and 4 m wide. Fencing goes all the way around. How much fencing? Step 1 (choose the operation, 3.6): Fencing runs AROUND - this is perimeter, a sum of sides. Not length x width; that is the covering (area), a different job. Step 2: P = 2(l + w) = 2(6.5 + 4) = 2 x 10.5. Step 3: P = 21 m. Verify by the long way: 6.5 + 4 + 6.5 + 4 = 21.",
  selfExplanation: {
    prompt: "You are buying baseboard for a room 5 m by 3.5 m. Your plan should be:",
    choices: [
      "Add all four wall lengths",
      "Multiply 5 x 3.5 to get the floor area",
      "Multiply the two longest walls and divide by two",
    ],
    answer: "Add all four wall lengths",
  },
  paired: "A deck is 4.8 m by 3.6 m. Railing goes on all four sides. How much railing? -> 16.8 m (2 x (4.8 + 3.6) = 2 x 8.4)",
  faded:
    "\"Picture frame, 45 cm by 30 cm: P = 2(45 + ___) = 2 x 75 = ___ cm.\" -> 30; 150 cm",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 6.5,
          h: 4,
          sideLabels: ["6.5 m", "4 m", "6.5 m", "4 m"],
          label: "the garden"
        }
      ],
      caption: "The garden, with its sides labelled: 6.5 m and 4 m, each appearing twice. Fencing runs around all four sides: P = 2 × (6.5 + 4) = 21 m of fencing."
    } satisfies VisualSpec,
    paired: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 4.8,
          h: 3.6,
          sideLabels: ["4.8 m", "3.6 m", "4.8 m", "3.6 m"],
          label: "the deck"
        }
      ],
      caption: "The deck, with its sides labelled: 4.8 m by 3.6 m. Railing on all four sides: 2 × (4.8 + 3.6) = 16.8 m."
    } satisfies VisualSpec,
  },
};

export const T3U03L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the perimeter of a rectangle 8.2 m long and 5.5 m wide.",
    answer: "27.4 m", accept: ["27.4"],
    hints: [
      "How many sides does the trip around a rectangle have, and which are equal?",
      "P = 2(l + w): add the length and width first.",
      "Set it up: 2 x (8.2 + 5.5) = 2 x ? = ? m.",
    ],
    wrongFeedback:
      "You added ONE length and ONE width - half the trip around. A rectangle has two of each: double the sum.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 8.2,
          h: 5.5,
          sideLabels: ["8.2 m", "5.5 m", "8.2 m", "5.5 m"],
          label: "the rectangle"
        }
      ],
      caption: "The rectangle, with its sides labelled: length 8.2 m, width 5.5 m, each appearing twice. The perimeter — the full trip around — is not labelled."
    },
  },
  {
    n: 2, type: "short",
    question: "Find the circumference of a circle with radius 10 cm.",
    answer: "62.8 cm", accept: ["62.8"],
    hints: [
      "You are given the radius, not the diameter - which form of the formula takes a radius?",
      "C = 2πr: the 2, the π, and the r all multiply.",
      "Set it up: 2 x 3.14 x 10 = ? cm.",
    ],
    wrongFeedback:
      "You used π x r. With a radius, the formula is 2πr - the 2 is part of it. (Or double the radius to d = 20 and use πd.)",
    visual: {
      kind: "circle",
      radius: {
        label: "r = 10 cm"
      },
      caption: "The circle, with its radius labelled: r = 10 cm, centre to rim. The circumference — the distance around — is not labelled; with a radius given, the formula is C = 2πr."
    },
  },
  {
    n: 3, type: "short",
    question: "A shipping box measures 70 cm x 50 cm x 40 cm. The carrier's standard limit is L + W + H ≤ 150 cm. Does the box ship standard? Show the sum.",
    answer: "No", accept: ["No - 70 + 50 + 40 = 160 cm > 150 cm", "No, 160 cm"],
    hints: [
      "What exactly does the carrier add - and what is the limit?",
      "Three numbers, one sum, then a comparison: sum ≤ 150 ships standard.",
      "Set it up: 70 + 50 + 40 = ? cm; is ? ≤ 150?",
    ],
    wrongFeedback:
      "L + W + H is a SUM - the carrier adds the three dimensions; it does not ask for volume. Add: 70 + 50 + 40, then compare with 150.",
  },
  {
    n: 4, type: "mc",
    question: "You need the length of trim that goes around the edge of a circular hot-tub cover. Which plan is correct?",
    choices: ["π x diameter", "length x width", "length + width + height", "π x radius²"], answer: "π x diameter",
    hints: [
      "Trim around a circle measures a length, an area, or a shipping sum?",
      "Around a circle = circumference, and the formula that starts from the diameter is π x d.",
      "Eliminate: B and D give square units (areas); C is for parcels. The length plan remains.",
    ],
    wrongFeedback:
      "πr² is an AREA - a covering in square units. Trim goes AROUND: a length. Around a circle is circumference, πd.",
  },
  {
    n: 5, type: "short",
    question: "Edging goes around a square tile pattern. One side measures 3 3/4 ft. How much edging is needed?",
    answer: "15 ft", accept: ["15"],
    hints: [
      "How many sides does a square have, and how do they compare?",
      "Perimeter of a square = 4 x one side.",
      "Set it up: 4 x 15/4 ft = ? ft.",
    ],
    wrongFeedback:
      "That is ONE side. A square has four equal sides: 4 x 3 3/4. (In fractions: 4 x 15/4 = 15.)",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["3 3/4 ft", "3 3/4 ft", "3 3/4 ft", "3 3/4 ft"],
          label: "one side of the tile pattern measures 3 3/4 ft"
        }
      ],
      caption: "The square tile pattern: every side measures 3 3/4 ft. The edging goes around all four equal sides — its total length is not labelled."
    },
  },
  {
    n: 6, type: "short",
    question: "A rectangular pen is 12.5 m long and 9 m wide. One LONG side is the barn wall and needs no fencing. How much fencing is needed for the other three sides?",
    answer: "30.5 m", accept: ["30.5"],
    hints: [
      "Draw the pen: which of the four sides is the barn, and which three need fence?",
      "One length (the open long side) plus two widths.",
      "Set it up: 12.5 + 9 + 9 = ? m.",
    ],
    wrongFeedback:
      "That fences all four sides - but the barn IS one long side. Fence only the three open sides: one length and two widths.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 12.5,
          h: 9,
          sideLabels: ["12.5 m", "9 m", "12.5 m", "9 m"],
          label: "the pen — one long side is the barn wall"
        }
      ],
      caption: "The pen, with its sides labelled: 12.5 m long and 9 m wide. One long side is the barn wall and needs no fencing — the fencing for the other three sides is not labelled."
    },
  },
  {
    n: 7, type: "short",
    question: "Tape wraps once around a pipe of diameter 45 cm. How long must the tape be?",
    answer: "141.3 cm", accept: ["141.3"],
    hints: [
      "Around a pipe: which formula, and is 45 a radius or a diameter?",
      "Diameter is given, so C = πd uses it directly.",
      "Set it up: 3.14 x 45 = ? cm.",
    ],
    wrongFeedback:
      "You halved first and used πr. With the diameter given, C = πd uses it directly - halving halves your answer.",
    visual: {
      kind: "circle",
      diameter: {
        label: "d = 45 cm"
      },
      caption: "The pipe's cross-section, with its diameter labelled: d = 45 cm. The tape wraps once around it — the tape's length, the circumference, is not labelled."
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom needs ribbon around a round cake pan of diameter 24 cm. He computes 3.14 x 12 = 37.68 cm and cuts that much ribbon. Find his error and the correct length.",
    answer: "75.36 cm",
    accept: ["75.36 cm", "75.36", "He halved the diameter to 12 and then used the πd formula, which needs the full diameter. C = 3.14 x 24 = 75.36 cm. His ribbon is exactly half the needed length."],
    hints: [
      "Tom's first move was halving 24 to 12. Which formula was he about to use - and does that formula want a 12 or a 24?",
      "πd wants the diameter itself; 2πr wants the radius AND the 2. Tom mixed the two forms.",
      "Recompute with the diameter whole: 3.14 x 24 = ? cm, and compare with Tom's 37.68 - what fraction of the need is it?",
    ],
    wrongFeedback:
      "Tom used the radius in the diameter formula: he halved 24 to 12, then multiplied by π anyway. Circumference uses the full diameter: C = 3.14 x 24 = 75.36 cm - his ribbon is exactly half the needed length.",
    visual: {
      kind: "circle",
      diameter: {
        label: "d = 24 cm"
      },
      caption: "The cake pan, with its diameter labelled whole: d = 24 cm. Tom halved this to 12 before computing — the ribbon length that fits around the full pan is not labelled."
    },
  },
  {
    n: 9, type: "short",
    question: "(A1) A rectangle has perimeter 36 cm and width 7 cm. Find its length.",
    answer: "11 cm", accept: ["11 cm - 36 = 2(l + 7) so l + 7 = 18, then l = 11; verify: 2(11 + 7) = 36", "11"],
    hints: [
      "Write the perimeter formula with l unknown and everything else filled in. What is multiplied by 2?",
      "Undo in reverse: first divide both sides by 2 (preservation of equality), then subtract 7 from both sides.",
      "Set it up: l + 7 = 36 / 2 = ?; then l = ? - 7 = ? cm. Verify by putting your l back into 2(l + 7).",
    ],
    wrongFeedback:
      "Check: 36 = 2(l + 7) means l + 7 is HALF of 36, which is 18 - the 2 multiplies the whole bracket. Undo the x 2 first, then the + 7.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 2,
          h: 1,
          sideLabels: ["?", "7 cm", "?", "7 cm"],
          label: "perimeter 36 cm"
        }
      ],
      caption: "The rectangle from the question: its perimeter is 36 cm and its width is 7 cm, labelled on both short sides. The length — both long sides, marked ? — is yours to isolate. (The drawing is schematic; the labels carry the numbers.)"
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(A1) A pulley's circumference is 94.2 cm. Find its diameter.",
    answer: "30 cm", accept: ["30 cm - 94.2 = 3.14 x d so d = 94.2 / 3.14 = 30; verify: 3.14 x 30 = 94.2", "30"],
    hints: [
      "Write C = πd with the numbers in. What operation is attached to d, and what undoes it?",
      "Divide both sides by 3.14 - the same division on both sides keeps the equality true.",
      "Set it up: d = 94.2 / 3.14 = ? cm. Verify: 3.14 x ? should rebuild 94.2.",
    ],
    wrongFeedback:
      "You MULTIPLIED by π. To isolate d, undo the multiplication: divide the circumference by 3.14. Dividing makes the diameter smaller than the circumference - as it must be.",
    visual: {
      kind: "circle",
      circumferenceLabel: "C = 94.2 cm",
      caption: "The pulley, with its circumference labelled: C = 94.2 cm, the full trip around. The diameter is not drawn — isolate it from C = πd, then verify by substitution."
    },
  },
];
