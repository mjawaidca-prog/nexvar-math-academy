// Lesson G1U10 L3 - transcribed from curriculum/content/G1U10-3d-objects-symmetry.md
import type { PracticeItem } from "../u04";

export const G1U10L3_GOAL =
  "I can sort 3-D objects by one rule, and I can say my rule.";

export const G1U10L3_VOCAB = [
  { term: "Sort", def: "to put things into groups that go together." },
  { term: "Rule", def: "the one idea you use to make the groups." },
  { term: "Group", def: "a set of things that go together by the rule." },
];

export const G1U10L3_TEACHING = {
  workedExample:
    "Four objects: a cube, a sphere, a box, and a cone. My rule: sort by: all faces flat, or has a curved part. Step 1: Check each object. Cube: all flat. Sphere: curved all over. Box: all flat. Cone: it has a curved side. Step 2: Make the groups. All faces flat: the cube and the box. Has a curved part: the sphere and the cone. Step 3: Say the rule out loud: \"I sorted by flat or curved.\"",
  selfExplanation: {
    prompt: "Why does the cone go in the curved group?",
    choices: [
      "Its side is curved.",
      "It has a flat face.",
      "It has a point.",
    ],
    answer: "Its side is curved.",
  },
  paired: "The rule is: has a curved part. A cylinder and a pyramid - which one goes in the group? -> The cylinder (the pyramid's faces are all flat)\n\nSecond example - say it plainly: the cone has a flat face too - but the rule asks if it HAS a curved part. It does, so it goes in the curved group.",
  faded:
    "\"In the flat-faces group, the cube's partner from our set is the ___\" -> box",
};

export const G1U10L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The rule is: all faces are flat. Objects: a cube and a sphere. Which object goes in the group?",
    answer: "The cube", accept: ["cube"],
    hints: [
      "What does the rule ask about - faces that are flat, or rolling?",
      "Check the cube: all faces flat. Check the sphere: no flat faces at all.",
      "The object with all faces flat is the...",
    ],
    wrongFeedback: "A sphere has no flat faces, so it cannot join this group. The cube's faces are all flat.",
  },
  {
    n: 2, type: "mc",
    question: "Ana's rule is: has a curved part. Which object goes in her group?",
    choices: ["Cube", "Box (prism)", "Cylinder"], answer: "Cylinder",
    hints: [
      "The rule looks for one thing: a curved part.",
      "The cube and the box are all flat faces. The cylinder's side is curved.",
      "So the object for the group is the...",
    ],
    wrongFeedback: "Cubes and boxes have no curved part at all. The cylinder's curved side puts it in the group.",
  },
  {
    n: 3, type: "short",
    question: "Objects: a cone, a pyramid, a cube, and a sphere. The rule is: has a point. How many objects go in the point group?",
    answer: "2 objects", accept: ["2", "2 objects (the cone and the pyramid)", "two objects", "two"],
    hints: [
      "Check the objects one at a time: point, or no point?",
      "Cone: yes. Pyramid: yes. Cube: no. Sphere: no.",
      "Count the yes objects:...",
    ],
    wrongFeedback: "Only the cone and the pyramid have a point. The group holds 2 objects.",
  },
  {
    n: 4, type: "short",
    question: "A teacher sorts toys by one rule: can roll. She has a ball (a sphere) and a book (a box). Which toy goes in the can-roll group?",
    answer: "The ball (the sphere)", accept: ["the ball", "sphere", "The ball"],
    hints: [
      "The rule is about rolling. Which toy has a round or curved part?",
      "The ball is round all over. The book is a flat-faced box.",
      "So the toy that goes in the group is the...",
    ],
    wrongFeedback: "A book is a box with flat faces - it cannot roll. The ball is round, so it rolls into the group.",
  },
  {
    n: 5, type: "short",
    question: "One set of objects - a cube, a sphere, and a cone - is sorted two ways. First sort: by curved parts. Second sort: by points. In which sort is the cone grouped together with the sphere?",
    answer: "The curved-parts sort", accept: ["curved parts sort", "the sort by curved parts", "the curved parts sort", "the first sort", "first sort", "curved parts"],
    hints: [
      "Think about the cone and the sphere. What is the same about them?",
      "Both have a curved part. But the sphere has no point, and the cone has one.",
      "So they land together only in the sort by...",
    ],
    wrongFeedback: "In the points sort, the cone has a point and the sphere does not - they split apart. Curved parts keep them together.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Max sorts by the rule \"all faces are flat.\" He puts a cylinder in the group. What is Max's mistake?",
    choices: ["A cylinder has a curved side, so not all of its faces are flat", "Max is right — a cylinder is all flat", "A cylinder has no flat faces at all"], answer: "A cylinder has a curved side, so not all of its faces are flat",
    hints: [
      "What does the rule need: every part flat, or just some parts?",
      "Check the whole cylinder: 2 flat faces - and its side?",
      "The side is curved, so the cylinder breaks the rule about...",
    ],
    wrongFeedback: "The rule says ALL faces flat. The cylinder's curved side breaks it, even though its two ends are flat.",
  },
  {
    n: 7, type: "short",
    question: "The rule is: no point. Objects: a pyramid, a cube, a cone, and a box. Name the objects in the no-point group.",
    answer: "The cube and the box", accept: ["cube and box", "box and cube", "the box and the cube"],
    hints: [
      "Cross out the objects that DO have a point first.",
      "Pyramid: point - out. Cone: point - out. Cube and box: no point.",
      "The no-point group holds the... and the...",
    ],
    wrongFeedback: "The pyramid and the cone both have points, so they are out. Only the cube and the box have no point.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Sort by the rule: has a curved part. Objects: a sphere, a cube, a cone, and a box. Which sort is right?",
    choices: ["Curved part: the sphere and the cone. All flat: the cube and the box.", "Curved part: the sphere and the cube. All flat: the cone and the box.", "Curved part: all four objects."], answer: "Curved part: the sphere and the cone. All flat: the cube and the box.",
    hints: [
      "Say the rule first. Then check one object at a time for a curved part.",
      "Sphere: curved all over. Cone: curved side. Cube: all flat. Box: all flat.",
      "Now name the groups: curved gets... and...; all flat gets... and...",
    ],
    wrongFeedback: "Check every object for a curve: sphere yes, cone yes, cube no, box no. The groups are: sphere with cone; cube with box.",
  },
];
