// Lesson MBG6U02 L1 - MB G6 6.SS.7 "Perform a combination of successive
// transformations of 2-D shapes to create a design, and identify and
// describe the transformations." Also serves 6.SS.6 secondarily.
import type { PracticeItem } from "../u04";
import type { MBG6U02LessonData } from "./index";

export const MBG6U02L1_GOAL =
  "I can apply a succession of transformations - translations, reflections and rotations - to a 2-D shape on a coordinate grid, track the image vertices step by step, and describe the transformations I used.";

export const MBG6U02L1_VOCAB = [
  { term: "Translation", def: "a slide: every vertex moves the same distance in the same direction. (x, y) moved right 3 and up 1 becomes (x + 3, y + 1)." },
  { term: "Reflection", def: "a flip over a mirror line. Over the vertical line x = k, (x, y) becomes (2k - x, y). Over the horizontal line y = k, (x, y) becomes (x, 2k - y)." },
  { term: "Rotation", def: "a turn around a centre point. A 180-degree turn around (a, b) sends (x, y) to (2a - x, 2b - y)." },
  { term: "Image", def: "the shape after a transformation. We track a design by writing the image coordinates of each vertex after every step." },
];

export const MBG6U02L1_TEACHING: MBG6U02LessonData["teaching"] = {
  workedExample:
    "On a grid from 0 to 10, a triangle has vertices A(1, 2), B(4, 2) and C(1, 5). Make a design in two steps. Step 1 - translate right 3 and up 1: add 3 to each x and 1 to each y. A becomes (4, 3), B becomes (7, 3), C becomes (4, 6). Step 2 - reflect over the vertical line x = 5: each x becomes 10 - x (because 2 x 5 = 10) and each y stays the same. (4, 3) becomes (6, 3), (7, 3) becomes (3, 3), and (4, 6) becomes (6, 6). Final image: A(6, 3), B(3, 3), C(6, 6). Tracking one vertex at a time, one step at a time, works because a succession of transformations is just a chain - the image of each step is the starting shape for the next step.",
  selfExplanation: {
    prompt: "In the worked example, why must the translation be finished before the reflection is worked out?",
    choices: [
      "Because reflections are always done last in every design",
      "Because translations use bigger numbers than reflections",
      "Because the reflection starts from the translated positions",
    ],
    answer: "Because the reflection starts from the translated positions",
  },
  paired:
    "On a grid from 0 to 10, a triangle has vertices D(4, 1), E(6, 1) and F(4, 3). Step 1 - rotate 90 degrees counterclockwise around D(4, 1): E is 2 right of D, so it lands 2 up from D at (4, 3); F is 2 up from D, so it lands 2 left of D at (2, 1); D stays at (4, 1). Step 2 - translate up 2: D becomes (4, 3), E becomes (4, 5), F becomes (2, 3). -> Final image: D(4, 3), E(4, 5), F(2, 3).",
  faded:
    "On a grid from 0 to 10, a triangle has vertices P(3, 3), Q(6, 3) and R(3, 6). Step 1 - translate right 2: P becomes (5, 3), Q becomes (8, 3), R becomes (5, 6). Step 2 - reflect over the vertical line x = 5, so each x becomes 10 - x: P becomes (5, 3), Q becomes ___, R becomes (5, 6). -> (2, 3)",
};

