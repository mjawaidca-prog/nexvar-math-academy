// Lesson G4U05 L1 - transcribed from curriculum/content/G4U05-fraction-equivalence.md
import type { PracticeItem } from "../u04";

export const G4U05L1_GOAL =
  "I can make a new name for a fraction by cutting each equal part into smaller equal parts - the amount stays the same, and the point on the number line does not move.";

export const G4U05L1_VOCAB = [
  { term: "Numerator", def: "the number of equal parts being counted or shaded." },
  { term: "Denominator", def: "the number of equal parts that make one whole." },
  { term: "Partition", def: "to cut a whole (or each of its parts) into equal smaller parts." },
  { term: "Equivalent fractions", def: "different names for the same amount, like 1/2 and 2/4." },
];

export const G4U05L1_TEACHING = {
  workedExample:
    "Rename 1/2 with denominator 4. Step 1: Start with a bar cut into 2 equal parts. Shade 1 part: that is 1/2. Step 2: Cut EACH part in half. Now the bar has 4 equal parts, and the shaded part has become 2 shaded parts. Step 3: The amount shaded did not change: 1/2 = 2/4. Say why it works: each part got smaller (half as big), so we need twice as many parts to make the same amount. In fraction language: the numerator and the denominator were both multiplied by 2 (1 x 2 = 2, 2 x 2 = 4). Model both ways, side by side: the bar in halves beside the same bar in quarters (shaded amount identical) AND a pre-segmented 0-2 number line where 1/2 and 2/4 are marked at exactly the same point.",
  selfExplanation: {
    prompt: "When each part was cut in half, why did we count MORE parts for the same amount?",
    choices: [
      "The parts got bigger, so we need more of them",
      "The parts got smaller, so more of them are needed to make the same amount",
      "The amount grew",
    ],
    answer: "The parts got smaller, so more of them are needed to make the same amount",
  },
  paired: "Rename 1/3 with denominator 6. -> Cut each third in half: 1/3 = 2/6",
  faded:
    "\"Rename 2/5 with denominator 10: each fifth is cut into 2 parts, so the denominator is 5 x 2 = 10 and the numerator is 2 x 2 = ___.\" -> 4, so 2/5 = 4/10",
};

