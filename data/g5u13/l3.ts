// Lesson G5U13 L3 - transcribed from curriculum/content/G5U13-frequency-mode.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G5U13L3_GOAL =
  "I can read the frequencies in a bar graph and a dot plot, build either picture from a frequency table, and find the mode in both.";

export const G5U13L3_VOCAB = [
  { term: "Bar graph", def: "a picture of frequencies using bars. Each category has its own bar, and the height of the bar shows that category's frequency." },
  { term: "Dot plot", def: "a picture of frequencies using dots stacked above category labels. Each dot stands for one data point, so the number of dots is the frequency." },
  { term: "Axis", def: "a line on a graph with numbers on it. On a bar graph, the frequency axis tells you how to read each bar's height." },
  { term: "Scale", def: "the steps the axis numbers count by - by 1s, by 2s, by 5s, and so on. Always check the scale before reading a bar." },
];

export const G5U13L3_TEACHING = {
  workedExample:
    "A bar graph is titled \"Favourite Sport to Watch.\" The frequency axis is marked 0, 1, 2, 3, ... up to 10. Reading the bars: the bar for Swimming rises to 8; the bar for Gymnastics rises to 5; the bar for Athletics rises to 6; the bar for Cycling rises to 3. Step 1: To read a bar, go to the TOP of the bar, then across to the number on the frequency axis. Swimming's top stops at 8, so Swimming's frequency is 8. Step 2: Read all four: Swimming 8, Gymnastics 5, Athletics 6, Cycling 3. Step 3: Use them like any frequency table: total = 8 + 5 + 6 + 3 = 22 students. The tallest bar is the mode: Swimming. Say it plainly: a bar graph is a frequency table wearing a picture. The numbers do not change - only the way they are shown.",
  selfExplanation: {
    prompt: "Where do you look to find a bar's frequency?",
    choices: [
      "At the top of the bar, across to the number on the frequency axis",
      "At how wide the bar is",
      "At the bottom of the bar, where its label is written",
    ],
    answer: "At the top of the bar, across to the number on the frequency axis",
  },
  paired: "A dot plot shows ways to get to school: above the label Bus there are 6 dots; above Walk, 4 dots; above Car, 3 dots; above Bike, 5 dots. (a) How many students are shown? (b) What is the mode? -> (a) 18 (b) Bus (6 dots)",
  faded:
    "\"A bar graph's axis is labelled 0, 2, 4, 6, 8, 10 - it counts by ___. The bars: Red rises to the line labelled 6; Blue rises to 10; Green rises to 4. Blue's frequency is ___, and the mode of the graph is ___.\" -> 2s (steps of 2); 10; Blue",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 10],
      axisLabels: { y: "students" },
      bars: [
        { label: "Swimming", value: 8, tone: "a" },
        { label: "Gymnastics", value: 5 },
        { label: "Athletics", value: 6 },
        { label: "Cycling", value: 3 },
      ],
      caption:
        "The bar graph 'Favourite Sport to Watch.' To read a bar, go to the TOP of the bar, then across to the frequency axis: Swimming 8, Gymnastics 5, Athletics 6, Cycling 3 — 22 students in all, and the tallest bar, Swimming, is the mode.",
    } satisfies VisualSpec,
  },
};

