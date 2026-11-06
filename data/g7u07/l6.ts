// Lesson G7U07 L6 - transcribed from curriculum/content/G7U07-L6-area-formulas-triangles-parallelograms.md
import type { PracticeItem } from "../u04";
import type { G7U07LessonData } from "./index";

export const G7U07L6_GOAL =
  "I can find areas with A = b x h and A = b x h / 2, using the perpendicular height.";

export const G7U07L6_VOCAB = [
  { term: "Base", def: "the side of a parallelogram or triangle chosen as the reference side (b); any side can serve, if paired with its own height." },
  { term: "Height", def: "the PERPENDICULAR distance from the base to the opposite side or vertex (h). It meets the base at 90°; a slanted side is never the height." },
  { term: "Formula (area)", def: "A = b x h for a parallelogram; A = b x h / 2 for a triangle." },
  { term: "Rearrangement", def: "cutting a piece off a shape and moving it without changing the area, e.g. turning a parallelogram into a rectangle." },
];

export const G7U07L6_TEACHING: G7U07LessonData["teaching"] = {
  workedExample:
    "A parallelogram has base 9 cm and perpendicular height 5 cm (its slanted side is 6 cm). Step 1: Cut the triangle off the left end and slide it to the right end. The shape becomes a rectangle - no paper added or lost, so the area is unchanged. Step 2: The rectangle's length is the parallelogram's base (9 cm) and its width is the parallelogram's perpendicular HEIGHT (5 cm) - not the slanted side, which becomes the cut edge, not a rectangle side. Step 3: A = b x h = 9 x 5 = 45 cm2. Say it plainly: the height is the measurement that survives the rearrangement. The slanted side is a decoy - it is never multiplied.",
  selfExplanation: {
    prompt: "After the rearrangement, the rectangle's width equals the parallelogram's...",
    choices: ["Slanted side", "Perpendicular height"],
    answer: "Perpendicular height",
  },
  paired: "Parallelogram: base 7 cm, height 3 cm, slanted side 4 cm -> A = 7 x 3 = 21 cm2",
  faded:
    "\"Base 12 cm, height 4 cm: A = 12 x ___ = ___ cm2\" -> 4; 48 cm2",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        {
          preset: "parallelogram",
          w: 9,
          h: 5,
          sideLabels: ["b = 9 cm", "6 cm", null, null],
          dashedHeight: { label: "h = 5 cm" },
          cutRegion: "left",
        },
      ],
      caption: "Cut the blue triangle off the left and it slides to the right end: a 9 by 5 rectangle. A = b × h = 45 cm² — the slanted 6 cm is never multiplied.",
    },
    paired: {
      kind: "polygons",
      shapes: [
        {
          preset: "parallelogram",
          w: 7,
          h: 3,
          sideLabels: ["b = 7 cm", "4 cm", null, null],
          dashedHeight: { label: "h = 3 cm" },
          cutRegion: "left",
        },
      ],
      caption: "Cut the blue triangle off the left and it slides to the right end: a 7 by 3 rectangle. A = b × h = 21 cm² — the slanted 4 cm is never multiplied.",
    },
  },
};

