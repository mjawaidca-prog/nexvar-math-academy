// Lesson G4U04 L2 - transcribed from curriculum/content/G4U04-multiply-divide.md
import type { PracticeItem } from "../u04";

export const G4U04L2_GOAL =
  "I can multiply a 3-digit number by a 1-digit number with my own strategy - breaking the 3-digit number into hundreds, tens and ones, multiplying each part (partial products), and adding the parts. I can show my strategy with an area model.";

export const G4U04L2_VOCAB = [
  { term: "Break apart", def: "to split a number into its place-value parts: 214 splits into 200 + 10 + 4." },
  { term: "Partial product", def: "the product of one part: for 214 x 3, the partial products are 600, 30 and 12." },
  { term: "Area model", def: "a rectangle split into parts; each part's area is a partial product, and the whole area is the answer." },
];

export const G4U04L2_TEACHING = {
  workedExample:
    "214 x 3. Step 1 (break apart): 214 = 200 + 10 + 4. Step 2 (multiply each part by 3): 200 x 3 = 600; 10 x 3 = 30; 4 x 3 = 12. These three answers are the partial products. Step 3 (add the parts): 600 + 30 + 12 = 642. So 214 x 3 = 642. Picture it as an area model: a rectangle 214 long and 3 wide, cut into three strips of length 200, 10 and 4. The strips have areas 600, 30 and 12 - and the whole rectangle's area is their sum. The strategy works because multiplying is allowed to happen part by part: the 3 has to meet EVERY part of 214, not just the front digit.",
  selfExplanation: {
    prompt: "Why must the 3 multiply all three parts of 214?",
    choices: [
      "Because 214 IS 200 + 10 + 4 - skipping a part means multiplying a smaller number",
      "It is a rule with no reason",
    ],
    answer: "Because 214 IS 200 + 10 + 4 - skipping a part means multiplying a smaller number",
  },
  paired: "132 x 4 -> 100 x 4 = 400; 30 x 4 = 120; 2 x 4 = 8; 400 + 120 + 8 = 528.",
  faded:
    "\"253 x 2: 200 x 2 = 400; 50 x 2 = ___; 3 x 2 = 6; total = ___.\" -> 100; 506",
};

