// Lesson G5U12 L2 - transcribed from curriculum/content/G5U12-arithmetic-sequences.md (Lesson L2)
import type { PracticeItem } from "../u04";

export const G5U12L2_GOAL =
  "I can write the pattern rule that connects position to term for an arithmetic sequence - in words and as an algebraic expression - when the rule uses ONE operation: term = number x position (like 4n) or term = position + number (like n + 7), and I can use the rule to find a term at any position.";

export const G5U12L2_VOCAB = [
  { term: "Pattern rule", def: "a statement that produces the term directly from the position, without counting through all the steps in between." },
  { term: "Variable", def: "a letter (we use n) that stands for the position. n can be 1, 2, 3, ... - any position you choose." },
  { term: "Algebraic expression", def: "a rule written with numbers, operations and a variable, like 4n or n + 7." },
  { term: "Coefficient form", def: "products with a variable are written WITHOUT the x sign: 4n means 4 x n." },
];

export const G5U12L2_TEACHING = {
  workedExample:
    "Find the rule for 4, 8, 12, 16. Step 1: Table - Position: 1, 2, 3, 4 - Term: 4, 8, 12, 16. Constant difference +4. Step 2: Compare term to position: position 1 -> 4 = 1 x 4; position 2 -> 8 = 2 x 4; position 3 -> 12 = 3 x 4. Every term is position x 4. Step 3: In words: \"Multiply the position by 4.\" In symbols: term = 4n. Step 4 (the payoff): Position 20 without counting: term = 4 x 20 = 80. The rule jumps straight to any position - that is what rules are FOR. Say it plainly: when the terms are exactly the multiples of the constant difference (the sequence starts AT the difference), the rule is \"position x difference\".",
  selfExplanation: {
    prompt: "The rule for 7, 14, 21, 28 must be 7n and not n + 7, because...",
    choices: [
      "At position 2, n + 7 gives 9, but the term is 14; 7n gives 14",
      "Bigger numbers are always multiplied",
    ],
    answer: "At position 2, n + 7 gives 9, but the term is 14; 7n gives 14",
  },
  paired: "Rule for 6, 12, 18, 24 -> 6n; check position 3: 6 x 3 = 18",
  faded:
    "\"Sequence 9, 18, 27, 36: rule is ___n; term at position 8 is 9 x ___ = ___\" -> 9; 8; 72",
};

