// Lesson G3U07 L4 - transcribed from curriculum/content/G3U07-equality-equations.md
import type { PracticeItem } from "../u04";

export const G3U07L4_GOAL =
  "I can find the unknown in an equation with one operation - whether the unknown is on the left or the right - by undoing the operation, and I can check my answer by putting it back into the equation. I can write and solve an equation for a problem.";

export const G3U07L4_VOCAB = [
  { term: "Solve", def: "to find the value of the unknown that makes an equation true." },
  { term: "Solution", def: "that value itself: in □ + 7 = 18, the solution is □ = 11." },
  { term: "Undo", def: "to reverse an operation: adding is undone by subtracting, dividing is undone by multiplying, and the other way round." },
  { term: "Check", def: "to put the solution back into the original equation and confirm both sides have the same value." },
];

export const G3U07L4_TEACHING = {
  workedExample:
    "Solve □ - 6 = 11. Step 1: Name what happened to the box: 6 was SUBTRACTED from it. Step 2: Undo it - add 6 back: □ = 11 + 6 = 17. Step 3: Check in the ORIGINAL equation: 17 - 6 = 11. Second form: 20 = □ + 8. The unknown is on the right; undo the +8 by subtracting 8 from both sides: □ = 20 - 8 = 12. Check: 12 + 8 = 20. Balance view, in words: undoing is taking the same weight off both pans - or putting the same weight back on both pans - until the box sits alone.",
  selfExplanation: {
    prompt: "In □ - 6 = 11, why do we ADD 6 to find the box?",
    choices: [
      "Because the 6 was taken away from the box; adding it back undoes the subtraction and rebuilds what the box started with",
      "Because addition is always the first move in solving",
    ],
    answer: "Because the 6 was taken away from the box; adding it back undoes the subtraction and rebuilds what the box started with",
  },
  paired: "Solve and check: □ + 9 = 21 -> □ = 12; check: 12 + 9 = 21",
  faded:
    "\"16 = □ - 4: undo by adding 4, so □ = 16 + 4 = ___\" -> 20",
};

