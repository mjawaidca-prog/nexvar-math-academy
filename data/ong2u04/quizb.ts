// Quiz B - second attempt form (parallel to Quiz A)
// ON G2 E1.4/E1.5 simple maps and positions. Maps are given in full as
// text rows. No hints in quizzes, by design.

import type { PracticeItem } from "../u04";

export const ONG2U04_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Map of a schoolyard in London, Ontario, in rows. Top row, left to right: Garden, Sandbox, Swings. Middle row, left to right: Climber, Path, Slide. Bottom row, left to right: Bench, Gate, Bike rack. What is in the top-right corner of the map?",
    choices: ["The Swings", "The Bench", "The Bike rack"],
    answer: "The Swings",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Map of a schoolyard, in rows. Top row, left to right: Garden, Sandbox, Swings. Middle row, left to right: Climber, Path, Slide. Bottom row, left to right: Bench, Gate, Bike rack. What is directly below the Sandbox?",
    answer: "The Path", accept: ["path", "Path"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Map of a schoolyard, in rows. Top row, left to right: Garden, Sandbox, Swings. Middle row, left to right: Climber, Path, Slide. Bottom row, left to right: Bench, Gate, Bike rack. The Bike rack is in which corner?",
    choices: ["Bottom-right corner", "Top-right corner", "Bottom-left corner"],
    answer: "Bottom-right corner",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Map of a schoolyard, in rows. Top row, left to right: Garden, Sandbox, Swings. Middle row, left to right: Climber, Path, Slide. Bottom row, left to right: Bench, Gate, Bike rack. Start at the Bench. Move right 2 squares. Where are you?",
    answer: "The Bike rack", accept: ["bike rack", "Bike rack"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Map of a schoolyard, in rows. Top row, left to right: Garden, Sandbox, Swings. Middle row, left to right: Climber, Path, Slide. Bottom row, left to right: Bench, Gate, Bike rack. Start at the Path. Move up 1 square, then left 1 square. Where are you?",
    answer: "The Garden", accept: ["garden", "Garden"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Map of a schoolyard, in rows. Top row, left to right: Garden, Sandbox, Swings. Middle row, left to right: Climber, Path, Slide. Bottom row, left to right: Bench, Gate, Bike rack. Which sentence is true?",
    choices: [
      "The Slide is above the Bike rack",
      "The Slide is below the Bike rack",
      "The Slide is to the right of the Bike rack",
    ],
    answer: "The Slide is above the Bike rack",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Map of a schoolyard, in rows. Top row, left to right: Garden, Sandbox, Swings. Middle row, left to right: Climber, Path, Slide. Bottom row, left to right: Bench, Gate, Bike rack. You go from the Garden straight down to the Bench, square by square. How many squares do you move?",
    answer: "2 squares", accept: ["2", "two squares", "two"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Map of a schoolyard, in rows. Top row, left to right: Garden, Sandbox, Swings. Middle row, left to right: Climber, Path, Slide. Bottom row, left to right: Bench, Gate, Bike rack. True or false: the Climber is below the Garden.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Map of a schoolyard, in rows. Top row, left to right: Garden, Sandbox, Swings. Middle row, left to right: Climber, Path, Slide. Bottom row, left to right: Bench, Gate, Bike rack. Which route takes you from the Bike rack to the Garden?",
    choices: [
      "Left 1 square, then up 1 square",
      "Up 2 squares, then left 2 squares",
      "Left 2 squares, then down 2 squares",
    ],
    answer: "Up 2 squares, then left 2 squares",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Map of a schoolyard, in rows. Top row, left to right: Garden, Sandbox, Swings. Middle row, left to right: Climber, Path, Slide. Bottom row, left to right: Bench, Gate, Bike rack. (a) Start at the Swings. Move left 2 squares, then down 1 square. Where are you? (b) Is that place above or below the Bench?",
    answer: "(a) The Climber (b) above",
    accept: ["climber; above", "(a) Climber (b) above", "Climber and above"],
    hints: ["", "", ""],
  },
];
