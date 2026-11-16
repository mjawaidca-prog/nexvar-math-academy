// Lesson ONG6U01 L2 - ON G6 C3.2 "read and alter existing code, including code
// that involves conditional statements and other control structures, and describe
// how changes to the code affect the outcomes and the efficiency of the code"
import type { PracticeItem } from "../u04";
import type { ONG6U01LessonData } from "./index";

export const ONG6U01L2_GOAL =
  "I can read code, alter it, and describe how each change affects the outcome and the efficiency of the code.";

export const ONG6U01L2_VOCAB = [
  { term: "Alter", def: "to change part of existing code, like changing a repeat count, an add value, or a threshold." },
  { term: "Efficiency", def: "how much code it takes to get an outcome: fewer blocks for the same outcome means more efficient code." },
  { term: "Threshold", def: "the number a condition compares against, like the 75 in mark >= 75." },
  { term: "Outcome", def: "what the code finally does or shows after it runs." },
];

export const ONG6U01L2_TEACHING: ONG6U01LessonData["teaching"] = {
  workedExample:
    "Original code, written the slow way: set total to 0, then 'add 7 to total' written on 4 separate lines. Trace: total ends at 28, using 4 add blocks. Alteration 1 (efficiency only): rewrite it as set total to 0. repeat 4 times: add 7 to total. Trace: total still ends at 28 - the outcome is unchanged, but the code now uses 1 repeat block instead of 4 add blocks, so it is more efficient. Alteration 2 (outcome change): in the repeat version, change the repeat count from 4 to 6. Trace: total now ends at 42. Same rewrite, two different kinds of effect: one changed only efficiency, the other changed the outcome.",
  selfExplanation: {
    prompt: "In the worked example, why did rewriting the 4 add lines as a repeat NOT change the outcome?",
    choices: [
      "Because repeat blocks ignore add values and just count how many lines there were",
      "Because the repeat still adds 7 exactly 4 times, so the total is still 28",
      "Because 28 is the largest total this code can ever make, no matter the count",
    ],
    answer: "Because the repeat still adds 7 exactly 4 times, so the total is still 28",
  },
  paired:
    "Original: set score to 0, then 'add 9 to score' on 3 separate lines, so score ends at 27. Rewritten: set score to 0. repeat 3 times: add 9 to score. -> Same outcome, 27, with 1 repeat block instead of 3 add blocks: more efficient, outcome unchanged.",
  faded:
    "Code: set total to 0. repeat 5 times: add 6 to total, so total ends at 30. The repeat count is changed from 5 to 4 to fix an error. The new outcome is ___ . (The number of blocks did not change, so the efficiency stayed the same - only the outcome changed.) -> 24",
};

