// Lesson BCG3U03 L1 - BC Grade 3 "construction of 3D objects"
import type { PracticeItem } from "../u04";
import type { BCG3U03LessonData } from "./index";

export const BCG3U03L1_GOAL =
  "I can build 3D objects from nets and skeletons, and count the faces, edges, and vertices I need.";

export const BCG3U03L1_VOCAB = [
  { term: "Net", def: "a flat pattern of faces joined edge to edge that folds up into a 3D object." },
  { term: "Skeleton", def: "a frame model of a 3D object: sticks for the edges and balls for the vertices." },
  { term: "Face", def: "a flat surface of a 3D object. A cube has 6 faces." },
  { term: "Edge / Vertex", def: "an edge is where two faces meet; a vertex is a corner where edges meet. A cube has 12 edges and 8 vertices." },
];

export const BCG3U03L1_TEACHING: BCG3U03LessonData["teaching"] = {
  workedExample:
    "You want to build a cube skeleton from toothpicks and clay balls. How many of each do you need? Step 1 (what the parts mean): toothpicks are the EDGES — where two faces meet. Clay balls are the VERTICES — the corners. Step 2 (count the edges): a cube has 4 edges around the top face, 4 around the bottom face, and 4 standing up joining them: 4 + 4 + 4 = 12 toothpicks. Step 3 (count the vertices): 4 corners on top and 4 on the bottom: 8 clay balls. Step 4 (the matching net): to cover the same cube with paper you need a net of 6 squares — one for each of its 6 faces.",
  selfExplanation: {
    prompt: "Why does a cube skeleton need 12 toothpicks and not 6?",
    choices: [
      "Toothpicks are edges, and a cube has 12 edges — 6 is its number of faces",
      "Because toothpicks are sold in packs of 12",
      "Because every face needs two toothpicks on it",
    ],
    answer: "Toothpicks are edges, and a cube has 12 edges — 6 is its number of faces",
  },
  paired: "How many clay balls (vertices) does a cube skeleton need? -> 8 (4 corners on top, 4 on the bottom)",
  faded: "\"A cube net needs ___ squares, because a cube has ___ faces.\" -> 6; 6",
};

