// Quiz B - retake form, parallel to Quiz A
// Transcribed from curriculum/content/G3U10-angles.md (outcome AB-G3-3M2)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const G3U10_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two roads cross each other. What are the openings where they cross examples of?",
    answer: "Angles", accept: ["angles", "They are angles"],
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "A door turns on its hinge. In the angle the door makes, what does the hinge act as?",
    answer: "The vertex", accept: ["Vertex", "vertex"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "mc",
    question: "Which angle is greater?",
    choices: ["A fan opened wide", "A fan opened a little", "A closed fan", "A fan opened a tiny crack"], answer: "A fan opened wide",
    hints: ["", "", ""],
  },
  {
    n: 4, type: "short",
    question: "A dancer spins all the way around once. A door swings open a little. Which one is the greater turn?",
    answer: "The dancer's spin", accept: ["The dancer", "The dancer's full spin"],
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short",
    question: "Two angles are superimposed. The vertices line up and one arm of each lines up. Angle P's free arm falls outside Angle Q's free arm. Which angle is greater?",
    answer: "Angle P", accept: ["P"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "Slide C is very steep. Slide D is gentle. Which slide makes the SMALLER angle with the ground?",
    answer: "Slide D", accept: ["D", "The gentle slide"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "short",
    question: "Angle R is less than a traced corner angle. Angle S is greater than the same traced corner angle. Which angle is greater, R or S?",
    answer: "Angle S", accept: ["S"],
    hints: ["", "", ""],
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Rae says: \"My angle is greater because its arms are longer.\" The two angles are laid on top of each other, and Rae's angle's free arm falls inside the other angle. Why is Rae wrong, and which angle is greater?",
    choices: ["The other angle is greater - the opening decides an angle, not arm length, and Rae's free arm fell inside", "Rae is right - longer arms make a greater angle", "The two angles are equal, because both have two arms"], answer: "The other angle is greater - the opening decides an angle, not arm length, and Rae's free arm fell inside",
    hints: ["", "", ""],
  },
  {
    n: 9, type: "mc",
    question: "What is the best tool for testing whether an angle is a right angle?",
    choices: ["The corner of a sheet of paper", "A round plate", "A rope", "A ball"], answer: "The corner of a sheet of paper",
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - referent test",
    question:
      "Three corners are tested with the corner of a sheet of paper. A tile corner matches exactly. A partly open door opens wider than the paper corner. The opening of closing scissors is narrower than the paper corner. Which one is a right angle?",
    answer: "The tile corner", accept: ["The tile corner is a right angle", "A tile corner"],
    hints: ["", "", ""],
  },
];
