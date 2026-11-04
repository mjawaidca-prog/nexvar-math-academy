// Lesson C10U07 L2 - transcribed from curriculum/content/C10U07-linear-relations-functions.md
import type { PracticeItem } from "../u04";

export const C10U07L2_GOAL =
  "I can decide whether a relation is a function - from ordered pairs, a table, a mapping diagram, or a graph described in words - and explain the rule I used.";

export const C10U07L2_VOCAB = [
  { term: "Function", def: "a relation in which each input has exactly ONE output." },
  { term: "Mapping diagram", def: "two lists (inputs, outputs) with arrows showing which input pairs with which output." },
  { term: "Vertical line test", def: "a graph represents a function if every vertical line crosses it at most once." },
  { term: "Input / output", def: "the first coordinate of an ordered pair is the input; the second is the output. (Formal names - independent/dependent variable - arrive in L5.)" },
];

export const C10U07L2_TEACHING = {
  workedExample:
    "Relation A: {(1, 3), (2, 5), (3, 5), (4, 7)}. Check each input: 1 -> 3, 2 -> 5, 3 -> 5, 4 -> 7. No input repeats, so each input has exactly one output: A IS a function. Notice 5 appears as an output twice - that is allowed; the rule restricts inputs, not outputs. Relation B: {(2, 1), (2, 4), (3, 5)}. Input 2 has two outputs (1 and 4) - B is NOT a function. Say it plainly: every function is a relation, but a relation is a function only when no input is paired with more than one output.",
  selfExplanation: {
    prompt: "{(1, 4), (2, 4), (3, 4)} is a function because...",
    choices: [
      "Each input has exactly one output - the rule is about inputs repeating, and no input repeats",
      "It is not a function, because the output 4 repeats",
    ],
    answer: "Each input has exactly one output - the rule is about inputs repeating, and no input repeats",
  },
  paired:
    "Is {(0, 1), (1, 1), (2, 3), (3, 3)} a function? -> Yes - inputs 0, 1, 2, 3 each appear once.",
  faded:
    "\"In {(5, 2), (6, 2), (__, 9), (7, 9)}, the missing input that would BREAK the function property is ___.\" -> 5, 6 or 7 (any input already present); e.g. 5 - it would give input 5 two outputs, 2 and 9",
};

