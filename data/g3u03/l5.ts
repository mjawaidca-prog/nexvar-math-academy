// Lesson G3U03 L5 - transcribed from curriculum/content/G3U03-add-subtract.md
import type { PracticeItem } from "../u04";

export const G3U03L5_GOAL =
  "I can solve two-step problems and find unknown numbers. I plan first, estimate, and check my answer by undoing.";

export const G3U03L5_VOCAB = [
  { term: "Two-step problem", def: "a problem that needs two operations in a row. The answer to step 1 feeds step 2." },
  { term: "Unknown value", def: "a missing number in an equation, written as a blank box. You find it by undoing the operation." },
  { term: "Plan", def: "saying what happens first and what happens second, before touching numbers." },
  { term: "Inverse check", def: "proving an answer with the opposite operation: a sum is checked by subtracting; a difference is checked by adding." },
];

export const G3U03L5_TEACHING = {
  workedExample:
    "A school fair had 850 tickets. It sold 376 tickets on Saturday and 289 tickets on Sunday. How many tickets are left? Step 1 (plan): left = 850 - (sold in all). Road 1: add the sales, then subtract once. Step 2 (estimate): sales is about 400 + 300 = 700; left is about 850 - 700 = 150. Step 3 (compute): sales: 376 + 289 = 665. Left: 850 - 665 = 185. Step 4 (check): estimate said about 150-200. Inverse check: 185 + 665 = 850.",
  selfExplanation: {
    prompt: "Adding the two sales first works because...",
    choices: [
      "Taking away the total sold removes exactly what two separate subtractions would remove",
      "Two-step problems must always start with addition",
    ],
    answer: "Taking away the total sold removes exactly what two separate subtractions would remove",
  },
  paired: "A store had 925 pens. It sold 468 pens in the morning and 157 pens in the afternoon. How many pens are left? -> sold: 468 + 157 = 625; left: 925 - 625 = 300",
  faded:
    "\"780 tickets, 245 sold Friday and 198 sold Saturday: sold in all 245 + 198 = 443; left: 780 - 443 = ___\" -> 337",
};

export const G3U03L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A school fair had 850 tickets. It sold 376 tickets on Saturday and 289 tickets on Sunday. How many tickets are left?",
    answer: "185",
    hints: [
      "Plan first: what leaves the fair, and in how many steps? Estimate the left-over amount.",
      "Add the sales: 376 + 289. Both the ones and tens regroup.",
      "Subtract the total sold from 850, then inverse-check by adding your answer to the total sold.",
    ],
  },
  {
    n: 2, type: "short",
    question: "A baker made 640 muffins. He sold 275 muffins in the morning and 148 muffins in the afternoon. How many muffins are left?",
    answer: "217",
    hints: [
      "Two sales leave the tray. Subtract twice, or add the sales first? Estimate.",
      "Road: subtract the morning sale first: 640 - 275. Watch the regrouping chain in the ones and tens.",
      "Subtract the afternoon sale from that result, then check: left + total sold must rebuild 640.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Ava had 500 points. She spent 165 points on a game and 128 points on a book. How many points does Ava have left?",
    choices: ["207", "217", "293", "335"], answer: "207",
    hints: [
      "Two spends leave the 500. Option C is the total SPENT, not what is left; option D is what is left after only the first spend.",
      "Total spent: 165 + 128 = 293.",
      "Subtract the total spent from 500 and match.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A tank holds 900 L of water. A farm used 314 L on Monday and 227 L on Tuesday. How much water is left in the tank?",
    answer: "359 L", accept: ["359"],
    hints: [
      "Plan: two amounts leave one tank. Estimate first (about 900 - 300 - 200).",
      "Step 1: 900 - 314 - the chain runs from the hundreds. Step 2: subtract 227 from the result.",
      "Run both steps, then inverse-check the final answer against 900.",
    ],
  },
  {
    n: 5, type: "short",
    question: "Jay had 248 marbles. His sister gave him 176 more marbles. Then he gave 95 marbles to a friend. How many marbles does Jay have now?",
    answer: "329",
    hints: [
      "One amount arrives, one leaves. Which step comes first in your plan?",
      "Step 1: 248 + 176 (two regroups). Step 2: subtract the 95 he gave away.",
      "Finish step 2 and check against your estimate.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Find the missing number: ___ + 347 = 800.",
    answer: "453",
    hints: [
      "Size first: is the missing number bigger or smaller than 800?",
      "Undo the addition with subtraction: missing number = 800 - 347.",
      "Run the subtraction (chain through the tens), then put your number back into the equation to check.",
    ],
  },
  {
    n: 7, type: "short",
    question: "Find the missing number: 625 - ___ = 278.",
    answer: "347",
    hints: [
      "The missing number is the amount REMOVED. Start, removed, leftover - how are the three connected?",
      "Removed = start - leftover: missing number = 625 - 278.",
      "Subtract, then check: 625 minus your number must give exactly 278.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A parking lot held 720 cars. During the day, 235 cars left and 118 cars arrived. Ben writes: \"There are now 720 - 235 - 118 = 367 cars.\" Find Ben's mistake and give the correct number of cars.",
    answer: "603", accept: ["603 cars", "Ben subtracted BOTH changes, but arriving cars ADD to the lot. Correct: 720 - 235 + 118 = 603 cars. (His arithmetic was fine - the plan was wrong.)"],
    hints: [
      "Picture the lot. Cars leaving shrink it. Cars arriving do what to it?",
      "One of Ben's operations points the wrong way. Which one, and what sign should it carry?",
      "Rewrite the plan with the right signs: subtract the leavers, then add the arrivals.",
    ],
    wrongFeedback:
      "Read the story, not the numbers. Leaving subtracts; arriving adds. Ben's arithmetic was perfect and his answer was still wrong - the plan is a step of the work, and it gets checked like one.",
  },
  {
    n: 9, type: "short",
    question: "A rope is 846 cm long. A piece 259 cm long is cut off, then another piece 307 cm long is cut off. How much rope is left?",
    answer: "280 cm", accept: ["280"],
    hints: [
      "Two pieces leave the rope. Estimate first (about 850 - 250 - 300).",
      "Step 1: 846 - 259. The ones and tens both regroup.",
      "Step 2: subtract 307 from your step-1 answer, then inverse-check.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Find the missing number: ___ - 476 = 389.",
    answer: "865",
    hints: [
      "Size first: something was taken from the missing number and 389 remained. Is it bigger or smaller than 389?",
      "Undo the subtraction by adding: missing number = 389 + 476.",
      "Run the addition (two regroups), then verify by substitution: your number - 476 must give exactly 389.",
    ],
  },
];
