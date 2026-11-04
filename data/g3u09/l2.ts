// Lesson G3U09 L2 - transcribed from curriculum/content/G3U09-length-perimeter.md
import type { PracticeItem } from "../u04";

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
};

export const G3U09L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A line starts at the 0 mark and ends at the 12 mark. How long is the line?",
    answer: "12 cm", accept: ["12", "12cm"],
    hints: [
      "Where does the line start?",
      "When a line starts at 0, the end mark is the length.",
      "Read the end mark and name it in centimetres.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A short line starts at the 0 mark on a millimetre ruler. It ends at the mark labelled 65. How long is the line in millimetres?",
    answer: "65 mm", accept: ["65", "65mm"],
    hints: [
      "The ruler is marked in millimetres, and the line starts at 0.",
      "Starting at 0 means the end label is the length.",
      "Read the label and name it in millimetres.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "To measure a line correctly with a ruler, the line must start at:",
    choices: ["The 1 mark", "The very end of the ruler", "The 0 mark", "Any mark at all"], answer: "The 0 mark",
    hints: [
      "Measuring works by counting unit spaces from a start mark. Which mark is the counting start?",
      "Every other choice makes the reading wrong or needs extra counting.",
      "The start mark has the value zero - find it.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A wavy line is measured with a string. The string is straightened and ends at the 15 mark. How long is the wavy line?",
    answer: "15 cm", accept: ["15", "15cm"],
    hints: [
      "What did the string do for the wavy line?",
      "The string carried the curve's length to the ruler, starting at 0.",
      "Read the mark where the string ends - that is the curve's length.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A line starts at the 4 mark and ends at the 11 mark. How long is the line?",
    answer: "7 cm", accept: ["7", "7cm"],
    hints: [
      "Did this line start at 0? If not, the end mark alone is not the length.",
      "Count the spaces from the start mark to the end mark.",
      "Subtract start from end: 11 - 4 - finish it.",
    ],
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
  },
  {
    n: 7, type: "short",
    question: "Ribbon A ends at the 16 mark and Ribbon B ends at the 13 mark, both measured from 0. Which ribbon is longer, and by how many centimetres?",
    answer: "Ribbon A, by 3 cm", accept: ["Ribbon A by 3 cm", "A, by 3 cm", "Ribbon A"],
    hints: [
      "Both ribbons start at 0, so their end marks are their lengths.",
      "Compare 16 and 13 first - then find how far apart they are.",
      "Subtract the smaller length from the bigger one to find the difference.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben puts the start of a line at the 1 mark and the end at the 8 mark. He says the line is 8 cm long. Find Ben's mistake and the true length.",
    answer: "7 cm", accept: ["7", "Ben read the end mark, but the line did not start at 0. The length is the spaces between the marks: 8 - 1 = 7 cm."],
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
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A line starts at the 5 mark and ends at the 14 mark. How long is the line?",
    answer: "9 cm", accept: ["9", "9cm"],
    hints: [
      "The line does not start at 0, so what must you count?",
      "Count the spaces from the start mark to the end mark.",
      "Subtract: end mark - start mark - finish it.",
    ],
  },
];
