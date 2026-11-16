// Lesson MBG3U01 L2 - MB G3 3.N.10 "Apply mental math strategies to
// determine addition facts and related subtraction facts to 18 (9 + 9).
// Recall of addition and related subtraction facts to 18 is expected by
// the end of Grade 3."
import type { PracticeItem } from "../u04";
import type { MBG3U01LessonData } from "./index";

export const MBG3U01L2_GOAL =
  "I can find related subtraction facts to 18 using fact families and think-addition.";

export const MBG3U01L2_VOCAB = [
  { term: "Fact family", def: "a set of related addition and subtraction facts that use the same three numbers, like 7, 9 and 16: 7 + 9 = 16, 9 + 7 = 16, 16 - 7 = 9 and 16 - 9 = 7." },
  { term: "Think-addition", def: "solving a subtraction by asking what must be added, like solving 14 - 6 by asking '6 + ? = 14'." },
  { term: "Related fact", def: "a fact that uses the same numbers as another fact, so knowing one fact helps you know the other." },
];

export const MBG3U01L2_TEACHING: MBG3U01LessonData["teaching"] = {
  workedExample:
    "Find 14 - 6 using think-addition. Step 1: turn the subtraction into an addition question: 6 + ? = 14. Step 2: count on or use a known fact: 6 + 8 = 14. Step 3: so the missing number is 8, and 14 - 6 = 8. Think-addition works because addition and subtraction are related - they use the same fact family.",
  selfExplanation: {
    prompt: "Why does think-addition help you solve 14 - 6?",
    choices: [
      "Because subtraction and addition use the same fact family",
      "Because you never have to know any addition facts at all",
      "Because the answer to every subtraction fact to 18 is 8",
    ],
    answer: "Because subtraction and addition use the same fact family",
  },
  paired:
    "Find 15 - 7 using think-addition. Ask: 7 + ? = 15. You know 7 + 8 = 15, so 15 - 7 = 8. -> 15 - 7 = 8, because 7 + 8 = 15.",
  faded:
    "The fact family for 9, 5 and 14 includes 14 - 9 = ___. -> 5",
};

