// Lesson G3U09 L2 - transcribed from curriculum/content/G3U09-length-perimeter.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U09L2_GOAL =
  "I can measure a straight line with a ruler - start at the 0 mark and read the end mark, and count the spaces when a line does not start at 0 - and I can measure a curve by laying a string along it and then measuring the string.";

export const G3U09L2_VOCAB = [
  { term: "Ruler", def: "a measuring tool marked with units. The marks are the same space apart all the way along." },
  { term: "Zero mark", def: "the mark where measuring starts. A line is lined up with the 0 mark first." },
  { term: "Curve", def: "a line that bends, like a wavy path." },
  { term: "String method", def: "a way to measure a curve: lay a string along the curve, pinch the end, straighten the string, and measure it with a ruler." },
];

export const G3U09L2_TEACHING = {
  workedExample:
    "A line starts at the 0 mark on a ruler. It ends at the 14 mark. Step 1: The start is at 0, so the end mark tells the length directly. Step 2: The line is 14 cm long. Now a harder one: a line starts at the 2 mark and ends at the 9 mark. Step 1: The end mark (9) is NOT the length, because the line did not start at 0. Step 2: Count the spaces from 2 to 9: 9 - 2 = 7. Step 3: The line is 7 cm long. Say it plainly: starting at 0 - read the end mark. Starting anywhere else - count the spaces (end mark minus start mark).",
  selfExplanation: {
    prompt: "When a line does not start at the 0 mark, we find its length by...",
    choices: [
      "Reading the end mark only",
      "Counting the spaces between the start mark and the end mark",
    ],
    answer: "Counting the spaces between the start mark and the end mark",
  },
  paired: "A line starts at the 0 mark and ends at the 11 mark. How long is it? -> 11 cm",
  faded:
    "\"A line runs from the 3 mark to the 10 mark: 10 - 3 = ___ cm\" -> 7",
  visuals: {
    workedExample: { kind: "numberLine", min: 0, max: 16, start: 2, points: [{ value: 9, label: "end mark: 9" }], bracket: { from: 2, to: 9, label: "length: 7 cm" }, caption: "This line did not start at 0, so the end mark is not the length. Count the spaces from 2 to 9: 9 − 2 = 7 cm." } satisfies VisualSpec,
    paired: { kind: "numberLine", min: 0, max: 14, start: 0, points: [{ value: 11, label: "end mark: 11" }], bracket: { from: 0, to: 11, label: "length: 11 cm" }, caption: "Starting at 0, the end mark tells the length directly: 11 cm." } satisfies VisualSpec,
  },
};

