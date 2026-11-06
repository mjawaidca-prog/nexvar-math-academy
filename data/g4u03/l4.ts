// Lesson G4U03 L4 - transcribed from curriculum/content/G4U03-factors-primes.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U03L4_GOAL =
  "I can find the greatest common factor (GCF) of two numbers within 100: I list both factor lists, circle the factors they SHARE, and choose the greatest one.";

export const G4U03L4_VOCAB = [
  { term: "Common factor", def: "a factor that appears in BOTH numbers' factor lists. 3 is a common factor of 12 and 18." },
  { term: "Greatest common factor (GCF)", def: "the biggest of the common factors. For 12 and 18, the GCF is 6. (Also called the greatest common divisor.)" },
];

export const G4U03L4_TEACHING = {
  workedExample:
    "Find the GCF of 12 and 18. Step 1 (list): Factors of 12: 1, 2, 3, 4, 6, 12. Factors of 18: 1, 2, 3, 6, 9, 18. Step 2 (share): Which numbers appear in BOTH lists? 1, 2, 3, 6 - these are the common factors. Step 3 (greatest): The greatest of the common factors is 6. The GCF of 12 and 18 is 6. Say it plainly: GCF is a three-step job - list, share, greatest. The answer is never just \"a common factor\"; it must be the GREATEST one.",
  selfExplanation: {
    prompt: "Why isn't the GCF of 12 and 18 equal to 3?",
    choices: [
      "3 is a common factor, but 6 is also common and greater - GCF means the greatest common factor",
      "3 is an odd number",
    ],
    answer: "3 is a common factor, but 6 is also common and greater - GCF means the greatest common factor",
  },
  paired: "Find the GCF of 8 and 20. -> Factors of 8: 1, 2, 4, 8; of 20: 1, 2, 4, 5, 10, 20; common: 1, 2, 4; GCF = 4.",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 0,
      max: 18,
      step: 1,
      points: [
        { value: 1, label: "1 — in both" },
        { value: 2, label: "2 — in both" },
        { value: 3, label: "3 — in both" },
        { value: 6, label: "6 — in both: the GCF", tone: "result" },
      ],
      caption:
        "The factors of 12 and 18 that land for BOTH numbers: 1, 2, 3, 6. The greatest shared landing is the GCF: 6.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 0,
      max: 20,
      step: 1,
      points: [
        { value: 1, label: "1 — in both" },
        { value: 2, label: "2 — in both" },
        { value: 4, label: "4 — in both: the GCF", tone: "result" },
      ],
      caption:
        "8 and 20 share the landings 1, 2, 4. The greatest of them is the GCF: 4.",
    } satisfies VisualSpec,
  },
  faded:
    "\"GCF of 15 and 25: factors of 15 are 1, 3, 5, 15; factors of 25 are 1, 5, 25. Common factors: 1, 5. So the GCF is ___.\" -> 5",
};

