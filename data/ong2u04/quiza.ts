// Quiz A - first attempt form
// ON G2 E1.4/E1.5 simple maps and positions. Maps are given in full as
// text rows. No hints in quizzes, by design.

import type { PracticeItem } from "../u04";

export const ONG2U04_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Map of a fairground in Kingston, in rows. Top row, left to right: Ferris wheel, Games, Food stalls. Middle row, left to right: Stage, Fountain, Rides. Bottom row, left to right: Entrance, Tickets, Parking. What is in the bottom-right corner of the map?",
    choices: ["The Parking", "The Ferris wheel", "The Stage"],
    answer: "The Parking",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Map of a fairground, in rows. Top row, left to right: Ferris wheel, Games, Food stalls. Middle row, left to right: Stage, Fountain, Rides. Bottom row, left to right: Entrance, Tickets, Parking. What is directly above the Tickets?",
    answer: "The Fountain", accept: ["fountain", "Fountain"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Map of a fairground, in rows. Top row, left to right: Ferris wheel, Games, Food stalls. Middle row, left to right: Stage, Fountain, Rides. Bottom row, left to right: Entrance, Tickets, Parking. The Entrance is in which corner?",
    choices: ["Bottom-left corner", "Top-left corner", "Top-right corner"],
    answer: "Bottom-left corner",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "Map of a fairground, in rows. Top row, left to right: Ferris wheel, Games, Food stalls. Middle row, left to right: Stage, Fountain, Rides. Bottom row, left to right: Entrance, Tickets, Parking. Start at the Parking. Move up 2 squares. Where are you?",
    answer: "The Food stalls", accept: ["food stalls", "Food stalls"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Map of a fairground, in rows. Top row, left to right: Ferris wheel, Games, Food stalls. Middle row, left to right: Stage, Fountain, Rides. Bottom row, left to right: Entrance, Tickets, Parking. Start at the Fountain. Move left 1 square, then up 1 square. Where are you?",
    answer: "The Ferris wheel", accept: ["ferris wheel", "Ferris wheel"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc",
    question: "Map of a fairground, in rows. Top row, left to right: Ferris wheel, Games, Food stalls. Middle row, left to right: Stage, Fountain, Rides. Bottom row, left to right: Entrance, Tickets, Parking. Which sentence is true?",
    choices: [
      "The Rides are below the Food stalls",
      "The Rides are above the Food stalls",
      "The Rides are to the left of the Food stalls",
    ],
    answer: "The Rides are below the Food stalls",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Map of a fairground, in rows. Top row, left to right: Ferris wheel, Games, Food stalls. Middle row, left to right: Stage, Fountain, Rides. Bottom row, left to right: Entrance, Tickets, Parking. You go from the Entrance straight across to the Parking, square by square. How many squares do you move?",
    answer: "2 squares", accept: ["2", "two squares", "two"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Map of a fairground, in rows. Top row, left to right: Ferris wheel, Games, Food stalls. Middle row, left to right: Stage, Fountain, Rides. Bottom row, left to right: Entrance, Tickets, Parking. True or false: the Stage is to the right of the Fountain.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Map of a fairground, in rows. Top row, left to right: Ferris wheel, Games, Food stalls. Middle row, left to right: Stage, Fountain, Rides. Bottom row, left to right: Entrance, Tickets, Parking. Which route takes you from the Entrance to the Food stalls?",
    choices: [
      "Up 1 square, then right 1 square",
      "Right 2 squares, then up 2 squares",
      "Up 2 squares, then left 2 squares",
    ],
    answer: "Right 2 squares, then up 2 squares",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Map of a fairground, in rows. Top row, left to right: Ferris wheel, Games, Food stalls. Middle row, left to right: Stage, Fountain, Rides. Bottom row, left to right: Entrance, Tickets, Parking. (a) Start at the Ferris wheel. Move down 1 square, then right 2 squares. Where are you? (b) Is that place above or below the Parking?",
    answer: "(a) The Rides (b) above",
    accept: ["rides; above", "(a) Rides (b) above", "Rides and above"],
    hints: ["", "", ""],
  },
];
