// Lesson G3U07 L1 - transcribed from curriculum/content/G3U07-equality-equations.md
import type { PracticeItem } from "../u04";

export const G3U07L1_GOAL =
  "I can work out the value of both sides of an equation, and I can tell if the two sides are really equal. I know the equal sign means 'the same value as' - it does not mean 'write the answer next'.";

export const G3U07L1_VOCAB = [
  { term: "Expression", def: "numbers joined by one operation, like 5 + 3 or 4 x 2. An expression has no equal sign." },
  { term: "Value", def: "the amount an expression works out to. The value of 5 + 3 is 8." },
  { term: "Equal", def: "the same amount. Two expressions are equal if their values are the same number." },
  { term: "Equation", def: "a statement with an equal sign that says two expressions have the same value, like 5 + 3 = 6 + 2." },
];

export const G3U07L1_TEACHING = {
  workedExample:
    "Is 6 + 4 = 5 + 5 a true equation? Step 1: Work out the LEFT side on its own: 6 + 4 = 10. Step 2: Work out the RIGHT side on its own: 5 + 5 = 10. Step 3: Compare the two values: 10 and 10 are the same number, so the equation is true. The balance sits level. Say it plainly: the equal sign is a claim - 'these two sides are worth the same.' Your job is to check the claim by valuing each side separately.",
  selfExplanation: {
    prompt: "Sam says the equal sign means 'now write the answer.' Why is that not right?",
    choices: [
      "The equal sign compares two sides: each side has a value, and the sign claims the two values are the same number",
      "Because answers are always written on the left",
    ],
    answer: "The equal sign compares two sides: each side has a value, and the sign claims the two values are the same number",
  },
  paired: "Is 9 + 3 = 6 + 6 true? Work out both sides -> Left 12, right 12 - true",
  faded:
    "\"15 - 5 = 4 + □: the left side is worth 10, so the right side must also be worth 10: 4 + ___ = 10\" -> 6",
};

export const G3U07L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is this equation true or false? 8 + 4 = 6 + 6",
    answer: "True", accept: ["true"],
    hints: [
      "What is the left side worth on its own?",
      "Now value the right side the same way - two separate amounts.",
      "8 + 4 = 12 and 6 + 6 = 12. Same value means the equation is...",
    ],
    wrongFeedback:
      "Value each side on its own first: 8 + 4 = 12 and 6 + 6 = 12. Same value - true.",
  },
  {
    n: 2, type: "short",
    question: "Is this equation true or false? 7 + 6 = 9 + 5",
    answer: "False", accept: ["false"],
    hints: [
      "Do not guess - what is each side worth?",
      "The sides are close, so compute carefully: one side is 13.",
      "7 + 6 = 13 and 9 + 5 = 14. 13 and 14 are not the same, so the equation is...",
    ],
    wrongFeedback:
      "Close is not equal. 7 + 6 = 13 but 9 + 5 = 14, so the balance tips.",
  },
  {
    n: 3, type: "short",
    question: "Find the missing number: 5 + □ = 9 + 4",
    answer: "8", accept: ["□ = 8"],
    hints: [
      "Which side can you value completely right now?",
      "The right side is worth 13, so the left side must be worth 13 too.",
      "Find what joins 5 to make 13: 13 - 5.",
    ],
    wrongFeedback:
      "The right side is worth 13. The left side must also be 13: 5 + □ = 13.",
  },
  {
    n: 4, type: "short",
    question: "Which sign makes this true: <, >, or =? 14 - 6 ○ 3 + 4",
    answer: ">",
    hints: [
      "An equation sign compares values - value each side first.",
      "Left side is worth 8. Right side is worth 7.",
      "Compare the two values: 8 is on which side of 7?",
    ],
    wrongFeedback:
      "Value both sides: 14 - 6 = 8 and 3 + 4 = 7. Now compare 8 and 7.",
  },
  {
    n: 5, type: "mc",
    question: "Which equation is true?",
    choices: ["6 + 5 = 12", "15 - 5 = 9", "4 x 2 = 8", "10 + 3 = 12"], answer: "4 x 2 = 8",
    hints: [
      "Three of these are false. Value both sides of each one.",
      "A is worth 11 against 12 - out. B is worth 10 against 9 - out.",
      "The true one has both sides worth 8. Which operation pair gives 8 and 8?",
    ],
    wrongFeedback:
      "Check each one: A) 11 is not 12. B) 10 is not 9. D) 13 is not 12. Only C) has both sides worth 8.",
  },
  {
    n: 6, type: "mc",
    question: "The equal sign means:",
    choices: ["the answer comes next", "both sides have the same value", "add all the numbers", "the left side is bigger"], answer: "both sides have the same value",
    hints: [
      "Think of the balance: what does the sign between the pans claim?",
      "In 5 + 3 = 6 + 2, nothing is 'the answer' - both sides are expressions.",
      "The sign claims the two values match. Choose the option that says that.",
    ],
    wrongFeedback:
      "The equal sign is a claim about two sides. It says their values match - nothing about what comes next.",
  },
  {
    n: 7, type: "short",
    question: "One class has 8 girls and 7 boys, and another class has 9 girls and 6 boys. Do the two classes have the same number of children?",
    answer: "Yes", accept: ["Yes - both classes have 15 children", "yes"],
    hints: [
      "What are the two amounts you must compare?",
      "Each class total is one side of an equation: 8 + 7 and 9 + 6.",
      "Value both totals: 15 and 15. Same or different?",
    ],
    wrongFeedback:
      "Count each class on its own: 8 + 7 = 15 and 9 + 6 = 15. The totals match, so the classes are the same size.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo wrote 7 + 5 = 12 + 3 and said, \"It is true because 7 + 5 makes 12.\" Find Leo's error and write a true equation that starts 7 + 5 =.",
    answer: "7 + 5 = 6 + 6", accept: ["Leo valued only the left side. The right side is worth 15, not 12, so the equation is false. True version: 7 + 5 = 6 + 6 (both sides 12) - any equation with both sides worth 12 is correct."],
    hints: [
      "Leo checked one side. What is the OTHER side worth?",
      "The right side is 12 + 3. Say its value out loud.",
      "The sides are worth 12 and 15. For a true equation starting 7 + 5 =, the other side must be worth 12 - build one.",
    ],
    wrongFeedback:
      "An equation makes a claim about BOTH sides. Checking one side is only half the job.",
  },
  {
    n: 9, type: "short",
    question: "Find the missing number: □ x 3 = 5 + 7",
    answer: "4", accept: ["□ = 4"],
    hints: [
      "Value the side with no unknown first.",
      "The right side is worth 12, so you need a multiplication that makes 12: □ groups of 3.",
      "Use the fact family: 12 / 3 tells you the missing factor.",
    ],
    wrongFeedback:
      "The right side is worth 12. You need □ x 3 = 12: what times 3 makes 12?",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find the missing number so the balance is level: 16 - 4 = □ + 5. Also say the value of each side.",
    answer: "7", accept: ["□ = 7; each side is worth 12", "7; each side is worth 12"],
    hints: [
      "What is the left side worth? The right side must match it exactly.",
      "Set up the smaller problem: □ + 5 = 12.",
      "Undo the +5: 12 - 5. That number is □ - and say the shared value too.",
    ],
    wrongFeedback:
      "The gate needs both parts: the left side is worth 12, so □ + 5 must be worth 12, and 12 - 5 = 7.",
  },
];
