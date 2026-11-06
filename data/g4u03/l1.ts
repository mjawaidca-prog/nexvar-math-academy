// Lesson G4U03 L1 - transcribed from curriculum/content/G4U03-factors-primes.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U03L1_GOAL =
  "I can find ALL the factors of a number within 100 by working in factor pairs, and I can prove a number is a factor by dividing: a factor divides with remainder 0.";

export const G4U03L1_VOCAB = [
  { term: "Factor", def: "a whole number that divides another number exactly, with no remainder. 3 is a factor of 12 because 12 / 3 = 4." },
  { term: "Factor pair", def: "two factors that multiply to make the number. 3 and 4 are a factor pair for 12." },
  { term: "Remainder", def: "what is left over after dividing. If the remainder is 0, the sharing was exact." },
  { term: "Array", def: "counters arranged in equal rows and columns. A 3-by-4 array shows 12 as 3 x 4." },
];

export const G4U03L1_TEACHING = {
  workedExample:
    "Find all the factors of 12. Step 1: Start with 1. Every number has the pair 1 x 12, so 1 and 12 are factors. Step 2: Try 2. 12 / 2 = 6 exactly, so 2 x 6 is a pair: 2 and 6 are factors. Step 3: Try 3. 12 / 3 = 4 exactly, so 3 x 4 is a pair: 3 and 4 are factors. Step 4: Try 4. 4 is already in the rainbow - the pairs have crossed over, so we stop. The factors of 12, in order: 1, 2, 3, 4, 6, 12. Picture the pairs as a rainbow: 1 arcs to 12, 2 arcs to 6, 3 arcs to 4. Every factor has a partner, and the partners multiply to 12.",
  selfExplanation: {
    prompt: "We can stop trying new numbers when...",
    choices: [
      "We feel tired",
      "The new number is already in the rainbow - the pairs have crossed, so every pair is found",
    ],
    answer: "The new number is already in the rainbow - the pairs have crossed, so every pair is found",
  },
  paired: "Find all the factors of 18. -> Pairs: 1 x 18, 2 x 9, 3 x 6. Factors: 1, 2, 3, 6, 9, 18.",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "grid",
      rows: 3,
      cols: 4,
      turnWith: { rows: 4, cols: 3 },
      caption:
        "12 builds whole arrays from its pairs — here 3 rows of 4, turned to 4 rows of 3. Every factor has a partner: 1 × 12, 2 × 6, 3 × 4, so the factors of 12 are 1, 2, 3, 4, 6, 12.",
    } satisfies VisualSpec,
    paired: {
      kind: "array",
      layout: "grid",
      rows: 3,
      cols: 6,
      turnWith: { rows: 6, cols: 3 },
      caption:
        "18 as 3 rows of 6, turned to 6 rows of 3. Its pairs are 1 × 18, 2 × 9, 3 × 6 — factors: 1, 2, 3, 6, 9, 18.",
    } satisfies VisualSpec,
  },
  faded:
    "\"Factors of 20: pairs are 1 x 20 and 2 x 10. The next pair is 4 x ___.\" -> 5, so the factors are 1, 2, 4, 5, 10, 20.",
};

