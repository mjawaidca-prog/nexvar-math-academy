// Lesson BCG3U02 L1 - BC Grade 3 "measurement, using standard units" (capacity)
import type { PracticeItem } from "../u04";
import type { BCG3U02LessonData } from "./index";

export const BCG3U02L1_GOAL =
  "I can measure capacity in millilitres (mL) and litres (L), and switch between them using 1 L = 1,000 mL.";

export const BCG3U02L1_VOCAB = [
  { term: "Capacity", def: "how much liquid a container can hold." },
  { term: "Millilitre (mL)", def: "a small unit of capacity. A teaspoon holds about 5 mL." },
  { term: "Litre (L)", def: "a larger unit of capacity. 1 L = 1,000 mL. A big water bottle holds about 1 L." },
];

export const BCG3U02L1_TEACHING: BCG3U02LessonData["teaching"] = {
  workedExample:
    "How many millilitres are in 3 L? Step 1 (the key fact): 1 L = 1,000 mL. Step 2 (multiply): 3 L = 3 x 1,000 mL = 3,000 mL. Step 3 (check the size): a litre is much bigger than a millilitre, so the number of millilitres must be much bigger than the number of litres. 3,000 is bigger than 3 — good. Going the other way (mL to L) the number gets smaller: 2,000 mL = 2 L.",
  selfExplanation: {
    prompt: "Why does 3 L become 3,000 mL and not 300 mL?",
    choices: [
      "Because litres are round numbers",
      "Because each litre holds 1,000 mL, and 3 x 1,000 = 3,000",
      "Because you always add three zeros",
    ],
    answer: "Because each litre holds 1,000 mL, and 3 x 1,000 = 3,000",
  },
  paired: "How many millilitres are in 5 L? -> 5 x 1,000 = 5,000 mL",
  faded: "\"4 L = 4 x 1,000 mL = ___ mL\" -> 4,000 mL",
};

