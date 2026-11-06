// Lesson G4U09 L1 - transcribed from curriculum/content/G4U09-area-angles.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U09L1_GOAL =
  "I can measure the area of a surface by tiling it with equal-sized units that cover it with no gaps and no overlaps - and I can count the units by rows.";

export const G4U09L1_VOCAB = [
  { term: "Area", def: "the amount of surface inside a shape's border; how much space it covers." },
  { term: "Tiling", def: "covering a surface with many copies of the same unit, placed edge to edge." },
  { term: "Gap / overlap", def: "a gap is a bit of surface left uncovered; an overlap is where one unit sits on top of another. A good tiling has neither." },
  { term: "Square centimetre (cm²)", def: "a square with sides 1 cm long; the standard unit for measuring area in this unit. About the size of a fingernail." },
];

export const G4U09L1_TEACHING = {
  workedExample:
    "We tile a book cover with sticky notes. Every note is the same size, they sit edge to edge, and the cover is completely hidden - no gaps, no overlaps. Step 1: Count the rows: there are 4 rows. Step 2: Count the notes in one row: 3 notes. Step 3: The cover is covered by 4 rows of 3 notes: 3 + 3 + 3 + 3 = 12, or 4 x 3 = 12. The area of the cover is 12 sticky notes. Say it plainly: area is a COUNT of units that cover a surface. The unit must be the same size every time, and the covering must be complete.",
  selfExplanation: {
    prompt: "The sticky notes work as an area unit because...",
    choices: [
      "They are all the same size and cover the book with no gaps or overlaps",
      "They are the same shape as the book cover",
    ],
    answer: "They are all the same size and cover the book with no gaps or overlaps",
  },
  paired: "A placemat is tiled with square tiles: 3 rows of 5 tiles. Area? -> 15 tiles (3 x 5)",
  faded:
    "\"A tray is tiled in 6 rows of 4 unit squares: 4 + 4 + 4 + 4 + 4 + 4 = ___ unit squares, so the area is ___ unit squares\" -> 24; 24",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "grid", rows: 4, cols: 3, cell: "tile",
      caption: "4 rows of 3 sticky notes cover the book with no gaps and no overlaps: 4 × 3 = 12 notes.",
    } satisfies VisualSpec,
    paired: {
      kind: "array",
      layout: "grid", rows: 3, cols: 5, cell: "tile",
      caption: "Count by rows: 3 rows of 5 tiles — the placemat's area is 15 tiles.",
    } satisfies VisualSpec,
  },
};

