// Lesson G3U10 L4 - transcribed from curriculum/content/G3U10-angles.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U10L4_GOAL =
  "I can test an angle with the corner of a book or a sheet of paper: if it matches exactly, it is a right angle - a right angle measures 90° - and I can find right angles all around me.";

export const G3U10L4_VOCAB = [
  { term: "Right angle", def: "an angle that matches the corner of a book or a sheet of paper exactly. A right angle measures 90°." },
  { term: "Referent", def: "a known angle you picture, or carry with you, to compare other angles with." },
  { term: "Degree", def: "a unit used to measure angles. The right angle is 90 degrees, written 90°." },
  { term: "Square corner", def: "a corner that matches a right angle exactly, like the corners of a page or a tile." },
];

export const G3U10L4_TEACHING = {
  workedExample:
    "Take the corner of a sheet of paper. That corner is our referent - a right angle. A right angle measures 90°. Step 1: Test the corner of a book. Lay the paper corner into it: the arms match exactly, edge for edge. Step 2: The book's corner is a right angle too (90°). Step 3: Test a door opened wide. The paper corner fits inside the door's opening with room left over - the door's opening is wider than the referent, so it is NOT a right angle. Say it plainly: exact match = right angle. Wider or narrower than the referent = not a right angle, whatever direction it points.",
  selfExplanation: {
    prompt: "An angle is a right angle only if...",
    choices: [
      "It matches the corner of a book exactly",
      "It is a big angle",
    ],
    answer: "It matches the corner of a book exactly",
  },
  paired: "You test the corner of a floor tile with the paper corner. It matches exactly. What is the tile's corner? -> A right angle (90°)",
  faded:
    "\"A right angle measures ___°. We test for one with the corner of a ___\" -> 90; sheet of paper",
  visuals: {
    workedExample: { kind: "polygons", shapes: [{ preset: "rectangle", w: 6, h: 4, label: "corner of a book", rightAngles: [0, 1, 2, 3] }], caption: "The paper corner is our referent. Laid into the book's corner, the arms match exactly, edge for edge — so the book's corner is a right angle: 90°." } satisfies VisualSpec,
    paired: { kind: "polygons", shapes: [{ preset: "square", label: "corner of a floor tile", rightAngles: [0, 1, 2, 3] }], caption: "The tile's corner matches the paper corner exactly. An exact match is a right angle (90°)." } satisfies VisualSpec,
  },
};