export const G4U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "List all the factors of 24, in order.",
    answer: "1, 2, 3, 4, 6, 8, 12, 24", accept: ["1,2,3,4,6,8,12,24"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 4,
      cols: 6,
      turnWith: { rows: 6, cols: 4 },
      caption:
        "One pair for 24: 4 rows of 6. Keep pairing — every whole array you can build names two more factors of 24.",
    },
    hints: [
      "Which numbers multiply together to make 24? Start with 1 x 24.",
      "Build the rainbow: 1-24, 2-12, 3-8. What is 4's partner in 24?",
      "Pairs are 1 x 24, 2 x 12, 3 x 8, 4 x 6. Write both numbers from each pair, smallest to largest.",
    ],
    wrongFeedback:
      "A missing factor means a missed pair. Build the rainbow: every factor needs a partner that multiplies to 24. Check the pair for 3 and for 8.",
  },
  {
    n: 2, type: "short",
    question: "List all the factors of 15, in order.",
    answer: "1, 3, 5, 15", accept: ["1,3,5,15"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 3,
      cols: 5,
      caption: "15 builds 3 rows of 5 exactly: 3 and 5 are a factor pair of 15.",
    },
    hints: [
      "15 is odd - which numbers can you skip right away?",
      "Try the rainbow: 1 x 15 works. Does 3 divide 15 exactly? Does 5?",
      "Pairs are 1 x 15 and 3 x 5. No other number from 2 to 14 divides 15 exactly.",
    ],
    wrongFeedback:
      "15 is odd, so 2, 4 and 6 cannot be factors. Try dividing by 3 and by 5 - both are exact.",
  },
  {
    n: 3, type: "mc",
    question: "Which number is a factor of 36?",
    choices: ["7", "8", "9", "11"], answer: "9",
    hints: [
      "A factor must divide 36 exactly, remainder 0. Test the choices with division - which ones leave remainders?",
      "36 / 7 leaves a remainder, and 36 / 8 leaves a remainder.",
      "36 / 9 = 4 exactly, and 36 / 11 leaves a remainder - only one choice survives.",
    ],
    wrongFeedback:
      "Divide 36 by each choice. Only one division ends with remainder 0: 36 / 9 = 4.",
  },
  {
    n: 4, type: "short",
    question: "Is 6 a factor of 54? Answer yes or no, and write the division that proves it.",
    answer: "Yes - 54 / 6 = 9, remainder 0", accept: ["Yes", "Yes, 54 / 6 = 9 r 0", "Yes 54/6=9", "Yes, 54/6=9"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 6,
      cols: 9,
      caption:
        "54 fills 6 rows of 9 exactly, with none left over: 54 ÷ 6 = 9 with remainder 0 — so yes, 6 is a factor of 54.",
    },
    hints: [
      "What division tests whether 6 is a factor of 54?",
      "Divide 54 into groups of 6 and count the groups.",
      "54 / 6 = 9 with nothing left over - the remainder decides the answer.",
    ],
    wrongFeedback:
      "A \"yes\" needs proof. Divide: if the remainder is 0, the answer is yes.",
  },
  {
    n: 5, type: "short",
    question: "Sam has 28 stickers. He puts them in equal rows with none left over. He uses rows of 7 stickers. How many rows does he make?",
    answer: "4 rows", accept: ["4"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 4,
      cols: 7,
      caption:
        "28 stickers in rows of 7 make exactly 4 rows, none left over — the row count is 7's partner in 28.",
    },
    hints: [
      "28 stickers in rows of 7 - is this multiplying or dividing?",
      "Think of 28's rainbow: 7's partner is the number of rows.",
      "28 / 7 gives the count of rows; check the remainder is 0.",
    ],
    wrongFeedback:
      "Rows of 7 with none left over means divide: 28 / 7. The answer is the partner of 7 in 28's rainbow.",
  },
  {
    n: 6, type: "short",
    question: "List all the factors of 40, in order.",
    answer: "1, 2, 4, 5, 8, 10, 20, 40", accept: ["1,2,4,5,8,10,20,40"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 5,
      cols: 8,
      caption:
        "40 as 5 rows of 8: 5 and 8 are one factor pair — keep pairing to list all the factors of 40 in order.",
    },
    hints: [
      "Start the rainbow: 1 x 40 and 2 x 20. What comes next?",
      "40 / 4 = 10 exactly, and 40 / 5 = 8 exactly - both pairs count.",
      "Pairs: 1 x 40, 2 x 20, 4 x 10, 5 x 8. Stop when pairs start repeating.",
    ],
    wrongFeedback:
      "Work pair by pair from 1 upward. Do not forget the pairs for 5 (5 x 8) and for 10 (10 x 4 - already found, stop).",
  },
  {
    n: 7, type: "mc",
    question: "A number has exactly these factors: 1, 2, 5, 10, 25, 50. What is the number?",
    choices: ["25", "50", "100", "10"], answer: "50",
    hints: [
      "What is special about the biggest factor of a number?",
      "The number is a factor of itself. Which choice equals the largest factor listed?",
      "Check: 50's factors include 25 and 10; 25's list would stop at 25.",
    ],
    wrongFeedback:
      "The number itself is always its own biggest factor. The biggest number in the list is the number.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo says: \"The factors of 30 are 1, 2, 3, 5, 6, 30.\" Find Leo's mistake and write the complete list of factors of 30.",
    answer: "1, 2, 3, 5, 6, 10, 15, 30", accept: ["Leo stopped too early - he missed the pairs 2 x 15 and 3 x 10. Complete list: 1, 2, 3, 5, 6, 10, 15, 30", "1,2,3,5,6,10,15,30"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 3,
      cols: 10,
      turnWith: { rows: 10, cols: 3 },
      caption:
        "30 builds 3 rows of 10 — the pair Leo missed (its turn, 10 rows of 3, says the same). With 2 × 15 also missing, his list was short: the factors of 30 are 1, 2, 3, 5, 6, 10, 15, 30.",
    },
    hints: [
      "Factors come in pairs. In Leo's list, which numbers are missing their partners?",
      "2 is in the list - what is 30 / 2? 3 is in the list - what is 30 / 3?",
      "The missing partners are 30 / 2 and 30 / 3. Add both, then order the full list.",
    ],
    wrongFeedback:
      "Count Leo's list: factors come in pairs, and 2 and 3 each need a partner bigger than 6. Divide 30 by 2 and by 3 again and look at the partners.",
  },
  {
    n: 9, type: "short",
    question: "A class has 32 students. The teacher makes equal teams with no one left out. Which team size works: 3, 5, 6 or 8 students per team?",
    answer: "8", accept: ["8 students per team (4 teams)", "8 students per team"],
    hints: [
      "\"No one left out\" means remainder 0. Which sizes divide 32 exactly?",
      "32 / 3, 32 / 5 and 32 / 6 all leave remainders. Try 32 / 8.",
      "Only one size gives remainder 0, and it makes 4 equal teams.",
    ],
    wrongFeedback:
      "Test each size by dividing 32. Only one divides with remainder 0. Team sizes 3, 5 and 6 all leave students left over.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "List all the factors of 48, in order.",
    answer: "1, 2, 3, 4, 6, 8, 12, 16, 24, 48", accept: ["1,2,3,4,6,8,12,16,24,48", "1, 2, 3, 4, 6, 8, 12, 16, 24 and 48"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 6,
      cols: 8,
      turnWith: { rows: 8, cols: 6 },
      caption:
        "48 as 6 rows of 8, turned to 8 rows of 6 — one pair. All its pairs give the full list: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48.",
    },
    hints: [
      "Build the rainbow from 1 x 48 upward - how many pairs should 48 have?",
      "Pairs so far: 1 x 48, 2 x 24, 3 x 16, 4 x 12. What pairs with 6?",
      "The fifth pair is 6 x 8. Write all ten factors in order.",
    ],
    wrongFeedback:
      "48 has five factor pairs. If your list has an odd number of factors, a pair is missing - check 3 x 16 and 4 x 12.",
  },
];
