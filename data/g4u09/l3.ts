// Lesson G4U09 L3 - transcribed from curriculum/content/G4U09-area-angles.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U09L3_GOAL =
  "I can estimate an area by picturing how many square centimetres (about a fingernail each) fit on it - and I know that cutting a shape into pieces and rearranging them does NOT change its area.";

export const G4U09L3_VOCAB = [
  { term: "Referent", def: "a familiar object you picture to stand for a unit. For 1 cm², the referent is about the size of a fingernail." },
  { term: "Estimate", def: "a sensible close answer found without exact measuring, on purpose." },
  { term: "Rearrange", def: "to cut a shape into pieces and put the same pieces back together in a new arrangement." },
  { term: "Partial unit", def: "a part of a unit square (like a half square) that a curved or slanted edge covers; partial units can be combined to make whole units." },
];

export const G4U09L3_TEACHING = {
  workedExample:
    "Estimate the area of a birthday card without a ruler or grid. Step 1: Picture the referent: 1 cm² is about a fingernail. Step 2: Picture fingernail squares along the card's width: about 10 fit across. Down its length: about 15 fit. Step 3: Estimate: about 10 x 15 = 150 cm². (An estimate is allowed to be close, not exact - that's its job.) Say it plainly: estimating area = picturing the referent unit tiled over the surface, counting how many fit across and down, then multiplying like a rectangle.",
  selfExplanation: {
    prompt: "An estimate of area is useful because...",
    choices: [
      "It gives a sensible close answer when exact measuring isn't needed or isn't possible",
      "Estimates are always the exact answer",
    ],
    answer: "It gives a sensible close answer when exact measuring isn't needed or isn't possible",
  },
  paired: "A book cover fits about 12 fingernail squares across and about 18 down. Estimate its area. -> about 216 cm² (12 x 18 = 216; accept 180-250)",
  faded:
    "\"A mat fits about 8 cm squares across and 5 down: estimate = 8 x ___ = about ___ cm²\" -> 5; 40 cm²",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 2, h: 3, sideLabels: ["about 10 cm", "about 15 cm", "about 10 cm", "about 15 cm"], areaLabel: "about 150 cm²", label: "birthday card" }],
      caption: "Picture fingernail squares tiled over the card: about 10 across and about 15 down — about 150 cm².",
    } satisfies VisualSpec,
    paired: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 2, h: 3, sideLabels: ["about 12 cm", "about 18 cm", "about 12 cm", "about 18 cm"], areaLabel: "about 216 cm²", label: "book cover" }],
      caption: "About 12 referent squares across and about 18 down: the estimate is 12 × 18, about 216 cm².",
    } satisfies VisualSpec,
  },
};

