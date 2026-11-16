// Lesson ONG7U01 L1 - ON G7 C3.1 "solve problems and create computational
// representations of mathematical situations by writing and executing efficient
// code, including code that involves events influenced by a defined count and/or
// sub-program and other control structures"
import type { PracticeItem } from "../u04";
import type { ONG7U01LessonData } from "./index";

export const ONG7U01L1_GOAL =
  "I can write efficient code that uses a defined count and a sub-program, and trace it to predict the outcome.";

export const ONG7U01L1_VOCAB = [
  { term: "Sub-program", def: "a named set of steps defined once, like drawSide, that the main code can run by calling its name." },
  { term: "Call", def: "to run a sub-program by using its name. Each call runs all of its steps once." },
  { term: "Defined count", def: "a number of repetitions fixed in the code in advance, like 'repeat 4 times' or 'call it 3 times'." },
  { term: "Efficient code", def: "code that gets the same outcome with fewer steps or blocks, so it is shorter and easier to change." },
];

export const ONG7U01L1_TEACHING: ONG7U01LessonData["teaching"] = {
  workedExample:
    "A sprite in Kingston must draw a square with sides of 2 steps. Define a sub-program once: drawSide: move forward 2 steps, turn right. Main code: repeat 4 times: call drawSide. Trace it. The defined count is 4, so drawSide is called 4 times. Each call moves the sprite 2 steps forward, so the total forward movement is 4 calls x 2 steps = 8 steps, and the 4 right turns complete the square. The sub-program is efficient: the side-drawing steps are written once, and the main code just calls them 4 times. To change every side to 3 steps, you would edit drawSide once - not four separate places.",
  selfExplanation: {
    prompt: "In the worked example, what is the total forward movement, and why?",
    choices: [
      "8 steps, because 4 calls each move 2 steps: 4 x 2 = 8",
      "2 steps, because drawSide only runs once no matter what the main code says",
      "6 steps, because you add the calls and the steps: 4 + 2 = 6",
    ],
    answer: "8 steps, because 4 calls each move 2 steps: 4 x 2 = 8",
  },
  paired:
    "Define addStar: add 5 to score. Main code: set score to 0. repeat 3 times: call addStar. -> Each call adds 5, and there are 3 calls: score ends at 3 x 5 = 15.",
  faded:
    "Define hop: move forward 3 steps. Main code: repeat 2 times: call hop. The sprite moves forward ___ steps in total. -> 6",
};

