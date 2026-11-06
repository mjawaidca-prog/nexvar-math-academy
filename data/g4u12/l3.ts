// Lesson G4U12 L3 - transcribed from curriculum/content/G4U12-statistics-scale.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G4U12L3_GOAL =
  "I can choose among a pictograph, a bar graph and a dot plot for a job, and justify my choice - pictographs are friendly and work through a key, bar graphs compare amounts with an axis scale, and dot plots show every individual value.";

export const G4U12L3_VOCAB = [
  { term: "Pictograph", def: "a graph that uses rows of symbols and a key to show counts." },
  { term: "Bar graph", def: "a graph that uses bars whose heights match an axis scale to show amounts." },
  { term: "Dot plot", def: "a graph that places one dot above a number line for every single data value, so repeated values stack up." },
  { term: "Justify", def: "to give the reason a choice fits. \"I chose a dot plot BECAUSE...\" is a justification." },
];

export const G4U12L3_TEACHING = {
  workedExample:
    "Twelve students were asked: \"How many books did you read last week?\" Their answers, in the order collected, are: 0, 1, 2, 2, 3, 1, 2, 4, 2, 3, 1, 2. Step 1: Build a DOT PLOT. Draw a number line from 0 to 4. Above each number, stack one dot for every student who gave that answer: 0 books -> 1 dot; 1 book -> 3 dots; 2 books -> 5 dots; 3 books -> 2 dots; 4 books -> 1 dot. Total dots: 1 + 3 + 5 + 2 + 1 = 12 - every student is exactly one dot. Step 2: Read it. The tallest stack is above 2 - the most common answer is 2 books. Only one student read 0, and only one read 4. Step 3: Compare with the other two graphs. A pictograph of \"favourite season\" votes (Spring 8, Summer 14, Fall 6, Winter 4; key each symbol = 2 students -> rows of 4, 7, 3, 2 symbols) is friendly and quick for category counts. A bar graph of the same seasons (axis 0 to 16 by 2s; bars reach 8, 14, 6, 4) makes the amounts easiest to compare at a glance, because bar heights sit against the scale. Say it plainly: the dot plot is the only one of the three that shows INDIVIDUAL values - use it when the data are measurements or counts that repeat (books read, siblings, pets), with small values. Categories with big counts belong to pictographs and bar graphs.",
  selfExplanation: {
    prompt: "Why can't a dot plot show 'monthly library books: 132, 148, 121' well?",
    choices: [
      "Over a hundred dots for each value, on a number line stretched past 100",
      "Because a dot plot cannot show any number over 100",
    ],
    answer: "Over a hundred dots for each value, on a number line stretched past 100",
  },
  paired: "Data: number of pencils in 6 students' cases: 1, 3, 2, 3, 1, 3. Describe the dot plot: how many dots above each number? -> 1 -> 2 dots; 2 -> 1 dot; 3 -> 3 dots (total 6)",
  faded:
    "\"On the books dot plot, the stack above 2 books has 5 dots. That means ___ students read exactly 2 books, and 2 is the ___ common answer.\" -> 5 students; most",
  visuals: {
    workedExample: {
      kind: "dotPlot",
      min: 0, max: 4,
      stacks: [
        { value: 0, count: 1 },
        { value: 1, count: 3 },
        { value: 2, count: 5 },
        { value: 3, count: 2 },
        { value: 4, count: 1 },
      ],
      axisLabel: "Books read last week",
      caption: "The books dot plot: one dot for every student above the number of books they read — 1 dot above 0, 3 above 1, 5 above 2, 2 above 3, 1 above 4. The tallest stack, above 2, is the most common answer.",
    } satisfies VisualSpec,
    paired: {
      kind: "dotPlot",
      min: 1, max: 3,
      stacks: [
        { value: 1, count: 2 },
        { value: 2, count: 1 },
        { value: 3, count: 3 },
      ],
      axisLabel: "Pencils in case",
      caption: "The pencils dot plot: 2 dots above 1, 1 dot above 2, 3 dots above 3 — one dot for each of the 6 students.",
    } satisfies VisualSpec,
  },
};

