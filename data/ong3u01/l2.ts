// Lesson ONG3U01 L2 - ON G3 C3.2 "read and alter existing code, including
// code that involves sequential, concurrent, and repeating events, and
// describe how changes to the code affect the outcomes."
import type { PracticeItem } from "../u04";
import type { ONG3U01LessonData } from "./index";

export const ONG3U01L2_GOAL =
  "I can read code with repeat loops, change the repeat count or the commands inside, and describe how the change affects the outcome.";

export const ONG3U01L2_VOCAB = [
  { term: "Alter", def: "to change part of the code. In a loop you can change the repeat count or change the commands inside the loop." },
  { term: "Repeat count", def: "the number in a repeat command that says how many times the loop runs." },
  { term: "Outcome", def: "what happens when the code runs - here, usually a total you can calculate." },
];

export const ONG3U01L2_TEACHING: ONG3U01LessonData["teaching"] = {
  workedExample:
    "Original code: repeat 3 times: move forward 2 steps. Trace it: 3 loops x 2 steps = 6 steps in total. Now alter the code: change the repeat count from 3 to 5. New code: repeat 5 times: move forward 2 steps. New total: 5 x 2 = 10 steps. The character moves 10 - 6 = 4 more steps than before. The commands inside the loop did not change - only how many times they run - so each loop still moves 2 steps, but there are more loops.",
  selfExplanation: {
    prompt: "In the worked example, the total grew from 6 steps to 10 steps. What exactly caused the increase?",
    choices: [
      "Each loop started moving more steps than before, so every loop covered extra distance",
      "The repeat count grew from 3 to 5, so the same 2-step loop ran 2 more times",
      "The character got faster, so each of its steps counted double toward the total",
    ],
    answer: "The repeat count grew from 3 to 5, so the same 2-step loop ran 2 more times",
  },
  paired:
    "Original code: repeat 2 times: clap 3 times. Total: 2 x 3 = 6 claps. Altered code: repeat 4 times: clap 3 times. -> New total: 4 x 3 = 12 claps - the repeat count doubled, so the total doubled too.",
  faded:
    "Original code: repeat 4 times: jump 1 time. Total: 4 jumps. Altered code: repeat 6 times: jump 1 time. The character now jumps ___ more times than before. -> 2",
};

