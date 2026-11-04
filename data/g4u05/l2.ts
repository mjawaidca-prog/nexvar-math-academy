// Lesson G4U05 L2 - transcribed from curriculum/content/G4U05-fraction-equivalence.md
import type { PracticeItem } from "../u04";

export const G4U05L2_GOAL =
  "I can write a fraction in simplest form by dividing the numerator and denominator by the same common factor - the amount stays the same, and the point on the number line does not move.";

export const G4U05L2_VOCAB = [
  { term: "Common factor", def: "a number that divides evenly into two numbers, like 2 for both 6 and 10." },
  { term: "Greatest common factor (GCF)", def: "the biggest common factor of two numbers." },
  { term: "Simplest form", def: "a fraction whose numerator and denominator have no common factor except 1. Exactly one of a fraction's many names is in simplest form." },
  { term: "Simplify", def: "to rename a fraction in simplest form by dividing both numbers by a common factor." },
];

export const G4U05L2_TEACHING = {
  workedExample:
    "Write 8/12 in simplest form. Step 1: Look for a factor that 8 and 12 share. Both can be divided by 2 - and by 4. Step 2: Divide both numbers by 2 first: 8 / 2 = 4, 12 / 2 = 6, so 8/12 = 4/6. The amount did not change. Step 3: 4 and 6 still share a factor of 2. Divide again: 4 / 2 = 2, 6 / 2 = 3, so 2/3. Step 4: 2 and 3 share no factor except 1, so 2/3 is the simplest form. Model both ways, side by side: a bar in twelfths with 8 shaded, regrouped into sixths (4 shaded), then into thirds (2 shaded) - same shading every time - AND the 0-2 number line where 8/12, 4/6 and 2/3 are one single point. Say it plainly: simplifying is partitioning in reverse - the parts get bigger and fewer, in the same balance.",
  selfExplanation: {
    prompt: "Why must BOTH numbers be divided by the same factor?",
    choices: [
      "Only the numerator needs to change",
      "Dividing both by the same factor keeps the balance - bigger parts, fewer counted - so the amount stays the same",
      "It makes the fraction smaller",
    ],
    answer: "Dividing both by the same factor keeps the balance - bigger parts, fewer counted - so the amount stays the same",
  },
  paired: "Write 6/9 in simplest form. -> Divide both by 3: 2/3",
  faded:
    "\"10/15 in simplest form: divide both by 5 -> 10 / 5 = 2 and 15 / 5 = ___.\" -> 3, so 10/15 = 2/3",
};