export const G5U12L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write the pattern rule for the sequence 5, 10, 15, 20 in symbols, using n for the position.",
    answer: "term = 5n", accept: ["5n"],
    hints: [
      "Are the terms multiples of one number? Which number appears in every term?",
      "Compare: position 1 -> 5 = 1 x 5; position 2 -> 10 = 2 x 5. The multiplier is constant.",
      "Write term = (that multiplier) x n in coefficient form.",
    ],
    wrongFeedback:
      "n + 5 fails at position 2 (it gives 7, not 10) - always test a candidate rule at position 2 or 3.",
  },
  {
    n: 2, type: "short",
    question: "Using the rule term = 5n, find the term at position 12.",
    answer: "60",
    hints: [
      "In 5n, the n is the position and the 5 multiplies it. Substitute 12 for n.",
      "term = 5 x 12.",
      "Compute 5 x 12.",
    ],
    wrongFeedback:
      "17 comes from ADDING 5 + 12 - the rule multiplies position by 5.",
  },
  {
    n: 3, type: "mc",
    question: "The pattern rule for the sequence 7, 14, 21, 28 is:",
    choices: ["n + 7", "7n", "6n", "28n"], answer: "7n",
    hints: [
      "Test each option at position 2 (term must be 14).",
      "A: 2 + 7 = 9 - fails. C: 12 - fails. Only the option giving 14 at position 2 - and 21 at position 3 - survives.",
      "Verify the survivor at position 3 before choosing.",
    ],
    wrongFeedback:
      "A fails at position 1 already (1 + 7 = 8, not 7) and at position 2 (9, not 14); C gives 6, 12, 18, 24; D explodes.",
  },
  {
    n: 4, type: "short",
    question: "Write the pattern rule for the sequence 13, 14, 15, 16 in symbols.",
    answer: "term = n + 12", accept: ["n + 12"],
    hints: [
      "What is the constant difference? If it is +1, which family is this?",
      "Position 1 -> 13 means 1 + ? = 13. That ? is the same for every position.",
      "Write term = n + (that number), and check at position 4.",
    ],
    wrongFeedback:
      "13n fails at position 2 (26, not 14); the difference here is +1, so this is the ADD family - find what each position needs added to reach its term.",
  },
  {
    n: 5, type: "short",
    question: "A fair ride costs $6 per ride, so the total cost for rides taken one after another follows the sequence $6, $12, $18, ... (a) Write the cost rule using n for the number of rides. (b) What do 15 rides cost?",
    answer: "(a) cost = 6n (b) $90", accept: ["(a) cost = 6n. (b) 6 x 15 = $90.", "6n; $90", "6n; 90"],
    hints: [
      "The sequence is the multiples of which number? That number is the multiplier in the rule.",
      "Rule: cost = (multiplier) x n. For (b), substitute n = 15.",
      "Compute 6 x 15 (6 x 10 + 6 x 5).",
    ],
    wrongFeedback:
      "In (b), $21 adds the numbers; the rule multiplies rides by the $6 price.",
  },
  {
    n: 6, type: "short",
    question: "A sequence has the rule term = n + 20. Write its first four terms.",
    answer: "21, 22, 23, 24",
    hints: [
      "Positions are 1, 2, 3, 4. Substitute each into the rule in turn.",
      "Position 1: 1 + 20. Position 2: 2 + 20. Continue.",
      "Write the four results in order.",
    ],
    wrongFeedback:
      "20, 21, 22, 23 would be positions 0-3 - positions start at 1, so the first term is 1 + 20.",
  },
  {
    n: 7, type: "short",
    question: "A sequence has the rule term = 9n. Find the term at position 9.",
    answer: "81",
    hints: [
      "Substitute position 9 for n in 9n - write the multiplication it stands for.",
      "term = 9 x 9.",
      "Compute the product (a known times-table fact).",
    ],
    wrongFeedback:
      "18 adds 9 + 9; the rule says position MULTIPLIED by 9.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "For the sequence 8, 9, 10, 11, Kai writes the rule \"term = 8n\" because \"the sequence starts at 8.\" Show Kai's rule failing, and write the correct rule.",
    answer: "term = n + 7", accept: ["8n at position 2 gives 16, but the term at position 2 is 9 - the rule fails (it also fails at position 3: 24, not 10). The sequence has constant difference +1, so it is the ADD family: each term is the position + 7 (1 + 7 = 8, 2 + 7 = 9, ...). Correct rule: term = n + 7. Kai used the FIRST TERM as the multiplier; the multiplier must be the constant difference in a multiply-family sequence, and this sequence is not in that family at all.", "n + 7"],
    hints: [
      "Test Kai's rule at position 2 and position 3 - what terms does the SEQUENCE have there?",
      "8n gives 16 and 24; the sequence has 9 and 10. Now measure the sequence's constant difference - which family does a difference of +1 belong to?",
      "In the add family, the added number is (first term - 1): write term = n + that number, and check it at positions 1 and 4.",
    ],
    wrongFeedback:
      "Checking only position 1 (where 8n gives 8) is exactly Kai's trap - a rule earns trust only by surviving several positions.",
  },
  {
    n: 9, type: "mc",
    question: "Which sequence matches the rule term = 11n?",
    choices: ["11, 22, 33, 44", "11, 12, 13, 14", "1, 11, 21, 31", "22, 33, 44, 55"], answer: "11, 22, 33, 44",
    hints: [
      "11n at position 1 gives 11 - eliminate any list not starting with 11.",
      "D is eliminated; C's second term should be 22, not 11.",
      "The survivor must read 11, 22, 33, 44 - confirm the gaps are all +11.",
    ],
    wrongFeedback:
      "B is the n + 10 family; C adds 10 but starts at 1; D is 11n SHIFTED - its position-1 term would have to be 11, not 22.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A sequence has the rule term = n + 15. (a) Write its first four terms. (b) Find the term at position 100.",
    answer: "(a) 16, 17, 18, 19 (b) 115", accept: ["(a) 16, 17, 18, 19. (b) 100 + 15 = 115.", "16, 17, 18, 19; 115"],
    hints: [
      "Positions start at 1. Substitute 1, 2, 3, 4 for part (a).",
      "Notice the terms simply count upward from 16 - the difference is +1, as the rule promises.",
      "For (b), substitute 100 for n and add.",
    ],
    wrongFeedback:
      "For (a), starting at 15 means you used position 0; for (b), extending a table 100 rows is the slow road - the rule jumps directly.",
  },
];
