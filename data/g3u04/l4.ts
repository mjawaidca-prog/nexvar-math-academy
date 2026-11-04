// Lesson G3U04 L4 - transcribed from curriculum/content/G3U04-multiply-divide-sense.md
import type { PracticeItem } from "../u04";

export const G3U04L4_GOAL =
  "I can divide by sharing fairly and by making groups. I can check every division with multiplication, because division and multiplication are inverse operations.";

export const G3U04L4_VOCAB = [
  { term: "Division", def: "splitting a total into equal parts, or measuring it out in equal groups. The sign is /." },
  { term: "Equal sharing", def: "dealing a total out fairly: \"12 shared among 3 friends - how many does each friend get?\"" },
  { term: "Equal grouping", def: "packing a total into groups of a set size: \"12 cookies, 4 to a bag - how many bags?\"" },
  { term: "Quotient", def: "the result of a division: in sharing it is the size of each share; in grouping it is the number of groups." },
];

export const G3U04L4_TEACHING = {
  workedExample:
    "12 cookies are shared equally among 3 friends. How many cookies does each friend get? Step 1 (name the question): SHARING. The total is 12. The shares are 3. We want the size of each share. Step 2 (deal them out): deal one cookie to each friend, round and round: after 4 rounds every friend holds 4 and the cookies are gone. Step 3 (write it): 12 / 3 = 4. Each friend gets 4 cookies. Step 4 (check by the inverse): division is checked by multiplication: 3 x 4 = 12.",
  selfExplanation: {
    prompt: "The answer 4 is checked by multiplying 3 x 4 because...",
    choices: [
      "Multiplication rebuilds the total from the shares - if the shares rebuild 12, the dealing was fair and complete",
      "Checking is just doing the question twice",
    ],
    answer: "Multiplication rebuilds the total from the shares - if the shares rebuild 12, the dealing was fair and complete",
  },
  paired: "20 stickers shared equally among 5 children: 20 / 5 = 4 each (check: 5 x 4 = 20)",
  faded:
    "\"18 / 6 = ___ - and the check is 6 x ___ = 18\" -> 3; 3",
};

export const G3U04L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "12 cookies are shared equally among 3 friends. How many cookies does each friend get?",
    answer: "4 cookies", accept: ["4"],
    hints: [
      "Sharing or grouping? What is the total, and how many shares?",
      "Deal the cookies out in rounds - one to each friend, then count the rounds.",
      "Four rounds empties the pile: each friend holds 4. Check: 3 x 4 = 12.",
    ],
  },
  {
    n: 2, type: "short",
    question: "20 / 5 = ___",
    answer: "4",
    hints: [
      "Read it as sharing: 20 dealt into 5 equal shares. Each share is...?",
      "Ask the multiplication question: 5 x ? = 20.",
      "5 x 4 = 20, so each share is 4.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "24 juice boxes are packed into packs of 6. Which division finds the number of packs?",
    choices: ["24 / 6", "24 / 4", "6 / 24", "24 x 6"], answer: "24 / 6",
    hints: [
      "Grouping: total 24, group size 6. Which option divides the total by the group size?",
      "Option D multiplies (that would build 144 boxes from nothing). Option C divides backwards - the total must come first.",
      "Total / group size = number of groups.",
    ],
  },
  {
    n: 4, type: "short",
    question: "Use your answer to Q3: how many packs are there?",
    answer: "4 packs", accept: ["4"],
    hints: [
      "Ask the multiplication question: 6 x ? = 24.",
      "Count by 6s to 24 and count your counts.",
      "Four counts: 4 packs. Check: 4 x 6 = 24.",
    ],
  },
  {
    n: 5, type: "short",
    question: "There are 18 students in a class. The teacher makes teams of 3 students. How many teams are there?",
    answer: "6 teams", accept: ["6"],
    hints: [
      "Grouping or sharing? The team size is given - what are you counting?",
      "Count by 3s up to 18 and count the counts.",
      "Six counts of 3 make 18: 6 teams. Check: 6 x 3 = 18.",
    ],
  },
  {
    n: 6, type: "short",
    question: "28 grapes are shared equally among 4 children. How many grapes does each child get?",
    answer: "7 grapes", accept: ["7"],
    hints: [
      "Sharing: the total and the number of shares are given. Deal them out or ask the multiplication question.",
      "4 x ? = 28 - count by 4s to 28.",
      "Seven counts: each child gets 7. Check: 4 x 7 = 28.",
    ],
  },
  {
    n: 7, type: "short",
    question: "15 / 3 = ___",
    answer: "5",
    hints: [
      "15 into 3 equal shares - or 3 x ? = 15.",
      "Count by 3s to 15, counting your counts.",
      "Five counts: the quotient is 5.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai shares 20 marbles equally among 5 friends. Kai says each friend gets 5 marbles, \"because 20 and 5 make 5.\" Find Kai's mistake and give the correct share. Use multiplication to prove it.",
    answer: "4", accept: ["4 marbles", "5 marbles each would need 5 x 5 = 25 marbles - more than the 20 there are. Correct share: 20 / 5 = 4 marbles each, proven by 5 x 4 = 20."],
    hints: [
      "Test Kai's share before trusting it: if each of 5 friends gets 5, how many marbles does that use?",
      "25 > 20 - the pile runs out. Shares must rebuild the total exactly.",
      "Find the share that multiplies back to 20 with 5 friends.",
    ],
    wrongFeedback:
      "A share is not a guess - it is a promise. Multiply it back: shares x share-size must rebuild the total exactly. 5 x 5 promises 25 marbles from a pile of 20.",
  },
  {
    n: 9, type: "short",
    question: "A teacher has 36 pencils. She puts 9 pencils into each jar. How many jars does she fill?",
    answer: "4 jars", accept: ["4"],
    hints: [
      "Grouping: jars are the groups, 9 is the group size. What are you counting?",
      "Ask the multiplication question: 9 x ? = 36.",
      "Four jars. Check: 4 x 9 = 36.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find 32 / 8. Then prove your answer with multiplication.",
    answer: "4", accept: ["4, because 8 x 4 = 32"],
    hints: [
      "Either reading works: 32 shared into 8 shares, or groups of 8 in 32. Ask: 8 x ? = 32.",
      "Count by 8s to 32, tracking the counts.",
      "State the quotient and write the multiplication that proves it.",
    ],
  },
];
