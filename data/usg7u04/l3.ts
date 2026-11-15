// Lesson USG7U04 L3 - CCSS 7.G.A.3 (cross-sections of 3-D figures)
import type { PracticeItem } from "../u04";
import type { USG7U04LessonData } from "./index";

export const USG7U04L3_GOAL =
  "I can name the 2-D shape you get when a plane slices a 3-D solid - a cross-section - for prisms and pyramids sliced in different directions.";

export const USG7U04L3_VOCAB = [
  { term: "Cross-section", def: "the flat 2-D shape where a cutting plane passes through a 3-D solid - the shape of the cut face." },
  { term: "Plane", def: "a perfectly flat surface that extends forever; in cross-section problems, think of it as a flat blade slicing the solid." },
  { term: "Prism", def: "a solid with two matching end faces (bases) and flat sides - like a box (rectangular prism) or a Toblerone bar (triangular prism)." },
  { term: "Pyramid", def: "a solid with one base and triangular sides that meet at a point (the apex) - like the pyramids of Egypt (square base)." },
];

export const USG7U04L3_TEACHING: USG7U04LessonData["teaching"] = {
  workedExample:
    "Slice a rectangular prism (a box 8 cm by 10 cm by 6 cm tall) with a horizontal plane PARALLEL to its base: the cross-section is a rectangle, 8 cm by 10 cm - an exact copy of the base. That is the prism rule: a slice parallel to the base of any prism gives a cross-section congruent to the base, at any height. Pyramids behave differently: slice a square pyramid parallel to its base and the cross-section is still a square, but SMALLER than the base (the pyramid narrows toward the apex) - similar to the base, not congruent. Slice a pyramid with a vertical plane THROUGH the apex and the cross-section is a triangle. And slicing just the corner off a cube gives a small triangle too. Always ask: which solid, and which direction is the plane?",
  selfExplanation: {
    prompt: "A plane slices a triangular prism parallel to its triangular base. The cross-section is:",
    choices: ["A rectangle", "A triangle, the same size as the base", "A smaller triangle"],
    answer: "A triangle, the same size as the base",
  },
  paired:
    "What cross-section do you get slicing a square pyramid parallel to its base, halfway up? -> A square, smaller than the base (similar to the base, since the pyramid narrows toward the apex).",
  faded:
    "\"A slice parallel to the base of a prism gives a cross-section ___ to the base. The same slice on a pyramid gives a cross-section ___ to the base but smaller.\" -> congruent (identical); similar",
};

