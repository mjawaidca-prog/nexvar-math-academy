// Lesson G3U06 L3 - transcribed from curriculum/content/G3U06-fractions.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U06L3_GOAL =
  "I can build any fraction by counting unit fractions - 3/4 is three one-fourths - and I can recognize exactly one whole, written with the same numerator and denominator.";

export const G3U06L3_VOCAB = [
  { term: "Compose", def: "to build up by putting parts together: 3/4 is composed of three 1/4s." },
  { term: "Unit fraction", def: "one equal part of a whole (from L1): 1/4, 1/8, 1/12." },
  { term: "One whole", def: "all the parts together: 4/4 is one whole, because all 4 parts of the whole are counted." },
];

export const G3U06L3_TEACHING = {
  workedExample:
    "A strip is split into 4 equal parts. Each part is the unit fraction 1/4. Shade the parts one at a time and count: 1/4 ... two parts is 1/4 + 1/4, named 2/4 ... three parts is 1/4 + 1/4 + 1/4, named 3/4. So a fraction is a NUMBER OF unit fractions. The numerator is the count; the unit fraction is what is being counted. 3/4 is not a mystery symbol - it is three one-fourths, the way 3 apples is three of one apple-kind. Count by unit fractions the same way you count by ones: 1/5, 2/5, 3/5, 4/5, 5/5.",
  selfExplanation: {
    prompt: "What is being counted when we say 3/4?",
    choices: [
      "One-fourths - three of them",
      "Two separate numbers, 3 and 4",
    ],
    answer: "One-fourths - three of them",
  },
  paired: "Write 5/6 as a count of unit fractions: 5/6 = 1/6 + 1/6 + ___ -> three more 1/6s (five 1/6s in all)",
  faded:
    "\"Four one-eighths make ___.\" -> 4/8",
  visuals: {
    workedExample: {
      kind: "fraction",
      bars: [{ label: "3/4", parts: 4, shaded: 3 }],
      caption: "Shade and count by unit fractions: 1/4, 2/4, 3/4. A fraction is a NUMBER of unit fractions — the numerator is the count.",
    } satisfies VisualSpec,
    paired: {
      kind: "fraction",
      bars: [{ label: "5/6", parts: 6, shaded: 5 }],
      caption: "5/6 is five copies of the unit fraction 1/6, counted one at a time.",
    } satisfies VisualSpec,
  },
};

