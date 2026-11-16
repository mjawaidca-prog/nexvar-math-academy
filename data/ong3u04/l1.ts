// Lesson ONG3U04 L1 - ON G3 E1.3 congruent lengths, angles and faces by
// matching, and E1.4 multistep movement instructions with distances and
// half- and quarter-turns. Turns are traced from a stated facing
// direction; congruence is graded on stated measures and matching tests.
import type { PracticeItem } from "../u04";
import type { ONG3U04LessonData } from "./index";

export const ONG3U04L1_GOAL =
  "I can tell whether lengths, angles and faces are congruent by matching them, and I can give and follow multistep movement instructions with distances and half- and quarter-turns.";

export const ONG3U04L1_VOCAB = [
  { term: "Congruent", def: "exactly the same size and shape. Congruent lengths match exactly, congruent angles open by the same amount, and congruent faces cover each other with nothing sticking out." },
  { term: "Quarter turn", def: "a turn of one quarter of a full turn. Facing north, a quarter turn right makes you face east." },
  { term: "Half turn", def: "a turn of one half of a full turn. A half turn makes you face the opposite direction." },
  { term: "Face (of an object)", def: "one flat side of a three-dimensional object, like one square side of a cube." },
];

export const ONG3U04L1_TEACHING: ONG3U04LessonData["teaching"] = {
  workedExample:
    "Part 1 - congruence. Ribbon A is 15 cm long and ribbon B is 15 cm long. Place them side by side: they match end to end, so the two lengths are congruent. If ribbon B were 16 cm, one end would stick out and they would NOT be congruent. Part 2 - turns. Face north. A quarter turn to the right makes you face east. Another quarter turn right makes you face south. Two quarter turns make a half turn, and a half turn always lands you facing the opposite direction from where you started.",
  selfExplanation: {
    prompt: "Two angles are both 30 degrees, but one is drawn with much longer sides. Are the angles congruent?",
    choices: [
      "Yes - an angle is measured by how wide it opens, and both open 30 degrees",
      "No, because the sides of one angle are longer, so the angle itself must be bigger",
      "No, because the two drawings look like different sizes when you put them side by side",
    ],
    answer: "Yes - an angle is measured by how wide it opens, and both open 30 degrees",
  },
  paired:
    "A square tile face is 10 cm by 10 cm. A sticky note is 10 cm by 10 cm. Are the tile face and the sticky note congruent? -> Yes - same shape (square) and same size (10 cm by 10 cm), so one covers the other exactly.",
  faded:
    "Face east. Make a half turn. You now face ___. -> west",
};

