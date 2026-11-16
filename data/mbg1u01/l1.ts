// Lesson MBG1U01 L1 - MB G1 1.SS.4 "Compare 2-D shapes to parts of 3-D
// objects in the environment."
import type { PracticeItem } from "../u04";
import type { MBG1U01LessonData } from "./index";

export const MBG1U01L1_GOAL =
  "I can compare 2-D shapes to parts of 3-D objects around me by looking at their sides, corners, and curved edges.";

export const MBG1U01L1_VOCAB = [
  { term: "2-D shape", def: "a flat shape, like a circle, a triangle, a square, or a rectangle. It has no thickness." },
  { term: "3-D object", def: "a solid object you can hold, like a book, a ball, or a soup can. It takes up space." },
  { term: "Face", def: "a flat part on a 3-D object. The flat front of a book is a face." },
  { term: "Corner", def: "the point where two sides meet. A square has 4 corners." },
];

export const MBG1U01L1_TEACHING: MBG1U01LessonData["teaching"] = {
  workedExample:
    "Look at the clock on our classroom wall in Winnipeg. Step 1: look at the flat front of the clock - that front is a face of the clock. Step 2: trace the edge of the face with your finger. The edge is curved all the way around. Step 3: count the corners. There are no corners and no straight sides. A flat shape with one curved edge and no corners is a circle. So the face of the clock matches a circle. Comparing sides, corners, and curved edges works because every 2-D shape has its own pattern of sides and corners.",
  selfExplanation: {
    prompt: "How did we know the clock face matches a circle and not a square?",
    choices: [
      "Because clocks are always round, even when they are not",
      "Because its edge is curved and it has no corners",
      "Because the clock hangs up high on the wall",
    ],
    answer: "Because its edge is curved and it has no corners",
  },
  paired:
    "Look at the flat front of a classroom door. It has 4 sides and 4 corners, and the top and bottom sides are shorter than the two long sides. -> The front of the door matches a rectangle: 4 sides, 4 corners, with two long sides and two short sides.",
  faded:
    "A window in our classroom has 4 sides that are all the same length and 4 corners, so the window matches a ___ . -> square",
};

