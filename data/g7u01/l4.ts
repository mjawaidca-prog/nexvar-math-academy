// Lesson G7U01 L4 - transcribed from curriculum/content/G7U01-L4-division-by-zero.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U01L4_GOAL =
  "I can explain why dividing by 0 has no answer - using grouping and the multiplication check - and I can explain why 0 divided by a number is different: 0 / n = 0.";

export const G7U01L4_VOCAB = [
  { term: "Dividend", def: "the number being divided up: in 12 / 3, the dividend is 12." },
  { term: "Divisor", def: "the number you divide by: in 12 / 3, the divisor is 3." },
  { term: "Quotient", def: "the answer to a division: in 12 / 3 = 4, the quotient is 4." },
  { term: "Undefined", def: "an expression with no possible value. Division by 0 is undefined." },
];

export const G7U01L4_TEACHING = {
  workedExample:
    "What is 12 / 3? What about 12 / 0? Step 1: 12 / 3 asks: how many groups of 3 can I make from 12? Build them: 4 groups, no counters left. Quotient: 4. Step 2: 12 / 0 asks: how many groups of 0 can I make from 12? Every group you \"make\" contains nothing, so the pile of 12 counters never shrinks. You could build groups forever and never finish. Step 3: Sharing says the same thing: sharing 12 cookies among 0 people - there is nobody to hand a cookie to, so \"how many does each person get?\" has no answer. Say it plainly: division by 0 is not hard or tricky - it is meaningless. There is no quotient, and mathematicians call it undefined.",
  selfExplanation: {
    prompt: "12 / 0 has no answer because...",
    choices: [
      "The answer is too big to write down",
      "Groups of 0 remove nothing, so you can never use up the 12 - the job can never be finished",
      "Because dividing by 0 always gives 0",
    ],
    answer: "Groups of 0 remove nothing, so you can never use up the 12 - the job can never be finished",
  },
  paired: "A teacher tries to sort 20 pencils into bundles of 0. What goes wrong? -> Each bundle holds nothing, so the 20 pencils are never used up - bundling never ends, and there is no number of bundles.",
  faded:
    "\"7 / 0: making groups of ___ from 7 removes ___ counters each time, so the quotient is ___\" -> 0; 0; undefined (there is none)",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "groups",
      clusters: [
        {
          dots: [
            {
              tone: "a",
              count: 3
            }
          ]
        },
        {
          dots: [
            {
              tone: "a",
              count: 3
            }
          ]
        },
        {
          dots: [
            {
              tone: "a",
              count: 3
            }
          ]
        },
        {
          dots: [
            {
              tone: "a",
              count: 3
            }
          ]
        }
      ],
      joiner: "=",
      caption: "12 ÷ 3 drawn: four groups of 3 counters, and the pile of 12 is used up exactly — quotient 4. Groups of 0 would remove nothing at each step, so the pile could never be used up: that half of the example cannot be drawn, because it can never finish."
    } satisfies VisualSpec,
  },
};

