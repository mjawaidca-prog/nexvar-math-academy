// Lesson G4U08 L1 - transcribed from curriculum/content/G4U08-shape-properties.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U08L1_GOAL =
  "I can describe the sides of a polygon in words: which sides are parallel, which sides are equal in length, and which sides are perpendicular - using measurements, not just looks.";

export const G4U08L1_VOCAB = [
  { term: "Parallel", def: "two sides are parallel when they run in exactly the same direction and never meet, like train tracks. They stay the same distance apart everywhere." },
  { term: "Perpendicular", def: "two sides are perpendicular when they meet at a square corner (a right angle), like the corner of a page." },
  { term: "Equal in length", def: "two sides are equal in length when measuring shows they have exactly the same length - not just when they look the same." },
];

export const G4U08L1_TEACHING = {
  workedExample:
    "One rectangle, measured: top side 6 cm, right side 4 cm, bottom side 6 cm, left side 4 cm. Step 1 (parallel): The top and bottom sides run in the same direction and never meet - they are parallel. The left and right sides are also parallel to each other. Step 2 (equal in length): Top = 6 cm and bottom = 6 cm: equal in length. Left = 4 cm and right = 4 cm: equal in length. Opposite sides of a rectangle are equal. Step 3 (perpendicular): The top side meets the right side at a square corner - they are perpendicular. Every neighbouring pair in a rectangle is perpendicular. Say it plainly: these three words - parallel, equal in length, perpendicular - are how we describe sides with proof. \"Looks slanted\" is not a description; a measurement is.",
  selfExplanation: {
    prompt: "Why do we measure sides instead of just looking at them?",
    choices: [
      "Measuring proves the relationship - sides that look equal or parallel sometimes are not",
      "Measuring is faster",
    ],
    answer: "Measuring proves the relationship - sides that look equal or parallel sometimes are not",
  },
  paired: "A triangle has sides 7 cm, 7 cm, 4 cm. Which sides are equal in length? -> The two 7 cm sides",
  faded:
    "\"Two sides that run the same way and never meet, like train tracks, are called ___ sides\" -> parallel",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 6, h: 4, sideLabels: ["6 cm", "4 cm", "6 cm", "4 cm"], parallelPairs: [[0, 2], [1, 3]], equalSideGroups: [[0, 2], [1, 3]], rightAngles: [0, 1, 2, 3] }],
      caption: "Opposite sides match and run parallel (the arrowheads), and every corner is a square corner (the small squares), so neighbouring sides are perpendicular.",
    } satisfies VisualSpec,
    paired: {
      kind: "polygons",
      shapes: [{ preset: "isoscelesTriangle", sideLabels: ["7 cm", "4 cm", "7 cm"], equalSideGroups: [[0, 2]] }],
      caption: "The tick marks join the matching sides: the two 7 cm sides are equal in length.",
    } satisfies VisualSpec,
  },
};