export const G3U09L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A line starts at the 0 mark and ends at the 12 mark. How long is the line?",
    answer: "12 cm", accept: ["12", "12cm"],
    visual: { kind: "numberLine", min: 0, max: 14, start: 0, points: [{ value: 12, label: "end mark: 12" }], bracket: { from: 0, to: 12, label: "?" }, caption: "The line starts at 0. When a line starts at 0, the end mark is the length." },
    hints: [
      "Where does the line start?",
      "When a line starts at 0, the end mark is the length.",
      "Read the end mark and name it in centimetres.",
    ],
    wrongFeedback:
      "The line starts at 0, so the end mark IS the length: 12 cm. No subtracting is needed when the start is 0.",
  },
  {
    n: 2, type: "short",
    question: "A short line starts at the 0 mark on a millimetre ruler. It ends at the mark labelled 65. How long is the line in millimetres?",
    answer: "65 mm", accept: ["65", "65mm"],
    visual: { kind: "numberLine", min: 0, max: 70, step: 5, start: 0, points: [{ value: 65, label: "end mark: 65" }], bracket: { from: 0, to: 65, label: "?" }, caption: "A millimetre ruler, starting at 0: the end label is the length, in millimetres." },
    hints: [
      "The ruler is marked in millimetres, and the line starts at 0.",
      "Starting at 0 means the end label is the length.",
      "Read the label and name it in millimetres.",
    ],
    wrongFeedback:
      "This ruler's marks are millimetres, and the line starts at 0, so the end label is the length in millimetres: 65 mm.",
  },
  {
    n: 3, type: "mc",
    question: "To read a line's length straight off the end mark, with no subtracting, the line must start at:",
    choices: ["The 1 mark", "The very end of the ruler", "The 0 mark", "The 5 mark"], answer: "The 0 mark",
    hints: [
      "Direct reading works only when no spaces have to be counted. Which start mark makes the end mark BE the length?",
      "Starting anywhere else can still be measured - but only by counting spaces (end minus start).",
      "The start mark with value zero makes the end mark tell the length directly - find it.",
    ],
    wrongFeedback:
      "Reading straight off the end mark works only from the 0 mark. From any other start, the end mark is not the length - you must count the spaces.",
  },
  {
    n: 4, type: "short",
    question: "A wavy line is measured with a string. The string is straightened and ends at the 15 mark. How long is the wavy line?",
    answer: "15 cm", accept: ["15", "15cm"],
    visual: { kind: "numberLine", min: 0, max: 18, start: 0, points: [{ value: 15, label: "string ends here: 15" }], bracket: { from: 0, to: 15, label: "?" }, caption: "The string carried the wavy line's length to the ruler and was straightened from 0. Read where the string ends." },
    hints: [
      "What did the string do for the wavy line?",
      "The string carried the curve's length to the ruler, starting at 0.",
      "Read the mark where the string ends - that is the curve's length.",
    ],
    wrongFeedback:
      "The string carried the curve's length to the ruler. Straightened from 0, it ends at 15 - so the wavy line is 15 cm.",
  },
  {
    n: 5, type: "short",
    question: "A line starts at the 4 mark and ends at the 11 mark. How long is the line?",
    answer: "7 cm", accept: ["7", "7cm"],
    visual: { kind: "numberLine", min: 0, max: 14, start: 4, points: [{ value: 11, label: "end mark: 11" }], bracket: { from: 4, to: 11, label: "?" }, caption: "This line starts at 4, not at 0. The length is the spaces between the marks — not the end mark alone." },
    hints: [
      "Did this line start at 0? If not, the end mark alone is not the length.",
      "Count the spaces from the start mark to the end mark.",
      "Subtract start from end: 11 - 4 - finish it.",
    ],
    wrongFeedback:
      "The end mark is not the length when the line starts somewhere else. Count the spaces: 11 - 4 = 7 cm.",
  },
  {
    n: 6, type: "short",
    question: "A short line starts at the 0 mark. It ends at the mark labelled 38 on a millimetre ruler. Write its length.",
    answer: "38 mm", accept: ["38", "38mm"],
    hints: [
      "Where does the line start, and what units is this ruler using?",
      "Start at 0, so the label is the length - in this ruler's units.",
      "Read the label and write it with mm.",
    ],
    wrongFeedback:
      "The line starts at 0, so the label is the length - and this ruler speaks millimetres, so the answer is 38 mm, not centimetres.",
  },
  {
    n: 7, type: "short",
    question: "Ribbon A ends at the 16 mark and Ribbon B ends at the 13 mark, both measured from 0. Which ribbon is longer, and by how many centimetres?",
    answer: "Ribbon A, by 3 cm", accept: ["Ribbon A by 3 cm", "A, by 3 cm", "Ribbon A"],
    visual: { kind: "numberLine", min: 0, max: 18, points: [{ value: 16, label: "Ribbon A ends: 16", tone: "a" }, { value: 13, label: "Ribbon B ends: 13", tone: "b" }], bracket: { from: 13, to: 16, label: "?" }, caption: "Both ribbons were measured from 0, so their end marks are their lengths. The bracket is how much longer one ribbon is." },
    hints: [
      "Both ribbons start at 0, so their end marks are their lengths.",
      "Compare 16 and 13 first - then find how far apart they are.",
      "Subtract the smaller length from the bigger one to find the difference.",
    ],
    wrongFeedback:
      "Both ribbons start at 0, so their end marks are their lengths: 16 cm and 13 cm. A is longer, by 16 - 13 = 3 cm.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben puts the start of a line at the 1 mark and the end at the 8 mark. He says the line is 8 cm long. Find Ben's mistake and the true length.",
    answer: "7 cm", accept: ["7", "7 cm - Ben read the end mark; the line did not start at 0", "Ben read the end mark, but the line did not start at 0. The length is the spaces between the marks: 8 - 1 = 7 cm."],
    visual: { kind: "numberLine", min: 0, max: 11, start: 1, points: [{ value: 8, label: "end mark: 8" }], bracket: { from: 1, to: 8, label: "?" }, caption: "Ben read the end mark, but his line started at 1. Length is spaces counted: end mark minus start mark." },
    hints: [
      "Ben's line started at which mark? Does the end mark tell the length then?",
      "Length is spaces counted, not the last label seen.",
      "Set up end minus start - then say in one line what Ben did wrong.",
    ],
    wrongFeedback:
      "The end mark is only the length when the line starts at 0. Otherwise, count the spaces: end mark - start mark.",
  },
  {
    n: 9, type: "mc",
    question: "What is the best way to measure a curvy path drawn on a map?",
    choices: ["Lay a ruler straight across it", "Lay a string along the path, then measure the string", "Guess the length", "Count the bends"], answer: "Lay a string along the path, then measure the string",
    hints: [
      "A ruler is straight; the path is not. What tool part can bend?",
      "One choice carries the curve's length to the ruler.",
      "Find the choice that uses a string first and a ruler second.",
    ],
    wrongFeedback:
      "A ruler cannot bend around a curve. Lay a string along the path to carry its length, then measure the straightened string.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A line starts at the 5 mark and ends at the 14 mark. How long is the line?",
    answer: "9 cm", accept: ["9", "9cm"],
    visual: { kind: "numberLine", min: 0, max: 17, start: 5, points: [{ value: 14, label: "end mark: 14" }], bracket: { from: 5, to: 14, label: "?" }, caption: "The line does not start at 0, so count the spaces from the start mark to the end mark." },
    hints: [
      "The line does not start at 0, so what must you count?",
      "Count the spaces from the start mark to the end mark.",
      "Subtract: end mark - start mark - finish it.",
    ],
    wrongFeedback:
      "This line did not start at 0, so the end mark is not the length. Count the spaces: 14 - 5 = 9 cm.",
  },
];