export const G4U09L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "About how big is 1 square centimetre (1 cm²)?",
    choices: ["The size of a classroom door", "About the size of a fingernail", "The size of a dinner plate", "The size of a bed"], answer: "About the size of a fingernail",
    hints: [
      "A centimetre is a short length - picture 1 cm on a ruler.",
      "A square with 1 cm sides is tiny; which choice is tiny?",
      "The referent for cm² is fingertip-sized - choose the smallest familiar object listed.",
    ],
    wrongFeedback:
      "1 cm² is the little square with 1 cm sides - about fingernail size. Doors, plates and beds are all far bigger than one centimetre square.",
  },
  {
    n: 2, type: "short",
    question: "A rectangle of paper 6 cm by 4 cm is cut into pieces, and the pieces are rearranged into a brand-new shape. What is the area of the new shape?",
    answer: "24 cm²", accept: ["24 cm2", "24"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 6, h: 4, sideLabels: ["6 cm", "4 cm", "6 cm", "4 cm"], areaLabel: "24 cm²", label: "the paper, before cutting" }],
      caption: "Cutting adds nothing and removes nothing: the rearranged shape is made of exactly this 24 cm² of paper.",
    },
    hints: [
      "First, what was the area before cutting?",
      "Cutting and moving pieces adds nothing and removes nothing.",
      "Compute the original rectangle's area, 6 x 4 - the new shape keeps that area.",
    ],
    wrongFeedback:
      "Cutting and rearranging adds no paper and removes none: the new shape's area is the original rectangle's, 6 x 4 = 24 cm².",
  },
  {
    n: 3, type: "short",
    question: "A postcard is about 12 cm wide and 9 cm long. Estimate its area by picturing cm squares across and down.",
    answer: "About 108 cm²", accept: ["108 cm²", "108 cm2", "108"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 4, h: 3, sideLabels: ["about 12 cm", "about 9 cm", "about 12 cm", "about 9 cm"], areaLabel: "?", label: "postcard" }],
      caption: "Estimate like a rectangle: picture the centimetre squares across, then down, and multiply the two counts.",
    },
    hints: [
      "Estimating with a referent still uses the rectangle idea - what gets multiplied?",
      "Picture about 12 fingernail squares across and about 9 down.",
      "Multiply the across-count by the down-count: 12 x 9 - land near that value.",
    ],
    wrongFeedback:
      "Estimating still multiplies across by down: about 12 across and about 9 down gives about 12 x 9 = 108 cm². An estimate is allowed to be close, not exact.",
  },
  {
    n: 4, type: "short",
    question: "A shape is made from 12 cm squares stuck together. Four of the squares are moved to make the shape longer and thinner. What is the area of the shape now?",
    answer: "12 cm²", accept: ["12 cm2", "12"],
    visual: {
      kind: "array",
      layout: "grid", rows: 3, cols: 4, cell: "tile",
      caption: "12 centimetre squares, all still there after four of them are moved — moving squares never changes the count.",
    },
    hints: [
      "Were any squares added or taken away?",
      "Moving squares rearranges them; the count of squares is untouched.",
      "The area is still the count of the same squares - state it in cm².",
    ],
    wrongFeedback:
      "Moving squares never changes how many squares there are: 12 squares is 12 cm², however long and thin the shape is stretched.",
  },
  {
    n: 5, type: "mc",
    question: "A strip of paper is 10 cm by 2 cm (area 20 cm²). It is cut and rearranged into a 5 cm by 4 cm rectangle. What is the area of the new rectangle?",
    choices: ["10 cm²", "20 cm²", "40 cm²", "9 cm²"], answer: "20 cm²",
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 10, h: 2, sideLabels: ["10 cm", "2 cm", "10 cm", "2 cm"], areaLabel: "20 cm²", label: "the strip" }, { preset: "rectangle", w: 5, h: 4, sideLabels: ["5 cm", "4 cm", "5 cm", "4 cm"], areaLabel: "20 cm²", label: "rearranged" }], sharedScale: true,
      caption: "Same paper, two arrangements, drawn to the same scale: 10 × 2 and 5 × 4 both cover 20 cm².",
    },
    hints: [
      "Rearrangement question: did the amount of paper change?",
      "Check: 5 x 4 for the new rectangle - compare with the old area.",
      "Both computations give the same number - pick the choice equal to the original area.",
    ],
    wrongFeedback:
      "The paper never changed: 5 x 4 = 20 cm², exactly the strip's original area. Rearranging pieces preserves area.",
  },
  {
    n: 6, type: "short",
    question: "The top of your hand is about 8 cm across and about 10 cm from wrist to fingertips. Estimate the area of the top of your hand.",
    answer: "About 80 cm²", accept: ["80 cm²", "80 cm2", "80"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 4, h: 5, sideLabels: ["about 8 cm", "about 10 cm", "about 8 cm", "about 10 cm"], areaLabel: "?", label: "top of your hand" }],
      caption: "About 8 fingernail squares across your hand and about 10 down — the estimate is those two counts multiplied.",
    },
    hints: [
      "Picture fingernail squares across your hand, then down.",
      "About 8 across, about 10 down - a rectangle estimate.",
      "Multiply 8 x 10 and say \"about\" - that is the estimate.",
    ],
    wrongFeedback:
      "Picture the referent squares: about 8 across and about 10 down, so about 8 x 10 = 80 cm². An estimate says 'about' on purpose.",
  },
  {
    n: 7, type: "short",
    question: "A leaf shape drawn on a cm grid covers 10 whole cm squares and 6 half squares. Estimate the area of the leaf.",
    answer: "About 13 cm²", accept: ["13 cm²", "13 cm2", "13"],
    hints: [
      "What do you do with half squares before counting them?",
      "Two halves make one whole square; count the halves in pairs.",
      "Combine: whole squares + (6 / 2) - add the two parts.",
    ],
    wrongFeedback:
      "Pair the halves first: 6 half squares make 3 whole squares. 10 whole + 3 combined = about 13 cm².",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar cuts a card with area 12 cm² into pieces and rearranges them into a longer shape. He says: \"My new shape has a bigger area, because it is longer.\" Find Omar's mistake.",
    answer: "The area is still 12 cm² - length is not area",
    accept: ["Length is not area. Omar used the same pieces - nothing was added and nothing was removed - so the area is still 12 cm². A rearranged shape can look longer or bigger while covering exactly the same amount of surface.", "Still 12 cm²"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 4, h: 3, areaLabel: "12 cm²", label: "Omar's card — the same pieces" }],
      caption: "Longer is a direction, not an amount: the rearranged shape is still made of the same 12 cm² of card.",
    },
    hints: [
      "Ask the conservation question: did the amount of card change when he cut and moved it?",
      "Longer describes one direction only; area counts all the squares in the pieces.",
      "The mistake confuses how a shape LOOKS with how much paper there IS - state the true area.",
    ],
    wrongFeedback:
      "Length is one direction. Area counts ALL the unit squares in the pieces. Cutting and rearranging the same pieces cannot make more paper.",
  },
  {
    n: 9, type: "mc",
    question: "To estimate the area of a photo, the best first step is:",
    choices: ["Guess a very big number", "Picture how many cm squares (fingernail-size) fit across and down the photo", "Add the lengths of the photo's edges", "Weigh the photo"], answer: "Picture how many cm squares (fingernail-size) fit across and down the photo",
    hints: [
      "Estimation uses a referent - which choice uses one?",
      "Adding edges measures around, not the covering (and C repeats Nia's L2 mistake).",
      "The referent method pictures unit squares across x down - find that choice.",
    ],
    wrongFeedback:
      "Estimation starts from a referent: picture cm squares across and down the photo, then multiply. Adding the edges measures around the photo, not the surface it covers.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A rectangle of fabric 9 cm by 4 cm is cut into pieces, and the pieces are sewn back together to make a star design in a First Nations, Métis, and Inuit design tradition of rearranging pieces into patterns. What is the total area of fabric in the finished design?",
    answer: "36 cm²", accept: ["36 cm2", "36"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 9, h: 4, sideLabels: ["9 cm", "4 cm", "9 cm", "4 cm"], areaLabel: "?", label: "the fabric, before cutting" }],
      caption: "Sewing the pieces into a new design cannot change how much fabric there is: the design's area is this rectangle's area.",
    },
    hints: [
      "Two facts in one: find the fabric's area, then ask whether sewing pieces into a pattern changes it.",
      "The fabric started as a rectangle: side x side. Rearranging the pieces cannot change the total amount.",
      "Compute 9 x 4 - that total is the design's fabric area, unchanged.",
    ],
    wrongFeedback:
      "Cutting and sewing the same pieces adds no fabric and removes none. The design's area is the rectangle you started with: 9 x 4 = 36 cm².",
  },
];
