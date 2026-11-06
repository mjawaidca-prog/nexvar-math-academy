// Lesson G7U01 L6 - transcribed from curriculum/content/G7U01-L6-repeating-decimals-and-fractions.md
// Repeating decimals are written with "..." notation (the app renders plain text, no overline).
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U01L6_GOAL =
  "I can write a repeating decimal, turn fractions like 1/3, 5/9, 4/11 and 1/6 into repeating decimals by dividing, and name the fraction for the classic repeating families (ninths and elevenths).";

export const G7U01L6_VOCAB = [
  { term: "Repeating decimal", def: "a decimal whose digits cycle forever in a fixed pattern: 0.333..., 0.3636..." },
  { term: "Bar notation", def: "a bar written over the repeating block to show it repeats forever: 0.333... is written with a bar over the 3; 0.3636... with a bar over 36." },
  { term: "Repetend", def: "the block of digits that repeats: in 0.7272... the repetend is 72; in 0.1666... it is just 6." },
  { term: "Terminate", def: "to end (from L5): a terminating decimal stops; a repeating decimal never does." },
];

export const G7U01L6_TEACHING = {
  workedExample:
    "Divide 1 by 9 and watch the remainders. Step 1: 1.000 / 9: 9 goes into 10 once, remainder 1. Bring down a 0: 10 again. Remainder 1 again. Step 2: The remainder is 1 forever, so the quotient digit is 1 forever: 1/9 = 0.111... Step 3: Bar notation writes this exactly, with a bar over the repeating 1. The whole ninths family follows the pattern: n/9 repeats the single digit n - so 2/9 = 0.222..., 5/9 = 0.555..., 7/9 = 0.777... Thirds are ninths in disguise: 1/3 = 3/9 = 0.333... and 2/3 = 6/9 = 0.666... On the number line, 0.333... sits a hair to the RIGHT of 0.3 - the endless 3s keep adding tiny amounts past 0.300.",
  selfExplanation: {
    prompt: "The division 1 / 9 never ends because...",
    choices: [
      "The remainder keeps coming back to 1, so the same step repeats forever",
      "Because 9 is an odd number, and odd divisors always repeat",
      "Because 1 is too small to divide by 9, so the division stalls and never finishes",
    ],
    answer: "The remainder keeps coming back to 1, so the same step repeats forever",
  },
  paired: "Write 5/9 as a repeating decimal. -> 0.555...",
  faded:
    "\"2/3 = 6/9, and 6/9 as a repeating decimal is ___\" -> 0.666...",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 0,
      max: 1,
      step: 0.1,
      points: [
        {
          value: 0.3,
          label: "0.3"
        },
        {
          value: 0.333,
          label: "0.333…",
          tone: "a"
        }
      ],
      caption: "On the line, 0.333… sits a hair to the RIGHT of 0.3 — the endless 3s keep adding tiny amounts past 0.300. (The division that produces those 3s is a long-division layout — gap A-G1; this line carries the example's landing point.)"
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 0,
      max: 1,
      step: 0.1,
      points: [
        {
          value: 0.5,
          label: "1/2"
        },
        {
          value: 0.556,
          label: "5/9",
          tone: "a"
        }
      ],
      caption: "5/9 plotted beside the benchmark 1/2: the ninths pattern, n/9 repeats the digit n, puts it at 0.555…, just right of halfway."
    } satisfies VisualSpec,
  },
};

