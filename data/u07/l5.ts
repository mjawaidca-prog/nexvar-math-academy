// Lesson U07 L5 - transcribed from curriculum/content/U07-L5-the-cartesian-plane.md
import type { PracticeItem } from "../u04";
import type { U07LessonData } from "./index";

export const U07L5_GOAL =
  "I can name the parts of the Cartesian plane, and I can read and write any point as an ordered pair (x, y) - across first (x), then up (y) - without ever swapping them.";

export const U07L5_VOCAB = [
  { term: "Cartesian plane", def: "a flat grid formed by two numbered axes crossing at right angles, used to locate points." },
  { term: "Axis", def: "one of the two number lines of the plane: the horizontal x-axis and the vertical y-axis; they cross at the origin." },
  { term: "Origin", def: "the point (0, 0), where the x-axis and y-axis cross; every journey on the plane starts here." },
  { term: "Ordered pair", def: "the pair of numbers (x, y) that locates a point: x first (distance across from the origin), y second (distance up)." },
];

export const U07L5_TEACHING: U07LessonData["teaching"] = {
  workedExample:
    "The plane for this lesson: x-axis numbered 0 to 10 across the bottom, y-axis numbered 0 to 10 up the left side; they cross at the origin (0, 0). Point P is plotted 5 across and 3 up from the origin. Step 1: Start at the origin. Count ACROSS along the x-axis: 5. That is the x-coordinate. Step 2: Count UP: 3. That is the y-coordinate. Step 3: Write the ordered pair x first, y second: P = (5, 3). Say it every time: \"Across first, then up - and the pair is always written (x, y).\"",
  selfExplanation: {
    prompt: "In the ordered pair (4, 7), the number 7 tells you...",
    choices: [
      "The distance across from the origin",
      "The distance up from the origin",
      "The distance from the top of the grid",
    ],
    answer: "The distance up from the origin",
  },
  paired:
    "Point Q is plotted 2 across and 6 up. Write its ordered pair. -> (2, 6)",
  faded:
    "\"A point plotted 8 across and 1 up is written ( ___, ___ )\" -> (8, 1)",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      points: [
        { at: [5, 3], label: "P (5, 3)", tone: "result" },
      ],
      caption: "Point P on the plane: start at the origin (0, 0), count ACROSS the x-axis to 5, then UP to 3. Across first, then up, and the pair is written (x, y): P = (5, 3).",
    },
    paired: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      points: [
        { at: [2, 6], label: "Q (2, 6)", tone: "result" },
      ],
      caption: "Point Q: 2 across from the origin, then 6 up. The across journey is always written first: Q = (2, 6).",
    },
  },
};

