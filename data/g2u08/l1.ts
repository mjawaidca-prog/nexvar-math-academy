// Lesson G2U08 L1 - transcribed from curriculum/content/G2U08-measuring-length.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U08L1_GOAL =
  "I can measure a length by tiling units end to end, with no gaps and no overlaps.";

export const G2U08L1_VOCAB = [
  { term: "Length", def: "how long something is, from one end to the other end." },
  { term: "Unit", def: "one copy of the thing you measure with, like one paper clip. All copies of the unit are the same size." },
  { term: "Tiling", def: "laying many copies of a unit end to end to cover a length, with no gaps and no overlaps." },
  { term: "Iterating", def: "moving one copy of a unit along a length, marking where it ends each time." },
];

export const G2U08L1_TEACHING = {
  workedExample:
    "Sara measures her crayon with paper clips. Step 1 - START AT THE END: she puts the first clip at the very end of the crayon. Step 2 - END TO END: she lays each clip right against the last one. No gaps. No overlaps. Step 3 - STOP AND COUNT: the last clip ends at the other end of the crayon. She counts the clips: 1, 2, 3, 4, 5. The crayon is 5 clips long. Say it plainly: tiling means many copies of one unit, end to end, covering the whole length - and the count of units is the length.",
  selfExplanation: {
    prompt: "Why must the clips have no gaps?",
    choices: [
      "Gaps leave part of the length uncounted, so the count is too small",
      "So the clips stay in a straight line",
      "Gaps make the count bigger, so the book looks longer",
    ],
    answer: "Gaps leave part of the length uncounted, so the count is too small",
  },
  paired: "Tom tiles his pencil with clips, end to end, no gaps. He uses 7 clips. How long is his pencil? -> 7 clips long",
  faded:
    "\"Mia tiles a ribbon with cubes, no gaps, no overlaps. She counts 6 cubes. The ribbon is ___ cubes long.\" -> 6",
  visuals: {
    workedExample: { kind: "numberLine", min: 0, max: 6, start: 0, jumps: [{ from: 0, to: 5, hops: 5 }], caption: "Each hop is 1 paper clip, laid end to end with no gaps and no overlaps: 5 clips cover the crayon. The crayon is 5 clips long." } satisfies VisualSpec,
    paired: { kind: "numberLine", min: 0, max: 8, start: 0, jumps: [{ from: 0, to: 7, hops: 7 }], caption: "7 clips end to end: Tom's pencil is 7 clips long." } satisfies VisualSpec,
  },
};

