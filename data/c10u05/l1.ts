// Lesson C10U05 L1 - transcribed from curriculum/content/C10U05-exponents.md
import type { PracticeItem } from "../u04";

export const C10U05L1_GOAL =
  "I can multiply and divide powers that share a base by adding and subtracting exponents, I can show why the laws work using expanded form, and I can state why the base cannot be 0 in the quotient law.";

export const C10U05L1_VOCAB = [
  { term: "Base", def: "the number or variable being repeatedly multiplied (the 3 in 3^5). In expanded form, it is the factor you see over and over." },
  { term: "Exponent", def: "the small number that counts how many factors of the base are multiplied (the 5 in 3^5). In expanded form, it is a count, nothing more." },
  { term: "Power", def: "the whole expression base^exponent, and also its value (3^5 is a power; 243 is its value)." },
  { term: "Expanded form", def: "a power written out as repeated multiplication: 3^5 = 3*3*3*3*3. Expanded form is the courtroom where every exponent law in this unit is proved." },
];

export const C10U05L1_TEACHING = {
  workedExample:
    "Simplify 2^3 * 2^2, and evaluate. Step 1: Expand both powers. 2^3 = 2*2*2 (three factors) and 2^2 = 2*2 (two factors). Step 2: Put them side by side: 2*2*2 * 2*2. Nothing has been multiplied together yet - it is one long string of factors of 2. Step 3: Count the factors: 3 + 2 = 5 factors. So 2^3 * 2^2 = 2^5, and 2^5 = 32. Check by values: 2^3 = 8 and 2^2 = 4, and 8 * 4 = 32. The law, stated: to multiply powers with the same base, keep the base and add the exponents - a^m * a^n = a^(m+n). The exponent is a factor count, and multiplying two strings of factors just joins the counts. Warning, said plainly: the law needs the same base. In 2^3 * 3^2 the factors are 2s and 3s; there is no single count to add, and no shortcut exists.",
  selfExplanation: {
    prompt: "Why is 2^3 * 2^2 equal to 2^5 and not 2^6?",
    choices: [
      "The exponent counts factors: 3 factors of 2 joined with 2 more factors gives 5 factors in total - counts add",
      "When you multiply powers, you multiply the exponents",
      "Because joining factors means the counts are multiplied together",
    ],
    answer: "The exponent counts factors: 3 factors of 2 joined with 2 more factors gives 5 factors in total - counts add",
  },
  paired: "Simplify x^4 * x^3 -> x^7 (four factors of x joined with three more: 4 + 3 = 7 factors)",
  faded:
    "\"5^2 * 5^3: the first power has 2 factors of 5, the second has ___ factors, so in total there are ___ factors and the product is 5^___\" -> 3; 5; 5",
};

