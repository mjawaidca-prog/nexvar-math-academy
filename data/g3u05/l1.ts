// Lesson G3U05 L1 - transcribed from curriculum/content/G3U05-multiply-divide-facts.md
import type { PracticeItem } from "../u04";

export const G3U05L1_GOAL =
  "I can multiply by breaking one number into parts, use compensation to turn a hard fact into a friendly one, and divide by partitioning the dividend into easy parts.";

export const G3U05L1_VOCAB = [
  { term: "Multiply in parts", def: "break one factor into parts, multiply each part, then add: 6 × 14 is 6 × 10 and 6 × 4." },
  { term: "Compensation", def: "change a number to a friendly one, multiply, then fix the change: 9 × 6 is 10 × 6, then take away the extra 6." },
  { term: "Partition the dividend", def: "split the number being divided into easy parts: 84 ÷ 4 is 80 ÷ 4 and 4 ÷ 4." },
];

export const G3U05L1_TEACHING = {
  workedExample:
    "6 × 14. Step 1 (break 14 into parts): 14 = 10 + 4. Step 2 (multiply each part by 6): 6 × 10 = 60; 6 × 4 = 24. Step 3 (add the parts): 60 + 24 = 84. So 6 × 14 = 84. Picture it: an array with 6 rows and 14 columns. A line after the 10th column makes two small arrays - one is 6 × 10, the other is 6 × 4. No dots were lost. The parts add back to the whole array.",
  selfExplanation: {
    prompt: "Why do we add 60 and 24?",
    choices: [
      "14 is 10 + 4, so both parts must be multiplied by 6, then put back together",
      "Adding is always the last step",
    ],
    answer: "14 is 10 + 4, so both parts must be multiplied by 6, then put back together",
  },
  paired: "7 × 12 -> 7 × 10 = 70; 7 × 2 = 14; 70 + 14 = 84",
  faded:
    "\"5 × 16: 5 × 10 = 50; 5 × 6 = ___; total = ___.\" -> 30; 80",
};

export const G3U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Multiply in parts: 6 × 15 = ___",
    answer: "90",
    hints: [
      "Which number is easier to break into parts, 6 or 15?",
      "15 = 10 + 5. Multiply 6 by each part: 6 × 10 and 6 × 5.",
      "The parts are 60 and 30 - now put them back together.",
    ],
    wrongFeedback:
      "Break 15 into 10 + 5: 6 × 10 = 60 and 6 × 5 = 30. Both parts count.",
  },
  {
    n: 2, type: "short",
    question: "Partition the dividend: 96 ÷ 4 = ___",
    answer: "24",
    hints: [
      "Can you split 96 into two parts that both divide by 4?",
      "Try 80 + 16: 80 ÷ 4 = 20 and 16 ÷ 4 = 4.",
      "Add the two small quotients: 20 + 4.",
    ],
    wrongFeedback:
      "Split 96 into 80 + 16. Both parts divide by 4: 20 and 4.",
  },
  {
    n: 3, type: "mc",
    question: "Use compensation. 9 × 7 = ___",
    choices: ["56", "63", "72", "81"], answer: "63",
    hints: [
      "Compensation starts with a friendly number. What is 10 × 7?",
      "10 groups of 7 is 70 - that is one group too many.",
      "Take one group of 7 away from 70.",
    ],
    wrongFeedback:
      "10 × 7 = 70, then take back one group of 7: 70 - 7 = 63. 56 is 8 × 7. 72 is 9 × 8.",
  },
  {
    n: 4, type: "short",
    question: "Multiply in parts: 4 × 19 = ___",
    answer: "76",
    hints: [
      "Break 19 into 10 and one more part. What is the other part?",
      "4 × 10 = 40 and 4 × 9 = 36.",
      "Add the two parts: 40 + 36.",
    ],
    wrongFeedback:
      "19 is 10 + 9: 4 × 10 = 40 and 4 × 9 = 36. Or use compensation: 4 × 20 - 4.",
  },
  {
    n: 5, type: "short",
    question: "A gardener plants 6 rows of tomato plants. Each row has 13 plants. How many plants are there?",
    answer: "78 plants", accept: ["78"],
    hints: [
      "Rows of equal size - is this adding or multiplying?",
      "6 × 13: break 13 into 10 + 3.",
      "6 × 10 = 60 and 6 × 3 = 18 - add them.",
    ],
    wrongFeedback:
      "Equal rows mean multiply: 6 × 13. Break 13 into 10 + 3: 60 + 18.",
  },
  {
    n: 6, type: "mc",
    question: "Partition to divide. 84 ÷ 6 = ___",
    choices: ["12", "13", "14", "16"], answer: "14",
    hints: [
      "Split 84 into a big part divisible by 6 and a small part divisible by 6.",
      "60 + 24 works: 60 ÷ 6 = 10 and 24 ÷ 6 = 4.",
      "Add the parts: 10 + 4.",
    ],
    wrongFeedback:
      "Split 84 into 60 + 24: 60 ÷ 6 = 10 and 24 ÷ 6 = 4. 10 + 4 = 14.",
  },
  {
    n: 7, type: "short",
    question: "Use compensation: 9 × 5 = ___",
    answer: "45",
    hints: [
      "What friendly multiplication is one step away from 9 × 5?",
      "10 × 5 = 50 - one group too many.",
      "Take one group of 5 away from 50.",
    ],
    wrongFeedback:
      "Start at 10 × 5 = 50. Take back one group of 5.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Nia computes 6 × 14 like this: \"6 × 10 = 60 and 6 × 4 = 24, so 6 × 14 = 60.\" Find Nia's mistake and give the correct product.",
    answer: "84", accept: ["Nia found both parts but never added them. The parts must be put back together: 60 + 24 = 84"],
    hints: [
      "Nia multiplied both parts. What step comes after multiplying the parts?",
      "Her two parts are 60 and 24. The strategy is not finished until they are combined.",
      "Add 60 and 24 to finish her work.",
    ],
    wrongFeedback:
      "Multiplying in parts has three steps: break, multiply each part, ADD the parts. Nia stopped after step 2.",
  },
  {
    n: 9, type: "short",
    question: "95 counters are packed into groups of 5. How many groups are there?",
    answer: "19 groups", accept: ["19"],
    hints: [
      "Split 95 into two parts that divide by 5. Both parts should end in 0 or 5.",
      "50 + 45 works: 50 ÷ 5 = 10 and 45 ÷ 5 = 9.",
      "Add the parts: 10 + 9.",
    ],
    wrongFeedback:
      "Partition 95 into 50 + 45: 50 ÷ 5 = 10 and 45 ÷ 5 = 9. 10 + 9 = 19.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Use any strategy: 8 × 12 = ___ and 72 ÷ 6 = ___",
    answer: "96; 12", accept: ["96 and 12", "96, 12"],
    hints: [
      "For 8 × 12, break 12 into 10 + 2. For 72 ÷ 6, split 72 into 60 + 12.",
      "Parts: 80 and 16 for the first; 10 and 2 for the second.",
      "Combine each pair of parts to finish.",
    ],
    wrongFeedback:
      "Both halves must be right. 8 × 12: 8 × 10 + 8 × 2 = 80 + 16. 72 ÷ 6: partition 60 + 12 -> 10 + 2.",
  },
];
