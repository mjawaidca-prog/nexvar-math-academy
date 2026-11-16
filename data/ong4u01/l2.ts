// Lesson ONG4U01 L2 - ON G4 C3.2 "read and alter existing code, including
// code that involves sequential, concurrent, repeating, and nested events,
// and describe how changes to the code affect the outcomes."
import type { PracticeItem } from "../u04";
import type { ONG4U01LessonData } from "./index";

export const ONG4U01L2_GOAL =
  "I can read nested code, change the inner or outer repeat count, and describe how the change affects the outcome.";

export const ONG4U01L2_VOCAB = [
  { term: "Alter", def: "to change part of the code. In nested code you can change the outer count, the inner count, or the command inside." },
  { term: "Outer loop", def: "the loop on the outside. Changing its repeat count changes how many times the whole inner loop starts over." },
  { term: "Inner loop", def: "the loop inside the outer loop. Changing its repeat count changes the work done in every single outer run." },
];

export const ONG4U01L2_TEACHING: ONG4U01LessonData["teaching"] = {
  workedExample:
    "Original code: repeat 2 times: [ repeat 3 times: move forward 1 step ]. Total: 2 outer runs x 3 steps = 6 steps. Now alter the code: change the OUTER repeat count from 2 to 4. New code: repeat 4 times: [ repeat 3 times: move forward 1 step ]. New total: 4 x 3 = 12 steps - exactly double the original 6. The inner loop did not change: it still moves 3 steps every time it runs. Changing the outer count changes how many times the whole inner loop runs.",
  selfExplanation: {
    prompt: "In the worked example, why did the total exactly double when the outer count changed from 2 to 4?",
    choices: [
      "Because each step became 2 steps long, so the same loops covered twice the distance",
      "Because the inner loop ran twice as many times, doing the same 3 steps each time",
      "Because 4 is always double every other number used as a repeat count",
    ],
    answer: "Because the inner loop ran twice as many times, doing the same 3 steps each time",
  },
  paired:
    "Original code: repeat 3 times: [ repeat 2 times: clap 1 time ]. Total: 3 x 2 = 6 claps. Altered code: change the INNER repeat count from 2 to 4. -> New total: 3 x 4 = 12 claps - each outer run now claps 4 times instead of 2.",
  faded:
    "Original code: repeat 4 times: [ repeat 2 times: jump 1 time ]. Total: 8 jumps. Altered code: change the outer repeat count to 2. The total now decreases by ___ jumps. -> 4",
};

