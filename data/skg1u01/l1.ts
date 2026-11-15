// Lesson SKG1U01 L1 - SK G1 N1.6 "Estimate quantities to 20 by using referents."
import type { PracticeItem } from "../u04";
import type { SKG1U01LessonData } from "./index";

export const SKG1U01L1_GOAL =
  "I can estimate a quantity up to 20 by comparing it with a referent I know, like a pile of 5 counters or a row of 10 dots.";

export const SKG1U01L1_VOCAB = [
  { term: "Referent", def: "a group you know the size of, used to judge other groups. A pile of exactly 5 counters can be a referent." },
  { term: "Estimate", def: "a smart guess that is close to the real amount. An estimate does not have to be exact." },
  { term: "About", def: "close to a number, not exactly it. 'About 15' means near 15." },
];

export const SKG1U01L1_TEACHING: SKG1U01LessonData["teaching"] = {
  workedExample:
    "Our referent is a pile of exactly 5 counters - we counted it, so we KNOW it is 5. Jay's jar of buttons looks like about 3 referent piles side by side. So we estimate: 3 piles x 5 counters = 15, so the jar holds about 15 buttons. The estimate does not have to be exact. The referent is what makes it a smart guess instead of a wild guess: we compared the jar to something we know.",
  selfExplanation: {
    prompt: "Why do we compare the jar to the pile of 5 instead of just picking any number?",
    choices: [
      "Because the teacher said the answer is always the number 5, no matter what we are estimating",
      "So our guess is close, not wild",
      "Because counters are the only things in the world that anyone is allowed to count",
    ],
    answer: "So our guess is close, not wild",
  },
  paired:
    "The referent pile has 5 counters. A bowl of beads looks like about 2 referent piles. Estimate the beads. -> About 10 beads: 2 piles x 5 = 10.",
  faded:
    "A referent tower has 10 cubes. A box of crayons looks like about 2 towers of crayons, so a good estimate is about ___ crayons. -> 20",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "groups",
      clusters: [
        { dots: [{ tone: "a", count: 5 }] },
        { dots: [{ tone: "b", count: 5 }, { tone: "b", count: 5 }, { tone: "b", count: 5 }] },
      ],
      joiner: "=",
      caption: "The referent pile of 5 counters, and a jar that looks like about 3 piles like it: 3 x 5 = 15, so estimate about 15.",
    },
  },
};

export const SKG1U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is a referent?",
    choices: [
      "The answer you get by counting every single object one by one",
      "A group you know the size of, used to judge other groups",
      "A number you pick because it is your favourite",
    ],
    answer: "A group you know the size of, used to judge other groups",
    hints: [
      "Think about the pile of 5 counters in the worked example.",
      "A referent is something we already know, and we compare new groups to it.",
      "Pick the choice about a known group used for judging other groups.",
    ],
    wrongFeedback:
      "Counting every object one by one gives an exact count, not a referent. A referent is a group whose size you already know - like a counted pile of 5 - that you compare other groups to.",
  },
  {
    n: 2, type: "short",
    question: "Your referent is a pile of 5 counters. A cup of beans looks like about 3 referent piles. Estimate the number of beans in the cup.",
    answer: "About 15", accept: ["15", "about 15 beans", "15 beans"],
    hints: [
      "How many piles does the cup look like?",
      "Each pile is 5. Count by 5s for 3 piles.",
      "5, 10, 15 - 3 piles of 5 make about 15.",
    ],
    wrongFeedback:
      "Use the referent: 3 piles, and each pile is 5 beans. 3 x 5 = 15, so a good estimate is about 15 beans.",
  },
  {
    n: 3, type: "mc",
    question: "A referent strip shows 10 dots. The stickers on a book cover look like about 1 referent strip. Which is the best estimate for the stickers?",
    choices: ["About 2", "About 10", "About 19"],
    answer: "About 10",
    hints: [
      "How many referent strips does the group look like?",
      "It looks like about 1 strip, and one strip is 10 dots.",
      "About 1 x 10 is about 10.",
    ],
    wrongFeedback:
      "The stickers look like about 1 referent strip, and a strip is 10. So the best estimate is about 10 - 2 is far too few and 19 is almost 2 strips.",
  },
  {
    n: 4, type: "short",
    question: "Your referent is a handful of 5 crayons. A pencil box holds about 2 handfuls of crayons. Estimate the number of crayons in the pencil box.",
    answer: "About 10", accept: ["10", "about 10 crayons", "10 crayons"],
    hints: [
      "How many handfuls fit in the box?",
      "Each handful is 5 crayons. Count by 5s, 2 times.",
      "5, 10 - about 2 handfuls is about 10 crayons.",
    ],
    wrongFeedback:
      "Each handful is the referent: 5 crayons. About 2 handfuls is 2 x 5 = 10, so estimate about 10 crayons.",
  },
  {
    n: 5, type: "mc",
    question: "A group looks a little MORE than 1 referent pile of 10. Which is the best estimate for the group?",
    choices: ["About 3", "About 12", "About 20"],
    answer: "About 12",
    hints: [
      "Start from the referent: 1 pile is 10.",
      "The group is a little more than 10 - not double, and not way less.",
      "A little more than 10 is about 12.",
    ],
    wrongFeedback:
      "One pile of 10 is the referent, and the group is just a little bigger than that. About 20 would be 2 full piles, and about 3 is less than one pile. About 12 fits 'a little more than 10'.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai counts his referent pile out loud: 1, 2, 3, 4, 5, 6 - the pile really has 6 counters. But Kai says, 'My referent is 5,' and he estimates a group of about 2 piles as 'about 10.' Kai used the wrong referent number. What number should Kai have used as his referent?",
    answer: "6", accept: ["6 counters", "six"],
    hints: [
      "A referent has to be counted correctly before you use it.",
      "Kai counted the pile himself. What did his count end at?",
      "He counted 1, 2, 3, 4, 5, 6 - so the pile is 6, not 5.",
    ],
    wrongFeedback:
      "Kai's own count ended at 6, so his referent is 6 counters. A referent only works if you count it correctly first - with a referent of 6, about 2 piles would be about 12.",
  },
  {
    n: 7, type: "short",
    question: "A referent row shows 10 dots. A plate of grapes looks like more than 1 row but less than 2 rows. Which estimate is better: about 8 or about 15?",
    answer: "About 15", accept: ["15", "about 15 grapes", "15 grapes"],
    hints: [
      "One full row is 10 grapes. Is the plate more or less than one row?",
      "The plate is more than 1 row, so the estimate must be more than 10.",
      "More than 10 but less than 20 - about 15 fits.",
    ],
    wrongFeedback:
      "The plate holds more than 1 row of 10, so the answer must be bigger than 10. About 8 is less than one row. About 15 - between 10 and 20 - is the better estimate.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Your referent is a pile of 5 buttons. A mug of buttons looks like about 4 piles. Estimate the buttons in the mug. (b) Is your answer an exact count or an estimate?",
    answer: "(a) About 20 (b) An estimate",
    accept: ["about 20; an estimate", "20 and an estimate", "About 20, and it is an estimate"],
    hints: [
      "For (a): count by 5s, 4 piles. For (b): did you count every button, or compare to a referent?",
      "(a) 5, 10, 15, 20. (b) You compared - you did not count them all.",
      "(a) About 20. (b) Comparing to a referent gives an estimate, not an exact count.",
    ],
    wrongFeedback:
      "Part (a): 4 piles of 5 is 4 x 5 = 20, so about 20 buttons. Part (b): you never counted the buttons one by one - you compared them to a referent, so the answer is an estimate, not an exact count.",
  },
];
