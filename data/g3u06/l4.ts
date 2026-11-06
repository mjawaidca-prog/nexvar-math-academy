// Lesson G3U06 L4 - transcribed from curriculum/content/G3U06-fractions.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U06L4_GOAL =
  "I can place fractions on a number line from 0 to 1 by counting unit-fraction steps, and I can tell whether a fraction is close to 0, close to 1/2, or close to 1.";

export const G3U06L4_VOCAB = [
  { term: "Number line", def: "a line where numbers live in order; here it runs from 0 to 1, the length of one whole." },
  { term: "Benchmark", def: "a familiar landing used to judge other fractions: 0, 1/2 and 1." },
  { term: "Halfway", def: "the point exactly in the middle between 0 and 1: it is 1/2." },
];

export const G3U06L4_TEACHING = {
  workedExample:
    "A number line from 0 to 1 is the length of ONE whole. Split the space from 0 to 1 into 4 equal spaces - the same split as a strip in fourths. The end of each space gets a tick. Now count unit fractions from 0: after 1 space you are at 1/4; after 2 spaces, 2/4; after 3 spaces, 3/4; after 4 spaces you reach 4/4, which is exactly the point 1. Every fraction is a POINT on this line. To place a fraction, split the line by its denominator and count steps of its unit fraction.",
  selfExplanation: {
    prompt: "On this line, why does the tick for 3/4 sit three spaces from 0?",
    choices: [
      "3/4 is three unit fractions (three one-fourths) from 0",
      "The tick is 3/4 because the line is split into 3 spaces",
    ],
    answer: "3/4 is three unit fractions (three one-fourths) from 0",
  },
  paired: "A line from 0 to 1 is split into 5 equal spaces. The third tick from 0 is ___ -> 3/5",
  faded:
    "\"A line split into 8 equal spaces: counting from 0, the ticks are 1/8, 2/8, ..., and the last tick before 1 is ___.\" -> 7/8",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [],
      line: {
        max: 1,
        divisions: 4,
        points: [
          { at: { n: 1, d: 4 }, label: "1/4" },
          { at: { n: 2, d: 4 }, label: "2/4" },
          { at: { n: 3, d: 4 }, label: "3/4" },
          { at: { n: 1, d: 1 }, label: "1", sublabel: "= 4/4" },
        ],
      },
      caption: "The line from 0 to 1 is one whole, split into 4 equal spaces. Count unit fractions from 0: the fourth space lands exactly on 1.",
    } satisfies VisualSpec,
    paired: {
      kind: "fraction",
      bars: [],
      line: {
        max: 1,
        divisions: 5,
        points: [{ at: { n: 3, d: 5 }, label: "3/5" }],
      },
      caption: "Split the line into 5 equal spaces and count steps of 1/5: the third tick from 0 is 3/5.",
    } satisfies VisualSpec,
  },
};

