// Lesson T3U05 L2 - transcribed from curriculum/content/T3U05-pythagoras.md (Lesson L2)
import type { PracticeItem } from "../u04";
import type { T3U05LessonData } from "./index";

export const T3U05L2_GOAL =
  "I can find the hypotenuse when I know both legs, and I can rearrange c^2 = a^2 + b^2 to find a missing LEG - subtracting before I take the square root (that rearrangement is the A1 skill: isolate the unknown by doing the same operation to both sides).";

export const T3U05L2_VOCAB = [
  { term: "Isolate", def: "to get the unknown alone on one side of an equation by doing the same operation to both sides (preservation of equality)." },
  { term: "Square root", def: "the number that, multiplied by itself, gives the number under the root: √225 = 15 because 15 x 15 = 225. It undoes squaring." },
  { term: "Unknown side", def: "the side whose length the problem asks for; it gets the letter (a, b or c) in the equation." },
  { term: "Substitution check", def: "putting your answer back into a^2 + b^2 = c^2 to prove the areas balance." },
];

export const T3U05L2_TEACHING: T3U05LessonData["teaching"] = {
  workedExample:
    "A right triangle has legs 9 m and 12 m. Find the hypotenuse. Step 1 (label first): the unknown is opposite the right angle, so it is c. Legs: a = 9, b = 12. Step 2 (EQUATION model): c^2 = a^2 + b^2 = 9^2 + 12^2 = 81 + 144 = 225. Step 3 (undo the square): c = √225 = 15 m. Step 4 (substitution check): 81 + 144 = 225, and 15 > 12 - the hypotenuse beats the longest leg, as it must. Say it plainly: for the hypotenuse, the moves are SQUARE, ADD, ROOT. The answer is never the sum of the legs (9 + 12 = 21 is the classic wrong turn).",
  selfExplanation: {
    prompt: "c^2 = 225 is not the finished answer because...",
    choices: [
      "c^2 is the AREA of the square on the hypotenuse; the side length needs the square root",
      "Answers must always be decimals",
      "Because 225 is not a perfect square",
    ],
    answer: "c^2 is the AREA of the square on the hypotenuse; the side length needs the square root",
  },
  paired: "Legs 6 m and 8 m. Hypotenuse? -> c^2 = 36 + 64 = 100, c = 10 m",
  faded:
    "\"Legs 5 cm and 12 cm: c^2 = 25 + 144 = ___, so c = √___ = ___ cm\" -> 169; 169; 13 cm",
  visuals: {
    workedExample: {
      kind: "triangle", legs: [9, 12], sideLabels: ["9 m", "15 m", "12 m"],
      showSquares: true, squareLabels: ["81 m²", "225 m²", "144 m²"],
      caption:
        "A right triangle with legs 9 metres and 12 metres and a square built on each side. The leg squares have areas 81 and 144 square metres, which add to 225 — the area of the square on the hypotenuse. The side length itself still needs the square root of 225, which is 15 metres.",
    },
    paired: {
      kind: "triangle", legs: [6, 8], sideLabels: ["6 m", "10 m", "8 m"],
      caption:
        "A right triangle with legs 6 metres and 8 metres and hypotenuse 10 metres. The equation model runs on this triangle: the square of the hypotenuse equals 36 plus 64, which is 100, and the square root of 100 is 10 metres.",
    },
  },
};

