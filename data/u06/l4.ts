// Lesson U06 L4 - transcribed from curriculum/content/U06-L4-rearranging-expressions.md
import type { PracticeItem } from "../u04";

export const U06L4_GOAL =
  "I can rearrange an expression using the commutative, associative, and distributive properties to make calculations easier - and expand a bracket like 3(x + 4) into 3x + 12 without changing the value.";

export const U06L4_VOCAB = [
  { term: "Commutative property", def: "order can swap in + or x: 4 + 9 = 9 + 4 and 3 x 7 = 7 x 3." },
  { term: "Associative property", def: "grouping can move in + or x: (2 + 3) + 4 = 2 + (3 + 4)." },
  { term: "Distributive property", def: "a factor outside brackets multiplies EVERY term inside: 3(x + 4) = 3x + 12." },
  { term: "Expand", def: "rewrite a bracketed expression without brackets, using the distributive property." },
];

export const U06L4_TEACHING = {
  workedExample:
    "Compute 4 x 13 x 25. Step 1: Scan for a friendly pair: 4 x 25 = 100. The commutative property lets the 25 move next to the 4: 4 x 25 x 13. Step 2: The associative property lets us group that pair first: (4 x 25) x 13. Step 3: 100 x 13 = 1300. Same product - far easier path. The original tree joins 4 x 13 first (a hard branch, 52, then x 25); the rearranged tree joins 4 x 25 first (100), then x 13. Swapping and regrouping redraw the tree but never change its value.",
  selfExplanation: {
    prompt: "Swapping the order of two factors, as in 4 x 13 x 25 -> 4 x 25 x 13, uses the...",
    choices: [
      "Commutative property",
      "Distributive property",
      "Associative property",
    ],
    answer: "Commutative property",
  },
  paired: "Compute by rearranging: 18 + 45 + 82 -> 145 ((18 + 82) + 45 = 100 + 45)",
  faded:
    "\"5 x 9 x 2 = (5 x ___) x 9 = ___\" -> 2; 90",
};

