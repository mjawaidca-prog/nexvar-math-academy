// Lesson C10U05 L5 - transcribed from curriculum/content/C10U05-exponents.md
import type { PracticeItem } from "../u04";

export const C10U05L5_GOAL =
  "I can read a^(m/n) in both of its radical dresses, choose the root-first route to keep numbers small, convert general rational exponents in both directions, and apply all five exponent laws when the exponents are simple fractions.";

export const C10U05L5_VOCAB = [
  { term: "Root-first route", def: "evaluating a^(m/n) by taking the root (denominator) before the power (numerator): it shrinks the base early, keeping every number hand-sized. The professional's default in a no-technology unit." },
  { term: "Power-first route", def: "the other dress: a^(m/n) = the nth root of (a^m). Always correct, often heavy: the base grows before the root shrinks it." },
  { term: "Simplest form", def: "this unit's canonical dress: positive exponents, power form unless a value or a radical is requested, exact values as whole numbers or single fractions." },
];

export const C10U05L5_TEACHING = {
  workedExample:
    "Evaluate 8^(2/3) - twice. First, read the exponent with L4's mapping, extended: the denominator (3) is the index - a cube root is involved; the numerator (2) is a power - something gets squared. Route 1 (root first): 8^(2/3) = (cube root of 8)^2 = 2^2 = 4. The base shrank from 8 to 2 before any squaring. Route 2 (power first): 8^(2/3) = cube root of (8^2) = cube root of 64 = 4. Same value - but the route passed through 64. Verdict, stated plainly: in a no-technology unit, take the root first whenever the root is exact. The dresses are equal (both are the same number, by the laws); the workloads are not.",
  selfExplanation: {
    prompt: "For 27^(2/3), why is the root-first route easier even though both routes are correct?",
    choices: [
      "Root first shrinks the base (27 -> 3) before the squaring (3^2 = 9); power first inflates it (27^2 = 729) and then demands the cube root of 729",
      "The power-first route is actually a different, wrong value",
    ],
    answer: "Root first shrinks the base (27 -> 3) before the squaring (3^2 = 9); power first inflates it (27^2 = 729) and then demands the cube root of 729",
  },
  paired: "Evaluate 16^(3/4) -> 8 (root first: fourth root of 16 = 2; then 2^3 = 8)",
  faded:
    "\"32^(2/5) by the root-first route: the fifth root of 32 is ___; then raise it to the 2nd power: ___^2 = ___\" -> 2; 2; 4",
};

