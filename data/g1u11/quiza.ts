// Quiz A - first attempt form
// Transcribed from curriculum/content/G1U11-comparing-length-size.md (outcome AB-G1-1M1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U11_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two crayons lie side by side. Their ends line up at the left. The green crayon reaches farther. Which crayon is longer?",
    answer: "The green crayon", accept: ["the green crayon", "green"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Three ropes line up at the left. Rope A stops first. Rope C goes farthest. Rope B stops in the middle. Which rope is the shortest?",
    choices: ["Rope A", "Rope B", "Rope C"], answer: "Rope A",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "From the front of a drawer to the back of the drawer is the drawer's height, width, or depth?",
    answer: "Depth", accept: ["depth"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "All the water in a small pot pours into a big pot. The big pot is not full. Which pot holds more?",
    answer: "The big pot", accept: ["the big pot", "big pot"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Which thing covers more area?",
    choices: ["A hand on a page", "A bed sheet on a bed", "A coin on a table"], answer: "A bed sheet on a bed",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Two ribbons lie on a table. The red ribbon starts at the edge of the table. The blue ribbon starts in the middle of the table. The blue ribbon's end is farther right. Ana says, \"The blue ribbon is longer.\" What did Ana forget?",
    answer: "Ana forgot to line up the ends. The ribbons did not start at the same place, so reaching farther right does not prove the blue ribbon is longer.", accept: ["Ana forgot to line up the ends", "She forgot to line up the ends", "to line up the ends", "The ribbons did not start at the same place"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "The gym is far from our classroom. The library is near our classroom. Which one is closer to our classroom?",
    answer: "The library", accept: ["the library", "library"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A string is longer than Plant 1. The same string is shorter than Plant 2. Which plant is taller? Tell how you know.",
    answer: "Plant 2 is taller. The string is in the middle: Plant 2 is more than the string, and the string is more than Plant 1, so Plant 2 beats string beats Plant 1.", accept: ["Plant 2 is taller", "plant 2 is taller", "Plant 2"],
    hints: ["", "", ""],
  },
];
