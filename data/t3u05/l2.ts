// Lesson T3U05 L2 - transcribed from curriculum/content/T3U05-pythagoras.md (Lesson L2)
import type { PracticeItem } from "../u04";

export const T3U05L2_GOAL =
  "I can find the hypotenuse when I know both legs, and I can rearrange c^2 = a^2 + b^2 to find a missing LEG - subtracting before I take the square root (that rearrangement is the A1 skill: isolate the unknown by doing the same operation to both sides).";

export const T3U05L2_VOCAB = [
  { term: "Isolate", def: "to get the unknown alone on one side of an equation by doing the same operation to both sides (preservation of equality)." },
  { term: "Square root", def: "the number that, multiplied by itself, gives the number under the root: √225 = 15 because 15 x 15 = 225. It undoes squaring." },
  { term: "Unknown side", def: "the side whose length the problem asks for; it gets the letter (a, b or c) in the equation." },
  { term: "Substitution check", def: "putting your answer back into a^2 + b^2 = c^2 to prove the areas balance." },
];

export const T3U05L2_TEACHING = {
  workedExample:
    "A right triangle has legs 9 m and 12 m. Find the hypotenuse. Step 1 (label first): the unknown is opposite the right angle, so it is c. Legs: a = 9, b = 12. Step 2 (EQUATION model): c^2 = a^2 + b^2 = 9^2 + 12^2 = 81 + 144 = 225. Step 3 (undo the square): c = √225 = 15 m. Step 4 (substitution check): 81 + 144 = 225, and 15 > 12 - the hypotenuse beats the longest leg, as it must. Say it plainly: for the hypotenuse, the moves are SQUARE, ADD, ROOT. The answer is never the sum of the legs (9 + 12 = 21 is the classic wrong turn).",
  selfExplanation: {
    prompt: "c^2 = 225 is not the finished answer because...",
    choices: [
      "c^2 is the AREA of the square on the hypotenuse; the side length needs the square root",
      "Answers must always be decimals",
    ],
    answer: "c^2 is the AREA of the square on the hypotenuse; the side length needs the square root",
  },
  paired: "Legs 6 m and 8 m. Hypotenuse? -> c^2 = 36 + 64 = 100, c = 10 m",
  faded:
    "\"Legs 5 cm and 12 cm: c^2 = 25 + 144 = ___, so c = √___ = ___ cm\" -> 169; 169; 13 cm",
};

