// Lesson ONG2U01 L1 - ON G2 C3.1 "solve problems and create computational
// representations of mathematical situations by writing and executing code,
// including code that involves sequential and concurrent events."
import type { PracticeItem } from "../u04";
import type { ONG2U01LessonData } from "./index";

export const ONG2U01L1_GOAL =
  "I can write and follow code with sequential events (one after another) and concurrent events (happening at the same time).";

export const ONG2U01L1_VOCAB = [
  { term: "Sequential events", def: "events that happen one after another, in order." },
  { term: "Concurrent events", def: "events that happen at the same time. Two characters can move at once, or music can play while a character dances." },
  { term: "Event", def: "something that starts code running, like clicking a green flag or pressing a key." },
];

export const ONG2U01L1_TEACHING: ONG2U01LessonData["teaching"] = {
  workedExample:
    "When the green flag is clicked, TWO pieces of code start at the same time. Cat code: (1) move 2 steps; (2) move 2 steps. Drum code: play a sound 3 times. Inside the cat code the moves are sequential: 2 steps, then 2 more steps, so the cat moves 2 + 2 = 4 steps in total. The drum plays at the same time as the cat moves, so the cat's moves and the drum sounds are concurrent events. They do not wait for each other - both start when the flag is clicked.",
  selfExplanation: {
    prompt: "Why are the cat's moves and the drum sounds concurrent events in the worked example?",
    choices: [
      "Because cats like drum sounds",
      "Because both start at the same time, when the flag is clicked",
      "Because the cat moves first and the drum waits until the cat is finished",
    ],
    answer: "Because both start at the same time, when the flag is clicked",
  },
  paired:
    "When the flag is clicked, two codes start together. Bird code: (1) fly 3 steps; (2) fly 1 step. Bell code: ring 2 times. -> The bird flies 3 + 1 = 4 steps in total, and the bells ring at the same time as the bird flies, so the flying and the ringing are concurrent.",
  faded:
    "When the flag is clicked, a dog runs while music plays. Dog code: (1) run 2 steps; (2) run 3 steps. The dog runs ___ steps in total, at the same time as the music. -> 5",
};

