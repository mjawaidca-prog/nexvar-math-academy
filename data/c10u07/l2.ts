// Lesson C10U07 L2 - transcribed from curriculum/content/C10U07-linear-relations-functions.md
import type { PracticeItem } from "../u04";
import type { C10U07LessonData } from "./index";

export const C10U07L2_GOAL =
  "I can decide whether a relation is a function - from ordered pairs, a table, a mapping diagram, or a graph described in words - and explain the rule I used.";

export const C10U07L2_VOCAB = [
  { term: "Function", def: "a relation in which each input has exactly ONE output." },
  { term: "Mapping diagram", def: "two lists (inputs, outputs) with arrows showing which input pairs with which output." },
  { term: "Vertical line test", def: "a graph represents a function if every vertical line crosses it at most once." },
  { term: "Input / output", def: "the first coordinate of an ordered pair is the input; the second is the output. (Formal names - independent/dependent variable - arrive in L5.)" },
];

export const C10U07L2_TEACHING: C10U07LessonData["teaching"] = {
  workedExample:
    "Relation A: {(1, 3), (2, 5), (3, 5), (4, 7)}. Check each input: 1 -> 3, 2 -> 5, 3 -> 5, 4 -> 7. No input repeats, so each input has exactly one output: A IS a function. Notice 5 appears as an output twice - that is allowed; the rule restricts inputs, not outputs. Relation B: {(2, 1), (2, 4), (3, 5)}. Input 2 has two outputs (1 and 4) - B is NOT a function. Say it plainly: every function is a relation, but a relation is a function only when no input is paired with more than one output.",
  selfExplanation: {
    prompt: "{(1, 4), (2, 4), (3, 4)} is a function because...",
    choices: [
      "Each input has exactly one output - the rule is about inputs repeating, and no input repeats",
      "It is not a function, because the output 4 repeats",
      "Because a function fails whenever any value repeats anywhere",
    ],
    answer: "Each input has exactly one output - the rule is about inputs repeating, and no input repeats",
  },
  paired:
    "Is {(0, 1), (1, 1), (2, 3), (3, 3)} a function? -> Yes - inputs 0, 1, 2, 3 each appear once.",
  faded:
    "\"In {(5, 2), (6, 2), (__, 9), (7, 9)}, the missing input that would BREAK the function property is ___.\" -> 5, 6 or 7 (any input already present); e.g. 5 - it would give input 5 two outputs, 2 and 9",
  visuals: {
    paired: {
      kind: "graph",
      xRange: [-1, 4],
      yRange: [0, 4],
      xStep: 1,
      yStep: 1,
      points: [
        {
          at: [0, 1],
          label: "(0, 1)",
        },
        {
          at: [1, 1],
          label: "(1, 1)",
        },
        {
          at: [2, 3],
          label: "(2, 3)",
        },
        {
          at: [3, 3],
          label: "(3, 3)",
        },
      ],
      caption: "The paired relation plotted: (0, 1), (1, 1), (2, 3), (3, 3). Read down the inputs — 0, 1, 2, 3 each appear exactly once, so each input has exactly one output: yes, it is a function. The outputs repeat (1 twice, 3 twice), and that is allowed.",
    },
  },
};

