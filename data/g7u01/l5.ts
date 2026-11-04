// Lesson G7U01 L5 - transcribed from curriculum/content/G7U01-L5-terminating-decimals-and-fractions.md
import type { PracticeItem } from "../u04";

export const G7U01L5_GOAL =
  "I can convert a fraction to a terminating decimal and a terminating decimal back to a fraction in lowest terms - and I can predict from the denominator whether a fraction's decimal will terminate.";

export const G7U01L5_VOCAB = [
  { term: "Terminating decimal", def: "a decimal that ends: 0.75 and 0.375 terminate; they do not go on forever." },
  { term: "Numerator", def: "the number above the line in a fraction: in 3/4 it is 3 (counts the parts taken)." },
  { term: "Denominator", def: "the number below the line: in 3/4 it is 4 (names the size of the parts)." },
  { term: "Lowest terms", def: "a fraction whose numerator and denominator share no factor except 1: 9/20 is in lowest terms; 45/100 is not." },
];

export const G7U01L5_TEACHING = {
  workedExample:
    "Write 3/4 as a decimal - two ways. Step 1 (equivalent-fraction way): quarters can become hundredths. 4 x 25 = 100, so 3/4 = 75/100 = 0.75. Step 2 (division way): a fraction IS a division: 3 / 4. 4 goes into 3.00 exactly 0.75 times - the division finishes, with nothing left over. Step 3: On the equivalence bar, 3 of 4 equal parts and 75 of 100 equal parts shade the same length; on the number line both land on the same point, 0.75. Say it plainly: a decimal is just a fraction whose denominator is a power of 10. If you can scale the denominator to 10, 100 or 1,000, the decimal terminates.",
  selfExplanation: {
    prompt: "3/4 = 0.75 works because...",
    choices: [
      "75 is 3 x 25 and 100 is 4 x 25 - scaling both parts of the fraction by 25 keeps its value",
      "4 and 75 are both odd numbers",
    ],
    answer: "75 is 3 x 25 and 100 is 4 x 25 - scaling both parts of the fraction by 25 keeps its value",
  },
  paired: "Write 2/5 as a decimal. -> 2/5 = 4/10 = 0.4",
  faded:
    "\"7/20: 20 x 5 = 100, so 7/20 = ___/100 = ___\" -> 35; 0.35",
};

export const G7U01L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 3/4 as a decimal.",
    answer: "0.75",
    hints: [
      "Can quarters be scaled to hundredths? What multiplier does 4 need?",
      "On the equivalence bar: 4 x 25 = 100, so scale the numerator by 25 as well.",
      "3/4 = 75/100 = 0.75.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Write 2/5 as a decimal.",
    answer: "0.4", accept: ["0.40"],
    hints: [
      "Fifths to tenths is the shortest hop - what multiplier?",
      "5 x 2 = 10; scale the numerator by the same 2.",
      "2/5 = 4/10 = 0.4.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "7/20 =",
    choices: ["0.07", "0.35", "0.7", "3.5"], answer: "0.35",
    hints: [
      "Get the denominator to 100 first - what is 20 x 5?",
      "7/20 = 35/100 on the bar. Now read 35/100 as a decimal - careful with the place value.",
      "35/100 = 0.35. (0.07 is 7/100; 0.7 is 7/10.)",
    ],
  },
  {
    n: 4, type: "short",
    question: "Write 0.6 as a fraction in lowest terms.",
    answer: "3/5",
    hints: [
      "What place is the 6 in? Say the decimal as a fraction out loud.",
      "0.6 = 6/10. Now simplify: both parts share a factor.",
      "6/10, dividing both parts by 2, gives 3/5.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Write 0.125 as a fraction in lowest terms.",
    answer: "1/8",
    hints: [
      "How many decimal places - so the denominator is 10, 100 or 1,000?",
      "0.125 = 125/1000. 125 divides both parts: 125 / 125 and 1000 / 125.",
      "125/1000 = 1/8.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A hiking trail sign reads \"3/8 km to the falls.\" A GPS app shows distances in decimals. What should the app show, in kilometres?",
    answer: "0.375 km", accept: ["0.375"],
    hints: [
      "Convert the fraction: can eighths reach thousandths? 8 x 125 = 1,000.",
      "Scale the numerator by 125 as well: 3 x 125 = 375.",
      "3/8 = 375/1000 = 0.375 km.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Write 11/25 as a decimal.",
    answer: "0.44",
    hints: [
      "25 x 4 = 100 - use that.",
      "Scale: 11 x 4 = 44 over 100.",
      "11/25 = 44/100 = 0.44.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jae writes: \"0.45 = 45/10, because there are 45 of them and the first place after the decimal point is tenths.\" Find Jae's mistake and write 0.45 correctly as a fraction in lowest terms.",
    answer: "9/20", accept: ["Jae used the wrong place value. The LAST digit of 0.45 sits in the hundredths place, so 0.45 = 45/100, which simplifies to 9/20 - not 45/10 (45/10 is 4.5, ten times too big).", "0.45 = 45/100 = 9/20"],
    hints: [
      "Read 0.45 out loud in place-value words. Which word do you say last?",
      "\"Forty-five hundredths\" - the denominator matches the last place named: hundredths -> 100.",
      "0.45 = 45/100 = 9/20. Jae's 45/10 would be \"forty-five tenths\" = 4.5.",
    ],
    wrongFeedback:
      "The denominator comes from the LAST place value, not the first. 0.45 is forty-five hundredths - read the whole decimal out loud and the denominator is the place you name last.",
  },
  {
    n: 9, type: "short",
    question: "Which one terminates - 5/8 or 5/6? Answer with the terminating one's decimal value.",
    answer: "5/8: 0.625", accept: ["5/8 terminates: 0.625", "0.625"],
    hints: [
      "Factor both denominators. Look for any factor that is not 2 or 5.",
      "8 = 2 x 2 x 2 (clean). 6 = 2 x 3 (the 3 blocks it).",
      "5/8 = 625/1000 = 0.625 terminates; 5/6 repeats.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Write 0.84 as a fraction in lowest terms.",
    answer: "21/25",
    hints: [
      "Name the last place value in 0.84, and write the fraction that reading gives you.",
      "0.84 = 84/100. Both parts share a factor of 4.",
      "84/100, dividing both parts by 4, gives 21/25 - and 21 and 25 share nothing, so it is in lowest terms.",
    ],
  },
];