export const G4U05L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 4/6 in simplest form.",
    answer: "2/3",
    hints: [
      "What number divides evenly into both 4 and 6?",
      "On the bar, group the 6 parts into pairs: the 4 shaded parts make how many shaded pairs, out of how many pairs?",
      "Divide both by 2: 4 / 2 = ? and 6 / 2 = ?",
    ],
    wrongFeedback:
      "4 and 6 share a factor of 2. Divide BOTH numbers by 2. If you only changed one number, the value changed.",
  },
  {
    n: 2, type: "short",
    question: "Write 6/8 in simplest form.",
    answer: "3/4",
    hints: [
      "Find a factor that 6 and 8 share.",
      "Regroup the eighths into quarters on the bar: 6 shaded eighths are how many shaded quarters, of how many quarters?",
      "6 / 2 = ? and 8 / 2 = ?",
    ],
    wrongFeedback:
      "6 / 2 = 3 and 8 / 2 = 4. Remember to divide the denominator by the same factor - 6/8 is not 3/8.",
  },
  {
    n: 3, type: "mc",
    question: "What is 10/15 in simplest form?",
    choices: ["5/7", "2/3", "5/3", "10/15"], answer: "2/3",
    hints: [
      "What is the biggest factor 10 and 15 share?",
      "Check A: was anything subtracted? Subtracting is not simplifying. Divide both numbers by 5 instead.",
      "10 / 5 = 2 and 15 / 5 = 3 - the answer has numerator 2 and denominator 3.",
    ],
    wrongFeedback:
      "A subtracts 5 from both numbers - subtracting changes the value. C divided only the numerator. D is not simplified at all. B divides both numbers by their common factor 5.",
  },
  {
    n: 4, type: "short",
    question: "Write 9/12 in simplest form.",
    answer: "3/4",
    hints: [
      "9 and 12 are both in which multiplication table?",
      "Group the twelfths into groups of 3 on the line: 9/12 lands at the same point as how many quarters?",
      "9 / 3 = ? and 12 / 3 = ?",
    ],
    wrongFeedback:
      "9 and 12 share a factor of 3: 9 / 3 = 3, 12 / 3 = 4. Check on the line - 9/12 and 3/4 are the same point.",
  },
  {
    n: 5, type: "short",
    question: "In a set of 18 stickers, 12 are stars. Write the fraction of star stickers in simplest form.",
    answer: "2/3",
    hints: [
      "Write the fraction first: how many stars out of how many stickers?",
      "Group the 18 stickers into groups of 6: how many groups are stars, out of how many groups?",
      "12/18 with both numbers divided by 6: 12 / 6 = ? and 18 / 6 = ?",
    ],
    wrongFeedback:
      "First write the fraction: 12 out of 18 is 12/18. Then simplify: divide both numbers by 6 -> 2/3. The answer 12/18 names the fraction but is not in simplest form.",
  },
  {
    n: 6, type: "short",
    question: "Write 8/10 in simplest form.",
    answer: "4/5",
    hints: [
      "What factor do 8 and 10 share?",
      "On the bar in tenths, pair up the parts: 8 shaded tenths make 4 shaded pairs out of 5 pairs.",
      "8 / 2 = ? and 10 / 2 = ?",
    ],
    wrongFeedback:
      "Both numbers divide by 2: 8 / 2 = 4, 10 / 2 = 5. 4 and 5 share no more factors, so you are done.",
  },
  {
    n: 7, type: "mc",
    question: "Which fraction is ALREADY in simplest form?",
    choices: ["6/9", "4/10", "5/7", "8/12"], answer: "5/7",
    hints: [
      "For each choice, ask: do the two numbers share a factor bigger than 1?",
      "A: 6 and 9 share 3. B: 4 and 10 share 2. D: 8 and 12 share 4. What about C - 5 and 7?",
      "The one pair with no common factor except 1 is the fraction already in simplest form.",
    ],
    wrongFeedback:
      "A shares factor 3, B shares factor 2, D shares factor 4 - all can be simplified. In C, 5 and 7 share no factor except 1.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sara simplifies 6/10 like this: \"6 / 2 = 3 and 10 / 5 = 2, so 6/10 = 3/2.\" Find Sara's mistake and write 6/10 in simplest form.",
    answer: "6/10 = 3/5", accept: ["Sara divided the two numbers by DIFFERENT factors (2 and 5). Both numbers must be divided by the SAME factor. Correct: divide both by 2 -> 6/10 = 3/5.", "3/5"],
    hints: [
      "Sara divided by two numbers - are they the same?",
      "Check the values: 6/10 is less than 1, but her answer 3/2 is more than 1. Can simplifying move a fraction from below 1 to above 1?",
      "It cannot. Divide both numbers by the same factor, 2: 6 / 2 = 3 and 10 / 2 = ?",
    ],
    wrongFeedback:
      "Look at Sara's two divisors: they are not the same number. Dividing unevenly breaks the balance - 3/2 is a different point on the line from 6/10. Use one common factor for both numbers.",
  },
  {
    n: 9, type: "short",
    question: "A jug holds 6/8 of a litre of juice. Write this amount in simplest form.",
    answer: "3/4", accept: ["3/4 of a litre"],
    hints: [
      "What factor do 6 and 8 share?",
      "On the 0-2 line, 6/8 sits at the same point as a simpler fraction in quarters. Which one?",
      "6 / 2 = ? and 8 / 2 = ?, giving the amount in quarters of a litre.",
    ],
    wrongFeedback:
      "6 and 8 share a factor of 2: 6 / 2 = 3, 8 / 2 = 4. The jug holds the same amount - 6/8 and 3/4 are the same point on the line.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Write 15/10 in simplest form, and then as a mixed number.",
    answer: "3/2 = 1 1/2", accept: ["1 1/2", "3/2"],
    hints: [
      "What is the GCF of 15 and 10?",
      "On the line, the answer sits halfway between 1 and 2. Divide both numbers by 5.",
      "15 / 5 = 3 and 10 / 5 = 2; three halves is one whole and one half more, written 1 ?/2.",
    ],
    wrongFeedback:
      "Divide both numbers by their GCF, 5: 15 / 5 = 3, 10 / 5 = 2. Then 3/2 = 1 1/2. A simplest form bigger than 1 is fine - do not try to make it smaller than 1.",
  },
];