export const ONG3U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Two lengths are congruent when...",
    choices: [
      "They have exactly the same length",
      "They are the same colour",
      "They are both long",
    ],
    answer: "They have exactly the same length",
    hints: [
      "Congruent means exactly the same size and shape.",
      "For lengths, size means the length measurement itself.",
      "Congruent lengths match end to end: exactly the same length.",
    ],
    wrongFeedback:
      "Congruent means an exact match. Two lengths are congruent only when they have exactly the same length - colour and being 'long' do not matter.",
  },
  {
    n: 2, type: "short",
    question: "Strip A is 12 cm long. Strip B is 12 cm long. Are the two lengths congruent? Answer yes or no.",
    answer: "Yes", accept: ["yes"],
    hints: [
      "Compare the two measurements.",
      "12 cm and 12 cm - do they match exactly?",
      "Equal lengths are congruent: yes.",
    ],
    wrongFeedback:
      "Both strips measure exactly 12 cm, so placed end to end they match perfectly. The lengths are congruent: yes.",
  },
  {
    n: 3, type: "mc",
    question: "Angle P measures 40 degrees. Angle Q measures 40 degrees. Angle R measures 55 degrees. Which two angles are congruent?",
    choices: ["P and R", "Q and R", "P and Q"],
    answer: "P and Q",
    hints: [
      "Congruent angles open by exactly the same amount.",
      "Look for the two equal measures.",
      "40 degrees and 40 degrees: P and Q.",
    ],
    wrongFeedback:
      "Congruent angles have equal measures. P and Q are both 40 degrees, so P and Q are congruent. R is 55 degrees, so it matches neither.",
  },
  {
    n: 4, type: "short",
    question: "One face of a cube is a square. The cover of a book is a rectangle 20 cm long and 14 cm wide. Is the cube's face congruent to the book cover? Answer yes or no.",
    answer: "No", accept: ["no"],
    hints: [
      "Congruent faces must have the same shape AND the same size.",
      "A square and a rectangle that is longer than it is wide - same shape?",
      "Different shape, so they cannot match exactly: no.",
    ],
    wrongFeedback:
      "The cube's face is a square, with all sides equal. The book cover is a 20 cm by 14 cm rectangle, which is not a square. Different shape means the faces are not congruent: no.",
  },
  {
    n: 5, type: "mc",
    question: "What is the best way to check whether two faces of objects are congruent?",
    choices: [
      "Place one face exactly on top of the other and check that it matches with nothing sticking out",
      "Check whether they are the same colour",
      "Count the corners of each face only",
    ],
    answer: "Place one face exactly on top of the other and check that it matches with nothing sticking out",
    hints: [
      "Matching is the test named in this lesson.",
      "Two squares both have 4 corners, but a big square and a small square are not congruent.",
      "The real test is an exact cover: place one on the other and look for anything sticking out.",
    ],
    wrongFeedback:
      "Matching is the test: place one face on the other. If it covers exactly with nothing sticking out, the faces are congruent. Colour proves nothing, and corner counts ignore size - a big square and a small square both have 4 corners but are not congruent.",
  },
  {
    n: 6, type: "short",
    question: "You face north. You make a quarter turn to your right. Which direction do you face now?",
    answer: "East", accept: ["east"],
    hints: [
      "A quarter turn is one quarter of a full turn.",
      "From north, turning right goes toward the sunrise side.",
      "North, quarter turn right: east.",
    ],
    wrongFeedback:
      "Going clockwise from north: north, east, south, west. One quarter turn right from north lands on east.",
  },
  {
    n: 7, type: "short",
    question: "Start at the library door in Barrie, facing into the library. Walk 5 steps forward. Then make a half turn and walk 2 steps forward, the way you now face. How many steps are you from the library door?",
    answer: "3 steps", accept: ["3", "three steps", "three"],
    hints: [
      "A half turn makes you face back the way you came.",
      "After the half turn, your 2 steps take you back toward the door.",
      "5 - 2 = 3 steps from the door.",
    ],
    wrongFeedback:
      "The half turn reverses your direction, so the 2 steps walk you back toward the door: 5 - 2 = 3 steps from the door.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "You face south. You make a quarter turn to your left. Which direction do you face now?",
    answer: "East", accept: ["east"],
    hints: [
      "Face south in your mind. Your left hand points toward the sunrise side.",
      "Turning left from south does not take you to west - that is a right turn from south.",
      "Facing south, a quarter turn left lands on east.",
    ],
    wrongFeedback:
      "When you face south, your left side points east. A quarter turn to your left from south makes you face east. (A quarter turn right from south would make you face west.)",
  },
  {
    n: 9, type: "mc",
    question: "Follow these instructions: face north, make a quarter turn right, walk 4 m, make a quarter turn right, walk 4 m. Which direction do you face at the end?",
    choices: ["North", "East", "South", "West"],
    answer: "South",
    hints: [
      "Walking does not change the direction you face - only turns do.",
      "Track the turns only: north, quarter right, quarter right.",
      "North to east to south.",
    ],
    wrongFeedback:
      "Only the turns change your facing direction. North, quarter turn right to east, quarter turn right again to south. The walks change where you stand, not which way you face. You end facing south.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) You face west. You make a half turn. Which direction do you face? (b) Then you make a quarter turn to your right. Which direction do you face now?",
    answer: "(a) East (b) South",
    accept: ["east; south", "(a) East (b) South", "East and South"],
    hints: [
      "(a) A half turn always lands you facing the opposite direction.",
      "(a) The opposite of west is east. (b) From east, a quarter turn right goes clockwise one step.",
      "(a) East. (b) South.",
    ],
    wrongFeedback:
      "Part (a): a half turn from west lands on the opposite direction, east. Part (b): clockwise from east, one quarter turn right lands on south.",
  },
];
