// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G2U08-measuring-length.md (outcome AB-G2-2M1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G2U08_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A shelf is tiled with hand spans, end to end, no gaps. It takes 7 spans. How long is the shelf?",
    answer: "7 spans", accept: ["7"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A crayon starts at 0 on a ruler. It ends at the 8 mark. How long is the crayon?",
    answer: "8 cm", accept: ["8"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "To iterate a unit means to...",
    choices: ["lay many copies end to end at once", "move 1 copy along, marking each time", "guess the length first", "start in the middle"], answer: "move 1 copy along, marking each time",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A feather is about 6 fingernail widths long. About how long is the feather, in centimetres?",
    answer: "About 6 cm", accept: ["6 cm", "6"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A red string is 19 cm long. A blue string is 13 cm long. How much longer is the red string?",
    answer: "6 cm", accept: ["6"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A log is 3 big strides long. The same log is 9 small steps long. Which is the bigger unit?",
    answer: "The big strides", accept: ["big strides"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "A centimetre is a standard unit because...",
    choices: ["it changes size in each school", "only some people may use it", "it is the same size everywhere", "it is a pretty colour"], answer: "it is the same size everywhere",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Gia measures a ribbon with a ruler. She starts at the 2 mark. The ribbon ends at the 11 mark. Gia says the ribbon is 11 cm long. Why is Gia wrong?",
    choices: ["She started at 2, not at 0 — the ribbon covers 11 - 2 = 9 cm", "Gia is right — the end mark is the length", "Rulers cannot measure ribbons"], answer: "She started at 2, not at 0 — the ribbon covers 11 - 2 = 9 cm",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "You guess a leaf is about 5 cm long. You measure it: 9 cm. Was your guess close? Tell why.",
    answer: "No. The gap is 9 - 5 = 4 cm, and close means within 2 cm.", accept: ["No - gap of 4 cm"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A plant is tiled with centimetre cubes, end to end, no gaps: 15 cubes. (a) How long is the plant? (b) A seedling is 11 cm long. Which is longer, the plant or the seedling?",
    answer: "(a) 15 cm (each cube is 1 cm). (b) The plant (15 cm > 11 cm).", accept: ["15 cm; the plant", "15 cm. The plant", "15 cm, the plant is longer", "15; plant"],
    hints: ["", "", ""],
  },
];
