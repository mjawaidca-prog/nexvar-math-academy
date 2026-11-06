// Lesson G4U04 L6 - transcribed from curriculum/content/G4U04-multiply-divide.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U04L6_GOAL =
  "I can read a problem, choose multiplication or division, solve it with a strategy or the standard algorithm, estimate to check reasonableness, and verify a division by multiplying.";

export const G4U04L6_VOCAB = [
  { term: "Choose the operation", def: "before computing, ask: am I building equal groups up (multiply) or splitting a total into equal groups (divide)?" },
  { term: "Check", def: "prove the answer with the inverse operation or an estimate: division is checked by multiplication (quotient x divisor + remainder = dividend)." },
];

export const G4U04L6_TEACHING = {
  workedExample:
    "Problem: \"A school orders 136 chairs for each of 5 halls. How many chairs in total?\" Read it for structure first: we KNOW the size of one group (136) and the number of groups (5), and we want the TOTAL - building up -> multiply: 136 x 5 = 680. Problem flipped: \"680 chairs are shared equally among 5 halls. How many per hall?\" Now we know the total and split it -> divide: 680 / 5 = 136. Say it plainly: multiplication builds equal groups into a total; division splits a total into equal groups. Every problem in this clinic is one of those two shapes. Find the shape FIRST - the numbers are the easy part.",
  selfExplanation: {
    prompt: "If a problem gives the total and asks how many in each group, the operation is division because...",
    choices: [
      "We are splitting a known total into equal groups - the reverse of building up",
      "Division problems always have bigger numbers",
    ],
    answer: "We are splitting a known total into equal groups - the reverse of building up",
  },
  paired: "\"9 buses each carry 92 students. How many students in total?\" -> Building up: 92 x 9 = 828 students.",
  faded:
    "\"A total of 828 students ride in 9 buses, the same number in each bus. Operation: ___. Students per bus: ___.\" -> Division; 828 / 9 = 92",
  visuals: {
    workedExample: {
      kind: "numberLine",
      min: 0, max: 700, step: 100,
      start: 0,
      jumps: [{ from: 0, to: 500, label: "+ 500 (100 x 5)" }, { from: 500, to: 650, label: "+ 150 (30 x 5)" }, { from: 650, to: 680, label: "+ 30 (6 x 5)" }],
      points: [{ value: 680, label: "680", tone: "result" }],
      caption: "Group size known, groups known, total wanted — build up: 136 x 5 = 680. Flip it: 680 shared among 5 halls is the same numbers divided back, 136 each.",
    } satisfies VisualSpec,
    paired: {
      kind: "numberLine",
      min: 0, max: 900, step: 100,
      start: 0,
      jumps: [{ from: 0, to: 810, label: "+ 810 (90 x 9)" }, { from: 810, to: 828, label: "+ 18 (2 x 9)" }],
      points: [{ value: 828, label: "828", tone: "result" }],
      caption: "Building up again: 92 x 9 = 810 + 18 = 828 students.",
    } satisfies VisualSpec,
  },
};

