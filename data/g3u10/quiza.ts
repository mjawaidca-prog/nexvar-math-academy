// Quiz A - first attempt form
// Transcribed from curriculum/content/G3U10-angles.md (outcome AB-G3-3M2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U10_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two sides of a picture frame meet at a corner. What does the opening at that corner show?",
    answer: "An angle", accept: ["Angle", "It shows an angle"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "Two rays start from the same point and form an angle. What is that point called?",
    answer: "The vertex", accept: ["Vertex", "vertex"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which angle is greater?",
    choices: ["A book opened just a crack", "A book opened wide", "A closed book", "A door almost closed"], answer: "A book opened wide",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A windmill blade turns all the way around once. A door opens halfway. Which one turned more?",
    answer: "The windmill blade", accept: ["The windmill blade (a full turn is more turning than opening halfway)"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "A tracing of an angle is laid on a second angle. The vertices match and one arm matches, and the tracing's other arm falls inside the second angle. Which angle is greater?",
    answer: "The second angle", accept: ["The second angle is greater"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Ramp A is steep. Ramp B is gentle. Which ramp makes the greater angle with the ground?",
    answer: "Ramp A", accept: ["A", "The steep ramp"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Angle K is greater than a traced corner angle. Angle L is less than the same traced corner angle. Which angle is greater, K or L?",
    answer: "Angle K", accept: ["K"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Ben says: \"My angle is greater because its arms are longer.\" The two angles are laid on top of each other, and Ben's angle's free arm falls inside the other angle. Why is Ben wrong, and which angle is greater?",
    choices: ["The other angle is greater - the opening decides an angle, not arm length, and Ben's free arm fell inside", "Ben is right - longer arms make a greater angle", "The two angles are equal, because both have two arms"], answer: "The other angle is greater - the opening decides an angle, not arm length, and Ben's free arm fell inside",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "Which of these is a right angle?",
    choices: ["The corner of a sheet of paper", "The opening of a door opened wide", "The opening of scissors open a crack", "The slope of a slide"], answer: "The corner of a sheet of paper",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - referent test",
    question:
      "Three angles are tested with the corner of a page. The corner of a window matches exactly. An open laptop opens wider than the page corner. A tent flap's corner is narrower than the page corner. Which one is a right angle?",
    answer: "The corner of the window", accept: ["The window corner", "The corner of a window"],
    hints: ["", "", ""],
  },
];
