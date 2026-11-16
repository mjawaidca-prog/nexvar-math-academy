// Lesson ONG4U01 L1 - ON G4 C3.1 "solve problems and create computational
// representations of mathematical situations by writing and executing code,
// including code that involves sequential, concurrent, repeating, and
// nested events."
import type { PracticeItem } from "../u04";
import type { ONG4U01LessonData } from "./index";

export const ONG4U01L1_GOAL =
  "I can write and follow code with nested events, where one repeat loop runs inside another repeat loop.";

export const ONG4U01L1_VOCAB = [
  { term: "Nested events", def: "events placed inside other events - here, a repeat loop that sits inside another repeat loop." },
  { term: "Outer loop", def: "the loop on the outside. Each time it runs, it starts the inner loop again." },
  { term: "Inner loop", def: "the loop inside the outer loop. It runs all of its repeats every time the outer loop runs once." },
  { term: "Repeat count", def: "the number in a repeat command that says how many times that loop runs." },
];

export const ONG4U01L1_TEACHING: ONG4U01LessonData["teaching"] = {
  workedExample:
    "Code: repeat 3 times: [ repeat 2 times: draw a line ]. Trace it. The outer loop runs 3 times. Every time the outer loop runs, the inner loop runs fully: 2 lines. Outer run 1: 2 lines. Outer run 2: 2 lines. Outer run 3: 2 lines. Total: 2 + 2 + 2 = 6 lines. Faster way: total = outer count x inner count = 3 x 2 = 6 lines. Multiplying works because the inner loop does the same work every time the outer loop starts it.",
  selfExplanation: {
    prompt: "Why is the total for nested loops found by multiplying the outer count by the inner count?",
    choices: [
      "Because the inner loop runs its full set of repeats once for each outer run",
      "Because nested code always uses multiplication signs wherever loops are combined",
      "Because the outer loop runs only once and the inner loop does all the work",
    ],
    answer: "Because the inner loop runs its full set of repeats once for each outer run",
  },
  paired:
    "Code: repeat 4 times: [ repeat 2 times: clap 1 time ]. -> Total claps: 4 outer runs x 2 claps in each run = 8 claps.",
  faded:
    "Code: repeat 2 times: [ repeat 3 times: move forward 1 step ]. The character moves ___ steps in total. -> 6",
};

