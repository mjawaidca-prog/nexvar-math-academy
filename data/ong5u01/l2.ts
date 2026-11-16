// Lesson ONG5U01 L2 - ON G5 C3.2 "read and alter existing code, including code
// that involves conditional statements and other control structures, and describe
// how changes to the code affect the outcomes"
import type { PracticeItem } from "../u04";
import type { ONG5U01LessonData } from "./index";

export const ONG5U01L2_GOAL =
  "I can read code with repeats and if statements, change one part of it, and describe how the change affects the outcome.";

export const ONG5U01L2_VOCAB = [
  { term: "Alter", def: "to change part of existing code, like changing a repeat count or a number in a condition." },
  { term: "Condition", def: "the true-or-false test inside an if statement, like score > 25." },
  { term: "Outcome", def: "what the code finally does or shows after it runs." },
  { term: "Threshold", def: "the number a condition compares against, like the 25 in score > 25." },
];

export const ONG5U01L2_TEACHING: ONG5U01LessonData["teaching"] = {
  workedExample:
    "Original code: set score to 0. repeat 3 times: add 10 to score. Trace: score ends at 30. Now alter ONE thing: change 'repeat 3 times' to 'repeat 5 times'. Trace again: 0, 10, 20, 30, 40, 50 - score now ends at 50. The change added 2 more repeats, each worth 10, so the outcome grew by 20, from 30 to 50. To describe a change's effect, trace the original, trace the altered code, and compare the two outcomes.",
  selfExplanation: {
    prompt: "In the worked example, the outcome grew by exactly 20. Why 20 and not some other amount?",
    choices: [
      "Each of the 2 extra repeats adds 10, so 2 x 10 = 20 more",
      "Changing any number in code always adds 20 to the final outcome",
      "Because 50 is a rounder number than 30, and code prefers round numbers",
    ],
    answer: "Each of the 2 extra repeats adds 10, so 2 x 10 = 20 more",
  },
  paired:
    "Original: set total to 0. repeat 4 times: add 5 to total. Altered: repeat count changed from 4 to 2. -> Original total: 20. Altered total: 2 x 5 = 10. Halving the repeats halved the outcome.",
  faded:
    "Original: set points to 0. repeat 3 times: add 8 to points, so points ends at 24. The add value is changed from 8 to 10. The new outcome is ___ points. -> 30",
};