export const G3U10L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What angle does the corner of a sheet of paper make?",
    answer: "A right angle", accept: ["Right angle", "right angle"],
    hints: [
      "The paper corner is our referent - the special angle this lesson is built on.",
      "It is the angle other corners are tested against.",
      "Name the referent angle.",
    ],
    wrongFeedback:
      "The corner of a sheet of paper is our referent - the right angle itself, the angle all others are tested against.",
  },
  {
    n: 2, type: "short",
    question: "How many degrees is a right angle?",
    answer: "90°", accept: ["90", "90 degrees"],
    hints: [
      "The right angle has one special measure in this unit.",
      "It is written with the degree symbol: ___.",
      "Recall the measure of the book-corner angle.",
    ],
    wrongFeedback:
      "A right angle measures 90 degrees - written 90°. That is the book corner's measure.",
  },
  {
    n: 3, type: "mc",
    question: "Which of these is a right angle?",
    choices: ["The corner of a window", "The opening of a door opened wide", "The opening of scissors opened a crack", "The slope of a slide"], answer: "The corner of a window",
    hints: [
      "A right angle matches the book corner exactly. Test each choice against it in your mind.",
      "B is wider than the corner; C and D are narrower.",
      "Find the square corner.",
    ],
    wrongFeedback:
      "Test each choice against the book corner. Only the window corner matches it exactly; the wide door is wider, and the crack and the slide are narrower.",
  },
  {
    n: 4, type: "short",
    question: "A clock shows 3:00. One hand points up and the other hand points to the side. What angle do the hands make?",
    answer: "A right angle", accept: ["Right angle", "right angle"],
    hints: [
      "Picture the hands: up and to the side make a corner shape.",
      "That corner is one of our referents - it matches the book corner.",
      "Name the angle the clock hands make.",
    ],
    wrongFeedback:
      "Up and to the side make a square corner, exactly like the book corner. The 3:00 hands make a right angle.",
  },
  {
    n: 5, type: "short",
    question: "An angle is wider than the corner of a book. Is it a right angle?",
    answer: "No", accept: ["no", "No, it is not"],
    hints: [
      "What must an angle do to be a right angle?",
      "Wider than the referent means the match fails - the referent fits inside with room to spare.",
      "Answer with yes or no.",
    ],
    wrongFeedback:
      "A right angle must match the referent EXACTLY. Wider than the book corner fails the test, so the answer is no.",
  },
  {
    n: 6, type: "short",
    question: "You test an angle with the corner of a page. It matches exactly, edge for edge. What is the angle called?",
    answer: "A right angle", accept: ["Right angle", "right angle"],
    visual: { kind: "polygons", shapes: [{ preset: "square", label: "the tested angle", rightAngles: [0, 1, 2, 3] }], caption: "It matches the page corner exactly, edge for edge — and an exact match with the referent has a special name." },
    hints: [
      "An exact match with the referent has a special name.",
      "The page corner is the referent itself.",
      "Name an angle that matches the referent exactly.",
    ],
    wrongFeedback:
      "An exact match with the paper corner - edge for edge - is the definition of a right angle.",
  },
  {
    n: 7, type: "short",
    question: "Look at a closed door. Its top corner is a square corner, and the opening the door makes with the wall when it is half open is not. Which one is a right angle?",
    answer: "The door's top corner", accept: ["The top corner", "The door's top corner is a right angle"],
    visual: { kind: "polygons", shapes: [{ preset: "rectangle", w: 4, h: 7, label: "a closed door — top corners", rightAngles: [0, 1] }], caption: "The door's top corners are square corners — they match the book corner. The half-open door's opening is narrower than the referent and does not match." },
    hints: [
      "Test both against the book corner in your mind.",
      "A half-open door's opening is narrower than the referent. A square corner matches it.",
      "Name the one that matches exactly.",
    ],
    wrongFeedback:
      "Square corners match the book corner exactly; a half-open door's opening does not. The door's top corner is the right angle.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Sue says: \"This angle cannot be a right angle. It points to the left, and right angles point right.\" The angle matches the corner of a book exactly. Why is Sue wrong?",
    choices: ["\"Right\" does not name a direction - the angle matches the book corner exactly, so it is a right angle (90°)", "Sue is right - right angles must point to the right", "It is a right angle only if it points up"], answer: "\"Right\" does not name a direction - the angle matches the book corner exactly, so it is a right angle (90°)",
    hints: [
      "What decides a right angle - the way it points, or the test it passes?",
      "The angle in the question passes the exact-match test.",
      "Say what \"right\" really names, and why direction does not matter.",
    ],
    wrongFeedback:
      "Right names the match, not the direction. If it matches the book corner exactly, it is a right angle pointing any way at all.",
  },
  {
    n: 9, type: "mc",
    question: "Which of these is NOT a right angle?",
    choices: ["The corner of a tile", "The corner of a capital letter L", "The opening of a book opened as wide as it can go", "The corner of a picture frame"], answer: "The opening of a book opened as wide as it can go",
    hints: [
      "Three choices are square corners; one is an opening that fails the test.",
      "A, B, and D would each match the paper corner.",
      "Find the opening that opens wider than the referent.",
    ],
    wrongFeedback:
      "Three choices are square corners that would match the paper corner. A book opened as wide as it can go opens far past the referent - it is not a right angle.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Test three corners with the corner of a sheet of paper. Corner 1 matches exactly. Corner 2 is wider than the paper corner. Corner 3 is narrower than the paper corner. Which corner is a right angle (90°)?",
    answer: "Corner 1", accept: ["Corner 1 is a right angle", "1"],
    visual: { kind: "polygons", shapes: [{ preset: "square", label: "Corner 1 — matches exactly", rightAngles: [0, 1, 2, 3] }], caption: "Only an exact match makes a right angle. Corner 1 matched the paper corner exactly; Corner 2 was wider and Corner 3 was narrower, so both fail the test." },
    hints: [
      "Only one kind of match makes a right angle. Which corner had it?",
      "Wider and narrower both fail the test.",
      "Name the corner that matched exactly.",
    ],
    wrongFeedback:
      "Only an exact match with the paper corner makes a right angle. Wider and narrower both fail the test - Corner 1 is the one that matched exactly.",
  },
];