export const ONG7U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is a sub-program?",
    choices: [
      "A named set of steps defined once, which the main code can run by calling its name",
      "A number stored in a variable",
      "A condition that is checked once",
      "The final answer a program displays",
    ],
    answer: "A named set of steps defined once, which the main code can run by calling its name",
    hints: ["Think of drawSide in the worked example: where were its steps written?", "Its steps were written once, in its definition, then used by name.", "A sub-program is a named, reusable set of steps."],
    wrongFeedback: "A sub-program is a named set of steps defined once - like drawSide - that the main code runs by calling its name. It is not a stored number, a condition, or a displayed answer.",
  },
  {
    n: 2, type: "short",
    question: "Define addStar: add 5 to score. Main code: set score to 0. repeat 4 times: call addStar. What is the final value of score?",
    answer: "20", accept: ["twenty"],
    hints: ["How many times is addStar called, and what does each call add?", "4 calls, each adding 5.", "4 x 5 = 20."],
    wrongFeedback: "The defined count is 4 calls, and each call to addStar adds 5: 4 x 5 = 20. The final score is 20.",
  },
  {
    n: 3, type: "short",
    question: "Code: set moves to 0. repeat 3 times: repeat 2 times: add 1 to moves. What is the final value of moves?",
    answer: "6", accept: ["six"],
    hints: ["The inner repeat runs fully on every outer repeat.", "Inner: 2 adds. Outer runs 3 times: 3 groups of 2.", "3 x 2 = 6."],
    wrongFeedback: "This is a nested repeat: the inner repeat adds 2, and it runs once for each of the 3 outer repeats: 3 x 2 = 6. The final value of moves is 6 - multiply the counts, do not add them (3 + 2 = 5 is the common error).",
  },
  {
    n: 4, type: "mc",
    question: "A sprite must draw a triangle: the same side step (move forward 2 steps, turn) repeated for 3 sides. Which code does this using a sub-program?",
    choices: [
      "Define drawSide: move forward 2 steps, turn. Main: repeat 3 times: call drawSide",
      "Define drawSide: move forward 2 steps, turn. Main: call drawSide",
      "Main: repeat 3 times: move forward 2 steps. Then turn 3 times",
      "Define drawSide: repeat 3 times: move forward 2 steps. Main: repeat 3 times: call drawSide",
    ],
    answer: "Define drawSide: move forward 2 steps, turn. Main: repeat 3 times: call drawSide",
    hints: ["A triangle has 3 sides, so the side steps must run 3 times in total.", "Count how many times the move-and-turn pair runs in each choice.", "Only the first choice runs the pair exactly 3 times."],
    wrongFeedback: "The side pair must run exactly 3 times, once per side. The first choice calls drawSide 3 times. Calling it once draws 1 side; separating the moves from the turns draws one long line; and the last choice runs the pair 3 x 3 = 9 times.",
  },
  {
    n: 5, type: "short",
    question: "Define stepPair: move forward 2 steps. Main code: repeat 5 times: call stepPair. How many steps forward does the sprite move in total?",
    answer: "10", accept: ["ten", "10 steps"],
    hints: ["Multiply the steps per call by the number of calls.", "2 steps per call, 5 calls.", "5 x 2 = 10 steps."],
    wrongFeedback: "Each call moves the sprite 2 steps, and stepPair is called 5 times: 5 x 2 = 10 steps forward in total.",
  },
  {
    n: 6, type: "mc",
    question: "In the code 'repeat 6 times: call beep', what is the defined count, and what does it control?",
    choices: [
      "6 - it fixes in advance how many times beep is called",
      "beep - it is the name of the variable",
      "There is no defined count in this code",
      "6 - it is the number of steps inside beep",
    ],
    answer: "6 - it fixes in advance how many times beep is called",
    hints: ["A defined count is set in the code before the code runs.", "Which number is written in the repeat, and what repeats?", "The 6 fixes the number of calls in advance."],
    wrongFeedback: "The defined count is 6: it is fixed in the code in advance and controls how many times beep is called. It says nothing about the steps inside beep, and beep is a sub-program name, not a variable.",
  },
  {
    n: 7, type: "short",
    question: "Define zig: repeat 2 times: move forward 1 step. Main code: repeat 3 times: call zig. How many steps forward does the sprite move in total?",
    answer: "6", accept: ["six", "6 steps"],
    hints: ["First find how many steps one call of zig gives.", "One call: the inner repeat moves 2 steps. There are 3 calls.", "3 calls x 2 steps = 6 steps."],
    wrongFeedback: "One call of zig runs its inner repeat, moving 2 steps. The main code calls zig 3 times: 3 x 2 = 6 steps in total. Multiply the counts - do not stop at the inner repeat.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value check",
    question: "Define addBonus: add 4 to score. Main code: set score to 0. repeat 3 times: call addBonus. if score >= 12 then: add 3 to score. What is the final value of score?",
    answer: "15", accept: ["fifteen"],
    hints: ["Finish all the calls first: 3 calls of +4.", "3 x 4 = 12. Then check: is 12 >= 12?", "12 >= 12 is true, so add 3: 12 + 3 = 15."],
    wrongFeedback: "The 3 calls give 3 x 4 = 12. The condition 12 >= 12 is true because >= includes equal, so the if adds 3. Final score: 12 + 3 = 15.",
  },
  {
    n: 9, type: "mc",
    question: "Why does using a sub-program make code more efficient when the same steps are needed many times?",
    choices: [
      "The steps are written once, and one edit to the definition updates every call",
      "Sub-programs always give bigger answers",
      "The main code no longer needs a repeat or a count",
      "Sub-programs remove the need to trace the code",
    ],
    answer: "The steps are written once, and one edit to the definition updates every call",
    hints: ["Compare writing the steps 4 times with defining them once and calling 4 times.", "What happens when the steps need to change?", "One definition, one edit, every call updated."],
    wrongFeedback: "A sub-program's steps are written once, in the definition. Every call reuses them, and editing the definition once updates all calls at once. That is the efficiency gain - the answers stay the same, and the main code still uses a count to call it.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false? Define addPoint: add 5 to score. Main code: set score to 0. repeat 4 times: call addPoint. This code ends with score equal to 25.",
    choices: ["True", "False"],
    answer: "False",
    hints: ["Trace the calls before judging the claim.", "4 calls, each adding 5.", "4 x 5 = 20, not 25."],
    wrongFeedback: "Each of the 4 calls adds 5, so score ends at 4 x 5 = 20, not 25. The statement is false.",
  },
];