export const G4U08L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A quadrilateral has all four sides measuring 5 cm. What can you say about its side lengths?",
    answer: "All four sides are equal in length", accept: ["All sides are equal", "All sides are equal in length"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rhombus", sideLabels: ["5 cm", "5 cm", "5 cm", "5 cm"], equalSideGroups: [[0, 1, 2, 3]] }],
      caption: "Every side carries the same tick and the same measure: all four sides are equal in length.",
    },
    hints: [
      "Compare the four measurements with each other - are any different?",
      "Every side is 5 cm; no side is longer or shorter than another.",
      "So one sentence describes all four sides at once: they are all...",
    ],
    wrongFeedback: "If you named a shape instead, you answered a different question. This item asks only about the LENGTHS: all four measurements are the same.",
  },
  {
    n: 2, type: "short",
    question: "A triangle has sides 6 cm, 9 cm, and 6 cm. Which sides are equal in length?",
    answer: "The two sides that measure 6 cm", accept: ["The two 6 cm sides"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "isoscelesTriangle", sideLabels: ["6 cm", "9 cm", "6 cm"], equalSideGroups: [[0, 2]] }],
      caption: "Only one pair matches — the two sides labelled 6 cm.",
    },
    hints: [
      "Scan the three measurements for a repeated number.",
      "6 appears twice; 9 appears once.",
      "The equal pair is the pair with the repeated measure - name it by its length.",
    ],
    wrongFeedback: "Equal in length means identical measurements. Only the two 6 cm sides match; the 9 cm side matches nothing.",
  },
  {
    n: 3, type: "mc",
    question: "Two sides that never meet and stay the same distance apart, like train tracks, are called:",
    choices: ["Perpendicular sides", "Parallel sides", "Equal sides", "Curved sides"], answer: "Parallel sides",
    hints: [
      "Which of the three side-relationship words is about DIRECTION rather than length or corners?",
      "Perpendicular sides MEET (at a square corner) - the opposite of never meeting. Equal is about length.",
      "The never-meeting pair has the train-track name.",
    ],
    wrongFeedback: "Perpendicular sides meet at a square corner. These sides never meet at all - that is the train-track relationship.",
  },
  {
    n: 4, type: "short",
    question: "A rectangle has a top side of 9 cm, a right side of 5 cm, a bottom side of 9 cm, and a left side of 5 cm. Name one pair of parallel sides and say how you know.",
    answer: "The top and bottom sides are parallel", accept: ["The top and bottom sides (9 cm each) are parallel - opposite sides of a rectangle run in the same direction and never meet. (The left and right sides are also a parallel pair.)", "The left and right sides are parallel"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 9, h: 5, sideLabels: ["9 cm", "5 cm", "9 cm", "5 cm"], parallelPairs: [[0, 2], [1, 3]], rightAngles: [0, 1, 2, 3] }],
      caption: "Sides that face each other carry matching arrowheads: those are the parallel pairs.",
    },
    hints: [
      "Parallel pairs face each other across the shape - which sides face each other?",
      "Top faces bottom; left faces right. Opposite sides of a rectangle are parallel.",
      "Pick the top side: the side facing it, with the same 9 cm measure, is its parallel partner.",
    ],
    wrongFeedback: "Neighbouring sides (top and right) meet at a corner, so they cannot be parallel. Parallel partners are always opposite.",
  },
  {
    n: 5, type: "short",
    question: "A kite-shaped sign has four sides: 3 cm, 3 cm, 8 cm, 8 cm. The two short sides meet at the top of the sign, and the two long sides meet at the bottom. Which sides are equal in length?",
    answer: "The two 3 cm sides are equal to each other, and the two 8 cm sides are equal to each other", accept: ["The two 3 cm sides are equal, and the two 8 cm sides are equal", "Two pairs: the 3 cm pair and the 8 cm pair"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rhombus", points: [[5, 0], [6.5, 3], [5, 10], [3.5, 3]], sideLabels: ["3 cm", "8 cm", "8 cm", "3 cm"], equalSideGroups: [[0, 3], [1, 2]], label: "kite-shaped sign" }],
      caption: "Group the measures first: the two 3 cm sides match each other, and the two 8 cm sides match each other.",
    },
    hints: [
      "Group the four measurements by number before you think about positions.",
      "There are two groups: a pair of 3s and a pair of 8s.",
      "Each group forms an equal pair - say both pairs.",
    ],
    wrongFeedback: "There are TWO equal pairs here, not one. Group all four measurements: 3 with 3, and 8 with 8.",
  },
  {
    n: 6, type: "short",
    question: "Two sides of a shape meet at a square corner. What is the name for those two sides?",
    answer: "Perpendicular sides", accept: ["Perpendicular"],
    hints: [
      "A square corner is the clue - which relationship is defined by meeting at a square corner?",
      "Not parallel (those never meet) and not equal (that is about length).",
      "Meeting AT a square corner is exactly the definition of...",
    ],
    wrongFeedback: "Square corner = right angle = the two sides are perpendicular. Parallel sides would never meet to make any corner at all.",
  },
  {
    n: 7, type: "short",
    question: "True or false: in a square, every pair of neighbouring sides is perpendicular.",
    answer: "True", accept: ["True - all four corners of a square are square corners, so each neighbouring pair meets perpendicularly"],
    hints: [
      "Picture one corner of a square: what kind of corner is it?",
      "Every corner of a square is a square corner, and a square has four corners made by neighbouring sides.",
      "So all four neighbouring pairs meet at square corners - the statement is...",
    ],
    wrongFeedback: "If you said false, check a real square or a page corner shape: there is no corner of a square that is NOT a square corner.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia measures a quadrilateral's sides in order around the shape: 6 cm, 3 cm, 6 cm, 3 cm. She announces: \"No sides are equal in length.\" Show from the measurements that Nia is wrong, and describe the side lengths correctly.",
    answer: "Two pairs are equal: the two 6 cm sides and the two 3 cm sides", accept: ["The two 6 cm sides are equal and the two 3 cm sides are equal", "Side 1 = side 3 (6 cm) and side 2 = side 4 (3 cm)", "Side 1 (6 cm) and side 3 (6 cm) are opposite each other and equal; side 2 (3 cm) and side 4 (3 cm) are also opposite and equal. The shape has two pairs of equal opposite sides - Nia compared only neighbouring sides and missed the opposite matches."],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "parallelogram", w: 6, h: 3, sideLabels: ["6 cm", "3 cm", "6 cm", "3 cm"], equalSideGroups: [[0, 2], [1, 3]] }],
      caption: "Nia compared only neighbours. The ticks show the opposite matches she missed: 6 cm with 6 cm, and 3 cm with 3 cm.",
    },
    hints: [
      "Nia compared neighbours. Which other pairings should be checked - which side faces side 1 across the shape?",
      "In the list 6, 3, 6, 3, the number 6 appears in positions 1 and 3 - opposite sides. The number 3 appears in positions 2 and 4.",
      "So the measurements show two equal pairs, both of them...",
    ],
    wrongFeedback: "Opposite sides are the sneaky ones - they do not touch, so they are easy to forget. Always check side 1 against side 3 and side 2 against side 4.",
  },
  {
    n: 9, type: "short",
    question: "A picture frame is a rectangle 20 cm long and 12 cm wide. How long is the side opposite the 20 cm side, and is that side parallel to the 20 cm side?",
    answer: "20 cm, and yes - opposite sides of a rectangle are equal in length and parallel", accept: ["20 cm; yes"],
    visual: {
      kind: "polygons",
      shapes: [{ preset: "rectangle", w: 5, h: 3, sideLabels: ["20 cm", "12 cm", "?", "12 cm"], parallelPairs: [[0, 2], [1, 3]] }],
      caption: "The side opposite the 20 cm side is its parallel partner — in a rectangle, opposite sides are equal in length too.",
    },
    hints: [
      "Which rectangle rule covers opposite sides - for length AND for direction?",
      "Opposite sides of a rectangle match in length, so the opposite of 20 cm is also 20 cm; opposite sides run in the same direction.",
      "Answer both halves: the length, and the yes/no about parallel.",
    ],
    wrongFeedback: "Two facts were asked. Rectangles guarantee both about opposite sides: same length, and parallel.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A quadrilateral has all four sides measuring 8 cm, and all four of its corners are square corners. Which description is COMPLETE and correct?",
    choices: [
      "All sides equal; opposite sides parallel; neighbouring sides perpendicular",
      "All sides equal; opposite sides parallel; neighbouring sides parallel",
      "All sides equal; no parallel sides; neighbouring sides perpendicular",
      "Opposite sides equal only; no perpendicular sides",
    ], answer: "All sides equal; opposite sides parallel; neighbouring sides perpendicular",
    visual: {
      kind: "polygons",
      shapes: [{ preset: "square", sideLabels: ["8 cm", "8 cm", "8 cm", "8 cm"], equalSideGroups: [[0, 1, 2, 3]], parallelPairs: [[0, 2], [1, 3]], rightAngles: [0, 1, 2, 3] }],
      caption: "One shape, three claims: all sides equal (ticks), opposite sides parallel (arrowheads), and every neighbouring pair perpendicular (square corners).",
    },
    hints: [
      "Work through the three relationships one at a time - start with lengths: what do the four 8 cm measures prove?",
      "With square corners everywhere, neighbouring sides are perpendicular; square-cornered shapes with equal opposite sides have parallel opposite pairs.",
      "You have three claims to check: one about lengths, one about opposite sides, one about neighbours.",
    ],
    wrongFeedback: "A complete description covers all three relationships. Missing the perpendicular claim is the common slip - the square corners were given to you for exactly that claim.",
  },
];