export const G3U06L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Write 4/5 as a sum of unit fractions: 4/5 = 1/5 + ___",
    answer: "1/5 + 1/5 + 1/5", accept: ["1/5 + 1/5 + 1/5 (four 1/5s in all)", "three more 1/5s"],
    visual: {
      kind: "fraction",
      bars: [{ label: "4/5", parts: 5, shaded: 4 }],
      caption: "4/5 is built from copies of 1/5. One copy is already written — count how many copies the numerator asks for in all.",
    },
    hints: [
      "What is the unit fraction here - one part of a whole split into 5?",
      "The numerator tells you how many copies to write. One copy is already there.",
      "4/5 needs four copies of 1/5 in total - count how many more to add.",
    ],
    wrongFeedback:
      "Count the unit fractions: the numerator 4 says four copies of 1/5. One is written; three more are needed.",
  },
  {
    n: 2, type: "short",
    question: "Five one-sixths make what fraction?",
    answer: "5/6",
    visual: {
      kind: "fraction",
      bars: [{ label: "five one-sixths", parts: 6, shaded: 5 }],
      caption: "Count up by 1/6 five times, saying each landing: the fifth landing is the fraction five one-sixths make.",
    },
    hints: [
      "Count up by the unit fraction 1/6, five times, saying each landing.",
      "Your landings are 1/6, 2/6, 3/6, 4/6, and one more.",
      "The fifth landing is the fraction made by five one-sixths.",
    ],
    wrongFeedback:
      "Count by unit fractions: 1/6, 2/6, 3/6, 4/6, 5/6. The fifth landing is the answer.",
  },
  {
    n: 3, type: "mc",
    question: "Which fraction is exactly one whole?",
    choices: ["7/8", "8/8", "1/8", "5/8"], answer: "8/8",
    hints: [
      "One whole means ALL parts are counted. Check each choice: does the count reach the total parts?",
      "Only one choice has numerator equal to denominator.",
      "The choice whose two numbers match is exactly one whole.",
    ],
    wrongFeedback:
      "One whole means ALL the parts are counted: numerator equals denominator. The others count only part of the whole.",
  },
  {
    n: 4, type: "short",
    question: "Count by thirds out loud: 1/3, 2/3, ___. What comes next, and what is it?",
    answer: "3/3 - exactly one whole", accept: ["3/3", "3/3, exactly one whole"],
    visual: {
      kind: "fraction",
      bars: [{ label: "three one-thirds", parts: 3, shaded: 3 }],
      caption: "Count by thirds: 1/3, 2/3, and one more landing fills the bar. When the count reaches the denominator, all parts of the whole are counted.",
    },
    hints: [
      "Keep counting by the unit fraction 1/3. What is the third landing?",
      "When the count reaches the denominator 3, all parts of the whole are counted.",
      "The next fraction is 3 over 3 - and that completes one whole.",
    ],
    wrongFeedback:
      "The count of one-thirds reaches the denominator: all 3 parts counted is the whole strip.",
  },
  {
    n: 5, type: "short",
    question: "A baker cuts one tray into 10 equal pieces. Ana takes 4 pieces. What fraction of the tray did Ana take, written as a count of unit fractions?",
    answer: "4/10 = four one-tenths (1/10 + 1/10 + 1/10 + 1/10)", accept: ["4/10", "four one-tenths", "1/10 + 1/10 + 1/10 + 1/10"],
    visual: {
      kind: "fraction",
      bars: [{ label: "Ana's pieces of 10 equal pieces", parts: 10, shaded: 4 }],
      caption: "One piece of the 10-piece tray is the unit fraction. Ana took 4 pieces — 4 copies of it.",
    },
    hints: [
      "What is the unit fraction for one piece of a 10-piece tray?",
      "Ana took 4 pieces: 4 copies of the unit fraction.",
      "Write the fraction with numerator 4 and denominator 10, then say it as four one-tenths.",
    ],
    wrongFeedback:
      "The tray is one whole with 10 equal pieces. Ana's 4 pieces are 4 copies of the unit fraction 1/10.",
  },
  {
    n: 6, type: "short",
    question: "Which is more of the same whole: 10/10 or 9/10?",
    answer: "10/10 (it is one whole)", accept: ["10/10"],
    visual: {
      kind: "fraction",
      bars: [
        { label: "10/10", parts: 10, shaded: 10 },
        { label: "9/10", parts: 10, shaded: 9, tone: "b" },
      ],
      caption: "One bar is shaded to its very end — every part counted. The other stops one part short of the whole.",
    },
    hints: [
      "Which fraction counts ALL the parts of its whole?",
      "10/10 is one whole. 9/10 is one part short of the whole.",
      "One whole is more than one-part-short-of-a-whole.",
    ],
    wrongFeedback:
      "10/10 counts ALL the parts - one whole. 9/10 counts one part fewer, so it is less than one whole.",
  },
  {
    n: 7, type: "mc",
    question: "6/6 is equal to...",
    choices: ["6", "1 (one whole)", "1/6", "0"], answer: "1 (one whole)",
    hints: [
      "6/6 counts how many of the whole's 6 parts?",
      "All of them - the whole is complete.",
      "A complete whole is the number 1, written as one whole.",
    ],
    wrongFeedback:
      "6/6 counts all 6 parts of the one whole. It is not the number 6 - it is one whole thing.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Omar shades all 4 parts of a shape split into 4 equal parts. He says: \"4/4 is MORE than one whole, because 4 is a lot.\" Find Omar's mistake.",
    answer: "4/4 is exactly one whole", accept: ["4/4 is exactly one whole: all 4 parts of the ONE whole are counted, and no parts outside the whole exist. Numerator equal to denominator always means exactly one whole", "Exactly one whole", "One whole", "4/4 = 1"],
    visual: {
      kind: "fraction",
      bars: [{ label: "4/4", parts: 4, shaded: 4 }],
      caption: "Omar shaded ALL 4 parts of his one whole — the shading stops exactly at the end of the bar. There are no parts outside the whole to count.",
    },
    hints: [
      "How many parts does Omar's whole have, and how many did he shade?",
      "He shaded ALL of them. All the parts of one whole make... what?",
      "When the count equals the denominator, the fraction is exactly one whole - the count stops at the whole.",
    ],
    wrongFeedback:
      "Omar counted parts but forgot they are parts OF one whole. When the count reaches the denominator, the whole is complete - not passed.",
  },
  {
    n: 9, type: "short",
    question: "Count by sevenths: 1/7, 2/7, ..., 6/7. What fraction comes next?",
    answer: "7/7 (exactly one whole)", accept: ["7/7"],
    visual: {
      kind: "fraction",
      bars: [{ label: "seven one-sevenths", parts: 7, shaded: 7 }],
      caption: "Count by sevenths from 6/7: one more step fills the bar — every part of the whole counted.",
    },
    hints: [
      "Count by one-sevenths from 6/7: one more step.",
      "The next numerator is 7, and the denominator stays 7.",
      "7 over 7 - and that many parts is the whole itself.",
    ],
    wrongFeedback:
      "The count reaches the denominator at the next step: all 7 parts counted.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Write 5/8 as a count of unit fractions. (b) Is 5/8 less than one whole, or exactly one whole? Explain with the parts.",
    answer: "(a) Five one-eighths: 1/8 + 1/8 + 1/8 + 1/8 + 1/8 (b) Less than one whole - only 5 of the whole's 8 equal parts are counted", accept: ["Five one-eighths; less than one whole", "1/8 + 1/8 + 1/8 + 1/8 + 1/8; less than one whole", "Five one-eighths; less than a whole", "Five 1/8s; less than one whole", "5/8; less than one whole"],
    visual: {
      kind: "fraction",
      bars: [{ label: "5/8", parts: 8, shaded: 5 }],
      caption: "5/8 is five copies of 1/8. Now compare the count, 5, with the whole's parts, 8: is the count all of the parts, or only some?",
    },
    hints: [
      "Part (a): the unit fraction is 1/8. How many copies does the numerator ask for?",
      "Part (b): compare the count 5 with the whole's 8 parts. Is the count all of the parts, or only some?",
      "Five copies for (a); for (b), 5 is fewer than all 8 parts - less than one whole.",
    ],
    wrongFeedback:
      "Both parts must be right. The numerator counts unit fractions; comparing the count (5) with the whole's parts (8) decides less-than-whole vs one-whole.",
  },
];
