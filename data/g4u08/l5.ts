// Lesson G4U08 L5 - transcribed from curriculum/content/G4U08-shape-properties.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U08L5_GOAL =
  "I can use slides, flips, and turns to CHECK a shape's properties, I can tell a real polygon from a close approximation, and I can describe how the faces of a prism meet - parallel or perpendicular.";

export const G4U08L5_VOCAB = [
  { term: "Slide (translation)", def: "moving a shape to a new place without turning or flipping it. The shape looks exactly the same, just somewhere else." },
  { term: "Flip (reflection)", def: "turning a shape over, like a page, so it faces the other way - a mirror image." },
  { term: "Turn (rotation)", def: "spinning a shape around a point, like a clock hand moving." },
  { term: "Face", def: "one flat surface of a solid (3-D) shape. A box has 6 faces." },
];

export const G4U08L5_TEACHING = {
  workedExample:
    "Take a paper triangle with sides 4 cm, 5 cm, 6 cm. Step 1 (slide): Slide it across the desk. Measure again: 4, 5, 6. A slide changes the PLACE, never the properties. Step 2 (flip): Flip it over. Measure again: 4, 5, 6. A flip changes which way it faces, never the lengths or angles. Step 3 (turn): Turn it half a turn. Same measures again. Slides, flips, and turns never change a shape's side lengths or angle sizes - that is exactly why they are perfect checking tools: lay a copy of one side on top of another side (slide it over); if they match exactly, the sides are equal - proven, not guessed. Step 4 (the fake): Now a drawn \"square\" whose measured sides are 6 cm, 6 cm, 6 cm, 5 cm. It resembles a square, but a square's defining property is ALL sides equal - 5 is not equal to 6, so this is a close approximation of a square, not a square. Resembling is not being.",
  selfExplanation: {
    prompt: "Why does sliding a paper copy of a side onto another side PROVE the sides are equal?",
    choices: [
      "Slides never change lengths, so an exact match proves the lengths are equal",
      "Because paper copies are always accurate",
    ],
    answer: "Slides never change lengths, so an exact match proves the lengths are equal",
  },
  paired: "A shape with sides 3 cm, 4 cm, 5 cm is flipped over. What are its side lengths after the flip? -> 3 cm, 4 cm, 5 cm - unchanged",
  faded:
    "\"A turn can change a shape's position, but it can never change its side ___ or its angle ___\" -> lengths; sizes",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [{ preset: "scaleneTriangle", sideLabels: ["4 cm", "5 cm", "6 cm"], label: "paper triangle" }],
      caption: "Slide it, flip it, turn it — the labels never change: 4 cm, 5 cm, 6 cm after every move.",
    } satisfies VisualSpec,
    paired: {
      kind: "polygons",
      shapes: [{ preset: "rightTriangle", sideLabels: ["5 cm", "3 cm", "4 cm"], label: "flipped over" }],
      caption: "Flipped over, the triangle faces the other way — and still measures 3 cm, 4 cm, 5 cm.",
    } satisfies VisualSpec,
  },
};

