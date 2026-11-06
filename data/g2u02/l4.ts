// Lesson G2U02 L4 - transcribed from curriculum/content/G2U02-skip-counting-money.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U02L4_GOAL =
  "I can pick the right skip count, find missing landings, and solve mixed counting challenges.";

export const G2U02L4_VOCAB = [
  { term: "Count on", def: "to keep counting from a landing you are given, instead of starting back at 0." },
  { term: "Step size", def: "how much each jump adds. The step size is found from the first two landings." },
  { term: "Sequence", def: "a list of landings in counting order." },
  { term: "Missing landing", def: "a number in a sequence that has been left blank to find." },
];

export const G2U02L4_TEACHING = {
  workedExample:
    "Complete the sequence: 36, 46, ___, ___. Step 1 (find the step): 46 - 36 = 10. The step size is 10. Step 2 (check the step stays): counting by 10s keeps the ones digit at 6. Step 3 (count on): 46 + 10 = 56; 56 + 10 = 66. Say it plainly: in a mixed challenge, never guess the step - pull it out of the first two landings.",
  selfExplanation: {
    prompt: "I find the step size from the first two landings because...",
    choices: [
      "The first jump shows the step the count adds each time.",
      "The first two landings are always the biggest numbers",
      "The step is hidden in the last landing",
    ],
    answer: "The first jump shows the step the count adds each time.",
  },
  paired: "Complete: 12, 14, ___, ___ -> 16, 18 (step 2)",
  faded:
    "\"Step first: 70, 90, ___. The step is 20, so the next landing is ___\" -> 110",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 30, max: 70, start: 36,
      jumps: [{ from: 36, to: 46 }, { from: 46, to: 56 }, { from: 56, to: 66 }],
      caption: "Find the step from the first two landings: 46 − 36 = 10. Count on by 10s: 56, 66.",
    } satisfies VisualSpec,
  },
};