export const G4U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Rename 1/2 with denominator 4: 1/2 = ?/4.",
    answer: "2/4",
    hints: [
      "What factor turns 2 into 4?",
      "On the bar, each half cut in half - how many quarter-parts are shaded now?",
      "Scale by 2: numerator 1 x 2 = ?, denominator 2 x 2 = 4.",
    ],
    wrongFeedback:
      "You kept the numerator the same. The parts were cut smaller, so the shaded amount is now counted in more parts. Multiply the numerator by the same factor as the denominator.",
  },
  {
    n: 2, type: "short",
    question: "Rename 2/3 with denominator 6: 2/3 = ?/6.",
    answer: "4/6",
    hints: [
      "How many times bigger is 6 than 3?",
      "Cut each third in half on the bar: the 2 shaded thirds become how many shaded sixths?",
      "Multiply the numerator by the same factor: 2 x 2 = ?",
    ],
    wrongFeedback:
      "Check the factor: 3 x 2 = 6, so the numerator must also be multiplied by 2. Both numbers are scaled by the same factor - never just one.",
  },
  {
    n: 3, type: "mc",
    question: "Which fraction is equivalent to 3/4?",
    choices: ["4/5", "6/8", "3/8", "9/4"], answer: "6/8",
    hints: [
      "Which choice comes from multiplying both numbers by the same factor?",
      "Test A on the bar: does adding 1 to both numbers keep the shaded amount? Test B: 3/4 cut into eighths - how many eighths are shaded?",
      "3 x 2 = 6 and 4 x 2 = 8, so the match is the one with 6 and 8.",
    ],
    wrongFeedback:
      "A adds 1 to both numbers - adding does not keep the value. C changed only the denominator. D changed only the numerator. Only B multiplies both numbers by the same factor (x2).",
  },
  {
    n: 4, type: "short",
    question: "Rename 4/5 with denominator 10: 4/5 = ?/10.",
    answer: "8/10",
    hints: [
      "What factor turns 5 into 10?",
      "Each fifth becomes 2 tenths on the bar; 4 shaded fifths become how many shaded tenths?",
      "Numerator: 4 x 2 = ?",
    ],
    wrongFeedback:
      "5 x 2 = 10, so scale the numerator by 2 as well: 4 x 2 = 8. If only the denominator changes, the amount changes.",
  },
  {
    n: 5, type: "short",
    question: "On a 0-2 number line marked in eighths, 1/4 sits at exactly the same point as one of the eighth-marks. Which fraction names that point?",
    answer: "2/8",
    hints: [
      "Is 1/4 more or less than 1/2?",
      "Lay quarters over eighths: one quarter covers how many eighth-steps on the line?",
      "Count eighth-steps from 0: the point 1/4 is reached after 2 steps, so its eighth-name has numerator 2.",
    ],
    wrongFeedback:
      "Count the eighth-marks from 0 up to 1/4. One quarter is the same length as two eighths - the point does not move, only its name changes.",
  },
  {
    n: 6, type: "short",
    question: "A sandwich is cut into 2 equal parts, and you take 1 part (1/2). The same sandwich is cut into 6 equal parts instead. How many parts make the same amount?",
    answer: "3/6", accept: ["3 parts", "3/6 (3 parts)"],
    hints: [
      "The amount stays the same - what changes, the parts or the amount?",
      "Cut the shaded half into 3 equal small parts on the bar: how many small parts are shaded, and how many small parts make the whole?",
      "The whole is 6 parts and the same amount is 3 of them: write it as ?/6.",
    ],
    wrongFeedback:
      "Cutting each half into 3 parts makes every part smaller, so you need more of them: 1/2 = 3/6. If your answer was 1/6, you renamed the parts but forgot to recount the shaded amount.",
  },
  {
    n: 7, type: "short",
    question: "Rename 5/6 with denominator 12: 5/6 = ?/12.",
    answer: "10/12",
    hints: [
      "What factor turns 6 into 12?",
      "Each sixth cut in half: 5 shaded sixths become how many shaded twelfths?",
      "Numerator: 5 x 2 = ?",
    ],
    wrongFeedback:
      "6 x 2 = 12, so multiply the numerator by 2 as well: 5 x 2 = 10. Scaling only one number changes the value.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben says: \"2/3 = 3/4, because I added 1 to the numerator and 1 to the denominator.\" Find Ben's mistake, and write a correct equivalent fraction for 2/3 with denominator 6.",
    answer: "2/3 = 4/6", accept: ["Adding the same number to both numbers changes the value - 2/3 and 3/4 are different points on the line. Only multiplying (or dividing) both numbers by the same factor keeps the value. Correct: 2/3 = 4/6.", "4/6"],
    hints: [
      "Did Ben multiply both numbers, or add to both numbers?",
      "Place 2/3 and 3/4 on the 0-2 line: do they land on the same point?",
      "They land on different points, so Ben's rename is wrong. Partition 2/3 into sixths instead: each third cut in half gives 4 shaded parts of 6.",
    ],
    wrongFeedback:
      "Ben's method is the mistake to find, not to copy. Adding 1 moved the point on the line. Rename by partitioning instead: cut each third in half, so 2/3 = 4/6.",
  },
  {
    n: 9, type: "mc",
    question: "Which fraction is equivalent to 5/4?",
    choices: ["6/5", "10/8", "5/8", "4/4"], answer: "10/8",
    hints: [
      "Which choice was made by multiplying both numbers by the same factor?",
      "5/4 is past 1 on the line. Only one choice sits at that same point - check it by cutting each quarter in half.",
      "5 x 2 = 10 and 4 x 2 = 8, so the match has numerator 10 and denominator 8.",
    ],
    wrongFeedback:
      "A flips the fraction. C scaled only the denominator. D is a different amount (one whole). B scales both numbers by 2 - and a fraction bigger than 1 can be renamed just like any other.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A pizza is cut into 3 equal slices, and you take 2 slices (2/3). The same pizza is cut into 9 equal slices instead. How many slices make the same amount?",
    answer: "6/9", accept: ["6 slices", "6/9 (6 slices)"],
    hints: [
      "The pizza and your amount do not change - only the cutting changes. Each slice is cut into how many smaller slices?",
      "On the bar, your 2 big slices are now made of small slices: count them.",
      "2 x 3 = ? small slices, out of 3 x 3 = 9 in the whole pizza.",
    ],
    wrongFeedback:
      "Each third was cut into 3 smaller slices, so the amount you take is counted in 3 times as many pieces: 2/3 = 6/9. If you answered 2/9, you renamed the parts but did not recount your amount.",
  },
];