export const G4U12L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which graph shows every student's own answer as one dot above a number line?",
    choices: ["Pictograph", "Bar graph", "Dot plot"], answer: "Dot plot",
    hints: [
      "Which of the three graphs is built from individual values rather than group totals?",
      "Picture the books dot plot from the teaching: one dot per student, stacked above 0, 1, 2, 3, 4.",
      "The graph whose dots ARE the students' own answers is the dot plot.",
    ],
    wrongFeedback:
      "Only the dot plot gives each individual value its own dot. Pictographs group counts into symbols, and bar graphs group them into bars.",
  },
  {
    n: 2, type: "short",
    question: "A dot plot shows the number of pets per student: 0 pets -> 3 dots, 1 pet -> 6 dots, 2 pets -> 4 dots, 3 pets -> 2 dots. How many students have exactly 2 pets?",
    answer: "4 students", accept: ["4"],
    visual: {
      kind: "dotPlot",
      min: 0, max: 3,
      stacks: [
        { value: 0, count: 3 },
        { value: 1, count: 6 },
        { value: 2, count: 4 },
        { value: 3, count: 2 },
      ],
      axisLabel: "Number of pets",
      caption: "Count the dots stacked above 2 — each dot is one student.",
    },
    hints: [
      "On a dot plot, where do the students with 2 pets live?",
      "Find the stack above the number 2 on the number line and count its dots.",
      "The stack above 2 has 4 dots, and each dot is one student.",
    ],
    wrongFeedback:
      "On a dot plot, count the dots stacked above the value asked for. Each dot is one student.",
  },
  {
    n: 3, type: "short",
    question: "Pets dot plot: 0 pets -> 3 dots, 1 pet -> 6 dots, 2 pets -> 4 dots, 3 pets -> 2 dots. Using the same pets dot plot, how many students were asked in all?",
    answer: "15 students", accept: ["15"],
    visual: {
      kind: "dotPlot",
      min: 0, max: 3,
      stacks: [
        { value: 0, count: 3 },
        { value: 1, count: 6 },
        { value: 2, count: 4 },
        { value: 3, count: 2 },
      ],
      axisLabel: "Number of pets",
      caption: "Add the heights of all four stacks — every dot is one student asked.",
    },
    hints: [
      "\"In all\" - what single thing does every dot stand for, across all four stacks?",
      "Add the four stack heights: 3, 6, 4, 2.",
      "The sum is 3 + 6 + 4 + 2 students.",
    ],
    wrongFeedback:
      "Add the stacks: every dot is one student, so the total number of dots is the total number of students (3 + 6 + 4 + 2).",
  },
  {
    n: 4, type: "short",
    question: "Pets dot plot: 0 pets -> 3 dots, 1 pet -> 6 dots, 2 pets -> 4 dots, 3 pets -> 2 dots. Using the same pets dot plot, which number of pets is most common?",
    answer: "1 pet", accept: ["1"],
    visual: {
      kind: "dotPlot",
      min: 0, max: 3,
      stacks: [
        { value: 0, count: 3 },
        { value: 1, count: 6 },
        { value: 2, count: 4 },
        { value: 3, count: 2 },
      ],
      axisLabel: "Number of pets",
      caption: "The tallest stack wins: compare the heights above 0, 1, 2 and 3.",
    },
    hints: [
      "\"Most common\" is a height contest - which stack wins?",
      "Stack heights are 3 (0 pets), 6 (1 pet), 4 (2 pets), 2 (3 pets).",
      "The tallest stack, 6 dots, sits above the value 1.",
    ],
    wrongFeedback:
      "\"Most common\" means the tallest stack of dots. Compare the stack heights: 3, 6, 4, 2.",
  },
  {
    n: 5, type: "short",
    question: "Jay wants to show that Class B read about twice as many books as Class A in a poster for the library wall. Which graph makes comparing two amounts easiest to SEE, and why?",
    answer: "A bar graph", accept: ["A bar graph - the two bar heights sit against the same axis scale, so \"about twice as tall\" can be seen and checked at a glance."],
    hints: [
      "What must the library-wall reader DO with the two amounts?",
      "Comparing two amounts is fairest when both are measured against the same scale, side by side.",
      "Bars on one axis do exactly that - the taller bar can be checked against the scale to confirm \"about twice.\"",
    ],
    wrongFeedback:
      "Think about what the READER must do: compare two amounts quickly and fairly. Which graph puts the two amounts side by side against one scale?",
  },
  {
    n: 6, type: "mc",
    question: "A pictograph must include a ___ so readers know what each symbol means.",
    choices: ["Title", "Key", "Axis", "Dot"], answer: "Key",
    hints: [
      "Which part of a pictograph did L2 call \"the exchange rate\" that decodes every symbol?",
      "Without it, a row of symbols cannot be turned into a count - Omar's mistake in L2.",
      "The decoding note beside a pictograph is its key.",
    ],
    wrongFeedback:
      "The key is the exchange rate between symbols and real counts (L2). A title names the graph but does not decode the symbols.",
  },
  {
    n: 7, type: "short",
    question: "A bar graph shows favourite colours with an axis labelled 0, 5, 10, 15, 20, 25, 30. The bars reach: Red 25, Blue 15, Green 20, Yellow 10. How many students chose green?",
    answer: "20 students", accept: ["20"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 30], yStep: 5,
      bars: [
        { label: "Red", value: 25 },
        { label: "Blue", value: 15 },
        { label: "Green", value: 20, tone: "a" },
        { label: "Yellow", value: 10 },
      ],
      axisLabels: { y: "students" },
      caption: "Follow the Green bar's top across to the axis labels, which climb by 5s: it stops exactly on a label between Blue's 15 and Red's 25.",
    },
    hints: [
      "Bars are read against the axis - follow the Green bar's top across to the labels.",
      "The labels climb by 5s: 0, 5, 10, 15, 20, 25, 30. Green's top stops exactly on a label between Blue's 15 and Red's 25.",
      "That label is 20, so Green stands for 20 students.",
    ],
    wrongFeedback:
      "Read the Green bar against the axis labels: its top lines up with a label - find which one.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ana wants to show the number of siblings of each student in her class (answers are only 0, 1, 2 or 3). She makes a pictograph with the key \"each symbol = 10 students\" and says it is the best choice. Explain why this is a poor choice, and name a better graph.",
    answer: "A dot plot", accept: ["The counts are small (a class of about 25, split among four values, so each row is well under 10). A key of 10 is bigger than any row - rows would need fractions of a symbol and the exact small counts would be hidden or rounded. A dot plot fits better: values are few and small, each student is one dot, and the most common number of siblings shows as the tallest stack."],
    hints: [
      "Ana's key is 10. About how big are her rows likely to be, with only four values and one class of students?",
      "If a whole row is smaller than ONE symbol's value, the graph must use fractions of symbols and the exact counts disappear.",
      "Small, repeating values (0-3) are the dot plot's home ground: one dot per student, stacks show the pattern exactly.",
    ],
    wrongFeedback:
      "Compare the KEY with the size of the counts. When the key is bigger than the data, what happens to the rows? Then match the data (small repeating values) to the graph built for exactly that.",
  },
  {
    n: 9, type: "short",
    question: "A librarian counted books borrowed each month: September 120, October 150, November 90, December 180. Which of the three graphs fits this data best, and why?",
    answer: "A bar graph", accept: ["A bar graph - the counts are large (90-180), so an axis scale (e.g. by 30s) shows and compares them exactly; a pictograph would need a very large key, and a dot plot would need 90-180 dots per month, which defeats its purpose."],
    hints: [
      "Test the dot plot first: how many dots would December alone need?",
      "December needs 180 dots - absurd. A pictograph key would have to be huge (30 or more), making rows of 3-6 symbols that hide exact counts.",
      "The graph left standing is the one whose axis scale (say, by 30s up to 180) shows 120, 150, 90 and 180 exactly: the bar graph.",
    ],
    wrongFeedback:
      "Run each graph against the numbers: dots per month? symbols per row? Only one graph's scale is built for counts in the hundreds.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Eight players' goals this month: 0, 1, 2, 1, 3, 2, 1, 2. (a) Which graph shows how many players scored each number of goals? (b) On that graph, how many players scored exactly 2 goals?",
    answer: "(a) A dot plot (b) 3 players", accept: ["A dot plot; 3 players", "(a) A dot plot. (b) 3 players (the values contain three 2s: 0, 1, 2, 1, 3, 2, 1, 2 -> stack of 3 above 2)."],
    visual: {
      kind: "dotPlot",
      min: 0, max: 3,
      stacks: [
        { value: 0, count: 1 },
        { value: 1, count: 3 },
        { value: 2, count: 3 },
        { value: 3, count: 1 },
      ],
      axisLabel: "Goals scored",
      caption: "The goals dot plot: one dot per player above the number of goals they scored. Count the stack above 2.",
    },
    hints: [
      "For (a): are these category totals or individual measurements that repeat? For (b): the answer is a stack height - how do you get it from the list?",
      "(a) Each player contributes one value, and values repeat (three 1s, three 2s) - the stacking graph fits. (b) Scan the list and tally the 2s.",
      "(b) The tally of 2s is 3, so the stack above 2 is 3 dots = 3 players.",
    ],
    wrongFeedback:
      "(a) The data are individual values that repeat - match them to the graph whose dots stack by value. (b) Count how many times 2 appears in the list; that is the height of its stack.",
  },
];
