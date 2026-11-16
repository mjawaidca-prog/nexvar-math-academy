// Lesson ONG3U01 L1 - ON G3 C3.1 "solve problems and create computational
// representations of mathematical situations by writing and executing code,
// including code that involves sequential, concurrent, and repeating events."
import type { PracticeItem } from "../u04";
import type { ONG3U01LessonData } from "./index";

export const ONG3U01L1_GOAL =
  "I can write and follow code with repeating events, using a repeat loop to do the same commands over and over.";

export const ONG3U01L1_VOCAB = [
  { term: "Repeat (loop)", def: "a command that runs the commands inside it over and over, a set number of times. 'Repeat 4 times' runs the inside commands 4 times." },
  { term: "Repeating event", def: "an event that happens again and again, like a move that a loop runs many times." },
  { term: "Concurrent events", def: "events that happen at the same time, like music playing while a character moves." },
];

export const ONG3U01L1_TEACHING: ONG3U01LessonData["teaching"] = {
  workedExample:
    "Code: repeat 4 times: move forward 2 steps. Trace it loop by loop. Loop 1: move 2 steps. Loop 2: move 2 steps. Loop 3: move 2 steps. Loop 4: move 2 steps. Total: 2 + 2 + 2 + 2 = 8 steps. A faster way: the total is the repeat count times the steps in each loop, 4 x 2 = 8 steps. Multiplying works because every loop does exactly the same commands, so the total is just equal groups added up.",
  selfExplanation: {
    prompt: "Why can we find the total for 'repeat 4 times: move 2 steps' by multiplying 4 x 2?",
    choices: [
      "Because every loop moves the same 2 steps, making 4 equal groups of 2",
      "Because multiplication is always the answer in coding questions",
      "Because the robot moves faster when we multiply",
    ],
    answer: "Because every loop moves the same 2 steps, making 4 equal groups of 2",
  },
  paired:
    "Code: repeat 3 times: clap 2 times. -> Total claps: 3 loops x 2 claps in each loop = 6 claps. Each loop claps the same number of times, so multiply.",
  faded:
    "Code: repeat 5 times: move forward 2 steps. The character moves ___ steps in total. -> 10",
};