export const G7U01L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 8/9 as a repeating decimal.",
    answer: "0.888...", accept: ["0.88...", "0.8 repeating"],
    hints: [
      "What is the ninths pattern from the worked example?",
      "n/9 repeats the single digit n - here n is 8.",
      "8/9 = 0.888... - the 8 repeats forever.",
    ],
    wrongFeedback:
      "Use the ninths pattern from the worked example: n/9 repeats the single digit n. Here n = 8, so 8/9 = 0.888... - and the ... matters: it says the 8 never stops.",
  },
  {
    n: 2, type: "short",
    question: "Write 4/9 as a repeating decimal.",
    answer: "0.444...", accept: ["0.44...", "0.4 repeating"],
    hints: [
      "What is the ninths pattern from the worked example?",
      "n/9 repeats the single digit n - the numerator becomes the repetend.",
      "4/9 = 0.444... - the 4 repeats forever.",
    ],
    wrongFeedback:
      "The ninths family repeats the numerator as a single digit: n/9 = 0.nnn... With n = 4, the answer is 4/9 = 0.444... - keep the ... on: it is what makes the decimal exact.",
  },
  {
    n: 3, type: "mc",
    question: "The decimal 0.272727... is equal to:",
    choices: ["27/100", "3/11", "11/27", "exactly 0.27"], answer: "3/11",
    hints: [
      "The repetend is 27, a two-digit block - which family uses two-digit blocks here?",
      "Elevenths: n/11 repeats the block 9 x n. Find n with 9 x n = 27.",
      "n = 3, so 0.272727... = 3/11. (27/100 and exactly 0.27 stop after two digits - they are approximations, not equals.)",
    ],
    wrongFeedback:
      "A two-digit repetend (27) points to the elevenths family, where n/11 repeats the block 9 x n. Solve 9 x n = 27: n = 3, so 0.272727... = 3/11. Options that stop after two digits, like 27/100, only approximate it.",
  },
  {
    n: 4, type: "short",
    question: "Write 4/11 as a repeating decimal.",
    answer: "0.3636...", accept: ["0.36 repeating", "0.363636..."],
    hints: [
      "Use the elevenths family: the repetend is 9 x numerator.",
      "9 x 4 = 36 - that is the repeating block.",
      "4/11 = 0.363636... - the block 36 repeats forever.",
    ],
    wrongFeedback:
      "Elevenths repeat a two-digit block: the block is 9 x numerator = 9 x 4 = 36. So 4/11 = 0.3636... - the whole block 36 repeats, not just the 6.",
  },
  {
    n: 5, type: "short",
    question: "Write 0.444... as a fraction.",
    answer: "4/9",
    hints: [
      "A one-digit repetend 4 - which family is built from single repeating digits?",
      "Ninths: a single repeating digit n means n/9.",
      "0.444... = 4/9. (Check: 4 / 9 = 0.444...)",
    ],
    wrongFeedback:
      "A single repeating digit names the ninths family: a repetend of n means n/9. The repeating digit here is 4, so 0.444... = 4/9 - and dividing back confirms it: 4 / 9 = 0.444...",
  },
  {
    n: 6, type: "short",
    question: "Write 1/6 as a repeating decimal. Be careful which digits repeat.",
    answer: "0.1666...", accept: ["0.16 repeating", "0.1666..."],
    hints: [
      "Divide 1 by 6, step by step, and track remainders: 1, then 4, then 4...",
      "The first digit (1) never comes back; the 6 repeats. Only what repeats goes under the bar.",
      "1/6 = 0.1666... - only the 6 repeats.",
    ],
    wrongFeedback:
      "Divide and track the remainders: 1 / 6 gives 0.1 with remainder 4, then remainder 4 again at every step after. So the digit 6 repeats forever but the leading 1 never comes back: 1/6 = 0.1666..., with only the 6 repeating.",
  },
  {
    n: 7, type: "short",
    question: "Two pizzas are shared equally among 3 friends. How much pizza does each friend get? Give the answer as a fraction, then as a repeating decimal.",
    answer: "2/3 of a pizza = 0.666...", accept: ["2/3 = 0.666...", "2/3 = 0.6 repeating"],
    hints: [
      "Amount shared / number sharing - what fraction is that?",
      "2 / 3, or scale to ninths: 2/3 = 6/9.",
      "2/3 = 6/9 = 0.666... - the 6 repeats forever.",
    ],
    wrongFeedback:
      "This item asks for BOTH forms, and either one alone is only half the answer: the fraction is amount shared / number sharing = 2/3, and as a decimal 2/3 = 6/9 = 0.666...",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia writes: \"1/6 = 0.16, and the decimal terminates, because the digits stop at 6.\" Find Nia's mistake and write 1/6 correctly.",
    answer: "0.1666... - it repeats, it does not terminate", accept: ["The digits do not stop - they repeat. Dividing 1 by 6 leaves remainder 4 at every step after the first, so the quotient is 0.1666... forever: 1/6 is a repeating decimal. 0.16 is only a rounded approximation (0.16 = 4/25, not 1/6).", "0.1666..."],
    hints: [
      "Keep dividing 1.0000 by 6 one more step than Nia did. What digit comes next, and what is the remainder?",
      "The remainder is 4 again - the same situation as before, so the same digit 6 must come out again, forever.",
      "A remainder that repeats means the digit repeats: 0.1666..., with only the 6 repeating. Termination needs remainder 0 (L5), which never happens here.",
    ],
    wrongFeedback:
      "The bar covers EXACTLY the block that repeats - no more, no less. In 0.1666... the 1 happens once; only the 6 repeats. And 0.16 is close to 1/6 but not equal to it - 0.16 is exactly 4/25. A repeating decimal is exact only when you write the repetition (or the fraction).",
  },
  {
    n: 9, type: "short",
    question: "Which is greater, 0.333... or 0.3? Explain with the number line.",
    answer: "0.333...", accept: ["0.333... is greater - it continues past 0.300, so it lands slightly to the right of 0.3 on the number line"],
    hints: [
      "Write both numbers to four decimal places.",
      "0.3000 vs 0.3333 - compare digit by digit from the tenths place.",
      "Tenths equal (3), hundredths: 0 vs 3 - 0.333... wins from there and keeps going.",
    ],
    wrongFeedback:
      "Line them up to four decimal places: 0.3000 against 0.3333. The tenths digits match, but from the hundredths place on, 0.333... carries extra 3s - on the number line it sits slightly to the RIGHT of 0.3, so 0.333... is greater.",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 1,
      step: 0.1,
      points: [
        {
          value: 0.3,
          label: "0.3"
        },
        {
          value: 0.333,
          label: "?",
          tone: "attention"
        }
      ],
      caption: "Both numbers plotted: 0.3, and the ? point where 0.333… lands. Write both to four places — 0.3000 against 0.3333 — and let the line confirm which sits further right."
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Write 8/11 as a repeating decimal.",
    answer: "0.7272...", accept: ["0.72 repeating", "0.727272..."],
    hints: [
      "Elevenths: what is 9 x 8?",
      "The repetend is the two-digit block 72.",
      "8/11 = 0.727272... - the block 72 repeats forever. (Check by division: 8.00 / 11 gives 0.72 with the remainders cycling.)",
    ],
    wrongFeedback:
      "Work out the repeating block first. Elevenths repeat a two-digit block: the block is 9 x the numerator. 9 x 8 = 72, so 8/11 = 0.7272...",
  },
];