export const USG7U04L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A rectangular prism is sliced by a plane parallel to its base. The cross-section is:",
    choices: ["A triangle", "A rectangle, the same size as the base", "A smaller rectangle", "A circle"],
    answer: "A rectangle, the same size as the base",
    hints: [
      "Prism rule: a slice parallel to the base copies the base.",
      "The base of a rectangular prism is a rectangle.",
      "Prisms do not narrow, so the copy is the same size.",
    ],
    wrongFeedback: "A slice parallel to the base of a prism is congruent to the base: a rectangle the same size as the base. (Smaller copies happen with pyramids, which narrow.)",
  },
  {
    n: 2, type: "short",
    question: "A square pyramid is sliced by a plane parallel to its base. Name the cross-section shape, and say whether it is bigger or smaller than the base.",
    answer: "A square (rectangle), smaller than the base",
    accept: ["a smaller square", "square, smaller", "a rectangle, smaller than the base"],
    hints: [
      "Parallel to the base, the cross-section has the base's shape.",
      "But a pyramid narrows toward its apex.",
      "Same shape as the base - at a reduced size.",
    ],
    wrongFeedback: "The cross-section is a square (the base's shape) but smaller than the base, because the pyramid narrows toward the apex. It is similar to the base, not congruent.",
  },
  {
    n: 3, type: "short",
    question: "A square pyramid is sliced by a vertical plane passing through its apex. Name the cross-section shape.",
    answer: "A triangle", accept: ["triangle"],
    hints: [
      "Picture the plane standing upright, cutting through the very tip.",
      "The cut passes through the apex and down across the base.",
      "The two slanted sides of the cut meet at the apex - what shape has a point at top and a base at bottom?",
    ],
    wrongFeedback: "A vertical slice through the apex gives a triangle: the apex is the top vertex and the slice across the base forms the bottom side.",
  },
  {
    n: 4, type: "mc",
    question: "Which slice of a cube produces a triangular cross-section?",
    choices: [
      "A horizontal slice parallel to the top",
      "A vertical slice parallel to the front face",
      "A slice that cuts off one corner",
      "A slice through the middle parallel to a side",
    ],
    answer: "A slice that cuts off one corner",
    hints: [
      "Slices parallel to a face of a cube just copy that face (a square).",
      "To get only 3 sides, the plane must meet exactly 3 faces.",
      "A small cut across one corner meets 3 faces.",
    ],
    wrongFeedback: "Cutting off one corner makes the plane meet exactly three faces, giving a triangle. Slices parallel to any face give squares.",
  },
  {
    n: 5, type: "short",
    question: "A rectangular prism has an end face measuring 8 cm by 10 cm. It is sliced by a plane parallel to that end face. Give the dimensions of the cross-section.",
    answer: "8 cm by 10 cm", accept: ["8 by 10", "8 cm x 10 cm"],
    hints: [
      "A slice parallel to a face of a prism copies that face exactly.",
      "Prisms do not narrow, so size is preserved.",
      "Same numbers as the end face.",
    ],
    wrongFeedback: "The cross-section is congruent to the end face: 8 cm by 10 cm.",
  },
  {
    n: 6, type: "mc",
    question: "A cross-section is:",
    choices: [
      "The total surface area of a solid",
      "The 2-D shape where a plane cuts through a solid",
      "The volume of a solid cut in half",
      "A net that folds up into a solid",
    ],
    answer: "The 2-D shape where a plane cuts through a solid",
    hints: [
      "Think of slicing a loaf of bread and looking at the cut face.",
      "The cross-section is flat - it has only 2 dimensions.",
      "It is the shape OF the cut itself.",
    ],
    wrongFeedback: "A cross-section is the flat 2-D shape exposed where a cutting plane passes through a 3-D solid - like the face of a slice of bread.",
  },
  {
    n: 7, type: "short",
    question: "A triangular prism is sliced by a plane parallel to its triangular base. Name the cross-section shape.",
    answer: "A triangle", accept: ["triangle", "a triangle the same size as the base"],
    hints: [
      "Prism rule: a slice parallel to the base copies the base.",
      "The base of this prism is a triangle.",
      "Same shape - and for a prism, the same size too.",
    ],
    wrongFeedback: "The cross-section is a triangle - a copy of the prism's base (same size, since prisms do not narrow).",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jon slices a square pyramid parallel to its base and says the cross-section is a triangle 'because pyramids are pointy.' Find Jon's mistake: what shape is the cross-section really, and how does its size compare with the base?",
    answer: "A square (rectangle), smaller than the base",
    accept: ["a smaller square", "square, smaller than the base", "a rectangle, smaller - similar to the base"],
    hints: [
      "A slice parallel to the base always has the base's shape - for any solid.",
      "The base of a square pyramid is a square.",
      "The pyramid narrows upward, so the copy is reduced.",
    ],
    wrongFeedback:
      "A slice parallel to the base copies the base's shape: a square. Because the pyramid narrows toward the apex, the square is smaller than the base (similar to it). Triangles come from slices through the apex, not parallel slices.",
  },
  {
    n: 9, type: "short",
    question: "A rectangular prism (a box) is sliced by a vertical plane parallel to its front face. Name the cross-section shape.",
    answer: "A rectangle", accept: ["rectangle"],
    hints: [
      "The plane is parallel to the front face of the box.",
      "A slice parallel to a face copies that face's shape.",
      "The front face of a box is a...?",
    ],
    wrongFeedback: "The cross-section is a rectangle - a copy of the front face the plane runs parallel to.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A cube is sliced by a plane parallel to its top face. Name the cross-section shape. (b) The same cube is sliced so the plane cuts off one corner. Name that cross-section shape.",
    answer: "(a) A square (b) A triangle", accept: ["square; triangle", "(a) Square. (b) Triangle."],
    hints: [
      "For (a): parallel to a face copies the face - the top of a cube is a square.",
      "For (b): a corner cut meets exactly three faces.",
      "A shape with three sides is a...?",
    ],
    wrongFeedback:
      "(a) A slice parallel to the top face gives a square. (b) Cutting off one corner gives a triangle - the plane meets exactly three faces.",
  },
];
