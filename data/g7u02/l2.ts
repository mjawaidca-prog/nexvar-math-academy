// Lesson G7U02 L2 - transcribed from curriculum/content/G7U02-L2-multiplying-decimals.md
import type { PracticeItem } from "../u04";

export const G7U02L2_GOAL =
  "I can multiply decimals by whole numbers and by 1- or 2-digit decimals, placing the decimal point by counting decimal places - and I can use estimation to prove my point is in the right place.";

export const G7U02L2_VOCAB = [
  { term: "Factor", def: "a number being multiplied: in 3.4 x 6, the factors are 3.4 and 6." },
  { term: "Product", def: "the result of a multiplication." },
  { term: "Decimal places", def: "the number of digits after the decimal point: 2.35 has 2 decimal places; 0.7 has 1." },
  { term: "Estimate", def: "a rough calculation with rounded numbers (from L1), the referee for decimal-point placement." },
];

export const G7U02L2_TEACHING = {
  workedExample:
    "3.4 x 6. Step 1 (estimate): 3.4 is about 3, so the product is near 3 x 6 = 18 - the answer is a two-digit-ish number, NOT 2.04 or 204. Step 2 (ignore the point, multiply): 34 x 6 = 204. Step 3 (place the point): 3.4 has 1 decimal place, so the product has 1 decimal place: 20.4. Step 4: Estimate said about 18-20. 20.4 checks out. (The other candidates, 2.04 and 204, fail the estimate - that is what the estimate is FOR.) Say it plainly: multiply as whole numbers, then let the total count of decimal places tell you where the point lands - and let the estimate referee.",
  selfExplanation: {
    prompt: "In 3.4 x 6, the product has exactly 1 decimal place because...",
    choices: [
      "The only decimal factor, 3.4, has 1 decimal place, and decimal places carry into the product",
      "The answer just looks better that way",
    ],
    answer: "The only decimal factor, 3.4, has 1 decimal place, and decimal places carry into the product",
  },
  paired: "12.6 x 3 -> 126 x 3 = 378, 1 decimal place -> 37.8",
  faded:
    "\"4.25 x 8: 425 x 8 = 3,400; decimal places = 2, so the product is ___\" -> 34.00 (= 34)",
};

export const G7U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "3.4 x 6 = ___",
    answer: "20.4",
    hints: [
      "Estimate first - near 2, 20 or 200?",
      "Multiply as whole numbers: 34 x 6 = 204. Now count 3.4's decimal places.",
      "1 decimal place -> 20.4, matching the estimate of about 18-20.",
    ],
  },
  {
    n: 2, type: "short",
    question: "0.7 x 0.8 = ___",
    answer: "0.56",
    hints: [
      "Both factors are less than 1 - what does that tell you about the product's size?",
      "On the hundred grid the overlap is 7 x 8 = 56 hundredths cells.",
      "7 x 8 = 56 with 1 + 1 = 2 decimal places -> 0.56.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "2.5 x 4 =",
    choices: ["1.0", "10", "100", "6.5"], answer: "10",
    hints: [
      "Estimate: 2.5 x 4 is about 2 x 4 to 3 x 4 - between 8 and 12. Which options survive?",
      "25 x 4 = 100, with 1 decimal place to place.",
      "100 with 1 decimal place = 10.0 = 10. Only that option also matches the estimate.",
    ],
  },
  {
    n: 4, type: "short",
    question: "12.6 x 3 = ___",
    answer: "37.8",
    hints: [
      "Estimate: 13 x 3 is about 39 - your answer should be just under.",
      "126 x 3 = 378; count the decimal places in 12.6.",
      "1 decimal place -> 37.8.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Seven identical bags of rice each weigh 2.35 kg. What is the total mass?",
    answer: "16.45 kg", accept: ["16.45"],
    hints: [
      "Seven copies of the same mass - which operation?",
      "235 x 7 = 1,645; the factor 2.35 has 2 decimal places.",
      "16.45 kg. Estimate: 2 x 7 = 14 to 2.5 x 7 = 17.5 - checks out.",
    ],
  },
  {
    n: 6, type: "short",
    question: "4.25 x 8 = ___",
    answer: "34", accept: ["34.00", "34.0"],
    hints: [
      "Estimate: 4 x 8 = 32, so expect a little above 32.",
      "425 x 8 = 3,400; count decimal places (2).",
      "34.00 = 34.",
    ],
  },
  {
    n: 7, type: "short",
    question: "6.3 x 2.4 = ___",
    answer: "15.12",
    hints: [
      "Both factors have decimals - how many decimal places will the product have?",
      "63 x 24: 63 x 20 = 1,260, 63 x 4 = 252, total 1,512.",
      "Places: 1 + 1 = 2 -> 15.12. Estimate: 6 x 2.5 = 15 - checks out.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo computes 1.2 x 0.3 = 3.6. He says: \"12 x 3 = 36, and I put one decimal place because 1.2 has one.\" Find Leo's mistake and give the correct product.",
    answer: "0.36", accept: ["Leo counted only ONE factor's decimal places. BOTH factors contribute: 1.2 has 1 place and 0.3 has 1 place, so the product needs 2 decimal places: 12 x 3 = 36 -> 0.36. His estimate should have caught it: 1.2 x 0.3 is a part of 1.2, so it must be SMALLER than 1.2 - 3.6 is bigger.", "12 x 3 = 36 with 2 decimal places = 0.36"],
    hints: [
      "Before any rule: 1.2 x 0.3 - bigger or smaller than 1.2? What went wrong just from that?",
      "Count decimal places in BOTH factors and add the counts.",
      "1 + 1 = 2 places: 36 -> 0.36.",
    ],
    wrongFeedback:
      "Both factors donate their decimal places. 1.2 x 0.3 has 1 + 1 = 2 places in the product: 0.36. And check with size: multiplying by 0.3 takes a part of 1.2, so the answer must be smaller than 1.2.",
  },
  {
    n: 9, type: "short",
    question: "Fabric costs $8.40 per metre. How much do 5.5 metres cost?",
    answer: "$46.20", accept: ["46.20", "46.2", "$46.2"],
    hints: [
      "Cost = price per metre x metres. Estimate: about 8 x 5.5 = 44 to 9 x 5.5 is about 50.",
      "84 x 55 = 4,620 - or split it: 8.4 x 5 = 42 and 8.4 x 0.5 = 4.2.",
      "Places: 8.4 (1 place) x 5.5 (1 place) = 2 places -> 46.20. The split method agrees: 42 + 4.2 = 46.2.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "0.45 x 60 = ___",
    answer: "27", accept: ["27.00", "27.0"],
    hints: [
      "Estimate: about half of 60 - so near 30, not 2.7 or 270.",
      "45 x 60 = 2,700; the factor 0.45 has 2 decimal places.",
      "2,700 with 2 decimal places -> 27.00 = 27 (also: 45 x 60 hundredths = 2,700 hundredths = 27).",
    ],
  },
];