export const G4U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "123 x 3 = ___",
    answer: "369",
    hints: [
      "What are the three place-value parts of 123?",
      "Multiply each part by 3: 100 x 3, 20 x 3, 3 x 3.",
      "The parts are 300, 60, 9 - add them largest to smallest.",
    ],
    wrongFeedback:
      "Break 123 into 100 + 20 + 3 and multiply each part by 3: 300, 60, 9. If your total is 339, the tens part shrank (20 x 3 = 60, not 30).",
  },
  {
    n: 2, type: "short",
    question: "Use partial products: 342 x 2 = ___ (show the three parts)",
    answer: "684 (600 + 80 + 4)", accept: ["684"],
    hints: [
      "Break 342 apart first. Which part is in the tens place?",
      "Parts times 2: 600, 80, 4.",
      "Add: 600 + 80 = 680, then + 4. Write all three parts beside your answer.",
    ],
    wrongFeedback:
      "The parts are 300 x 2, 40 x 2, 2 x 2. If your total is 604, the tens part (40 x 2 = 80) was skipped entirely.",
  },
  {
    n: 3, type: "mc",
    question: "214 x 4 =",
    choices: ["846", "856", "816", "956"], answer: "856",
    hints: [
      "Compute the three partial products before looking at the choices.",
      "200 x 4 = 800; 10 x 4 = 40; 4 x 4 = 16.",
      "800 + 40 + 16 ends in a 6 - only one choice does.",
    ],
    wrongFeedback:
      "Partial products: 800, 40, 16. 846 drops part of the ones product (4 x 4 = 16, not 6). 816 misses the tens part entirely.",
  },
  {
    n: 4, type: "short",
    question: "A rectangle has length 231 and width 4. It is split into parts of 200, 30 and 1. What is the total area?",
    answer: "924 (800 + 120 + 4)", accept: ["924"],
    hints: [
      "In the area model, what is each strip's area? Length part x 4.",
      "Strips: 200 x 4 = 800, 30 x 4 = 120, 1 x 4 = 4.",
      "Total area = 800 + 120 + 4 - a number in the low 900s.",
    ],
    wrongFeedback:
      "Each strip's area is its length x 4. The 30 strip is 120, not 12 - watch the place value of the parts.",
  },
  {
    n: 5, type: "short",
    question: "Each shelf holds 112 books. A library has 4 shelves. How many books is that in total?",
    answer: "448 books", accept: ["448"],
    hints: [
      "4 shelves of 112 - is this 112 x 4? Break 112 apart.",
      "Parts: 100 x 4 = 400, 12 x 4 = 48.",
      "400 + 48 - the total sits between 400 and 500.",
    ],
    wrongFeedback:
      "112 x 4: parts are 400, 40, 8. Add them in order and check the total is bigger than 400 but less than 500.",
  },
  {
    n: 6, type: "short",
    question: "407 x 2 = ___",
    answer: "814",
    hints: [
      "407 has a zero in the tens place. What is that part worth when multiplied?",
      "Parts: 400 x 2 = 800, 0 x 2 = 0, 7 x 2 = 14.",
      "800 + 0 + 14 - the answer is just past 800, not 807 and not 800.",
    ],
    wrongFeedback:
      "407 breaks into 400 + 0 + 7. The middle part adds 0 - but the 7 still doubles to 14, and 800 + 14 is not 807.",
  },
  {
    n: 7, type: "short",
    question: "218 x 3 = ___",
    answer: "654",
    hints: [
      "Name the three parts of 218 out loud before computing.",
      "200 x 3 = 600, 10 x 3 = 30, 8 x 3 = 24.",
      "Add the parts: 600 + 30 = 630, then + 24 lands in the 650s.",
    ],
    wrongFeedback:
      "Parts: 600, 30, 24. If you got 624, the tens part (30) never got added - 600 + 24 is only two of the three parts.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia computes 324 x 3 like this: \"300 x 3 = 900, 24 x 3 = 62, so the total is 962.\" Find Mia's mistake and give the correct product.",
    answer: "972", accept: ["Mia's 24 x 3 is wrong: 24 x 3 = 72 (20 x 3 = 60, 4 x 3 = 12). Correct total: 900 + 72 = 972"],
    hints: [
      "Mia's splitting was fine. Which single partial product should you re-check?",
      "Rebuild 24 x 3 as (20 x 3) + (4 x 3).",
      "60 + 12 for that part - then add it to her correct 900.",
    ],
    wrongFeedback:
      "Her break-apart was fine - one partial product is not. Recompute 24 x 3 by splitting 24 into 20 + 4 yourself.",
  },
  {
    n: 9, type: "short",
    question: "A farmer packs 125 eggs in each crate. How many eggs are there in 6 crates?",
    answer: "750 eggs", accept: ["750"],
    hints: [
      "Break 125 into hundreds, tens, ones. Multiply each by 6.",
      "100 x 6 = 600, 20 x 6 = 120, 5 x 6 = 30.",
      "600 + 120 = 720, and there is still a third part to add - the total ends in 0, in the 700s.",
    ],
    wrongFeedback:
      "125 x 6: parts 600, 120, 30. If your answer is 720, the ones part (5 x 6 = 30) never got added.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "436 x 2 = ___ Show the three partial products.",
    answer: "872 (800 + 60 + 12)", accept: ["872"],
    hints: [
      "Show the parts - that is the whole question. 400 x 2, 30 x 2, 6 x 2.",
      "The parts are 800, 60, 12.",
      "Add in order: 800 + 60 = 860, + 12 finishes in the 870s.",
    ],
    wrongFeedback:
      "All three parts must appear: 400 x 2, 30 x 2, 6 x 2. A total of 812 means the tens part (60) was skipped; 860 means the ones part (12) was skipped.",
  },
];
