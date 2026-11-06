// Lesson G5U04 L4 - transcribed from curriculum/content/G5U04-multiply-divide.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U04L4_GOAL =
  "I can compute a division with a remainder and decide - from the story - whether the answer rounds up, drops the remainder, or shares it out.";

export const G5U04L4_VOCAB = [
  { term: "Remainder", def: "what is left over after equal sharing: in 250 / 9 = 27 r 7, the remainder is 7." },
  { term: "Round up", def: "use one more than the quotient, because the leftovers still need a group: one more van, one more boat." },
  { term: "Left over", def: "the remainder described in story words: 4 cm of ribbon left over after cutting full pieces." },
  { term: "Full groups", def: "groups that are completely filled; a question may ask only about these, and then the remainder is dropped from the answer." },
];

export const G5U04L4_TEACHING = {
  workedExample:
    "23 students are going on a field trip. Each car takes 4 students. How many cars are needed? Step 1: Divide: 23 / 4 = 5 r 3. Five full cars, 3 students left over. Step 2: Read the question again: \"how many cars are NEEDED?\" The 3 leftover students still need a ride - they cannot be dropped from the answer. Step 3: Round up: 5 + 1 = 6 cars. Say it plainly: the division gives you the quotient and the remainder. The STORY tells you what to do with the remainder. \"Needed to carry everyone\" always rounds up.",
  selfExplanation: {
    prompt: "Why is \"5 cars\" a wrong answer even though the division is right?",
    choices: [
      "Because 3 students would be left behind - the question asks for cars to carry everyone",
      "Because answers must always round up",
      "Because each car in the answer must be completely full before it counts",
    ],
    answer: "Because 3 students would be left behind - the question asks for cars to carry everyone",
  },
  paired: "178 students, vans that hold 8. How many vans are needed? -> 178 / 8 = 22 r 2, so round up: 23 vans.",
  faded:
    "\"95 / 8 = 11 r 7. For a trip where everyone must go, the answer is ___ groups\" -> 12",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "grid",
      rows: 5,
      cols: 4,
      leftover: 3,
      caption:
        "23 students dealt into cars of 4: 5 full rows of 4, and the 3 in the gold box left over. The question asks for cars to carry EVERYONE, so the leftovers need one more car: 6 cars.",
    } satisfies VisualSpec,
  },
};

