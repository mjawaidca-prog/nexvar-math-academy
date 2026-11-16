// Lesson ONG1U01 L1 - ON G1 C3.1 "solve problems and create computational
// representations of mathematical situations by writing and executing code,
// including code that involves sequential events."
import type { PracticeItem } from "../u04";
import type { ONG1U01LessonData } from "./index";

export const ONG1U01L1_GOAL =
  "I can write and follow code with sequential events, where the steps happen one after another in order.";

export const ONG1U01L1_VOCAB = [
  { term: "Code", def: "instructions that tell a computer or character what to do, step by step." },
  { term: "Sequential events", def: "events that happen one after another, in order. First one step, then the next step." },
  { term: "Command", def: "one instruction in the code, like 'move forward 2 steps'." },
];

export const ONG1U01L1_TEACHING: ONG1U01LessonData["teaching"] = {
  workedExample:
    "A robot starts facing up. Follow this code in order, one command at a time: (1) move forward 2 steps; (2) turn right; (3) move forward 1 step. Step 1: the robot moves 2 steps. Step 2: it turns right, but a turn is not a step forward. Step 3: it moves 1 more step. Total steps forward: 2 + 1 = 3 steps, and the robot ends facing right. Tracing the code in order works because sequential code always runs the first command first, then the next, then the next.",
  selfExplanation: {
    prompt: "Why do we follow the commands in the code in order, from first to last?",
    choices: [
      "Because the last command is always the most important one",
      "Because sequential code runs one step at a time, in order",
      "Because robots cannot read",
    ],
    answer: "Because sequential code runs one step at a time, in order",
  },
  paired:
    "A robot starts facing up. Code: (1) move forward 3 steps; (2) turn left; (3) move forward 2 steps. -> The robot moves 3 + 2 = 5 steps in total and ends facing left: follow each command in order, and turns do not add steps.",
  faded:
    "A robot follows this code: (1) move forward 4 steps; (2) move forward 1 step. The robot moves ___ steps in total. -> 5",
};