export const U06L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute by rearranging (pair the friendly numbers first): 36 + 25 + 64.",
    answer: "125",
    hints: [
      "Which two numbers pair up to a round ten or hundred?",
      "Tree redrawn: (36 + 64) is the low branch - what is it worth?",
      "(36 + 64) + 25 = 100 + 25 = 125.",
    ],
    wrongFeedback:
      "Pair the friendly numbers first: 36 + 64 = 100, then + 25 = 125. Rearranging never changes the sum - it just makes it easy.",
  },
  {
    n: 2, type: "short",
    question: "Compute by rearranging: 2 x 17 x 5.",
    answer: "170",
    hints: [
      "Hunt for a pair that makes 10 or 100.",
      "Swap (commutative) so 2 sits beside 5, group them (associative): (2 x 5) x 17.",
      "10 x 17 = 170.",
    ],
    wrongFeedback:
      "Swap and group the friendly pair: (2 x 5) x 17 = 10 x 17 = 170.",
  },
  {
    n: 3, type: "mc",
    question: "Which line shows the DISTRIBUTIVE property?",
    choices: ["3 + 5 = 5 + 3", "4 x (10 + 2) = 40 + 8", "(2 x 3) x 4 = 2 x (3 x 4)", "7x + 2x = 9x"], answer: "4 x (10 + 2) = 40 + 8",
    hints: [
      "The distributive property spreads one factor over a sum inside brackets. Look for brackets with a factor outside.",
      "One choice is swapping (commutative); one is regrouping (associative); one is combining like terms.",
      "Only 4 x (10 + 2) = 40 + 8 spreads the 4 over both 10 and 2.",
    ],
    wrongFeedback:
      "Look for the factor outside brackets spreading over a sum: only 4 x (10 + 2) = 40 + 8 does that. Swapping is commutative; regrouping is associative; 7x + 2x is combining like terms.",
  },
  {
    n: 4, type: "short",
    question: "Expand: 6(x + 3).",
    answer: "6x + 18", accept: ["6x+18"],
    hints: [
      "The arrow diagram: the 6 splits and lands on how many terms?",
      "Land it on x (6x), then on 3 (6 x 3).",
      "6(x + 3) = 6x + 18.",
    ],
    wrongFeedback:
      "The 6 lands on both terms inside: 6 x x = 6x and 6 x 3 = 18 - 6x + 18.",
  },
  {
    n: 5, type: "short",
    question: "Five friends each buy a movie ticket for $9 and a snack for $4. Write one expression for the total cost using brackets, then evaluate it.",
    answer: "$65", accept: ["5 x (9 + 4) = $65", "5 x (9 + 4) = 65", "65"],
    hints: [
      "Each friend spends the same two amounts - group one friend's spending in brackets first.",
      "Brackets: (9 + 4) per friend, times 5 friends; or distribute: 5 x 9 + 5 x 4.",
      "5 x 13 = 65, and check: 45 + 20 = 65.",
    ],
    wrongFeedback:
      "Group one friend's spending first: 5 x (9 + 4) = 5 x 13 = $65. (Check by distributing: 45 + 20 = 65.)",
    visual: {
      kind: "array", layout: "grid", rows: 5, cols: 13, splitCol: 9,
      caption: "5 friends, each row one friend: 9 cells for the $9 ticket, then 4 cells past the gold divider for the $4 snack. One row is one friend's (9 + 4); count all 5 rows — or count the two blocks, tickets and snacks, and add.",
    },
  },
  {
    n: 6, type: "short",
    question: "Expand: 8(y + 2).",
    answer: "8y + 16", accept: ["8y+16"],
    hints: [
      "How many landings does the factor 8 make?",
      "8 x y and 8 x 2.",
      "8(y + 2) = 8y + 16.",
    ],
    wrongFeedback:
      "The 8 lands on both terms: 8 x y = 8y and 8 x 2 = 16 - 8y + 16.",
  },
  {
    n: 7, type: "mc",
    question: "The expression (25 x 4) x 9 is rewritten as 25 x (4 x 9), with no numbers moved past each other - only the brackets moved. Which property allows this?",
    choices: ["Associative", "Commutative", "Distributive", "None - it is not allowed"], answer: "Associative",
    hints: [
      "Did any two factors swap ORDER, or only the GROUPING change?",
      "The order 25, 4, 9 is untouched; the brackets moved - that is regrouping.",
      "Regrouping in multiplication is the associative property.",
    ],
    wrongFeedback:
      "Swapping the ORDER of two numbers is commutative. Moving only the BRACKETS (the grouping) is associative. Check which one actually changed.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia expands 5(x + 3) and writes 5x + 3. Find Nia's mistake and give the correct expansion.",
    answer: "5x + 15", accept: ["5(x + 3) = 5x + 15", "5x+15"],
    hints: [
      "In the arrow diagram for 5(x + 3), how many landing arrows leave the 5?",
      "Nia's 5 landed only on x. Where is the missing landing, and what is it worth?",
      "5 x 3 = 15, so 5(x + 3) = 5x + 15.",
    ],
    wrongFeedback:
      "The factor outside visits EVERY term inside the brackets. Your 5 visited the x and skipped the 3: 5(x + 3) = 5x + 15.",
  },
  {
    n: 9, type: "short",
    question: "A gardener plants 6 rows. Each row has 10 tomato plants and 2 pepper plants. Use the distributive property to find the total number of plants, showing both products.",
    answer: "72 plants", accept: ["72", "6 x 10 + 6 x 2 = 72"],
    hints: [
      "One row's plants go in brackets; the factor outside is the number of rows.",
      "Distribute: 6 lands on 10, and 6 lands on 2.",
      "60 + 12 = 72 plants.",
    ],
    wrongFeedback:
      "Show both products, as the distributive property asks: 6 x 10 = 60 and 6 x 2 = 12 - 72 plants in total.",
    visual: {
      kind: "array", layout: "grid", rows: 6, cols: 12, splitCol: 10,
      caption: "6 rows, one for each planted row: 10 tomato plants, then 2 pepper plants past the gold divider. Distributing counts the blocks apart: all the tomato cells, then all the pepper cells.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - expand and combine",
    question: "Expand and simplify: 3(2x + 4).",
    answer: "6x + 12", accept: ["6x+12"],
    hints: [
      "The 3 lands on both terms inside - name the two products before writing.",
      "3 x 2x = 6x (coefficients multiply); 3 x 4 = 12.",
      "3(2x + 4) = 6x + 12 - and the two piles (x-terms, constants) are already separate, so nothing further combines.",
    ],
    wrongFeedback:
      "The 3 outside visits BOTH terms inside: 3 x 2x = 6x and 3 x 4 = 12. The x-pile and the constant pile are already separate, so 6x + 12 is finished.",
  },
];
