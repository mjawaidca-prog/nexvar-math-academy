// Quiz A - first attempt form
// Transcribed from curriculum/content/T3U11-spatial-puzzles.md (outcome AB-MAT10-3-G1)
// No hints in quizzes, by design - hint rungs are empty placeholders.

import type { PracticeItem } from "../u04";

export const T3U11_QUIZA_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "To crack a new sliding-tile puzzle, Ana first plays a smaller 2 x 2 version of it. Which strategy is she using?",
    choices: ["Guess and check", "Simplify the original problem", "Eliminate possibilities", "Work backward"],
    answer: "Simplify the original problem",
    hints: ["", "", ""],
  },
  {
    n: 2, type: "short",
    question: "The minimum moves for 1, 2, 3 and 4 discs in Towers of Hanoi are 1, 3, 7 and 15. Following the pattern, what is the minimum for 5 discs?",
    answer: "31", accept: ["31 moves"],
    hints: ["", "", ""],
  },
  {
    n: 3, type: "short",
    question: "A tangram square has area 24 cm2. Each small triangle is 1/16 of the whole. What is the area of one small triangle?",
    answer: "1.5 cm2", accept: ["1.5 cm²", "3/2 cm2", "1.5"],
    hints: ["", "", ""],
  },
  {
    n: 4, type: "mc",
    question: "A pentomino is a piece made of exactly how many unit squares joined edge to edge?",
    choices: ["4", "5", "6", "12"], answer: "5",
    hints: ["", "", ""],
  },
  {
    n: 5, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Can exactly 6 pentominoes tile a 7 x 4 board with no gaps or overlaps? Answer yes or no, and show the counting check that decides it.",
    answer: "No - the board has 28 unit squares, but 6 pentominoes cover 30 unit squares, and 30 is not equal to 28",
    accept: ["No. The board has 7 x 4 = 28 unit squares; 6 pentominoes cover 6 x 5 = 30 unit squares. 30 is not 28, so no arrangement can tile it exactly.", "No, 30 is not equal to 28"],
    hints: ["", "", ""],
  },
  {
    n: 6, type: "short",
    question: "A board of 45 unit squares is tiled exactly by pentominoes. How many pentominoes are used?",
    answer: "9", accept: ["9 pentominoes"],
    hints: ["", "", ""],
  },
  {
    n: 7, type: "mc",
    question: "In Dots and Boxes, one box has three of its four sides already drawn, and it is your move. The best play is to:",
    choices: ["Draw a side somewhere else and save it", "Draw the fourth side, claim the box, and take the extra turn", "Pass the turn", "Start a new row of boxes"],
    answer: "Draw the fourth side, claim the box, and take the extra turn",
    hints: ["", "", ""],
  },
  {
    n: 8, type: "short",
    question: "A Hanoi \"solution\" for 2 discs reads: \"1) Large -> Target. 2) Small -> onto Large. Solved in 2 moves!\" Find the error.",
    answer: "Large cannot move first - Small starts on top of it, and only the top disc of a peg can move; the real minimum for 2 discs is 3 moves",
    accept: ["The Large disc cannot move first - the Small disc starts ON TOP of it, and only the top disc of a peg can move. The claimed first move is illegal, so the \"solution\" fails at move 1 (the real minimum for 2 discs is 3).", "The first move is illegal: only the top disc can move"],
    hints: ["", "", ""],
  },
  {
    n: 9, type: "short",
    question: "A tangram square has area 64 cm2. Find the combined area of the medium triangle and the square piece.",
    answer: "16 cm2", accept: ["16 cm²", "16"],
    hints: ["", "", ""],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "The goal: solve the 2-disc Hanoi onto the TARGET peg (discs: Small, Large; pegs: Start, Middle, Target). A claimed solution reads: \"1) Small: Start -> Target. 2) Large: Start -> Middle. 3) Small: Target -> Middle. Solved!\" (a) Is every move legal? (b) Is the puzzle solved as specified?",
    answer: "(a) Yes - every move is legal (b) No - the finished tower stands on the MIDDLE peg, not the Target peg",
    accept: ["(a) Yes - move 1 places Small on an empty peg; move 2 places Large on an empty peg; move 3 lands Small on Large, smaller on larger. (b) No - the finished tower stands on the MIDDLE peg, not the Target peg, so the claim \"solved\" fails against the stated goal.", "(a) Yes (b) No - tower is on Middle, not Target"],
    hints: ["", "", ""],
  },
];