export const G4U03L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the GCF of 6 and 9.",
    answer: "3",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 9,
      step: 1,
      points: [
        { value: 1, label: "1 — in both" },
        { value: 3, label: "3 — in both: the GCF", tone: "result" },
      ],
      caption: "6 and 9 share two landings: 1 and 3. The greatest shared landing is the GCF.",
    },
    hints: [
      "What three steps does GCF always use? (List, share, greatest.)",
      "Factors of 6: 1, 2, 3, 6. Factors of 9: 1, 3, 9. Circle what is shared.",
      "Shared: 1 and 3. The GCF is the greater of the shared numbers.",
    ],
    wrongFeedback:
      "A smaller answer (1) is a common factor but not the greatest. List both: 6 -> 1, 2, 3, 6; 9 -> 1, 3, 9. Which shared factor is biggest?",
  },
  {
    n: 2, type: "short",
    question: "Find the GCF of 10 and 15.",
    answer: "5",
    hints: [
      "List both factor lists first - no shortcuts.",
      "10: 1, 2, 5, 10. 15: 1, 3, 5, 15. What is shared?",
      "Shared: 1 and 5. Take the greatest shared one.",
    ],
    wrongFeedback:
      "Check whether 5 is in both lists (10 / 5 = 2, 15 / 5 = 3 - yes). Is anything bigger shared? 10's other factors (2, 10) are not factors of 15.",
  },
  {
    n: 3, type: "mc",
    question: "The GCF of 12 and 16 is:",
    choices: ["2", "3", "4", "6"], answer: "4",
    hints: [
      "A GCF candidate must divide BOTH numbers. Test 6 against 16 first.",
      "16 / 6 has a remainder, so 6 is out. Shared factors of 12 and 16: 1, 2, 4.",
      "The greatest shared factor sits between 2 and 6 - it is the one that pairs with 4 in 16's list (4 x 4).",
    ],
    wrongFeedback:
      "6 is a factor of 12 but not of 16 (16 / 6 leaves a remainder), so it cannot be common. Shared factors: 1, 2, 4.",
  },
  {
    n: 4, type: "short",
    question: "List the common factors of 14 and 21, then give the GCF.",
    answer: "Common factors: 1, 7 - GCF 7", accept: ["1, 7; GCF 7", "1 and 7, GCF is 7"],
    visual: {
      kind: "numberLine",
      min: 0,
      max: 21,
      step: 1,
      points: [
        { value: 1, label: "1 — in both" },
        { value: 7, label: "7 — in both: the GCF", tone: "result" },
      ],
      caption:
        "14 and 21 share the landings 1 and 7 — those are the common factors, and the greatest of them, 7, is the GCF.",
    },
    hints: [
      "Two lists first: what are the factors of 14? Of 21?",
      "14: 1, 2, 7, 14. 21: 1, 3, 7, 21. Only two numbers match.",
      "The matches are 1 and the partner of 2 in 14 (14 / 2 = 7). The GCF is the greater match.",
    ],
    wrongFeedback:
      "Factors of 14: 1, 2, 7, 14. Factors of 21: 1, 3, 7, 21. Only two numbers appear in both lists.",
  },
  {
    n: 5, type: "short",
    question: "There are 18 apples and 24 oranges. They are packed into boxes. Each box gets the same number of apples and the same number of oranges, and nothing is left over. What is the greatest number of boxes?",
    answer: "6 boxes", accept: ["6"],
    visual: {
      kind: "numberLine",
      min: 0,
      max: 24,
      step: 1,
      points: [
        { value: 1, label: "1 — in both" },
        { value: 2, label: "2 — in both" },
        { value: 3, label: "3 — in both" },
        { value: 6, label: "6 — in both: the GCF", tone: "result" },
      ],
      caption:
        "18 apples and 24 oranges share the box-count landings 1, 2, 3, 6. The greatest — 6 boxes — packs both fruits with nothing left over.",
    },
    hints: [
      "What makes a box count fair for both fruits? It must divide 18 and divide 24.",
      "Common factors of 18 and 24: 1, 2, 3, 6.",
      "The greatest common factor is the box count - it gives 3 apples and 4 oranges per box.",
    ],
    wrongFeedback:
      "\"Greatest number of equal boxes, nothing left over\" = GCF. Factors of 18: 1, 2, 3, 6, 9, 18; of 24: 1, 2, 3, 4, 6, 8, 12, 24. The greatest shared factor is the answer.",
  },
  {
    n: 6, type: "short",
    question: "Find the GCF of 20 and 30.",
    answer: "10",
    hints: [
      "List, share, greatest - run all three steps out loud.",
      "20: 1, 2, 4, 5, 10, 20. 30: 1, 2, 3, 5, 6, 10, 15, 30. Shared: 1, 2, 5, 10.",
      "The greatest shared factor is a two-digit factor of 20 - 20 / 2.",
    ],
    wrongFeedback:
      "10 divides both (20 / 10 = 2, 30 / 10 = 3). Do not stop at 5 - keep checking for a greater shared factor.",
  },
  {
    n: 7, type: "mc",
    question: "Which pair of numbers has GCF 5?",
    choices: ["10 and 12", "15 and 25", "5 and 8", "20 and 24"], answer: "15 and 25",
    hints: [
      "Work pair by pair - find each pair's GCF.",
      "10 and 12: common 1, 2. 5 and 8: common just 1. 20 and 24: common 1, 2, 4.",
      "For 15 and 25: 15 = 1, 3, 5, 15 and 25 = 1, 5, 25 - shared 1 and 5, and 5 is greatest.",
    ],
    wrongFeedback:
      "Compute each: 10 and 12 -> GCF 2; 5 and 8 -> GCF 1 (they share only 1); 20 and 24 -> GCF 4. Only 15 and 25 share 5 as their greatest.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam finds the GCF of 16 and 24. He lists the common factors as 1, 2, 4 and says the GCF is 4. Find Sam's mistake and give the correct GCF.",
    answer: "8", accept: ["Sam missed 8: 8 is a factor of BOTH (16 = 2 x 8 and 24 = 3 x 8). Common factors: 1, 2, 4, 8 - GCF is 8"],
    visual: {
      kind: "numberLine",
      min: 0,
      max: 24,
      step: 1,
      points: [
        { value: 1, label: "1 — in both" },
        { value: 2, label: "2 — in both" },
        { value: 4, label: "4 — in both" },
        { value: 8, label: "8 — in both: the GCF", tone: "result" },
      ],
      caption:
        "16 and 24 share 1, 2, 4 — and 8, the landing Sam missed. The greatest common factor is 8, not 4.",
    },
    hints: [
      "Sam says the common factors are 1, 2, 4. Before believing him, list 16's factors yourself.",
      "16: 1, 2, 4, 8, 16. Now - is every one of those also a factor of 24? Check 24 / 8.",
      "24 / 8 = 3 exactly, so 8 belongs in the common list, above 4. The GCF is the top of the corrected list.",
    ],
    wrongFeedback:
      "Sam's list stopped too soon. Test the factor 8 against both numbers: 16 / 8 and 24 / 8 are both exact. A missed big factor changes the GCF.",
  },
  {
    n: 9, type: "short",
    question: "A ribbon 36 cm long and a ribbon 48 cm long are cut into pieces. All pieces are the same length, and nothing is left over from either ribbon. What is the longest possible piece?",
    answer: "12 cm", accept: ["12"],
    visual: {
      kind: "numberLine",
      min: 0,
      max: 48,
      step: 4,
      points: [
        { value: 1, label: "1" },
        { value: 2, label: "2" },
        { value: 3, label: "3" },
        { value: 4, label: "4" },
        { value: 6, label: "6" },
        { value: 12, label: "12 — in both: the GCF", tone: "result" },
      ],
      caption:
        "Piece lengths that cut BOTH ribbons exactly: 1, 2, 3, 4, 6, 12 cm. The longest possible piece is the greatest shared landing: 12 cm.",
    },
    hints: [
      "The piece length must divide 36 exactly and 48 exactly. What kind of factor is that?",
      "Common factors of 36 and 48: 1, 2, 3, 4, 6, 12.",
      "\"Longest\" picks the greatest common factor: it cuts 36 into 3 pieces and 48 into 4 pieces.",
    ],
    wrongFeedback:
      "The piece length must divide 36 and 48 exactly - a common factor - and \"longest\" means the greatest one. GCF(36, 48): common factors 1, 2, 3, 4, 6, 12.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find the GCF of 27 and 45.",
    answer: "9", accept: ["9 (27: 1, 3, 9, 27; 45: 1, 3, 5, 9, 15, 45; common: 1, 3, 9)"],
    visual: {
      kind: "numberLine",
      min: 0,
      max: 45,
      step: 5,
      points: [
        { value: 1, label: "1 — in both" },
        { value: 3, label: "3 — in both" },
        { value: 9, label: "9 — in both: the GCF", tone: "result" },
      ],
      caption:
        "Factors of 27: 1, 3, 9, 27. Factors of 45: 1, 3, 5, 9, 15, 45. The shared landings are 1, 3, 9 — the greatest is the GCF: 9.",
    },
    hints: [
      "Full lists, no guessing: factors of 27? Factors of 45?",
      "27: 1, 3, 9, 27. 45: 1, 3, 5, 9, 15, 45. Shared: 1, 3, 9.",
      "The greatest shared factor is the middle factor of 27 - the one that pairs with 3 (27 / 3).",
    ],
    wrongFeedback:
      "If you answered 3, you found a common factor but not the greatest. Check 9: 27 / 9 = 3 and 45 / 9 = 5 - both exact.",
  },
];
