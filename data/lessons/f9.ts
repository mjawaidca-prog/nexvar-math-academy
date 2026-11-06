// F9 — A Natural Number Times a Fraction
// Transcribed from curriculum/content/U04-F9-natural-times-fraction.md (outcome AB-MAT6-N7)

import type { PracticeItem } from "../u04";
import type { Teaching } from "./index";

export const F9_GOAL =
  "I can multiply a natural number by a fraction. I can show it as repeated addition. I can explain why the answer can be smaller than the natural number.";

export const F9_VOCAB = [
  { term: "Factor", def: "a number that is being multiplied (in 4 × 2/3, the factors are 4 and 2/3)." },
  { term: "Product", def: "the answer to a multiplication." },
  { term: "Repeated addition", def: "adding the same number again and again. Multiplication is a short way to write it." },
];

export const F9_TEACHING: Teaching = {
  workedExample:
    "2 × 1/4. Read it as repeated addition: 1/4 + 1/4. Add the numerators. The denominator stays 4, because the size of the parts does not change: 2/4. Simplify: 2/4 = 1/2. Compare the size: the product 1/2 is smaller than 2. That can happen because each jump is only 1/4 of a whole — multiplying by a fraction less than 1 collects parts of wholes, not wholes, so the total can land before the natural number you started with.",
  selfExplanation: {
    prompt: "In 2 × 1/4, why does the denominator stay 4?",
    choices: [
      "We are counting more quarters, not cutting smaller parts",
      "The denominator stays 4 because multiplication copies the denominator",
      "Because 2 × 1/4 is the same as 1/4 ÷ 2",
    ],
    answer: "We are counting more quarters, not cutting smaller parts",
  },
  paired: "3 × 1/6 → 1/6 + 1/6 + 1/6 = 3/6 = 1/2. 3 × 1/6 = 1/2 — again smaller than 3, for the same reason.",
  faded:
    "4 × 1/8 = 1/8 + 1/8 + 1/8 + 1/8 = 4/8 = ___. Finish the last step: simplify the product. → 1/2",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [{ label: "2 × 1/4", parts: 4, shaded: 2 }],
      line: {
        divisions: 4,
        jumps: [{ from: { n: 0, d: 1 }, to: { n: 2, d: 4 }, label: "1/4 hops", hops: 2 }],
        points: [{ at: { n: 2, d: 4 }, label: "2/4", sublabel: "= 1/2", tone: "result" }],
      },
      caption: "Two hops of 1/4 land on 2/4 — the same point as 1/2.",
    },
    paired: {
      kind: "fraction",
      bars: [{ label: "3 × 1/6", parts: 6, shaded: 3 }],
      caption: "3/6 — half the bar.",
    },
  },
};

