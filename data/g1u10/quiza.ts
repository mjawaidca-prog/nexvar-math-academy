// Quiz A - first attempt form
// Transcribed from curriculum/content/G1U10-3d-objects-symmetry.md (outcome AB-G1-1G1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U10_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "An object rolls in every direction. It has no flat faces at all. Name the object.",
    answer: "A sphere", accept: ["sphere"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Which object can roll?",
    choices: ["Cube", "Sphere", "Box (prism)"], answer: "Sphere",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "How many flat faces does a cylinder have?",
    answer: "2 flat faces", accept: ["2"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Objects: a pyramid, a sphere, and a cube. The rule is: has a point. Which object goes in the point group?",
    answer: "The pyramid", accept: ["pyramid"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A rectangle is folded so its two long sides meet. Do the halves match?",
    answer: "Yes", accept: ["Yes - the two parts cover each other exactly"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jay says: \"A sphere has a flat face on the bottom, because it sits still on the table.\" What is Jay's mistake?",
    answer: "A sphere has no flat faces at all. It is round all over - it only touches the table at one tiny point. Sitting still does not give it a flat face.",
    accept: ["A sphere has no flat faces - it is round all over"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "The group rule is: has NO curved part. Objects: a cube, a box, a pyramid, and a sphere. Which object does not belong?",
    answer: "The sphere", accept: ["sphere"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A mystery object: its bottom is a circle. Its side is curved. It comes to a point at the top. Name it, and name one way it is like a pyramid.",
    answer: "It is a cone. It is like a pyramid because it has a point at the top.",
    accept: ["Cone - it has a point at the top, like a pyramid"],
    hints: ["", "", ""],
  },
];