export const BCG3U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A net for a cube is made of square faces joined edge to edge. How many squares does the net need?",
    answer: "6 squares", accept: ["6"],
    hints: [
      "A net must have exactly one square for every face of the object.",
      "How many faces does a cube have?",
      "A cube has 6 faces, so its net has 6 squares.",
    ],
    wrongFeedback: "The net must cover every face exactly once. A cube has 6 faces, so the net needs 6 squares — no more, no fewer.",
  },
  {
    n: 2, type: "mc",
    question: "Which pattern folds into a cube?",
    choices: ["5 squares in a straight row", "6 circles in a cross shape", "6 squares in a cross shape", "4 squares and 2 circles"], answer: "6 squares in a cross shape",
    hints: [
      "A cube's faces are all squares, and there must be 6 of them.",
      "Circles cannot be faces of a cube, and 5 squares are one face short.",
      "6 squares joined in a cross folds up into a cube.",
    ],
    wrongFeedback: "A cube has 6 square faces. Only the cross of 6 squares has the right number and the right shape of faces.",
  },
  {
    n: 3, type: "short",
    question: "You build a cube skeleton with toothpicks for the edges. How many toothpicks do you need?",
    answer: "12 toothpicks", accept: ["12"],
    hints: [
      "Count the cube's edges: top face, bottom face, and the ones joining them.",
      "4 edges on top + 4 on the bottom + 4 standing up.",
      "4 + 4 + 4 = 12 toothpicks.",
    ],
    wrongFeedback: "Count edges in groups: 4 around the top, 4 around the bottom, 4 joining them — 12 edges, so 12 toothpicks.",
  },
  {
    n: 4, type: "short",
    question: "For the same cube skeleton, how many clay balls do you need for the vertices (corners)?",
    answer: "8 clay balls", accept: ["8"],
    hints: [
      "Count the corners: how many on the top face? How many on the bottom?",
      "4 corners on top and 4 corners on the bottom.",
      "4 + 4 = 8 clay balls.",
    ],
    wrongFeedback: "A cube has 4 top corners and 4 bottom corners: 8 vertices, so 8 clay balls.",
  },
  {
    n: 5, type: "mc",
    question: "Which pattern can NOT fold into a closed cube?",
    choices: ["A cross made of 6 squares", "A row of 4 squares with one square above the second and one below the second", "A straight row of 7 squares", "A staircase of three steps, each step 2 squares wide"], answer: "A straight row of 7 squares",
    hints: [
      "A cube net must have exactly 6 squares — count the squares in each pattern.",
      "Three patterns have 6 squares. One has 7 — one square too many, and a row that long wraps over itself.",
      "The row of 7 squares can never fold into a cube.",
    ],
    wrongFeedback: "A cube has exactly 6 faces, so its net has exactly 6 squares. The row of 7 squares has one too many and cannot fold into a closed cube.",
  },
  {
    n: 6, type: "short",
    question: "A rectangular prism (like a cereal box) — how many faces does it have?",
    answer: "6 faces", accept: ["6"],
    hints: [
      "Count: front, back, left, right, top, bottom.",
      "A box shape has the same face count as a cube.",
      "6 faces.",
    ],
    wrongFeedback: "Count the flat surfaces of a box: front, back, two sides, top, bottom — 6 faces.",
  },
  {
    n: 7, type: "short",
    question: "A triangular prism has two triangle faces and three rectangle faces. How many faces does it have in all?",
    answer: "5 faces", accept: ["5"],
    hints: [
      "Add the two kinds of faces.",
      "2 triangles + 3 rectangles.",
      "2 + 3 = 5 faces.",
    ],
    wrongFeedback: "Add both kinds: 2 triangle faces + 3 rectangle faces = 5 faces in all.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Nia says: \"A cube has 8 edges, because it has 8 corners.\" Find Nia's mistake and give the correct number of edges of a cube.",
    answer: "12 edges", accept: ["12", "8 is the number of vertices (corners). The edges are 4 + 4 + 4 = 12."],
    hints: [
      "Corners are vertices, not edges. Nia used the vertex count.",
      "Count the edges in groups: top, bottom, and the standing ones.",
      "4 + 4 + 4 = 12 edges.",
    ],
    wrongFeedback: "Nia mixed up two counts: 8 is the number of vertices (corners). The edges number 12 — 4 on top, 4 on the bottom, 4 joining them.",
  },
  {
    n: 9, type: "short",
    question: "You build a skeleton of a square-based pyramid (a square base with 4 triangle faces meeting at a point). How many toothpicks (edges) do you need?",
    answer: "8 toothpicks", accept: ["8"],
    hints: [
      "Count the edges of the square base first, then the edges rising to the top point.",
      "The base has 4 edges, and 4 edges rise from the corners to the apex.",
      "4 + 4 = 8 toothpicks.",
    ],
    wrongFeedback: "Count in parts: 4 edges around the square base plus 4 edges rising to the top point = 8 edges, so 8 toothpicks.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) How many faces does a triangular prism have? (b) How many vertices (corners) does a cube have?",
    answer: "(a) 5 (b) 8", accept: ["5; 8", "(a) 5 faces (b) 8 vertices"],
    hints: [
      "For (a): 2 triangles + 3 rectangles. For (b): corners on the top plus corners on the bottom.",
      "(a) Add 2 + 3. (b) Add 4 + 4.",
      "(a) 5 faces. (b) 8 vertices.",
    ],
    wrongFeedback: "Part (a): a triangular prism has 2 triangle faces + 3 rectangle faces = 5 faces. Part (b): a cube has 4 top corners + 4 bottom corners = 8 vertices.",
  },
];
