// Lesson G3U04 L3 - transcribed from curriculum/content/G3U04-multiply-divide-sense.md
import type { PracticeItem } from "../u04";

export const G3U04L3_GOAL =
  "I can multiply by 1 and by 0, and I can explain what each does. I know the factors can swap places without changing the product - and I can use that to make hard facts easy.";

export const G3U04L3_VOCAB = [
  { term: "Factor", def: "a number being multiplied. The two factors in 3 x 7 are 3 and 7. (Pre-taught in L1; revisited because this lesson plays with them.)" },
  { term: "Commutative property", def: "swapping the order of the factors does not change the product: 3 x 7 and 7 x 3 are both 21." },
  { term: "Identity property (x1)", def: "multiplying a number by 1 gives the number itself: one group of it, or it in one group." },
  { term: "Zero property (x0)", def: "any number times 0 is 0: zero groups hold nothing, and groups of zero hold nothing." },
];

export const G3U04L3_TEACHING = {
  workedExample:
    "Find 7 x 1 and 7 x 0. 7 x 1: seven groups of 1 -> 1 + 1 + 1 + 1 + 1 + 1 + 1 = 7. Or one group of 7 -> 7. Either way, multiplying by 1 returns the number itself. 7 x 0: seven groups of 0 -> 0 + 0 + 0 + 0 + 0 + 0 + 0 = 0. Empty groups hold nothing. And 0 x 7: zero groups - there is nothing to count at all -> 0.",
  selfExplanation: {
    prompt: "7 x 0 is 0 and not 7 because...",
    choices: [
      "The groups are empty - seven groups each holding nothing still hold nothing in all",
      "Zero can be ignored in multiplication",
    ],
    answer: "The groups are empty - seven groups each holding nothing still hold nothing in all",
  },
  paired: "9 x 1 = 9 and 9 x 0 = 0 (say why, in the group language)",
  faded:
    "\"6 x 0 = ___ and 6 x 1 = ___\" -> 0; 6",
};

export const G3U04L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "7 x 1 = ___",
    answer: "7",
    hints: [
      "Read it in groups: seven groups of 1, or one group of 7. What should the total be?",
      "Add the chain of seven 1s if you need to see it.",
      "Multiplying by 1 returns the number itself.",
    ],
  },
  {
    n: 2, type: "short",
    question: "8 x 0 = ___",
    answer: "0",
    hints: [
      "Eight groups, each holding... what? What can the total possibly be?",
      "Write the chain: 0 + 0 + 0 + 0 + 0 + 0 + 0 + 0.",
      "Empty groups hold nothing - the product is 0.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "5 x 6 = 30. Use the commutative property: 6 x 5 = ___",
    choices: ["11", "30", "35", "56"], answer: "30",
    hints: [
      "The factors swapped places. Does swapping change the product?",
      "Picture the array turned on its side - same dots, read the other way.",
      "The product stays 30.",
    ],
  },
  {
    n: 4, type: "short",
    question: "0 x 9 = ___",
    answer: "0",
    hints: [
      "How many groups are there? If there are no groups at all, what is there to count?",
      "Compare with 9 x 0: nine empty groups. Both readings hold nothing.",
      "Zero groups means a product of 0.",
    ],
  },
  {
    n: 5, type: "short",
    question: "There are 6 plates on the table. Each plate has 0 apples on it. How many apples are there in all?",
    answer: "0 apples", accept: ["0"],
    hints: [
      "Groups: 6. In each group: 0. What does an empty plate contribute?",
      "6 x 0 - write the chain of zeros if unsure.",
      "Six empty plates hold nothing in all.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A garden has 1 row of flowers. The row has 9 flowers in it. How many flowers are there in all?",
    answer: "9 flowers", accept: ["9"],
    hints: [
      "One group - how much can one group of 9 hold?",
      "1 x 9: one group, counted once.",
      "One group of 9 is just 9.",
    ],
  },
  {
    n: 7, type: "short",
    question: "You know 4 x 8 = 32. What is 8 x 4? (Do not recount.)",
    answer: "32",
    hints: [
      "Compare the factors in the two sentences. What changed, and what stayed?",
      "The array turned on its side has the same dots.",
      "Same product: 32.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben says: \"0 x 7 = 7, because zero groups still have the 7 in them.\" Find Ben's mistake and give the correct product.",
    answer: "0", accept: ["Ben kept the 7 alive when there are no groups holding it. 0 x 7 means zero groups - nothing is grouped, so there is nothing to count. Correct product: 0."],
    hints: [
      "In 0 x 7, how many groups exist? Where would the 7 live?",
      "Try Ben's idea on plates: put out zero plates. How many apples can zero plates hold, whatever the second number says?",
      "No groups means no total - the product is 0.",
    ],
    wrongFeedback:
      "Zero groups means there is nothing on the table at all. The second number describes groups that do not exist. Empty groups, no groups - both give 0.",
  },
  {
    n: 9, type: "short",
    question: "Sara knows 9 x 3 = 27. Use that fact to find 3 x 9. Explain in one sentence.",
    answer: "27", accept: ["27 - swapping the factors does not change the product (the commutative property)."],
    hints: [
      "What is the same and what is different between 9 x 3 and 3 x 9?",
      "Picture the 9-by-3 array turned sideways: same dots.",
      "State the product and name the property.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find both products and explain: 3 x 7 = ___ and 7 x 3 = ___",
    answer: "21; 21", accept: ["21 and 21", "21, 21", "Both are 21. Swapping the factors does not change the product, so both sentences name the same total (three groups of 7, or seven groups of 3 - one array read two ways)."],
    hints: [
      "Find the first product by skip counting. Then, before counting the second, predict it.",
      "Turn the array in your mind: 3 rows of 7 becomes 7 rows of 3. Did the dots change?",
      "State both products and the rule that links them.",
    ],
  },
];