export const ONG1U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What does it mean when events are sequential?",
    choices: [
      "They happen one after another, in order",
      "They all happen at the same time",
      "They happen in any order at all",
    ],
    answer: "They happen one after another, in order",
    hints: [
      "Think about the robot code: first one command, then the next.",
      "Sequential is about the ORDER of events.",
      "Pick the choice about one event after another.",
    ],
    wrongFeedback:
      "Sequential events happen one after another, in order - first step 1, then step 2, then step 3. Events at the same time are a different idea, and random order would make the code impossible to follow.",
  },
  {
    n: 2, type: "short",
    question: "Follow this code: (1) move forward 2 steps; (2) move forward 3 steps. How many steps does the robot move in total?",
    answer: "5 steps", accept: ["5", "five steps", "5 steps forward"],
    hints: [
      "There are two move commands. Add them together.",
      "The first move is 2 steps and the second move is 3 steps.",
      "2 + 3 = 5 steps in total.",
    ],
    wrongFeedback:
      "Add the two moves in order: 2 steps + 3 steps = 5 steps in total.",
  },
  {
    n: 3, type: "mc",
    question: "Amara wants her character to clap FIRST and jump SECOND. Which code does that?",
    choices: [
      "jump; then clap",
      "clap; then spin",
      "clap; then jump",
    ],
    answer: "clap; then jump",
    hints: [
      "The code must start with clap.",
      "After clap, the next action must be jump - not spin, and not jump first.",
      "Look for: clap first, jump second.",
    ],
    wrongFeedback:
      "Sequential code runs in order, so the first command is what happens first. Amara needs clap first and jump second: 'clap; then jump'. The first choice jumps first, and the second choice spins instead of jumping.",
  },
  {
    n: 4, type: "short",
    question: "A character starts facing up. Follow this code: (1) turn right; (2) turn right. Which way is the character facing now: up, right, down, or left?",
    answer: "Down", accept: ["down", "facing down", "south"],
    hints: [
      "Start facing up. Turn right once - now the character faces right.",
      "Turn right one more time from facing right.",
      "Up, then right, then down - the character faces down.",
    ],
    wrongFeedback:
      "Trace the turns in order: start facing up, one right turn faces right, a second right turn faces down. So the character ends facing down.",
  },
  {
    n: 5, type: "mc",
    question: "Ben wants code that FIRST opens a book and THEN reads a page. Which code is correct?",
    choices: [
      "read a page; then open the book",
      "open the book; then read a page",
      "open the book; then close the book",
    ],
    answer: "open the book; then read a page",
    hints: [
      "In sequential code, the first command happens first.",
      "Ben needs 'open the book' to come before 'read a page'.",
      "Pick the code with open first and read second.",
    ],
    wrongFeedback:
      "The first command in the code happens first. Ben needs to open the book before reading it: 'open the book; then read a page'. Reading before opening does not work, and closing the book is not reading.",
  },
  {
    n: 6, type: "mc",
    question: "Follow this code: (1) jump 2 times; (2) clap 3 times. How many actions happen in total?",
    choices: ["5 actions", "6 actions", "3 actions"],
    answer: "5 actions",
    hints: [
      "Count the jumps and the claps, then add them.",
      "There are 2 jumps and 3 claps.",
      "2 + 3 = 5 actions in total.",
    ],
    wrongFeedback:
      "The code does 2 jumps and then 3 claps. 2 + 3 = 5 actions in total.",
  },
  {
    n: 7, type: "short",
    question: "Follow this code: (1) step forward 2 steps; (2) step back 1 step. How many steps forward of the start line is the robot at the end?",
    answer: "1 step", accept: ["1", "one step", "1 step forward"],
    hints: [
      "Start at 0. First move forward 2.",
      "Then step back 1: 2 - 1.",
      "2 forward and 1 back leaves the robot 1 step forward of the start.",
    ],
    wrongFeedback:
      "Go forward 2 steps, then back 1 step: 2 - 1 = 1. The robot ends 1 step forward of where it started.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A robot starts facing up and follows this code: (1) move forward 4 steps; (2) turn right; (3) move forward 2 steps. How many steps does the robot move in total? (b) Which way is the robot facing at the end: up, right, down, or left?",
    answer: "(a) 6 steps (b) Right",
    accept: ["6 steps; right", "6 and right", "6 steps, facing right"],
    hints: [
      "For (a): add the two move commands - the turn adds no steps. For (b): the robot starts facing up and turns right once.",
      "(a) 4 + 2 = 6 steps. (b) One right turn from up points right.",
      "(a) 6 steps. (b) Right.",
    ],
    wrongFeedback:
      "Part (a): the moves are 4 steps and 2 steps, and the turn in between adds no steps, so 4 + 2 = 6 steps. Part (b): the robot started facing up and made one right turn, so it ends facing right.",
  },
  {
    n: 9, type: "mc",
    question: "Follow this code: (1) blink; (2) blink; (3) blink; (4) smile. How many times does the character blink?",
    choices: ["2 times", "4 times", "3 times"],
    answer: "3 times",
    hints: [
      "Count only the blink commands, in order.",
      "Blink appears in steps 1, 2 and 3. Step 4 is a smile, not a blink.",
      "There are 3 blink commands.",
    ],
    wrongFeedback:
      "Count the blink commands one by one: step 1, step 2 and step 3 are blinks - 3 blinks. Step 4 is a smile, so it does not count as a blink.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo's code is: (1) move forward 3 steps; (2) move forward 1 step. Leo says, 'My code moves the robot 5 steps in total.' Is Leo correct?",
    choices: [
      "Yes - 3 steps and 1 step make 5 steps",
      "No - the code moves the robot 3 steps in total",
      "No - the code moves the robot 4 steps in total",
    ],
    answer: "No - the code moves the robot 4 steps in total",
    hints: [
      "Add the two move commands yourself: 3 + 1.",
      "3 + 1 is not 5, and it is not just 3 either - both moves count.",
      "3 + 1 = 4 steps in total, so Leo is not correct.",
    ],
    wrongFeedback:
      "Trace the code: 3 steps + 1 step = 4 steps in total. Leo said 5, so Leo is not correct - he added wrong.",
  },
];
