// Lesson U09 L2 - transcribed from curriculum/content/U09-L2-tables-of-values-and-the-function-rule.md
import type { PracticeItem } from "../u04";

export const U09L2_GOAL =
  "I can build a table of values when I am given a function rule in words, and I can find the rule in words when I am given a table - including rules that start at a number and add the same amount each step.";

export const U09L2_VOCAB = [
  { term: "Table of values", def: "a table with one column for the independent variable (input) and one for the dependent variable (output); each row is a pair that belongs together." },
  { term: "Function rule", def: "the instruction that turns each input into its output, like \"multiply by 4\" or \"start at 10 and add 3 each time\". Short form: the rule. \"Function\" is our name for a pairing where each input gives exactly one output." },
  { term: "Pattern", def: "what stays the same from row to row in a table, like the outputs growing by the same amount each step." },
  { term: "Row / pair", def: "one line of the table: an input and its one matching output." },
];

export const U09L2_TEACHING = {
  workedExample:
    "Each box holds 4 muffins. The rule is: muffins = number of boxes x 4. Step 1: Choose inputs: boxes = 1, 2, 3, 4, 5. Step 2: Apply the rule to each input: 1 x 4 = 4, 2 x 4 = 8, 3 x 4 = 12, 4 x 4 = 16, 5 x 4 = 20. Step 3: The table of values is: Boxes 1, 2, 3, 4, 5 -> Muffins 4, 8, 12, 16, 20. Step 4: Check the pattern: the outputs grow by 4 each step - the same number the rule multiplies by. As points (boxes across, muffins up): (1, 4), (2, 8), (3, 12), (4, 16), (5, 20).",
  selfExplanation: {
    prompt: "In a 'multiply by 4' table, the outputs grow by 4 each step because...",
    choices: [
      "Each new input is 1 more, and 1 more box always adds 4 muffins",
      "The outputs are just counting by 4s by luck",
    ],
    answer: "Each new input is 1 more, and 1 more box always adds 4 muffins",
  },
  paired: "Each shelf holds 5 books. Build the outputs for 1, 2, 3, 4 shelves. -> 5, 10, 15, 20 books (multiply by 5).",
  faded:
    "\"Rule: multiply by 7. For input 6, the output is 6 x 7 = ___.\" -> 42",
};