export const G4U08L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "You slide a paper triangle with sides 5 cm, 6 cm, 7 cm about 10 cm to the right. What are its side lengths after the slide?",
    answer: "Still 5 cm, 6 cm, 7 cm", accept: ["5 cm, 6 cm, 7 cm - unchanged"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "scaleneTriangle", sideLabels: ["5 cm", "6 cm", "7 cm"], label: "slid to the right" }],
      caption: "The triangle only changed its place. Its three measures are the three measures it started with.",
    },
    hints: [
      "What does a slide change - the shape, or where the shape is?",
      "Slides never change lengths; the paper triangle is the same paper triangle, just moved.",
      "So the three measures after the slide are the same three numbers as before: 5, 6, and...",
    ],
    wrongFeedback: "If any length changed in your answer, you described a stretch - stretches are not slides. Slides, flips, and turns keep every measure.",
  },
  {
    n: 2, type: "short",
    question: "A shape with sides 5 cm, 7 cm, 8 cm is flipped over like a page. What are its side lengths after the flip?",
    answer: "Still 5 cm, 7 cm, 8 cm", accept: ["5 cm, 7 cm, 8 cm - unchanged"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "scaleneTriangle", flip: true, sideLabels: ["5 cm", "7 cm", "8 cm"], label: "flipped over" }],
      caption: "The mirror image faces the other way; no side grew or shrank in the flip.",
    },
    hints: [
      "Does turning a page change the words printed on it? What does that tell you about the shape's measures?",
      "A flip makes a mirror image - same lengths, same angles, facing the other way.",
      "The measures after the flip are the measures from before the flip.",
    ],
    wrongFeedback: "A mirror image is not a new size. If your numbers changed, you flipped the numbers, not the shape.",
  },
  {
    n: 3, type: "mc",
    question: "Which action can CHECK that two sides of a shape are equal in length?",
    choices: [
      "Colouring the two sides the same colour",
      "Sliding a paper copy of one side onto the other side to see whether they match exactly",
      "Looking at both sides to judge whether they look the same length",
      "Drawing the shape bigger",
    ],
    answer: "Sliding a paper copy of one side onto the other side to see whether they match exactly",
    hints: [
      "Which option actually COMPARES the two lengths against each other?",
      "Colouring and drawing bigger change the picture, not the evidence. A slide moves a copy without changing its length...",
      "Laying one side's copy exactly on the other is a match test - that is option...",
    ],
    wrongFeedback: "Verification needs a test the shape can FAIL. Colouring and guessing cannot fail - sliding a copy on top can, and that is why it proves something.",
  },
  {
    n: 4, type: "short",
    question: "On a rectangular prism (a box), are the front face and the back face parallel or perpendicular to each other?",
    answer: "Parallel", accept: ["Parallel - opposite faces never meet and run in the same direction"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 6, h: 4, label: "front face" }, { preset: "rectangle", w: 6, h: 4, label: "back face" }],
      caption: "The front and back faces of the prism are the same rectangle, facing each other and never meeting: parallel faces.",
    },
    hints: [
      "Do the front and back faces ever touch each other?",
      "They are opposites: they never meet, like the two walls at either end of a hallway.",
      "Faces that never meet and run the same way have the train-track name.",
    ],
    wrongFeedback: "Perpendicular faces MEET at a square corner. Front and back never meet - they are opposites, and opposites on a prism are parallel.",
  },
  {
    n: 5, type: "short",
    question: "A cardboard box is a rectangular prism. Its bottom face and one side face meet along the bottom edge of the box. Do those two faces meet parallel or perpendicular, and how do you know?",
    answer: "Perpendicular - they meet at a square corner", accept: ["Perpendicular - they meet at a square corner (the edge of a box is a square corner, like the corner of a page stood upright)"],
    hints: [
      "Picture the bottom edge of a real box: what kind of corner do the bottom and the side make there?",
      "The bottom lies flat and the side stands straight up - they meet at a square corner.",
      "Meeting at a square corner is the definition of...",
    ],
    wrongFeedback: "Faces that MEET cannot be parallel - parallel faces never meet at all. These two meet, and the corner they make decides the word.",
  },
  {
    n: 6, type: "short",
    question: "A triangular prism has two triangle faces. Are those two faces parallel or perpendicular to each other?",
    answer: "Parallel", accept: ["Parallel - the two triangle faces are opposite each other, equal, and never meet"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "equilateralTriangle", label: "triangle face 1" }, { preset: "equilateralTriangle", label: "triangle face 2" }],
      caption: "A triangular prism's two triangle faces are equal copies at opposite ends — they never meet, so they are parallel.",
    },
    hints: [
      "Where do the two triangle faces sit in a triangular prism - side by side, or at opposite ends?",
      "They cap the two ends of the prism, facing each other across the solid like a box's front and back.",
      "Opposite faces of a prism have the never-meeting relationship.",
    ],
    wrongFeedback: "Think of a tent shape: the two triangle ends do not touch each other anywhere. Faces that never meet and run the same way are parallel.",
  },
  {
    n: 7, type: "short",
    question: "True or false: turning (rotating) a shape can make its angles bigger.",
    answer: "False", accept: ["False - turns change a shape's position/direction only; angle sizes and side lengths never change under a slide, flip, or turn"],
    hints: [
      "What does a turn actually change about a shape?",
      "Its direction and place - like a clock hand pointing a new way while staying the same hand.",
      "If angles cannot change under a turn, the statement is...",
    ],
    wrongFeedback: "A clock hand does not grow as it turns. Turns move shapes; they never stretch them.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A student draws a four-sided shape that looks like a square. Measuring shows its sides are 6 cm, 6 cm, 6 cm, and 5 cm. She announces: \"It is a square.\" Use the defining properties to correct her.",
    answer: "It is a close approximation of a square, not a square", accept: ["A square's defining property is that ALL four sides are equal (with four right angles). Here one side is 5 cm and the others are 6 cm, so the sides are not all equal. The drawing is a close approximation of a square - it resembles one, but it is not one.", "Not a square", "It is not a square", "No - it is not a square, because one side is 5 cm", "Not a square - a square needs all four sides equal"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "square", points: [[1, 1], [9, 1], [8, 9], [1, 9]], sideLabels: ["6 cm", "6 cm", "5 cm", "6 cm"], equalSideGroups: [[0, 1, 3]], label: "the drawing" }],
      caption: "Three sides carry the tick; the 5 cm side does not. A square needs ALL sides equal — this is a close approximation, not a square.",
    },
    hints: [
      "What property MUST a square have, without exception?",
      "Compare all four measurements: 6, 6, 6, 5 - one of them breaks the rule.",
      "A shape that breaks a defining property but looks the part has a special name from this lesson - it is a close...",
    ],
    wrongFeedback: "\"Looks like\" is not \"is.\" One measurement - the 5 cm side - is enough to disqualify it, because square is an ALL-sides claim.",
  },
  {
    n: 9, type: "short",
    question: "Describe how you could use a TURN to check that the two angles at opposite corners of a parallelogram are equal.",
    answer: "Turn a paper copy half a turn (180°) and lay it over the original so one corner lands exactly on the opposite corner; if the corners match exactly, the angles are equal", accept: ["Trace the parallelogram onto paper (or use a paper copy). Turn the copy half a turn (180°) and lay it over the original so that one corner lands exactly on the opposite corner. If the two angle corners match exactly - the sides lining up along each other - the angles are equal.", "Half-turn a copy onto the opposite corner", "Turn a copy half a turn onto the opposite corner - if it matches exactly, the angles are equal", "Half-turn a paper copy so one corner lands on the opposite corner; an exact match proves the angles equal"],
    hints: [
      "To compare two angles, one must be brought ONTO the other. Which move carries a corner to the OPPOSITE corner of a parallelogram?",
      "A half turn swaps opposite corners. Use a tracing or paper copy so the original stays in place.",
      "After the half turn, the moved corner lands on its opposite - describe what an exact match would look like.",
    ],
    wrongFeedback: "Measuring nothing proves nothing here. The turn must physically carry one angle onto the other so they can be compared - a half turn is the move that reaches the opposite corner.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A rectangular prism has a front face measuring 10 cm by 6 cm. (a) The back face is parallel to the front face. What does the back face measure? (b) The bottom face meets the front face along an edge. Are those two faces parallel or perpendicular?",
    answer: "(a) 10 cm by 6 cm (b) Perpendicular", accept: ["(a) 10 cm by 6 cm - opposite faces of a rectangular prism are parallel AND equal, so the back face matches the front exactly. (b) Perpendicular - neighbouring faces of a box meet at square corners.", "10 cm by 6 cm; perpendicular", "10 by 6; perpendicular", "10 cm by 6 cm, perpendicular"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 5, h: 3, sideLabels: ["10 cm", "6 cm", "10 cm", "6 cm"], label: "front face" }, { preset: "rectangle", w: 5, h: 3, sideLabels: ["10 cm", "6 cm", "10 cm", "6 cm"], label: "back face — same size" }],
      caption: "Opposite faces of a rectangular prism are parallel AND equal, so the back face measures exactly what the front face measures: 10 cm by 6 cm.",
    },
    hints: [
      "Part (a): what does this unit say about OPPOSITE faces of a prism - size as well as direction?",
      "Opposite faces are equal: the back measures the same as the front, 10 by 6. Part (b): do the front and bottom faces meet, and if so, at what kind of corner?",
      "They meet at the box's bottom edge - a square corner - so their relationship is...",
    ],
    wrongFeedback: "Two different relationships were tested: opposites (parallel and EQUAL - part a needs the size, not just the direction word) and neighbours (perpendicular). Give both, with the reason for each.",
  },
];