export const G2U08L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Tom tiles his book with clips, end to end, no gaps. He uses 8 clips. How many clips long is his book?",
    answer: "8 clips", accept: ["8"],
    hints: [
      "What did Tom count to measure his book?",
      "The clips lie end to end and cover the whole book.",
      "The length is the number of clips he used.",
    ],
    wrongFeedback:
      "Count the copies that cover the length. Tiling uses many copies end to end, and the count is the length.",
  },
  {
    n: 2, type: "short",
    question: "A ribbon is tiled with cubes: 7 cubes. A string is tiled with the same cubes: 5 cubes. Which is longer, the ribbon or the string?",
    answer: "The ribbon", accept: ["ribbon"],
    visual: { kind: "numberLine", min: 0, max: 8, points: [{ value: 7, label: "ribbon — 7 cubes", tone: "a" }, { value: 5, label: "string — 5 cubes", tone: "b" }], caption: "Same cubes, same start: the ribbon takes 7 cubes, the string takes 5. More cubes means longer — the ribbon is longer." },
    hints: [
      "Were both measured with the same unit?",
      "Same cubes, so the counts can be compared directly.",
      "Compare the two counts: 7 and 5. The bigger count names the longer one.",
    ],
    wrongFeedback:
      "Both were measured with the same unit, so compare the counts: 7 is more than 5.",
  },
  {
    n: 3, type: "mc",
    question: "What does tiling mean?",
    choices: ["Guessing how long something is", "Laying many copies of a unit end to end, no gaps", "Moving one unit along and marking it", "Counting the pages of a book"], answer: "Laying many copies of a unit end to end, no gaps",
    hints: [
      "Does tiling use one copy or many copies?",
      "Tiling lays copies side by side, end to end.",
      "Find the option about many copies with no gaps.",
    ],
    wrongFeedback:
      "Tiling uses MANY copies at once. Moving one copy along is iterating - that is option C.",
  },
  {
    n: 4, type: "short",
    question: "Mia has 1 clip. She lays it down, marks the end, and moves it along her desk. She lays it down 9 times in all. How many clips long is her desk?",
    answer: "9 clips", accept: ["9"],
    hints: [
      "Mia has 1 clip but moves it. What does each move cover?",
      "Each move covers exactly one clip length - that is iterating.",
      "Count her moves; that count is the length in clips.",
    ],
    wrongFeedback:
      "Each move covers one clip length. Count the moves: the number of moves is the length in clips.",
  },
  {
    n: 5, type: "short",
    question: "Ben tiles his pencil case with erasers: 6 erasers. Ana tiles hers with the same erasers: 4 erasers. Whose pencil case is longer?",
    answer: "Ben's pencil case", accept: ["Ben's", "Ben"],
    hints: [
      "Did Ben and Ana use the same erasers?",
      "Same unit, so compare 6 and 4.",
      "The case with the bigger count is longer.",
    ],
    wrongFeedback:
      "Same unit, so the bigger count names the longer case. 6 is more than 4.",
  },
  {
    n: 6, type: "short",
    question: "A scarf is tiled with hand spans: 5 spans. A belt is tiled with hand spans: 8 spans. How many more spans is the belt?",
    answer: "3 more spans", accept: ["3 spans", "3"],
    hints: [
      "Both counts use hand spans. What operation does \"how many more\" ask for?",
      "Subtract the smaller count from the bigger count.",
      "Work out 8 - 5.",
    ],
    wrongFeedback:
      "Both counts use the same unit. Subtract: 8 spans - 5 spans.",
  },
  {
    n: 7, type: "mc",
    question: "To measure with tiling, the units must be...",
    choices: ["all the same size", "many different sizes", "all the same colour", "very heavy"], answer: "all the same size",
    hints: [
      "If one clip were longer than the others, would the count still be fair?",
      "A count tells a length only when every copy is equal.",
      "Pick the option about the size of the units.",
    ],
    wrongFeedback:
      "The count only tells the length if every copy is the same size. Colour and weight do not matter.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai tiles his book with clips. He leaves gaps between the clips. He counts 6 clips and says the book is 6 clips long. Why is his count wrong?",
    choices: ["The gaps are part of the book's length, but no clip covers them, so that part is not counted", "Clips can never measure a book", "He should have counted the gaps as clips"], answer: "The gaps are part of the book's length, but no clip covers them, so that part is not counted",
    visual: { kind: "numberLine", min: 0, max: 7, start: 0, jumps: [{ from: 0, to: 6, hops: 6 }], caption: "Tiled right, every clip touches the next — no length hides in a gap. Kai left gaps, so part of his book was never covered by a clip: his count of 6 does not measure the book." },
    hints: [
      "What part of the book do the gaps belong to?",
      "The gaps are book length that no clip covers.",
      "A count that skips part of the length cannot tell the whole length.",
    ],
    wrongFeedback:
      "Ask what the gaps are: spaces along the book that no clip covers. A length with uncovered parts gives a count that is too small.",
  },
  {
    n: 9, type: "short",
    question: "Lily has 1 cube. She iterates it along a ribbon: lay, mark, move. She lays it down 7 times in all. How many cubes long is the ribbon?",
    answer: "7 cubes", accept: ["7"],
    hints: [
      "How many cubes does Lily move - and how many times?",
      "Iterating: 1 cube, moved along, marked each time.",
      "The number of moves equals the number of cube lengths.",
    ],
    wrongFeedback:
      "One cube, moved 7 times, covers 7 cube lengths. The number of moves is the measure.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Sam tiles a straw with clips, no gaps, no overlaps. He counts 5 clips. (a) How long is the straw? (b) A second straw takes 9 clips. Which straw is longer?",
    answer: "(a) 5 clips long. (b) The second straw (9 clips).", accept: ["5 clips long; the second straw", "5 clips, the second straw", "5 clips long. The second straw", "5 clips long, the second straw is longer", "5 clips; second straw", "The straw is 5 clips long and the second straw is longer"],
    hints: [
      "(a) What does a tiling count tell you? (b) Both straws used clips - what can you compare?",
      "(a) The count IS the length. (b) Compare 5 and 9.",
      "(a) Say the length with its unit. (b) The bigger count names the longer straw.",
    ],
    wrongFeedback:
      "(a) The count of units is the length. (b) Same unit, bigger count: 9 is more than 5.",
  },
];
