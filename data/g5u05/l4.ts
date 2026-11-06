// Lesson G5U05 L4 - transcribed from curriculum/content/G5U05-improper-mixed.md
// Note: this lesson and Quiz B item 7 deliberately extend the number line to 3
// (values like 11/4 and 8/3 need it) - do not "correct" them back to 0-2.
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U05L4_GOAL =
  "I can place fractions, improper fractions, and mixed numbers on a number line, and read any point in both forms. Numbers at the same position are the same amount.";

export const G5U05L4_VOCAB = [
  { term: "Interval", def: "the space between two neighbouring marks on a number line; in this unit each interval is one unit fraction." },
  { term: "Position", def: "the exact mark where a number lives on the line. Equivalent numbers share one position." },
  { term: "Benchmark", def: "a known number used as a measuring post: on the line, 0, 1/2, 1, 2, and 3 are the posts. (Review from L3.)" },
];

export const G5U05L4_TEACHING = {
  workedExample:
    "Placing: place 11/4 on a number line marked in quarters, running from 0 to 3. Count quarter marks from 0: 4/4 = 1, 8/4 = 2, and 11/4 is the 11th mark - three quarter-steps past 2. So 11/4 sits between 2 and 3, at the same position as 2 3/4. Reading: a point P is marked at the 13th sixth on a line marked in sixths. As a fraction, P = 13/6. Group the sixths: 12/6 = 2 wholes, with 1 sixth left over, so P = 2 1/6 as a mixed number. One position, two names - the bar model agrees: two full bars in sixths plus 1 shaded sixth.",
  selfExplanation: {
    prompt: "Why do 11/4 and 2 3/4 share one position on the line?",
    choices: [
      "They are the same amount - 11 quarters is 2 wholes and 3 quarters",
      "11/4 and 2 3/4 are different amounts that happen to use the same mark",
    ],
    answer: "They are the same amount - 11 quarters is 2 wholes and 3 quarters",
  },
  paired: "Place 7/3 on a line marked in thirds from 0 to 3: which mark, and between which wholes? -> The 7th third mark; between 2 and 3 (7/3 = 2 1/3)",
  faded:
    "\"On a line in fifths, the mark at 2 2/5 is the ___th fifth mark, because 2 wholes = ___ fifths and 2 more fifths make ___.\" -> 12; 10; 12 (2 2/5 = 12/5)",
  visuals: {
    workedExample: { kind: "fraction", bars: [], line: { max: 3, divisions: 4, points: [{ at: { n: 11, d: 4 }, label: "11/4", sublabel: "2 3/4" }] }, caption: "Count quarters from 0: the 11th quarter mark is 11/4, between 2 and 3." } satisfies VisualSpec,
    paired: { kind: "fraction", bars: [], line: { max: 3, divisions: 3, points: [{ at: { n: 7, d: 3 }, label: "7/3", sublabel: "2 1/3" }] }, caption: "Count thirds from 0: the 7th third mark is 7/3, between 2 and 3." } satisfies VisualSpec,
  },
};

