// Lesson MBG3U01 L1 - MB G3 3.N.10 "Apply mental math strategies to
// determine addition facts and related subtraction facts to 18 (9 + 9).
// Recall of addition and related subtraction facts to 18 is expected by
// the end of Grade 3."
import type { PracticeItem } from "../u04";
import type { MBG3U01LessonData } from "./index";

export const MBG3U01L1_GOAL =
  "I can use doubles, near doubles, make-10 and counting on to find addition facts to 18 quickly.";

export const MBG3U01L1_VOCAB = [
  { term: "Double", def: "adding a number to itself, like 7 + 7. Doubles are facts to learn by heart." },
  { term: "Near double", def: "an addition fact close to a double, like 7 + 8, which is 1 more than the double 7 + 7." },
  { term: "Make 10", def: "moving part of one number to the other number to make 10 first, like 8 + 5 = 8 + 2 + 3 = 10 + 3." },
  { term: "Count on", def: "starting from the larger number and counting up by the smaller number, like starting at 12 and counting 13, 14, 15, 16, 17 for 12 + 5." },
];

export const MBG3U01L1_TEACHING: MBG3U01LessonData["teaching"] = {
  workedExample:
    "Find 8 + 6 using make-10. Step 1: 8 needs 2 more to make 10. Step 2: split 6 into 2 + 4. Step 3: 8 + 2 = 10. Step 4: 10 + 4 = 14. So 8 + 6 = 14. Make-10 works because adding to 10 is easy - you just add the part that is left.",
  selfExplanation: {
    prompt: "In the worked example, why was 6 split into 2 + 4?",
    choices: [
      "Because 6 is always split into 2 + 4 in every addition fact",
      "Because 8 needed 2 to make 10, leaving 4",
      "Because 2 + 4 is a doubles fact",
    ],
    answer: "Because 8 needed 2 to make 10, leaving 4",
  },
  paired:
    "Find 6 + 7 using a near double. You know the double 6 + 6 = 12. 6 + 7 is 1 more than 6 + 6, so 6 + 7 = 12 + 1 = 13. -> 6 + 7 = 13, using the double 6 + 6 plus 1 more.",
  faded:
    "Find 7 + 7 using the doubles fact. 7 + 7 = ___. -> 14",
};

