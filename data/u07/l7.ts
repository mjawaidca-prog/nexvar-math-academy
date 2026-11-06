// Lesson U07 L7 - transcribed from curriculum/content/U07-L7-translations.md
import type { PracticeItem } from "../u04";
import type { U07LessonData } from "./index";

export const U07L7_GOAL =
  "I can translate a point or a whole polygon on the Cartesian plane, describe the translation in words ('right a, up b'), write it as (x + a, y + b), and track every vertex to its image.";

export const U07L7_VOCAB = [
  { term: "Translation", def: "a slide: moving a shape without turning or flipping it; every point moves the same distance in the same direction." },
  { term: "Image", def: "the shape or point after a transformation; written with a prime mark, like A' (\"A prime\")." },
  { term: "Prime mark", def: "the small mark added to a point's name after it has been transformed (A becomes A')." },
  { term: "Vector (of a translation)", def: "the pair of moves that describes a slide: how far right (or left) and how far up (or down) every point travels." },
];

export const U07L7_TEACHING: U07LessonData["teaching"] = {
  workedExample:
    "Point A (3, 4) is translated 4 right and 1 up. Find A'. Step 1: Right adds to x: 3 + 4 = 7. Step 2: Up adds to y: 4 + 1 = 5. Step 3: A' = (7, 5). The translation is written (x + 4, y + 1): whatever point (x, y) you start with, add 4 to its x and 1 to its y. Left and down subtract instead: 2 left and 3 down is (x - 2, y - 3).",
  selfExplanation: {
    prompt: "Translating a point 5 left changes...",
    choices: [
      "Its y-coordinate, by -5",
      "Its x-coordinate, by -5",
      "Its x-coordinate, by +5",
    ],
    answer: "Its x-coordinate, by -5",
  },
  paired:
    "Point B (6, 2) is translated 3 left and 4 up. Find B'. -> (3, 6) (x: 6 - 3 = 3; y: 2 + 4 = 6).",
  faded:
    "\"Point C (5, 7) is translated 2 right and 3 down: C' = (5 + 2, 7 - 3) = ( ___, ___ )\" -> (7, 4)",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      lines: [
        { p1: [3, 4], p2: [7, 5], tone: "ink" },
      ],
      points: [
        { at: [3, 4], label: "A (3, 4)", tone: "a" },
        { at: [7, 5], label: "A' (7, 5)", tone: "result" },
      ],
      caption: "Point A at (3, 4) and its image A' at (7, 5): the slide carries A 4 to the right (x: 3 + 4 = 7) and 1 up (y: 4 + 1 = 5). Every point under this translation makes the same journey, (x + 4, y + 1).",
    },
    paired: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      lines: [
        { p1: [6, 2], p2: [3, 6], tone: "ink" },
      ],
      points: [
        { at: [6, 2], label: "B (6, 2)", tone: "a" },
        { at: [3, 6], label: "B' (3, 6)", tone: "result" },
      ],
      caption: "Point B at (6, 2) and its image B' at (3, 6): 3 left (x: 6 − 3 = 3) and 4 up (y: 2 + 4 = 6), the rule (x − 3, y + 4).",
    },
  },
};

