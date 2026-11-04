// Lesson G7U06 L3 - transcribed from curriculum/content/G7U06-L3-preservation-of-equality.md
import type { PracticeItem } from "../u04";

export const G7U06L3_GOAL =
  "I can keep an equation balanced - whatever I do to one side, I do to the other - and use that idea to solve simple equations.";

export const G7U06L3_VOCAB = [
  { term: "Preservation of equality", def: "the rule that an equation stays true if the same operation is applied to both sides." },
  { term: "Balance model", def: "picturing an equation as a balance scale: the two sides have equal weight, and the scale must stay level." },
  { term: "Isolate", def: "get the variable alone on one side of the equation, so its value can be read off." },
  { term: "Inverse operation", def: "an operation that undoes another: subtraction undoes addition, division undoes multiplication." },
];

export const G7U06L3_TEACHING = {
  workedExample:
    "Picture x + 3 = 8 as a balance scale. Left pan: a sealed bag (x marbles, unknown count) plus 3 loose marbles. Right pan: 8 marbles. The scale balances - that is what the equals sign means. Step 1: Goal: find how many marbles are in the bag - isolate x. Step 2: Remove 3 marbles from the LEFT pan. The scale tips... unless the same 3 are removed from the RIGHT pan. Do both: left pan now holds just the bag; right pan holds 5. Step 3: The scale still balances, and it says x = 5. Step 4: Check by substitution (L2's skill): 5 + 3 = 8. The claim is true. Say it plainly: you may add, subtract, multiply or divide - but whatever you do to one side, you must do to the other. That is preservation of equality, and it is the only legal move in equation solving.",
  selfExplanation: {
    prompt: "Why must the 3 be removed from BOTH pans?",
    choices: [
      "Removing it from one pan only would unbalance the scale - the two sides would no longer be equal",
      "Because marbles must be removed in pairs",
    ],
    answer: "Removing it from one pan only would unbalance the scale - the two sides would no longer be equal",
  },
  paired: "A balance shows x + 4 on the left pan and 11 on the right. Describe the preserving move and solve. -> Remove 4 from both pans: x = 7 (check: 7 + 4 = 11)",
  faded:
    "\"m - 5 = 9. Add ___ to both sides; then m = 14\" -> 5",
};

export const G7U06L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "For the equation x + 6 = 10, what must be subtracted from both sides to isolate x, and what is x?",
    answer: "Subtract 6 from both sides; x = 4",
    accept: ["x = 4", "Subtract 6; x = 4", "6; x = 4"],
    hints: [
      "Picture the balance: what is sitting with x on the left pan?",
      "Six loose units sit with x. Removing them from the left means removing them from the right as well.",
      "x = 10 - 6 = 4. Check: 4 + 6 = 10.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A balance shows a bag plus 2 loose counters on the left and 9 counters on the right (x + 2 = 9). After the preserving move, how many counters are in the bag?",
    answer: "7",
    hints: [
      "What single move removes the loose counters from the left pan legally?",
      "Remove 2 from BOTH pans: the right pan drops from 9 to 7.",
      "The bag balances 7 counters: x = 7.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "For the equation 3x = 15, which move preserves equality and isolates x?",
    choices: ["Add 3 to both sides", "Divide both sides by 3", "Subtract 15 from both sides", "Multiply both sides by 3"],
    answer: "Divide both sides by 3",
    hints: [
      "How is the 3 attached to x - added, or multiplied?",
      "3x means 3 x x. The inverse of multiplication is division, applied to both sides.",
      "3x / 3 = x and 15 / 3 = 5, so x = 5. Check: 3(5) = 15.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Solve m - 4 = 9 using preservation of equality. State the move you make.",
    answer: "Add 4 to both sides; m = 13",
    accept: ["m = 13", "Add 4; m = 13"],
    hints: [
      "The 4 was subtracted from m. What is the inverse operation?",
      "Add 4 - to the left to cancel the -4, and to the right to keep the balance.",
      "m = 9 + 4 = 13. Check: 13 - 4 = 9.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A sealed bag of marbles plus 5 loose marbles balances 17 loose marbles. How many marbles are in the bag?",
    answer: "12",
    hints: [
      "Write the balance as an equation with b for the bag.",
      "b + 5 = 17. Remove 5 from both sides.",
      "b = 12. Check: 12 + 5 = 17.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "Which action does NOT preserve equality?",
    choices: ["Add 7 to both sides", "Multiply both sides by 2", "Add 7 to the left side only", "Subtract 3 from both sides"],
    answer: "Add 7 to the left side only",
    hints: [
      "The balance rule names one requirement. What is it?",
      "A, B and D each do the same thing to both sides. C changes only one side - the scale tips.",
      "C breaks equality; the equation would no longer be true.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Solve x/2 = 8 using preservation of equality. State the move you make.",
    answer: "Multiply both sides by 2; x = 16",
    accept: ["x = 16", "Multiply by 2; x = 16"],
    hints: [
      "x is divided by 2. What is the inverse of division?",
      "Multiply - both sides, to preserve equality: (x/2) x 2 = x, and 8 x 2 = 16.",
      "x = 16. Check: 16/2 = 8.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Ana solves 2x = 14 by subtracting 2 from both sides and announces x = 12. Find Ana's mistake and solve the equation correctly.",
    answer: "Ana used the wrong inverse: 2x means 2 x x, so subtracting 2 does not undo it. Divide both sides by 2: x = 7",
    accept: ["x = 7", "Divide both sides by 2; x = 7"],
    hints: [
      "Check Ana's answer first: substitute x = 12 into 2x = 14. Does it balance?",
      "2 x 12 = 24, not 14 - the answer is wrong, so the move was wrong. How is the 2 attached to x?",
      "It is multiplied. The inverse is division: 2x / 2 = x, 14 / 2 = 7. x = 7, and 2(7) = 14.",
    ],
    wrongFeedback:
      "Look at how the number is attached. 2x is multiplication, so only division undoes it. Subtracting 2 just makes a mess - check your answer and see.",
  },
  {
    n: 9, type: "short",
    question: "Three identical boxes on a scale balance exactly with 24 kg of weights. Write the equation for one box's mass and solve it using preservation of equality.",
    answer: "3b = 24; divide both sides by 3; b = 8 kg",
    accept: ["b = 8 kg", "8 kg", "3b = 24; b = 8"],
    hints: [
      "Three identical boxes - how is the unknown attached to the 3?",
      "3b = 24. The inverse of multiplying by 3 is dividing by 3, on both sides.",
      "b = 8 kg. Check: 3 x 8 = 24.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - full solve with verification",
    question: "Solve x - 7 = 15 using preservation of equality, and verify your answer by substitution.",
    answer: "Add 7 to both sides: x = 22. Verification: 22 - 7 = 15",
    accept: ["x = 22", "x = 22; 22 - 7 = 15"],
    hints: [
      "Which operation undoes \"- 7,\" and where must it be applied?",
      "Add 7 to both sides: x = 15 + 7 = 22.",
      "Verify by substituting back into the ORIGINAL equation: 22 - 7 = 15. An answer is not finished until it survives this check.",
    ],
  },
];
