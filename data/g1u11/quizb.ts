// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/G1U11-comparing-length-size.md (outcome AB-G1-1M1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G1U11_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two spoons lie side by side. Their ends line up at the left. The silver spoon reaches farther than the black spoon. Which spoon is shorter?",
    answer: "The black spoon", accept: ["the black spoon", "black spoon"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "mc",
    question: "Three ribbons hang from hooks. Their tops line up. Ribbon A hangs lowest. Ribbon C hangs the least. Ribbon B hangs in the middle. Which ribbon is the longest?",
    choices: ["Ribbon A", "Ribbon B", "Ribbon C"], answer: "Ribbon A",
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "Across the front of a fridge, from one side to the other side, is the fridge's height, width, or depth?",
    answer: "Width", accept: ["width"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A small rug leaves part of the floor showing. A big rug covers the whole floor. Which rug covers more?",
    answer: "The big rug", accept: ["the big rug", "big rug"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "mc",
    question: "Water from Jug A fills Jug B, and water is still left in Jug A. Which jug holds more?",
    choices: ["Jug A", "Jug B", "They hold the same"], answer: "Jug A",
    hints: ["", "", ""],
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Two pencils lie on a desk. The green pencil starts farther to the right, and its end is farther right too. Leo says, \"The green pencil is longer.\" What did Leo forget?",
    choices: ["He forgot to line up the ends", "He forgot to look at the ends", "Green pencils are longer"], answer: "He forgot to line up the ends",
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "From school, the zoo is far. From school, the post office is near. Which trip from school is longer?",
    answer: "The trip to the zoo", accept: ["the trip to the zoo", "the zoo", "zoo"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A ribbon matches the height of a chair. The same ribbon is too short for a table. Which is taller, the chair or the table?",
    answer: "The table is taller. The ribbon matches the chair, but the table is more than the ribbon, so table beats ribbon = chair.", accept: ["The table is taller", "the table is taller", "The table", "table"],
    hints: ["", "", ""],
  },
];
