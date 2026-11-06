// Lesson G4U03 L3 - transcribed from curriculum/content/G4U03-factors-primes.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U03L3_GOAL =
  "I can describe a number as prime or composite by counting its factors: a prime number has exactly two factors (1 and itself), a composite number has other factors too - and I know 0 and 1 are NEITHER prime nor composite.";

export const G4U03L3_VOCAB = [
  { term: "Prime number", def: "a number with exactly two factors: 1 and itself. 7 is prime: its only factors are 1 and 7." },
  { term: "Composite number", def: "a number with factors besides 1 and itself. 9 is composite: 1, 3, 9." },
  { term: "Neither", def: "the label for 0 and 1. They are not prime and not composite; they get their own label." },
];

export const G4U03L3_TEACHING = {
  workedExample:
    "Is 11 prime or composite? List its factors (rainbow from L1): 1 x 11 works. 2? 11 / 2 leaves a remainder. 3? No. Nothing else divides 11 exactly before the pairs cross. Factors: 1, 11 - exactly TWO factors. A number with exactly two factors, 1 and itself, is prime. So 11 is prime. Now 15: factors 1, 3, 5, 15 - that is FOUR factors, more than two. Extra factors exist (3 and 5), so 15 is composite. Say it plainly: prime is not a feeling about a number - it is a count. Two factors: prime. More than two: composite.",
  selfExplanation: {
    prompt: "9 is composite because...",
    choices: [
      "It is an odd number",
      "Its factors are 1, 3 and 9 - it has a factor besides 1 and itself",
    ],
    answer: "Its factors are 1, 3 and 9 - it has a factor besides 1 and itself",
  },
  paired: "Is 13 prime or composite? -> Factors 1, 13 only -> Prime.",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "grid",
      rows: 3,
      cols: 5,
      caption:
        "15 builds an array beyond 1 × 15: 3 rows of 5. Extra factors mean composite. (11 builds only 1 × 11 — exactly two factors — so 11 is prime.)",
    } satisfies VisualSpec,
    paired: {
      kind: "array",
      layout: "grid",
      rows: 1,
      cols: 13,
      caption:
        "13 builds only one array: 1 row of 13. Exactly two factors, 1 and 13 — 13 is prime.",
    } satisfies VisualSpec,
  },
  faded:
    "\"17: 17 / 2, / 3, / 4 all leave remainders. Factors of 17: 1 and ___. So 17 is ___.\" -> 17; prime",
};