export const MBG1U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The flat front of a wall clock is round. It has a curved edge all the way around and no corners. Which 2-D shape matches the front of the clock?",
    choices: ["Triangle", "Circle", "Square"],
    answer: "Circle",
    hints: [
      "Trace the edge of the clock face in your mind. Is it straight or curved?",
      "A shape with no corners and a curved edge is not a triangle or a square.",
      "Pick the shape with one curved edge and no corners.",
    ],
    wrongFeedback:
      "The clock face has a curved edge and no corners. A triangle has 3 straight sides and a square has 4 straight sides, so neither matches. A circle is the shape with a curved edge and no corners.",
  },
  {
    n: 2, type: "short",
    question: "The flat front of a classroom door has 4 sides and 4 corners. Two sides are long and two sides are short. Which 2-D shape matches the front of the door?",
    answer: "Rectangle", accept: ["rectangle", "a rectangle"],
    hints: [
      "Count the sides and corners: 4 and 4.",
      "Are all 4 sides the same length, or are two long and two short?",
      "Two long sides and two short sides with 4 corners make this shape.",
    ],
    wrongFeedback:
      "A shape with 4 sides, 4 corners, two long sides and two short sides is a rectangle. A square also has 4 sides, but all of its sides are the same length, and this door has long and short sides.",
  },
  {
    n: 3, type: "mc",
    question: "A window at a school in Brandon has 4 sides that are all the same length and 4 corners. Which 2-D shape matches the window?",
    choices: ["Rectangle", "Square", "Triangle"],
    answer: "Square",
    hints: [
      "How many sides does the window have? How many corners?",
      "All 4 sides are the same length - that is the clue.",
      "A shape with 4 equal sides and 4 corners is this shape.",
    ],
    wrongFeedback:
      "The window has 4 sides, all the same length, and 4 corners. That matches a square. A rectangle can have long and short sides, and a triangle has only 3 sides.",
  },
  {
    n: 4, type: "short",
    question: "At lunch, a sandwich is cut from one corner straight across to the opposite corner. Each piece has 3 sides and 3 corners. Which 2-D shape is each piece?",
    answer: "Triangle", accept: ["triangle", "a triangle"],
    hints: [
      "Count the sides on one piece of the sandwich.",
      "Each piece has 3 sides and 3 corners.",
      "The shape with exactly 3 sides and 3 corners is this shape.",
    ],
    wrongFeedback:
      "Each sandwich piece has 3 sides and 3 corners. Only a triangle has exactly 3 sides and 3 corners, so each piece is a triangle.",
  },
  {
    n: 5, type: "mc",
    question: "Maya looks down at the flat top of her dinner plate. The edge is curved and there are no corners. Which 2-D shape matches the top of the plate?",
    choices: ["Square", "Rectangle", "Circle"],
    answer: "Circle",
    hints: [
      "Think about the edge of the plate: straight parts or one curve?",
      "The plate top has no corners at all.",
      "Pick the shape with a curved edge and no corners.",
    ],
    wrongFeedback:
      "The top of the plate has one curved edge and no corners, so it matches a circle. Squares and rectangles have 4 straight sides and 4 corners.",
  },
  {
    n: 6, type: "short",
    question: "The flat front cover of a storybook has 4 sides and its matching 2-D shape is a rectangle. How many corners does the front cover of the book have?",
    answer: "4", accept: ["four", "4 corners"],
    hints: [
      "A corner is where two sides meet.",
      "The cover matches a rectangle. Count the corners of a rectangle.",
      "Top left, top right, bottom left, bottom right - count them all.",
    ],
    wrongFeedback:
      "The book cover matches a rectangle, and a rectangle has 4 corners - one at each end of its 4 sides.",
  },
  {
    n: 7, type: "mc",
    question: "A cracker on a snack tray has 4 sides that are all the same length and 4 corners. Which 2-D shape matches the cracker?",
    choices: ["Circle", "Triangle", "Square"],
    answer: "Square",
    hints: [
      "Count the cracker's sides: there are 4, and they are all equal.",
      "A circle has no straight sides, and a triangle has only 3 sides.",
      "Pick the shape with 4 equal sides.",
    ],
    wrongFeedback:
      "The cracker has 4 equal sides and 4 corners, so it matches a square. A circle has no straight sides and a triangle has only 3 sides.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Nora looks at the flat end of a soup can in her kitchen in Brandon. The end has a curved edge and 0 corners. How many straight sides does the 2-D shape that matches the end of the can have?",
    answer: "0", accept: ["zero", "0 straight sides", "none"],
    hints: [
      "The end of the can matches a circle.",
      "Think about a circle: are any of its edges straight?",
      "A circle is one curve - it has no straight sides at all.",
    ],
    wrongFeedback:
      "The end of the soup can matches a circle. A circle is made of one curved edge only, so it has 0 straight sides and 0 corners.",
  },
  {
    n: 9, type: "mc",
    question: "The flat front of a picture frame on a wall in Gimli has 4 sides and 4 corners. The top side is much longer than the side going down. Which 2-D shape matches the front of the frame?",
    choices: ["Rectangle", "Circle", "Triangle"],
    answer: "Rectangle",
    hints: [
      "The frame has 4 sides, so it cannot be a circle or a triangle.",
      "One pair of sides is longer than the other pair.",
      "Pick the 4-sided shape with long and short sides.",
    ],
    wrongFeedback:
      "The frame front has 4 sides and 4 corners, with longer and shorter sides, so it matches a rectangle. A circle has no straight sides and a triangle has only 3 sides.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Eli holds up a card shaped with 4 equal sides and 4 corners. He turns the card around and says, 'Now my card matches a triangle.' Is Eli correct?",
    choices: [
      "Yes - turning a card changes it into a new shape",
      "No - the card still has 4 equal sides and 4 corners",
      "Yes - every card becomes a triangle when it is turned",
    ],
    answer: "No - the card still has 4 equal sides and 4 corners",
    hints: [
      "Turning a card does not add or take away sides.",
      "After the turn, count the sides and corners again: still 4 and 4.",
      "A triangle needs 3 sides. Does the turned card have 3 sides?",
    ],
    wrongFeedback:
      "Turning a card around does not change its sides or corners. The card still has 4 equal sides and 4 corners, so it still matches a square, not a triangle. Eli is not correct.",
  },
];