export const ONG2U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What are concurrent events?",
    choices: [
      "Events that happen one after another",
      "Events that never happen",
      "Events that happen at the same time",
    ],
    answer: "Events that happen at the same time",
    hints: [
      "Concurrent is the new word in this lesson - it is different from sequential.",
      "Think of music playing WHILE a character dances.",
      "Pick the choice about the same time.",
    ],
    wrongFeedback:
      "Concurrent events happen at the same time - like a drum playing while a cat moves. Events that happen one after another are called sequential, not concurrent.",
  },
  {
    n: 2, type: "short",
    question: "Follow this sequential code for a cat: (1) move 3 steps; (2) move 4 steps. How many steps does the cat move in total?",
    answer: "7 steps", accept: ["7", "seven steps"],
    hints: [
      "The two moves happen one after another, so add them.",
      "First 3 steps, then 4 more steps.",
      "3 + 4 = 7 steps in total.",
    ],
    wrongFeedback:
      "The moves are sequential, so add them in order: 3 steps + 4 steps = 7 steps in total.",
  },
  {
    n: 3, type: "mc",
    question: "Which pair of events is concurrent?",
    choices: [
      "First you wake up, then you eat breakfast",
      "Music plays while a dancer spins",
      "First you put on socks, then you put on shoes",
    ],
    answer: "Music plays while a dancer spins",
    hints: [
      "Concurrent events happen at the same time - look for the word 'while'.",
      "Waking up then eating, and socks then shoes, happen in a sequence.",
      "Music and spinning happen together, at the same time.",
    ],
    wrongFeedback:
      "Music playing while a dancer spins happens at the same time, so it is concurrent. The other pairs happen one after another - first one event, then the next - so they are sequential.",
  },
  {
    n: 4, type: "short",
    question: "When the flag is clicked, a bee and a butterfly start moving at the same time. The bee moves 5 steps and the butterfly moves 2 steps. How many steps do they move altogether?",
    answer: "7 steps", accept: ["7", "seven steps"],
    hints: [
      "Altogether means add the steps of both characters.",
      "Bee: 5 steps. Butterfly: 2 steps.",
      "5 + 2 = 7 steps altogether.",
    ],
    wrongFeedback:
      "Add both characters' steps: the bee moves 5 steps and the butterfly moves 2 steps, so 5 + 2 = 7 steps altogether. They move at the same time, but their steps still add up.",
  },
  {
    n: 5, type: "mc",
    question: "Which pair of events is sequential?",
    choices: [
      "A bell rings while a bird flies",
      "Lights flash while music plays",
      "First the robot turns, then the robot moves",
    ],
    answer: "First the robot turns, then the robot moves",
    hints: [
      "Sequential means one event after another - look for 'first... then'.",
      "The pairs with 'while' happen at the same time.",
      "Turning first and moving second is a sequence.",
    ],
    wrongFeedback:
      "'First the robot turns, then the robot moves' happens one step after another, so it is sequential. The pairs joined by 'while' happen at the same time, so they are concurrent.",
  },
  {
    n: 6, type: "short",
    question: "A fish has sequential code: (1) swim 6 steps; (2) swim 3 steps. At the same time, bubbles rise. How many steps does the fish swim in total?",
    answer: "9 steps", accept: ["9", "nine steps"],
    hints: [
      "Only count the fish's swim commands - the bubbles are a different event.",
      "The fish swims 6 steps, then 3 more steps.",
      "6 + 3 = 9 steps in total.",
    ],
    wrongFeedback:
      "The fish's own code is sequential: 6 steps + 3 steps = 9 steps. The bubbles rise at the same time (concurrent), but they are not steps swum by the fish.",
  },
  {
    n: 7, type: "mc",
    question: "When the flag is clicked, a light flashes 4 times at the same time as a bell rings 2 times. How many flashes and rings happen altogether?",
    choices: ["6", "2", "8"],
    answer: "6",
    hints: [
      "Altogether means add the flashes and the rings.",
      "There are 4 flashes and 2 rings.",
      "4 + 2 = 6 altogether.",
    ],
    wrongFeedback:
      "The light flashes 4 times and the bell rings 2 times. 4 + 2 = 6 flashes and rings altogether, even though they happen at the same time.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A robot follows sequential code: (1) move 5 steps; (2) move 3 steps. How many steps does the robot move in total? (b) Music plays at the same time as the robot moves. Are the robot's moves and the music sequential or concurrent?",
    answer: "(a) 8 steps (b) Concurrent",
    accept: ["8 steps; concurrent", "8 and concurrent", "8 steps, concurrent"],
    hints: [
      "For (a): add the two sequential moves. For (b): events at the same time have a special name.",
      "(a) 5 + 3 = 8 steps. (b) Happening at the same time means concurrent.",
      "(a) 8 steps. (b) Concurrent.",
    ],
    wrongFeedback:
      "Part (a): the robot's moves are sequential, so add them: 5 + 3 = 8 steps. Part (b): the music plays at the same time as the robot moves, and events at the same time are concurrent.",
  },
  {
    n: 9, type: "mc",
    question: "Which code makes a drum play AT THE SAME TIME as a cat jumps?",
    choices: [
      "Cat jumps first; when the cat finishes, the drum plays",
      "When the flag is clicked, the cat jumps and the drum plays together",
      "The drum plays first; when the drum finishes, the cat jumps",
    ],
    answer: "When the flag is clicked, the cat jumps and the drum plays together",
    hints: [
      "At the same time means neither one waits for the other to finish.",
      "If one waits until the other finishes, the events are sequential.",
      "Look for both events starting together on the same flag click.",
    ],
    wrongFeedback:
      "For events to be concurrent, they must start together and neither waits for the other. Only the flag-click code starts the cat and the drum at the same time. In the other codes, one event waits for the other to finish, which is sequential.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question:
      "Sam says, 'Events that happen one after another are called concurrent events.' Is Sam correct?",
    choices: [
      "Yes - one after another is concurrent",
      "No - one after another is sequential; concurrent means at the same time",
      "Yes - the two words mean exactly the same thing",
    ],
    answer: "No - one after another is sequential; concurrent means at the same time",
    hints: [
      "Remember the two definitions from this lesson.",
      "One after another has its own word. Concurrent means at the same time.",
      "Sam mixed the two words up, so Sam is not correct.",
    ],
    wrongFeedback:
      "Sam swapped the definitions. Events that happen one after another are sequential. Concurrent events happen at the same time, so Sam is not correct.",
  },
];