export const G7U07L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A parallelogram has base 8 cm, perpendicular height 6 cm, and a slanted side of 7 cm. Find its area.",
    answer: "48 cm2", accept: ["48 cm²", "48", "48 square cm"],
    hints: [
      "Which formula - and which two numbers does it use? The third number is a decoy.",
      "A = b x h uses the base and the PERPENDICULAR height: 8 x 6.",
      "A = 48 cm2.",
    ],
    wrongFeedback:
      "A = b x h uses the base and the PERPENDICULAR height: 8 x 6 = 48 cm2. The 7 cm slanted side is the decoy - it is never multiplied.",
  },
  {
    n: 2, type: "short",
    question: "A triangle has base 8 cm and height 6 cm. Find its area.",
    answer: "24 cm2", accept: ["24 cm²", "24", "24 square cm"],
    hints: [
      "The triangle is half of which related figure?",
      "A = b x h / 2 = 8 x 6 / 2.",
      "48 / 2 = 24 cm2.",
    ],
    wrongFeedback:
      "A triangle is half its matching parallelogram: A = 8 x 6 / 2 = 48 / 2 = 24 cm2. An answer of 48 cm2 has skipped the / 2 - that is the parallelogram's area.",
  },
  {
    n: 3, type: "mc",
    question: "A triangle has base 10 cm and height 4 cm. Its area is:",
    choices: ["40 cm2", "20 cm2", "14 cm2", "80 cm2"], answer: "20 cm2",
    hints: [
      "Compute the matching parallelogram first (b x h), then what?",
      "10 x 4 = 40 is the parallelogram; the triangle is half of it. (14 adds base and height - wrong operation entirely.)",
      "40 / 2 = 20 cm2 - the second choice.",
    ],
    wrongFeedback:
      "Area is a covering counted in unit squares: it comes from MULTIPLYING the two perpendicular measurements, never from adding them. And two copies of the triangle rebuild the parallelogram, so the triangle is half: divide by 2.",
  },
  {
    n: 4, type: "short",
    question: "A triangular sail has base 3 m and height 4 m. How much fabric is in the sail?",
    answer: "6 m2", accept: ["6 m²", "6", "6 square m"],
    hints: [
      "Fabric = area of a triangle. Which formula?",
      "A = 3 x 4 / 2.",
      "12 / 2 = 6 m2.",
    ],
    wrongFeedback:
      "Fabric is the triangle's area: A = 3 x 4 / 2 = 12 / 2 = 6 m2. Multiply base by height, then halve.",
  },
  {
    n: 5, type: "short",
    question: "A parallelogram has base 10 cm, perpendicular height 6 cm, and a slanted side of 7 cm. Find its area.",
    answer: "60 cm2", accept: ["60 cm²", "60", "60 square cm"],
    hints: [
      "Three numbers are given; the formula uses only two. Which one is the decoy?",
      "A = b x h uses base and PERPENDICULAR height: 10 x 6. The 7 cm slanted side is the cut edge - never multiplied.",
      "A = 60 cm2.",
    ],
    wrongFeedback:
      "The height is the PERPENDICULAR distance between the base and the opposite side. The slanted side disappears in the rearrangement - it becomes the cut edge. Multiply base x perpendicular height only.",
  },
  {
    n: 6, type: "mc",
    question: "Why does the triangle area formula divide by 2?",
    choices: [
      "Because two identical triangles join to make a parallelogram with the same base and height",
      "Because the height is always half the base",
      "Because the base is counted twice",
      "Because the base is counted twice in b x h",
    ],
    answer: "Because two identical triangles join to make a parallelogram with the same base and height",
    hints: [
      "Picture a parallelogram cut by a diagonal - what are the two pieces?",
      "Two identical triangles; each must be half the parallelogram's b x h.",
      "The first choice - the / 2 is the halving of the parallelogram.",
    ],
    wrongFeedback:
      "Two identical triangles join along a diagonal to rebuild the parallelogram with the same base and height - so one triangle is exactly half of b x h, and the / 2 is that halving. The base is counted once and the height is a full perpendicular height; neither is halved on its own.",
  },
  {
    n: 7, type: "short",
    question: "A parallelogram-shaped garden plot has base 12 m and height 7 m. Find its area.",
    answer: "84 m2", accept: ["84 m²", "84", "84 square m"],
    hints: [
      "Garden plot -> area, parallelogram formula.",
      "A = 12 x 7.",
      "A = 84 m2.",
    ],
    wrongFeedback:
      "A parallelogram keeps the full b x h: 12 x 7 = 84 m2. No halving - the / 2 belongs to triangles only.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana's problem: \"Find the area of a triangle with base 12 cm and height 5 cm.\" Ana writes: A = 12 x 5 = 60 cm2. Find Ana's mistake and write the correct area.",
    answer:
      "30 cm2 - Ana computed the area of the matching parallelogram and stopped; she forgot the / 2 that makes it a triangle. Correct: A = 12 x 5 / 2 = 30 cm2. Her answer is exactly double the true area.",
    accept: ["30 cm2", "30 cm²", "30"],
    hints: [
      "Ask the development question: two copies of this triangle make what figure, with what area?",
      "The parallelogram is 60 cm2; the triangle is HALF of that figure.",
      "A = 60 / 2 = 30 cm2.",
    ],
    wrongFeedback:
      "You found the area of the whole parallelogram. Two copies of your triangle build exactly that parallelogram, so the triangle is half: divide by 2.",
  },
  {
    n: 9, type: "short",
    question: "A parallelogram has area 48 cm2 and base 8 cm. Find its height.",
    answer: "6 cm", accept: ["6"],
    hints: [
      "A = b x h run backwards - which operation undoes x 8?",
      "h = A / b = 48 / 8.",
      "h = 6 cm. Check: 8 x 6 = 48.",
    ],
    wrongFeedback:
      "Run A = b x h backwards: h = A / b = 48 / 8 = 6 cm. Check: 8 x 6 = 48.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - the two formulas compared",
    question:
      "A parallelogram and a triangle have the same base (6 cm) and the same height (4 cm). Find BOTH areas.",
    answer: "Parallelogram: 24 cm2; Triangle: 12 cm2",
    accept: ["24 cm2 and 12 cm2", "24 cm2; 12 cm2", "Parallelogram 24 cm2, triangle 12 cm2"],
    hints: [
      "Same b and h: compute the parallelogram first.",
      "Parallelogram: 6 x 4 = 24 cm2. The triangle with the same base and height is its half.",
      "24 cm2 and 12 cm2. The pair must always stand in a 2 : 1 ratio - a built-in check.",
    ],
    wrongFeedback:
      "The / 2 belongs to the triangle only - it comes from the diagonal split. A parallelogram keeps the full b x h.",
  },
];