export const C10U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Express 4^6 in expanded form, then give its value.",
    answer: "4*4*4*4*4*4 = 4096", accept: ["4096", "4*4*4*4*4*4 = 4,096"],
    hints: [
      "What does the exponent 6 count?",
      "Expanded form is the base written as a factor, once per count: start 4*4*4*... and keep going until you have written it 6 times.",
      "Now multiply in pairs: 4*4 = 16, 16*4 = 64, 64*4 = 256, 256*4 = 1024, and 1024*4 is the last step left.",
    ],
    wrongFeedback: "If your expansion has five 4s, the count slipped - the exponent is the count of factors, and it says 6.",
  },
  {
    n: 2, type: "short",
    question: "Simplify y^3 * y^5. Leave the answer as a single power.",
    answer: "y^8",
    hints: [
      "Do the two powers share a base?",
      "Picture the expanded form: y*y*y beside y*y*y*y*y - one string of factors of y.",
      "Count the whole string: 3 + 5 factors, so the exponent is one addition away.",
    ],
    wrongFeedback: "If you wrote y^15, you multiplied the exponents. Multiplying exponents belongs to a different law (L2); here the factors are being joined, so the counts add.",
  },
  {
    n: 3, type: "short",
    question: "Simplify (1/2)^2 * (1/2)^3 and give the value as a fraction.",
    answer: "(1/2)^5 = 1/32", accept: ["1/32"],
    hints: [
      "The base here is a fraction - does the product law still apply? (It applies to any base, as long as it is the same base.)",
      "Expand mentally: two factors of 1/2 joined with three more factors of 1/2.",
      "The exponent is 2 + 3, and (1/2) raised to that power is 1 over 2 raised to the same power - one step left.",
    ],
    wrongFeedback: "If you got (1/2)^6, the exponents were multiplied. If you got 1/10, the bases were multiplied as well - the base never changes in this law.",
  },
  {
    n: 4, type: "short",
    question: "Simplify 6^7 / 6^4, then evaluate.",
    answer: "6^3 = 216", accept: ["216"],
    hints: [
      "Division of powers with one base - which law, and what happens to the exponents?",
      "Expand-and-cancel: seven factors of 6 on top, four cancel.",
      "Three factors survive: 6^3, and 6*6*6 is the last step.",
    ],
    wrongFeedback: "If you divided 7 by 4 or subtracted the bases, go back to the factors: exponents count factors, and dividing powers removes factors.",
  },
  {
    n: 5, type: "short",
    question: "A backup drive holds 2^4 folders. Each folder holds 2^6 photos. How many photos does the drive hold in all? Give the answer as a single power and as a number.",
    answer: "2^10 = 1024 photos", accept: ["1024", "1024 photos", "2^10 = 1,024 photos"],
    hints: [
      "\"Each folder holds...\" - which operation combines the folders with the photos per folder?",
      "Total = (number of folders) * (photos per folder) = 2^4 * 2^6, one base, so the product law applies.",
      "The exponents add: 2^(4+6), and 2^10 is a power of 2 you can build by doubling: 2^5 = 32, 2^10 = 32 * 32.",
    ],
    wrongFeedback: "If you added 16 + 64 = 80, you evaluated first and lost the structure - the counts (exponents) are what add, because the factors join.",
  },
  {
    n: 6, type: "short",
    question: "A rope is 3^8 mm long. It is cut into pieces that are each 3^3 mm long. How many pieces are cut? Give the answer as a single power and as a number.",
    answer: "3^5 = 243 pieces", accept: ["243", "243 pieces"],
    hints: [
      "\"How many pieces of length 3^3 fit into 3^8?\" - which operation answers a 'how many fit' question?",
      "Pieces = 3^8 / 3^3, a quotient of powers with the same base.",
      "Subtract the exponents: eight factors, three cancelled, five survive - and 3^5 = 3*3*3*3*3 is the last multiplication chain.",
    ],
    wrongFeedback: "If you got 3^11, you added - that is the product law. Cutting is dividing, and dividing powers cancels factors.",
  },
  {
    n: 7, type: "mc",
    question: "Which expression is equal to 5^2 * 5^4?",
    choices: ["5^8", "5^6", "25^6", "5^-2"], answer: "5^6",
    hints: [
      "Before looking at the options: what single power does the product law give?",
      "Expand briefly: two factors of 5 joined with four more.",
      "The joined string has 6 factors - match that to an option.",
    ],
    wrongFeedback: "A multiplied the counts; C changed the base itself; D subtracted the counts. Joining factors means the counts add.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Priya simplifies x^5 * x^2 and writes x^10. Identify her error and write the correct simplification.",
    answer: "x^7",
    accept: ["Priya multiplied the exponents (5 * 2 = 10). Multiplying powers with the same base joins the factors, so the exponents add: x^5 * x^2 = x^7.", "She multiplied the exponents; the correct simplification is x^7"],
    hints: [
      "Test her answer in expanded form: how many factors of x does x^10 claim there are?",
      "Expand the original: five factors of x beside two factors of x - count what is actually there.",
      "The true count is 5 + 2 - write the corrected power.",
    ],
    wrongFeedback: "Ten factors were never there. Expanded form is the referee: count the factors the original expression actually has.",
  },
  {
    n: 9, type: "short",
    question: "Can 4^2 + 4^3 be written as a single power using an exponent law? Explain, and give the total value.",
    answer: "No. The laws govern products and quotients of powers, not sums; a sum of powers must be evaluated as it stands: 4^2 + 4^3 = 16 + 64 = 80.",
    accept: ["No - the total value is 80", "No, 80"],
    hints: [
      "Which operation joins the two powers here - and is it one the laws cover?",
      "The laws cover multiplication and division of powers. A + has no exponent law; each power must be evaluated on its own.",
      "Evaluate each: 4^2 = 16 and 4^3 = 64 - one addition remains.",
    ],
    wrongFeedback: "If you wrote 4^5, you used the product law on a sum. Same base is not enough - the operation between the powers must be multiplication.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Simplify (a^6 * a^2) / a^5, and state the restriction on a, with the reason for it.",
    answer: "a^3, with a != 0",
    accept: ["a^3 (a != 0)", "a^3 - the restriction is a != 0 because the simplification divides by a^5, and division by zero is undefined"],
    hints: [
      "Work inside the brackets first - which law lives there?",
      "The brackets give a^8; now a division of powers remains, and one law - and one restriction - comes with it.",
      "Subtract the exponents for the power; then ask: what value of a would have made the denominator zero at the cancelling step?",
    ],
    wrongFeedback: "The power is a^(8-5). The gate also needs the restriction: any simplification that divides by a power of a silently assumes a != 0 - say it, with the reason.",
  },
];
