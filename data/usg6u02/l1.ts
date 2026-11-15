// Lesson USG6U02 L1 - US G6 6.SP.A.2 (6.SP.A.1 taught as foundation inside this lesson)
import type { PracticeItem } from "../u04";
import type { USG6U02LessonData } from "./index";

export const USG6U02L1_GOAL =
  "I can tell whether a question is statistical, and describe a distribution by its center, spread and overall shape using a dot plot - clusters, gaps, peaks and symmetry.";

export const USG6U02L1_VOCAB = [
  { term: "Statistical question", def: "a question that anticipates variability in the data - the answers are expected to vary, like 'How many books did students read?'." },
  { term: "Distribution", def: "the pattern of values in a data set: where they center, how far they spread, and their overall shape." },
  { term: "Dot plot", def: "a display with one dot above a number line for each data value, so every value stays visible." },
  { term: "Cluster", def: "a group of values bunched close together on a display." },
];

const BOOKS_PLOT = {
  kind: "dotPlot" as const,
  min: 0, max: 10, step: 1,
  stacks: [
    { value: 2, count: 1 },
    { value: 3, count: 3 },
    { value: 4, count: 5 },
    { value: 5, count: 3 },
    { value: 6, count: 1 },
    { value: 8, count: 1 },
  ],
  axisLabel: "Books read last month",
  caption: "Books read by 14 students: one student read 2, three read 3, five read 4, three read 5, one read 6, and one read 8. Most values cluster from 3 to 5, the peak is at 4, and there is a gap at 7.",
};

const SIBLINGS_PLOT = {
  kind: "dotPlot" as const,
  min: 0, max: 5, step: 1,
  stacks: [
    { value: 0, count: 3 },
    { value: 1, count: 6 },
    { value: 2, count: 4 },
    { value: 3, count: 2 },
    { value: 4, count: 1 },
  ],
  axisLabel: "Number of siblings",
  caption: "Siblings of 16 students: 3 have 0, six have 1, four have 2, two have 3, and one has 4. The peak is at 1 and most values cluster from 0 to 2.",
};

export const USG6U02L1_TEACHING: USG6U02LessonData["teaching"] = {
  workedExample:
    "First, the foundation: a statistical question anticipates variability. 'How tall is Maya?' has one answer - not statistical. 'How tall are the students in this class?' has many different answers - statistical, because heights vary. Now read the books dot plot. Step 1 (center): the values bunch around 4 books. Step 2 (spread): the values run from 2 to 8, but almost all sit from 3 to 5. Step 3 (shape): there is a cluster from 3 to 5, a peak (tallest stack) at 4, a gap at 7 where no student falls, and one value at 8 that sits apart from the rest. Center, spread and shape together describe the distribution - no single number tells the whole story.",
  selfExplanation: {
    prompt: "A question is statistical when...",
    choices: [
      "It is about numbers",
      "Its answers are expected to vary",
      "It can only be answered by measuring every single person in the entire country first",
    ],
    answer: "Its answers are expected to vary",
  },
  paired:
    "Look at the siblings dot plot. What is the peak value, and where do most values cluster? -> The tallest stack is at 1 sibling (6 students), and most values cluster from 0 to 2 siblings.",
  faded:
    "\"On the books dot plot, the values run from ___ to ___, the peak is at ___, and there is a gap at ___.\" -> 2; 8; 4; 7",
  visuals: {
    workedExample: BOOKS_PLOT,
    paired: SIBLINGS_PLOT,
  },
};

