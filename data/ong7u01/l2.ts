// Lesson ONG7U01 L2 - ON G7 C3.2 "read and alter existing code, including code
// that involves events influenced by a defined count and/or sub-program and other
// control structures, and describe how changes to the code affect the outcomes
// and the efficiency of the code"
import type { PracticeItem } from "../u04";
import type { ONG7U01LessonData } from "./index";

export const ONG7U01L2_GOAL =
  "I can read code with defined counts and sub-programs, alter it, and describe how the change affects the outcome and the efficiency.";

export const ONG7U01L2_VOCAB = [
  { term: "Definition", def: "the place where a sub-program's steps are written. Changing the definition changes every call." },
  { term: "Alter", def: "to change part of existing code, like a value inside a sub-program or the number of times it is called." },
  { term: "Defined count", def: "a number of repetitions fixed in the code in advance, like 'repeat 4 times' or 'call it 3 times'." },
  { term: "Efficiency", def: "how much code it takes to get an outcome: fewer blocks for the same outcome means more efficient code." },
];

export const ONG7U01L2_TEACHING: ONG7U01LessonData["teaching"] = {
  workedExample:
    "Code: define makeJump: add 3 to height. Main code: set height to 0. repeat 4 times: call makeJump. Trace the original: 4 calls x 3 = 12, so height ends at 12. Now alter the DEFINITION: change 'add 3' inside makeJump to 'add 5'. Trace again: every call now adds 5, so height ends at 4 x 5 = 20. The change grew the outcome by 8, because the extra 2 per call happened on all 4 calls: 2 x 4 = 8. That is the key fact about altering a sub-program: one change inside the definition is multiplied by the number of calls.",
  selfExplanation: {
    prompt: "In the worked example, why did changing 'add 3' to 'add 5' inside makeJump grow the outcome by 8 and not by 2?",
    choices: [
      "Because definitions always multiply every change by 10 before applying it",
      "Because height started at 0, and starting values always scale the change",
      "Because the extra 2 was added on every one of the 4 calls: 2 x 4 = 8",
    ],
    answer: "Because the extra 2 was added on every one of the 4 calls: 2 x 4 = 8",
  },
  paired:
    "Code: define addCoin: add 10 to coins. Main: set coins to 0. repeat 3 times: call addCoin. Altered: the call count is changed from 3 to 5, definition unchanged. -> Original: 3 x 10 = 30. Altered: 5 x 10 = 50. Changing the count changed how many times the same steps ran.",
  faded:
    "Code: define hop: move forward 2 steps. Main: repeat 4 times: call hop, so the sprite moves 8 steps. The definition is changed so hop moves forward 3 steps. The sprite now moves ___ steps in total. -> 12",
};