export const G7U01L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What is 0 / 7? Give the quotient and its multiplication check.",
    answer: "0 - check: 0 x 7 = 0", accept: ["0; check 0 x 7 = 0"],
    hints: [
      "What is being shared, and among how many?",
      "Sharing nothing among 7 people: each person gets ___.",
      "Nothing shared means 0 each; check 0 x 7 = 0, which matches the dividend.",
    ],
    wrongFeedback:
      "Zero as the dividend is perfectly legal: sharing nothing among 7 people gives each person 0. The check confirms it - 0 x 7 = 0, which is the dividend. Quotient: 0.",
  },
  {
    n: 2, type: "short",
    question: "What is 9 / 0?",
    answer: "undefined", accept: ["Undefined", "Undefined - there is no quotient", "No answer"],
    hints: [
      "Picture making groups of 0 from 9 counters. What happens to the pile?",
      "Each group removes 0 counters, so the pile never shrinks.",
      "The job never finishes, so no quotient exists: undefined.",
    ],
    wrongFeedback:
      "Groups of 0 remove nothing, so the 9 counters can never be used up - the job never finishes and no quotient exists. 9 / 0 is undefined; it is not 0 and not 9.",
  },
  {
    n: 3, type: "mc",
    question: "Which statement is TRUE?",
    choices: ["9 / 0 = 0", "0 / 9 = 0", "9 / 0 = 9", "0 / 9 = 9"], answer: "0 / 9 = 0",
    hints: [
      "Run the multiplication check on each statement. Which one checks out?",
      "One option needs a number x 0 = 9 - impossible. Another says 9 x 9 = 0 - false. One needs 0 x 9 = 0 - true.",
      "Only \"0 / 9 = 0\" passes its multiplication check.",
    ],
    wrongFeedback:
      "Test each statement with its multiplication check: 9 / 0 = 0 would need 0 x 0 = 9, and 9 / 0 = 9 would need 9 x 0 = 9 - both impossible; 0 / 9 = 9 would need 9 x 9 = 0 - false. Only 0 / 9 = 0 checks out, because 0 x 9 = 0.",
  },
  {
    n: 4, type: "short",
    question: "A classmate claims 14 / 0 = 5. Use the multiplication check to prove the claim is wrong - and to show NO number could be the answer.",
    answer: "5 x 0 = 0, not 14 - and every candidate gives (candidate) x 0 = 0, so no quotient exists", accept: ["If 14 / 0 = 5, then 5 x 0 should equal 14, but 5 x 0 = 0. And the same happens for any claimed answer: (anything) x 0 = 0, never 14, so no quotient exists."],
    hints: [
      "What multiplication must be true if the division is true?",
      "Compute 5 x 0. Then ask whether a different claimed answer would do any better.",
      "Every candidate gives (candidate) x 0 = 0, never 14. No candidate can work - undefined.",
    ],
    wrongFeedback:
      "If 14 / 0 = 5 were true, its check 5 x 0 = 14 would have to hold - but 5 x 0 = 0. And replacing 5 with any other candidate changes nothing: (anything) x 0 = 0, never 14. No number can be the quotient, so 14 / 0 is undefined.",
  },
  {
    n: 5, type: "short",
    question: "There are 0 muffins in the box, and 6 friends share them equally. How many muffins does each friend get? Write the division and its check.",
    answer: "0 / 6 = 0 muffins each; check: 0 x 6 = 0", accept: ["0 muffins each; check 0 x 6 = 0"],
    hints: [
      "Dividend = what is shared; divisor = who shares. Which is 0 here?",
      "Sharing nothing: nobody gets anything - but \"gets nothing\" is a real amount: 0.",
      "0 / 6 = 0, and 0 x 6 = 0 confirms it.",
    ],
    wrongFeedback:
      "Here the 0 is the dividend - nothing is being shared - so the division is legal: 0 / 6 = 0 muffins each, and the check 0 x 6 = 0 confirms it. Zero as the dividend gives 0; only zero as the divisor is undefined.",
  },
  {
    n: 6, type: "short",
    question: "A calculator shows ERROR when Sam types 45 / 0. In one or two sentences, explain to Sam what the calculator is telling him.",
    answer: "45 / 0 is undefined - no number multiplied by 0 gives 45", accept: ["It is telling him the division has no answer: there is no number that multiplied by 0 gives 45 (every number x 0 = 0), so 45 / 0 is undefined."],
    hints: [
      "Is the calculator broken, or is the question broken?",
      "Run the multiplication check on 45 / 0 in your head.",
      "q x 0 = 45 has no solution, so the question itself has no answer - that is what ERROR means here.",
    ],
    wrongFeedback:
      "The calculator is not broken - the question is. A quotient for 45 / 0 would have to satisfy q x 0 = 45, but every number multiplied by 0 gives 0, so no quotient exists. ERROR is the calculator's way of saying the division is undefined.",
  },
  {
    n: 7, type: "short",
    question: "True or false, with a reason: \"0 / 0 = 1, because a number divided by itself always equals 1.\"",
    answer: "False", accept: ["False. The check would be q x 0 = 0, and EVERY q satisfies it (1 x 0 = 0, 7 x 0 = 0, ...), so there is no single quotient - 0 / 0 is undefined.", "False - 0 / 0 is undefined"],
    hints: [
      "The \"divided by itself\" rule works for nonzero numbers. Test the check for 0 / 0 with q = 1 and then q = 7.",
      "Both check out - so which one is \"the\" answer?",
      "When every number passes the check, no number is the answer. Undefined.",
    ],
    wrongFeedback:
      "That rule needs a nonzero number. For 0 / 0 every candidate passes the check q x 0 = 0, and an answer that could be anything is not an answer. 0 / 0 is undefined.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"8 / 0 = 0, because with zero groups there is nothing to share, so the answer is nothing - zero.\" Find Sam's mistake and give the correct verdict, with a reason.",
    answer: "Undefined, not 0", accept: ["Sam has mixed up 8 / 0 with 0 / 8. \"Nothing to share\" describes 0 / 8 (sharing nothing among 8 people - answer 0). In 8 / 0 you are making groups of 0 out of 8: the groups remove nothing, the 8 is never used up, and the multiplication check q x 0 = 8 has no solution. 8 / 0 is undefined, not 0.", "Undefined"],
    hints: [
      "In 8 / 0, which number is the thing being shared, and which is the group size? Compare with 0 / 8.",
      "Sam's story fits a dividend of 0. Here the dividend is 8 and the divisor is 0 - different job entirely.",
      "Groups of 0 never reduce the 8, and no q satisfies q x 0 = 8. So the answer is not 0 - there is no answer: undefined.",
    ],
    wrongFeedback:
      "That confuses the two positions of zero. 0 / 8 = 0 - sharing nothing. But 8 / 0 groups eight into bundles of nothing, which never uses the eight up. Run the check: a quotient times 0 would have to equal 8, and nothing times 0 does.",
  },
  {
    n: 9, type: "short",
    question: "Fill in both blanks: (a) ___ / 5 = 0. (b) 5 / ___ has no answer.",
    answer: "0; 0", accept: ["(a) 0 (b) 0", "0 and 0", "0, 0"],
    hints: [
      "For (a), run the check backwards: what dividend divided by 5 gives a quotient of 0?",
      "For (b), which divisor makes division meaningless?",
      "(a) 0 / 5 = 0 because 0 x 5 = 0. (b) A divisor of 0 makes it undefined.",
    ],
    wrongFeedback:
      "Work each blank from its check: (a) needs a dividend that gives 0 when divided by 5, and only 0 works, because 0 x 5 = 0. (b) A division has no answer exactly when the divisor is 0. Both blanks are 0 - but for opposite reasons.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Decide both: (a) 0 / 13 (b) 13 / 0.",
    answer: "(a) 0 (b) undefined", accept: ["(a) 0 / 13 = 0, because 0 x 13 = 0. (b) 13 / 0 is undefined, because a quotient q would need q x 0 = 13, but q x 0 = 0 for every q - no such number exists.", "0; undefined"],
    hints: [
      "The two look similar - what is different about where the 0 sits?",
      "In (a) the 0 is the dividend (sharing nothing); in (b) it is the divisor (groups of nothing).",
      "(a) Check: 0 x 13 = 0 - works, quotient 0. (b) Check needs q x 0 = 13 - impossible. Undefined.",
    ],
    wrongFeedback:
      "Position is everything. In (a) zero is the thing shared: nothing shared among 13 people gives 0 each, so 0 / 13 = 0. In (b) zero is the sharer: groups of 0 never use up the 13, so 13 / 0 is undefined.",
  },
];