export const USG6U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which question is a statistical question?",
    choices: ["How old is the principal?", "How many pets do students in our class have?", "What time does school start?", "How many days are in a week?"], answer: "How many pets do students in our class have?",
    hints: [
      "A statistical question anticipates variability - many different answers.",
      "Three of these have a single fixed answer.",
      "Pick the question whose answers would vary from person to person.",
    ],
    wrongFeedback:
      "Pet counts vary from student to student, so that question anticipates variability. The other three each have exactly one answer, so they are not statistical questions.",
  },
  {
    n: 2, type: "short",
    question: "Look at the siblings dot plot. At which value is the peak (the tallest stack)?",
    answer: "1", accept: ["1 sibling", "one"],
    hints: [
      "Find the stack with the most dots.",
      "The tallest stack has 6 dots.",
      "Read the axis value under that stack.",
    ],
    wrongFeedback:
      "Count the stacks: 0 has 3 dots, 1 has 6, 2 has 4, 3 has 2, 4 has 1. The tallest stack, 6 dots, sits at 1 sibling, so the peak is at 1.",
    visual: SIBLINGS_PLOT,
  },
  {
    n: 3, type: "short",
    question: "Look at the siblings dot plot. How many students were surveyed in all?",
    answer: "16", accept: ["16 students"],
    hints: [
      "Every dot is one student. Add the stack counts.",
      "The counts are 3, 6, 4, 2 and 1.",
      "Add them in order: 3 + 6 + 4 + 2 + 1.",
    ],
    wrongFeedback:
      "Add every stack: 3 + 6 + 4 + 2 + 1 = 16 students. The number of observations is the total dot count, not the number of stacks (5) or the largest value (4).",
    visual: SIBLINGS_PLOT,
  },
  {
    n: 4, type: "short",
    question: "Look at the siblings dot plot. How many students have 3 or more siblings?",
    answer: "3", accept: ["3 students"],
    hints: [
      "Add the stacks at 3 and at 4 - '3 or more' includes both.",
      "The stack at 3 has 2 dots and the stack at 4 has 1 dot.",
      "Add those two counts.",
    ],
    wrongFeedback:
      "Students with 3 or more siblings are the stacks at 3 (2 students) and 4 (1 student): 2 + 1 = 3 students. Stopping at the stack for exactly 3 misses the student with 4.",
    visual: SIBLINGS_PLOT,
  },
  {
    n: 5, type: "short",
    question: "Look at the siblings dot plot. Most values cluster between which two values? Answer like: 0 and 2",
    answer: "0 and 2", accept: ["0 to 2", "between 0 and 2"],
    hints: [
      "A cluster is where most of the dots are bunched.",
      "The stacks at 0, 1 and 2 hold 3 + 6 + 4 = 13 of the 16 dots.",
      "Name the smallest and largest values of that bunched group.",
    ],
    wrongFeedback:
      "Thirteen of the sixteen dots sit at 0, 1 and 2, so the cluster runs from 0 to 2. The values 3 and 4 have only 3 dots between them - a tail, not the cluster.",
    visual: SIBLINGS_PLOT,
  },
  {
    n: 6, type: "short",
    question: "A dot plot of race times (seconds) has dots at 11, 12, 12, 13, 14 and then one dot at 19. Between which two values is there a gap with no data?",
    answer: "14 and 19", accept: ["between 14 and 19", "15 to 18", "14 to 19"],
    hints: [
      "List the values in order and look for a jump with nothing in between.",
      "The values run 11, 12, 12, 13, 14, then leap to 19.",
      "Name the last value before the leap and the value after it.",
    ],
    wrongFeedback:
      "After 14 the next value is 19, so the values 15, 16, 17 and 18 have no dots - the gap is between 14 and 19. The close values at the low end have no gaps between them.",
  },
  {
    n: 7, type: "mc",
    question: "A dot plot has stacks of 1, 2, 3, 3, 2, 1 dots at values 1 through 6. Which word best describes its shape?",
    choices: ["Skewed left", "Symmetric", "Full of gaps", "Flat"], answer: "Symmetric",
    hints: [
      "Compare the left half of the stacks with the right half.",
      "The stack counts mirror each other: 1, 2, 3 then 3, 2, 1.",
      "A shape whose two halves mirror each other has a special name.",
    ],
    wrongFeedback:
      "The stacks rise 1, 2, 3 and fall 3, 2, 1 - the two halves are mirror images, so the shape is symmetric. There are no empty values, so it is not full of gaps.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kim looks at the siblings dot plot (stacks: 0:3, 1:6, 2:4, 3:2, 4:1) and says: \"This distribution is symmetric.\" Is Kim right?",
    choices: ["Yes", "No"], answer: "No",
    hints: [
      "For symmetry, the stacks would have to mirror around the center value.",
      "Compare the ends: the stack at 0 has 3 dots, but the stack at 4 has only 1.",
      "Mirror images must match exactly - do these?",
    ],
    wrongFeedback:
      "The stacks do not mirror: 3 dots at 0 face only 1 dot at 4, and 6 dots at 1 face only 2 dots at 3. The distribution trails off to the right, so it is not symmetric - Kim is wrong.",
  },
  {
    n: 9, type: "short",
    question: "Test scores cluster from 70 to 85, but one student scored 35. Which value is a striking deviation from the pattern?",
    answer: "35", accept: ["35 points"],
    hints: [
      "A striking deviation sits far away from where the rest of the values cluster.",
      "Almost every score is between 70 and 85.",
      "One score is far below that cluster - which one?",
    ],
    wrongFeedback:
      "The score of 35 sits far below the 70-to-85 cluster, so it is the striking deviation. Values inside the cluster, even its edges at 70 and 85, follow the pattern.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Use the siblings dot plot (stacks: 0:3, 1:6, 2:4, 3:2, 4:1). (a) How many students were surveyed? (b) At which value is the peak?",
    answer: "(a) 16 (b) 1", accept: ["16; 1", "(a) 16. (b) 1"],
    hints: [
      "(a) Add all the stack counts. (b) Find the stack with the most dots.",
      "(a) 3 + 6 + 4 + 2 + 1. (b) The biggest count is 6 - read its axis value.",
      "Write both answers in order.",
    ],
    wrongFeedback:
      "(a) The total number of dots is 3 + 6 + 4 + 2 + 1 = 16 students. (b) The tallest stack has 6 dots and sits at 1, so the peak is at 1.",
  },
];