export const C10U07L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is {(-1, 2), (0, 2), (1, 2), (2, 2)} a function? Explain.",
    answer: "Yes - each input appears once, so each has exactly one output. The output 2 repeating is allowed.",
    accept: ["Yes", "Yes - no input repeats", "Yes, it is a function"],
    hints: [
      "Scan the first coordinates for a repeat.",
      "Inputs are -1, 0, 1, 2 - all different.",
      "No input repeats -> function.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Is {(3, 1), (3, 5), (4, 2)} a function? Explain.",
    answer: "No - the input 3 is paired with two outputs, 1 and 5.",
    accept: ["No", "No - input 3 has two outputs", "No, it is not a function"],
    hints: [
      "Check whether any first coordinate appears twice with different partners.",
      "3 appears with 1 and with 5.",
      "One input, two outputs -> not a function.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which set of ordered pairs is NOT a function?",
    choices: ["{(1, 1), (2, 2), (3, 3)}", "{(0, 4), (1, 4), (2, 4)}", "{(5, 2), (5, 3), (6, 2)}", "{(-2, 1), (-1, 1), (0, 1)}"],
    answer: "{(5, 2), (5, 3), (6, 2)}",
    hints: [
      "Test each set for a repeated input with different outputs.",
      "In the third set, input 5 maps to both 2 and 3. In the others no input repeats.",
      "{(5, 2), (5, 3), (6, 2)} - input 5 has two outputs.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A mapping diagram is described: inputs 1, 2, 3; arrows 1 -> 7, 2 -> 7, 3 -> 9. Is this relation a function?",
    answer: "Yes - each input has exactly one arrow; two inputs sharing the output 7 is allowed.",
    accept: ["Yes", "Yes - one arrow per input", "Yes, it is a function"],
    hints: [
      "Count the arrows leaving each input.",
      "1, 2 and 3 each have exactly one arrow.",
      "One arrow per input -> function.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A table shows x: 1, 2, 2, 3 and y: 4, 5, 6, 7 (columns in that order). Is this relation a function?",
    answer: "No - x = 2 appears twice with different outputs (5 and 6).",
    accept: ["No", "No - x = 2 has two outputs", "No, it is not a function"],
    hints: [
      "Read down the x-column looking for a repeat.",
      "x = 2 occurs in two columns, paired with y = 5 and y = 6.",
      "One input, two outputs -> not a function.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "A graph is the vertical line x = 3. Does it represent a function?",
    choices: ["Yes - it is a straight line", "Yes - every graph is a function", "No - the input 3 is paired with every possible output", "No - lines are never functions"],
    answer: "No - the input 3 is paired with every possible output",
    hints: [
      "Apply the vertical line test to the graph itself.",
      "The line x = 3 is vertical - it coincides with the test line and is crossed infinitely many times; (3, 0) and (3, 5) are both on it.",
      "No - the input 3 is paired with every possible output.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Explain why every function is a relation, but not every relation is a function.",
    answer: "A relation is any pairing of inputs with outputs. A function is a relation with one extra rule - each input has exactly one output. So every function qualifies as a relation, but a relation that pairs some input with two outputs is a relation that is not a function.",
    accept: ["A function is a relation with the extra rule that each input has exactly one output", "Functions are relations plus the one-output-per-input rule"],
    hints: [
      "Start from the definitions: what does \"function\" add to \"relation\"?",
      "The extra rule is \"exactly one output per input.\"",
      "Functions = relations + the one-output rule; a relation breaking the rule (e.g. {(2, 1), (2, 4)}) is not a function.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Priya says {(1, 4), (2, 4), (3, 4)} is NOT a function \"because the output 4 repeats three times.\" Find and correct her error.",
    answer: "Priya has the rule backwards. The relation IS a function: the rule restricts INPUTS - each input must have exactly one output - and here inputs 1, 2, 3 each have exactly one. Outputs are allowed to repeat.",
    accept: ["It IS a function - the rule is about inputs, and no input repeats", "Priya is wrong; it is a function"],
    hints: [
      "State the function rule precisely: it is about inputs or outputs repeating?",
      "Check the inputs: 1, 2, 3 - none repeats. The outputs repeat, which the rule permits.",
      "It is a function; Priya applied the rule to the wrong coordinate.",
    ],
  },
  {
    n: 9, type: "short",
    question: "A graph is described by the points (0, 0), (1, 1), (2, 4), (3, 9), which lie on a smooth curve. Does the graph represent a function?",
    answer: "Yes - each x-value (0, 1, 2, 3) has exactly one y-value; no vertical line crosses the curve twice.",
    accept: ["Yes", "Yes - one output per input", "Yes, it is a function"],
    hints: [
      "List the inputs and look for a repeat.",
      "Inputs 0, 1, 2, 3 each occur once.",
      "One output per input -> function (curved is fine).",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Consider the relation \"students in a class and their birth months.\" (a) If the input is the student and the output is the birth month, is it a function? (b) If the input is the birth month and the output is the student, is it a function?",
    answer: "(a) Yes - each student has exactly one birth month. (b) No - a month such as March is paired with every student born in March, so one input has many outputs.",
    accept: ["(a) Yes (b) No", "Yes; no", "(a) Function (b) Not a function"],
    hints: [
      "In each direction ask: can one input point to two outputs?",
      "(a) A student has one birth month. (b) Many students share a birth month.",
      "Direction matters: (a) function, (b) not a function.",
    ],
  },
];
