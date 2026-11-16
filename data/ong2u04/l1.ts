// Lesson ONG2U04 L1 - ON G2 E1.4 "create and interpret simple maps of
// familiar places" and E1.5 "describe the relative positions of several
// objects and the movements needed to get from one object to another."
// There is no map renderer: every map is given in full as a text grid of
// rows, and items grade only what that grid determines.
import type { PracticeItem } from "../u04";
import type { ONG2U04LessonData } from "./index";

export const ONG2U04L1_GOAL =
  "I can read a simple map given as rows of places, describe where places are compared to each other, and describe the movements needed to get from one place to another.";

export const ONG2U04L1_VOCAB = [
  { term: "Map", def: "a drawing of a place from above, showing where things are." },
  { term: "Row and column", def: "a row goes across the map; a column goes up and down the map." },
  { term: "Above and below on a map", def: "on a map, above means toward the top of the page and below means toward the bottom of the page." },
  { term: "Route", def: "the movements you make to get from one place to another, like up 2 squares then right 1 square." },
];

export const ONG2U04L1_TEACHING: ONG2U04LessonData["teaching"] = {
  workedExample:
    "Here is a simple map of a school in Ottawa, written in rows. Top row, left to right: Library, Gym. Bottom row, left to right: Office, Classroom. Read it like this: the Library is in the top-left corner. The Gym is beside the Library, on its right. The Office is directly below the Library. To go from the Office to the Gym: move up 1 square to the Library, then right 1 square to the Gym - a route of up 1, right 1. Maps work because every place keeps the same position compared to the others.",
  selfExplanation: {
    prompt: "On the school map, how do you know the Office is below the Library and not beside it?",
    choices: [
      "Because the word 'Office' is shorter than the word 'Library', so it belongs underneath it",
      "Because in every school, offices are always built below libraries and never beside them",
      "Because the Office is in the same column as the Library, one row down",
    ],
    answer: "Because the Office is in the same column as the Library, one row down",
  },
  paired:
    "Map of a zoo, in rows. Top row, left to right: Bears, Lions. Bottom row, left to right: Monkeys, Birds. What is directly below the Lions? -> The Birds - same column as the Lions, one row down.",
  faded:
    "Map of a zoo, in rows. Top row, left to right: Bears, Lions. Bottom row, left to right: Monkeys, Birds. To go from the Monkeys to the Lions, move up 1 square then ___ 1 square. -> right",
};