export const G3U07L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Solve: □ + 7 = 18",
    answer: "11", accept: ["□ = 11"],
    hints: [
      "What is attached to the box, and by which operation?",
      "Undo it on the total: the total loses the attached amount.",
      "Compute 18 - 7; then check by adding your answer to 7.",
    ],
    wrongFeedback:
      "Undo the +7 by subtracting 7: 18 - 7. Then check: 11 + 7 = 18.",
  },
  {
    n: 2, type: "short",
    question: "Solve: □ - 8 = 13",
    answer: "21", accept: ["□ = 21"],
    hints: [
      "Did the box gain or lose 8?",
      "To rebuild a box that LOST an amount, you add the amount back.",
      "Compute 13 + 8; check by subtracting 8 from your answer.",
    ],
    wrongFeedback:
      "The 8 was taken away. Undo by ADDING 8: 13 + 8. Subtracting again would shrink the box further.",
  },
  {
    n: 3, type: "short",
    question: "Solve: 24 = □ x 4",
    answer: "6", accept: ["□ = 6"],
    hints: [
      "The unknown sits on the right. Does that change the undo move?",
      "Read it as □ x 4 = 24 if that helps - the sides are interchangeable.",
      "Divide 24 into 4 equal groups.",
    ],
    wrongFeedback:
      "The unknown is on the right - solve the same way. Undo x4 by dividing: 24 / 4.",
  },
  {
    n: 4, type: "short",
    question: "Solve: □ / 5 = 4",
    answer: "20", accept: ["□ = 20"],
    hints: [
      "The box was split - into how many parts, and how big is each part?",
      "Rebuilding a split box means multiplying parts by part-size.",
      "Compute 4 x 5; check by dividing your answer by 5.",
    ],
    wrongFeedback:
      "The box was split into 5 parts of 4. Rebuild the whole: 4 x 5.",
  },
  {
    n: 5, type: "mc",
    question: "Which move finds □ in □ - 9 = 15?",
    choices: ["15 - 9", "15 + 9", "15 x 9", "9 - 15"], answer: "15 + 9",
    hints: [
      "Picture the box before the 9 was taken: bigger or smaller than 15?",
      "Only one move makes the box bigger by exactly the lost amount.",
      "Add the lost 9 to the 15 that remain.",
    ],
    wrongFeedback:
      "The box lost 9; adding 9 back undoes the loss. A) subtracts a second time - test it: 6 - 9 cannot even give 15.",
  },
  {
    n: 6, type: "mc",
    question: "The solution of 7 x □ = 42 is:",
    choices: ["5", "6", "7", "49"], answer: "6",
    hints: [
      "Which operation undoes x7?",
      "Test the choices in the equation: 7 x 5 = 35, 7 x 6 = ?",
      "Divide 42 by 7; the quotient is the solution.",
    ],
    wrongFeedback:
      "Undo x7 by dividing: 42 / 7 = 6. Verify before you trust it: 7 x 6 = 42. D) is 42 + 7 in disguise (or 7 x 7 thinking).",
  },
  {
    n: 7, type: "short",
    question: "Sam gave 6 stickers to a friend and now has 15 left. How many stickers did he start with? Write an equation and solve it.",
    answer: "21", accept: ["□ - 6 = 15, so □ = 21 stickers", "21 stickers"],
    hints: [
      "Start, change, end: which of the three is unknown?",
      "The equation is (start) - 6 = 15. The start is rebuilt by undoing the subtraction.",
      "Compute 15 + 6; that is the starting count.",
    ],
    wrongFeedback:
      "Start - given away = left: □ - 6 = 15. The start is found by undoing: 15 + 6.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "To solve □ - 7 = 12, Kim subtracted: 12 - 7 = 5, and said □ = 5. Find Kim's error, solve correctly, and check.",
    answer: "19", accept: ["Kim used the same operation instead of undoing it - the box had already lost 7, and subtracting again moves the wrong way. Correct: □ = 19 (undo: 12 + 7). Check: 19 - 7 = 12.", "□ = 19"],
    hints: [
      "Before the method - test Kim's answer: put 5 into □ - 7 = 12. Can it work?",
      "The box lost 7 BEFORE the equation; Kim subtracted AGAIN. Undoing means the opposite direction.",
      "Add 7 to 12 for the solution; check by subtracting 7 from it.",
    ],
    wrongFeedback:
      "Name what happened to the box FIRST (it lost 7), then pick the opposite move. Then prove it with the check.",
  },
  {
    n: 9, type: "short",
    question: "A ribbon was cut into 4 equal pieces of 6 cm each. How long was the ribbon at the start? Write an equation and solve it.",
    answer: "24", accept: ["□ / 4 = 6, so □ = 24 cm", "24 cm"],
    hints: [
      "What was divided, and what is each part worth?",
      "Equation: whole / 4 = 6. Undoing a division is a multiplication.",
      "Compute 6 x 4; the unit is centimetres.",
    ],
    wrongFeedback:
      "The whole ribbon was divided into 4 parts of 6: □ / 4 = 6. Undo by multiplying: 6 x 4.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - solve and check",
    question: "Solve 27 = 3 x □ and check your answer by putting it back into the equation.",
    answer: "9", accept: ["□ = 9. Check: 3 x 9 = 27.", "□ = 9"],
    hints: [
      "Which operation attaches the 3 to the box?",
      "Undo it by dividing 27 by 3.",
      "Write the check exactly: replace □ with your answer in 27 = 3 x □ and confirm both sides match.",
    ],
    wrongFeedback:
      "The gate needs both parts: undo x3 (27 / 3 = 9), then show the substitution 3 x 9 = 27 in the original.",
  },
];