export const G5U04L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Compute 250 / 9. Write the quotient and remainder.",
    answer: "27 r 7", accept: ["27 remainder 7"],
    hints: [
      "Which place do you share first?",
      "25 tens / 9 = 2 r 7; the 7 tens unbundle and join the 0 ones: 70 / 9.",
      "70 / 9 = 7 r 7; check with 9 x 27 + 7.",
    ],
    wrongFeedback:
      "Share by place value: 25 / 9 = 2 r 7, then 70 ones / 9 = 7 r 7. Check: 9 x 27 + 7 must equal 250.",
  },
  {
    n: 2, type: "short",
    question: "195 students are taking vans that hold 9 students each. How many vans are needed to carry everyone?",
    answer: "22 vans", accept: ["22"],
    hints: [
      "Do the division first: 195 / 9.",
      "You get 21 r 6. Now - do the 6 leftover students need a van?",
      "Everyone must be carried, so the answer is one more than the quotient.",
    ],
    wrongFeedback:
      "The division is 21 r 6 - but 6 students are still standing there. 'Needed to carry everyone' means the leftovers get a van too.",
  },
  {
    n: 3, type: "short",
    question: "A ribbon 95 cm long is cut into pieces of 7 cm. How many full pieces can be cut, and how much ribbon is left over?",
    answer: "13 full pieces, 4 cm left over", accept: ["13 full pieces; 4 cm left over", "13 pieces, 4 cm left"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 13,
      cols: 7,
      leftover: 4,
      caption:
        "13 full pieces of 7 cm use 91 cm of the ribbon. The 4 cm in the gold box is left over — too short for a fourteenth full piece.",
    },
    hints: [
      "Divide 95 by 7.",
      "13 x 7 = 91. How much ribbon remains after 13 pieces?",
      "95 - 91 = 4 cm - too short for another full piece.",
    ],
    wrongFeedback:
      "A piece must be the full 7 cm to count. 13 x 7 = 91 cm is used; the leftover 4 cm cannot make a fourteenth piece.",
  },
  {
    n: 4, type: "short",
    question: "Muffins come out of the oven 29 at a time and are packed into boxes of 6. How many full boxes, and how many muffins are left over?",
    answer: "4 full boxes, 5 left over", accept: ["4 full boxes; 5 left over"],
    visual: {
      kind: "array",
      layout: "grid",
      rows: 4,
      cols: 6,
      leftover: 5,
      caption:
        "29 muffins packed into boxes of 6: 4 full boxes, and the 5 in the gold box left over. Only the full boxes count.",
    },
    hints: [
      "How many 6s fit in 29?",
      "4 x 6 = 24. Subtract to find what is left over.",
      "29 - 24 = 5 muffins left over; the boxes that count are the full ones.",
    ],
    wrongFeedback:
      "Only full boxes count here. 4 x 6 = 24 muffins are boxed; count what remains: 29 - 24.",
  },
  {
    n: 5, type: "mc",
    question: "There are 156 players. How many FULL teams of 7 can be formed?",
    choices: ["22 r 2", "22", "23", "21"], answer: "22",
    hints: [
      "Compute 156 / 7.",
      "Decide what the word FULL does to the remainder.",
      "Quotient 22 with 2 left over - full teams only, so the answer is the quotient alone.",
    ],
    wrongFeedback:
      "156 / 7 = 22 r 2. The question asks for FULL teams - the 2 leftover players do not make a team, and '22 r 2' is the division, not the answer to this question.",
  },
  {
    n: 6, type: "short",
    question: "Seven granola bars are shared equally between 2 friends, and the bars can be cut. How many bars does each friend get?",
    answer: "3 1/2 bars each", accept: ["3.5 bars each", "3 1/2"],
    hints: [
      "Start with whole bars: 7 / 2 = 3 r 1.",
      "The bars CAN be cut - what happens to the 1 leftover bar?",
      "Split it into 2 halves; each friend's share grows by one half.",
    ],
    wrongFeedback:
      "Each friend gets 3 whole bars. One bar remains - cut it in half and share the halves. What is 1 shared by 2, as a fraction?",
  },
  {
    n: 7, type: "short",
    question: "Compute 483 / 6. Write the quotient and remainder.",
    answer: "80 r 3", accept: ["80 remainder 3"],
    hints: [
      "Share the tens first: 48 / 6.",
      "Then the ones: 3 / 6 - can 3 ones be shared among 6?",
      "They cannot, so 3 stays as the remainder; quotient 80, remainder 3.",
    ],
    wrongFeedback:
      "Tens step alert: 48 / 6 = 8, then the 3 ones cannot be shared among 6 - that 3 IS the remainder. Check: 6 x 80 + 3 = 483.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A school of 253 students takes buses that hold 9 students. Jay computes 253 / 9 = 28 r 1 and says, \"We need 28 buses.\" Find Jay's mistake and give the correct number of buses.",
    answer: "29 buses", accept: ["Jay's division is right but his answer ignores the remainder: the 1 leftover student still needs a bus. Correct: 29 buses.", "29"],
    hints: [
      "Verify Jay's division: 9 x 28 + 1 = 253 - so his arithmetic is NOT the problem.",
      "Picture the 28 full buses leaving. Who remains?",
      "One student remains, and \"students take buses\" means everyone rides: one more bus.",
    ],
    wrongFeedback:
      "Jay's arithmetic is fine - check the story instead. After 28 buses leave, who is still standing at the school?",
  },
  {
    n: 9, type: "short",
    question: "Juice boxes are packed in shipping boxes of 9. There are 518 juice boxes. How many FULL shipping boxes are there?",
    answer: "57 full boxes", accept: ["57"],
    hints: [
      "Divide 518 by 9.",
      "57 x 9 = 513. Does a 58th box get filled?",
      "Only 5 juice boxes remain - not a full box of 9 - so the count of full boxes stops at the quotient.",
    ],
    wrongFeedback:
      "57 x 9 = 513 juice boxes are packed full. The 5 remaining boxes do not fill a 58th shipping box - and the question asks for full ones.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "695 students are crossing a lake on boats that hold 9 students each. How many boats are needed so that every student crosses? Show the division and your decision about the remainder.",
    answer: "78 boats", accept: ["78", "78 boats (695 / 9 = 77 r 2, round up)"],
    hints: [
      "Compute 695 / 9 with the algorithm (77 x 9 = 693 - track the remainder).",
      "Remainder is 2. State your decision in words before answering: do those 2 students cross?",
      "They must cross, so the fleet needs one boat beyond the quotient: 78.",
    ],
    wrongFeedback:
      "Divide first: 695 / 9. Then read the question: EVERY student crosses. Your remainder - 2 students - decides whether 77 is enough.",
  },
];