export const G4U09L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A rectangle drawn on grid paper is covered by unit squares in 4 rows, with 6 squares in each row. How many unit squares cover the rectangle?",
    answer: "24 unit squares", accept: ["24"],
    visual: {
      kind: "array",
      layout: "grid", rows: 4, cols: 6, cell: "tile",
      caption: "The rectangle is covered by 4 rows of 6 unit squares — count the tiles to count the area.",
    },
    hints: [
      "How many rows, and how many squares in each row?",
      "Add by rows: 6 + 6 + 6 + 6 - or see it as 4 rows of 6.",
      "Multiply rows x squares in a row: 4 x 6 - now finish it.",
    ],
    wrongFeedback:
      "Area is a count of covering squares: 4 rows of 6 squares is 4 x 6 = 24 unit squares. Counting row by row gives the same total.",
  },
  {
    n: 2, type: "short",
    question: "A mat is tiled with square tiles in 5 rows of 3 tiles. What is the area of the mat, in tiles?",
    answer: "15 tiles", accept: ["15"],
    visual: {
      kind: "array",
      layout: "grid", rows: 5, cols: 3, cell: "tile",
      caption: "5 rows, 3 tiles in each row: the mat is covered by 15 tiles.",
    },
    hints: [
      "The unit here is one tile. How many rows of how many?",
      "Picture 5 rows, each with 3 tiles.",
      "Compute 5 x 3 - the count of tiles is the area.",
    ],
    wrongFeedback:
      "Count tiles by rows: 5 rows of 3 tiles is 5 x 3 = 15 tiles. The count of tiles IS the area.",
  },
  {
    n: 3, type: "mc",
    question: "Which unit can tile a floor with NO gaps and NO overlaps?",
    choices: ["Round plates", "Square tiles", "Round coins", "Balls"], answer: "Square tiles",
    hints: [
      "Which shape's edges fit together with nothing left over?",
      "Round shapes always leave curved gaps between them.",
      "Squares meet edge to edge - pick the shape that fits edge to edge.",
    ],
    wrongFeedback:
      "Round units cannot tile: circles always leave curved gaps between them, so part of the floor would never be counted. Squares meet edge to edge with nothing left over.",
  },
  {
    n: 4, type: "short",
    question: "A garden bed is covered with square paving stones in 7 rows of 4 stones. How many stones cover the bed?",
    answer: "28 stones", accept: ["28"],
    visual: {
      kind: "array",
      layout: "grid", rows: 7, cols: 4, cell: "tile",
      caption: "7 rows of 4 paving stones, edge to edge with nothing showing between them.",
    },
    hints: [
      "Area here is counted in stones. What are the rows and the row size?",
      "7 rows, 4 stones in each row.",
      "Multiply 7 x 4 to get the count of stones.",
    ],
    wrongFeedback:
      "Count stones by rows: 7 rows of 4 stones is 7 x 4 = 28 stones.",
  },
  {
    n: 5, type: "short",
    question: "A card is covered by a grid of square centimetres: 7 columns and 2 rows of cm squares. What is the area of the card?",
    answer: "14 cm²", accept: ["14 cm2", "14"],
    visual: {
      kind: "array",
      layout: "grid", rows: 2, cols: 7, cell: "tile",
      caption: "7 centimetre squares across and 2 rows down: 7 + 7 squares cover the card.",
    },
    hints: [
      "Columns and rows - which two numbers describe the grid?",
      "7 cm squares across, 2 rows down: 7 + 7 by rows.",
      "7 x 2 gives the count of cm squares - that count, in cm², is the area.",
    ],
    wrongFeedback:
      "The grid is 7 squares across and 2 rows down: 7 x 2 = 14 cm squares, so the area is 14 cm². Columns and rows both count - multiply them, do not add them.",
  },
  {
    n: 6, type: "short",
    question: "A rectangle is tiled with unit squares in 3 equal rows. There are 18 unit squares in total. How many squares are in each row?",
    answer: "6 squares", accept: ["6"],
    visual: {
      kind: "array",
      layout: "grid", rows: 3, cols: 6, cell: "tile",
      caption: "18 unit squares in 3 equal rows — count one row to find how the total was shared.",
    },
    hints: [
      "This is the rows problem run backwards: total / rows = squares per row.",
      "Share 18 equally into 3 rows.",
      "Compute 18 / 3 to find the size of each row.",
    ],
    wrongFeedback:
      "Run the rows problem backwards: 18 squares shared equally into 3 rows is 18 / 3 = 6 squares in each row.",
  },
  {
    n: 7, type: "short",
    question: "A picture is tiled with square photos in 2 rows of 8 photos. What is the area of the picture, in photos?",
    answer: "16 photos", accept: ["16"],
    visual: {
      kind: "array",
      layout: "grid", rows: 2, cols: 8, cell: "tile",
      caption: "2 rows of 8 square photos: the picture's area is counted in photos.",
    },
    hints: [
      "The photo is the unit. Rows? Photos per row?",
      "2 rows of 8.",
      "Multiply 2 x 8 for the total count of photo-units.",
    ],
    wrongFeedback:
      "Area counted in photo-units is a row count: 2 rows of 8 photos is 2 x 8 = 16 photos.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Leo tiles a tray with round coasters. He counts 10 coasters and says: \"The area of the tray is exactly 10 coasters.\" Why is Leo wrong?",
    choices: ["Round coasters leave gaps, so part of the tray is never counted", "Circles are too big to measure area with", "Leo should have counted each coaster twice"], answer: "Round coasters leave gaps, so part of the tray is never counted",
    hints: [
      "Can circles sit edge to edge with nothing showing between them?",
      "Picture three circles side by side: curved spaces show through. Those spaces belong to the tray.",
      "The mistake is about the uncovered spaces between the units - name them and say why they break the count.",
    ],
    wrongFeedback:
      "Circles leave gaps. The gaps are part of the area, so a count of circles misses some of the surface. Choose units that fit edge to edge.",
  },
  {
    n: 9, type: "mc",
    question: "Which sentence about tiling is TRUE?",
    choices: ["Units can overlap a little bit; it does not change the count.", "Units must be equal-sized and cover the surface with no gaps and no overlaps.", "Any shape of unit measures area exactly.", "Using bigger units makes the area of a surface bigger."], answer: "Units must be equal-sized and cover the surface with no gaps and no overlaps.",
    hints: [
      "Think about what went wrong with Leo's coasters - gaps and overlaps.",
      "A true tiling needs equal units and complete coverage.",
      "Only one choice mentions equal units, no gaps AND no overlaps - find it.",
    ],
    wrongFeedback:
      "A true tiling needs all three conditions at once: equal-sized units, no gaps, no overlaps. Overlapping units get counted twice, and gaps never get counted at all.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question:
      "The same rectangle is tiled twice. With big unit squares, 6 squares cover it. With small unit squares, 24 squares cover it. Did the area of the rectangle change?",
    choices: ["Yes - 24 is bigger, so the area grew", "No - the rectangle stayed the same; smaller units just give a bigger count", "Yes - the small squares added more area"], answer: "No - the rectangle stayed the same; smaller units just give a bigger count",
    hints: [
      "Did anyone add or remove any of the rectangle itself?",
      "The surface stayed identical; the counting unit got smaller.",
      "A count goes up when units get smaller, even though the surface is unchanged - decide whether the AREA changed or only the count.",
    ],
    wrongFeedback:
      "The rectangle itself never changed - only the counting unit did. Smaller units fit more times into the same surface, so the count grows while the area stays the same.",
  },
];