export const U07L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question:
      "Point A is plotted 4 across and 5 up from the origin. Write A as an ordered pair.",
    answer: "(4, 5)", accept: ["(4,5)"],
    hints: [
      "Which number is written first in an ordered pair - across or up?",
      "Across = x = 4; up = y = 5.",
      "A = (4, 5).",
    ],
    wrongFeedback:
      "Across first, then up: 4 across is x, 5 up is y - A = (4, 5). Swapping them plots a different point.",
  },
  {
    n: 2, type: "mc",
    question: "The point (6, 2) is located by going...",
    choices: [
      "2 across and 6 up",
      "6 across and 2 up",
      "6 up and 2 across from (2, 6)",
      "To column 2, row 6",
    ],
    answer: "6 across and 2 up",
    hints: [
      "Read the pair left to right: first number is which journey?",
      "First number 6 = across (x); second number 2 = up (y).",
      "6 across and 2 up - the second choice.",
    ],
    wrongFeedback:
      "Read the pair in order: the first number is always across - 6 across, then 2 up.",
  },
  {
    n: 3, type: "short",
    question:
      "Point B sits on the y-axis, 7 up from the origin. Write B as an ordered pair.",
    answer: "(0, 7)", accept: ["(0,7)"],
    hints: [
      "On the y-axis, how far across from the origin is the point?",
      "Across = 0, so x = 0; up = 7, so y = 7.",
      "B = (0, 7).",
    ],
    wrongFeedback:
      "Points on the axes still take an ordered pair - the other coordinate is 0. On the x-axis, pairs look like (6, 0); on the y-axis, like (0, 6).",
  },
  {
    n: 4, type: "mc",
    question: "Which point is the origin?",
    choices: ["(1, 0)", "(0, 1)", "(0, 0)", "(1, 1)"], answer: "(0, 0)",
    hints: [
      "The origin is where the axes cross - how far across and up is it from itself?",
      "Across 0 and up 0.",
      "(0, 0) - the third choice.",
    ],
    wrongFeedback:
      "The origin is where the axes cross: 0 across and 0 up - (0, 0).",
  },
  {
    n: 5, type: "short",
    question:
      "On a park map drawn on a Cartesian plane, the gate is at (1, 2) and the pond is at (1, 8). Do the gate and the pond have the same x-coordinate or the same y-coordinate?",
    answer: "The same x-coordinate (both x = 1)",
    accept: ["Same x-coordinate", "The same x", "x-coordinate"],
    hints: [
      "Compare the pairs number by number: which position holds the same number?",
      "First numbers: 1 and 1 - equal. Second numbers: 2 and 8 - different.",
      "Same x-coordinate - they lie on the same vertical line of the grid, the pond 6 units above the gate.",
    ],
    wrongFeedback:
      "Compare position by position: the first numbers match (1 and 1), the second numbers differ (2 and 8) - the same x-coordinate; both points sit on the vertical line x = 1.",
  },
  {
    n: 6, type: "short",
    question:
      "Write the ordered pair for the point that is 9 across and 0 up from the origin, and name the axis it lies on.",
    answer: "(9, 0); it lies on the x-axis",
    accept: ["(9, 0) - x-axis"],
    hints: [
      "Up 0 means the point never leaves which line?",
      "y = 0 for every point on the x-axis.",
      "(9, 0), on the x-axis.",
    ],
    wrongFeedback:
      "Points on the axes still take an ordered pair - the other coordinate is 0. On the x-axis, pairs look like (6, 0); on the y-axis, like (0, 6).",
  },
  {
    n: 7, type: "short",
    question:
      "Point C is at (5, 5). Describe C's journey from the origin in words: across how many, up how many?",
    answer: "5 across and 5 up", accept: ["5 across, 5 up"],
    hints: [
      "Read the pair in order: first number = across, second = up.",
      "x = 5 across; y = 5 up.",
      "5 across, 5 up.",
    ],
    wrongFeedback:
      "Read the pair in order: x = 5 across, y = 5 up - 5 across and 5 up.",
    visual: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      points: [
        { at: [5, 5], label: "C (5, 5)", tone: "a" },
      ],
      caption: "Point C plotted at (5, 5). Read its journey off the plane in the pair's own order: how far across from the origin, then how far up.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam plots the point (3, 8) by going 8 across and 3 up. Find Sam's mistake and give the correct journey for (3, 8).",
    answer:
      "Sam swapped the coordinates: (3, 8) means 3 across and 8 up. Sam plotted (8, 3), a different point.",
    accept: ["3 across and 8 up", "Sam swapped them - 3 across, 8 up"],
    hints: [
      "Which number of the pair names the across journey?",
      "Sam used the second number (8) for across - that is the y-value's job.",
      "Correct journey: 3 across (x = 3), then 8 up (y = 8).",
    ],
    wrongFeedback:
      "You plotted (y, x). An ordered pair is always (x, y): across first, then up. (3, 8) and (8, 3) are different points - check which one sits higher.",
    visual: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      points: [
        { at: [3, 8], label: "(3, 8)", tone: "a" },
        { at: [8, 3], label: "Sam's point (8, 3)", tone: "b", ring: true },
      ],
      caption: "Two different points: (3, 8) sits high up and close to the y-axis; the ringed point (8, 3) sits far across and low. Sam plotted one of them when the pair asked for (3, 8) — compare each point's across journey with the FIRST number of the pair.",
    },
  },
  {
    n: 9, type: "short",
    question:
      "In a treasure game on the plane, a clue says: \"Start at the origin. Go 7 across and 4 up.\" Write the ordered pair where the treasure is buried.",
    answer: "(7, 4)", accept: ["(7,4)"],
    hints: [
      "Across becomes which coordinate, and up becomes which?",
      "Across 7 -> x = 7; up 4 -> y = 4. Write (x, y).",
      "(7, 4).",
    ],
    wrongFeedback:
      "Across becomes x, up becomes y: 7 across and 4 up is (7, 4).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - two-point swap test",
    question:
      "Point D is at (2, 9) and point E is at (9, 2). (a) Which point is farther across from the origin? (b) Which point is higher up?",
    answer: "(a) E is farther across (x = 9). (b) D is higher up (y = 9).",
    accept: ["(a) E (b) D", "E; D", "E is farther across; D is higher up"],
    hints: [
      "\"Farther across\" is a question about which coordinate?",
      "Compare x-values for across: 2 vs 9. Compare y-values for up: 9 vs 2.",
      "(a) E is farther across. (b) D is higher up.",
    ],
    wrongFeedback:
      "Answer each question from its own coordinate: across compares the x-values (9 beats 2 - E is farther across); height compares the y-values (9 beats 2 - D is higher up).",
  },
];
