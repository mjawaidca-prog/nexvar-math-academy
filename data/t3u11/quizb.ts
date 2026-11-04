// Quiz B - retake form (parallel to Quiz A)
// Transcribed from curriculum/content/T3U11-spatial-puzzles.md (outcome AB-MAT10-3-G1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const T3U11_QUIZB_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Working from a finished tangram silhouette, Ben removes the pieces one at a time to learn how it was built. Which strategy is he using?",
    choices: ["Guess and check", "Make a systematic list", "Work backward", "Simplify the problem"],
    answer: "Work backward",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "The minimum for 2 discs in Towers of Hanoi is 3 moves, and each added disc doubles the minimum and adds 1. What is the minimum for 4 discs?",
    answer: "15", accept: ["15 moves"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A tangram square has area 48 cm2. One large triangle is 1/4 of the whole. What is the area of one large triangle?",
    answer: "12 cm2", accept: ["12 cm²", "12"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "Which tangram piece covers exactly 1/8 of the whole square?",
    choices: ["Each small triangle", "The medium triangle", "Each large triangle", "Half the square piece"],
    answer: "The medium triangle",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A 5 x 6 board (30 unit squares) is claimed to be tiled by 5 pentominoes plus one domino (a 2-square piece). Does the area check pass? Show the count.",
    answer: "No - the pieces cover 5 x 5 + 2 = 27 unit squares, but the board has 30; they fall 3 squares short",
    accept: ["No. The claimed pieces cover 5 x 5 + 2 = 27 unit squares, but the board has 30. 27 is not 30 - the pieces fall 3 squares short, so the tiling claim fails the count.", "No, 27 is not equal to 30"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "How many pentominoes exactly fill a region of 35 unit squares?",
    answer: "7", accept: ["7 pentominoes"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "In a peg puzzle, a solver writes down every legal first jump, then crosses off each one that would leave a peg stranded in a corner. Which strategies is the solver using?",
    choices: ["A systematic list, and eliminate possibilities", "Guess and check only", "Work backward", "Develop alternative approaches only"],
    answer: "A systematic list, and eliminate possibilities",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question: "A student claims a 3 x 4 board (12 unit squares) can be tiled by pentominoes \"if the pieces hang over the edge a little.\" Find the two errors in this claim.",
    answer: "Error 1: a tiling allows no overhang - pieces must lie entirely inside the board. Error 2: 12 is not a multiple of 5, so no number of 5-square pieces can cover 12 squares exactly",
    accept: ["Error 1: a tiling allows no overhang - pieces must lie entirely inside the board with no gaps or overlaps, so \"hanging over\" is not tiling. Error 2: the count already forbids it - 12 is not a multiple of 5, so no number of 5-square pieces can cover 12 squares exactly.", "Overhang is not tiling, and 12 is not a multiple of 5"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A tangram square has area 80 cm2. The two large triangles together cover what area?",
    answer: "40 cm2", accept: ["40 cm²", "40"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "The goal: solve the 3-disc Hanoi onto the MIDDLE peg. A claimed solution reads: \"1) Small: Start -> Target. 2) Medium: Start -> Middle. 3) Small: Target -> Middle. 4) Large: Start -> Target. 5) Small: Middle -> Start. 6) Medium: Middle -> Target. 7) Small: Start -> Target. Solved on the Middle peg in 7!\" (a) Is every move legal? (b) Is the claim correct?",
    answer: "(a) Yes - every move is legal (b) No - the complete tower ends on the TARGET peg, not the Middle peg; the solution is genuine but the claim names the wrong peg",
    accept: ["(a) Yes - every move is legal: each landing is onto an empty peg or a larger disc (moves 3, 6 and 7 land Small onto Medium, Medium onto Large, Small onto Medium). (b) No - the claim names the wrong peg: the traced final position has the complete tower on the TARGET peg, not the Middle peg. The 7-move solution itself is genuine, but \"solved on the Middle peg\" is false.", "(a) Yes (b) No - tower is on Target, not Middle"],
    hints: ["", "", ""],
  },
];