export const F9_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "3 × 1/5 = ___",
    answer: "3/5",
    hints: [
      "How many fifths are added in all?",
      "Add 1/5 three times on a bar split in fifths.",
      "1/5 + 1/5 + 1/5 = 3/5.",
    ],
    wrongFeedback:
      "Only the count of parts is multiplied: 3 × 1 fifth = 3 fifths. The parts stay fifths — an answer like 3/15 multiplied the denominator too, as if the parts had been cut smaller.",
  },
  {
    n: 2, type: "short",
    question: "2 × 3/8 = ___",
    answer: "3/4", accept: ["6/8", "6/8 = 3/4"],
    hints: [
      "Multiply the natural number by the numerator only — what is 2 × 3?",
      "Two jumps of 3/8 on a line in eighths land on 6/8.",
      "(2 × 3)/8 = 6/8 = 3/4.",
    ],
    wrongFeedback:
      "Multiply the numerator only: (2 × 3)/8 = 6/8 = 3/4. If the denominator was multiplied as well (6/16), the parts shrank — adding more parts never makes them smaller.",
  },
  {
    n: 3, type: "mc",
    question: "4 × 5/6 =",
    choices: ["20/24", "9/6", "10/3", "5/24"], answer: "10/3",
    hints: [
      "Does the denominator change when you multiply by a whole number?",
      "Four jumps of 5/6 land on 20/6, not 20/24.",
      "(4 × 5)/6 = 20/6 = 10/3.",
    ],
    wrongFeedback:
      "The parts do not get smaller when you add more of them. Only the count of parts — the numerator — is multiplied. The denominator stays.",
  },
  {
    n: 4, type: "short",
    question: "Each smoothie uses 2/5 of a litre of milk. How much milk do 3 smoothies use?",
    answer: "1 1/5 L", accept: ["6/5", "6/5 L", "1 1/5", "6/5 L = 1 1/5 L"],
    hints: [
      "The same amount is used 3 times — add it or multiply it?",
      "Three jumps of 2/5 on a line in fifths.",
      "3 × 2/5 = 6/5 = 1 1/5 L.",
    ],
    wrongFeedback:
      "The same 2/5 L is used 3 times: 3 × 2/5 = 6/5 = 1 1/5 L. Check the size: three lots of almost half a litre must pass 1 litre — an answer under 1 L (like 6/15) multiplied the denominator too.",
  },
  {
    n: 5, type: "short",
    question: "A frog hops 3/10 of a metre each hop. Where does it land after 4 hops?",
    answer: "1 1/5 m", accept: ["12/10", "6/5", "12/10 m", "6/5 m", "1 1/5"],
    hints: [
      "Each hop adds the same fraction — how many tenths after 4 hops?",
      "Count four jumps of 3/10 on a 0–2 line in tenths.",
      "4 × 3/10 = 12/10 = 1 1/5 m.",
    ],
    wrongFeedback:
      "Each hop adds 3/10: four hops count 12 tenths = 1 1/5 m. The frog must land past 1 m — if your answer is under 1, the denominator was probably multiplied too (12/40), shrinking the hops.",
    visual: {
      kind: "fraction",
      bars: [],
      line: {
        divisions: 10,
        jumps: [{ from: { n: 0, d: 1 }, to: { n: 12, d: 10 }, label: "3/10 hops", hops: 4 }],
        points: [{ at: { n: 12, d: 10 }, label: "12/10 m", sublabel: "1 2/10 m", tone: "result" }],
      },
      caption: "Four hops of 3/10 land at 12/10 m.",
    },
  },
  {
    n: 6, type: "short",
    question: "5 × 2/3 = ___",
    answer: "3 1/3", accept: ["10/3", "10/3 = 3 1/3"],
    hints: [
      "Which number do you multiply by 5 — the numerator or the denominator?",
      "Five jumps of 2/3 on a line in thirds pass 3 and land on 10/3.",
      "(5 × 2)/3 = 10/3 = 3 1/3.",
    ],
    wrongFeedback:
      "Multiply the numerator only: (5 × 2)/3 = 10/3 = 3 1/3. Check the size: five lots of 2/3 land between 3 and 4 — an answer like 10/15 multiplied the denominator as well.",
  },
  {
    n: 7, type: "mc",
    question: "Which multiplication matches 1/6 + 1/6 + 1/6 + 1/6?",
    choices: ["4 × 1/6", "6 × 1/4", "4 + 1/6", "1/6 ÷ 4"], answer: "4 × 1/6",
    hints: [
      "How many times is 1/6 added?",
      "Repeated addition of the same fraction is that count times the fraction.",
      "1/6 is added 4 times, so it is 4 × 1/6.",
    ],
    wrongFeedback:
      "The natural number tells you how many times to add the fraction. It is not added to the fraction.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate — error analysis",
    question:
      "Jae says: “3 × 4/5 = 12/15, because you multiply the numerator and the denominator.” Find Jae's mistake and write the correct product.",
    answer: "2 2/5", accept: ["12/5", "12/5 = 2 2/5"],
    hints: [
      "In repeated addition, does the size of each part change?",
      "Add 4/5 three times on a bar in fifths — the parts stay fifths.",
      "4/5 + 4/5 + 4/5 = 12/5 = 2 2/5.",
    ],
    wrongFeedback:
      "The denominator does not change. Only the numerator is multiplied: (3 × 4)/5 = 12/5 = 2 2/5.",
  },
  {
    n: 9, type: "short",
    question:
      "Each ribbon piece is 5/8 of a metre long. Four pieces are laid end to end. How long are they altogether?",
    answer: "2 1/2 m", accept: ["20/8", "5/2", "20/8 m", "5/2 m", "2 1/2"],
    hints: [
      "Four equal lengths — which operation joins them?",
      "Four jumps of 5/8 on a line in eighths.",
      "4 × 5/8 = 20/8 = 2 1/2 m.",
    ],
    wrongFeedback:
      "Four equal pieces means multiply: (4 × 5)/8 = 20/8 = 2 1/2 m. The total must pass 2 m — four pieces of more than half a metre each. An answer like 20/32 multiplied the denominator too.",
    visual: {
      kind: "fraction",
      bars: [],
      line: {
        max: 3,
        divisions: 8,
        jumps: [{ from: { n: 0, d: 1 }, to: { n: 20, d: 8 }, label: "5/8 hops", hops: 4 }],
        points: [{ at: { n: 20, d: 8 }, label: "20/8 m", sublabel: "2 1/2 m", tone: "result" }],
      },
      caption: "Four pieces of 5/8 m make 2 1/2 m.",
    },
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate — multiplication can make smaller",
    question: "Which statement about 6 × 3/4 is true?",
    choices: [
      "The product is bigger than 6",
      "The product equals 6",
      "The product is smaller than 6 and equals 9/2",
      "The product equals 18/24",
    ],
    answer: "The product is smaller than 6 and equals 9/2",
    hints: [
      "Is 3/4 more or less than 1 whole?",
      "Six jumps of 3/4 on a line land between 4 and 5, well before 6.",
      "(6 × 3)/4 = 18/4 = 9/2 = 4 1/2, which is smaller than 6.",
    ],
    wrongFeedback:
      "Multiplication does not always make bigger — not with a fraction less than 1. Each jump is only part of a whole, so 6 × 3/4 lands at 4 1/2, before 6.",
  },
];
