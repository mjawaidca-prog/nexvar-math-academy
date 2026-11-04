// Lesson G1U14 L3 - transcribed from curriculum/content/G1U14-data.md
import type { PracticeItem } from "../u04";

export const G1U14L3_GOAL =
  "I can build a concrete graph with real things in rows, and I can read it.";

export const G1U14L3_VOCAB = [
  { term: "Concrete graph", def: "a graph made with real things, like cubes or shoes." },
  { term: "Row", def: "things lined up side by side." },
  { term: "Compare", def: "to look at two things and say how they are the same or different." },
];

export const G1U14L3_TEACHING = {
  workedExample:
    "Our data: sun 3, rain 2. Step 1: We make a row for sun. We put down one cube for each answer: 3 cubes. Step 2: We make a row for rain: 2 cubes. Step 3: Both rows start at the SAME line. Now the rows are fair to compare. Say it plainly: one object for one answer, and every row starts at the same line.",
  selfExplanation: {
    prompt: "Why must the rows start at the same line?",
    choices: [
      "So we can compare them fairly.",
      "So the graph looks pretty.",
    ],
    answer: "So we can compare them fairly.",
  },
  paired: "Build in words: cats 4, dogs 4. How many cubes go in each row? -> 4 cubes in the cats row and 4 cubes in the dogs row",
  faded:
    "\"In a concrete graph, one cube stands for one ___.\" -> answer",
};

export const G1U14L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "In a concrete graph, one block stands for how many answers?",
    answer: "One (1)", accept: ["One", "one", "1"],
    hints: [
      "Think of one kid giving one answer. How many blocks does the class put down for that kid?",
      "In a concrete graph, objects and answers match one-to-one.",
      "One answer, one block. The number is the smallest counting number.",
    ],
    wrongFeedback:
      "Every block is one kid's answer. One block always means one answer - never two or ten.",
  },
  {
    n: 2, type: "short",
    question: "Our graph has a row of 5 shoes and a row of 3 shoes. Which row has more?",
    answer: "The row of 5", accept: ["the row of 5", "Row of 5", "5"],
    hints: [
      "Compare the two counts: 5 and 3.",
      "The row with the bigger count has more.",
      "Count up from 3: 4, 5 - the row you reach last is the bigger row.",
    ],
    wrongFeedback:
      "Count both rows: 5 is more than 3, so the row of 5 shoes shows more answers.",
  },
  {
    n: 3, type: "mc",
    question: "Why do all rows start at the same line?",
    choices: ["To look tidy", "So we can compare the rows fairly", "To use less space"], answer: "So we can compare the rows fairly",
    hints: [
      "What goes wrong if one row starts further left than the other?",
      "A row starting further left can look longer even with fewer objects.",
      "The start line is about fair comparing, not about looks or space.",
    ],
    wrongFeedback:
      "If rows start in different places, a shorter row can look longer. The same start line makes the comparing fair.",
  },
  {
    n: 4, type: "short",
    question: "Kids put one cube for each vote. Red row: 4 cubes. Blue row: 6 cubes. How many cubes are there in all?",
    answer: "10",
    hints: [
      "How many cubes in both rows together - add or take away?",
      "Put the rows together: 4 + 6.",
      "Count on from 6 four steps: 7, 8, 9, ... one more step.",
    ],
    wrongFeedback:
      "Add the two rows: 4 + 6.",
  },
  {
    n: 5, type: "short",
    question: "A concrete graph shows lunches. Sandwich row: 7 objects. Soup row: 7 objects. Are the rows equal or not equal?",
    answer: "Equal", accept: ["equal"],
    hints: [
      "Compare the counts: 7 and 7.",
      "Same count means the rows match exactly.",
      "Rows with the same number of objects are called this word.",
    ],
    wrongFeedback:
      "Both rows have 7. Same count means the rows are equal.",
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Kai's red row starts far to the left of his blue row. He says: \"My red row is longer, so red wins.\" What is wrong?",
    answer: "The rows do not start at the same line, so Kai cannot compare them fairly. He must line the rows up at the same start and count.",
    accept: ["The rows must start at the same line to compare fairly"],
    hints: [
      "Where does each of Kai's rows start?",
      "A row that starts further left reaches further right, even with the same number of objects.",
      "To compare fairly, both rows must start at the same line - then we count the objects.",
    ],
    wrongFeedback:
      "A row that starts further left stretches further - that does not mean it has more. Rows must start together, then we count.",
  },
  {
    n: 7, type: "mc",
    question: "One row has 8 pictures. The row beside it has 5 pictures. Which row shows more answers?",
    choices: ["The row of 8", "The row of 5", "They are the same"], answer: "The row of 8",
    hints: [
      "Compare the counts: 8 and 5.",
      "The row with more objects shows more answers.",
      "8 is the bigger count.",
    ],
    wrongFeedback:
      "Compare the counts: 8 is more than 5.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Our data: sun 3, rain 5. In a concrete graph, how many objects go in each row, and which row is longer?",
    answer: "Sun row: 3 objects. Rain row: 5 objects. The rain row is longer.",
    accept: ["Sun 3 objects, rain 5 objects; the rain row is longer", "3 and 5; rain is longer"],
    hints: [
      "One object stands for one answer. How many answers did sun get? Rain?",
      "Sun: 3 answers -> 3 objects. Rain: 5 answers -> 5 objects.",
      "Compare the rows: the row with 5 objects stretches further.",
    ],
    wrongFeedback:
      "One object for each answer: sun gets 3, rain gets 5. Then compare: 5 is more than 3.",
  },
];
