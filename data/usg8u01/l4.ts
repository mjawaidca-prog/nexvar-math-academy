// Lesson USG8U01 L4 - CCSS 8.EE.C.8c (systems modeling real-world problems)
import type { PracticeItem } from "../u04";
import type { USG8U01LessonData } from "./index";

export const USG8U01L4_GOAL =
  "I can model a real-world problem with a system of two equations, solve it, and interpret the solution in the words of the problem.";

export const USG8U01L4_VOCAB = [
  { term: "Model", def: "a system of equations that represents a real situation: one equation for each fact the problem gives (a total count, a total cost, ...)." },
  { term: "Break-even point", def: "the point where two cost plans are equal - the solution of the system formed by the two plans' equations." },
  { term: "Interpret", def: "to state what the solution means in the problem's own words: '(5, 5)' becomes '5 adult tickets and 5 child tickets.'" },
  { term: "Variable definition", def: "saying exactly what each letter stands for, including units: 'Let a = the number of adult tickets.'" },
];

export const USG8U01L4_TEACHING: USG8U01LessonData["teaching"] = {
  workedExample:
    "A theater sells 10 tickets for a total of $95. Adult tickets cost $12 and child tickets cost $7. How many of each were sold? Define variables: let a = adult tickets, c = child tickets. Fact 1 (count): a + c = 10. Fact 2 (money): 12a + 7c = 95. Solve: from Fact 1, c = 10 - a. Substitute: 12a + 7(10 - a) = 95 -> 12a + 70 - 7a = 95 -> 5a = 25 -> a = 5, so c = 5. INTERPRET: 5 adult tickets and 5 child tickets were sold. Check in the words of the problem: 5 + 5 = 10 tickets; 5 x $12 + 5 x $7 = 60 + 35 = $95. Both facts hold. The method: define, write one equation per fact, solve, interpret, check.",
  selfExplanation: {
    prompt: "A problem gives: '15 coins in total' and 'the coins are worth 95 cents.' The two equations of the system come from:",
    choices: [
      "The same fact written twice",
      "Two different facts - the count and the value",
      "Guessing values until one works",
    ],
    answer: "Two different facts - the count and the value",
  },
  paired:
    "Two numbers sum to 30 and differ by 6. Find the larger number. -> x + y = 30, x - y = 6. Add: 2x = 36 -> x = 18 (and y = 12). The larger number is 18.",
  faded:
    "\"x hats at $10 and y hats at $6 cost $76 in total, and 10 hats were bought: x + y = ___ and 10x + 6y = ___.\" -> 10; 76",
};