export const G4U04L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A school orders 248 pencils for each of 3 classrooms. How many pencils does it order in total?",
    answer: "744 pencils", accept: ["744"],
    hints: [
      "What do you know: the size of one group and the number of groups - or the total?",
      "Knowing group size x groups builds a total. Write 248 x 3 and use partial products.",
      "Parts: 600, 120, 24 - add them for a total in the mid-700s.",
    ],
    wrongFeedback:
      "Group size (248) x number of groups (3) builds the total. If you divided, you split a total that was never given. Parts: 600 + 120 + 24.",
  },
  {
    n: 2, type: "short",
    question: "A book's 672 pages are divided equally into 8 chapters. How many pages are in each chapter?",
    answer: "84 pages", accept: ["84"],
    visual: {
      kind: "numberLine",
      min: 0, max: 700, step: 100,
      points: [{ value: 672, label: "672 pages", tone: "a" }],
      bracket: { from: 0, to: 672, label: "split into 8 equal chapters — each ?" },
      caption: "The total is given and split 8 ways — division. Each chapter is one equal part of the bracket: ?",
    },
    hints: [
      "The total (672 pages) is given and chapters are equal - build up or split up?",
      "Division: 67 / 8 = 8 r 3; trade to 32; 32 / 8 = 4.",
      "Quotient 84 - prove it: 84 x 8 must rebuild 672.",
    ],
    wrongFeedback:
      "The total (672) is given and split into 8 - division. If you multiplied, you built a total eight times too big. Check: 84 x 8 = 672.",
  },
  {
    n: 3, type: "mc",
    question: "A van makes 4 trips. It carries 148 people on each trip. How many people does it carry in all?",
    choices: ["37", "592", "552", "152"], answer: "592",
    hints: [
      "Equal trips carrying people - are we building a total or splitting one?",
      "Multiply 148 x 4 with partial products: 400 + 160 + 32.",
      "The parts sum to a number just under 600; estimate 150 x 4 = 600 agrees.",
    ],
    wrongFeedback:
      "Equal groups built up -> multiply 148 x 4. 37 divides; 552 is a partial-products slip (400 + 152); 152 adds. Estimate check: 150 x 4 = 600 - 592 is the neighbour.",
  },
  {
    n: 4, type: "short",
    question: "945 beads are shared equally among 5 friends. How many beads does each friend get?",
    answer: "189 beads", accept: ["189"],
    hints: [
      "Total beads given, shared among 5 - which operation?",
      "Divide place by place: 9 / 5 = 1 r 4; 44 / 5 = 8 r 4; 45 / 5 = 9.",
      "Quotient digits 1, 8, 9 - check by multiplying by 5.",
    ],
    wrongFeedback:
      "Total split 5 ways -> divide. Steps: 9 / 5 = 1 r 4; 44 / 5 = 8 r 4; 45 / 5 = 9. Check: 189 x 5 = 945.",
  },
  {
    n: 5, type: "short",
    question: "A library has 7 shelves. Each shelf holds 234 books. How many books are there in total?",
    answer: "1,638 books", accept: ["1,638", "1638"],
    hints: [
      "\"Each shelf\" x 7 shelves - build or split?",
      "Partial products for 234 x 7: 200 x 7, 30 x 7, 4 x 7.",
      "Parts: 1,400, 210, 28 - sum passes 1,600.",
    ],
    wrongFeedback:
      "Build up: 234 x 7. Parts: 1,400 + 210 + 28. An answer near 234 means you answered a different question.",
  },
  {
    n: 6, type: "short",
    question: "A farmer picks 758 apples and packs them in boxes of 6. How many full boxes does he pack, and how many apples are left over?",
    answer: "126 full boxes, 2 apples left over", accept: ["126 r 2", "126 boxes, 2 left over"],
    hints: [
      "Packing a total into boxes of 6 - division, and leftovers are expected. Estimate first: about 125 boxes.",
      "75 / 6 = 12 r 3; trade: 38 / 6 = 6 r 2.",
      "Quotient 126, remainder 2 - check: 126 x 6 + 2 = 758.",
    ],
    wrongFeedback:
      "Divide, and let the remainder live: 758 / 6 = 126 r 2. Turning the leftover into \".33 of a box\" is not Grade 4 language - the 2 apples are simply left over.",
  },
  {
    n: 7, type: "mc",
    question: "Which expression solves this problem? \"864 stickers are shared equally among 8 students. How many stickers does each student get?\"",
    choices: ["864 x 8", "864 / 8", "864 - 8", "864 + 8"], answer: "864 / 8",
    hints: [
      "In the story, what is given: a total, or a group size? What is asked?",
      "Total given (864), split among 8, share asked - that shape is division.",
      "Only one expression splits; the others build, shrink or grow the total.",
    ],
    wrongFeedback:
      "\"Shared equally\" + total given + share asked = division. The expression is the decision; computing it (108) is optional here.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sara solves this problem: \"A hall has 315 chairs arranged in 5 equal rows. How many chairs are in each row?\" She writes: 315 x 5 = 1,575, so each row has 1,575 chairs. Find Sara's mistake and solve the problem correctly.",
    answer: "63 chairs per row", accept: ["Sara multiplied, but the total (315) is given and must be SPLIT into 5 rows - division. Correct: 315 / 5 = 63 chairs per row", "63"],
    visual: {
      kind: "numberLine",
      min: 0, max: 1600, step: 200,
      points: [{ value: 315, label: "the whole hall: 315 chairs", tone: "a" }, { value: 1575, label: "Sara's 1,575 in ONE row", tone: "b" }],
      caption: "One row cannot hold more chairs than the whole hall. Sara's answer fails before her arithmetic is even checked — the total must be split, not built: ?",
    },
    hints: [
      "Skip her arithmetic. Can one row hold 1,575 chairs when the whole hall has 315?",
      "The total must be split into 5 rows: the operation is division. 315 / 5: 31 / 5 = 6 r 1; 15 / 5 = 3.",
      "Correct share: 63 per row - check: 63 x 5 = 315.",
    ],
    wrongFeedback:
      "The reasonableness alarm alone convicts it: 1,575 > 315. When the answer is bigger than the total you started with, the operation was upside down.",
  },
  {
    n: 9, type: "short",
    question: "245 students each pay $4 for a field trip. How much money is collected in total?",
    answer: "$980", accept: ["980"],
    hints: [
      "245 equal payments of $4 - total builds up. Multiply.",
      "Partial products: 200 x 4 = 800; 45 x 4 = 180.",
      "800 + 180 = a total just under the $1,000 estimate (250 x 4).",
    ],
    wrongFeedback:
      "Equal payments build up: 245 x 4. Parts: 800 + 160 + 20. Estimate check: 250 x 4 = 1,000.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "7 buses carry the same number of students. In total, 651 students ride the buses. How many students are on each bus? Show your check.",
    answer: "93 students (check: 93 x 7 = 651)", accept: ["93", "93 students"],
    visual: {
      kind: "numberLine",
      min: 0, max: 700, step: 100,
      points: [{ value: 651, label: "651 students", tone: "a" }],
      bracket: { from: 0, to: 651, label: "split into 7 equal bus loads — each ?" },
      caption: "Total given, split 7 ways — division. Each bus load is one equal part of the bracket, and your check must rebuild 651: ?",
    },
    hints: [
      "Total students given (651), split across 7 buses - operation?",
      "Divide: 65 / 7 = 9 r 2; trade: 21 / 7 = 3 exactly.",
      "Quotient 93. The check the question demands: 93 x 7 must equal 651.",
    ],
    wrongFeedback:
      "Total given, split 7 ways -> divide: 651 / 7. Steps: 65 / 7 = 9 r 2; 21 / 7 = 3. If your check does not rebuild 651, the error is in a step.",
  },
];
