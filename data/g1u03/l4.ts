// Lesson G1U03 L4 - transcribed from curriculum/content/G1U03-comparing-sharing.md
import type { PracticeItem } from "../u04";

export const G1U03L4_GOAL =
  "I can share things fairly into groups, and I know the number stays the same.";

export const G1U03L4_VOCAB = [
  { term: "Share", def: "give the same number to each group, one at a time: one for you, one for you." },
  { term: "Group", def: "a set of things put together, like a pile or a bowl." },
  { term: "Fair", def: "every group gets the same number." },
  { term: "Stays the same", def: "moving things around does not make more or fewer of them." },
];

export const G1U03L4_TEACHING = {
  workedExample:
    "Share 6 counters between 2 bowls, the same in each bowl. Step 1: Deal one by one: one in this bowl, one in that bowl, and keep going. Step 2: Each bowl ends with 3 counters. Step 3: Count them all: 3 and 3 makes 6. Sharing did not change the number - still 6 in all.",
  selfExplanation: {
    prompt: "We moved the counters into bowls. Did the number change?",
    choices: [
      "No. It stays 6.",
      "Yes. It is more now.",
    ],
    answer: "No. It stays 6.",
  },
  paired: "Share 8 counters between 2 plates, the same on each plate. How many on each plate? -> 4",
  faded:
    "\"Share 4 counters between 2 cups: ___ in each cup. In all, still ___.\" -> 2; 4",
};

export const G1U03L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Share 6 grapes between 2 bowls, the same in each bowl. How many grapes in each bowl?",
    answer: "3",
    hints: [
      "How can you share fairly, one at a time?",
      "Deal the grapes: one in bowl 1, one in bowl 2, until all 6 are dealt.",
      "Each bowl got one grape three times, so each bowl has ___ grapes.",
    ],
    wrongFeedback:
      "Deal them one by one: one here, one there. 6 dealt fairly into 2 bowls gives 3 in each bowl.",
  },
  {
    n: 2, type: "short",
    question: "Put 8 counters into groups of 2. How many groups do you make?",
    answer: "4",
    hints: [
      "What size is each group?",
      "Take 2 counters, make a pile. Take 2 more. Keep going until the 8 counters are gone.",
      "Your piles are 2, 2, 2, and one more 2 - that is ___ groups.",
    ],
    wrongFeedback:
      "Take away 2 at a time and count the piles: 2, 2, 2, 2. That is 4 groups.",
  },
  {
    n: 3, type: "mc",
    question: "Ana shares 10 stickers between 2 friends, the same for each friend. How many stickers does each friend get?",
    choices: ["4", "5", "10"], answer: "5",
    hints: [
      "What does \"the same for each friend\" mean you must do?",
      "Deal 10 stickers one by one: friend 1, friend 2, friend 1, friend 2...",
      "Each friend was dealt a sticker five times, so each friend gets ___ stickers.",
    ],
    wrongFeedback:
      "Deal 10 stickers one by one to 2 friends. Each friend ends with 5. C (10) would give one friend everything - not fair.",
  },
  {
    n: 4, type: "short",
    question: "Ben puts 9 counters into groups of 3. How many groups does he make?",
    answer: "3",
    hints: [
      "How many counters go in each pile?",
      "Build piles of 3 from the 9 counters until none are left.",
      "Your piles are 3, 3, and one more 3 - that is ___ groups.",
    ],
    wrongFeedback:
      "Make piles of 3: 3, 3, 3. Count the piles: 3 groups, and all 9 counters are used.",
  },
  {
    n: 5, type: "short",
    question: "Sara has 7 counters in a row. She moves them into a circle. How many counters are there now?",
    answer: "7",
    hints: [
      "Did Sara add any counters or take any away?",
      "She only moved the same 7 counters into a new shape. Moving is not adding.",
      "The same counters, just moved: there are still ___ counters.",
    ],
    wrongFeedback:
      "Moving counters does not make new ones and does not take any away. A circle of the same counters is still 7.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo shares 8 counters into two piles. Then he says: \"Now there are 10 counters, because there are two piles.\" What did Leo get wrong?",
    answer: "Leo is wrong. Moving counters cannot make more. There are still 8 counters.", accept: ["There are still 8 counters", "8", "Moving counters cannot make more. There are still 8 counters."],
    hints: [
      "Where did Leo's extra counters come from?",
      "Leo started with 8 counters and only moved them into piles. Nothing was added.",
      "Moving 8 counters keeps the count at ___ - two piles cannot add 2 more.",
    ],
    wrongFeedback:
      "Piles are just places counters sit. Leo started with 8 and only moved them - the count stays 8.",
  },
  {
    n: 7, type: "short",
    question: "Share 12 counters between 2 mats, the same on each mat. How many on each mat?",
    answer: "6",
    hints: [
      "How do you make the two mats fair?",
      "Deal 12 counters one by one onto the 2 mats until all are dealt.",
      "Each mat was dealt a counter six times, so each mat has ___ counters.",
    ],
    wrongFeedback:
      "Deal one by one to the 2 mats: each mat gets half the counters. 12 dealt fairly gives 6 on each mat.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Mia has 10 counters. She makes groups of 5. How many groups does she make, and how many counters are there in all?",
    answer: "2 groups; still 10 counters in all", accept: ["2 groups, still 10 counters in all", "2 groups; 10", "2; 10"],
    hints: [
      "How many counters make one group here?",
      "Make a pile of 5. Make another pile of 5. The 10 counters are used up.",
      "5 and 5 is two piles: ___ groups, and the total is still ___ counters.",
    ],
    wrongFeedback:
      "Piles of 5: 5 and 5 - that is 2 groups. Grouping never changes the total: still 10.",
  },
];
