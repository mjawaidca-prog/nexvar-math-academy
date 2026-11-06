// Lesson T3U04 L1 - transcribed from curriculum/content/T3U04-area-surface-area.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U04L1_GOAL =
  "I can name a referent for common area units (cm², m², in², ft², yd²), choose the right unit for a job, and estimate the area of regular and irregular shapes by counting squares on a grid - full squares whole, partial squares paired.";

export const T3U04L1_VOCAB = [
  { term: "Area", def: "the amount of surface a shape covers, measured in SQUARE units: how many unit squares fit inside it. Area answers wear squared units (cm², m², ft²)." },
  { term: "Square unit", def: "the tile that does the measuring: a 1 cm x 1 cm square is 1 cm². Change the tile and the count changes - the surface does not." },
  { term: "Referent (for area)", def: "a familiar surface of known area: a thumbnail ≈ 1 cm², a floor tile ≈ 1 ft², a card-table top ≈ 1 m²." },
  { term: "Irregular shape", def: "a shape with no area formula (a leaf, a footprint, a pond outline). Its area is found by estimation - usually on a grid." },
];

export const T3U04L1_TEACHING = {
  workedExample:
    "Two jobs: report the area of (a) a postage stamp and (b) a soccer field. Which units? Step 1: Match the unit to the surface. The stamp is a few centimetres across - the cm² tile is the right size: ≈ 25 cm². The field is about 100 m long - the m² tile: ≈ 7000 m². Step 2: The rule: choose the unit so the number lands in a comfortable range (roughly 1 to 10,000). \"0.0025 m²\" for the stamp and \"70,000,000 cm²\" for the field are both correct and both useless. Referents that anchor the choices: thumbnail ≈ 1 cm², sheet of paper ≈ 600 cm², bath towel ≈ 1 yd², card-table top ≈ 1 m², floor tile (12 in x 12 in) = 1 ft².",
  selfExplanation: {
    prompt: "The area of a sheet of paper is best reported in:",
    choices: ["cm²", "m²", "km²"],
    answer: "cm²",
  },
  paired: "Estimate the area of a door using a referent. -> ≈ 2 m² (a door is about 2 m tall and 1 m wide; accept 1.5-2.2 m² with the reasoning stated).",
  faded:
    "\"A floor tile measures 1 ft by 1 ft, so its area is ___ ft². In inches the same tile is 12 in by 12 in, so its area is ___ in².\" -> 1; 144",
  visuals: {
    paired: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 1,
          h: 2,
          sideLabels: ["≈ 1 m", "≈ 2 m", "≈ 1 m", "≈ 2 m"],
          label: "a door",
          areaLabel: "≈ 2 m²"
        }
      ],
      caption: "The paired estimate, drawn: a door is about 1 m wide and about 2 m tall, so its area is about 2 m². (Any estimate from 1.5 to 2.2 m², with the reasoning stated, is accepted."
    } satisfies VisualSpec,
  },
};