export const ONG4U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "In nested code 'repeat 3 times: [ repeat 2 times: move 1 step ]', what happens if you change ONLY the outer repeat count to 6?",
    choices: [
      "The inner loop starts over 6 times instead of 3, and each start still moves 2 steps",
      "Each inner loop suddenly moves 6 steps",
      "The code runs one single loop of 6 steps and the inner loop disappears",
    ],
    answer: "The inner loop starts over 6 times instead of 3, and each start still moves 2 steps",
    hints: [
      "The outer count controls how many times the inner loop starts.",
      "The inner loop's own count was not touched.",
      "Only the number of inner-loop starts changes: 6 starts of 2 steps each.",
    ],
    wrongFeedback:
      "The outer repeat count sets how many times the inner loop runs from the beginning. Changing it to 6 gives 6 inner-loop runs, and each run still moves 2 steps because the inner count did not change.",
  },
  {
    n: 2, type: "short",
    question: "Original code: repeat 3 times: [ repeat 2 times: move forward 1 step ]. The OUTER repeat count is altered to 5. How many steps are moved in total now?",
    answer: "10 steps", accept: ["10", "ten steps"],
    hints: [
      "Use the new outer count with the unchanged inner count.",
      "New code: 5 outer runs, each moving 2 steps.",
      "5 x 2 = 10 steps in total.",
    ],
    wrongFeedback:
      "With the outer count changed to 5, the total is 5 outer runs x 2 steps per run = 10 steps.",
  },
  {
    n: 3, type: "short",
    question: "Original code: repeat 3 times: [ repeat 2 times: clap 1 time ]. The INNER repeat count is altered to 4. How many claps happen in total now?",
    answer: "12 claps", accept: ["12", "twelve claps"],
    hints: [
      "The outer count stays 3. Only the claps in each outer run changed.",
      "Each outer run now claps 4 times.",
      "3 x 4 = 12 claps in total.",
    ],
    wrongFeedback:
      "The outer loop still runs 3 times, but each run now claps 4 times: 3 x 4 = 12 claps in total.",
  },
  {
    n: 4, type: "mc",
    question: "Imran wants his nested code to move a character 12 steps in total. His code is: repeat 2 times: [ repeat 3 times: move forward 1 step ] (6 steps in total). Which change fixes his code?",
    choices: [
      "Change the inner repeat count to 5",
      "Change the outer repeat count to 4",
      "Change the inside command to 'move forward 3 steps'",
    ],
    answer: "Change the outer repeat count to 4",
    hints: [
      "Check each change by multiplying: 2 x 5, 4 x 3, and 2 x 3 runs of 3 steps.",
      "2 x 5 = 10 steps, and moving 3 steps per inner repeat gives 2 x 3 x 3 = 18 steps.",
      "4 x 3 = 12 steps - changing the outer count to 4 works.",
    ],
    wrongFeedback:
      "Changing the outer count to 4 gives 4 x 3 = 12 steps. Changing the inner count to 5 gives only 2 x 5 = 10 steps, and moving 3 steps inside gives 2 x 3 x 3 = 18 steps - both miss 12.",
  },
  {
    n: 5, type: "short",
    question: "Original code: repeat 2 times: [ repeat 2 times: hop 1 time ] (4 hops in total). The INNER repeat count is altered to 5. How many MORE hops happen now than before?",
    answer: "6 more hops", accept: ["6", "six more hops"],
    hints: [
      "Find the new total first: 2 outer runs x 5 hops per run.",
      "New total: 10 hops. Original total: 4 hops.",
      "10 - 4 = 6 more hops.",
    ],
    wrongFeedback:
      "The new total is 2 x 5 = 10 hops. The original total was 4 hops, so 10 - 4 = 6 more hops happen now.",
  },
  {
    n: 6, type: "mc",
    question: "Code: repeat 3 times: [ repeat 2 times: move forward 1 step ] (6 steps in total). The inside command is altered to 'move forward 2 steps'. What is the effect on the total?",
    choices: [
      "The total stays 6 steps",
      "The total becomes 7 steps",
      "The total doubles to 12 steps",
    ],
    answer: "The total doubles to 12 steps",
    hints: [
      "Every single inner repeat now moves 2 steps instead of 1.",
      "New total: 3 outer runs x 2 inner repeats x 2 steps.",
      "3 x 2 x 2 = 12 steps - double the original 6.",
    ],
    wrongFeedback:
      "Each inner repeat now moves twice as far, so every part of the total doubles: 3 x 2 x 2 = 12 steps, which is double the original 6 steps.",
  },
  {
    n: 7, type: "short",
    question: "Code: (1) move forward 2 steps; (2) repeat 2 times: [ repeat 3 times: move forward 1 step ]. The OUTER repeat count in part (2) is altered to 3. How many steps are moved in total now?",
    answer: "11 steps", accept: ["11", "eleven steps"],
    hints: [
      "Part (1) did not change: still 2 steps.",
      "The nested part now moves 3 outer runs x 3 steps = 9 steps.",
      "2 + 9 = 11 steps in total.",
    ],
    wrongFeedback:
      "The first command still moves 2 steps, and the altered nested part moves 3 x 3 = 9 steps. 2 + 9 = 11 steps in total.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Original code: repeat 4 times: [ repeat 2 times: step forward 1 ]. The INNER repeat count is altered to 3. (a) How many steps are moved in total now? (b) How many more steps is that than the original code?",
    answer: "(a) 12 steps (b) 4 more steps",
    accept: ["12 steps; 4 more steps", "12 and 4 more", "12 steps, 4 more than before"],
    hints: [
      "For (a): outer count stays 4, inner count is now 3. For (b): the original total was 4 x 2 = 8 steps.",
      "(a) 4 x 3 = 12 steps. (b) Compare 12 with the original 8.",
      "(a) 12 steps. (b) 12 - 8 = 4 more steps.",
    ],
    wrongFeedback:
      "Part (a): the altered code moves 4 outer runs x 3 steps = 12 steps. Part (b): the original total was 4 x 2 = 8 steps, and 12 - 8 = 4, so the character moves 4 more steps than before.",
  },
  {
    n: 9, type: "mc",
    question: "Code: repeat 4 times: [ repeat 3 times: hop 1 time ] (12 hops in total). Which change makes the total number of hops SMALLER?",
    choices: [
      "Change the outer repeat count to 6",
      "Change the inner repeat count to 1",
      "Change the inside command to 'hop 2 times'",
    ],
    answer: "Change the inner repeat count to 1",
    hints: [
      "Check each new total against the original 12 hops.",
      "A bigger outer count and more hops inside both grow the total.",
      "4 x 1 = 4 hops - changing the inner count to 1 makes the total smaller.",
    ],
    wrongFeedback:
      "Changing the inner count to 1 gives 4 x 1 = 4 hops, which is smaller than 12. An outer count of 6 gives 18 hops, and hopping 2 times inside gives 24 hops - both are bigger.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question:
      "Sana says, 'Changing ONLY the outer repeat count from 3 to 6 in the code repeat 3 times: [ repeat 2 times: move 1 step ] doubles the total, from 6 steps to 12 steps.' Is Sana correct?",
    choices: [
      "Yes - the inner loop runs twice as many times, so the total doubles to 12 steps",
      "No - the total stays 6 steps because the inner loop did not change",
      "No - the total becomes 8 steps, because 6 + 2 = 8",
    ],
    answer: "Yes - the inner loop runs twice as many times, so the total doubles to 12 steps",
    hints: [
      "Work out both totals: 3 x 2 and 6 x 2.",
      "Original: 6 steps. New: 12 steps. Is 12 double 6?",
      "Yes - the outer count doubled, so the whole inner loop ran twice as often.",
    ],
    wrongFeedback:
      "Original total: 3 x 2 = 6 steps. New total: 6 x 2 = 12 steps. The outer count doubled from 3 to 6, so the inner loop ran twice as many times and the total doubled. Sana is correct.",
  },
];