export const ONG6U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Code: set total to 0. repeat 4 times: add 9 to total. The repeat count is changed from 4 to 7. What is the new final value of total?",
    answer: "63", accept: ["sixty-three", "sixty three"],
    hints: ["Trace the altered code: 7 repeats now.", "7 x 9.", "7 x 9 = 63."],
    wrongFeedback: "The altered code repeats 7 times, adding 9 each time: 7 x 9 = 63. The original outcome was 36.",
  },
  {
    n: 2, type: "mc",
    question: "Original: set score to 0, then 'add 12 to score' on 2 separate lines. Altered: set score to 0. repeat 2 times: add 12 to score. What is the effect of the alteration?",
    choices: [
      "The outcome changes from 24 to 12, and the code is less efficient",
      "The outcome stays 24, and the code is more efficient",
      "The outcome changes from 12 to 24, and the code is more efficient",
      "Nothing changes at all",
    ],
    answer: "The outcome stays 24, and the code is more efficient",
    hints: ["Trace both: how many times is 12 added in each?", "Both add 12 twice: 24. Then compare block counts.", "Same outcome, fewer blocks: more efficient."],
    wrongFeedback: "Both versions add 12 exactly twice, so the outcome stays 24. The altered version uses 1 repeat block instead of 2 add lines, so it is more efficient. An efficiency rewrite keeps the outcome and cuts the blocks.",
  },
  {
    n: 3, type: "short",
    question: "Code: set savings to 100. if savings >= 150 then: display 'Goal reached'. else: display 'Keep saving'. The starting value is changed from 100 to 160. What does the altered code display?",
    answer: "Goal reached", accept: ["goal reached"],
    hints: ["Use the new starting value: savings is now 160.", "Check: is 160 >= 150?", "160 >= 150 is true, so the then part runs."],
    wrongFeedback: "With savings changed to 160, the condition 160 >= 150 is true, so the code displays 'Goal reached'. The original value 100 made the condition false - changing the starting value flipped the outcome.",
  },
  {
    n: 4, type: "mc",
    question: "Code: set total to 0. repeat 5 times: add 4 to total. A student changes the code to: repeat 4 times: add 5 to total. What happens to the outcome?",
    choices: [
      "It stays at 20",
      "It drops from 20 to 16",
      "It rises from 20 to 25",
      "It drops from 25 to 20",
    ],
    answer: "It stays at 20",
    hints: ["Compute both outcomes: 5 x 4 and 4 x 5.", "5 x 4 = 20 and 4 x 5 = 20.", "Swapping the count and the add value kept the product the same: 20."],
    wrongFeedback: "Original: 5 repeats of +4 gives 20. Altered: 4 repeats of +5 gives 20. Swapping the repeat count and the add value left the outcome unchanged at 20 - multiplication is commutative, 5 x 4 = 4 x 5.",
  },
  {
    n: 5, type: "short",
    question: "Slow code uses 8 separate 'add 5 to total' lines for the additions. The code is rewritten using a single repeat block instead. How many FEWER add-or-repeat blocks do the additions use in the rewritten code than in the slow code?",
    answer: "7 fewer blocks", accept: ["7", "seven fewer blocks", "7 fewer"],
    hints: ["The slow code uses 8 blocks for the additions. The rewritten code uses 1 repeat block.", "Fewer blocks = slow blocks - rewritten blocks: 8 - 1.", "8 - 1 = 7 fewer blocks."],
    wrongFeedback: "The slow code uses 8 blocks for the additions (8 separate add lines). The rewritten code uses 1 repeat block, however many times it runs. 8 - 1 = 7, so the additions use 7 fewer blocks - that is the efficiency gain.",
  },
  {
    n: 6, type: "mc",
    question: "Code: set mark to 68. if mark >= 70 then: display 'Pass'. else: display 'Retry'. A teacher wants a mark of 68 to display 'Pass', changing only the code. Which change does that?",
    choices: [
      "Change the threshold from 70 to 65",
      "Change the threshold from 70 to 75",
      "Change mark from 68 to 60",
      "Change the message 'Pass' to 'pass'",
    ],
    answer: "Change the threshold from 70 to 65",
    hints: ["The condition 68 >= 70 is false. Which change makes it true without changing the student's mark?", "Compare 68 with each new threshold.", "68 >= 65 is true, so lowering the threshold to 65 works."],
    wrongFeedback: "The student's mark stays 68, so the threshold must drop to 68 or below. 68 >= 65 is true, so lowering the threshold to 65 makes the code display 'Pass'. Raising the threshold or lowering the mark keeps the condition false.",
  },
  {
    n: 7, type: "short",
    question: "Code: set total to 0. repeat 3 times: add 11 to total. The add value is changed from 11 to 10. What is the new final value of total?",
    answer: "30", accept: ["thirty"],
    hints: ["Trace the altered code: 3 repeats of the new add value.", "3 x 10.", "3 x 10 = 30."],
    wrongFeedback: "The altered code adds 10 on each of 3 repeats: 3 x 10 = 30. The original outcome was 33, so this change lowered the outcome by 3 - one less per repeat.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value check",
    question: "Code: set score to 0. repeat 4 times: add 8 to score. if score >= 30 then: add 5 to score. The repeat count is changed from 4 to 3. What is the final value of score in the altered code?",
    answer: "24", accept: ["twenty-four", "twenty four"],
    hints: ["Trace the altered code first: 3 repeats of +8.", "3 x 8 = 24. Then check: is 24 >= 30?", "24 >= 30 is false, so nothing more is added: 24."],
    wrongFeedback: "Altered repeat: 3 x 8 = 24. Then the condition: 24 >= 30 is false, so the if adds nothing. Final score: 24. (In the original code the repeat gave 32, the condition was true, and the score ended at 37 - the repeat change also switched off the bonus.)",
  },
  {
    n: 9, type: "mc",
    question: "Code A: 'add 6 to total' written on 6 separate lines. Code B: 'repeat 6 times: add 6 to total'. Which statement about A and B is correct?",
    choices: [
      "B gives a larger total than A",
      "A and B give the same total, and B is more efficient",
      "A is more efficient because it has more lines",
      "B gives a smaller total than A",
    ],
    answer: "A and B give the same total, and B is more efficient",
    hints: ["Both codes add 6 exactly six times. Compare the totals, then the blocks.", "Both totals are 36.", "Same total; B uses 1 block instead of 6 lines."],
    wrongFeedback: "Both codes add 6 six times, so both give a total of 36 - the same outcome. Code B does it with 1 repeat block instead of 6 lines, so B is more efficient. More lines does not mean more efficient.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false? Code: set total to 0. repeat 3 times: add 10 to total. If the add value is changed from 10 to 15, the final total increases by 15.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["Trace both versions and compare the totals.", "Original: 3 x 10 = 30. Altered: 3 x 15 = 45.", "45 - 30 = 15."],
    wrongFeedback: "Original total: 3 x 10 = 30. Altered total: 3 x 15 = 45. The increase is 45 - 30 = 15 (5 more on each of 3 repeats). The statement is true.",
  },
];