export const G4U03L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is 23 prime or composite?",
    answer: "Prime", accept: ["prime"],
    hints: [
      "Prime or composite is a factor count. What are 23's factors?",
      "Rainbow: 1 x 23; 23 / 2, 23 / 3 and 23 / 4 all leave remainders.",
      "The factor list stops at exactly two factors, 1 and 23 - which label needs exactly two?",
    ],
    wrongFeedback:
      "Count the factors, do not guess. 23's only factor pair is 1 x 23. Exactly two factors means prime.",
  },
  {
    n: 2, type: "short",
    question: "Is 18 prime or composite?",
    answer: "Composite", accept: ["composite"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 3,
      cols: 6,
      caption: "18 builds 3 rows of 6 — it has more than two factors, so 18 is composite.",
    },
    hints: [
      "You only need ONE extra factor to settle this. Does 2 divide 18?",
      "18 / 2 = 9 exactly, so 2 and 9 are both factors.",
      "Factors include 1, 2, 9, 18 - more than two factors means which label?",
    ],
    wrongFeedback:
      "18 has many factors: 1, 2, 3, 6, 9, 18. Any factor besides 1 and 18 makes it composite - 2 alone already settles it.",
  },
  {
    n: 3, type: "mc",
    question: "Which number is prime?",
    choices: ["15", "21", "17", "27"], answer: "17",
    hints: [
      "A prime has no factors besides 1 and itself. Which choices are multiples of 3?",
      "15, 21 and 27 all divide by 3 exactly (digit sums 6, 3, 9).",
      "Only one choice has no divisor besides 1 and itself - check 17 / 2, / 3, / 4: all remainders.",
    ],
    wrongFeedback:
      "Test each for an extra factor: 15 = 3 x 5, 21 = 3 x 7, 27 = 3 x 9. Only 17 has factors 1 and 17 alone.",
  },
  {
    n: 4, type: "short",
    question: "Write all the factors of 31. Then say: prime or composite?",
    answer: "1, 31 - prime", accept: ["1, 31; prime", "Prime - factors 1 and 31"],
    hints: [
      "Start the rainbow with 1 x 31.",
      "31 / 2, 31 / 3, 31 / 4 and 31 / 5 all leave remainders - no new pairs.",
      "The list has exactly the pair you started with. Two factors = which label?",
    ],
    wrongFeedback:
      "Build the rainbow: 1 x 31, and 2, 3, 4, 5 all leave remainders. Two factors total.",
  },
  {
    n: 5, type: "short",
    question: "A teacher has 19 counters. She wants to split them into equal groups - more than 1 group, and more than 1 counter in each group - with none left over. Can she do it?",
    answer: "No", accept: ["No. 19 is prime - its only factors are 1 and 19, so the only groupings are 1 group of 19 or 19 groups of 1, and both are ruled out", "No - 19 is prime", "No, 19 is prime"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 1,
      cols: 19,
      caption:
        "19 counters build only 1 × 19. No split into equal groups — more than 1 group, more than 1 counter each — exists, because 19 is prime.",
    },
    hints: [
      "Equal groups with none left over = factors of 19. List them.",
      "19 / 2, / 3, / 4 all leave remainders - the rainbow is just 1 x 19.",
      "With only factors 1 and 19, every grouping is one of the two ruled-out ones. Name the label for 19 that explains it.",
    ],
    wrongFeedback:
      "Groups mean factors. List 19's factors: if no factor sits between 1 and 19, no in-between grouping exists.",
  },
  {
    n: 6, type: "short",
    question: "Is 1 prime, composite, or neither?",
    answer: "Neither", accept: ["neither"],
    hints: [
      "How many factors does 1 have? List them.",
      "Prime = exactly 2 factors; composite = 3 or more. Where does \"exactly 1 factor\" fit?",
      "It fits neither test - the outcome gives 0 and 1 their own shared label.",
    ],
    wrongFeedback:
      "Prime needs exactly TWO factors. How many factors does 1 have? Only one - itself.",
  },
  {
    n: 7, type: "mc",
    question: "Which statement is TRUE?",
    choices: ["All odd numbers are prime", "2 is a composite number", "9 is a composite number", "1 is a prime number"], answer: "9 is a composite number",
    hints: [
      "Test statement A with the number 9. Is every odd number prime?",
      "Test B: 2's factors are 1 and 2 - exactly two. Test D with the factor count of 1.",
      "For C, list 9's factors: 1, 3, 9. Three factors settles which statement survives.",
    ],
    wrongFeedback:
      "Hunt each statement: A fails at 9 (odd, but 3 x 3). B: 2 has exactly two factors. D fails the two-factor test. C: 9 = 1, 3, 9.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya says: \"51 is prime because it is odd.\" Find Priya's mistake and give the correct label for 51.",
    answer: "Composite", accept: ["Priya used oddness as the test - but odd numbers can have extra factors. 51 / 3 = 17 exactly, so 51's factors are 1, 3, 17, 51: 51 is composite", "composite"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 3,
      cols: 17,
      caption:
        "51 is odd — and it still builds 3 rows of 17. Odd does not mean prime: 51 has factors 1, 3, 17, 51, so 51 is composite.",
    },
    hints: [
      "What is the real test for prime - how a number looks, or its factors?",
      "Add 51's digits: 5 + 1 = 6. Numbers with digit sum a multiple of 3 divide by 3. Try 51 / 3.",
      "51 / 3 = 17 exactly, so 3 and 17 are extra factors. A number with extra factors gets which label?",
    ],
    wrongFeedback:
      "Odd is not the test - factor count is. Before trusting \"odd means prime,\" try dividing 51 by 3 (digit sum 5 + 1 = 6, a multiple of 3).",
  },
  {
    n: 9, type: "short",
    question: "List all the prime numbers between 20 and 30.",
    answer: "23 and 29", accept: ["23, 29"],
    hints: [
      "Work through 21-29. Cross out every even number first.",
      "Of the odd ones left (21, 23, 25, 27, 29), which divide by 3 or by 5?",
      "21 = 3 x 7, 25 = 5 x 5, 27 = 3 x 9 are composite. Two numbers survive with no extra factors.",
    ],
    wrongFeedback:
      "Strike out the composites: evens (22, 24, 26, 28), 21 = 3 x 7, 25 = 5 x 5, 27 = 3 x 9. What remains standing?",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Is 29 prime or composite?",
    answer: "Prime - factors 1 and 29 only", accept: ["Prime", "1, 29 - prime"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 1,
      cols: 29,
      caption:
        "29 builds only 1 row of 29: its complete factor list is 1 and 29 — exactly two factors, so 29 is prime.",
    },
    hints: [
      "Proof means the whole hunt. Test 29 / 2, / 3, / 4, / 5.",
      "Remainders: 29 / 2 r 1, / 3 r 2, / 4 r 1, / 5 r 4. Past 5, pairs would repeat factors already tested.",
      "No divisor works except 1 and 29 themselves - a two-factor list, so which label?",
    ],
    wrongFeedback:
      "Proof needs the full hunt: test 2, 3, 4 and 5 - all leave remainders (29 / 5 = 5 r 4). No extra factor exists.",
  },
];
