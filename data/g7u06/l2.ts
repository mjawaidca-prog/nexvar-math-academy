// Lesson G7U06 L2 - transcribed from curriculum/content/G7U06-L2-evaluating-expressions.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U06L2_GOAL =
  "I can evaluate an expression - substitute the given value(s) for the variable(s) and calculate carefully, following the order of operations.";

export const G7U06L2_VOCAB = [
  { term: "Evaluate", def: "find the numerical value of an expression for particular values of its variables." },
  { term: "Substitute", def: "replace each variable with its given number (review: L2 of G7U05 used it to test equivalence)." },
  { term: "Value of the expression", def: "the single number the expression works out to after substituting." },
  { term: "Order of operations", def: "brackets first, then powers, then x and /, then + and - (review from Grade 6)." },
];

export const G7U06L2_TEACHING = {
  workedExample:
    "Evaluate 3x + 4 when x = 5. Step 1: Substitute - rewrite the expression with the number in place of the letter: 3(5) + 4. Writing the rewrite down is not optional; mental substitution is where errors breed. Step 2: Follow the order of operations: multiply before adding: 3(5) = 15. Step 3: Finish: 15 + 4 = 19. The value of the expression at x = 5 is 19. Say it plainly: the same expression gives different values for different inputs - 3x + 4 is 13 at x = 3 and 19 at x = 5. Evaluating is always: substitute, then calculate.",
  selfExplanation: {
    prompt: "When evaluating 3x + 4 at x = 5, why do we multiply before we add?",
    choices: [
      "The order of operations: x and / come before + and -",
      "Because 3 is written first",
      "Because multiplication always gives a bigger answer than addition",
    ],
    answer: "The order of operations: x and / come before + and -",
  },
  paired: "Evaluate 2n + 6 when n = 7. -> 20 (2(7) + 6 = 14 + 6)",
  faded:
    "\"5m - 2 at m = 4: 5(4) - 2 = ___\" -> 18",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "groups",
      clusters: [{ dots: [{ tone: "a", count: 5 }] }, { dots: [{ tone: "a", count: 5 }] }, { dots: [{ tone: "a", count: 5 }] }, { dots: [{ tone: "b", count: 4 }] }],
      joiner: "+",
      caption:
      "3x + 4 with x = 5 substituted, drawn as numbers: three groups of 5, then 4 more. Multiply before adding — the three groups make 15, and 15 + 4 = 19.",
    } satisfies VisualSpec,
    paired: {
      kind: "array",
      layout: "groups",
      clusters: [{ dots: [{ tone: "a", count: 7 }] }, { dots: [{ tone: "a", count: 7 }] }, { dots: [{ tone: "b", count: 6 }] }],
      joiner: "+",
      caption:
      "2n + 6 at n = 7: two groups of 7 and 6 more. 2(7) = 14, and 14 + 6 = 20.",
    } satisfies VisualSpec,
  },
};