export const ONG5U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Code: set score to 0. repeat 4 times: add 5 to score. The repeat count is changed from 4 to 6. What is the new final value of score?",
    answer: "30", accept: ["thirty"],
    hints: ["Trace the altered code, not the original.", "6 repeats, each adding 5.", "6 x 5 = 30."],
    wrongFeedback: "With the change, the repeat runs 6 times and adds 5 each time: 6 x 5 = 30. The original outcome was 20; the 2 extra repeats added 10 more.",
  },
  {
    n: 2, type: "mc",
    question: "Code: set total to 0. repeat 3 times: add 10 to total. The add value is changed from 10 to 4. How does the outcome change?",
    choices: [
      "Total goes from 30 down to 12",
      "Total stays at 30",
      "Total goes from 30 up to 40",
      "Total goes from 12 up to 30",
    ],
    answer: "Total goes from 30 down to 12",
    hints: ["Trace both versions: 3 repeats each.", "Original: 3 x 10 = 30. Altered: 3 x 4 = 12.", "Smaller adds give a smaller total: 30 down to 12."],
    wrongFeedback: "Original: 3 repeats of +10 gives 30. Altered: 3 repeats of +4 gives 12. So the total drops from 30 to 12 - the repeat count stayed the same, but each repeat adds less.",
  },
  {
    n: 3, type: "short",
    question: "Code: set temp to 12. if temp < 10 then: display 'Cold'. else: display 'Mild'. The starting value is changed from 12 to 7. What does the altered code display?",
    answer: "Cold", accept: ["cold"],
    hints: ["Use the new starting value: temp is now 7.", "Check the condition: is 7 < 10?", "7 < 10 is true, so the then part runs: Cold."],
    wrongFeedback: "With temp changed to 7, the condition 7 < 10 is true, so the then part runs and the code displays 'Cold'. The original value 12 made the condition false and displayed 'Mild' - changing the starting value flipped the outcome.",
  },
  {
    n: 4, type: "mc",
    question: "Code: set score to 20. if score > 25 then: display 'Bonus!'. The code never displays 'Bonus!'. Which single change makes it display 'Bonus!'?",
    choices: [
      "Change the threshold from 25 to 15",
      "Change the threshold from 25 to 30",
      "Change the message to 'bonus!' in lowercase",
      "Change score from 20 to 10",
    ],
    answer: "Change the threshold from 25 to 15",
    hints: ["The condition 20 > 25 is false. Which change makes the condition true?", "Compare 20 with each new threshold.", "20 > 15 is true, so lowering the threshold to 15 works."],
    wrongFeedback: "The condition must become true. With score = 20: 20 > 15 is true, so lowering the threshold to 15 makes 'Bonus!' display. Raising the threshold to 30 or lowering the score to 10 keeps the condition false.",
  },
  {
    n: 5, type: "short",
    question: "Code: set steps to 0. repeat 5 times: add 2 to steps. The repeat count stays at 5, but the add value is changed from 2 to 3. What is the new final value of steps?",
    answer: "15", accept: ["fifteen"],
    hints: ["Only the add value changed: each repeat now adds 3.", "5 repeats of +3.", "5 x 3 = 15."],
    wrongFeedback: "The repeat still runs 5 times, but now each repeat adds 3 instead of 2: 5 x 3 = 15. The original outcome was 10.",
  },
  {
    n: 6, type: "mc",
    question: "Code: set coins to 0. repeat 3 times: add 7 to coins. A student wants coins to end at 28 without changing the add value of 7. What should the student change?",
    choices: [
      "Change the repeat count from 3 to 4",
      "Change the starting value from 0 to 1",
      "Add an if statement after the repeat",
      "Change the variable name from coins to money",
    ],
    answer: "Change the repeat count from 3 to 4",
    hints: ["28 divided by 7 is how many repeats?", "Each repeat adds 7. 7, 14, 21, 28 - count the steps.", "4 repeats of +7 give 28."],
    wrongFeedback: "Each repeat adds 7, and 28 / 7 = 4, so the repeat must run 4 times. Changing the start to 1 would give 22, and renaming the variable or adding an unused if changes nothing about the value.",
  },
  {
    n: 7, type: "short",
    question: "Code: set age to 9. if age >= 10 then: display 'Tween'. else: display 'Kid'. What does this code display? (>= means 'greater than or equal to'.)",
    answer: "Kid", accept: ["kid"],
    hints: ["Check the condition with age = 9: is 9 >= 10?", "9 is less than 10, so the condition is false.", "A false condition runs the else part: Kid."],
    wrongFeedback: "age is 9, and 9 >= 10 is false because 9 is less than 10. A false condition runs the else part, so the code displays 'Kid'.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "True or false? Code: set total to 0. repeat 2 times: add 15 to total. If the repeat count is changed from 2 to 3, the final total increases by 15.",
    choices: ["True", "False"],
    answer: "True",
    hints: ["Trace both versions and compare.", "Original: 2 x 15 = 30. Altered: 3 x 15 = 45.", "45 - 30 = 15, so the increase is 15."],
    wrongFeedback: "Original total: 2 x 15 = 30. Altered total: 3 x 15 = 45. The increase is 45 - 30 = 15 - exactly one more repeat's worth. The statement is true.",
  },
  {
    n: 9, type: "short",
    question: "Code: set points to 50. if points > 40 then: subtract 10 from points. The threshold is changed from 40 to 60. What is the final value of points in the altered code?",
    answer: "50", accept: ["fifty"],
    hints: ["In the altered code, check the condition: is 50 > 60?", "50 > 60 is false, so the subtract never runs.", "Nothing is subtracted, so points stays at 50."],
    wrongFeedback: "In the altered code the condition is 50 > 60, which is false, so the subtract step never runs and points stays at 50. In the original code the condition was true and points dropped to 40 - raising the threshold changed the outcome.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - value check",
    question: "Code: set score to 0. repeat 3 times: add 6 to score. if score >= 18 then: add 2 to score. What is the final value of score?",
    answer: "20", accept: ["twenty"],
    hints: ["Finish the repeat first: 3 x 6.", "The repeat gives 18. Check: is 18 >= 18?", "18 >= 18 is true (>= includes equal), so add 2: 18 + 2 = 20."],
    wrongFeedback: "The repeat gives 3 x 6 = 18. The condition 18 >= 18 is true because >= includes 'equal to', so the if adds 2. Final score: 18 + 2 = 20.",
  },
];
