// Lesson ONG1U01 L2 - ON G1 C3.2 "read and alter existing code, including
// code that involves sequential events, and describe how changes to the
// code affect the outcomes."
import type { PracticeItem } from "../u04";
import type { ONG1U01LessonData } from "./index";

export const ONG1U01L2_GOAL =
  "I can read sequential code, change part of it, and describe how the change affects what happens.";

export const ONG1U01L2_VOCAB = [
  { term: "Alter", def: "to change part of the code, like changing a number or swapping a command." },
  { term: "Outcome", def: "what happens when the code runs - the result of all the commands together." },
  { term: "Error", def: "a mistake in the code that makes the outcome different from what was wanted." },
];

export const ONG1U01L2_TEACHING: ONG1U01LessonData["teaching"] = {
  workedExample:
    "Original code: (1) move forward 2 steps; (2) clap 1 time. The robot moves 2 steps and claps once. Now alter the code: change command 1 to 'move forward 5 steps'. New code: (1) move forward 5 steps; (2) clap 1 time. Trace the new code: the robot now moves 5 steps - that is 3 more steps than before - and it still claps 1 time, because command 2 did not change. Changing one command changes only the part of the outcome that command controls.",
  selfExplanation: {
    prompt: "In the worked example, why does the robot still clap exactly 1 time after the change?",
    choices: [
      "Because clapping always happens 1 time in every code",
      "Because the change made the robot too tired to clap more",
      "Because only command 1 changed - the clap command stayed the same",
    ],
    answer: "Because only command 1 changed - the clap command stayed the same",
  },
  paired:
    "Original code: jump 1 time. Altered code: jump 3 times. -> The character now jumps 3 times instead of 1 - that is 2 more jumps, because the number in the jump command changed from 1 to 3.",
  faded:
    "Original code: spin 2 times. Altered code: spin 4 times. The character now spins ___ more times than before. -> 2",
};