export const ONG4U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What does it mean when events are nested in code?",
    choices: [
      "One event happens after the program is finished",
      "One loop is placed inside another loop",
      "Two events happen at exactly the same time",
    ],
    answer: "One loop is placed inside another loop",
    hints: [
      "Nested is about one thing being INSIDE another thing.",
      "Events at the same time are concurrent - that is a different word.",
      "Pick the choice about a loop inside a loop.",
    ],
    wrongFeedback:
      "Nested events are placed inside other events: a repeat loop inside another repeat loop. Events at the same time are concurrent, not nested.",
  },
  {
    n: 2, type: "short",
    question: "Follow this code: repeat 3 times: [ repeat 2 times: move forward 1 step ]. How many steps are moved in total?",
    answer: "6 steps", accept: ["6", "six steps"],
    hints: [
      "The inner loop moves 2 steps each time it runs.",
      "The outer loop starts the inner loop 3 times.",
      "3 x 2 = 6 steps in total.",
    ],
    wrongFeedback:
      "Each outer run moves 2 steps (the inner loop), and there are 3 outer runs: 3 x 2 = 6 steps in total.",
  },
  {
    n: 3, type: "short",
    question: "Follow this code: repeat 4 times: [ repeat 2 times: jump 1 time ]. How many jumps happen in total?",
    answer: "8 jumps", accept: ["8", "eight jumps"],
    hints: [
      "Each time the outer loop runs, the inner loop jumps 2 times.",
      "There are 4 outer runs.",
      "4 x 2 = 8 jumps in total.",
    ],
    wrongFeedback:
      "The inner loop jumps 2 times per outer run, and the outer loop runs 4 times: 4 x 2 = 8 jumps in total.",
  },
  {
    n: 4, type: "mc",
    question: "Follow this code: repeat 2 times: [ repeat 5 times: draw a dot ]. How many dots are drawn in total?",
    choices: ["7 dots", "10 dots", "25 dots"],
    answer: "10 dots",
    hints: [
      "Multiply the outer count by the inner count.",
      "Outer: 2 runs. Inner: 5 dots each run.",
      "2 x 5 = 10 dots in total.",
    ],
    wrongFeedback:
      "Total = outer count x inner count = 2 x 5 = 10 dots. Adding gives 7, which counts the loops instead of the dots each loop draws.",
  },
  {
    n: 5, type: "short",
    question: "Follow this code: (1) move forward 3 steps; (2) repeat 2 times: [ repeat 2 times: move forward 1 step ]. How many steps are moved in total?",
    answer: "7 steps", accept: ["7", "seven steps"],
    hints: [
      "Do the sequential command first, then work out the nested part.",
      "Command 1 moves 3 steps. The nested part moves 2 x 2 = 4 steps.",
      "3 + 4 = 7 steps in total.",
    ],
    wrongFeedback:
      "Add both parts: the first command moves 3 steps, and the nested loops move 2 x 2 = 4 steps. 3 + 4 = 7 steps in total.",
  },
  {
    n: 6, type: "mc",
    question: "Which code moves a character exactly 12 steps in total?",
    choices: [
      "repeat 3 times: [ repeat 4 times: move forward 1 step ]",
      "repeat 3 times: [ repeat 3 times: move forward 1 step ]",
      "repeat 2 times: [ repeat 4 times: move forward 1 step ]",
    ],
    answer: "repeat 3 times: [ repeat 4 times: move forward 1 step ]",
    hints: [
      "Multiply outer x inner for each choice.",
      "The second choice gives 9 steps and the third gives 8 steps.",
      "3 x 4 = 12 steps - the first choice matches.",
    ],
    wrongFeedback:
      "Check each total: 3 x 4 = 12 steps, 3 x 3 = 9 steps, 2 x 4 = 8 steps. Only the first code moves exactly 12 steps.",
  },
  {
    n: 7, type: "short",
    question: "When the flag is clicked, a cat runs nested code at the same time as music plays 2 notes. Cat code: repeat 2 times: [ repeat 3 times: step forward 1 ]. How many steps does the cat take in total?",
    answer: "6 steps", accept: ["6", "six steps"],
    hints: [
      "Only count the cat's steps - the music notes are a separate concurrent event.",
      "The cat's nested loops: outer 2 runs, inner 3 steps each run.",
      "2 x 3 = 6 steps in total.",
    ],
    wrongFeedback:
      "The cat's nested code moves 2 x 3 = 6 steps. The 2 music notes happen at the same time (concurrent), but they are not steps taken by the cat.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Follow this code: repeat 3 times: [ repeat 3 times: clap 1 time ]. How many claps happen in total? (b) How many claps happen each time the outer loop runs once?",
    answer: "(a) 9 claps (b) 3 claps",
    accept: ["9 claps; 3 claps", "9 and 3", "9 claps, 3 claps"],
    hints: [
      "For (b) first: each outer run starts the inner loop, which claps 3 times.",
      "For (a): there are 3 outer runs of 3 claps each.",
      "(a) 3 x 3 = 9 claps. (b) 3 claps per outer run.",
    ],
    wrongFeedback:
      "Part (b): each time the outer loop runs, the inner loop claps 3 times. Part (a): the outer loop runs 3 times, so the total is 3 x 3 = 9 claps.",
  },
  {
    n: 9, type: "mc",
    question: "Code: repeat 5 times: [ repeat 2 times: spin ]. How many times does the OUTER loop run?",
    choices: ["2 times", "10 times", "5 times"],
    answer: "5 times",
    hints: [
      "The outer loop is the first repeat command in the code.",
      "Its repeat count is written right after the word 'repeat' at the start.",
      "The outer repeat count is 5, so the outer loop runs 5 times.",
    ],
    wrongFeedback:
      "The outer loop is the loop on the outside, and its repeat count is 5, so it runs 5 times. The 2 is the inner loop's count, and 10 is the total number of spins.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Follow this code: repeat 2 times: [ repeat 2 times: move forward 2 steps ]. Nadia says, 'The total is 4 steps.' Is Nadia correct?",
    choices: [
      "Yes - the total is 4 steps",
      "No - the total is 8 steps",
      "No - the total is 6 steps",
    ],
    answer: "No - the total is 8 steps",
    hints: [
      "Work from the inside out: the inner loop moves 2 x 2 = 4 steps each time it runs.",
      "The outer loop starts the inner loop 2 times.",
      "2 outer runs x 4 steps = 8 steps in total, so Nadia is not correct.",
    ],
    wrongFeedback:
      "The inner loop moves 2 repeats x 2 steps = 4 steps per run, and the outer loop runs it 2 times: 2 x 4 = 8 steps in total. Nadia counted only one run of the inner loop, so she is not correct.",
  },
];
