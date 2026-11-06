// Lesson G2U08 L3 - transcribed from curriculum/content/G2U08-measuring-length.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U08L3_GOAL =
  "I can measure in centimetres and read a ruler from the 0 mark.";

export const G2U08L3_VOCAB = [
  { term: "Centimetre (cm)", def: "a standard unit of length. A centimetre is the same size everywhere, for everyone." },
  { term: "Standard unit", def: "a unit that is the same size for all people, so everyone gets the same measure." },
  { term: "Ruler", def: "a tool marked in centimetres, used to measure length." },
  { term: "Mark", def: "one of the numbered lines on a ruler. The mark at the end of an object tells its length in centimetres." },
];

export const G2U08L3_TEACHING = {
  workedExample:
    "Sara measures her crayon with centimetre cubes. Each cube is exactly 1 centimetre long. Step 1: She tiles the cubes end to end along the crayon, no gaps, no overlaps. Step 2: She counts the cubes at the other end: 9 cubes. Step 3: She says the measure both ways: the crayon is 9 cubes long, and the crayon is 9 centimetres (9 cm) long. Say it plainly: a centimetre is a unit like a clip - but its size never changes. It is the same size in every classroom, in every town.",
  selfExplanation: {
    prompt: "Why can two students in different towns both say the crayon is 9 cm?",
    choices: [
      "Each town has its own centimetre size",
      "A centimetre is a standard unit - the same size for everyone",
      "A centimetre is bigger in a big town",
    ],
    answer: "A centimetre is a standard unit - the same size for everyone",
  },
  paired: "Tom tiles a sticker with centimetre cubes. He counts 5 cubes. How long is the sticker? -> 5 cm",
  faded:
    "\"A worm is tiled with centimetre cubes. It takes 7 cubes. The worm is ___ cm long.\" -> 7",
  visuals: {
    workedExample: { kind: "numberLine", min: 0, max: 10, step: 1, points: [{ value: 9, label: "crayon ends here — 9 cm", tone: "a" }], caption: "Centimetre cubes tiled from 0: the crayon ends at the 9 mark. The crayon is 9 cubes long — and 9 centimetres (9 cm) long." } satisfies VisualSpec,
    paired: { kind: "numberLine", min: 0, max: 7, step: 1, points: [{ value: 5, label: "sticker ends here — 5 cm", tone: "a" }], caption: "5 cubes from 0: the sticker is 5 cm long." } satisfies VisualSpec,
  },
};

