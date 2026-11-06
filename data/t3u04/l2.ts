// Lesson T3U04 L2 - transcribed from curriculum/content/T3U04-area-surface-area.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U04L2_GOAL =
  "I can find exact areas with formulas - rectangles, triangles, parallelograms and circles - split composite shapes into pieces I know (or subtract a missing piece), and handle fractional side lengths without rounding until the final step.";

export const T3U04L2_VOCAB = [
  { term: "Composite shape", def: "a flat shape built from two or more simple shapes (an L-shaped room, a wall with a gable). It has no single formula - you build its area from pieces." },
  { term: "Decompose", def: "to split a shape into pieces whose areas you can compute. The partner move is SUBTRACTING a piece: area of the whole minus a cut-out." },
  { term: "Semicircle", def: "exactly half a circle. Its area is half of πr²: find the full circle's area from the radius, then halve it." },
];

export const T3U04L2_TEACHING = {
  workedExample:
    "An L-shaped room: the bounding rectangle is 6 m x 4 m, with a 2 m x 2 m corner missing (a closet notch). Method 1 (subtract): whole 6 x 4 = 24 m², minus the notch 2 x 2 = 4 m² -> 20 m². Method 2 (split): a 6 m x 2 m strip (12 m²) plus a 4 m x 2 m block (8 m²) -> 20 m². The methods agree because area is conserved: cutting a shape into pieces - or imagining it completed - never changes the total surface.",
  selfExplanation: {
    prompt: "Why does splitting a composite shape into pieces give the correct total area?",
    choices: [
      "Areas of non-overlapping pieces add to the area of the whole",
      "Smaller shapes are easier to draw",
      "Because each piece's area is multiplied by the number of pieces",
    ],
    answer: "Areas of non-overlapping pieces add to the area of the whole",
  },
  paired: "A house shape: rectangle 8 cm x 5 cm with a triangle on top (base 8 cm, height 3 cm). Total area? -> 52 cm² (40 + 1/2 x 8 x 3 = 40 + 12)",
  faded:
    "\"Parallelogram: base 9 cm, height 6 cm. A = b x h = 9 x ___ = ___ cm².\" -> 6; 54 cm² (the height is the PERPENDICULAR height - a parallelogram is a rectangle in disguise, sheared.)",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          points: [
            [0, 0],
            [10, 0],
            [10, 5],
            [6.7, 5],
            [6.7, 10],
            [0, 10]
          ],
          sideLabels: ["6 m", "2 m", "2 m", "2 m", "4 m", "4 m"],
          areaLabel: "20 m²",
          label: "the L-shaped room, outline"
        }
      ],
      caption: "The L-shaped room's outline: a 6 m by 4 m bounding rectangle with a 2 m by 2 m corner missing. Subtract the notch: 24 − 4 = 20 m² — or split it into a 6 × 2 strip (12 m²) and a 4 × 2 block (8 m²) and add: 20 m² either way."
    } satisfies VisualSpec,
    paired: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 8,
          h: 5,
          sideLabels: ["8 cm", "5 cm", "8 cm", "5 cm"],
          label: "the house wall",
          areaLabel: "40 cm²"
        },
        {
          preset: "isoscelesTriangle",
          sideLabels: [null, "8 cm", null],
          label: "the roof triangle",
          dashedHeight: {
            label: "3 cm"
          },
          areaLabel: "12 cm²"
        }
      ],
      caption: "The house shape as its two pieces, drawn separately: the wall rectangle, 8 cm by 5 cm, area 40 cm², and the roof triangle on the same 8 cm base with dashed height 3 cm, area 12 cm². Total: 52 cm². (In the house, the triangle sits on top of the rectangle, sharing the 8 cm side.)"
    } satisfies VisualSpec,
  },
};