export const T3U05L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A right triangle has legs 12 cm and 35 cm. Find the hypotenuse.",
    answer: "37 cm",
    hints: [
      "Is the unknown opposite the right angle? Then it is c.",
      "EQUATION model: c^2 = a^2 + b^2 - square, add, root.",
      "c^2 = 144 + 1225 = 1369, c = √1369 = 37 cm.",
    ],
    wrongFeedback:
      "Square, add, root: c^2 = 12^2 + 35^2 = 144 + 1225 = 1369, c = 37 cm. (47 adds the legs - the hypotenuse is never the sum of the legs.)",
    visual: {
      kind: "triangle", legs: [12, 35], sideLabels: ["12 cm", "?", "35 cm"],
      caption:
        "A right triangle with legs 12 centimetres and 35 centimetres. The hypotenuse, the side opposite the right angle, is marked with a question mark — square the legs, add, then take the square root.",
    },
  },
  {
    n: 2, type: "short",
    question: "A right triangle has hypotenuse 37 m and one leg 12 m. Find the other leg.",
    answer: "35 m",
    hints: [
      "The unknown is a leg, not the hypotenuse - which move comes before the root: add or subtract?",
      "Isolate: b^2 = c^2 - a^2.",
      "b^2 = 1369 - 144 = 1225, b = 35 m.",
    ],
    wrongFeedback:
      "A leg is found by SUBTRACTING first: b^2 = 37^2 - 12^2 = 1369 - 144 = 1225, b = 35 m. Adding the squares would give a 'leg' longer than the hypotenuse - impossible.",
    visual: {
      kind: "triangle", legs: [12, 35], sideLabels: ["12 m", "37 m", "?"],
      caption:
        "A right triangle with hypotenuse 37 metres and one leg of 12 metres along the base. The upright leg is marked with a question mark — for a leg, subtract the known leg's square from the hypotenuse's square before taking the root.",
    },
  },
  {
    n: 3, type: "mc",
    question: "A right triangle has legs 9 cm and 40 cm. Its hypotenuse is:",
    choices: ["49 cm", "41 cm", "31 cm", "360 cm"], answer: "41 cm",
    hints: [
      "Rule out first: the hypotenuse is longer than 40 but nowhere near 9 x 40.",
      "c^2 = 81 + 1600.",
      "c^2 = 1681, c = 41 cm. (49 adds the legs; 360 multiplies them.)",
    ],
    wrongFeedback:
      "Square, add, root: c^2 = 9^2 + 40^2 = 81 + 1600 = 1681, c = 41 cm. 49 adds the legs and 360 multiplies them - neither is the theorem.",
    visual: {
      kind: "triangle", legs: [9, 40], sideLabels: ["9 cm", "?", "40 cm"],
      caption:
        "A right triangle with legs 9 centimetres and 40 centimetres. The hypotenuse is marked with a question mark. It must be longer than 40 centimetres, but it is found by squaring and adding — never by adding the legs themselves.",
    },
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
    wrongFeedback:
      "The sloped surface is the hypotenuse: c^2 = 1.2^2 + 0.5^2 = 1.44 + 0.25 = 1.69, so c = 1.3 m. (Adding 1.2 + 0.5 = 1.7 m walks AROUND the corner, not across it.)",
    visual: {
      kind: "triangle", legs: [1.2, 0.5], sideLabels: ["1.2 m", "?", "0.5 m"],
      caption:
        "The ramp as a right triangle: a horizontal run of 1.2 metres along the base and a rise of 0.5 metres at the upright side. The sloped surface, opposite the right angle, is marked with a question mark.",
    },
  },
  {
    n: 5, type: "short",
    question: "In the equation c^2 = a^2 + b^2, c = 20 and a = 16. Find b, showing the isolation step. (A1)",
    answer: "b = 12 (b^2 = 400 - 256 = 144)", accept: ["b^2 = c^2 - a^2 = 400 - 256 = 144, so b = 12", "b = 12 from b^2 = 144"],
    hints: [
      "b is a leg. What must happen to a^2 before you can root?",
      "Subtract a^2 from both sides: b^2 = c^2 - a^2 (preservation of equality).",
      "b^2 = 400 - 256 = 144, b = √144 = 12.",
    ],
    wrongFeedback:
      "Isolate before you root: b^2 = c^2 - a^2 = 400 - 256 = 144, then b = √144 = 12. Adding the squares (656) finds a hypotenuse-square, not a leg.",
    visual: {
      kind: "triangle", legs: [16, 12], sideLabels: ["16", "20", "?"],
      caption:
        "The triangle behind the equation: hypotenuse 20, one leg 16 along the base, and the upright leg marked with a question mark. The unknown is a leg, so its square is what remains of the hypotenuse's square after the known leg's square is subtracted.",
    },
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
    wrongFeedback:
      "A leg-square is PART of the hypotenuse-square, so the known leg's share comes OFF: b^2 = 17^2 - 8^2. Adding would build a square bigger than the hypotenuse's own - impossible for a leg.",
    visual: {
      kind: "triangle", legs: [8, 15], sideLabels: ["8 cm", "17 cm", "?"],
      caption:
        "A right triangle with hypotenuse 17 centimetres and one leg of 8 centimetres along the base. The other leg is marked with a question mark. The four options are four different set-ups for finding it — the triangle itself shows only what is known.",
    },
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
    wrongFeedback:
      "The diagonal is the hypotenuse, so the width is a leg: w^2 = 65^2 - 39^2 = 4225 - 1521 = 2704, w = 52 cm. Size check: a leg (52) must come out shorter than the hypotenuse (65).",
    visual: {
      kind: "triangle", legs: [52, 39], sideLabels: ["?", "65 cm", "39 cm"],
      caption:
        "The television screen as a right triangle: the diagonal, 65 centimetres, is the hypotenuse, and the height is 39 centimetres. The width along the base is marked with a question mark — it is a leg, so isolate its square by subtracting.",
    },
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
    visual: {
      kind: "triangle", legs: [6, 8], sideLabels: ["6 cm", "10 cm", "?"],
      caption:
        "Sam's triangle: hypotenuse 10 centimetres, known leg 6 centimetres along the base, and the leg he is solving for marked with a question mark. Nothing in the picture is longer than the hypotenuse — check any answer you get against that 10 centimetre side.",
    },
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
    wrongFeedback:
      "Square, add, root: c^2 = 8^2 + 15^2 = 64 + 225 = 289, c = 17 m. (23 adds the legs - the classic wrong turn this lesson warns about.)",
    visual: {
      kind: "triangle", legs: [8, 15], sideLabels: ["8 m", "?", "15 m"],
      caption:
        "A right triangle with legs 8 metres and 15 metres. The hypotenuse, opposite the right angle, is marked with a question mark: square, add, root.",
    },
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
    wrongFeedback:
      "(a) c^2 = 20^2 + 21^2 = 400 + 441 = 841, so c = 29 m. (b) Rearrange before rooting: b^2 = 25^2 - 7^2 = 625 - 49 = 576, so b = 24 m. Hypotenuse: add the squares; missing leg: subtract.",
    visual: {
      kind: "triangle", legs: [20, 21], sideLabels: ["20 m", "?", "21 m"],
      caption:
        "The first garden plot: a right triangle with legs 20 metres and 21 metres, and the hypotenuse — where the fencing runs — marked with a question mark. The second plot in part (b) is not drawn; it swaps the job, giving the hypotenuse and one leg and asking for the other leg.",
    },
  },
];