export const USG8U01L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Two numbers sum to 20 and differ by 4. Find the larger number.",
    answer: "12", accept: ["12", "the larger number is 12"],
    hints: [
      "Model: x + y = 20 and x - y = 4 (x the larger).",
      "Add the equations to eliminate y.",
      "2x = 24.",
    ],
    wrongFeedback: "Adding x + y = 20 and x - y = 4 gives 2x = 24, so the larger number is 12 (the smaller is 8).",
  },
  {
    n: 2, type: "short",
    question: "A wallet holds 9 bills, some $5 bills and some $1 bills, worth $25 in total. How many $5 bills are there?",
    answer: "4", accept: ["4", "4 five-dollar bills"],
    hints: [
      "Let f = number of $5 bills, o = number of $1 bills: f + o = 9 and 5f + o = 25.",
      "Subtract the count equation from the value equation.",
      "4f = 16.",
    ],
    wrongFeedback: "Subtracting f + o = 9 from 5f + o = 25 gives 4f = 16, so f = 4 five-dollar bills (and 5 one-dollar bills: 4 x 5 + 5 x 1 = 25).",
  },
  {
    n: 3, type: "mc",
    question: "Gym A charges $40 to join plus $10 per month. Gym B charges $16 to join plus $16 per month. After how many months do the two gyms cost the same?",
    choices: ["2 months", "4 months", "6 months", "They never cost the same"], answer: "4 months",
    hints: [
      "Set the costs equal: 40 + 10m = 16 + 16m.",
      "Move terms: 40 - 16 = 16m - 10m.",
      "24 = 6m.",
    ],
    wrongFeedback: "40 + 10m = 16 + 16m gives 24 = 6m, so m = 4 months. (Check: A: 40 + 40 = $80; B: 16 + 64 = $80.)",
  },
  {
    n: 4, type: "short",
    question: "A school sells 12 tickets for $84. Adult tickets are $9 and student tickets are $5. How many adult tickets were sold?",
    answer: "6", accept: ["6", "6 adult tickets"],
    hints: [
      "Model: a + s = 12 and 9a + 5s = 84.",
      "Substitute s = 12 - a into the money equation.",
      "9a + 5(12 - a) = 84 gives 4a + 60 = 84.",
    ],
    wrongFeedback: "9a + 5(12 - a) = 84 -> 4a = 24 -> a = 6 adult tickets (and 6 student tickets: 54 + 30 = 84).",
  },
  {
    n: 5, type: "short",
    question: "One number is twice another. Their sum is 27. Find the smaller number.",
    answer: "9", accept: ["9", "the smaller number is 9"],
    hints: [
      "Model: L = 2S and L + S = 27.",
      "Substitute: 2S + S = 27.",
      "3S = 27.",
    ],
    wrongFeedback: "2S + S = 27 gives 3S = 27, so the smaller number is 9 (the larger is 18).",
  },
  {
    n: 6, type: "mc",
    question: "Which system models this problem? 'A farmer plants 15 rows in total. There are 3 more rows of corn (c) than rows of beans (b).'",
    choices: [
      "c + b = 15 and c = 3b",
      "c + b = 15 and c = b + 3",
      "c - b = 15 and c + b = 3",
      "c = 15 and b = 3",
    ],
    answer: "c + b = 15 and c = b + 3",
    hints: [
      "Fact 1 is a total: the two row counts add to 15.",
      "'3 more rows of corn than beans' means corn = beans PLUS 3.",
      "'3 more than' is addition, not multiplication.",
    ],
    wrongFeedback: "The total gives c + b = 15. '3 more corn than beans' means c = b + 3 (not c = 3b - that would be '3 times as many'). Solving gives b = 6, c = 9.",
  },
  {
    n: 7, type: "short",
    question: "Company A rents a boat for $50 plus $15 per hour. Company B charges $20 plus $25 per hour. After how many hours do the two companies charge the same?",
    answer: "3 hours", accept: ["3", "3 h"],
    hints: [
      "Set the costs equal: 50 + 15h = 20 + 25h.",
      "50 - 20 = 25h - 15h.",
      "30 = 10h.",
    ],
    wrongFeedback: "50 + 15h = 20 + 25h gives 30 = 10h, so h = 3 hours. (Check: A: 50 + 45 = $95; B: 20 + 75 = $95.)",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Problem: 'Team A scored 5 more points than Team B. Together they scored 35 points.' Zoe models it as A = 5B and A + B = 35, and gets B = 35/6 (not a whole number). Find Zoe's modeling mistake: what is the correct equation for '5 more than', and what did Team A actually score?",
    answer: "A = B + 5, so Team A scored 20 points",
    accept: ["a = b + 5; a = 20", "20 points", "'5 more than' is + 5, not x 5: A = 20"],
    hints: [
      "'5 more than B' and '5 times B' are different statements.",
      "Correct model: A = B + 5 with A + B = 35.",
      "Substitute: (B + 5) + B = 35 gives 2B = 30.",
    ],
    wrongFeedback:
      "'5 more than B' means B + 5, not 5B (which means '5 times B'). With A = B + 5 and A + B = 35: 2B + 5 = 35, so B = 15 and Team A scored A = 20 points. (Check: 20 + 15 = 35, and 20 is 5 more than 15.)",
  },
  {
    n: 9, type: "short",
    question: "A store sells pens for $2 and notebooks for $4. A customer buys 8 items and spends $24. How many notebooks did the customer buy?",
    answer: "4", accept: ["4", "4 notebooks"],
    hints: [
      "Model: p + n = 8 and 2p + 4n = 24.",
      "From the count, p = 8 - n. Substitute into the cost equation.",
      "2(8 - n) + 4n = 24 gives 16 + 2n = 24.",
    ],
    wrongFeedback: "2(8 - n) + 4n = 24 -> 2n = 8 -> n = 4 notebooks (and 4 pens: 8 + 16 = 24 dollars, 8 items).",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A farmer plants 50 acres of corn and wheat. Corn earns $300 per acre and wheat earns $200 per acre; the total earnings are $12,000. (a) How many acres of corn? (b) How many acres of wheat?",
    answer: "(a) 20 acres (b) 30 acres", accept: ["20; 30", "(a) 20. (b) 30.", "20 acres of corn, 30 acres of wheat"],
    hints: [
      "Model: c + w = 50 and 300c + 200w = 12,000.",
      "Substitute w = 50 - c: 300c + 200(50 - c) = 12,000.",
      "100c + 10,000 = 12,000, so 100c = 2,000.",
    ],
    wrongFeedback:
      "(a) 300c + 200(50 - c) = 12,000 -> 100c = 2,000 -> c = 20 acres of corn. (b) w = 50 - 20 = 30 acres of wheat. Check: 20 x 300 + 30 x 200 = 6,000 + 6,000 = $12,000.",
  },
];