export const MBG6U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is a translation of a shape on a grid?",
    choices: [
      "A slide where every vertex moves the same distance in the same direction",
      "A flip over a mirror line",
      "A turn around a centre point",
    ],
    answer: "A slide where every vertex moves the same distance in the same direction",
    hints: [
      "Think of sliding a book across a table without turning or flipping it.",
      "In a translation the shape keeps its size, shape and direction - it only changes position.",
      "A translation is a slide: same move for every vertex.",
    ],
    wrongFeedback:
      "A translation is a slide: every vertex moves the same distance in the same direction, so the shape does not turn or flip. A flip is a reflection and a turn is a rotation.",
  },
  {
    n: 2, type: "short",
    question: "On a grid from 0 to 10, one vertex of a design is at (2, 4). Translate it right 3 and up 2. What is its new position? Write it as (x, y).",
    answer: "(5, 6)", accept: ["(5,6)", "5, 6", "x = 5, y = 6"],
    hints: [
      "Right changes the x-coordinate; up changes the y-coordinate.",
      "Add 3 to the x: 2 + 3. Add 2 to the y: 4 + 2.",
      "(2 + 3, 4 + 2) = (5, 6).",
    ],
    wrongFeedback:
      "A translation right 3 adds 3 to x, and up 2 adds 2 to y: (2 + 3, 4 + 2) = (5, 6).",
  },
  {
    n: 3, type: "short",
    question: "On a grid from 0 to 10, one vertex of a design is at (6, 1). Reflect it over the vertical line x = 5. What is its new position? Write it as (x, y).",
    answer: "(4, 1)", accept: ["(4,1)", "4, 1", "x = 4, y = 1"],
    hints: [
      "A reflection over a vertical line changes only the x-coordinate.",
      "Over x = 5, the new x is 10 - old x. The point is 1 unit right of the line, so its image is 1 unit left of the line.",
      "10 - 6 = 4, and y stays 1: (4, 1).",
    ],
    wrongFeedback:
      "Over the vertical line x = 5, x becomes 2 x 5 - x = 10 - 6 = 4, and y does not change. The image is (4, 1) - the point crosses the mirror line by the same distance it started from it.",
  },
  {
    n: 4, type: "mc",
    question: "On a grid from 0 to 10, one vertex of a design is at (3, 7). Reflect it over the horizontal line y = 5. What is its new position?",
    choices: ["(7, 3)", "(3, 3)", "(3, 7)", "(5, 5)"],
    answer: "(3, 3)",
    hints: [
      "A reflection over a horizontal line changes only the y-coordinate.",
      "Over y = 5, the new y is 10 - old y. The x stays 3.",
      "10 - 7 = 3, so the image is (3, 3).",
    ],
    wrongFeedback:
      "Over the horizontal line y = 5, y becomes 2 x 5 - y = 10 - 7 = 3, and x does not change. The image is (3, 3).",
  },
  {
    n: 5, type: "short",
    question: "On a grid from 0 to 10, one vertex of a design is at (1, 3). First translate it right 4, then reflect the result over the vertical line x = 6. What is its final position? Write it as (x, y).",
    answer: "(7, 3)", accept: ["(7,3)", "7, 3", "x = 7, y = 3"],
    hints: [
      "Do the steps in order. Step 1: translate (1, 3) right 4.",
      "After step 1 the point is at (5, 3). Step 2: reflect over x = 6, so x becomes 12 - 5.",
      "12 - 5 = 7, and y stays 3: final position (7, 3).",
    ],
    wrongFeedback:
      "Step 1: (1, 3) translated right 4 is (5, 3). Step 2: reflect over x = 6, so x becomes 2 x 6 - 5 = 7 and y stays 3. Final position: (7, 3).",
  },
  {
    n: 6, type: "short",
    question: "On a grid from 0 to 10, a design has a vertex V at (3, 2) and a vertex P at (5, 2). Rotate P 90 degrees clockwise around V. What is the new position of P? Write it as (x, y).",
    answer: "(3, 0)", accept: ["(3,0)", "3, 0", "x = 3, y = 0"],
    hints: [
      "P is 2 units right of V and on the same row. A clockwise turn swings that gap downward.",
      "After a 90-degree clockwise turn around V, P sits 2 units directly below V.",
      "V is (3, 2), so 2 units below V is (3, 0).",
    ],
    wrongFeedback:
      "P starts 2 units to the right of V(3, 2). Rotating 90 degrees clockwise around V moves P to 2 units below V: (3, 2 - 2) = (3, 0). V itself does not move.",
  },
  {
    n: 7, type: "mc",
    question: "On a grid from 0 to 10, a vertex moves from (2, 2) to (6, 5) in ONE translation. Which translation is it?",
    choices: [
      "Right 3 and up 4",
      "Right 4 and up 3",
      "Left 4 and up 3",
      "Right 4 and down 3",
    ],
    answer: "Right 4 and up 3",
    hints: [
      "Compare the x-coordinates first: 2 becomes 6. Then compare the y-coordinates: 2 becomes 5.",
      "x grew by 4, so the move is right 4. y grew by 3, so the move is up 3.",
      "Right 4 and up 3 sends (2, 2) to (6, 5).",
    ],
    wrongFeedback:
      "From (2, 2) to (6, 5): x increases by 6 - 2 = 4, a move right 4; y increases by 5 - 2 = 3, a move up 3. So the translation is right 4 and up 3.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "On a grid from 0 to 10, a triangle has vertices A(2, 2), B(5, 2) and C(2, 5). First translate the triangle up 3, then reflect the result over the vertical line x = 4. What is the final position of vertex B? Write it as (x, y).",
    answer: "(3, 5)", accept: ["(3,5)", "3, 5", "x = 3, y = 5"],
    hints: [
      "Track only B, one step at a time. Step 1: translate B(5, 2) up 3.",
      "After step 1, B is at (5, 5). Step 2: reflect over x = 4, so x becomes 8 - 5.",
      "8 - 5 = 3, and y stays 5: final position (3, 5).",
    ],
    wrongFeedback:
      "Step 1: B(5, 2) translated up 3 is (5, 5). Step 2: reflect over x = 4, so x becomes 2 x 4 - 5 = 3 and y stays 5. Final position of B: (3, 5).",
  },
  {
    n: 9, type: "mc",
    question: "Nia says: reflecting the point (4, 6) over the horizontal line y = 4 gives (4, 2). Is Nia correct?",
    choices: [
      "No - the reflection is (6, 4)",
      "Yes - over y = 4, y becomes 8 - 6 = 2 and x stays 4",
      "No - a reflection never changes any coordinate",
    ],
    answer: "Yes - over y = 4, y becomes 8 - 6 = 2 and x stays 4",
    hints: [
      "Over a horizontal line, only y changes: new y = 2 x 4 - 6.",
      "2 x 4 - 6 = 2, and x stays 4, giving (4, 2).",
      "That matches what Nia said, so she is correct.",
    ],
    wrongFeedback:
      "Nia is correct. Over the horizontal line y = 4, the new y is 2 x 4 - 6 = 2 and x stays 4, so (4, 6) reflects to (4, 2) - the point is 2 above the line, so its image is 2 below it.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "On a grid from 0 to 10, one vertex of a design is at (3, 6). First translate it left 2, then reflect the result over the horizontal line y = 5. What is its final position?",
    choices: ["(1, 6)", "(5, 4)", "(1, 4)", "(3, 4)"],
    answer: "(1, 4)",
    hints: [
      "Step 1: translate (3, 6) left 2 - only x changes.",
      "After step 1 the point is at (1, 6). Step 2: reflect over y = 5, so y becomes 10 - 6.",
      "10 - 6 = 4, and x stays 1: final position (1, 4).",
    ],
    wrongFeedback:
      "Step 1: (3, 6) translated left 2 is (1, 6). Step 2: reflect over y = 5, so y becomes 2 x 5 - 6 = 4 and x stays 1. Final position: (1, 4).",
  },
];
