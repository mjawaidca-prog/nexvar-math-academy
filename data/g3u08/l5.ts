// Lesson G3U08 L5 - transcribed from curriculum/content/G3U08-polygons.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U08L5_GOAL =
  "I can slide, turn, and flip a polygon — its sides and angles do not change.";

export const G3U08L5_VOCAB = [
  { term: "Translation", def: "a slide: the shape moves to a new spot without turning or flipping, like a sliding door." },
  { term: "Rotation", def: "a turn: the shape spins around a point, like a clock hand moving." },
  { term: "Reflection", def: "a flip: the shape turns over, like a page being flipped or a pancake being tossed, making a mirror image." },
  { term: "Transformation", def: "any of these moves: a slide, a turn, or a flip applied to a shape." },
];

export const G3U08L5_TEACHING = {
  workedExample:
    "Take a paper square. Slide it across the desk (a translation): it is in a new spot, but nothing about the shape changed - 4 equal sides, 4 right angles, 2 pairs of parallel sides. Now turn it (a rotation) until one corner points down, like a diamond. It LOOKS different. Check the properties anyway: sides - still 4, still all equal. Angles - test with the book corner: still 4 right angles. Opposite sides - still parallel; turning moved both sides of a pair together, so they still never meet. Say it plainly: a move changes where a shape is and which way it points. It never changes what the shape IS.",
  selfExplanation: {
    prompt: "After the turn, one pair of the square's sides is slanted. Are those sides still parallel?",
    choices: [
      "Yes — the turn moved both sides together, so they still never meet.",
      "No - slanted sides cannot be parallel",
    ],
    answer: "Yes — the turn moved both sides together, so they still never meet.",
  },
  paired: "A triangle with sides 5 cm, 6 cm, 7 cm is slid to the other side of the desk. What are its side lengths now? -> Still 5 cm, 6 cm, and 7 cm",
  faded:
    "\"A rectangle is turned a quarter turn. Its right angles are still ___ angles.\" -> right",
  visuals: {
    workedExample: {
      kind: "polygons",
      shapes: [
        { preset: "square", label: "the square" },
        { preset: "square", rotate: 45, label: "turned — a diamond" },
      ],
      caption: "Same square, turned until a corner points down. Still 4 equal sides, 4 right angles, 2 pairs of parallel sides — a move changes where a shape points, never what it is.",
    } satisfies VisualSpec,
    paired: {
      kind: "polygons",
      shapes: [
        { preset: "scaleneTriangle", sideLabels: ["5 cm", "6 cm", "7 cm"], label: "triangle, slid across the desk" },
      ],
      caption: "Sliding moved it — it did not stretch it. The sides are still 5, 6 and 7 cm.",
    } satisfies VisualSpec,
  },
  teaching2: {
    workedExample:
      "Take a paper right triangle: one right angle, sides 3 cm, 4 cm, 5 cm. Flip it over like a pancake (a reflection). It now points the other way - a mirror image. Check the properties: the book corner still fits exactly one angle - still ONE right angle, just on the other side now. The sides still measure 3, 4, and 5 cm. And the distance between any two corners (vertices) is unchanged, because each side IS a distance between two vertices, and no side changed. Say it plainly: flipping makes a mirror image, not a new shape. Every property is carried across the flip.",
    selfExplanation: {
      prompt: "The flipped triangle looks different from the original. What stayed the same?",
      choices: [
        "All of its properties: side lengths, its one right angle, and the distances between its vertices",
        "Only its colour",
      ],
      answer: "All of its properties: side lengths, its one right angle, and the distances between its vertices",
    },
    paired: "A regular pentagon is flipped over. Is it still a regular pentagon? -> Yes (sides still all equal, angles still all equal)",
    faded:
      "\"After a flip, the distance between two vertices of a shape stays the ___.\" -> same",
  },
};

