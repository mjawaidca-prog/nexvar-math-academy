// Lesson G3U10 L1 - transcribed from curriculum/content/G3U10-angles.md
import type { PracticeItem } from "../u04";

export const G3U10L1_GOAL =
  "I can find angles all around me - in corners, bends, turns, intersections, and slopes - and I can say which of two openings is the greater angle.";

export const G3U10L1_VOCAB = [
  { term: "Angle", def: "the opening where two arms meet; the space in a corner, a bend, or a turn." },
  { term: "Opening", def: "the space between two arms. A wider opening is a greater angle." },
  { term: "Intersection", def: "the place where two lines or roads cross each other." },
  { term: "Slope", def: "a slanted surface, like a ramp or a slide. A steep slope leans farther from the ground." },
];

export const G3U10L1_TEACHING = {
  workedExample:
    "Look at a pair of scissors. Step 1: Two blades meet at the screw in the middle. Step 2: The space between the blades is an opening - and that opening is an angle. Step 3: Open the scissors just a crack - the angle is small. Open them wide - the angle is greater. The blades did not change; the OPENING did. The same idea hides in still things: the corner of a book is an angle (two edges meet and make an opening), and so is the bend in a straw. Say it plainly: an angle is an opening where two arms meet. Nothing has to move for an angle to be there.",
  selfExplanation: {
    prompt: "The corner of a table is an angle because...",
    choices: [
      "Two edges meet there and make an opening",
      "Because tables have four corners",
    ],
    answer: "Two edges meet there and make an opening",
  },
  paired: "Two pencils are laid with their ends touching, spread apart like an open book. Where is the angle? -> In the opening between the two pencils (spread them wider and the angle is greater)",
  faded:
    "\"A book opened a tiny bit shows a ___ angle. The same book opened wide shows a ___ angle\" -> small; greater",
};

export const G3U10L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two edges of a book meet and make a corner. What is the opening in that corner called?",
    answer: "An angle", accept: ["angle", "Angle"],
    hints: [
      "Think of the scissors: what was the space between the blades called?",
      "A corner is two edges meeting, with an opening between them.",
      "Name the opening where two arms meet.",
    ],
    wrongFeedback:
      "The opening where two arms meet is called an angle - corners and bends are full of them.",
  },
  {
    n: 2, type: "short",
    question: "One door is open just a crack. A second door is open wide. Which door makes the greater angle with its frame?",
    answer: "The door open wide", accept: ["The second door", "The wide-open door", "The door that is open wide"],
    hints: [
      "What makes one angle greater than another - the door, or its opening?",
      "Compare the two openings: a crack against wide open.",
      "The wider opening is the greater angle - say which door has it.",
    ],
    wrongFeedback:
      "The angle is the OPENING, not the door itself. A crack is a narrow opening; wide open is the greater angle.",
  },
  {
    n: 3, type: "mc",
    question: "Which of these shows an angle?",
    choices: ["A ruler by itself", "The corner of a table", "A round ball", "One line by itself"], answer: "The corner of a table",
    hints: [
      "An angle needs two arms meeting with an opening between them.",
      "A, D have only one straight piece; C has no arms at all.",
      "Find the choice where two edges meet.",
    ],
    wrongFeedback:
      "An angle needs two arms meeting with an opening between them. One ruler or one line alone has no opening, and a ball has no arms.",
  },
  {
    n: 4, type: "short",
    question: "Two roads cross at an intersection. One opening there is wide and the opening beside it is narrow. Which opening is the greater angle?",
    answer: "The wide opening", accept: ["The wide one", "Wide opening"],
    hints: [
      "At a crossing, angles are the openings between the roads.",
      "Greater means a wider opening.",
      "Match \"greater\" to the opening described as wide.",
    ],
    wrongFeedback:
      "Compare the openings themselves: the wide opening is the greater angle. The size of the roads does not matter.",
  },
  {
    n: 5, type: "short",
    question: "Slide A is steep. Slide B is gentle. Which slide makes the greater angle with the ground?",
    answer: "Slide A", accept: ["A", "The steep slide", "Slide A (the steep slide)"],
    hints: [
      "A slope's angle is the opening between the slide and the ground.",
      "The steeper slide leans farther from the ground - its opening is wider.",
      "Pick the slide whose opening is wider.",
    ],
    wrongFeedback:
      "A slope's angle is its opening from the ground. The steep slide leans farther from the ground, so its opening is wider - Slide A.",
  },
  {
    n: 6, type: "short",
    question: "One pair of scissors is open a lot. A second pair is open a little. Which pair shows the greater angle?",
    answer: "The scissors open a lot", accept: ["The first pair", "The one open a lot"],
    hints: [
      "The angle is the opening between the blades. Which pair's opening is wider?",
      "Open a lot means a wide opening; open a little means a narrow one.",
      "Match the greater opening to the pair that is open more.",
    ],
    wrongFeedback:
      "Angle means opening. The pair open a lot has the wider opening, so it shows the greater angle.",
  },
  {
    n: 7, type: "short",
    question: "Mia opens her book a tiny bit. Jon opens his book wide. Whose book shows the greater angle?",
    answer: "Jon's book", accept: ["Jon", "Jon's"],
    hints: [
      "The book's opening is the angle. Whose opening is wider?",
      "A tiny bit against wide open.",
      "The wider opening belongs to one of them - name whose.",
    ],
    wrongFeedback:
      "Whose book opens wider? Jon's book is open wide; Mia's is open a tiny bit. The wider opening is the greater angle.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Kim says: \"The corner of the table is not an angle, because nothing is moving.\" Why is Kim wrong?",
    choices: ["The corner is an angle - two edges meet there and make an opening, and an angle does not need to move", "Kim is right - only moving things can make angles", "The corner is an angle only while the table is being moved"], answer: "The corner is an angle - two edges meet there and make an opening, and an angle does not need to move",
    hints: [
      "Where is the opening in the corner of a table?",
      "Corners and bends are angles even when nothing turns.",
      "Say what the corner really is, and why movement is not needed.",
    ],
    wrongFeedback:
      "Angles live in still corners too. If two edges meet and make an opening, there is an angle - no movement needed.",
  },
  {
    n: 9, type: "mc",
    question: "Which shows the SMALLEST angle?",
    choices: ["A fan opened wide", "A closed fan", "A fan opened halfway", "A door opened wide"], answer: "A closed fan",
    hints: [
      "Smallest angle means the narrowest opening - almost no opening at all.",
      "A, C, and D all show real openings.",
      "Find the choice whose arms are shut together.",
    ],
    wrongFeedback:
      "Smallest angle means the narrowest opening. A closed fan's arms are shut together - almost no opening at all.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Three doors make angles with their frames. Door A is open a crack. Door B is open halfway. Door C is open as wide as it can go. Write the doors in order from the least angle to the greatest angle.",
    answer: "A, B, C", accept: ["A B C", "Door A, Door B, Door C"],
    hints: [
      "Order the openings by width: crack, halfway, wide.",
      "Least angle = narrowest opening; greatest = widest.",
      "Write the three letters in that order.",
    ],
    wrongFeedback:
      "Order the openings by width. A crack is the least angle, halfway is in the middle, and open as wide as it can go is the greatest: A, B, C.",
  },
];