export const MBG3U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which addition fact helps you solve 13 - 5?",
    choices: ["5 + 8 = 13", "5 + 7 = 12", "8 + 8 = 16"],
    answer: "5 + 8 = 13",
    hints: [
      "Think-addition asks: 5 + ? = 13.",
      "The helping fact must use 5 and end at 13.",
      "5 + 8 = 13 uses both numbers and reaches 13.",
    ],
    wrongFeedback:
      "For 13 - 5, think-addition asks 5 + ? = 13. The fact 5 + 8 = 13 uses the 5 and reaches 13, so it is the helping fact - and it also tells you 13 - 5 = 8.",
  },
  {
    n: 2, type: "short",
    question: "Use think-addition to find 12 - 4. Ask: 4 + ? = 12. What is 12 - 4?",
    answer: "8", accept: ["8 in total", "eight"],
    hints: [
      "Ask what joins 4 to make 12.",
      "Count on from 4: 4 + 8 reaches 12.",
      "4 + 8 = 12, so 12 - 4 = 8.",
    ],
    wrongFeedback:
      "Think-addition: 4 + 8 = 12, so the missing part is 8. That means 12 - 4 = 8.",
  },
  {
    n: 3, type: "short",
    question: "You know 7 + 9 = 16. Use the fact family to find 16 - 9 = ?",
    answer: "7", accept: ["7 in total", "seven"],
    hints: [
      "The fact family uses the same three numbers: 7, 9 and 16.",
      "If 7 + 9 = 16, then taking 9 away from 16 leaves the other part.",
      "16 - 9 leaves 7, because 7 + 9 = 16.",
    ],
    wrongFeedback:
      "In the fact family for 7, 9 and 16, 7 + 9 = 16. Taking 9 away from 16 leaves the other number in the family: 16 - 9 = 7.",
  },
  {
    n: 4, type: "mc",
    question: "Find 17 - 8. Think: 8 + ? = 17.",
    choices: ["8", "9", "10"],
    answer: "9",
    hints: [
      "Ask what joins 8 to make 17.",
      "8 + 9 = 17 is a near-double fact you know.",
      "Since 8 + 9 = 17, 17 - 8 = 9.",
    ],
    wrongFeedback:
      "Think-addition: 8 + 9 = 17, so the missing number is 9. Therefore 17 - 8 = 9, not 8 or 10.",
  },
  {
    n: 5, type: "short",
    question: "To solve 15 - 6 with think-addition, you ask: 6 + ___ = 15. What number goes in the blank?",
    answer: "9", accept: ["9 in total", "nine"],
    hints: [
      "You need the number that joins 6 to make 15.",
      "Count on from 6 to 15, or use 6 + 9.",
      "6 + 9 = 15, so the blank is 9 - and 15 - 6 = 9 too.",
    ],
    wrongFeedback:
      "Think-addition asks 6 + ? = 15. Since 6 + 9 = 15, the blank is 9. That is also the answer to 15 - 6.",
  },
  {
    n: 6, type: "short",
    question: "Near Lake Winnipeg, Priya catches 11 fish in a story game and gives away 5. How many are left: 11 - 5 = ?",
    answer: "6", accept: ["6 fish", "six"],
    hints: [
      "Use think-addition: 5 + ? = 11.",
      "5 + 6 = 11 is close to the double 5 + 5 = 10, plus 1 more.",
      "5 + 6 = 11, so 11 - 5 = 6.",
    ],
    wrongFeedback:
      "Think-addition: 5 + 6 = 11, so taking 5 away from 11 leaves 6. 11 - 5 = 6.",
  },
  {
    n: 7, type: "mc",
    question: "Sofia says the fact family for 8, 7 and 15 includes the fact 15 - 7 = 8. Is Sofia correct?",
    choices: [
      "Yes - 15 - 7 = 8 belongs to the family for 8, 7 and 15",
      "No - 15 - 7 = 7 belongs to that family",
      "No - subtraction facts are never in a fact family",
    ],
    answer: "Yes - 15 - 7 = 8 belongs to the family for 8, 7 and 15",
    hints: [
      "Check the addition fact first: 8 + 7 = 15.",
      "A fact family includes the related subtraction facts with the same three numbers.",
      "Since 8 + 7 = 15, taking 7 from 15 leaves 8.",
    ],
    wrongFeedback:
      "The family for 8, 7 and 15 comes from 8 + 7 = 15. Its related subtraction facts are 15 - 8 = 7 and 15 - 7 = 8, so Sofia is correct.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Use think-addition to find 16 - 9. Ask: 9 + ? = 16. What is 16 - 9?",
    answer: "7", accept: ["7 in total", "seven"],
    hints: [
      "Ask what joins 9 to make 16.",
      "9 + 7 = 16 - split it as 9 + 1 = 10, then 10 + 6 = 16, which is 1 + 6 = 7 added.",
      "Since 9 + 7 = 16, 16 - 9 = 7.",
    ],
    wrongFeedback:
      "Think-addition: 9 + 7 = 16, so the missing number is 7. Therefore 16 - 9 = 7.",
  },
  {
    n: 9, type: "short",
    question: "Recall the double fact to find 18 - 9 = ?",
    answer: "9", accept: ["9 in total", "nine"],
    hints: [
      "18 is the double of one number in this fact.",
      "9 + 9 = 18 is the double that matches.",
      "If 9 + 9 = 18, then 18 - 9 = 9.",
    ],
    wrongFeedback:
      "The double 9 + 9 = 18 matches this fact family, so taking 9 away from 18 leaves the other 9: 18 - 9 = 9.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Ben says, '14 - 6 = 7, because 6 + 7 = 13.' Is Ben correct?",
    choices: [
      "Yes - 14 - 6 = 7",
      "No - 14 - 6 = 8",
      "No - 14 - 6 = 9",
    ],
    answer: "No - 14 - 6 = 8",
    hints: [
      "Check Ben's addition: does 6 + 7 reach 14?",
      "6 + 7 = 13, not 14, so 7 cannot be the missing number for 14.",
      "6 + 8 = 14, so 14 - 6 = 8.",
    ],
    wrongFeedback:
      "Ben's check fails: 6 + 7 = 13, not 14. Think-addition needs a fact that reaches 14: 6 + 8 = 14, so 14 - 6 = 8 and Ben is not correct.",
  },
];