export const G5U05L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "On a 0-2 number line marked in fifths, 8/5 lands on which mark (counting from 0), and between which two whole numbers?",
    answer: "The 8th fifth mark; between 1 and 2", accept: ["8th mark; between 1 and 2"],
    visual: { kind: "fraction", bars: [], line: { max: 3, divisions: 6, points: [{ at: { n: 17, d: 6 }, label: "17/6", sublabel: "2 5/6" }] }, caption: "17 sixths: past 2 wholes, 5 sixths into the third." },
    hints: [
      "How many fifths make 1 whole? Does 8/5 pass it?",
      "Count fifth marks from 0: 5/5 = 1, then keep counting.",
      "The 8th mark is 3 fifth-steps past the 1 post - between the 1 post and the next whole.",
    ],
    wrongFeedback:
      "Count marks, not wholes. The 5th mark is 1 whole; the mark you want is 3 steps further.",
  },
  {
    n: 2, type: "short",
    question: "A point P sits at the 11th eighth mark on a 0-2 line marked in eighths. Write P (a) as a fraction, (b) as a mixed number.",
    answer: "(a) 11/8 (b) 1 3/8", accept: ["11/8; 1 3/8"],
    hints: [
      "The mark number is the numerator - what is the denominator on an eighths line?",
      "Group the 11 eighths: 8 make a whole; count the leftovers.",
      "Write (a) as the count over 8; write (b) as 1 whole plus the leftover eighths over 8.",
    ],
    wrongFeedback:
      "The position's fraction name is just \"mark number over part size.\" Then group the parts into wholes for the mixed name.",
  },
  {
    n: 3, type: "mc",
    question: "Where does 13/6 sit on a number line marked in sixths?",
    choices: ["Between 0 and 1", "Exactly at 2", "Between 2 and 3, at 2 1/6", "Between 1 and 2"], answer: "Between 2 and 3, at 2 1/6",
    hints: [
      "How many sixths make 2 wholes? Compare 13 with that.",
      "12/6 = 2 on the line; 13/6 is one sixth-step further.",
      "One step past the 2 post, still before 3 - pick the option that says that, with the mixed name for one extra sixth.",
    ],
    wrongFeedback:
      "Build the posts first: 6/6 = 1 and 12/6 = 2. Then see which side of each post 13/6 falls on.",
  },
  {
    n: 4, type: "short",
    question: "Start at 4/7 on a line marked in sevenths. Count on 5 more sevenths. Write where you land as a fraction and as a mixed number.",
    answer: "9/7 = 1 2/7", accept: ["9/7; 1 2/7"],
    hints: [
      "Counting on adds unit parts - how many sevenths in total?",
      "Walk the line: 5/7, 6/7, 7/7, 8/7, then the landing mark.",
      "Group the total sevenths into a whole (7) plus leftovers to name the mixed number.",
    ],
    wrongFeedback:
      "Start at the 4th mark and take 5 steps. The landing mark's number is the numerator.",
  },
  {
    n: 5, type: "short",
    question: "On a number line marked in tenths from 0 to 2: (a) Which fraction is exactly halfway between 0 and 1? (b) Which fraction lands exactly on 1 1/2?",
    answer: "(a) 5/10 (b) 15/10", accept: ["5/10; 15/10"],
    hints: [
      "Halfway between 0 and 1 is the benchmark 1/2 - how is it written in tenths?",
      "For (b): 1 whole is 10 tenths; half a whole is 5 more tenths.",
      "For (b), add the tenths in 1 whole to the tenths in a half and write the total over 10.",
    ],
    wrongFeedback:
      "Work in tenths throughout: 1 = 10/10 and 1/2 = 5/10. Halfway and one-and-a-half are sums of those.",
  },
  {
    n: 6, type: "mc",
    question: "A point sits at 7/4 on a line marked in quarters. Which statement is true?",
    choices: ["It is less than 1/2", "It is the same point as 1 3/4", "It is past 2", "It is the same point as 4/7"], answer: "It is the same point as 1 3/4",
    hints: [
      "Group the 7 quarters into wholes - what mixed number do you get?",
      "On the line, 7/4 is 3 quarter-steps past 4/4 = 1, and well before 8/4 = 2.",
      "The true statement is the one that renames the same position with its whole-number part.",
    ],
    wrongFeedback:
      "Convert 7/4 first (group the quarters). Then test each statement against that mixed number and its position.",
  },
  {
    n: 7, type: "short",
    question: "(a) A point sits at the 14th sixth mark. Write it as a fraction and as a mixed number in simplest form. (b) Write 2 5/6 as a fraction, and say which mark it is on a line marked in sixths.",
    answer: "(a) 14/6 = 2 1/3 (b) 17/6 - the 17th mark", accept: ["(a) 14/6, 2 1/3 (counting name 2 2/6) (b) 17/6, 17th mark", "14/6; 2 1/3; 17/6; 17th mark"],
    hints: [
      "For (a): group the 14 sixths into wholes. For (b): unpack the 2 wholes into sixths.",
      "(a) 12 sixths make 2 wholes; 2 sixths remain, and 2/6 simplifies to 1/3. (b) 2 wholes = 12 sixths, plus 5 more.",
      "Write (a)'s mixed name with the leftover sixths simplified; write (b)'s fraction as the total sixths over 6.",
    ],
    wrongFeedback:
      "Both parts are the same skill in two directions: grouping parts into wholes, and unpacking wholes into parts.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sana labels the marks on a line in quarters like this: 1/4, 2/4, 3/4, 1, 1/4, 2/4, 3/4, 2. Find Sana's mistake and write the correct fraction labels for the four marks between 1 and 2.",
    answer: "5/4, 6/4, 7/4, 8/4", accept: ["Sana restarted the count after 1. The count of quarter-parts continues: the marks between 1 and 2 are 5/4, 6/4, 7/4, and 8/4 (= 2) - the same positions as 1 1/4, 1 2/4, 1 3/4 in mixed form.", "The labels are 5/4, 6/4, 7/4 and 8/4"],
    hints: [
      "What is being counted along the line - wholes, or quarter-parts? Does that count restart?",
      "The mark after 4/4 counts 5 quarter-parts in total. Keep counting marks up to the 2 post.",
      "Write the four labels as counts of quarters over 4: 5, 6, 7, and 8.",
    ],
    wrongFeedback:
      "The labels count total parts from 0, not parts since the last whole. The first mark after 1 is the 5th quarter, not the 1st.",
  },
  {
    n: 9, type: "short",
    question: "A hiking trail 2 km long is marked every 1/8 km. A sign stands at the 13/8 km mark. Write the sign's distance as a mixed number, and say how far past the 1 km mark the sign is.",
    answer: "1 5/8 km; 5/8 km past the 1 km mark", accept: ["1 5/8 km, and 5/8 km past 1 km"],
    hints: [
      "How many eighth-marks make 1 km? The sign is at mark 13 - how many marks past the 1 km post?",
      "Group the 13 eighths: 8 make the first kilometre; count the eighths beyond it.",
      "Write the distance as 1 whole plus the leftover eighths; the leftover eighths are also the distance past the 1 km mark.",
    ],
    wrongFeedback:
      "13 eighths = 8 eighths (1 km) + the rest. The rest is both the fraction part and the distance past 1 km.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A frog hops in quarter-steps along a number line from 0 to 3. After 11 hops it stops. (a) Write where it stopped as a fraction and as a mixed number. (b) Is the frog closer to 2 or to 3?",
    answer: "(a) 11/4 = 2 3/4 (b) Closer to 3", accept: ["(a) 11/4 = 2 3/4 (b) Closer to 3: it is 3/4 past 2 but only 1/4 before 3", "11/4; 2 3/4; closer to 3"],
    hints: [
      "Each hop is one quarter - 11 hops is how many quarters? Which whole posts does that pass?",
      "8 hops reach 2; count the hops beyond 8, and the hops still needed to reach 12 (the 3 post).",
      "Compare the two gaps - 3 quarter-steps behind it, 1 quarter-step ahead - and name the closer post.",
    ],
    wrongFeedback:
      "Measure both gaps in quarter-steps: back to 2 is 3 steps; forward to 3 is 1 step. The smaller gap wins.",
  },
];