export const ONG7U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Define addStar: add 6 to score. Main code: set score to 0. repeat 3 times: call addStar. The definition is changed so addStar adds 9 instead of 6. What is the new final value of score?",
    answer: "27", accept: ["twenty-seven", "twenty seven"],
    hints: ["Every call now adds the new value, 9.", "3 calls of +9.", "3 x 9 = 27."],
    wrongFeedback: "The definition change applies to every call: 3 calls, each now adding 9, gives 3 x 9 = 27. The original outcome was 18.",
  },
  {
    n: 2, type: "mc",
    question: "Code: define beepStep: move forward 1 step. Main: repeat 5 times: call beepStep. The call count is changed from 5 to 2. How does the total forward movement change?",
    choices: [
      "It goes from 5 steps down to 2 steps",
      "It stays at 5 steps",
      "It goes from 2 steps up to 5 steps",
      "It goes from 5 steps up to 10 steps",
    ],
    answer: "It goes from 5 steps down to 2 steps",
    hints: ["Each call moves 1 step. Count the calls in each version.", "Original: 5 calls = 5 steps. Altered: 2 calls = 2 steps.", "Fewer calls, fewer steps: 5 down to 2."],
    wrongFeedback: "Each call moves the sprite 1 step. The original code calls beepStep 5 times (5 steps); the altered code calls it 2 times (2 steps). So the movement drops from 5 steps to 2 steps.",
  },
  {
    n: 3, type: "short",
    question: "Define double-step: repeat 2 times: move forward 1 step. Main code: repeat 4 times: call double-step. The inner repeat count inside double-step is changed from 2 to 3. How many steps forward does the sprite move in total now?",
    answer: "12", accept: ["twelve", "12 steps"],
    hints: ["Find the new steps per call first.", "Each call now moves 3 steps, and there are 4 calls.", "4 x 3 = 12 steps."],
    wrongFeedback: "Changing the inner repeat makes each call move 3 steps instead of 2. With 4 calls: 4 x 3 = 12 steps in total. The original total was 8.",
  },
  {
    n: 4, type: "mc",
    question: "Code: define addBonus: add 5 to score. Main: set score to 0. repeat 4 times: call addBonus, so score ends at 20. A student wants score to end at 30 by changing ONLY the number of calls, leaving the definition alone. How many times should addBonus be called?",
    choices: ["5 times", "6 times", "10 times", "3 times"],
    answer: "6 times",
    hints: ["Each call adds 5. How many 5s make 30?", "Count by 5s to 30: 5, 10, 15, 20, 25, 30.", "That is 6 calls of +5."],
    wrongFeedback: "The definition stays at +5 per call, so the score is 5 x (number of calls). 30 / 5 = 6, so addBonus must be called 6 times. 5 calls give 25 and 10 calls give 50.",
  },
  {
    n: 5, type: "short",
    question: "Define addCoin: add 10 to coins. Main code: set coins to 0. repeat 3 times: call addCoin. The call count is changed from 3 to 6. What is the new final value of coins?",
    answer: "60", accept: ["sixty"],
    hints: ["The definition did not change: each call still adds 10.", "6 calls of +10.", "6 x 10 = 60."],
    wrongFeedback: "Each call still adds 10, but there are now 6 calls: 6 x 10 = 60. Doubling the call count doubled the outcome, from 30 to 60.",
  },
  {
    n: 6, type: "mc",
    question: "Original code writes the steps 'move forward 2 steps, turn right' on 4 separate lines in the main code. Altered code defines them once as drawSide and calls drawSide 4 times. What is the effect?",
    choices: [
      "The outcome changes and the code is less efficient",
      "The outcome is the same, and the code is more efficient because the steps are written once",
      "The sprite moves farther in the altered code",
      "The altered code cannot draw the same path",
    ],
    answer: "The outcome is the same, and the code is more efficient because the steps are written once",
    hints: ["Does the sprite do the same moves in both versions?", "Both run move-turn 4 times: same path. Then compare how often the steps are written.", "Same outcome, steps written once: more efficient."],
    wrongFeedback: "Both versions run 'move forward 2 steps, turn right' exactly 4 times, so the sprite follows the same path - the outcome is unchanged. The altered code writes the steps once in a definition instead of 4 times, so it is more efficient.",
  },
  {
    n: 7, type: "short",
    question: "Define pour: add 250 to millilitres. Main code: set millilitres to 0. repeat 2 times: call pour. A cook in London, Ontario needs 1000 millilitres in total. The call count is changed from 2 to 4. What is the new final value of millilitres?",
    answer: "1000", accept: ["1,000", "one thousand", "1000 millilitres", "1000 ml"],
    hints: ["Each call still adds 250. Count the new calls.", "4 calls of +250.", "4 x 250 = 1000."],
    wrongFeedback: "Each call adds 250 millilitres, and the altered code calls pour 4 times: 4 x 250 = 1000 millilitres - exactly what the cook needs.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value check",
    question: "Define addGem: add 7 to gems. Main code: set gems to 0. repeat 3 times: call addGem. if gems >= 20 then: add 4 to gems. What is the final value of gems?",
    answer: "25", accept: ["twenty-five", "twenty five"],
    hints: ["Finish the calls first: 3 calls of +7.", "3 x 7 = 21. Then check: is 21 >= 20?", "21 >= 20 is true, so add 4: 21 + 4 = 25."],
    wrongFeedback: "The 3 calls give 3 x 7 = 21. The condition 21 >= 20 is true, so the if adds 4. Final value: 21 + 4 = 25.",
  },
  {
    n: 9, type: "mc",
    question: "Code: define slide: move forward 4 steps. Main: repeat 2 times: call slide. A student changes the definition so slide moves forward 6 steps, and says the total movement grows by 2 steps. Is the student right, and why?",
    choices: [
      "No - the total grows by 4 steps, because the extra 2 steps happen on both calls",
      "Yes - the definition changed by 2, so the total grows by 2",
      "No - the total does not change at all",
      "Yes - definitions always change the total by exactly the change amount",
    ],
    answer: "No - the total grows by 4 steps, because the extra 2 steps happen on both calls",
    hints: ["Trace both totals: 2 calls of 4, then 2 calls of 6.", "Original: 8 steps. Altered: 12 steps. Compare.", "12 - 8 = 4, not 2."],
    wrongFeedback: "Original total: 2 calls x 4 steps = 8. Altered total: 2 calls x 6 steps = 12. The growth is 12 - 8 = 4 steps, because the extra 2 steps in the definition happen on every call - and there are 2 calls. The student is wrong.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false? Define addPoint: add 3 to score. Main code: set score to 0. repeat 5 times: call addPoint. If the definition is changed so addPoint adds 4 instead of 3, the final score increases by 5.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["Trace both versions: 5 calls each.", "Original: 5 x 3 = 15. Altered: 5 x 4 = 20.", "20 - 15 = 5, one extra point per call."],
    wrongFeedback: "Original score: 5 x 3 = 15. Altered score: 5 x 4 = 20. The increase is 20 - 15 = 5 - exactly 1 extra point on each of the 5 calls. The statement is true.",
  },
];
