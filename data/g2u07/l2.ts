// Lesson G2U07 L2 - transcribed from curriculum/content/G2U07-shapes-attributes.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U07L2_GOAL =
  "I can sort shapes into groups using 2 attributes at once.";

export const G2U07L2_VOCAB = [
  { term: "Sort", def: "to put things into groups that follow a rule." },
  { term: "Attribute", def: "a feature you can sort by: shape, size, colour, or number of sides." },
  { term: "Rule", def: "the words that say what belongs in a group." },
  { term: "Group", def: "the set of shapes that fit one rule." },
];

export const G2U07L2_TEACHING = {
  workedExample:
    "Sort these shapes into the group \"big triangles\": a big triangle, a small triangle, a big square. Step 1: The rule uses 2 attributes: size (big) and shape (triangle). A shape must pass BOTH checks to belong. Step 2: Big triangle: big - yes, triangle - yes - it belongs. Step 3: Small triangle fails size. Big square fails shape. Only the big triangle goes in the group.",
  selfExplanation: {
    prompt: "A shape belongs in the group \"big triangles\" when it is:",
    choices: [
      "big, or a triangle",
      "big AND a triangle",
      "any big shape",
    ],
    answer: "big AND a triangle",
  },
  paired: "Does a small circle belong in the group \"small circles\"? -> Yes - it passes both checks: small, and a circle",
  faded:
    "\"Group rule: 'red shapes with 4 sides.' A red square passes check 1 (red) and check 2 (___ sides).\" -> 4",
  visuals: {
    workedExample: { kind: "polygons", sharedScale: true, shapes: [{ preset: "equilateralTriangle", w: 6, h: 5.2, label: "big triangle" }, { preset: "equilateralTriangle", w: 3, h: 2.6, label: "small triangle" }, { preset: "square", w: 5, h: 5, label: "big square" }], caption: "The group is \"big triangles\" — 2 checks. The big triangle passes both. The small triangle fails size; the big square fails shape. Only the big triangle belongs." } satisfies VisualSpec,
  },
};