export const MBG3U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which fact is a doubles fact?",
    choices: ["6 + 7", "7 + 7", "8 + 5"],
    answer: "7 + 7",
    hints: [
      "A double adds a number to itself.",
      "Look for a fact where both numbers are the same.",
      "7 + 7 adds 7 to itself, so it is the double.",
    ],
    wrongFeedback:
      "A doubles fact adds a number to itself. 6 + 7 and 8 + 5 have two different numbers, but 7 + 7 adds 7 to itself, so 7 + 7 is the doubles fact.",
  },
  {
    n: 2, type: "short",
    question: "In Winnipeg, Amara has 8 stickers and gets 8 more stickers. Use the doubles fact: 8 + 8 = ?",
    answer: "16", accept: ["16 stickers", "sixteen"],
    hints: [
      "This is a double: the same number added to itself.",
      "Count by 8s, or think 8 + 8 is double 8.",
      "Double 8 is 16, so 8 + 8 = 16.",
    ],
    wrongFeedback:
      "8 + 8 is the double of 8. Double 8 means 8 taken twice: 8 + 8 = 16.",
  },
  {
    n: 3, type: "short",
    question: "To use make-10 on 9 + 6, first add ___ to 9 to make 10. What number goes in the blank?",
    answer: "1", accept: ["1 more", "one"],
    hints: [
      "How far is 9 from 10?",
      "Count up from 9 to 10.",
      "9 + 1 = 10, so you add 1 first.",
    ],
    wrongFeedback:
      "9 is only 1 away from 10, because 9 + 1 = 10. So the first make-10 step on 9 + 6 is to add 1 to 9.",
  },
  {
    n: 4, type: "mc",
    question: "You know the double 7 + 7 = 14. Use a near double to find 7 + 8.",
    choices: ["13", "15", "16"],
    answer: "15",
    hints: [
      "7 + 8 is very close to the double 7 + 7.",
      "8 is 1 more than 7, so 7 + 8 is 1 more than 14.",
      "14 + 1 = 15, so 7 + 8 = 15.",
    ],
    wrongFeedback:
      "7 + 8 is a near double: it is 1 more than 7 + 7 = 14. 14 + 1 = 15, so 7 + 8 = 15.",
  },
  {
    n: 5, type: "short",
    question: "Count on to find the sum. Start at 12 and count on 5: 12 + 5 = ?",
    answer: "17", accept: ["17 in total", "seventeen"],
    hints: [
      "Start at the larger number, 12.",
      "Count on 5: 13, 14, 15, 16, 17.",
      "After counting on 5 from 12, you land on 17.",
    ],
    wrongFeedback:
      "Counting on from 12 by 5 goes 13, 14, 15, 16, 17. So 12 + 5 = 17.",
  },
  {
    n: 6, type: "short",
    question: "Use make-10 on 8 + 5. You add 2 to 8 to make 10. The 5 is split into 2 + 3. After making 10, how much is left from the 5 to add?",
    answer: "3", accept: ["3 more", "three"],
    hints: [
      "The 5 was split into two parts: 2 and one other part.",
      "2 was used to make 10. 5 - 2 tells you what is left.",
      "5 - 2 = 3, so 3 is left to add to the 10.",
    ],
    wrongFeedback:
      "Make-10 splits 5 into 2 + 3. The 2 goes to the 8 to make 10, so the part left to add is 3, giving 10 + 3 = 13.",
  },
  {
    n: 7, type: "short",
    question: "At a Brandon fair, Noah has 9 red tokens and 7 blue tokens. Use make-10 to find 9 + 7 = ?",
    answer: "16", accept: ["16 tokens", "sixteen"],
    hints: [
      "9 needs 1 to make 10, so split 7 into 1 + 6.",
      "First add: 9 + 1 = 10.",
      "Then 10 + 6 = 16, so 9 + 7 = 16.",
    ],
    wrongFeedback:
      "With make-10: 9 + 1 = 10, and 7 splits into 1 + 6, leaving 6. Then 10 + 6 = 16, so 9 + 7 = 16.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Use a near double to find 8 + 9. Start with the double 8 + 8, then add 1 more. What is 8 + 9?",
    answer: "17", accept: ["17 in total", "seventeen"],
    hints: [
      "First find the double: 8 + 8 = 16.",
      "8 + 9 is 1 more than the double 8 + 8.",
      "16 + 1 = 17, so 8 + 9 = 17.",
    ],
    wrongFeedback:
      "The double is 8 + 8 = 16. A near double adds 1 more: 16 + 1 = 17, so 8 + 9 = 17.",
  },
  {
    n: 9, type: "mc",
    question: "Which make-10 step is correct for 6 + 8?",
    choices: [
      "Add 4 to 6 to make 10, then add the 4 that is left from 8",
      "Add 2 to 6 to make 10, then add the 6 that is left from 8",
      "Add 8 to 6 to make 10, then add 0",
    ],
    answer: "Add 4 to 6 to make 10, then add the 4 that is left from 8",
    hints: [
      "6 needs a certain amount to reach 10. How much is that?",
      "6 + 4 = 10, so 4 must come from the 8, and 8 - 4 = 4 is left.",
      "Add 4 to make 10, then add the other 4: 10 + 4 = 14.",
    ],
    wrongFeedback:
      "6 needs 4 to make 10, because 6 + 4 = 10. Splitting 8 into 4 + 4 leaves 4 to add, so 10 + 4 = 14. Adding only 2 would make 8, not 10.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Liam says, '9 + 8 = 16, because the double 8 + 8 is 16.' Is Liam correct?",
    choices: [
      "Yes - 9 + 8 = 16",
      "No - 9 + 8 = 17",
      "No - 9 + 8 = 18",
    ],
    answer: "No - 9 + 8 = 17",
    hints: [
      "9 + 8 is a near double of 8 + 8, not the double itself.",
      "8 + 8 = 16, and 9 + 8 has 1 more than that.",
      "16 + 1 = 17, so Liam's answer of 16 is not correct.",
    ],
    wrongFeedback:
      "Liam used the double 8 + 8 = 16, but 9 + 8 is 1 more than 8 + 8. 16 + 1 = 17, so 9 + 8 = 17 and Liam is not correct.",
  },
];