export const G7U06L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Evaluate 5x + 2 when x = 3.",
    answer: "17",
    hints: [
      "What is the first move in every evaluation?",
      "Substitute: 5(3) + 2. Multiply before adding.",
      "15 + 2 = 17.",
    ],
    wrongFeedback:
      "Substitute first: 5(3) + 2. Multiply before adding: 15 + 2 = 17.",
  },
  {
    n: 2, type: "short",
    question: "Evaluate 24 - 3n when n = 5.",
    answer: "9",
    hints: [
      "Substitute n = 5 and write the whole new expression before calculating.",
      "24 - 3(5). Multiplication comes before subtraction.",
      "24 - 15 = 9.",
    ],
    wrongFeedback:
      "Substitute and multiply before subtracting: 24 - 3(5) = 24 - 15 = 9.",
  },
  {
    n: 3, type: "mc",
    question: "What is the value of 4(x + 2) when x = 3?",
    choices: ["14", "20", "11", "24"], answer: "20",
    hints: [
      "Substitute first: what goes inside the brackets?",
      "4(3 + 2). Brackets come before multiplying: 3 + 2 = 5.",
      "4 x 5 = 20. (Option A is the trap of distributing wrongly: 4(3) + 2 = 14.)",
    ],
    wrongFeedback:
      "The 4 multiplies EVERYTHING inside the brackets: 4(x + 2) = 4x + 8. Or evaluate inside first, then multiply.",
  },
  {
    n: 4, type: "short",
    question: "Evaluate 3 + t^2 when t = 4.",
    answer: "19",
    hints: [
      "Which operation is the power, and when does it happen in the order?",
      "Substitute: 3 + 4^2. Powers come before addition: 4^2 = 16.",
      "3 + 16 = 19.",
    ],
    wrongFeedback:
      "Powers come before addition: 3 + 4^2 = 3 + 16 = 19. The power applies to 4 alone, not to 3 + 4.",
  },
  {
    n: 5, type: "short",
    question: "Tickets cost follows the expression 8t + 5 dollars, where t is the number of tickets (the 5 is a booking fee). Evaluate the cost for 6 tickets.",
    answer: "$53", accept: ["53", "53 dollars"],
    hints: [
      "Substitute t = 6 into the expression and write it out.",
      "8(6) + 5: multiply first.",
      "48 + 5 = $53.",
    ],
    wrongFeedback:
      "Substitute t = 6: 8(6) + 5 = 48 + 5 = $53. The $5 booking fee is added once, after the per-ticket cost.",
  },
  {
    n: 6, type: "mc",
    question: "What is the value of 30/n when n = 5?",
    choices: ["6", "25", "150", "35"], answer: "6",
    hints: [
      "30/n means 30 divided by n. Substitute n = 5.",
      "30 / 5. (B subtracts, C multiplies, D adds - none of those is what the expression says.)",
      "30 / 5 = 6.",
    ],
    wrongFeedback:
      "30/n means 30 divided by n. At n = 5: 30 / 5 = 6.",
  },
  {
    n: 7, type: "short",
    question: "Evaluate 2p + 3q when p = 4 and q = 5.",
    answer: "23",
    hints: [
      "Two variables, two substitutions - write both before calculating anything.",
      "2(4) + 3(5). Multiply each part: 8 and 15.",
      "8 + 15 = 23.",
    ],
    wrongFeedback:
      "Substitute both values and multiply each part before adding: 2(4) + 3(5) = 8 + 15 = 23.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Eva evaluates 2x + 3 when x = 4. She writes: \"2x + 3 = 5x, so 5(4) = 20.\" Find Eva's mistake and give the correct value.",
    answer: "11 - Eva merged unlike terms: 2x and 3 cannot be combined into 5x. Substituting first: 2(4) + 3 = 11",
    accept: ["11", "Correct value is 11"],
    hints: [
      "Eva changed the expression BEFORE substituting. Is 2x + 3 really the same as 5x? Test with the given x = 4 both ways.",
      "5x at x = 4 is 20, but the original at x = 4 is 2(4) + 3 = 11. The 'simplification' changed the value, so it was illegal.",
      "Unlike terms stay separate. Evaluate by substituting, then order of operations: 11.",
    ],
    wrongFeedback:
      "You can only combine like terms: 2x + 3x is 5x, but 2x + 3 is already finished. A plain number is not a multiple of x.",
  },
  {
    n: 9, type: "short",
    question: "A taxi fare follows the expression 3 + 2k dollars, where k is the distance in kilometres. Evaluate the fare for a 9 km ride.",
    answer: "$21", accept: ["21", "21 dollars"],
    hints: [
      "Which part of the fare grows with distance, and what do you substitute?",
      "Substitute k = 9: 3 + 2(9). Multiply before adding.",
      "3 + 18 = $21.",
    ],
    wrongFeedback:
      "Substitute k = 9: 3 + 2(9) = 3 + 18 = $21. Multiply the distance part before adding the starting charge.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - two substitutions, both must be right",
    question: "Evaluate x/4 + 7 (a) when x = 20 and (b) when x = 8.",
    answer: "(a) 12 (b) 9",
    accept: ["12; 9", "12, 9", "(a) 12, (b) 9", "12 and 9"],
    hints: [
      "Do the two parts separately, writing each substitution out in full.",
      "(a) 20/4 + 7: division before addition -> 5 + 7. (b) 8/4 + 7 -> 2 + 7.",
      "(a) 12; (b) 9. Notice the pattern: multiplying the input by 2.5 did not multiply the value by 2.5, because of the +7 constant.",
    ],
    wrongFeedback:
      "(a) Divide before adding: 20/4 + 7 = 5 + 7 = 12. (b) 8/4 + 7 = 2 + 7 = 9. The +7 is added after the division in both parts, which is why the bigger input does not scale the answer.",
  },
];