export const C10U05L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Evaluate 9^(3/2).",
    answer: "27",
    hints: [
      "Read the exponent in parts: which number is the root, which is the power?",
      "Root first, per the unit's working rule: the square root of 9 is a small number you know.",
      "Cube that small number - one multiplication chain remains.",
    ],
    wrongFeedback: "If you computed 9 * 3 / 2 or the square root of 9^3 and stalled at the square root of 729, the routes were mixed up: denominator = root (taken first), numerator = power.",
  },
  {
    n: 2, type: "short",
    question: "Evaluate 32^(3/5).",
    answer: "8",
    hints: [
      "Denominator 5 - which root, and of which perfect power is 32 the result?",
      "2^5 = 32, so the root step gives 2 - the base has already shrunk.",
      "Raise the shrunken base to the numerator's power: 2^3 is the last step.",
    ],
    wrongFeedback: "If you squared and cubed your way to 32^3 = 32768 and stopped, the power-first route swallowed the problem - root first, always, when the root is exact.",
  },
  {
    n: 3, type: "short",
    question: "Express the fifth root of (6^3) as a single power.",
    answer: "6^(3/5)",
    hints: [
      "Two numbers to place: the index and the power inside. Which becomes the denominator?",
      "Denominator = index (5); numerator = the power the radicand already carries (3).",
      "Assemble the fraction as the exponent of the original base 6.",
    ],
    wrongFeedback: "If you wrote 6^(5/3), the two numbers swapped jobs. In the exponent's fraction, the root is downstairs - denominator = index.",
  },
  {
    n: 4, type: "short",
    question: "Express 7^(5/2) as a radical, in the (root of a)^power dress.",
    answer: "(the square root of 7)^5", accept: ["(sqrt(7))^5", "the square root of 7, all to the fifth"],
    hints: [
      "Start from the denominator: which root does 7 undergo?",
      "Canonical dress: root first, then power - (the square root of 7) raised to the numerator.",
      "Write it with the brackets holding the square root of 7 and the 5 outside.",
    ],
    wrongFeedback: "If you wrote the fifth root of 7^2 or the square root of 7, squared, the numerator and denominator changed places. Say it in words before writing: 'the square root of 7, all to the fifth.'",
  },
  {
    n: 5, type: "short",
    question: "A cube has edge length 4^(1/2) cm. Find its volume, giving the exact value.",
    answer: "8 cm^3",
    hints: [
      "Which formula turns an edge into a volume - and what does it do to the expression 4^(1/2)?",
      "The volume is (4^(1/2))^3, a power of a power: multiply the exponents to a single rational exponent.",
      "That exponent is 3/2; evaluate it root-first: the square root of 4 = 2, and 2^3 is the last step.",
    ],
    wrongFeedback: "If you answered 4^(1/6) or 64, the exponents were added or the edge was cubed as 4^3 without its own exponent: the whole edge - power and all - is what gets cubed.",
  },
  {
    n: 6, type: "short",
    question: "Three samples have masses 8^(2/3) g, 9^(1/2) g, and 2^2 g. Order the samples from least mass to greatest mass.",
    answer: "9^(1/2) g (3 g) first, then 8^(2/3) g and 2^2 g tied (4 g each)",
    accept: ["9^(1/2), then 8^(2/3) and 2^2 tied", "3 g, then 4 g and 4 g tied"],
    hints: [
      "Ordering dressed numbers is guessing - what must happen to each mass first?",
      "Evaluate each by the root-first route: 8^(2/3) passes through the cube root of 8; 9^(1/2) is a plain square root.",
      "With values 4, 3, 4 on the table, the ordering - including the tie - is one comparison away.",
    ],
    wrongFeedback: "If you ranked 8^(2/3) as the smallest 'because 2/3 is a small exponent,' the dressed values deceived you: evaluate first, order second. And two of them are equal - a tie is a legitimate result.",
  },
  {
    n: 7, type: "mc",
    question: "Which expression is equal to x^(2/3)?",
    choices: ["(cube root of x)^2", "(square root of x)^3", "x^6", "x"], answer: "(cube root of x)^2",
    hints: [
      "Say x^(2/3) in words: which root, then which power?",
      "The denominator 3 makes it a cube root; the numerator 2 then squares the result.",
      "Find the option that cube-roots first and squares second - the others each scramble one job.",
    ],
    wrongFeedback: "B is the mirror image x^(3/2); the fraction's denominator is always the root. If an option tempts you, translate it back into an exponent and compare fractions.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Liam simplifies 4^(1/2) * 4^(1/2) and writes 4^(1/4), explaining: \"When you multiply powers you multiply the exponents - and here the exponents are fractions, so 1/2 * 1/2 = 1/4.\" Identify his error and give the correct simplification and value, with a check that does not use the laws.",
    answer: "The product law adds exponents - for rational exponents exactly as for integral ones; Liam imported the power-of-a-power move. Correct: 4^(1/2) * 4^(1/2) = 4^(1/2 + 1/2) = 4^1 = 4. Check without the laws: 4^(1/2) = 2 (the square root of 4), and 2 * 2 = 4.",
    accept: ["4^(1/2) * 4^(1/2) = 4", "He multiplied the exponents instead of adding; the correct value is 4"],
    hints: [
      "Before judging the law, evaluate the pieces: what is 4^(1/2) as a plain number?",
      "Each factor is 2, so the true product is 4 - now ask which exponent on base 4 gives 4, and whether 1/4 does.",
      "The exponent that works is 1/2 + 1/2. State the law Liam should have used, and finish the dressed answer.",
    ],
    wrongFeedback: "Liam's rule would also say 4^1 * 4^1 = 4^1 - test a 'law' on whole numbers before trusting it on fractions. The product law adds; it has never multiplied.",
  },
  {
    n: 9, type: "short",
    question: "Simplify (x^(2/3))^3. Leave the answer as a single power.",
    answer: "x^2",
    hints: [
      "Which law governs a power raised to a power - and does it care that the inner exponent is a fraction?",
      "Multiply the exponents: (2/3) * 3 - the 3 in the numerator's future cancels the denominator 3.",
      "The product is a whole number: write the finished power.",
    ],
    wrongFeedback: "If you wrote x^(2/9) or x^(5/3), a denominator wandered or the counts were added. Stacked powers multiply their exponents - that was true in L2 and stays true here.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Evaluate (8^(2/3))^2 / 8^(1/3), showing the law used at each step.",
    answer: "8",
    accept: ["(8^(2/3))^2 = 8^(4/3); 8^(4/3) / 8^(1/3) = 8^1 = 8"],
    hints: [
      "Two operations are waiting: a squaring of a power, and a division. Which is structurally first?",
      "Settle the brackets: (8^(2/3))^2 is one power raised to another - its exponent is 2/3 * 2. You should hold 8^(4/3) / 8^(1/3).",
      "One quotient law remains: subtract the exponents 4/3 - 1/3 and evaluate the single power that survives.",
    ],
    wrongFeedback: "Division of powers subtracts exponents, in every lesson of this unit. The by-values check (8^(2/3) = 4, 4^2 = 16, 8^(1/3) = 2, and 16 / 2 = 8) confirms 8.",
  },
];