export const U07L7_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Point A (2, 5) is translated 3 right and 2 up. Write A'.",
    answer: "(5, 7)", accept: ["(5,7)"],
    hints: [
      "Right changes which coordinate, and up changes which?",
      "x: 2 + 3; y: 5 + 2.",
      "A' = (5, 7).",
    ],
    wrongFeedback:
      "Right adds to x, up adds to y: (2 + 3, 5 + 2) = (5, 7).",
  },
  {
    n: 2, type: "mc",
    question: "The translation (x - 2, y + 4) moves every point:",
    choices: [
      "2 right and 4 up",
      "2 left and 4 down",
      "2 left and 4 up",
      "4 left and 2 up",
    ],
    answer: "2 left and 4 up",
    hints: [
      "Read the rule piece by piece: what happens to x, then to y?",
      "x - 2 means left 2; y + 4 means up 4.",
      "2 left and 4 up - the third choice.",
    ],
    wrongFeedback:
      "Read the rule piece by piece: x - 2 is 2 left; y + 4 is 4 up - 2 left and 4 up.",
  },
  {
    n: 3, type: "short",
    question: "Point B (7, 3) is translated 5 left and 1 down. Write B'.",
    answer: "(2, 2)", accept: ["(2,2)"],
    hints: [
      "Left and down both subtract - from which coordinates?",
      "x: 7 - 5; y: 3 - 1.",
      "B' = (2, 2).",
    ],
    wrongFeedback:
      "Left and down both subtract: (7 - 5, 3 - 1) = (2, 2).",
  },
  {
    n: 4, type: "mc",
    question: "Point (4, 6) is translated to (9, 6). The translation is:",
    choices: [
      "(x + 5, y + 0) - 5 right",
      "(x + 0, y + 5) - 5 up",
      "(x - 5, y + 0) - 5 left",
      "(x + 5, y + 5)",
    ],
    answer: "(x + 5, y + 0) - 5 right",
    hints: [
      "Compare the pairs: which coordinate changed, and by how much?",
      "x went 4 -> 9 (add 5); y stayed 6 (add 0).",
      "5 right, no vertical move - the first choice.",
    ],
    wrongFeedback:
      "Compare the pairs: x changed 4 to 9 (+5) and y did not change - (x + 5, y + 0), 5 right.",
    visual: {
      kind: "graph",
      xRange: [0, 12],
      yRange: [0, 10],
      points: [
        { at: [4, 6], label: "(4, 6)", tone: "a" },
        { at: [9, 6], label: "(9, 6)", tone: "b" },
      ],
      caption: "The start point (4, 6) and its image (9, 6) on the plane: the image sits on the SAME row, 5 columns to the right. Compare the pairs coordinate by coordinate — which coordinate changed, and by how much?",
    },
  },
  {
    n: 5, type: "short",
    question:
      "A marker sits at (3, 3) on a treasure map. The next clue slides it 6 right and 3 up. Then a second clue slides it 2 left. Where is the marker after both slides? (Combined translation.)",
    answer: "(7, 6)", accept: ["(7,6)"],
    hints: [
      "Do the slides one at a time, writing the new pair after each.",
      "After slide 1: x: 3 + 6 = 9, y: 3 + 3 = 6, giving (9, 6). Slide 2 changes only x.",
      "(7, 6) - first slide (9, 6); second slide (9 - 2, 6) = (7, 6). Net effect: 4 right and 3 up.",
    ],
    wrongFeedback:
      "Slide one at a time: (3, 3) -> (9, 6) -> (7, 6). (Net effect: 4 right and 3 up.)",
  },
  {
    n: 6, type: "short",
    question:
      "A triangle has vertices (2, 2), (6, 2), (2, 4). It is translated 3 right and 5 up. List the three image vertices in the same order.",
    answer: "(5, 7); (9, 7); (5, 9)",
    accept: ["(5, 7), (9, 7), (5, 9)", "(5,7); (9,7); (5,9)", "(5,7), (9,7), (5,9)"],
    hints: [
      "Apply (x + 3, y + 5) to one vertex at a time, in order.",
      "(2, 2) -> (5, 7); (6, 2) -> (9, 7); (2, 4) -> (5, 9).",
      "Images: (5, 7), (9, 7), (5, 9).",
    ],
    wrongFeedback:
      "Apply (x + 3, y + 5) to every vertex, in order: (5, 7); (9, 7); (5, 9). Missing one vertex leaves the image unfinished.",
    visual: {
      kind: "graph",
      xRange: [0, 12],
      yRange: [0, 12],
      polygons: [
        {
          points: [
            [2, 2],
            [6, 2],
            [2, 4],
          ],
          tone: "a",
        },
      ],
      points: [
        { at: [2, 2], label: "(2, 2)", tone: "a" },
        { at: [6, 2], label: "(6, 2)", tone: "a" },
        { at: [2, 4], label: "(2, 4)", tone: "a" },
      ],
      caption: "The triangle before the slide: vertices (2, 2), (6, 2) and (2, 4). The translation (x + 3, y + 5) moves EVERY vertex the same way — apply it to one vertex at a time, in this order.",
    },
  },
  {
    n: 7, type: "short",
    question:
      "A square has vertices (4, 4), (7, 4), (7, 7), (4, 7). It is translated 4 left and 2 down. List the four image vertices in the same order.",
    answer: "(0, 2); (3, 2); (3, 5); (0, 5)",
    accept: ["(0, 2), (3, 2), (3, 5), (0, 5)", "(0,2); (3,2); (3,5); (0,5)", "(0,2), (3,2), (3,5), (0,5)"],
    hints: [
      "The rule is (x - 4, y - 2) - apply it vertex by vertex.",
      "(4, 4) -> (0, 2); (7, 4) -> (3, 2); (7, 7) -> (3, 5); (4, 7) -> (0, 5).",
      "Images: (0, 2), (3, 2), (3, 5), (0, 5).",
    ],
    wrongFeedback:
      "Apply (x - 4, y - 2) to every vertex, in order: (0, 2); (3, 2); (3, 5); (0, 5).",
    visual: {
      kind: "graph",
      xRange: [0, 10],
      yRange: [0, 10],
      polygons: [
        {
          points: [
            [4, 4],
            [7, 4],
            [7, 7],
            [4, 7],
          ],
          tone: "a",
        },
      ],
      points: [
        { at: [4, 4], label: "(4, 4)", tone: "a" },
        { at: [7, 4], label: "(7, 4)", tone: "a" },
        { at: [7, 7], label: "(7, 7)", tone: "a" },
        { at: [4, 7], label: "(4, 7)", tone: "a" },
      ],
      caption: "The square before the slide: vertices (4, 4), (7, 4), (7, 7) and (4, 7). The rule is (x − 4, y − 2) — subtract from every vertex in the same order, and the image keeps the square's size and shape.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For the translation (x + 2, y + 3), Dana computes the image of (5, 4) as (8, 6), saying \"I added 2 and 3 together to get 5, then added... it came out (8, 6).\" Find Dana's mistake and write the correct image.",
    answer: "(7, 7) - Dana swapped the addends: the rule adds 2 to x and 3 to y, giving (5 + 2, 4 + 3) = (7, 7).",
    accept: ["(7, 7)", "(7,7)"],
    hints: [
      "In (x + a, y + b), which number belongs to x and which to y?",
      "Check Dana's x: 5 -> 8 is +3, but the rule says x + 2. Check her y: 4 -> 6 is +2, but the rule says y + 3. She swapped the addends.",
      "Correct image: (7, 7).",
    ],
    wrongFeedback:
      "In (x + a, y + b), the first number always belongs to x and the second to y. Dana added 3 to x and 2 to y - the moves traded places. Keep each move with its own coordinate.",
    visual: {
      kind: "graph",
      xRange: [0, 12],
      yRange: [0, 10],
      points: [
        { at: [5, 4], label: "(5, 4)", tone: "a" },
        { at: [8, 6], label: "Dana's (8, 6)", tone: "attention", ring: true },
      ],
      caption: "The start point (5, 4) and Dana's claimed image (8, 6), ringed. Measure her two moves on the plane: from (5, 4) to (8, 6) the across move grew by 3 and the up move by 2 — but the rule (x + 2, y + 3) assigns those numbers the other way round.",
    },
  },
  {
    n: 9, type: "short",
    question:
      "A sticker at (8, 9) is moved to (5, 4). Describe the translation in words and as a rule (x + a, y + b).",
    answer: "3 left and 5 down; rule (x - 3, y - 5)",
    accept: ["3 left, 5 down; (x - 3, y - 5)"],
    hints: [
      "Compare x's first: 8 to 5 is what change, and in which direction?",
      "x fell by 3 -> left 3. y fell from 9 to 4, by 5 -> down 5.",
      "3 left, 5 down; (x - 3, y - 5).",
    ],
    wrongFeedback:
      "Compare start and end: x fell 8 to 5 (3 left), y fell 9 to 4 (5 down) - 3 left and 5 down; rule (x - 3, y - 5).",
    visual: {
      kind: "graph",
      xRange: [0, 12],
      yRange: [0, 12],
      points: [
        { at: [8, 9], label: "(8, 9)", tone: "a" },
        { at: [5, 4], label: "(5, 4)", tone: "b" },
      ],
      caption: "The sticker's start (8, 9) and its landing (5, 4): the landing sits 3 columns to the LEFT and 5 rows DOWN. Describe each coordinate's change separately — x first, then y — in words and as a rule.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - full polygon tracking",
    question:
      "A rectangle has vertices, in order, (1, 6), (6, 6), (6, 9), (1, 9). It is translated 5 right and 4 down. List all four image vertices in order, and state the image's side lengths.",
    answer:
      "(6, 2); (11, 2); (11, 5); (6, 5) - side lengths unchanged: 5 units (horizontal) and 3 units (vertical)",
    accept: [
      "(6, 2), (11, 2), (11, 5), (6, 5)",
      "(6,2); (11,2); (11,5); (6,5)",
      "(6, 2); (11, 2); (11, 5); (6, 5)",
      "(6, 2); (11, 2); (11, 5); (6, 5) - side lengths unchanged: 5 units (horizontal) and 3 units (vertical)",
    ],
    hints: [
      "Write the rule first: right 5, down 4 -> (x + 5, y - 4).",
      "Apply it to each vertex in order: (1, 6) -> (6, 2); (6, 6) -> (11, 2); (6, 9) -> (11, 5); (1, 9) -> (6, 5).",
      "Images (6, 2), (11, 2), (11, 5), (6, 5); sides 11 - 6 = 5 and 5 - 2 = 3, exactly the original's - a translation never changes size or shape.",
    ],
    wrongFeedback:
      "Coordinates tell position, not size. The translated image is congruent to the original: same side lengths, same angles, new address.",
    visual: {
      kind: "graph",
      xRange: [0, 8],
      yRange: [0, 12],
      polygons: [
        {
          points: [
            [1, 6],
            [6, 6],
            [6, 9],
            [1, 9],
          ],
          tone: "a",
        },
      ],
      points: [
        { at: [1, 6], label: "(1, 6)", tone: "a" },
        { at: [6, 6], label: "(6, 6)", tone: "a" },
        { at: [6, 9], label: "(6, 9)", tone: "a" },
        { at: [1, 9], label: "(1, 9)", tone: "a" },
      ],
      caption: "The rectangle before the slide: vertices (1, 6), (6, 6), (6, 9) and (1, 9) in order — 5 units wide and 3 units tall. Apply (x + 5, y − 4) to each vertex in order; a translation changes the address, never the side lengths.",
    },
  },
];