export const ONG2U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Use this map of Sunny Park for this question. The map is written in rows. Top row, left to right: Pond, Trees, Playground. Middle row, left to right: Path, Fountain, Picnic tables. Bottom row, left to right: Gate, Benches, Garden. What is in the top-left corner of the map?",
    choices: ["The Pond", "The Gate", "The Garden"],
    answer: "The Pond",
    hints: [
      "Top-left means the first place in the top row.",
      "Read the top row from the left.",
      "The top row starts with the Pond.",
    ],
    wrongFeedback:
      "The top row, left to right, is Pond, Trees, Playground, so the top-left corner holds the Pond. The Gate and Garden are in the bottom row.",
  },
  {
    n: 2, type: "short",
    question: "Map of Sunny Park, in rows. Top row, left to right: Pond, Trees, Playground. Middle row, left to right: Path, Fountain, Picnic tables. Bottom row, left to right: Gate, Benches, Garden. What is directly below the Trees?",
    answer: "The Fountain", accept: ["fountain", "Fountain"],
    hints: [
      "Directly below means the same column, one row down.",
      "The Trees are in the top row, in the middle column. Look one row down in that column.",
      "Below the Trees is the Fountain.",
    ],
    wrongFeedback:
      "The Trees are in the middle column of the top row. One row down in the same column is the middle row's middle place: the Fountain.",
  },
  {
    n: 3, type: "mc",
    question: "Map of Sunny Park, in rows. Top row, left to right: Pond, Trees, Playground. Middle row, left to right: Path, Fountain, Picnic tables. Bottom row, left to right: Gate, Benches, Garden. The Playground is in which corner?",
    choices: ["Top-right corner", "Bottom-left corner", "Bottom-right corner"],
    answer: "Top-right corner",
    hints: [
      "Find the Playground in the rows first.",
      "It is the last place named in the top row.",
      "Last in the top row means the top-right corner.",
    ],
    wrongFeedback:
      "The Playground is the third place in the top row - Pond, Trees, Playground - so it sits in the top-right corner of the map.",
  },
  {
    n: 4, type: "short",
    question: "Map of Sunny Park, in rows. Top row, left to right: Pond, Trees, Playground. Middle row, left to right: Path, Fountain, Picnic tables. Bottom row, left to right: Gate, Benches, Garden. Start at the Gate. Move up 2 squares. Where are you?",
    answer: "The Pond", accept: ["pond", "Pond"],
    hints: [
      "The Gate is in the bottom row, in the left column.",
      "Move up one square at a time in the same column: up 1, then up 1 more.",
      "Gate, then Path, then the Pond.",
    ],
    wrongFeedback:
      "Stay in the left column and count up: the Gate (bottom), up 1 to the Path (middle), up 1 more to the Pond (top).",
  },
  {
    n: 5, type: "short",
    question: "Map of Sunny Park, in rows. Top row, left to right: Pond, Trees, Playground. Middle row, left to right: Path, Fountain, Picnic tables. Bottom row, left to right: Gate, Benches, Garden. Start at the Fountain. Move right 1 square, then down 1 square. Where are you?",
    answer: "The Garden", accept: ["garden", "Garden"],
    hints: [
      "Do the moves one at a time, in order.",
      "Right 1 from the Fountain is the Picnic tables. Then go down 1 in that column.",
      "Below the Picnic tables is the Garden.",
    ],
    wrongFeedback:
      "From the Fountain, right 1 square lands on the Picnic tables (middle row, right column). Down 1 square in the right column lands on the Garden (bottom row).",
  },
  {
    n: 6, type: "mc",
    question: "Map of Sunny Park, in rows. Top row, left to right: Pond, Trees, Playground. Middle row, left to right: Path, Fountain, Picnic tables. Bottom row, left to right: Gate, Benches, Garden. Which sentence is true?",
    choices: [
      "The Benches are to the left of the Garden",
      "The Benches are above the Garden",
      "The Benches are to the right of the Garden",
    ],
    answer: "The Benches are to the left of the Garden",
    hints: [
      "Find the Benches and the Garden in the bottom row.",
      "The bottom row, left to right, is Gate, Benches, Garden.",
      "In that row, the Benches come just before the Garden - on its left.",
    ],
    wrongFeedback:
      "Both are in the bottom row: Gate, Benches, Garden. The Benches are in the same row as the Garden, just before it, so the Benches are to the left of the Garden - not above it and not to its right.",
  },
  {
    n: 7, type: "short",
    question: "Map of Sunny Park, in rows. Top row, left to right: Pond, Trees, Playground. Middle row, left to right: Path, Fountain, Picnic tables. Bottom row, left to right: Gate, Benches, Garden. You go from the Pond straight down to the Gate, square by square. How many squares do you move?",
    answer: "2 squares", accept: ["2", "two squares", "two"],
    hints: [
      "Stay in the left column and count the moves, not the squares you stand on.",
      "Pond to Path is 1 move. Path to Gate is 1 more.",
      "1 + 1 = 2 squares moved.",
    ],
    wrongFeedback:
      "Count moves between squares: Pond down to Path is 1 move, Path down to Gate is another, so you move 2 squares in all.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Map of Sunny Park, in rows. Top row, left to right: Pond, Trees, Playground. Middle row, left to right: Path, Fountain, Picnic tables. Bottom row, left to right: Gate, Benches, Garden. True or false: the Picnic tables are above the Garden on the map.",
    choices: ["True", "False"],
    answer: "True",
    hints: [
      "Find both places and compare their rows.",
      "The Picnic tables are in the middle row; the Garden is in the bottom row, same column.",
      "Middle row is above bottom row: true.",
    ],
    wrongFeedback:
      "The Picnic tables are in the middle row and the Garden is directly below them in the bottom row, same column. So the Picnic tables are above the Garden: true.",
  },
  {
    n: 9, type: "mc",
    question: "Map of Sunny Park, in rows. Top row, left to right: Pond, Trees, Playground. Middle row, left to right: Path, Fountain, Picnic tables. Bottom row, left to right: Gate, Benches, Garden. Which route takes you from the Gate to the Playground?",
    choices: [
      "Up 1 square, then right 1 square",
      "Up 2 squares, then right 2 squares",
      "Right 2 squares, then down 2 squares",
    ],
    answer: "Up 2 squares, then right 2 squares",
    hints: [
      "The Gate is bottom-left and the Playground is top-right.",
      "You must cross 2 rows up and 2 columns across.",
      "Up 2 gets you to the top row; right 2 gets you to the Playground.",
    ],
    wrongFeedback:
      "The Gate is in the bottom-left corner and the Playground is in the top-right corner. You need to move 2 rows up and 2 columns right. Up 1, right 1 only reaches the Fountain, and moving down from the Gate leaves the map.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Map of Sunny Park, in rows. Top row, left to right: Pond, Trees, Playground. Middle row, left to right: Path, Fountain, Picnic tables. Bottom row, left to right: Gate, Benches, Garden. (a) Start at the Pond. Move down 1 square, then right 2 squares. Where are you? (b) Is that place above or below the Garden?",
    answer: "(a) The Picnic tables (b) above",
    accept: ["picnic tables; above", "(a) Picnic tables (b) above", "Picnic tables and above"],
    hints: [
      "(a) Down 1 from the Pond is the Path. Then move right across the middle row.",
      "(a) Path, then Fountain, then the Picnic tables. (b) Compare rows: middle row versus bottom row.",
      "(a) The Picnic tables. (b) Above the Garden.",
    ],
    wrongFeedback:
      "Part (a): down 1 from the Pond lands on the Path; right 2 across the middle row passes the Fountain and lands on the Picnic tables. Part (b): the Picnic tables are in the middle row and the Garden is in the bottom row, so the Picnic tables are above the Garden.",
  },
];
