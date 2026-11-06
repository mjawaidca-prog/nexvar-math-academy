// Lesson G2U07 L5 - transcribed from curriculum/content/G2U07-shapes-attributes.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U07L5_GOAL =
  "I can tell if a shape slid, turned, or flipped.";

export const G2U07L5_VOCAB = [
  { term: "Slide", def: "a move straight across, up, or down. The shape does not turn." },
  { term: "Turn", def: "a move that spins a shape around a point." },
  { term: "Flip", def: "a move that turns a shape over, like a mirror image." },
  { term: "Attribute", def: "a feature of a shape, like its sides or vertices. Attributes do not change when a shape moves." },
];

export const G2U07L5_TEACHING = {
  workedExample:
    "An arrow points up. It slides to the right. Step 1: A slide moves a shape without turning it. Step 2: The arrow still points up - only its place changed. Now the arrow turns a quarter turn (one corner of a square). Step 3: It points right now. Its place AND its pointing changed - but the arrow itself is the same shape.",
  selfExplanation: {
    prompt: "After a slide or a turn, a shape's sides and vertices:",
    choices: [
      "grow by 1",
      "stay the same",
      "disappear",
    ],
    answer: "stay the same",
  },
  paired: "A triangle has 3 vertices. The triangle slides down the page. How many vertices does it have now? -> 3 vertices",
  faded:
    "\"A square turns. It still has ___ sides and ___ vertices.\" -> 4; 4",
  visuals: {
    workedExample: { kind: "polygons", shapes: [{ preset: "scaleneTriangle", label: "the shape" }, { preset: "scaleneTriangle", rotate: 90, label: "after a quarter turn" }], caption: "The same shape, slid and then turned a quarter turn. Its place and its pointing changed — its sides and vertices did not." } satisfies VisualSpec,
  },
};

export const G2U07L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A flag points left. It slides down the page. Which way does it point now?",
    answer: "Left", accept: ["left"],
    hints: [
      "In a slide, does the shape turn?",
      "The flag moves down the page but keeps pointing the same way.",
      "After the slide, the flag points ___.",
    ],
    wrongFeedback:
      "A slide moves a shape without turning it. The flag only changed its place, so it still points left.",
  },
  {
    n: 2, type: "short",
    question: "A triangle has 3 sides. It turns on the page. How many sides does it have now?",
    answer: "3 sides", accept: ["3"],
    visual: { kind: "polygons", shapes: [{ preset: "scaleneTriangle", rotate: 180, label: "after a turn" }], caption: "The triangle turned on the page. Count its sides now: still 3." },
    hints: [
      "Does turning a shape add any sides?",
      "Count the triangle's sides before and after in your mind: the count cannot change.",
      "The triangle still has ___ sides.",
    ],
    wrongFeedback:
      "Turning moves the shape; it does not add or remove sides. The triangle still has 3 sides.",
  },
  {
    n: 3, type: "mc",
    question: "A shape moves straight across. It does not turn. The move is a:",
    choices: ["slide", "flip", "turn"], answer: "slide",
    hints: [
      "Name each move: which one goes straight without turning or flipping?",
      "A turn spins the shape; a flip turns it over. Straight across is the third move.",
      "The move is a ___.",
    ],
    wrongFeedback:
      "Straight across with no turning is a slide. A turn spins; a flip turns the shape over.",
  },
  {
    n: 4, type: "short",
    question: "A square turns a full turn. Does it still have 4 vertices?",
    answer: "Yes", accept: ["Yes - 4 vertices", "4 vertices"],
    hints: [
      "What does a turn change: the pointing, or the shape itself?",
      "Only the pointing. The corners are all still there.",
      "The square still has ___ vertices.",
    ],
    wrongFeedback:
      "A turn changes where the shape points, not what it is. The square keeps its 4 vertices.",
  },
  {
    n: 5, type: "short",
    question: "A fish sticker faces left. Mia flips it over. Which way does the fish face now?",
    answer: "Right", accept: ["right"],
    hints: [
      "A flip makes a mirror image. In a mirror, left and right do what?",
      "The fish faced left; its mirror image faces the opposite way.",
      "The fish now faces ___.",
    ],
    wrongFeedback:
      "A flip makes a mirror image: left and right swap places. The fish now faces right.",
  },
  {
    n: 6, type: "short",
    question: "Boot prints flip at each step: left foot, right foot. After a flip, is the boot shape the same size?",
    answer: "Yes", accept: ["Yes - the same size", "the same size"],
    hints: [
      "Does a flip stretch or shrink a shape?",
      "The boot turns over and lands the same shape, just mirrored.",
      "After the flip, the boot shape is the ___ size.",
    ],
    wrongFeedback:
      "A flip turns a shape over. It does not stretch or shrink it, so the size stays the same.",
  },
  {
    n: 7, type: "mc",
    question: "A shape is flipped. What is true?",
    choices: ["It has more sides", "Its attributes stay the same", "It gets bigger"], answer: "Its attributes stay the same",
    hints: [
      "What happens to sides and vertices when any move happens?",
      "Moves change place and pointing - never the counts.",
      "After a flip, its attributes stay the ___.",
    ],
    wrongFeedback:
      "Slides, turns, and flips never change a shape's attributes. Its sides and vertices stay the same.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jay slides a triangle. Jay says: \"It has 4 sides now, because it moved.\" Is Jay right?",
    answer: "No", accept: ["No. It still has 3 sides", "3 sides", "No - 3 sides", "No, still 3 sides"],
    hints: [
      "Jay's claim: moving added a side. Can a move add a side?",
      "Slide the triangle in your mind and count: 1, 2, 3 - no new side appears.",
      "Jay is wrong: the triangle still has ___ sides.",
    ],
    wrongFeedback:
      "Moving a shape does not change the shape. A slide keeps every side: the triangle still has 3 sides.",
  },
  {
    n: 9, type: "short",
    question: "An artist turns a square tile, then flips the next tile. After the flip, how many sides does the tile have?",
    answer: "4 sides", accept: ["4"],
    hints: [
      "The tile is a square. How many sides does a square have?",
      "The turn and the flip move tiles; they do not change side counts.",
      "After the flip, the tile has ___ sides.",
    ],
    wrongFeedback:
      "Turns and flips change a tile's place and pointing only. A square tile keeps its 4 sides.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A pentagon is flipped. How many vertices does it have after the flip?",
    answer: "5 vertices", accept: ["5"],
    visual: { kind: "polygons", shapes: [{ preset: "regularPentagon", vertexDots: true, flip: true, label: "after the flip" }], caption: "The pentagon flipped over. Count the vertices (the dots): still 5. Moving a shape never changes its counts." },
    hints: [
      "How many vertices does a pentagon have before any move?",
      "A flip mirrors the shape; every vertex is still there.",
      "After the flip, the pentagon has ___ vertices.",
    ],
    wrongFeedback:
      "A pentagon has 5 vertices, and a flip does not change attributes. It still has 5 vertices.",
  },
];
