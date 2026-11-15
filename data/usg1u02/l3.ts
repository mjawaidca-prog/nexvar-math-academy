// Lesson USG1U02 L3 - US G1 "adding three whole numbers" (CCSS 1.OA.A.2)
import type { PracticeItem } from "../u04";
import type { USG1U02LessonData } from "./index";

export const USG1U02L3_GOAL = "I can solve word problems that add three whole numbers with a sum of 20 or less, by grouping two numbers first - making a ten is the fastest group.";

export const USG1U02L3_VOCAB = [{"term": "Addend", "def": "a number you add. In 4 + 6 + 3, the addends are 4, 6 and 3."}, {"term": "Sum", "def": "the answer when you add. The sum of 4 + 6 + 3 is 13."}, {"term": "Make a ten", "def": "to group two addends that make 10 first, like 4 + 6, then add the rest."}];

export const USG1U02L3_TEACHING: USG1U02LessonData["teaching"] = {
  workedExample: "Add 4 + 6 + 3. Step 1: look for two addends that make a ten: 4 + 6 = 10. Step 2: add the last addend to the ten: 10 + 3 = 13. So 4 + 6 + 3 = 13. You may group the addends in any order - the sum stays the same - so always pick the friendliest group first: a ten if you can make one, or a double you know.",
  selfExplanation: { prompt: "Grouping 4 + 6 first in 4 + 6 + 3 helps because...", choices: ["Bigger numbers must always go first in every addition problem", "4 + 6 makes a ten", "The number 3 does not need to be added at all in this problem"], answer: "4 + 6 makes a ten" },
  paired: "Add 5 + 3 + 5. Which two addends make the friendliest group, and what is the sum? -> Group the two 5s: 5 + 5 = 10, then 10 + 3 = 13. The sum is 13.",
  faded: "\"Add 2 + 8 + 4: first ___ + ___ = 10, then 10 + ___ = ___\" -> 2; 8; 4; 14"
};

export const USG1U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "Solve: 2 + 3 + 4 = ?",
    answer: "9",
    accept: ["9"],
    hints: ["Add two numbers first, then add the third.", "2 + 3 = 5. Now add the last number.", "5 + 4 = ?"],
    wrongFeedback: "Add in steps: 2 + 3 = 5, then 5 + 4 = 9.",
  },
  {
    n: 2,
    type: "short",
    question: "Solve: 5 + 5 + 2 = ?",
    answer: "12",
    accept: ["12"],
    hints: ["Look for a friendly group: the two 5s make a ten.", "5 + 5 = 10. Now add the last addend.", "10 + 2 = ?"],
    wrongFeedback: "Make a ten first: 5 + 5 = 10, then 10 + 2 = 12.",
  },
  {
    n: 3,
    type: "mc",
    question: "Solve: 3 + 4 + 6 = ?",
    choices: ["11", "13", "14"],
    answer: "13",
    hints: ["Look for two addends that make a ten.", "4 + 6 = 10. Now add the 3.", "10 + 3 = ?"],
    wrongFeedback: "Make a ten with 4 + 6 = 10, then add 3: the sum is 13.",
  },
  {
    n: 4,
    type: "short",
    question: "Sam picks 3 red apples, 5 green apples and 4 yellow apples. How many apples does Sam pick in all?",
    answer: "12",
    accept: ["12", "12 apples"],
    hints: ["Add all three groups: 3 + 5 + 4.", "Group 5 + ... try 3 + ... first add 3 + 5 = 8.", "Now add the last group: 8 + 4."],
    wrongFeedback: "Add the three groups: 3 + 5 = 8, then 8 + 4 = 12 apples in all.",
  },
  {
    n: 5,
    type: "short",
    question: "Solve: 8 + 2 + 5 = ?",
    answer: "15",
    accept: ["15"],
    hints: ["Look for a pair that makes a ten.", "8 + 2 = 10. Now add the last addend.", "10 + 5 = ?"],
    wrongFeedback: "Make a ten: 8 + 2 = 10, then 10 + 5 = 15.",
  },
  {
    n: 6,
    type: "short",
    question: "Kim says: \"4 + 4 + 4 = 10.\" Find Kim's mistake: what is 4 + 4 + 4 really?",
    answer: "12",
    accept: ["12"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["Add carefully in steps. First 4 + 4.", "4 + 4 = 8. Now add the THIRD 4 - a whole 4, not 2.", "8 + 4 = ?"],
    wrongFeedback: "Kim did not add the whole third 4. 4 + 4 = 8, then 8 + 4 = 12, so 4 + 4 + 4 = 12, not 10.",
  },
  {
    n: 7,
    type: "short",
    question: "Solve: 1 + 9 + 7 = ?",
    answer: "17",
    accept: ["17"],
    hints: ["Look for a pair that makes a ten.", "1 + 9 = 10. Now add the last addend.", "10 + 7 = ?"],
    wrongFeedback: "Make a ten: 1 + 9 = 10, then 10 + 7 = 17.",
  },
  {
    n: 8,
    type: "short",
    question: "(a) Solve: 6 + 4 + 3 = ? (b) Solve: 7 + 2 + 2 = ?",
    answer: "(a) 13 (b) 11",
    accept: ["13; 11", "(a) 13. (b) 11"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["For (a): make a ten with 6 + 4, then add 3.", "For (b): 2 + 2 is a double you know, or add 7 + 2 first.", "(a) 10 + 3; (b) 9 + 2."],
    wrongFeedback: "Part (a): 6 + 4 = 10, then 10 + 3 = 13. Part (b): 7 + 2 = 9, then 9 + 2 = 11.",
  },
];