export const G3U08L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A rectangle is slid across the table to a new spot. How many right angles does it have now?",
    answer: "4", accept: ["4 right angles"],
    hints: [
      "What does a slide change - the shape, or the shape's spot?",
      "Angles are a property of the shape itself.",
      "The count before the slide was 4. Moves preserve properties, so the count now is...",
    ],
    wrongFeedback:
      "A slide changes only the spot. Count the angles after the move: nothing about the shape itself changed.",
  },
  {
    n: 2, type: "short",
    question: "True or false: turning a rectangle can make its parallel sides stop being parallel.",
    answer: "False", accept: ["false"],
    hints: [
      "Picture one pair of parallel sides during a turn: do they move together or separately?",
      "Parallel means same distance apart. If both sides turn together, does the distance between them change?",
      "It cannot change - so the statement is...",
    ],
    wrongFeedback:
      "A turn moves both sides of a pair together, by the same amount. They stay the same distance apart - still parallel.",
  },
  {
    n: 3, type: "short",
    question: "A triangle has sides 3 cm, 4 cm, and 5 cm. It is flipped over. What are its side lengths now?",
    answer: "3 cm, 4 cm, and 5 cm", accept: ["3, 4, 5", "3 cm, 4 cm, 5 cm (unchanged)"],
    hints: [
      "Is flipping a move or a stretching?",
      "A flipped cut-out still matches the original when you flip it back.",
      "Read the original lengths again: those are the lengths now.",
    ],
    wrongFeedback:
      "Flipping is a move, not a stretch. Measure the flipped shape: every side kept its length.",
  },
  {
    n: 4, type: "short",
    question: "A regular hexagon is turned so that a flat side is at the side instead of the bottom. Is it still a regular hexagon?",
    answer: "Yes", accept: ["yes"],
    hints: [
      "What two tests make a hexagon regular?",
      "Did the turn change any side length or any angle?",
      "Both tests still pass - the verdict stands.",
    ],
    wrongFeedback:
      "Regular depends on equal sides and equal angles. A turn changes neither - only which way the shape points.",
  },
  {
    n: 5, type: "mc",
    question: "Which move is a reflection?",
    choices: ["Sliding a book straight across a desk", "Flipping a page of a book over", "Turning a steering wheel", "Spinning a top"], answer: "Flipping a page of a book over",
    hints: [
      "Sort the moves: which are slides, which are turns?",
      "A reflection turns a shape OVER, like a mirror. Which option turns something over?",
      "The page flip is the only turn-over.",
    ],
    wrongFeedback:
      "A) is a slide (translation). C) and D) are turns (rotations). Only flipping a page turns the shape OVER - a reflection.",
  },
  {
    n: 6, type: "mc",
    question: "After a shape is rotated, which of these CAN change?",
    choices: ["Its side lengths", "Its angles", "The direction it points", "Whether its sides are parallel"], answer: "The direction it points",
    hints: [
      "Cross out everything a move CANNOT touch - those are properties.",
      "Lengths, angles, parallel: all properties, all preserved.",
      "What is left is about pointing, not about the shape itself.",
    ],
    wrongFeedback:
      "Rotation changes position and direction only. Lengths, angles, and parallel relationships are properties - they are carried through the move.",
  },
  {
    n: 7, type: "short",
    question: "A square tile is turned so it sits point-up like a diamond. Are its sides still all equal? Answer yes or no.",
    answer: "Yes", accept: ["yes"],
    hints: [
      "'Diamond' describes how the tile sits. What is the tile's actual shape?",
      "A square turned is still a square. Its side lengths travel with it.",
      "Four equal sides before the turn - and a turn does not stretch or shrink any side.",
    ],
    wrongFeedback:
      "Point-up is a new direction, not a new shape. Turning cannot change a side's length, so all four sides are still equal.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "After flipping a right triangle over, Mo says: \"It is not a right triangle anymore, because the right angle is on the left side now instead of the right side.\" What is Mo's error?",
    choices: ["Flipping changes no angle — one angle still fits the book corner, so it is still a right triangle", "Mo is right — the right angle must stay on the right side", "A flipped triangle becomes a different kind of triangle"], answer: "Flipping changes no angle — one angle still fits the book corner, so it is still a right triangle",
    visual: {
      kind: "polygons",
      shapes: [
        // Drawn as the item describes the flipped state: the right angle
        // (vertex 2) sits on the left — the preset's own orientation, so no
        // flip transform (which would mirror it to the right). See Stage D log.
        { preset: "rightTriangle", rightAngles: [2], label: "the same right triangle, flipped" },
      ],
      caption: "Flipped over, the right angle sits on the left now. It is still a right angle — the book corner still fits it exactly.",
    },
    hints: [
      "Mo's claim is about WHERE the right angle is. Is position a property that defines a right triangle?",
      "Test the flipped shape with the book corner: how many exact fits?",
      "One fit = one right angle = still a right triangle. Position never entered the definition.",
    ],
    wrongFeedback:
      "Properties travel with the shape. Test the flipped triangle: one exact book-corner fit means the right angle survived the flip.",
  },
  {
    n: 9, type: "short",
    question: "A pentagon is slid, then turned, then flipped. Its longest side was 7 cm before the moves. How long is that side now?",
    answer: "7 cm", accept: ["7"],
    hints: [
      "Name each move and ask of each: does it stretch?",
      "Slides, turns, flips - the curriculum's three transformations - all preserve lengths.",
      "7 cm before, 7 cm after all three.",
    ],
    wrongFeedback:
      "Three moves, zero stretches. Slides, turns, and flips all preserve lengths - even stacked together.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A quadrilateral has two pairs of parallel sides and 4 right angles. It is rotated half a turn. Name two properties that are still true after the turn.",
    answer: "It still has two pairs of parallel sides and still has 4 right angles", accept: ["It still has two pairs of parallel sides and still has 4 right angles", "Two pairs of parallel sides and 4 right angles", "Parallel sides and right angles", "Its side lengths and the distances between its vertices are unchanged", "Side lengths unchanged and angles unchanged", "4 right angles and side lengths unchanged", "Parallel sides still parallel and 4 right angles still", "Distances between vertices unchanged and angles unchanged"],
    hints: [
      "List the shape's properties BEFORE the turn.",
      "Cross out anything about position or direction - keep only properties.",
      "Both listed properties (parallel pairs, right angles) survive any rotation. Name two.",
    ],
    wrongFeedback:
      "The gate needs two properties carried through the rotation. Position and direction changed; properties did not.",
  },
];