export const T3U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the area of a parallelogram with base 12 cm and perpendicular height 5 cm.",
    answer: "60 cm2", accept: ["60 cm²", "60"],
    hints: [
      "Which two measurements does a parallelogram's area multiply - and which kind of height?",
      "A = b x h with the perpendicular height.",
      "Set it up: 12 x 5 = ? cm².",
    ],
    wrongFeedback:
      "A parallelogram's height is the PERPENDICULAR distance between the bases - the side that leans is not the height. The item gives you the perpendicular height: use it.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "parallelogram",
          w: 12,
          h: 5,
          sideLabels: ["12 cm", null, "12 cm", null],
          dashedHeight: {
            label: "5 cm"
          },
          label: "the parallelogram"
        }
      ],
      caption: "The parallelogram: its base, top and bottom, is 12 cm, and the dashed line is the perpendicular height, 5 cm — the leaning sides are not labelled, because they are not the height. The area is not labelled."
    },
  },
  {
    n: 2, type: "short",
    question: "Find the area of a triangle with base 10 m and height 6 m.",
    answer: "30 m2", accept: ["30 m²", "30"],
    hints: [
      "A triangle is what fraction of the rectangle on the same base and height?",
      "A = 1/2bh: the 1/2 comes first in the setup so it is not forgotten.",
      "Set it up: 1/2 x 10 x 6 = ? m².",
    ],
    wrongFeedback:
      "You computed the RECTANGLE on this base and height. A triangle is half of it: the 1/2 in A = 1/2bh is not optional.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "isoscelesTriangle",
          sideLabels: [null, "10 m", null],
          label: "the triangle",
          dashedHeight: {
            label: "6 m"
          }
        }
      ],
      caption: "The triangle: base 10 m along the bottom, dashed height 6 m from the apex. Its area is not labelled — a triangle is half of the rectangle on the same base and height."
    },
  },
  {
    n: 3, type: "short",
    question: "Find the area of a circle with radius 5 cm. (π ≈ 3.14)",
    answer: "78.5 cm2", accept: ["78.5 cm²", "78.5"],
    hints: [
      "Area or circumference - which formula, and is 5 a radius or a diameter?",
      "Radius given: A = πr², square first.",
      "Set it up: 3.14 x (5 x 5) = ? cm².",
    ],
    wrongFeedback:
      "That is this circle's CIRCUMFERENCE value wearing an area unit. Area squares the radius: 5² = 25, then x π.",
    visual: {
      kind: "circle",
      radius: {
        label: "r = 5 cm"
      },
      caption: "The circle, with its radius labelled: r = 5 cm. Its area is not labelled — area squares the radius first, then multiplies by π."
    },
  },
  {
    n: 4, type: "short",
    question: "A semicircular patio has diameter 8 m. Find the area of the patio.",
    answer: "25.12 m2", accept: ["25.12 m²", "25.12"],
    hints: [
      "Two traps guard this item: what must happen to the diameter first, and what fraction of a circle is the patio?",
      "Halve 8 to get r; find the FULL circle; then halve the result.",
      "Set it up: r = 4; A_full = 3.14 x 16 = ?; patio = ? / 2 = ? m².",
    ],
    wrongFeedback:
      "That is the FULL circle. The patio is a SEMIcircle - the last step is halving. (And if you squared 8 instead of 4, you made both errors at once.)",
  },
  {
    n: 5, type: "short",
    question: "A rectangular garden is 9 m x 4 m. A square planter, 2 m x 2 m, sits inside it and is not part of the lawn. Find the area of the lawn.",
    answer: "32 m2", accept: ["32 m²", "32"],
    hints: [
      "The lawn is the garden MINUS something. What is removed?",
      "Whole minus cut-out: rectangle area minus square area.",
      "Set it up: (9 x 4) - (2 x 2) = ? - ? = ? m².",
    ],
    wrongFeedback:
      "You found the whole garden. The planter's 4 m² is NOT lawn - subtract the cut-out.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 9,
          h: 4,
          sideLabels: ["9 m", "4 m", "9 m", "4 m"],
          label: "the garden"
        },
        {
          preset: "square",
          sideLabels: ["2 m", "2 m", "2 m", "2 m"],
          label: "the planter — not lawn"
        }
      ],
      caption: "The two pieces, drawn separately: the garden rectangle, 9 m by 4 m, and the square planter, 2 m by 2 m, which sits inside it and is not lawn. The lawn's area is not labelled — it is the whole minus the cut-out."
    },
  },
  {
    n: 6, type: "short",
    question: "Find the area of a rectangle 4 1/2 ft long and 3 1/4 ft wide. Give the exact area as a mixed number.",
    answer: "14 5/8 ft2", accept: ["14 5/8 ft²", "117/8 ft2"],
    hints: [
      "Fractional sides - what form should the multiplication take to stay exact?",
      "Convert to improper fractions: 4 1/2 = 9/2, 3 1/4 = 13/4; multiply tops and bottoms.",
      "Set it up: 9/2 x 13/4 = 117/8 = ? as a mixed number.",
    ],
    wrongFeedback:
      "Multiply as fractions: 9/2 x 13/4 = 117/8 = 14 5/8. Nothing is rounded - the answer is exact, so keep it exact.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 4.5,
          h: 3.25,
          sideLabels: ["4 1/2 ft", "3 1/4 ft", "4 1/2 ft", "3 1/4 ft"],
          label: "the rectangle",
          areaLabel: "?"
        }
      ],
      caption: "The rectangle, with its fractional sides labelled: 4 1/2 ft long and 3 1/4 ft wide. Its exact area — the ? — is the two sides multiplied as fractions, with nothing rounded."
    },
  },
  {
    n: 7, type: "short",
    question: "A house wall is a rectangle 10 m wide and 3 m tall, topped by a triangular gable with base 10 m and height 2 m. Find the total wall area (for siding).",
    answer: "40 m2", accept: ["40 m²", "40"],
    hints: [
      "Two pieces: name each shape and its formula before touching numbers.",
      "Rectangle (l x w) plus triangle (1/2bh), sharing the 10 m width/base.",
      "Set it up: (10 x 3) + (1/2 x 10 x 2) = ? + ? = ? m².",
    ],
    wrongFeedback:
      "The gable is a TRIANGLE: 1/2 x 10 x 2 = 10, not 20. Add the rectangle's 30 to the triangle's 10.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 10,
          h: 3,
          sideLabels: ["10 m", "3 m", "10 m", "3 m"],
          label: "the wall"
        },
        {
          preset: "isoscelesTriangle",
          sideLabels: [null, "10 m", null],
          label: "the gable",
          dashedHeight: {
            label: "2 m"
          }
        }
      ],
      caption: "The wall as its two pieces, drawn separately: the rectangle, 10 m wide and 3 m tall, and the triangular gable on the same 10 m base, dashed height 2 m. The total siding area is not labelled. (In the wall, the gable sits on top of the rectangle.)"
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben finds the area of a circle with diameter 12 cm: A = 3.14 x 12² = 452.16 cm². Find his error and the correct area.",
    answer: "113.04 cm2",
    accept: ["113.04 cm2", "113.04 cm²", "He squared the DIAMETER. The formula needs the radius: r = 6, A = 3.14 x 36 = 113.04 cm2."],
    hints: [
      "Ben squared a 12. What SHOULD be squared in A = πr² when the diameter is 12?",
      "r is half of d. His error quadrupled the answer - check: is 452.16 exactly 4 x the true area?",
      "Recompute: r = 6; 3.14 x 36 = ? cm² - and state the error in one sentence.",
    ],
    wrongFeedback:
      "The formula needs the RADIUS: halve the diameter first (r = 6), then square: A = 3.14 x 36 = 113.04 cm2. Squaring the diameter inflates the area by a factor of 4.",
    visual: {
      kind: "circle",
      diameter: {
        label: "d = 12 cm"
      },
      caption: "Ben's circle, with its diameter labelled: d = 12 cm. The formula A = πr² needs the radius — half of this diameter — and that radius is not drawn, because choosing what to square is the error being judged."
    },
  },
  {
    n: 9, type: "short",
    question: "A field is sketched as two pieces: a rectangle 14 m x 9 m joined to a triangle with base 14 m and height 4 m. Find the total area.",
    answer: "154 m2", accept: ["154 m²", "154"],
    hints: [
      "Identify the two pieces and the formula each one needs.",
      "Rectangle: l x w. Triangle: 1/2 x b x h with the shared base 14.",
      "Set it up: (14 x 9) + (1/2 x 14 x 4) = ? + ? = ? m².",
    ],
    wrongFeedback:
      "The triangle contributes 1/2 x 14 x 4 = 28, not 56. Check each piece with its own formula before adding.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 14,
          h: 9,
          sideLabels: ["14 m", "9 m", "14 m", "9 m"],
          label: "the rectangular piece"
        },
        {
          preset: "isoscelesTriangle",
          sideLabels: [null, "14 m", null],
          label: "the triangular piece",
          dashedHeight: {
            label: "4 m"
          }
        }
      ],
      caption: "The field as its two pieces, drawn separately: the rectangle, 14 m by 9 m, and the triangle on the same 14 m base, dashed height 4 m. The total area is not labelled — price each piece with its own formula, then add."
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A floor has three parts: a main room 6 m x 5 m, an entry 3 m x 2 m, and a semicircular bay with radius 2 m. Find the total floor area. (π ≈ 3.14)",
    answer: "42.28 m2", accept: ["42.28 m²", "42.28"],
    hints: [
      "Three parts - list them and the formula for each before computing anything.",
      "Two rectangles (l x w) and one SEMIcircle (1/2πr²). Round nothing until the final sum.",
      "Set it up: (6 x 5) + (3 x 2) + (1/2 x 3.14 x 2²) = ? + ? + ? = ? m².",
    ],
    wrongFeedback:
      "The bay is a SEMIcircle: its full-circle area 12.56 must be halved to 6.28 before adding. Three pieces, three formulas, then one sum.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 6,
          h: 5,
          sideLabels: ["6 m", "5 m", "6 m", "5 m"],
          label: "the main room"
        },
        {
          preset: "rectangle",
          w: 3,
          h: 2,
          sideLabels: ["3 m", "2 m", "3 m", "2 m"],
          label: "the entry"
        }
      ],
      caption: "Two of the floor's three parts, drawn separately: the main room, 6 m by 5 m, and the entry, 3 m by 2 m. The third part — a semicircular bay of radius 2 m — cannot be drawn by any built kind (see §(c), F-G2); its area is half of a full circle's. The total is not labelled."
    },
  },
];
