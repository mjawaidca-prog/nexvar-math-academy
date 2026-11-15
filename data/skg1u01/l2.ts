// Lesson SKG1U01 L2 - SK G1 N1.6 "Estimate quantities to 20 by using referents."
// Indicator: "Select an estimate for a given quantity by choosing between at
// least two possible options and explain the choice."
import type { PracticeItem } from "../u04";
import type { SKG1U01LessonData } from "./index";

export const SKG1U01L2_GOAL =
  "I can choose the better of two estimates for a quantity and explain my choice by comparing the quantity to a referent.";

export const SKG1U01L2_VOCAB = [
  { term: "Referent", def: "a group you know the size of, used to judge other groups." },
  { term: "Better estimate", def: "the estimate that is closer to the real amount." },
  { term: "Too big / too small", def: "words for an estimate that misses: too big means more than the real amount, too small means less." },
];

export const SKG1U01L2_TEACHING: SKG1U01LessonData["teaching"] = {
  workedExample:
    "A jar of marbles. Our referent is a scoop of 10 marbles. The jar looks like a bit less than 2 scoops. Two estimates are offered: about 8 or about 18. Check each one against the referent. About 8 is less than ONE scoop - but the jar holds almost 2 scoops, so 8 is too small. About 18 is a bit less than 2 scoops (2 x 10 = 20), and that matches what we see. Choose about 18, because the jar holds almost 2 referent scoops.",
  selfExplanation: {
    prompt: "The jar looks like almost 2 scoops of 10. Why is 'about 18' a better estimate than 'about 8'?",
    choices: [
      "18 is a bigger number, and bigger numbers are always better estimates",
      "8 is less than one full scoop, but the jar holds almost two scoops",
      "18 comes after 8 when we count, so it must be the answer",
    ],
    answer: "8 is less than one full scoop, but the jar holds almost two scoops",
  },
  paired:
    "Referent: a row of 5 shells. A bucket of shells looks like about 3 rows. Estimates: about 9 or about 15? -> About 15: 3 rows x 5 = 15. About 9 is not close to 3 full rows.",
  faded:
    "Referent: 10. A group looks like a little more than 1 referent group. Estimates: about 4 or about 13? The better estimate is ___ because it is a little more than ___. -> 13; 10",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "groups",
      clusters: [
        { dots: [{ tone: "a", count: 10 }] },
        { dots: [{ tone: "b", count: 10 }, { tone: "b", count: 8 }] },
      ],
      joiner: "=",
      caption: "One scoop is 10 marbles. The jar looks like a bit less than 2 scoops - about 18 marbles, not about 8.",
    },
  },
};