export const ONG3U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "In the code 'repeat 4 times: move forward 2 steps', what happens if you change ONLY the repeat count to 7?",
    choices: [
      "Each loop moves 7 steps instead of 2",
      "The code stops working completely",
      "The loop runs 7 times, and each loop still moves 2 steps",
    ],
    answer: "The loop runs 7 times, and each loop still moves 2 steps",
    hints: [
      "The repeat count controls how many times the loop runs - nothing else.",
      "The command inside the loop was not touched.",
      "Only the number of loops changes: 7 loops of 2 steps each.",
    ],
    wrongFeedback:
      "The repeat count only sets how many times the loop runs. Changing it to 7 gives 7 loops, and the command inside still moves 2 steps each loop. The steps inside a loop change only if you change the inside command itself.",
  },
  {
    n: 2, type: "short",
    question: "Original code: repeat 3 times: move forward 2 steps. The repeat count is altered to 6. How many steps are moved in total now?",
    answer: "12 steps", accept: ["12", "twelve steps"],
    hints: [
      "Use the new repeat count with the same inside command.",
      "New code: 6 loops, each moving 2 steps.",
      "6 x 2 = 12 steps in total.",
    ],
    wrongFeedback:
      "With the repeat count changed to 6, the total is 6 loops x 2 steps = 12 steps.",
  },
  {
    n: 3, type: "short",
    question: "Original code: repeat 4 times: clap 2 times (8 claps in total). The repeat count is altered to 7. How many MORE claps happen now than before?",
    answer: "6 more claps", accept: ["6", "six more claps"],
    hints: [
      "Find the new total first: 7 loops x 2 claps.",
      "New total: 14 claps. Original total: 8 claps.",
      "14 - 8 = 6 more claps.",
    ],
    wrongFeedback:
      "The new total is 7 x 2 = 14 claps. The original total was 8 claps, so 14 - 8 = 6 more claps happen now.",
  },
  {
    n: 4, type: "mc",
    question: "Zoe wants her code to move a character 12 steps in total. Her code is: repeat 3 times: move forward 3 steps (9 steps in total). Which change fixes her code?",
    choices: [
      "Change the inside command to 'move forward 4 steps'",
      "Change the repeat count to 2",
      "Add a turn right command inside the loop",
    ],
    answer: "Change the inside command to 'move forward 4 steps'",
    hints: [
      "Check each change: 3 loops of 4 steps, 2 loops of 3 steps, or 3 loops of 3 steps plus turns.",
      "Turns do not add steps, and fewer loops means fewer steps.",
      "3 x 4 = 12 steps - changing the inside move to 4 steps works.",
    ],
    wrongFeedback:
      "Changing the inside command to 4 steps gives 3 x 4 = 12 steps. A repeat count of 2 gives only 6 steps, and a turn adds no steps at all, so the total would stay 9.",
  },
  {
    n: 5, type: "short",
    question: "Code: repeat 5 times: move forward 2 steps. The inside command is altered to 'move forward 4 steps'. How many steps are moved in total now?",
    answer: "20 steps", accept: ["20", "twenty steps"],
    hints: [
      "The repeat count stays 5. Only the steps in each loop changed.",
      "New code: 5 loops of 4 steps each.",
      "5 x 4 = 20 steps in total.",
    ],
    wrongFeedback:
      "The loop still runs 5 times, but each loop now moves 4 steps: 5 x 4 = 20 steps in total.",
  },
  {
    n: 6, type: "mc",
    question: "When the flag is clicked, a cat runs 'repeat 3 times: jump' at the same time as a drum beats 4 times. The cat's repeat count is altered to 5. What happens to the drum?",
    choices: [
      "The drum now beats 5 times too",
      "The drum stops beating",
      "The drum still beats 4 times - its code did not change",
    ],
    answer: "The drum still beats 4 times - its code did not change",
    hints: [
      "The cat and the drum have separate codes running at the same time.",
      "The change was made only inside the cat's code.",
      "Unchanged code gives an unchanged outcome: still 4 beats.",
    ],
    wrongFeedback:
      "The drum's code was not altered, so the drum still beats 4 times. Changing the cat's repeat count changes only the cat's jumps (now 5), because concurrent codes run independently.",
  },
  {
    n: 7, type: "short",
    question: "Code: (1) move forward 1 step; (2) repeat 3 times: move forward 2 steps. The repeat count is altered to 4. How many steps are moved in total now?",
    answer: "9 steps", accept: ["9", "nine steps"],
    hints: [
      "Command 1 did not change: still 1 step.",
      "The loop now moves 4 x 2 = 8 steps.",
      "1 + 8 = 9 steps in total.",
    ],
    wrongFeedback:
      "The first command still moves 1 step, and the altered loop moves 4 x 2 = 8 steps. 1 + 8 = 9 steps in total.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Original code: repeat 3 times: move forward 4 steps. The repeat count is altered to 5. (a) How many steps are moved in total now? (b) How many more steps is that than the original code?",
    answer: "(a) 20 steps (b) 8 more steps",
    accept: ["20 steps; 8 more steps", "20 and 8 more", "20 steps, 8 more than before"],
    hints: [
      "For (a): new code is 5 loops of 4 steps. For (b): the original total was 3 x 4 = 12 steps.",
      "(a) 5 x 4 = 20 steps. (b) Compare 20 with 12.",
      "(a) 20 steps. (b) 20 - 12 = 8 more steps.",
    ],
    wrongFeedback:
      "Part (a): the altered code runs 5 loops of 4 steps: 5 x 4 = 20 steps. Part (b): the original total was 3 x 4 = 12 steps, and 20 - 12 = 8, so the character moves 8 more steps than before.",
  },
  {
    n: 9, type: "mc",
    question: "Code: repeat 6 times: hop 2 times. Which change makes the total number of hops SMALLER?",
    choices: [
      "Change the repeat count to 2",
      "Change the inside command to 'hop 5 times'",
      "Add an extra hop command after the loop",
    ],
    answer: "Change the repeat count to 2",
    hints: [
      "The original total is 6 x 2 = 12 hops. Check each change against 12.",
      "More hops per loop or extra hops after the loop both make the total bigger.",
      "2 loops of 2 hops is only 4 hops - smaller than 12.",
    ],
    wrongFeedback:
      "The original total is 12 hops. Changing the repeat count to 2 gives 2 x 2 = 4 hops, which is smaller. Hopping 5 times per loop gives 30 hops, and adding an extra hop also grows the total.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question:
      "Ben says, 'If you double the repeat count and keep the inside command the same, the total doubles too. Look: repeat 2 times: move 3 steps gives 6 steps, and repeat 4 times: move 3 steps gives 12 steps.' Is Ben correct?",
    choices: [
      "No - the total stays 6 steps no matter the repeat count",
      "No - doubling the repeat count adds only 2 steps",
      "Yes - 2 x 3 = 6 and 4 x 3 = 12, so the total doubled",
    ],
    answer: "Yes - 2 x 3 = 6 and 4 x 3 = 12, so the total doubled",
    hints: [
      "Check Ben's two totals yourself by multiplying.",
      "2 loops of 3 is 6. 4 loops of 3 is 12. Is 12 double 6?",
      "Yes - 12 is exactly double 6, so Ben is correct.",
    ],
    wrongFeedback:
      "Ben's arithmetic checks out: 2 x 3 = 6 steps and 4 x 3 = 12 steps, and 12 is double 6. When the inside command stays the same, doubling the repeat count doubles the total, so Ben is correct.",
  },
];