export const BCG3U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many millilitres are in 2 L?",
    answer: "2,000 mL", accept: ["2000 mL", "2000", "2,000"],
    hints: [
      "Use the key fact: 1 L = how many mL?",
      "Multiply the litres by 1,000.",
      "2 x 1,000 = 2,000 mL.",
    ],
    wrongFeedback: "Each litre is 1,000 mL, so 2 L is 2 x 1,000 = 2,000 mL — the millilitre number must be much bigger than the litre number.",
  },
  {
    n: 2, type: "short",
    question: "A jug holds 1 L. A cup holds 250 mL. How many full cups fill the jug?",
    answer: "4 cups", accept: ["4"],
    hints: [
      "First write the jug's capacity in mL.",
      "The jug holds 1,000 mL. Count by 250s: 250, 500, 750, ...",
      "1,000 / 250 = 4 cups.",
    ],
    wrongFeedback: "The jug holds 1,000 mL. Counting in 250s — 250, 500, 750, 1,000 — takes 4 cups to reach 1,000 mL.",
  },
  {
    n: 3, type: "mc",
    question: "Which container holds about 1 L?",
    choices: ["A juice box (200 mL)", "A teaspoon (5 mL)", "A large water bottle", "A bathtub (80 L)"], answer: "A large water bottle",
    hints: [
      "1 L = 1,000 mL. Which choice is close to 1,000 mL?",
      "The juice box and teaspoon are far below 1,000 mL; the bathtub is far above.",
      "A large water bottle holds about 1,000 mL = 1 L.",
    ],
    wrongFeedback: "Compare each choice with 1,000 mL. Only the large water bottle is about 1,000 mL; the others are hundreds of mL, a few mL, or tens of litres.",
  },
  {
    n: 4, type: "short",
    question: "Write 3 L 500 mL in millilitres only.",
    answer: "3,500 mL", accept: ["3500 mL", "3500"],
    hints: [
      "Change the litres part first: 3 L = ? mL.",
      "3 L = 3,000 mL. Now add the extra 500 mL.",
      "3,000 + 500 = 3,500 mL.",
    ],
    wrongFeedback: "Convert in parts: 3 L = 3,000 mL, then add the 500 mL that is already in millilitres: 3,000 + 500 = 3,500 mL.",
  },
  {
    n: 5, type: "short",
    question: "A pot holds 2 L of soup. You pour out 500 mL. How many millilitres of soup are left?",
    answer: "1,500 mL", accept: ["1500 mL", "1500"],
    hints: [
      "Write 2 L in millilitres first.",
      "2 L = 2,000 mL. Subtract the 500 mL poured out.",
      "2,000 - 500 = 1,500 mL.",
    ],
    wrongFeedback: "Both amounts must use the same unit before subtracting: 2 L = 2,000 mL, and 2,000 - 500 = 1,500 mL left.",
  },
  {
    n: 6, type: "short",
    question: "Which is more: 900 mL or 1 L?",
    answer: "1 L", accept: ["1 litre", "one litre"],
    hints: [
      "Change 1 L into millilitres so both use the same unit.",
      "1 L = 1,000 mL. Compare 900 and 1,000.",
      "1,000 mL > 900 mL, so 1 L is more.",
    ],
    wrongFeedback: "Compare in the same unit: 1 L is 1,000 mL, and 1,000 mL is more than 900 mL.",
  },
  {
    n: 7, type: "mc",
    question: "Which one is NOT a measure of capacity?",
    choices: ["750 mL", "2 L", "450 g", "1,000 mL"], answer: "450 g",
    hints: [
      "Capacity is measured in mL and L. Which unit measures something else?",
      "Grams (g) measure mass — how heavy something is, not how much liquid fits.",
      "450 g is a mass, not a capacity.",
    ],
    wrongFeedback: "mL and L measure capacity. Grams measure mass, so 450 g is the one that is not a capacity.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Jae says: \"1 L = 100 mL, so 4 L = 400 mL.\" Find Jae's mistake and give the correct number of millilitres in 4 L.",
    answer: "4,000 mL", accept: ["4000 mL", "4000", "1 L = 1,000 mL, not 100 mL, so 4 L = 4 x 1,000 = 4,000 mL"],
    hints: [
      "What is the true value of 1 L in mL?",
      "Jae used 100 instead of 1,000. Redo the multiplication with 1,000.",
      "4 x 1,000 = 4,000 mL.",
    ],
    wrongFeedback: "Jae's key fact was wrong: 1 L = 1,000 mL, not 100 mL. So 4 L = 4 x 1,000 = 4,000 mL.",
  },
  {
    n: 9, type: "short",
    question: "One bottle holds 500 mL. How many of these bottles make 3 L?",
    answer: "6 bottles", accept: ["6"],
    hints: [
      "Write 3 L in millilitres.",
      "3 L = 3,000 mL. Count by 500s up to 3,000.",
      "3,000 / 500 = 6 bottles.",
    ],
    wrongFeedback: "3 L is 3,000 mL. Counting in 500s — 500, 1,000, 1,500, 2,000, 2,500, 3,000 — takes 6 bottles.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) How many millilitres are in 5 L? (b) Write 2,500 mL using litres and millilitres.",
    answer: "(a) 5,000 mL (b) 2 L 500 mL", accept: ["5000 mL; 2 L 500 mL", "(a) 5000 (b) 2 L 500 mL"],
    hints: [
      "For (a), multiply by 1,000. For (b), each full 1,000 mL is one litre.",
      "(a) 5 x 1,000. (b) 2,500 mL holds two full thousands, with some left over.",
      "(a) 5,000 mL. (b) 2 L and 500 mL left over.",
    ],
    wrongFeedback: "Part (a): 5 x 1,000 = 5,000 mL. Part (b): 2,500 mL = 2 full litres (2,000 mL) plus 500 mL, so 2 L 500 mL.",
  },
];
