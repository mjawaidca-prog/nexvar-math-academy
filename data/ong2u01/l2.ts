// Lesson ONG2U01 L2 - ON G2 C3.2 "read and alter existing code, including
// code that involves sequential and concurrent events, and describe how
// changes to the code affect the outcomes."
import type { PracticeItem } from "../u04";
import type { ONG2U01LessonData } from "./index";

export const ONG2U01L2_GOAL =
  "I can read code with sequential and concurrent events, change part of it, and describe how the change affects the outcome.";

export const ONG2U01L2_VOCAB = [
  { term: "Alter", def: "to change part of the code, like changing a number, adding a command, or taking a command away." },
  { term: "Outcome", def: "what happens when all the code runs - every character's actions together." },
  { term: "Concurrent events", def: "events that happen at the same time. Changing one of them does not change the other." },
];

export const ONG2U01L2_TEACHING: ONG2U01LessonData["teaching"] = {
  workedExample:
    "When the flag is clicked, two codes start together. Cat code: move 3 steps. Music code: play 2 notes. Now alter the cat code: change 'move 3 steps' to 'move 5 steps'. Trace the new outcome: the cat now moves 5 steps - 2 more than before. The music still plays 2 notes, and it still plays at the same time as the cat moves, because the music code was not changed. A change to one concurrent piece of code changes only that piece's outcome.",
  selfExplanation: {
    prompt: "In the worked example, why does the music still play exactly 2 notes after the cat's code is changed?",
    choices: [
      "Because the music code was not changed - only the cat's move changed",
      "Because music always plays 2 notes in every program ever written",
      "Because the cat carries the music with it when it moves",
    ],
    answer: "Because the music code was not changed - only the cat's move changed",
  },
  paired:
    "When the flag is clicked: a bird flies 2 steps while a bell rings 1 time. Alter the bell code: ring 4 times instead of 1. -> The bell now rings 4 times - 3 more rings - and the bird still flies 2 steps at the same time.",
  faded:
    "Code: move forward 4 steps. Altered code: move forward 1 step. The robot now moves ___ fewer steps than before. -> 3",
};