export const U09L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The rule is \"multiply by 3\" (each pack holds 3 stickers). The table is: packs 1 -> 3, 2 -> 6, 3 -> 9, 4 -> ___. What is the missing output?",
    answer: "12 stickers", accept: ["12"],
    hints: [
      "What does the rule do to every input?",
      "In the table, each output is the input times the same number: 1 x 3, 2 x 3, 3 x 3, so 4 x 3.",
      "4 x 3 = 12.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A table shows: input 1 -> 7, 2 -> 14, 3 -> 21, 4 -> 28. State the function rule in words.",
    answer: "Multiply the input by 7", accept: ["Multiply by 7", "multiply by 7"],
    hints: [
      "Compare each output with its input - is the output a multiple of the input?",
      "7 / 1 = 7, 14 / 2 = 7, 21 / 3 = 7. The same multiplier works for every row.",
      "Output = input x 7, so the rule is \"multiply by 7\".",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Sam reads the same number of pages every day. Table: day 1 -> 15 pages read in total, day 2 -> 30, day 3 -> 45, day 4 -> 60. The rule is:",
    choices: [
      "Add 15 to the day number",
      "Multiply the day number by 15",
      "Multiply the day number by 30",
      "Add 30 each day",
    ],
    answer: "Multiply the day number by 15",
    hints: [
      "Does the total grow by adding the same amount, or by multiplying the input? Check day 3 both ways.",
      "3 x 15 = 45, but adding 15 to the day number gives 3 + 15 = 18. Also the outputs grow by 15 because each day adds 15 pages.",
      "Rule: multiply the day by 15.",
    ],
    wrongFeedback:
      "The outputs grow by 15, but the rule is not 'add 15 to the input' - test it: 3 + 15 = 18, not 45. Each output is the input times 15.",
  },
  {
    n: 4, type: "short",
    question: "Build the table for the rule \"start at 5 and add 4 each time\" for inputs 0, 1, 2, 3. What is the output for input 3?",
    answer: "17", accept: ["17 (0 -> 5, 1 -> 9, 2 -> 13, 3 -> 17)"],
    hints: [
      "What is the output when the input is 0? That's the start.",
      "From the start, add 4 once for input 1, again for input 2, again for input 3: 5, 9, 13, ___.",
      "5 + 4 + 4 + 4 = 17.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Each school van carries 9 students. Build the outputs for 1, 2, 3, 4, 5 vans, then answer: how many students can 5 vans carry?",
    answer: "45 students", accept: ["45", "9, 18, 27, 36, 45"],
    hints: [
      "What is the rule for this table, in words?",
      "Multiply each number of vans by 9: 1 x 9, 2 x 9, and so on.",
      "5 x 9 = 45 students.",
    ],
  },
  {
    n: 6, type: "short",
    question: "In a table for the rule \"multiply by 6\", the outputs are 6, 12, ___, 24, 30 for inputs 1, 2, 3, 4, 5. What is the missing output?",
    answer: "18",
    hints: [
      "Which input is missing its output?",
      "The missing row is input 3. Apply the rule to it.",
      "3 x 6 = 18 (and it fits the pattern: 12 + 6 = 18).",
    ],
  },
  {
    n: 7, type: "short",
    question: "A table for \"total cost = $5 per ticket\" shows: 1 ticket -> $5, 2 tickets -> $10, 3 tickets -> $15. Using the same rule, what do 6 tickets cost?",
    answer: "$30", accept: ["30", "$30.00"],
    hints: [
      "What rule built this table?",
      "Each ticket adds the same $5; the rule is multiply by 5. Extend it past the rows shown.",
      "6 x $5 = $30.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Tom built a table for the rule \"multiply by 4\": input 1 -> 4, 2 -> 8, 3 -> 12, 4 -> 14. Find his mistake and give the correct output for input 4.",
    answer: "16", accept: ["16, not 14", "The output for input 4 should be 16"],
    hints: [
      "Check each row against the rule, one by one. Which row breaks it?",
      "Rows 1-3 follow \"multiply by 4\". Test row 4: is 14 equal to 4 x 4?",
      "4 x 4 = 16, so the correct output is 16.",
    ],
  },
  {
    n: 9, type: "short",
    question: "Ava starts with $20 in her savings jar and adds $10 every week. The table is: week 0 -> $20, week 1 -> $30, week 2 -> $40, week 3 -> ___. How much is in the jar after 3 weeks, and what is the rule in words?",
    answer: "$50; start at $20 and add $10 each week", accept: ["$50", "50; start at 20 and add 10 each week", "$50; the rule is \"start at $20 and add $10 each week\""],
    hints: [
      "Is this a multiplying rule or a start-and-add rule? What tells you?",
      "Week 0 shows the start: $20. Each week adds $10: 20, 30, 40, ___.",
      "After 3 weeks: 20 + 10 + 10 + 10 = $50.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - find the rule and extend",
    question: "A table shows: input 0 -> 3, 1 -> 8, 2 -> 13, 3 -> 18, 4 -> ___. a) State the rule in words. b) Find the missing output for input 4.",
    answer: "Start at 3 and add 5 each step; 23", accept: ["Start at 3, add 5 each step; 23", "Start at 3 and add 5; 23"],
    hints: [
      "Start with the row where the input is 0 - that output is the start. Then subtract neighbouring outputs to find the step size.",
      "Outputs grow 3 -> 8 -> 13 -> 18: each jump is +5.",
      "Rule: start at 3, add 5 each step; the next output is 18 + 5 = 23.",
    ],
    wrongFeedback:
      "Your rule says how the outputs grow but not where they start. A start-and-add rule needs both: where it starts (the output when the input is 0) and how much is added each step.",
  },
];