export const T3U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which is the best referent for an area of 1 cm²?",
    choices: ["Your thumbnail", "Your palm", "A sheet of paper", "A bath towel"], answer: "Your thumbnail",
    hints: [
      "Which option is itself about a centimetre across in both directions?",
      "The referent must match the unit's size - think of the smallest surface on the list.",
      "Eliminate by size: palm ≈ 100 cm², paper ≈ 600 cm², towel ≈ 10,000 cm². The cm²-sized one remains.",
    ],
    wrongFeedback:
      "Too big - a palm is about 100 cm², a sheet about 600. A referent must be the SIZE of the unit: the thumbnail is the cm²-sized surface.",
  },
  {
    n: 2, type: "short",
    question: "State the best unit for the job: the area of a tablet screen. Choose from cm², m², km².",
    answer: "cm2", accept: ["cm²", "cm2 - the screen is centimetres across; the count lands in the hundreds"],
    hints: [
      "How big is a tablet screen, roughly - centimetres across or metres across?",
      "The right unit makes the count land between about 1 and 10,000.",
      "A screen about 25 cm x 18 cm gives a count in the hundreds - which unit counts a surface like that?",
    ],
    wrongFeedback:
      "The value would be about 0.06 m² - correct and unusable. Pick the unit that makes the number readable.",
  },
  {
    n: 3, type: "short",
    question: "A shape on a centimetre grid covers 18 full squares and 6 partial squares (about half each). Estimate its area.",
    answer: "≈ 21 cm2", accept: ["About 21 cm2", "21 cm²", "20 cm2", "22 cm2"],
    hints: [
      "Two kinds of squares are on the grid - how is each kind counted?",
      "Full squares whole; partials pair into wholes: 6 halves ≈ 3.",
      "Set it up: 18 + (6 / 2) = ? cm².",
    ],
    wrongFeedback:
      "You counted every partial as a FULL square. Six halves contribute about 3, not 6.",
  },
  {
    n: 4, type: "short",
    question: "A footprint outline on an imperial grid (each square 1 in²) covers 9 full squares and 4 partial squares (about half each). Estimate the area of the footprint.",
    answer: "≈ 11 in2", accept: ["About 11 in2", "11 in²", "10 in2", "12 in2"],
    hints: [
      "Same method as the grid shape in the last item - what changes here?",
      "Only the tile's unit changes (in²); partials still pair.",
      "Set it up: 9 + (4 / 2) = ? in².",
    ],
    wrongFeedback:
      "Same trap as the last item: partials pair up. 4 halves ≈ 2 full squares.",
  },
  {
    n: 5, type: "mc",
    question: "A rug is described as \"a 3-foot square.\" What is its area?",
    choices: ["3 ft²", "6 ft²", "9 ft²", "12 ft²"], answer: "9 ft²",
    hints: [
      "'A 3-foot square' describes a SHAPE or an AMOUNT of area?",
      "It names the side length of a square rug. Area = side x side.",
      "Set it up: 3 ft x 3 ft = ? ft² - and compare with option A, which is what '3 square feet' would mean.",
    ],
    wrongFeedback:
      "That is the classic trap, named in the curriculum itself: '3 square feet' is an area of 3 ft², but 'a 3-foot square' is a SHAPE, 3 ft by 3 ft - its area is 9 ft².",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["3 ft", "3 ft", "3 ft", "3 ft"],
          label: "the rug: a 3-foot square",
          areaLabel: "?"
        }
      ],
      caption: "The rug's shape: a square, 3 ft on every side. Its area — the ? — is side times side. Compute it, then match it to a choice; 'a 3-foot square' names this shape, not an area of 3 ft²."
    },
  },
  {
    n: 6, type: "short",
    question: "Estimate the area of a garden 4.8 m long and 3.1 m wide by first rounding each side to the nearest whole metre.",
    answer: "≈ 15 m2", accept: ["About 15 m2", "15 m²"],
    hints: [
      "Estimation works on rounded numbers - round 4.8 and 3.1 first.",
      "Round each to the nearest whole metre, then multiply the rounded pair.",
      "Set it up: 5 x 3 = ? m².",
    ],
    wrongFeedback:
      "Do not multiply the unrounded sides first: round 4.8 to 5 and 3.1 to 3, then 5 x 3 = 15 m2. (The exact product, 4.8 x 3.1 = 14.88 m2, is a different job - exact calculation, not estimation.)",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 4.8,
          h: 3.1,
          sideLabels: ["4.8 m", "3.1 m", "4.8 m", "3.1 m"],
          label: "the garden",
          areaLabel: "?"
        }
      ],
      caption: "The garden, with its true sides labelled: 4.8 m by 3.1 m. The estimate — the ? — rounds each side to the nearest whole metre first, then multiplies."
    },
  },
  {
    n: 7, type: "short",
    question: "A leaf on a centimetre grid covers 12 full squares and 8 partial squares (about half each). Estimate the leaf's area.",
    answer: "≈ 16 cm2", accept: ["About 16 cm2", "16 cm²", "15 cm2", "17 cm2"],
    hints: [
      "Count the two kinds of squares separately. What do 8 halves make?",
      "Partials pair: 8 / 2 full squares' worth.",
      "Set it up: 12 + ? = ? cm².",
    ],
    wrongFeedback:
      "Partials counted whole again. Pair them: 8 halves ≈ 4.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "\"A tile is a 2-foot square. Its area is 2 square feet.\" Find the error and state the correct area.",
    answer: "4 ft2",
    accept: ["4 ft2", "4 ft²", "The side length was reported AS the area. A 2-foot square is 2 ft x 2 ft = 4 ft2."],
    hints: [
      "What does '2-foot square' actually give you - an area, or a side length?",
      "If 2 ft is the SIDE, the area still has to be computed: side x side.",
      "Set it up: 2 ft x 2 ft = ? ft² - then state, in words, what the original claim confused.",
    ],
    wrongFeedback:
      "Area is length TIMES width - a square multiplies its side by itself. '2-foot square' names the side; 'square feet' names the product. They are never the same number (except for the 1 x 1 tile).",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "square",
          sideLabels: ["2 ft", "2 ft", "2 ft", "2 ft"],
          label: "the tile: a 2-foot square",
          areaLabel: "?"
        }
      ],
      caption: "The tile's shape: a square, 2 ft on every side. 'A 2-foot square' gives the side length — the area, the ?, still has to be computed as side times side. The claim being judged called the side length itself the area."
    },
  },
  {
    n: 9, type: "short",
    question: "Estimate the area of a classroom floor. The room measures about 9 m by 7 m (paced off with the 1 m referent).",
    answer: "≈ 63 m2", accept: ["About 63 m2", "63 m²", "55 m2", "70 m2"],
    hints: [
      "An area estimate needs two estimated lengths. Which two does a floor have?",
      "Length x width, both estimated with the pace referent.",
      "Set it up: 9 x 7 = ? m², and write the chain beside it.",
    ],
    wrongFeedback:
      "An area estimate must show its chain: estimated length x estimated width. A bare 63 could be a guess; 9 m (paced) x 7 m (paced) is an estimate.",
    visual: {
      kind: "polygons",
      shapes: [
        {
          preset: "rectangle",
          w: 9,
          h: 7,
          sideLabels: ["≈ 9 m", "≈ 7 m", "≈ 9 m", "≈ 7 m"],
          label: "the classroom floor, paced off",
          areaLabel: "?"
        }
      ],
      caption: "The classroom floor, with its paced-off sides labelled: about 9 m by about 7 m. The estimated area — the ? — is estimated length times estimated width; an estimate shows its chain."
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "An irregular patio outline on a metre grid covers 26 full squares and 12 partial squares. Using the pair-the-partials method, estimate the patio's area.",
    answer: "≈ 32 m2",
    accept: ["About 32 m2 (26 + 12 / 2 = 26 + 6; full squares count whole, partials pair into whole squares)", "32 m²", "30 m2", "34 m2"],
    hints: [
      "State the method first: how are full squares counted, and how are partials counted?",
      "12 partials pair into 6 whole squares' worth.",
      "Set it up: 26 + (12 / 2) = ? m², with the method sentence attached.",
    ],
    wrongFeedback:
      "Every partial counted whole inflates the area by 6 m² - on a patio order, that is real money in pavers. Pair the partials first.",
  },
];