export const G5U13L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A bar graph titled \"Favourite Instrument\" has a frequency axis marked in steps of 1. The bars: Piano rises to 7; Guitar rises to 10; Drums rises to 4; Violin rises to 6. (a) What is the frequency of Guitar? Of Violin? (b) How many students are shown in the graph?",
    answer: "(a) Guitar 10, Violin 6 (b) 27", accept: ["Guitar 10; Violin 6; 27"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 12],
      axisLabels: { y: "students" },
      bars: [
        { label: "Piano", value: 7 },
        { label: "Guitar", value: 10 },
        { label: "Drums", value: 4 },
        { label: "Violin", value: 6 },
      ],
      caption: "The 'Favourite Instrument' bar graph, its axis counting by 1s. Read Guitar's top and Violin's top across to the axis; the total in part (b) needs all four bars.",
    },
    hints: [
      "How do you read a frequency off a bar - where do you look?",
      "Run your finger from the top of the Guitar bar across to the axis; do the same for Violin. For the total, remember the graph holds all four categories.",
      "Add the four bar heights you read - Guitar's and Violin's are two of the four addends.",
    ],
    wrongFeedback:
      "For (b): 10 is only Guitar's bar. The graph shows every category - add all four bar heights: 7 + 10 + 4 + 6.",
  },
  {
    n: 2, type: "short",
    question: "A dot plot shows pets: above Dog there are 8 dots; above Cat, 8 dots; above Fish, 3 dots; above Bird, 1 dot. What is the mode of this data?",
    answer: "Two modes: Dog and Cat", accept: ["Dog and Cat (8 dots each)", "Dog and Cat"],
    hints: [
      "In a dot plot, what does each dot stand for?",
      "Count the dots above each label and write the four counts as a mini frequency table.",
      "Look at your mini table: the mode question is now the L2 question - check the top of the table for a tie before you answer.",
    ],
    wrongFeedback:
      "Count the dots above each label. Two labels have the same, highest count - a tie in a dot plot is a tie in the data, so there are two modes.",
  },
  {
    n: 3, type: "mc",
    question: "A bar graph's frequency axis is labelled 0, 2, 4, 6, 8, 10. The bar for Apples ends halfway between the lines labelled 6 and 8. What is the frequency of Apples?",
    choices: ["6", "8", "7", "14"], answer: "7",
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 10], yStep: 2,
      axisLabels: { y: "students" },
      bars: [
        { label: "Apples", value: 7 },
      ],
      caption: "The Apples bar on an axis that counts by 2s: the bar ends halfway between the line labelled 6 and the line labelled 8. Halfway up a step of 2 is one more than 6.",
    },
    hints: [
      "What is this axis counting by?",
      "The bar ends between two labelled lines: find the two labels it sits between, 6 and 8.",
      "Halfway between those two labels is one whole step past the lower label - count it out on the axis scale.",
    ],
    wrongFeedback:
      "The axis counts by 2s, so halfway between the 6 line and the 8 line is one step of 1 past 6 - that is 7. Do not add the two labels together (14) and do not just pick the nearer label.",
  },
  {
    n: 4, type: "short",
    question: "Rainy-day activities table: Board games 5, Reading 8, Movies 6, Crafts 3. You are making a dot plot of this table. How many dots go above each label? Which activity is the mode?",
    answer: "Board games 5 dots, Reading 8, Movies 6, Crafts 3; mode Reading", accept: ["Board games 5, Reading 8, Movies 6, Crafts 3; mode Reading"],
    hints: [
      "What decides how many dots go above a label?",
      "The table's frequency for each activity becomes the dot count for that label - copy them across one at a time.",
      "The label that received the most dots from the table is the mode.",
    ],
    wrongFeedback:
      "In a dot plot, the number of dots above a label IS the frequency from the table - copy each frequency exactly. Then the label with the most dots is the mode.",
  },
  {
    n: 5, type: "short",
    question: "A bar graph shows zoo tickets sold. The frequency axis is marked in steps of 5: 0, 5, 10, 15, 20, 25, 30, 35. The Adult bar rises to 20; the Child bar rises to 35; the Senior bar rises to 10. How many more child tickets than adult tickets were sold?",
    answer: "15", accept: ["15 (35 - 20)"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 35], yStep: 5,
      axisLabels: { y: "tickets" },
      bars: [
        { label: "Adult", value: 20 },
        { label: "Child", value: 35 },
        { label: "Senior", value: 10 },
      ],
      caption: "Zoo tickets, on an axis whose steps are worth 5 each. Read each bar's top against the axis NUMBERS — Child 35, Adult 20 — before subtracting; counting grid lines would undercount by 5s.",
    },
    hints: [
      "What is one step on this axis worth?",
      "Read the top of the Child bar and the top of the Adult bar against the axis numbers - write both values down before subtracting.",
      "Subtract the Adult value from the Child value, using the two readings you wrote down in rung 2 - double-check each reading against the axis labels before you subtract.",
    ],
    wrongFeedback:
      "You counted grid steps instead of reading values. Each step on this axis is worth 5 tickets. Read the top of each bar against the axis numbers first: Child 35, Adult 20 - then subtract.",
  },
  {
    n: 6, type: "mc",
    question: "You want to show how many students chose each of four pizza toppings, so the most popular topping is easy to see. Which is a good choice?",
    choices: ["A bar graph of the frequencies", "A list of the students' names", "A stem-and-leaf plot of the students' ages", "The raw survey answers, in the order students gave them"], answer: "A bar graph of the frequencies",
    hints: [
      "What must the picture show for the most popular topping to be \"easy to see\"?",
      "Cross out any choice that does not organize answers into categories with frequencies.",
      "The remaining choice shows one bar per topping with the frequency as its height - the tallest bar is the most popular topping.",
    ],
    wrongFeedback:
      "The goal is to compare frequencies and spot the highest one. A bar graph shows each category's frequency as a bar height. Names and raw answers are not organized into categories, and ages are a different data set entirely.",
  },
  {
    n: 7, type: "short",
    question: "The same survey is drawn two ways. Bar graph: the Apple bar rises to 6, the Banana bar rises to 9, the Grapes bar rises to 4. Dot plot: 6 dots above Apple, 9 dots above Banana, 4 dots above Grapes. (a) Do the two pictures show the same frequencies? (b) What is the mode?",
    answer: "(a) Yes (b) Banana", accept: ["(a) Yes - both show 6, 9, 4 (b) Banana", "Yes; Banana"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 10],
      axisLabels: { y: "students" },
      bars: [
        { label: "Apple", value: 6 },
        { label: "Banana", value: 9 },
        { label: "Grapes", value: 4 },
      ],
      caption: "The bar-graph half of the survey: Apple 6, Banana 9, Grapes 4. The dot plot in the question must match these heights category by category — and the tallest bar names the mode.",
    },
    hints: [
      "How can you test whether two pictures agree?",
      "Pair up the categories one at a time: Apple with Apple, Banana with Banana, Grapes with Grapes, comparing bar height to dot count.",
      "If every pair matches, the pictures agree; the mode is the category whose shared value is the highest of the three.",
    ],
    wrongFeedback:
      "For (a): compare category by category: Apple 6 and 6, Banana 9 and 9, Grapes 4 and 4. Two pictures of one table must agree - and these do.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A bar graph's frequency axis is labelled 0, 2, 4, 6, 8 (steps of 2). The bar for Tag ends at the line labelled 6. Omar says, \"Tag's frequency is 3, because the bar goes up 3 grid lines.\" Find Omar's mistake and state Tag's correct frequency.",
    answer: "6", accept: ["Tag's frequency is 6 - Omar counted grid lines instead of reading the axis value; each step is worth 2", "6 (Omar counted grid lines)"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 8], yStep: 2,
      axisLabels: { y: "students" },
      bars: [
        { label: "Tag", value: 6 },
      ],
      caption: "Tag's bar ends at the axis line LABELLED 6, on an axis counting by 2s. Omar counted 3 grid lines — but a frequency is read from the label at the bar's top, not from a count of lines.",
    },
    hints: [
      "What does Omar's method assume about every grid line?",
      "Look at the axis labels beside the bar: the lines are labelled 0, 2, 4, 6, 8 - so one line higher means how many more?",
      "Omar multiplied nothing; he just counted lines. Read the label at the height where Tag's bar ends - that label, not the line count, is the frequency.",
    ],
    wrongFeedback:
      "A grid line is not worth 1 on every graph - the axis labels say what each step is worth. Follow the top of the bar across to the axis and read the number printed there.",
  },
  {
    n: 9, type: "short",
    question: "A dot plot shows library visits by day: Monday 4 dots, Tuesday 6 dots, Wednesday 6 dots, Thursday 3 dots, Friday 9 dots. The librarian says, \"Friday is our busiest day.\" Justify her claim using the frequencies and the mode.",
    answer: "Friday", accept: ["Friday is the mode - it has the highest frequency, 9 visits, more than any other day, so Friday is the busiest day"],
    hints: [
      "What evidence would prove one day is the busiest?",
      "Count the dots above each day and write the five frequencies; find the largest.",
      "Build your sentence: name the day, give its dot count as the frequency, and say that being the highest frequency makes it the mode.",
    ],
    wrongFeedback:
      "A justification needs the evidence: name Friday's frequency (count its dots: 9) and compare it with the other days. The highest frequency is what makes a category the mode.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Hobby table: Drawing 7, LEGO 10, Dance 5, Coding 8. (a) Describe the bar graph: how high does each bar rise? (b) Describe the dot plot: how many dots go above each label? (c) How many students are shown, and what is the mode?",
    answer: "(a) Bars rise to 7, 10, 5, 8 (b) 7, 10, 5, 8 dots (c) 30 students; mode LEGO", accept: ["Bars 7, 10, 5, 8; dots 7, 10, 5, 8; 30 students; LEGO"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 12],
      axisLabels: { y: "students" },
      bars: [
        { label: "Drawing", value: 7 },
        { label: "LEGO", value: 10 },
        { label: "Dance", value: 5 },
        { label: "Coding", value: 8 },
      ],
      caption: "Part (a)'s bar graph, built from the hobby table: the bars rise to 7, 10, 5, 8. Part (b)'s dot counts are these same four numbers — two pictures of one set of frequencies — and part (c)'s mode is the tallest bar.",
    },
    hints: [
      "Where do the bar heights in part (a) come from?",
      "The table's four frequencies are the heights AND the dot counts - the two pictures copy the same four numbers.",
      "Add the four numbers for the total; the category attached to the largest of them is the mode for part (c).",
    ],
    wrongFeedback:
      "The bar heights and the dot counts must be the same numbers as the table - they are two pictures of one set of frequencies. Copy the table's numbers into both, then check the total: 7 + 10 + 5 + 8 = 30.",
  },
];