export const G3U06L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A number line from 0 to 1 is split into 5 equal spaces. What fraction is the first tick after 0?",
    answer: "1/5",
    visual: {
      kind: "fraction",
      bars: [],
      line: {
        max: 1,
        divisions: 5,
        points: [{ at: { n: 1, d: 5 }, label: "?", tone: "attention" }],
      },
      caption: "Each space is one step of the unit fraction. The marked tick is ONE step from 0 — name that step.",
    },
    hints: [
      "How many equal spaces is the line split into? Each space is one step of a unit fraction.",
      "The first tick is ONE step from 0.",
      "One step of fifths is written 1 over 5.",
    ],
    wrongFeedback:
      "Each space is one unit fraction step. The first tick is one step of fifths from 0.",
  },
  {
    n: 2, type: "short",
    question: "A number line split into 6 equal spaces has ticks at each space end. What fraction is the fourth tick from 0?",
    answer: "4/6",
    visual: {
      kind: "fraction",
      bars: [],
      line: {
        max: 1,
        divisions: 6,
        points: [{ at: { n: 4, d: 6 }, label: "?", tone: "attention" }],
      },
      caption: "Count steps of 1/6 from 0, naming each tick. Stop at the marked tick — and do not rename it.",
    },
    hints: [
      "Count steps from 0, naming each tick by its unit fraction 1/6.",
      "Your count goes 1/6, 2/6, 3/6, ... - stop at the fourth tick.",
      "The fourth landing is 4 over 6. Do not rename it.",
    ],
    wrongFeedback:
      "Count unit-fraction steps: 1/6, 2/6, 3/6, 4/6. The fourth landing is the answer - do not rename it.",
  },
  {
    n: 3, type: "mc",
    question: "Which point is exactly halfway between 0 and 1?",
    choices: ["1/4", "1/2", "2/2", "1/10"], answer: "1/2",
    visual: {
      kind: "fraction",
      bars: [],
      line: {
        max: 1,
        divisions: 2,
        points: [{ at: { n: 1, d: 2 }, label: "?", tone: "attention" }],
      },
      caption: "The marked point sits exactly in the middle between 0 and 1. That benchmark point has a fraction name — which choice is it?",
    },
    hints: [
      "Halfway between 0 and 1 is a benchmark. Which choice IS that benchmark?",
      "Cross out the one-whole choice (numerator = denominator) - that is the point 1.",
      "The halfway benchmark is written with denominator 2 and numerator 1.",
    ],
    wrongFeedback:
      "Halfway is the benchmark 1/2 by definition. 2/2 is one whole (the point 1), not halfway.",
  },
  {
    n: 4, type: "short",
    question: "Is 7/8 closer to 1/2 or to 1?",
    answer: "Closer to 1", accept: ["closer to 1", "Close to 1"],
    visual: {
      kind: "fraction",
      bars: [],
      line: {
        max: 1,
        divisions: 8,
        points: [
          { at: { n: 1, d: 2 }, label: "1/2", labelSide: "below" },
          { at: { n: 7, d: 8 }, label: "7/8" },
          { at: { n: 1, d: 1 }, label: "1" },
        ],
      },
      caption: "On an eighths line, halfway is the 4th tick and 1 is the 8th. Count the steps from 7/8 to each benchmark.",
    },
    hints: [
      "Put 7/8 on an eighths line: how many steps from 0?",
      "Halfway is the 4th tick; the end (1) is the 8th tick. Which is fewer steps away from the 7th tick?",
      "From tick 7, the end is 1 step away; halfway is 3 steps away.",
    ],
    wrongFeedback:
      "On an eighths line, halfway is the 4th tick. 7/8 is 3 steps past halfway but only 1 step from 1.",
  },
  {
    n: 5, type: "short",
    question: "A trail runs from 0 to 1 on a map line. Priya has walked 3/5 of the trail. Is she more than halfway, or less than halfway?",
    answer: "More than halfway", accept: ["more than halfway"],
    visual: {
      kind: "fraction",
      bars: [],
      line: {
        max: 1,
        divisions: 5,
        points: [
          { at: { n: 1, d: 2 }, label: "halfway: 1/2", tone: "attention", labelSide: "below" },
          { at: { n: 3, d: 5 }, label: "3/5" },
        ],
      },
      caption: "Halfway falls between the 2nd and 3rd ticks of a fifths line. Priya stands AT the 3rd tick — on which side of halfway is that?",
    },
    hints: [
      "Where is halfway on a fifths line? Between which ticks?",
      "Halfway falls between the 2nd tick (2/5) and the 3rd tick (3/5). Priya is AT the 3rd tick.",
      "The 3rd tick is just past the halfway point.",
    ],
    wrongFeedback:
      "Halfway is 1/2. On a fifths line, halfway falls between the 2nd and 3rd ticks; 3/5 is the 3rd tick - just past halfway.",
  },
  {
    n: 6, type: "mc",
    question: "Which fraction is close to 0?",
    choices: ["9/10", "5/6", "1/10", "4/5"], answer: "1/10",
    hints: [
      "\"Close to 0\" means only a step or two from the start of the line.",
      "Three choices are most of the way along their lines. One is a single small step.",
      "The unit fraction with the biggest denominator is the smallest single step.",
    ],
    wrongFeedback:
      "Close to 0 means only a step or so from the start. The others are most of the way to 1.",
  },
  {
    n: 7, type: "short",
    question: "On a line split into 8 equal spaces, at which tick does 5/8 sit? (Say \"the ___ tick from 0.\")",
    answer: "The 5th tick", accept: ["5th tick", "the fifth tick", "5th"],
    visual: {
      kind: "fraction",
      bars: [],
      line: {
        max: 1,
        divisions: 8,
        points: [{ at: { n: 5, d: 8 }, label: "5/8" }],
      },
      caption: "On an eighths line each tick is one more 1/8, and the numerator counts ticks. Count the ticks from 0 to the marked point.",
    },
    hints: [
      "On an eighths line, each tick is one more 1/8. The numerator counts ticks.",
      "Count: tick 1 is 1/8, tick 2 is 2/8... keep going to numerator 5.",
      "5/8 sits where the count of eighths reaches 5 - the fifth tick.",
    ],
    wrongFeedback:
      "Count unit-fraction steps of 1/8: the numerator is the step count.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben draws a number line split into 8 equal spaces. He marks the third tick from 0 and labels it 3/4. Find Ben's mistake.",
    answer: "The third tick is 3/8", accept: ["3/8", "Third tick: 3/8", "The line is split into eighths, so its ticks are eighths: the third tick is 3/8. 3/4 belongs on a line split into 4 equal spaces"],
    visual: {
      kind: "fraction",
      bars: [],
      line: {
        max: 1,
        divisions: 8,
        points: [{ at: { n: 3, d: 8 }, label: "?", tone: "attention" }],
      },
      caption: "Ben's line is split into EIGHT equal spaces, so its ticks are eighths. The marked tick is the third from 0 — its name must use the line's own split.",
    },
    hints: [
      "What is the line split into - fourths or eighths? Check the spaces.",
      "A tick's name must use the line's split as its denominator.",
      "The third tick of an eighths line is 3 over 8.",
    ],
    wrongFeedback:
      "The denominator must match the line's split. Ben labelled an eighths tick with a fourths name.",
  },
  {
    n: 9, type: "short",
    question: "Is 2/9 closer to 0 or to 1/2?",
    answer: "Closer to 0", accept: ["closer to 0", "Close to 0"],
    visual: {
      kind: "fraction",
      bars: [],
      line: {
        max: 1,
        divisions: 9,
        points: [
          { at: { n: 2, d: 9 }, label: "2/9" },
          { at: { n: 1, d: 2 }, label: "1/2", labelSide: "below" },
        ],
      },
      caption: "Halfway on a ninths line falls between the 4th and 5th ticks. 2/9 is only 2 steps from 0 — well before halfway.",
    },
    hints: [
      "Where is halfway on a ninths line? Between which ticks?",
      "2/9 is 2 steps from 0. Is 2 steps before or after the halfway zone (between ticks 4 and 5)?",
      "2 steps is well before halfway - so it is closer to the start.",
    ],
    wrongFeedback:
      "Halfway on a ninths line falls between the 4th and 5th ticks. 2/9 is only 2 steps from 0 - well before halfway.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A number line from 0 to 1 is split into 10 equal spaces. (a) What fraction is the ninth tick from 0? (b) Is it closer to 1/2 or to 1?",
    answer: "(a) 9/10 (b) Closer to 1", accept: ["9/10; closer to 1", "9/10, closer to 1", "9/10 is closer to 1", "(a) 9/10 (b) 1"],
    visual: {
      kind: "fraction",
      bars: [],
      line: {
        max: 1,
        divisions: 10,
        points: [
          { at: { n: 1, d: 2 }, label: "1/2", labelSide: "below" },
          { at: { n: 9, d: 10 }, label: "?", tone: "attention" },
        ],
      },
      caption: "Part (a): count tenths to the marked tick. Part (b): halfway is the 5th tick — count the marked tick's steps to halfway, then its steps to 1.",
    },
    hints: [
      "Part (a): count tenths - the ninth tick.",
      "Part (b): halfway is the 5th tick. Count steps from tick 9 to tick 5, and from tick 9 to tick 10 (which is 1).",
      "Tick 9 is 4 steps from halfway and 1 step from 1.",
    ],
    wrongFeedback:
      "Both parts must be right. Count tenths to the ninth tick; then compare its distance to halfway (5th tick) and to 1 (10th tick).",
  },
];