export const G2U07L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Shapes are sorted by number of sides. A triangle goes with shapes that have how many sides?",
    answer: "3 sides", accept: ["3"],
    hints: [
      "The rule sorts by sides. How many sides does a triangle have?",
      "Put the triangle with shapes that share its side count.",
      "A triangle goes with shapes that have ___ sides.",
    ],
    wrongFeedback:
      "The rule sorts by sides, and a triangle has 3 sides. It goes with the other 3-sided shapes.",
  },
  {
    n: 2, type: "short",
    question: "The group is \"all shapes with 4 sides.\" A square has 4 sides. Does the square belong?",
    answer: "Yes",
    hints: [
      "What does the rule ask for?",
      "Check the square: count its sides - 4. The rule wants 4 sides.",
      "The square matches the rule, so it ___ (belongs / does not belong).",
    ],
    wrongFeedback:
      "Check the square against the rule: 4 sides - it matches, so it belongs in the group.",
  },
  {
    n: 3, type: "mc",
    question: "Which rule uses 2 attributes?",
    choices: ["All red shapes", "All big triangles", "All shapes"], answer: "All big triangles",
    hints: [
      "An attribute is one feature, like colour or size. Count features in each rule.",
      "A: colour only - 1. C: no feature - 0. B: size and shape - count them.",
      "The rule with 2 attributes is ___.",
    ],
    wrongFeedback:
      "Count the features in each rule. \"Big triangles\" names size AND shape - 2 attributes. A names only colour; C names none.",
  },
  {
    n: 4, type: "short",
    question: "Groups are \"small circles\" and \"big circles.\" A big circle goes in which group?",
    answer: "Big circles", accept: ["big circles"],
    hints: [
      "Both groups hold circles. Which attribute is different between the groups?",
      "The shape is a circle, and its size is big. Match the size.",
      "The big circle goes in the group of ___ circles.",
    ],
    wrongFeedback:
      "Both groups are circles, so check the size attribute: the circle is big, so it goes with the big circles.",
  },
  {
    n: 5, type: "short",
    question: "Ana sorts buttons. Pile 1: \"big and round.\" Pile 2: \"small and round.\" A big round button goes in which pile?",
    answer: "Pile 1 - big and round", accept: ["Pile 1", "pile 1"],
    hints: [
      "What are the button's 2 attributes?",
      "Pile 1 wants big and round; pile 2 wants small and round. The button is big.",
      "The big round button goes in pile ___.",
    ],
    wrongFeedback:
      "Check both attributes: the button is big, and it is round. Pile 1 matches both.",
  },
  {
    n: 6, type: "short",
    question: "A shape is a small square. Groups: \"small shapes with 4 sides\" and \"small shapes with 3 sides.\" Which group fits?",
    answer: "Small shapes with 4 sides", accept: ["small shapes with 4 sides"],
    visual: { kind: "polygons", sharedScale: true, shapes: [{ preset: "square", w: 3, h: 3, label: "small square — 4 sides" }, { preset: "equilateralTriangle", w: 3, h: 2.6, label: "small triangle — 3 sides" }], caption: "Both shapes are small. The square has 4 sides, so it fits the group \"small shapes with 4 sides.\"" },
    hints: [
      "Name the shape's 2 attributes first: its size and its side count.",
      "A square has 4 sides. One group wants 4 sides, the other wants 3.",
      "The small square fits \"small shapes with ___ sides.\"",
    ],
    wrongFeedback:
      "The shape is small, and a square has 4 sides. It fits the group that matches both attributes.",
  },
  {
    n: 7, type: "mc",
    question: "Sam sorts by colour and number of sides. A red shape with 5 sides goes with:",
    choices: ["Red shapes with 3 sides", "Blue shapes with 5 sides", "Red shapes with 5 sides"], answer: "Red shapes with 5 sides",
    hints: [
      "The shape must pass 2 checks. What are its colour and side count?",
      "A fails the side count. B fails the colour. Check C against both.",
      "The matching group is ___.",
    ],
    wrongFeedback:
      "The shape must match on BOTH attributes: red, and 5 sides. Only C matches both.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kim sorts shapes into \"big\" and \"small\" piles. Kim says, \"I sorted by 2 attributes.\" Is Kim right?",
    answer: "No", accept: ["No. Big and small is 1 attribute: size", "1 attribute", "No - 1 attribute", "No, only 1"],
    hints: [
      "An attribute is a feature. Is \"big\" one feature or two?",
      "Big and small are opposite ends of ONE feature: size. Kim used no second feature.",
      "Kim is wrong: she sorted by ___ attribute(s).",
    ],
    wrongFeedback:
      "Big/small are the two ends of ONE attribute - size. Sorting by 2 attributes needs 2 different features, like size and shape.",
  },
  {
    n: 9, type: "short",
    question: "Piles are \"4 sides and blue\" and \"4 sides and red.\" A blue shape with 4 sides goes in which pile?",
    answer: "\"4 sides and blue\"", accept: ["4 sides and blue"],
    hints: [
      "The piles match on sides. Which attribute tells them apart?",
      "The shape's colour is blue. Find the pile whose rule says blue.",
      "The blue 4-sided shape goes in the pile \"4 sides and ___.\"",
    ],
    wrongFeedback:
      "Check the shape against both piles: it has 4 sides, and its colour is blue. The blue pile matches both attributes.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "The rule is \"small squares.\" One shape is a small square. One shape is a big square. One shape is a small circle. Which shape fits the rule?",
    answer: "The small square", accept: ["small square"],
    hints: [
      "The rule has 2 checks. Say them out loud.",
      "Test each shape: the big square passes \"square\" but fails \"small.\" The small circle passes \"small\" but fails \"square.\"",
      "The shape that passes both checks is the ___ square.",
    ],
    wrongFeedback:
      "The rule has 2 checks: small, and square. The big square fails the size check and the small circle fails the shape check. Only the small square passes both.",
  },
];