export const C10U07L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Is {(-1, 2), (0, 2), (1, 2), (2, 2)} a function? Explain.",
    answer: "Yes - each input appears once, so each has exactly one output. The output 2 repeating is allowed.",
    accept: ["Yes - no input repeats", "Yes, it is a function"],
    hints: [
      "Scan the first coordinates for a repeat.",
      "Inputs are -1, 0, 1, 2 - all different.",
      "No input repeats -> function.",
    ],
    wrongFeedback: "Check inputs, not outputs: -1, 0, 1, 2 each appear once, so each has exactly one output. The output 2 repeating four times breaks nothing - outputs may repeat.",
    visual: {
      kind: "graph",
      xRange: [-2, 3],
      yRange: [0, 4],
      xStep: 1,
      yStep: 1,
      points: [
        {
          at: [-1, 2],
        },
        {
          at: [0, 2],
        },
        {
          at: [1, 2],
        },
        {
          at: [2, 2],
        },
      ],
      caption: "The four pairs plotted. Scan the points from left to right and read off each point's first coordinate — the verdict turns on whether any first coordinate shows up twice, never on what the second coordinates do.",
    },
  },
  {
    n: 2, type: "short",
    question: "Is {(3, 1), (3, 5), (4, 2)} a function? Explain.",
    answer: "No - the input 3 is paired with two outputs, 1 and 5.",
    accept: ["No - input 3 has two outputs", "No, it is not a function"],
    hints: [
      "Check whether any first coordinate appears twice with different partners.",
      "3 appears with 1 and with 5.",
      "One input, two outputs -> not a function.",
    ],
    wrongFeedback: "Look for a repeated INPUT: 3 is paired with both 1 and 5 - one input, two outputs. That single repeat is enough to fail the function test.",
    visual: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 6],
      xStep: 1,
      yStep: 1,
      points: [
        {
          at: [3, 1],
        },
        {
          at: [3, 5],
        },
        {
          at: [4, 2],
        },
      ],
      caption: "The three pairs plotted. Two of the points stand one above the other — they share a first coordinate but not a second. Say what that sharing does to 'exactly one output per input', in your explanation.",
    },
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
    wrongFeedback: "Test each set for a repeated input with different outputs: only {(5, 2), (5, 3), (6, 2)} repeats an input (5 -> 2 and 5 -> 3). Repeated outputs, as in the other sets, are allowed.",
  },
  {
    n: 4, type: "short",
    question: "A mapping diagram is described: inputs 1, 2, 3; arrows 1 -> 7, 2 -> 7, 3 -> 9. Is this relation a function?",
    answer: "Yes - each input has exactly one arrow; two inputs sharing the output 7 is allowed.",
    accept: ["Yes - one arrow per input", "Yes, it is a function"],
    hints: [
      "Count the arrows leaving each input.",
      "1, 2 and 3 each have exactly one arrow.",
      "One arrow per input -> function.",
    ],
    wrongFeedback: "Follow the arrows input by input: 1, 2 and 3 each have exactly ONE arrow. Two inputs sharing the output 7 is allowed - the rule counts arrows per input.",
  },
  {
    n: 5, type: "short",
    question: "A table shows x: 1, 2, 2, 3 and y: 4, 5, 6, 7 (columns in that order). Is this relation a function?",
    answer: "No - x = 2 appears twice with different outputs (5 and 6).",
    accept: ["No - x = 2 has two outputs", "No, it is not a function"],
    hints: [
      "Read down the x-column looking for a repeat.",
      "x = 2 occurs in two columns, paired with y = 5 and y = 6.",
      "One input, two outputs -> not a function.",
    ],
    wrongFeedback: "Read the table column by column: x = 2 appears in two columns, paired with 5 and then 6. One input with two outputs - not a function, however tidy the rest looks.",
    visual: {
      kind: "ratioTable",
      rowLabels: [
        "x",
        "y",
      ],
      columns: [
        {
          top: "1",
          bottom: "4",
        },
        {
          top: "2",
          bottom: "5",
        },
        {
          top: "2",
          bottom: "6",
        },
        {
          top: "3",
          bottom: "7",
        },
      ],
      caption: "The table from the question, exactly as given. Read down the x row first: one of the inputs appears in two columns. Compare the y values sitting under those two columns before you decide.",
    },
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
    wrongFeedback: "A vertical line fails the vertical line test: x = 3 is paired with every y-value at once. 'It is a straight line' is not the test - slanted and horizontal lines pass, vertical lines do not.",
    visual: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 6],
      xStep: 1,
      yStep: 1,
      lines: [
        {
          p1: [3, 0],
          p2: [3, 6],
          tone: "a",
        },
      ],
      caption: "The graph itself: one vertical line standing at x = 3. Every point on it has the same input, 3, at a different height — pick any two heights and you have one input paired with two outputs. Apply the vertical line test to this line, then match your verdict to a choice.",
    },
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
    wrongFeedback: "Start from the definitions: a relation is ANY pairing of inputs with outputs; a function is the special case where each input has exactly one output. So functions sit inside relations - and a relation with one doubly-paired input shows the inclusion is strict.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Priya says {(2, 5), (3, 5), (4, 5)} is NOT a function \"because the output 5 repeats three times.\" Find and correct her error.",
    answer: "It IS a function - the rule is about inputs, and no input repeats",
    accept: ["Priya has the rule backwards. The relation IS a function: the rule restricts INPUTS - each input must have exactly one output - and here inputs 2, 3, 4 each have exactly one. Outputs are allowed to repeat.", "Priya is wrong; it is a function", "It is a function - outputs may repeat"],
    hints: [
      "State the function rule precisely: it is about inputs or outputs repeating?",
      "Check the inputs: 2, 3, 4 - none repeats. The outputs repeat, which the rule permits.",
      "It is a function; Priya applied the rule to the wrong coordinate.",
    ],
    wrongFeedback: "The function rule restricts INPUTS: each input needs exactly one output. Inputs 2, 3, 4 each have one output - outputs repeating is allowed. Priya applied the rule to the wrong side of the pairs.",
    visual: {
      kind: "graph",
      xRange: [0, 5],
      yRange: [0, 6],
      xStep: 1,
      yStep: 1,
      points: [
        {
          at: [2, 5],
        },
        {
          at: [3, 5],
        },
        {
          at: [4, 5],
        },
      ],
      caption: "Priya's relation plotted: three points in a level row. Read the coordinates in order — which coordinate is the one doing the repeating here, and which coordinate does the function rule actually restrict? Correct her sentence, not just her verdict.",
    },
  },
  {
    n: 9, type: "short",
    question: "A graph is described by the points (0, 0), (1, 1), (2, 4), (3, 9), which lie on a smooth curve. Does the graph represent a function?",
    answer: "Yes - each x-value (0, 1, 2, 3) has exactly one y-value; no vertical line crosses the curve twice.",
    accept: ["Yes - one output per input", "Yes, it is a function"],
    hints: [
      "List the inputs and look for a repeat.",
      "Inputs 0, 1, 2, 3 each occur once.",
      "One output per input -> function (curved is fine).",
    ],
    wrongFeedback: "Check the x-values: 0, 1, 2, 3 each appear once with one y-value each, and no vertical line crosses the curve twice. Smoothness is irrelevant - the input test decides.",
    visual: {
      kind: "graph",
      xRange: [0, 4],
      yRange: [0, 10],
      xStep: 1,
      yStep: 2,
      points: [
        {
          at: [0, 0],
        },
        {
          at: [1, 1],
        },
        {
          at: [2, 4],
        },
        {
          at: [3, 9],
        },
      ],
      caption: "The four points named in the question, plotted without the smooth curve — the verdict does not need the curve. Read off the first coordinates: if none of them repeats, each input has exactly one output, however steeply the points climb.",
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Consider the relation \"students in a class and their birth months.\" (a) If the input is the student and the output is the birth month, is it a function? (b) If the input is the birth month and the output is the student, is it a function?",
    answer: "(a) Yes (b) No",
    accept: ["(a) Yes - each student has exactly one birth month. (b) No - a month such as March is paired with every student born in March, so one input has many outputs.", "Yes; no", "(a) Function (b) Not a function"],
    hints: [
      "In each direction ask: can one input point to two outputs?",
      "(a) A student has one birth month. (b) Many students share a birth month.",
      "Direction matters: (a) function, (b) not a function.",
    ],
    wrongFeedback: "(a) Yes: each student has exactly one birth month, so student → month is a function. (b) No: one month (March) is paired with many students, so month → student gives one input many outputs.",
  },
];