export const T3U05L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right triangle has legs 6 cm and 8 cm. Find the hypotenuse.",
    answer: "10 cm",
    hints: [
      "Is the unknown opposite the right angle? Then it is c.",
      "EQUATION model: c^2 = a^2 + b^2 - square, add, root.",
      "c^2 = 100, c = √100 = 10 cm.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A right triangle has hypotenuse 13 m and one leg 5 m. Find the other leg.",
    answer: "12 m",
    hints: [
      "The unknown is a leg, not the hypotenuse - which move comes before the root: add or subtract?",
      "Isolate: b^2 = c^2 - a^2.",
      "b^2 = 144, b = 12 m.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A right triangle has legs 5 cm and 12 cm. Its hypotenuse is:",
    choices: ["17 cm", "13 cm", "11 cm", "60 cm"], answer: "13 cm",
    hints: [
      "Rule out first: the hypotenuse is longer than 12 but nowhere near 5 x 12.",
      "c^2 = 25 + 144.",
      "c^2 = 169, c = 13 cm. (17 adds the legs; 60 multiplies them.)",
    ],
  },
  {
    n: 4, type: "short",
    question: "A wheelchair ramp must rise 0.5 m over a horizontal run of 1.2 m. How long is the sloped surface of the ramp?",
    answer: "1.3 m", accept: ["1.3"],
    hints: [
      "The sloped surface is opposite the right angle between the rise and the run - it is which side?",
      "c^2 = (run)^2 + (rise)^2.",
      "c^2 = 1.44 + 0.25 = 1.69, c = 1.3 m.",
    ],
  },
  {
    n: 5, type: "short",
    question: "In the equation c^2 = a^2 + b^2, c = 20 and a = 16. Find b, showing the isolation step. (A1)",
    answer: "b = 12", accept: ["12"],
    hints: [
      "b is a leg. What must happen to a^2 before you can root?",
      "Subtract a^2 from both sides: b^2 = c^2 - a^2 (preservation of equality).",
      "b^2 = 400 - 256 = 144, b = √144 = 12.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "A right triangle has hypotenuse 17 cm and one leg 8 cm. Which set-up correctly finds the other leg, b?",
    choices: ["b^2 = 17^2 + 8^2", "b^2 = 17^2 - 8^2", "b = 17 - 8", "b^2 = 8^2 - 17^2"], answer: "b^2 = 17^2 - 8^2",
    hints: [
      "A leg-square is PART of the hypotenuse-square - the known leg's share comes off.",
      "Isolate b^2 by subtracting the known leg-square from c^2.",
      "b^2 = 289 - 64 = 225. (Subtracting lengths is wrong, and 8^2 - 17^2 would give a negative area.)",
    ],
  },
  {
    n: 7, type: "short",
    question: "A flat-screen TV is advertised by its diagonal: 65 cm. The screen's height is 39 cm. How wide is the screen? (The diagonal, height and width form a right triangle.) (A1)",
    answer: "52 cm",
    hints: [
      "The diagonal is the hypotenuse. The width is a leg - set up the isolation.",
      "w^2 = c^2 - h^2.",
      "w^2 = 4225 - 1521 = 2704, w = 52 cm. Check: 52 < 65.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam finds a missing leg: hypotenuse 10 cm, known leg 6 cm. Sam writes: \"b^2 = 10^2 + 6^2 = 136, so b is about 11.7 cm.\" Find Sam's two mistakes (there is a method mistake AND a size mistake) and give the correct leg.",
    answer: "8 cm", accept: ["Method: for a leg you SUBTRACT the known leg-square, not add - b^2 = 100 - 36 = 64, b = 8 cm. Size: Sam's 11.7 cm \"leg\" is LONGER than the 10 cm hypotenuse, which is impossible - the hypotenuse is always the longest side.", "Sam added instead of subtracting; correct leg is 8 cm"],
    hints: [
      "Compare Sam's answer with the hypotenuse before touching the method - what is already impossible?",
      "A leg-square is part of the hypotenuse-square: isolate by subtracting.",
      "b^2 = 64, b = 8 cm.",
    ],
    wrongFeedback:
      "Stop - check sizes first. Your 'leg' came out longer than the hypotenuse, and that can never happen. A leg-square is only PART of the hypotenuse-square, so finding a leg means SUBTRACT first, then root.",
  },
  {
    n: 9, type: "short",
    question: "A right triangle has legs 8 m and 15 m. Find the hypotenuse.",
    answer: "17 m",
    hints: [
      "Unknown is opposite the right angle: c.",
      "Square, add, root.",
      "c^2 = 64 + 225 = 289, c = 17 m.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A right-triangular garden plot has legs 20 m and 21 m. How much fencing runs along the hypotenuse? (b) A second plot is also right-triangular, with hypotenuse 25 m and one leg 7 m. Find its other leg.",
    answer: "(a) 29 m (b) 24 m", accept: ["(a) 29 m (c^2 = 400 + 441 = 841; c = √841) (b) 24 m (b^2 = 625 - 49 = 576; b = √576)"],
    hints: [
      "Part (a) asks for c; part (b) asks for a leg - the set-ups differ in exactly one operation. Which one, and where?",
      "(a) add then root; (b) subtract then root.",
      "(a) c^2 = 841, so 29 m. (b) b^2 = 576, so 24 m.",
    ],
  },
];