export const SKG1U01L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Your referent is a pile of 5 counters. A group looks like about 2 piles. Which estimate is better: about 4 or about 10?",
    answer: "About 10", accept: ["10", "about ten"],
    hints: [
      "How many piles does the group look like, and how big is each pile?",
      "2 piles of 5 is 2 x 5 = 10.",
      "About 4 is less than one pile. About 10 matches 2 piles.",
    ],
    wrongFeedback:
      "The group looks like about 2 piles, and each pile is 5, so it is about 2 x 5 = 10. About 4 is smaller than a single pile, so it cannot fit a group of 2 piles.",
  },
  {
    n: 2, type: "mc",
    question: "Your referent is a strip of 10 stickers. A page of stickers looks like a little less than 2 strips. Which is the better estimate?",
    choices: ["About 17", "About 6", "About 20"],
    answer: "About 17",
    hints: [
      "Two full strips would be exactly 20.",
      "The page is a little LESS than 2 strips, so the estimate is a little less than 20.",
      "A little less than 20 is about 17.",
    ],
    wrongFeedback:
      "Two strips would be exactly 20, but the page is a little less than 2 strips, so the estimate must be a little less than 20: about 17. About 6 is less than one strip.",
  },
  {
    n: 3, type: "short",
    question: "Your referent is a pile of 5 rocks. A garden bed has rocks that look like about 3 piles, maybe a tiny bit more. Which estimate is better: about 15 or about 19?",
    answer: "About 15", accept: ["15", "about fifteen"],
    hints: [
      "3 piles of 5 is how many?",
      "3 x 5 = 15, and 'a tiny bit more' stays close to 15.",
      "About 19 is close to 4 piles (20). The bed looks like 3 piles, so about 15.",
    ],
    wrongFeedback:
      "Three piles of 5 makes 15, and a tiny bit more is still close to 15. About 19 would mean almost 4 piles, which is more than what we see.",
  },
  {
    n: 4, type: "mc",
    question: "Why is 'about 30' a bad estimate for a group that looks like about 2 piles of 10?",
    choices: [
      "Because 2 piles of 10 make about 20, not 30",
      "Because estimates must always end in the number 5",
      "Because 30 is too hard a number to say",
    ],
    answer: "Because 2 piles of 10 make about 20, not 30",
    hints: [
      "Check the estimate against the referent: 2 piles of 10 is how many?",
      "2 x 10 = 20. Is 30 close to 20?",
      "An estimate must match the referent groups: 2 piles of 10 is about 20.",
    ],
    wrongFeedback:
      "Estimates are checked against the referent. Two piles of 10 make about 20, so about 30 is too big - it would need 3 piles. Estimates do not have to end in 5.",
  },
  {
    n: 5, type: "short",
    question: "Your referent is a group of 10 pinecones. A basket holds less than 1 full group - about half a group. Which estimate is better: about 5 or about 14?",
    answer: "About 5", accept: ["5", "about five"],
    hints: [
      "The basket holds less than one full group of 10.",
      "About half of 10 is about 5.",
      "About 14 is more than a full group. The basket holds less than a group, so about 5.",
    ],
    wrongFeedback:
      "The basket holds about half of one group of 10, and half of 10 is 5. About 14 would be more than a whole group, which is more than the basket holds.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia's referent is a row of 10 dots. She looks at a group that is about 1 full row and says, 'It is about 1 row, so my estimate is about 2.' What estimate should Mia have given?",
    answer: "About 10", accept: ["10", "about ten"],
    hints: [
      "Mia compared the group to her referent correctly - about 1 row. Where did her number go wrong?",
      "One row of her referent is worth 10, not 2.",
      "About 1 row of 10 is about 10.",
    ],
    wrongFeedback:
      "Mia's comparison was right - the group is about 1 row - but she forgot what her referent is worth. One row is 10 dots, so about 1 row is an estimate of about 10, not about 2.",
  },
  {
    n: 7, type: "mc",
    question: "Your referent is a pile of 5 counters. Which group would you estimate as 'about 20'?",
    choices: [
      "A group that looks like 1 pile",
      "A group that looks like about 4 piles",
      "A group that looks like about 2 piles",
    ],
    answer: "A group that looks like about 4 piles",
    hints: [
      "Work backwards: 20 divided into piles of 5 is how many piles?",
      "Count by 5s to 20: 5, 10, 15, 20 - that is 4 piles.",
      "About 20 means about 4 piles of 5.",
    ],
    wrongFeedback:
      "Count by 5s: 1 pile is 5, 2 piles are 10, 4 piles are 20. So 'about 20' matches a group that looks like about 4 piles.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Your referent is a group of 10. A box of markers looks like a bit more than 1 group. Which estimate is better: about 3 or about 12? (b) About how many referent groups did you compare the box to: 1 or 3?",
    answer: "(a) About 12 (b) 1",
    accept: ["about 12; 1", "12 and 1", "About 12, compared to 1 group"],
    hints: [
      "For (a): a bit more than 10 is which number? For (b): the box looks like a bit more than how many groups?",
      "(a) A bit more than 1 group of 10 is a bit more than 10. (b) You compared it to 1 group.",
      "(a) About 12. (b) 1 group.",
    ],
    wrongFeedback:
      "Part (a): the box is a bit more than 1 group of 10, so a bit more than 10 - about 12, not about 3. Part (b): you compared the box to 1 referent group.",
  },
];