export const ONG3U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What does the command 'repeat 3 times: jump' do?",
    choices: [
      "It jumps 1 time, very high",
      "It runs the jump command 3 times",
      "It waits 3 minutes, then jumps",
    ],
    answer: "It runs the jump command 3 times",
    hints: [
      "The number in a repeat command tells how many times the inside commands run.",
      "Repeat 3 times means do it, do it, do it.",
      "The jump runs 3 times in total.",
    ],
    wrongFeedback:
      "A repeat command runs the commands inside it the stated number of times. 'Repeat 3 times: jump' jumps 3 times - not once, and not after a wait.",
  },
  {
    n: 2, type: "short",
    question: "Follow this code: repeat 4 times: move forward 2 steps. How many steps does the character move in total?",
    answer: "8 steps", accept: ["8", "eight steps"],
    hints: [
      "Each loop moves 2 steps, and there are 4 loops.",
      "Multiply: repeat count x steps in each loop.",
      "4 x 2 = 8 steps in total.",
    ],
    wrongFeedback:
      "Every loop moves the same 2 steps, so multiply: 4 loops x 2 steps = 8 steps in total.",
  },
  {
    n: 3, type: "short",
    question: "Follow this code: repeat 3 times: clap 2 times. How many claps happen in total?",
    answer: "6 claps", accept: ["6", "six claps"],
    hints: [
      "Each loop claps 2 times. How many loops are there?",
      "There are 3 loops of 2 claps each.",
      "3 x 2 = 6 claps in total.",
    ],
    wrongFeedback:
      "Each of the 3 loops claps 2 times, so the total is 3 x 2 = 6 claps.",
  },
  {
    n: 4, type: "mc",
    question: "A character follows this code: repeat 4 times: (move forward 3 steps; turn right). How many steps does the character move forward in total?",
    choices: ["7 steps", "4 steps", "12 steps"],
    answer: "12 steps",
    hints: [
      "The turn does not add steps. Only the move counts, and it runs every loop.",
      "Each loop moves 3 steps, and there are 4 loops.",
      "4 x 3 = 12 steps in total.",
    ],
    wrongFeedback:
      "Each loop moves 3 steps (the turn adds no steps), and the loop runs 4 times: 4 x 3 = 12 steps in total.",
  },
  {
    n: 5, type: "short",
    question: "Follow this code: (1) move forward 2 steps; (2) repeat 3 times: move forward 2 steps. How many steps does the robot move in total?",
    answer: "8 steps", accept: ["8", "eight steps"],
    hints: [
      "Do the sequential command first, then the loop.",
      "Command 1 moves 2 steps. The loop moves 3 x 2 = 6 steps.",
      "2 + 6 = 8 steps in total.",
    ],
    wrongFeedback:
      "Add both parts: the first command moves 2 steps, and the loop moves 3 x 2 = 6 steps. 2 + 6 = 8 steps in total.",
  },
  {
    n: 6, type: "mc",
    question: "When the flag is clicked, two codes start at the same time. Frog code: repeat 3 times: hop 1 time. Bird code: sing 4 notes. How many hops and notes happen altogether?",
    choices: ["4", "7", "12"],
    answer: "7",
    hints: [
      "Find the frog's hops first: repeat 3 times hop 1 time.",
      "The frog hops 3 x 1 = 3 times. The bird sings 4 notes.",
      "3 + 4 = 7 hops and notes altogether.",
    ],
    wrongFeedback:
      "The frog hops 3 x 1 = 3 times, and the bird sings 4 notes at the same time. 3 + 4 = 7 hops and notes altogether.",
  },
  {
    n: 7, type: "short",
    question: "Follow this code: repeat 5 times: move forward 3 steps. How many steps does the character move in total?",
    answer: "15 steps", accept: ["15", "fifteen steps"],
    hints: [
      "Multiply the repeat count by the steps in each loop.",
      "There are 5 loops, and each loop moves 3 steps.",
      "5 x 3 = 15 steps in total.",
    ],
    wrongFeedback:
      "Every loop moves 3 steps and there are 5 loops: 5 x 3 = 15 steps in total.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Follow this code: repeat 4 times: move forward 3 steps. How many steps are moved in total? (b) To find the total, did you add the repeat count and the steps (4 + 3), or multiply them (4 x 3)? Answer 'adding' or 'multiplying'.",
    answer: "(a) 12 steps (b) Multiplying",
    accept: ["12 steps; multiplying", "12 and multiplying", "12 steps, multiplying"],
    hints: [
      "For (a): each loop moves 3 steps and there are 4 loops. For (b): equal groups are found by which operation?",
      "(a) 4 groups of 3 steps. (b) Equal groups of the same size are multiplied.",
      "(a) 12 steps. (b) Multiplying.",
    ],
    wrongFeedback:
      "Part (a): 4 loops of 3 steps each is 12 steps. Part (b): because every loop is the same size, the total is found by multiplying (4 x 3 = 12), not by adding 4 + 3 = 7.",
  },
  {
    n: 9, type: "mc",
    question: "Which code makes a character move 10 steps in total?",
    choices: [
      "repeat 2 times: move forward 3 steps",
      "repeat 5 times: move forward 2 steps",
      "repeat 4 times: move forward 4 steps",
    ],
    answer: "repeat 5 times: move forward 2 steps",
    hints: [
      "Multiply the repeat count by the steps for each choice.",
      "Choice 1 gives 2 x 3 = 6. Choice 3 gives 4 x 4 = 16.",
      "5 x 2 = 10 steps - that is the match.",
    ],
    wrongFeedback:
      "Check each total: 2 x 3 = 6 steps, 5 x 2 = 10 steps, 4 x 4 = 16 steps. Only 'repeat 5 times: move forward 2 steps' makes exactly 10 steps.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ali follows this code: repeat 3 times: move forward 2 steps. Ali says, 'The total is 5 steps, because 3 + 2 = 5.' Is Ali correct?",
    choices: [
      "Yes - 3 + 2 = 5 steps",
      "No - the total is 6 steps, because 3 loops of 2 steps is 3 x 2",
      "No - the total is 3 steps, because only the first loop counts",
    ],
    answer: "No - the total is 6 steps, because 3 loops of 2 steps is 3 x 2",
    hints: [
      "Trace the loop: loop 1 moves 2, loop 2 moves 2, loop 3 moves 2.",
      "Adding 2 + 2 + 2 is the same as multiplying 3 x 2.",
      "The total is 6 steps, so Ali's adding of 3 + 2 was the wrong method.",
    ],
    wrongFeedback:
      "Each loop really runs: 2 + 2 + 2 = 6 steps, which is 3 x 2 = 6. Ali added the repeat count to the step size (3 + 2), which is not how loops work, so Ali is not correct.",
  },
];
