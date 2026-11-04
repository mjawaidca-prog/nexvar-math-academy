// Lesson G4U09 L1 - transcribed from curriculum/content/G4U09-area-angles.md
import type { PracticeItem } from "../u04";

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
      "They are colourful",
    ],
    answer: "They are all the same size and cover the book with no gaps or overlaps",
  },
  paired: "A placemat is tiled with square tiles: 3 rows of 5 tiles. Area? -> 15 tiles (3 x 5)",
  faded:
    "\"A tray is tiled in 6 rows of 4 unit squares: 4 + 4 + 4 + 4 + 4 + 4 = ___ unit squares, so the area is ___ unit squares\" -> 24; 24",
};

export const G4U09L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A rectangle drawn on grid paper is covered by unit squares in 4 rows, with 6 squares in each row. How many unit squares cover the rectangle?",
    answer: "24 unit squares", accept: ["24"],
    hints: [
      "How many rows, and how many squares in each row?",
      "Add by rows: 6 + 6 + 6 + 6 - or see it as 4 rows of 6.",
      "Multiply rows x squares in a row: 4 x 6 - now finish it.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A mat is tiled with square tiles in 3 rows of 5 tiles. What is the area of the mat, in tiles?",
    answer: "15 tiles", accept: ["15"],
    hints: [
      "The unit here is one tile. How many rows of how many?",
      "Picture 3 rows, each with 5 tiles.",
      "Compute 3 x 5 - the count of tiles is the area.",
    ],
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
  },
  {
    n: 4, type: "short",
    question: "A garden bed is covered with square paving stones in 6 rows of 4 stones. How many stones cover the bed?",
    answer: "24 stones", accept: ["24"],
    hints: [
      "Area here is counted in stones. What are the rows and the row size?",
      "6 rows, 4 stones in each row.",
      "Multiply 6 x 4 to get the count of stones.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A card is covered by a grid of square centimetres: 7 columns and 2 rows of cm squares. What is the area of the card?",
    answer: "14 cm²", accept: ["14 cm2", "14"],
    hints: [
      "Columns and rows - which two numbers describe the grid?",
      "7 cm squares across, 2 rows down: 7 + 7 by rows.",
      "7 x 2 gives the count of cm squares - that count, in cm², is the area.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A rectangle is tiled with unit squares in 3 equal rows. There are 18 unit squares in total. How many squares are in each row?",
    answer: "6 squares", accept: ["6"],
    hints: [
      "This is the rows problem run backwards: total / rows = squares per row.",
      "Share 18 equally into 3 rows.",
      "Compute 18 / 3 to find the size of each row.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A picture is tiled with square photos in 2 rows of 8 photos. What is the area of the picture, in photos?",
    answer: "16 photos", accept: ["16"],
    hints: [
      "The photo is the unit. Rows? Photos per row?",
      "2 rows of 8.",
      "Multiply 2 x 8 for the total count of photo-units.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo tiles a tray with round coasters. He counts 10 coasters and says: \"The area of the tray is exactly 10 coasters.\" Find Leo's mistake.",
    answer: "Round coasters leave gaps, so 10 coasters is not an exact measure of the area",
    accept: ["Round coasters cannot tile - they leave gaps of uncovered tray between them. The gaps are part of the tray's area but were never counted, so 10 coasters is not an exact measure of the area. Tiling units must cover the surface completely, with no gaps and no overlaps.", "The gaps between the coasters were never counted"],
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
      "Think about what went wrong in Chunk B - gaps and overlaps.",
      "A true tiling needs equal units and complete coverage.",
      "Only one choice mentions equal units, no gaps AND no overlaps - find it.",
    ],
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question:
      "The same rectangle is tiled twice. With big unit squares, 6 squares cover it. With small unit squares, 24 squares cover it. Did the area of the rectangle change?",
    choices: ["Yes - 24 is bigger, so the area grew.", "No - the rectangle is the same; only the size of the unit changed. Smaller units give a bigger count."], answer: "No - the rectangle is the same; only the size of the unit changed. Smaller units give a bigger count.",
    hints: [
      "Did anyone add or remove any of the rectangle itself?",
      "The surface stayed identical; the counting unit got smaller.",
      "A count goes up when units get smaller, even though the surface is unchanged - decide whether the AREA changed or only the count.",
    ],
  },
];