export const ONG1U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What does it mean to alter code?",
    choices: [
      "To delete all the code and start with nothing",
      "To change part of the code",
      "To read the code out loud",
    ],
    answer: "To change part of the code",
    hints: [
      "Altering is about making a change to code that already exists.",
      "You do not have to delete everything or just read it.",
      "Alter means change part of the code.",
    ],
    wrongFeedback:
      "To alter code means to change part of it - for example, changing 'move 2 steps' to 'move 5 steps'. The rest of the code stays as it was.",
  },
  {
    n: 2, type: "short",
    question: "Original code: move forward 3 steps. The code is altered to: move forward 6 steps. How many MORE steps does the robot move now?",
    answer: "3 more steps", accept: ["3", "three more steps", "3 steps more"],
    hints: [
      "Compare the new number of steps with the old number.",
      "New: 6 steps. Old: 3 steps. Subtract: 6 - 3.",
      "6 - 3 = 3 more steps.",
    ],
    wrongFeedback:
      "The robot used to move 3 steps and now moves 6 steps. 6 - 3 = 3, so it moves 3 more steps than before.",
  },
  {
    n: 3, type: "mc",
    question: "Code: (1) clap 2 times; (2) jump 1 time. The code is altered: command 1 becomes 'clap 5 times'. How many actions happen in total now?",
    choices: ["3 actions", "6 actions", "7 actions"],
    answer: "6 actions",
    hints: [
      "Use the NEW code: clap 5 times, then jump 1 time.",
      "Add the new claps and the jumps: 5 + 1.",
      "5 + 1 = 6 actions in total.",
    ],
    wrongFeedback:
      "After the change, the code claps 5 times and jumps 1 time. 5 + 1 = 6 actions in total. The old clap number (2) no longer counts.",
  },
  {
    n: 4, type: "short",
    question: "A character starts facing up. Original code: turn right. The code is altered to: turn left. Which way is the character facing now: up, right, down, or left?",
    answer: "Left", accept: ["left", "facing left", "west"],
    hints: [
      "Use the altered code, not the original code.",
      "The character starts facing up and makes one left turn.",
      "One left turn from up points left.",
    ],
    wrongFeedback:
      "The altered code says turn left. Starting facing up, one left turn makes the character face left. The original 'turn right' was replaced, so it no longer happens.",
  },
  {
    n: 5, type: "mc",
    question: "Nia wants her robot to move 4 steps in total. Her code is: (1) move forward 2 steps; (2) move forward 1 step. Which change fixes her code?",
    choices: [
      "Change command 2 to 'move forward 2 steps'",
      "Change command 1 to 'turn right'",
      "Change command 2 to 'move forward 0 steps'",
    ],
    answer: "Change command 2 to 'move forward 2 steps'",
    hints: [
      "The code now moves 2 + 1 = 3 steps. Nia wants 4 steps - 1 more step.",
      "Only a change that adds exactly 1 more step will fix it.",
      "Changing command 2 from 1 step to 2 steps makes 2 + 2 = 4.",
    ],
    wrongFeedback:
      "The code moves 3 steps now, so it needs 1 more step. Changing command 2 to 'move forward 2 steps' gives 2 + 2 = 4 steps. Turning right adds no steps, and moving 0 steps makes the total smaller.",
  },
  {
    n: 6, type: "short",
    question: "Code: (1) draw 3 stars; (2) draw 2 circles. The code is altered: command 1 becomes 'draw 5 stars'. How many shapes are drawn in total now?",
    answer: "7 shapes", accept: ["7", "seven shapes", "7 shapes in total"],
    hints: [
      "Use the new code: 5 stars and 2 circles.",
      "The circles did not change - still 2.",
      "5 + 2 = 7 shapes in total.",
    ],
    wrongFeedback:
      "After the change there are 5 stars, and the 2 circles stayed the same. 5 + 2 = 7 shapes in total.",
  },
  {
    n: 7, type: "mc",
    question: "Original code: hop 2 times. Altered code: (1) hop 2 times; (2) spin 1 time. What is different about the outcome?",
    choices: [
      "The character hops fewer times",
      "Nothing is different",
      "The character also spins 1 time",
    ],
    answer: "The character also spins 1 time",
    hints: [
      "Compare the two codes command by command.",
      "The hop command is the same. Something was added at the end.",
      "A new command was added: spin 1 time.",
    ],
    wrongFeedback:
      "The hop command did not change, so the character still hops 2 times. The altered code adds a new command, so the character also spins 1 time.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Original code: (1) move forward 2 steps; (2) move forward 2 steps. The code is altered: command 1 becomes 'move forward 5 steps'. (a) How many steps does the robot move in total now? (b) How many more steps is that than the original code?",
    answer: "(a) 7 steps (b) 3 more steps",
    accept: ["7 steps; 3 more steps", "7 and 3 more", "7 steps, 3 more than before"],
    hints: [
      "For (a): use the new code - 5 steps then 2 steps. For (b): the original total was 2 + 2 = 4 steps.",
      "(a) 5 + 2 = 7 steps. (b) Compare 7 with the original 4: 7 - 4.",
      "(a) 7 steps. (b) 3 more steps.",
    ],
    wrongFeedback:
      "Part (a): the altered code moves 5 steps then 2 steps: 5 + 2 = 7 steps. Part (b): the original code moved 2 + 2 = 4 steps, and 7 - 4 = 3, so the robot moves 3 more steps than before.",
  },
  {
    n: 9, type: "mc",
    question: "Which change makes a robot move FARTHER than the original code 'move forward 3 steps'?",
    choices: [
      "Change it to 'move forward 2 steps'",
      "Change it to 'move forward 6 steps'",
      "Change it to 'turn right'",
    ],
    answer: "Change it to 'move forward 6 steps'",
    hints: [
      "Farther means more steps than 3.",
      "2 steps is less than 3, and a turn is not a move at all.",
      "6 steps is more than 3 steps, so the robot moves farther.",
    ],
    wrongFeedback:
      "Moving farther means taking more steps. 6 steps is more than the original 3 steps. 2 steps is fewer, and turning right does not move the robot forward at all.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya's code for making 4 claps is: (1) clap 2 times; (2) clap 1 time. Priya says, 'My code makes 4 claps.' Is Priya correct?",
    choices: [
      "Yes - the code makes exactly 4 claps",
      "No - the code makes 3 claps",
      "No - the code makes 5 claps",
    ],
    answer: "No - the code makes 3 claps",
    hints: [
      "Add up what the code really does: 2 claps, then 1 clap.",
      "2 + 1 is the real total.",
      "2 + 1 = 3 claps, so Priya is not correct.",
    ],
    wrongFeedback:
      "Trace the code: 2 claps + 1 clap = 3 claps in total. Priya said 4, so she is not correct - her code needs 1 more clap to reach 4.",
  },
];