export const ONG2U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What does it mean to alter code?",
    choices: [
      "To change part of the code",
      "To run the code as fast as possible",
      "To hide the code so nobody can see it",
    ],
    answer: "To change part of the code",
    hints: [
      "Altering is something you do to code that already exists.",
      "In this lesson we changed numbers inside commands.",
      "Alter means change part of the code.",
    ],
    wrongFeedback:
      "To alter code means to change part of it - for example, changing 'move 3 steps' to 'move 5 steps'. Running or hiding the code does not change it.",
  },
  {
    n: 2, type: "short",
    question: "Original code: a frog hops 4 times. The code is altered to: the frog hops 7 times. How many MORE hops does the frog make now?",
    answer: "3 more hops", accept: ["3", "three more hops"],
    hints: [
      "Compare the new hops with the old hops.",
      "New: 7 hops. Old: 4 hops. Subtract: 7 - 4.",
      "7 - 4 = 3 more hops.",
    ],
    wrongFeedback:
      "The frog used to hop 4 times and now hops 7 times. 7 - 4 = 3, so the frog makes 3 more hops than before.",
  },
  {
    n: 3, type: "mc",
    question: "When the flag is clicked, a dancer spins 2 times at the same time as a drum beats 3 times. The drum code is altered to beat 6 times. How many actions happen altogether now?",
    choices: ["5 actions", "8 actions", "12 actions"],
    answer: "8 actions",
    hints: [
      "Use the NEW drum number. The dancer still spins 2 times.",
      "Add the dancer's spins and the new beats: 2 + 6.",
      "2 + 6 = 8 actions altogether.",
    ],
    wrongFeedback:
      "After the change, the dancer spins 2 times and the drum beats 6 times. 2 + 6 = 8 actions altogether. The old drum number (3) no longer counts.",
  },
  {
    n: 4, type: "short",
    question: "When the flag is clicked, a cat jumps 3 times at the same time as a bird sings 2 times. The bird's code is taken away, so the bird no longer sings. How many actions happen now?",
    answer: "3 actions", accept: ["3", "three actions"],
    hints: [
      "Only the cat's code still runs.",
      "The cat still jumps 3 times. The bird now sings 0 times.",
      "3 + 0 = 3 actions happen now.",
    ],
    wrongFeedback:
      "Taking the bird's code away means the bird sings 0 times. Only the cat's 3 jumps still happen, so 3 actions happen now.",
  },
  {
    n: 5, type: "mc",
    question: "Hana wants a cat and a dog to move AT THE SAME TIME. Her code makes the dog wait until the cat has finished moving, and only then the dog moves. Which change fixes her code?",
    choices: [
      "Make the dog wait even longer before it moves",
      "Start both the cat's code and the dog's code when the flag is clicked",
      "Delete the dog's code so only the cat moves",
    ],
    answer: "Start both the cat's code and the dog's code when the flag is clicked",
    hints: [
      "For events to happen at the same time, neither one can wait for the other.",
      "Both pieces of code need the same starting event.",
      "Starting both on the flag click makes them concurrent.",
    ],
    wrongFeedback:
      "Concurrent events start together. Making both codes start when the flag is clicked fixes the code. Waiting longer keeps the events sequential, and deleting the dog's code removes the dog's movement completely.",
  },
  {
    n: 6, type: "short",
    question: "Code: (1) move 2 steps; (2) move 3 steps. Command 2 is altered to 'move 6 steps'. How many steps does the robot move in total now?",
    answer: "8 steps", accept: ["8", "eight steps"],
    hints: [
      "Use the new code: 2 steps, then 6 steps.",
      "Command 1 did not change - it is still 2 steps.",
      "2 + 6 = 8 steps in total.",
    ],
    wrongFeedback:
      "After the change the moves are 2 steps and 6 steps. 2 + 6 = 8 steps in total.",
  },
  {
    n: 7, type: "mc",
    question: "A robot's code ends with 'turn right', so the robot ends facing right. The code is altered: the last command becomes 'turn left'. What changes in the outcome?",
    choices: [
      "The robot moves more steps than before",
      "Nothing changes at all",
      "The robot ends facing left instead of right",
    ],
    answer: "The robot ends facing left instead of right",
    hints: [
      "Only the turn command changed - no move commands changed.",
      "The number of steps stays the same. Only the final direction is different.",
      "A left turn at the end makes the robot face left.",
    ],
    wrongFeedback:
      "Only the last turn changed, so the steps stay the same but the final direction changes: the robot ends facing left instead of right.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "When the flag is clicked, a bee moves while a flower opens at the same time. Bee code: (1) move 3 steps; (2) move 3 steps. The bee code is altered: command 1 becomes 'move 5 steps'. (a) How many steps does the bee move in total now? (b) Does the flower still open at the same time as the bee moves: yes or no?",
    answer: "(a) 8 steps (b) Yes",
    accept: ["8 steps; yes", "8 and yes", "8 steps, yes"],
    hints: [
      "For (a): use the new bee code - 5 steps then 3 steps. For (b): the flower's code was not changed.",
      "(a) 5 + 3 = 8 steps. (b) Changing the bee's steps does not change when the flower opens.",
      "(a) 8 steps. (b) Yes - they still happen at the same time.",
    ],
    wrongFeedback:
      "Part (a): the altered bee code moves 5 + 3 = 8 steps. Part (b): yes - only the bee's step number changed, so the flower still opens at the same time as the bee moves; the events are still concurrent.",
  },
  {
    n: 9, type: "mc",
    question: "When the flag is clicked, a robot moves 4 steps while music plays 2 notes. Which change affects ONLY the music and not the robot?",
    choices: [
      "Change the music code to play 5 notes",
      "Change the robot code to move 6 steps",
      "Change the robot code to turn left at the end",
    ],
    answer: "Change the music code to play 5 notes",
    hints: [
      "The robot and the music have separate pieces of code.",
      "A change to the robot's own code changes the robot, not just the music.",
      "Only changing the music code leaves the robot completely alone.",
    ],
    wrongFeedback:
      "The music and the robot run separate codes at the same time. Changing the music to play 5 notes changes only the music. The other two choices change the robot's own code, so they change the robot.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question:
      "Priya has code: 'move forward 5 steps'. She 'alters' it to: 'move forward 5 steps'. Priya says, 'I changed the code, so the outcome will be different.' Is Priya correct?",
    choices: [
      "Yes - any time you touch code, the outcome changes",
      "No - the new code is exactly the same, so the outcome stays the same",
      "Yes - the robot will move 10 steps now",
    ],
    answer: "No - the new code is exactly the same, so the outcome stays the same",
    hints: [
      "Compare the old command and the new command carefully, word by word.",
      "Both commands say move forward 5 steps. Nothing actually changed.",
      "If the code is the same, the outcome is the same - Priya is not correct.",
    ],
    wrongFeedback:
      "Priya's 'new' code is identical to the old code: move forward 5 steps. Since nothing in the code actually changed, the robot still moves 5 steps and the outcome stays the same.",
  },
];