export const G2U08L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A sticker is tiled with centimetre cubes, end to end. It takes 4 cubes. How many centimetres long is the sticker?",
    answer: "4 cm", accept: ["4"],
    hints: [
      "How long is each centimetre cube?",
      "Each cube is 1 cm, tiled end to end.",
      "The number of cubes and the number of centimetres are the same.",
    ],
    wrongFeedback:
      "Each cube is exactly 1 cm, so the count of cubes is the length in centimetres.",
  },
  {
    n: 2, type: "short",
    question: "A ribbon starts at 0 on a ruler. It ends at the 12 mark. How long is the ribbon?",
    answer: "12 cm", accept: ["12"],
    visual: { kind: "numberLine", min: 0, max: 14, step: 1, points: [{ value: 12, label: "ribbon ends here — 12 cm", tone: "a" }], caption: "The ribbon starts at 0 and ends at the 12 mark: 12 cm." },
    hints: [
      "Where does the ribbon start on the ruler?",
      "It starts at 0, so the end mark is read directly.",
      "Read the mark at the ribbon's far end.",
    ],
    wrongFeedback:
      "Start at 0. The mark at the other end tells the length directly.",
  },
  {
    n: 3, type: "mc",
    question: "Why do we use centimetres?",
    choices: ["They are a fun colour", "Only teachers have them", "A centimetre is the same size for everyone", "They change size in each town"], answer: "A centimetre is the same size for everyone",
    hints: [
      "What makes a unit \"standard\"?",
      "A standard unit keeps one fixed size for all people.",
      "Pick the option about a centimetre's size.",
    ],
    wrongFeedback:
      "A centimetre is a standard unit: its size is fixed, so measures match everywhere.",
  },
  {
    n: 4, type: "short",
    question: "Put in order, shortest first: 14 cm, 7 cm, 9 cm.",
    answer: "7 cm, 9 cm, 14 cm", accept: ["7, 9, 14"],
    visual: { kind: "numberLine", min: 0, max: 16, step: 1, points: [{ value: 7, label: "7 cm" }, { value: 9, label: "9 cm" }, { value: 14, label: "14 cm" }], caption: "Shortest first, the way the marks run: 7 cm, 9 cm, 14 cm." },
    hints: [
      "Are all three lengths in the same unit?",
      "Yes, centimetres: compare 14, 7, and 9 as numbers.",
      "Sort the numbers from smallest to biggest.",
    ],
    wrongFeedback:
      "All lengths are in centimetres, so compare the numbers: 7 < 9 < 14.",
  },
  {
    n: 5, type: "short",
    question: "Tara's pencil is 15 cm long. Jon's pencil is 11 cm long. How much longer is Tara's pencil?",
    answer: "4 cm", accept: ["4"],
    hints: [
      "Both pencils are measured in centimetres. Which operation compares lengths?",
      "Subtract the shorter length from the longer length.",
      "Work out 15 - 11.",
    ],
    wrongFeedback:
      "Both are in centimetres. \"How much longer\" means subtract: 15 - 11.",
  },
  {
    n: 6, type: "short",
    question: "A book starts at 0 on a ruler. It ends at the 23 mark. How many centimetres long is the book?",
    answer: "23 cm", accept: ["23"],
    visual: { kind: "numberLine", min: 0, max: 25, step: 1, points: [{ value: 23, label: "book ends here — 23 cm", tone: "a" }], caption: "From 0 to the 23 mark: the book is 23 cm long." },
    hints: [
      "Where does the book start: at 0 or at another mark?",
      "Starting at 0 means the far mark is the measure.",
      "Read the mark where the book ends.",
    ],
    wrongFeedback:
      "The starting mark is 0, so read the far mark as the length.",
  },
  {
    n: 7, type: "mc",
    question: "Where do you start on a ruler to measure a pencil?",
    choices: ["At the 1 mark", "At the 0 mark", "In the middle", "At the last mark"], answer: "At the 0 mark",
    hints: [
      "The marks count centimetres from which number?",
      "The ruler's counting starts at 0.",
      "Choose the starting mark that matches how rulers count.",
    ],
    wrongFeedback:
      "Measuring counts centimetres from 0. Starting at 1 adds a centimetre that is not part of the pencil.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo puts his crayon at the 1 mark on a ruler. The crayon ends at the 10 mark. Leo says the crayon is 10 cm long. How long is the crayon, really?",
    answer: "Leo started at 1, not at 0. The crayon covers the marks from 1 to 10, which is 9 centimetres. The crayon is 9 cm long.", accept: ["9 cm", "Leo started at 1, not 0; the crayon covers 10 - 1 = 9 cm"],
    visual: { kind: "numberLine", min: 0, max: 11, step: 1, start: 1, jumps: [{ from: 1, to: 10 }], bracket: { from: 1, to: 10, label: "9 cm covered" }, caption: "Leo read the END mark instead of the length covered. His crayon starts at 1, not 0: from 1 to 10 covers 9 centimetres. The crayon is 9 cm long." },
    hints: [
      "Where did Leo start: at 0 or at 1?",
      "Starting at 1 means one counted mark is not part of the crayon.",
      "The crayon's length is the end mark minus the start mark: 10 - 1.",
    ],
    wrongFeedback:
      "Count the centimetres the crayon covers, not the number on the last mark. From 1 to 10 is 10 - 1 lengths.",
  },
  {
    n: 9, type: "short",
    question: "A string is 16 cm long. A ribbon is 20 cm long. How much shorter is the string than the ribbon?",
    answer: "4 cm", accept: ["4"],
    hints: [
      "\"How much shorter\" asks for a difference. Which operation?",
      "Subtract the string's length from the ribbon's length.",
      "Work out 20 - 16.",
    ],
    wrongFeedback:
      "Compare in the same unit: subtract the smaller length: 20 - 16.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A feather is tiled with centimetre cubes, end to end, no gaps: 8 cubes. (a) How long is the feather? (b) A leaf is 13 cm long. Which is longer, the feather or the leaf?",
    answer: "(a) 8 cm. (b) The leaf (13 cm > 8 cm).", accept: ["8 cm; the leaf", "8 cm. The leaf", "8 cm, the leaf is longer", "8; leaf"],
    hints: [
      "(a) What is the length of 1 centimetre cube? (b) Are both lengths in centimetres?",
      "(a) Count cubes = count centimetres. (b) Compare 8 and 13.",
      "(a) The count is the length in cm. (b) The bigger centimetre number names the longer object.",
    ],
    wrongFeedback:
      "(a) Each cube is 1 cm, so the count is the length. (b) Same unit (centimetres): compare the numbers.",
  },
];