export const G2U02L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Find the missing landings. Count by 10s: 48, 58, ___, 78, ___.",
    answer: "68, 88", accept: ["68,88"],
    hints: [
      "Pull the step out of the first two landings: 58 - 48 = ?",
      "The step is 10, and the ones digit stays 8 all the way: 48, 58, then the tens climb.",
      "After 58 comes 68; after 78 comes one more landing of +10 - say both missing numbers.",
    ],
    wrongFeedback: "Pull the step from the first two landings: 58 - 48 = 10. The ones digit stays 8: after 58 comes 68, and after 78 comes 88.",
  },
  {
    n: 2, type: "short",
    question: "Count by 25s: 75, 100, ___, ___.",
    answer: "125, 150", accept: ["125,150"],
    visual: {
      kind: "numberLine",
      min: 70, max: 155, start: 75,
      jumps: [{ from: 75, to: 100 }, { from: 100, to: 125 }, { from: 125, to: 150 }],
      caption: "By 25s from 75: 100, 125, 150.",
    },
    hints: [
      "The step is named in the question. March the endings loop from 75.",
      "After 100 the endings loop restarts in the 100s: 25 comes first.",
      "100 + 25 gives the first landing; add 25 once more and say both.",
    ],
    wrongFeedback: "March the endings loop from 75: after 100 the endings restart in the 100s: 125, then 150.",
  },
  {
    n: 3, type: "mc",
    question: "A sequence counts by one steady step: 9, 11, 13, 15. What is the step size?",
    choices: ["1", "2", "5", "10"], answer: "2",
    hints: [
      "Compare the first two landings: how much does 9 grow to reach 11?",
      "Check the jump repeats: 11 to 13 and 13 to 15 add the same amount.",
      "Name the amount added every time and choose it.",
    ],
    wrongFeedback: "The step is what the count adds each time: 9 to 11 adds 2, and every jump after adds 2 as well. The step size is 2.",
  },
  {
    n: 4, type: "short",
    question: "Count by 20s: 40, 60, ___, ___.",
    answer: "80, 100", accept: ["80,100"],
    hints: [
      "Find the step from 40 to 60 first.",
      "The step is 20 - like counting by 2s with a zero on the end: 4, 6, then 8, then 10 tens.",
      "After 60, add 20 twice and say both landings.",
    ],
    wrongFeedback: "The step from 40 to 60 is 20. Add 20 twice more: 80, then 100.",
  },
  {
    n: 5, type: "short",
    question: "Rosa has 7 dimes in her pocket. What is the value of the dimes?",
    answer: "70¢", accept: ["70 cents", "70"],
    visual: {
      kind: "moneySet",
      groups: [{ kind: "dime", count: 7 }],
      caption: "Rosa's 7 dimes. Count by 10s.",
    },
    hints: [
      "Dimes name their own step. What is it?",
      "Count by 10s, one landing per dime: 10, 20, 30, 40, 50, 60 - one dime is still uncounted.",
      "Add the 7th landing and say the value.",
    ],
    wrongFeedback: "Dimes name their own step: count by 10s, one landing per dime: 10, 20, 30, 40, 50, 60, 70. 7 dimes are worth 70¢.",
  },
  {
    n: 6, type: "short",
    question: "Count by 2s: 121, 123, ___, ___.",
    answer: "125, 127", accept: ["125,127"],
    hints: [
      "The landings are past 100. Does the step change there?",
      "The step stays 2, and the landings stay odd: 121, 123, and the ones digits climb 1, 3, 5, ...",
      "After 123 comes 125; hop once more and say both.",
    ],
    wrongFeedback: "The step stays 2 past 100, and the landings stay odd: after 123 comes 125, then 127.",
  },
  {
    n: 7, type: "mc",
    question: "Which list counts by 20s?",
    choices: ["0, 20, 40, 55, 80", "20, 40, 60, 80, 100", "0, 20, 40, 60, 90", "10, 30, 50, 60"], answer: "20, 40, 60, 80, 100",
    hints: [
      "Every jump in the list must add exactly 20. Check each list's jumps.",
      "List A slips to +15 (40 to 55). List C ends with +30. List D ends with +10. Only one list adds 20 every time - and a count by 20s may start at 20.",
      "March 20, 40, 60 - find the list that keeps adding 20 to the end.",
    ],
    wrongFeedback: "Every jump must add exactly 20, from the first landing to the last. Only one list does that all the way: 20, 40, 60, 80, 100.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam counts by 10s from 35: 35, 45, 55, 66, 76. Is Sam right? Give the correct number?",
    answer: "65", accept: ["Sam is wrong. Counting by 10s from 35, after 55 comes 65, not 66. Adding 10 never changes the ones digit - every landing from 35 must end in 5.", "No, 65", "No - 65"],
    hints: [
      "Sam's landings should all end in which digit? Look at his start.",
      "Counting by 10s grows only the tens place. Sam's 66 ends in 6 - that landing breaks the rule.",
      "Say the landing after 55 with the ones digit kept at 5, then judge Sam's count.",
    ],
    wrongFeedback:
      "Freeze the ones digit. From 35, every landing ends in 5 - if a landing ends in anything else, the step broke.",
  },
  {
    n: 9, type: "short",
    question: "A class counts by 50s to cheer for the team: 100, 150, 200, ___. What do they say next?",
    answer: "250",
    hints: [
      "Pull the step out of the first two landings.",
      "The step is 50, and the landings alternate hundred, half-hundred: 100, 150, 200 - the next is a half-hundred.",
      "200 + 50 - say the next landing.",
    ],
    wrongFeedback: "Pull the step from the first two landings: 150 - 100 = 50. The landings alternate hundred, half-hundred: after 200 comes 250.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Count by 25s for 5 quarters: 25, 50, ___, ___, ___. Write the last landing — that landing is the value.",
    answer: "125¢", accept: ["75, 100, 125", "125 cents", "125"],
    visual: {
      kind: "moneySet",
      groups: [{ kind: "quarter", count: 5 }],
      caption: "5 quarters. Count by 25s to find the value: 25, 50, and three more counts.",
    },
    hints: [
      "One count per quarter, and there are 5 quarters. How many landings are missing?",
      "March the endings loop: after 50 comes 75, then the loop rolls to 00, then starts again at 25.",
      "Fill the three landings: 75, then 100, then one more - the last landing is the value. Say it.",
    ],
    wrongFeedback: "Count by 25s, one landing per quarter: 25, 50, 75, 100, 125. Five quarters make 125¢.",
  },
];
