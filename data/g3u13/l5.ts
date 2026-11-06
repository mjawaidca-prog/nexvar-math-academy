// Lesson G3U13 L5 - transcribed from curriculum/content/G3U13-data-graphs.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U13L5_GOAL =
  "I can read the story a representation tells - what is most, what is least, and how groups compare - and use it to answer the statistical question that was asked. I can also examine representations of data made by First Nations, Métis, and Inuit peoples.";

export const G3U13L5_VOCAB = [
  { term: "Representation", def: "a way of showing data so others can read it: a dot plot, a bar graph, a table, or a record of pictures." },
  { term: "Interpret", def: "to read a representation and say what it tells: what is most, what is least, and what it means." },
  { term: "Winter count", def: "a record kept by some Plains First Nations peoples. One picture was drawn for each year, standing for the most important event of that year." },
];

export const G3U13L5_TEACHING = {
  workedExample:
    "A class asked: \"Which school-fair activity do students choose most?\" Their bar graph (axis counting by 1s) has bars stopping at: Face painting - 12; Games - 9; Crafts - 7; Snacks - 10. Step 1: Find the extremes. The tallest bar is Face painting (12) - chosen most. The shortest bar is Crafts (7) - chosen least. Step 2: Fill in the middle. Snacks (10) is second. Games (9) is third. Step 3: Count the whole story. In all, 12 + 9 + 7 + 10 = 38 students answered. Step 4: ANSWER THE QUESTION. The question asked which activity students choose most. The story answers it: face painting, chosen by 12 students. Say it plainly: a representation tells a story - most, least, and in between - and the story is finished only when it answers the question that started the investigation.",
  selfExplanation: {
    prompt: "Why is \"Face painting was chosen most\" a better ending than just listing all four counts?",
    choices: [
      "It answers the question the class actually asked, using the counts as proof",
      "It uses the biggest number in the graph",
    ],
    answer: "It answers the question the class actually asked, using the counts as proof",
  },
  paired:
    "Using the fair graph: which activity was chosen by exactly 9 students? -> Games",
  faded:
    "\"The story of a graph names what is ___, what is ___, and then answers the ___.\" -> most; least; question",
  visuals: {
    workedExample: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 14],
      bars: [
        { label: "Face painting", value: 12, tone: "a" },
        { label: "Games", value: 9 },
        { label: "Crafts", value: 7 },
        { label: "Snacks", value: 10 },
      ],
      axisLabels: { y: "students" },
      caption: "The story: Face painting was chosen most (12), Crafts least (7), with Snacks (10) and Games (9) in between — 38 students in all. The story answers the question: face painting.",
    } satisfies VisualSpec,
    paired: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 14],
      bars: [
        { label: "Face painting", value: 12, tone: "a" },
        { label: "Games", value: 9 },
        { label: "Crafts", value: 7 },
        { label: "Snacks", value: 10 },
      ],
      axisLabels: { y: "students" },
      caption: "Find the bar that stops exactly on 9 — its activity is the one chosen by exactly 9 students.",
    } satisfies VisualSpec,
  },
};

export const G3U13L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "The lunch bar graph (axis counting by 1s) has bars stopping at: Pizza 11, Soup 6, Salad 4, Pasta 9. On the lunch bar graph, which lunch was chosen most?",
    answer: "Pizza", accept: ["pizza"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 13],
      bars: [
        { label: "Pizza", value: 11, tone: "a" },
        { label: "Soup", value: 6 },
        { label: "Salad", value: 4 },
        { label: "Pasta", value: 9 },
      ],
      axisLabels: { y: "students" },
      caption: "\"Most\" is a height contest: compare the bar tops — 11, 6, 4, 9 — and name the lunch on the tallest bar.",
    },
    hints: [
      "\"Most\" is a height contest. Which bars are you comparing?",
      "The bar tops are 11, 6, 4, 9. The biggest count wins.",
      "Name the lunch whose bar reaches 11.",
    ],
    wrongFeedback: "\"Most\" means the tallest bar. Read the bar tops against the axis and compare the counts.",
  },
  {
    n: 2, type: "short",
    question: "The fair bar graph (axis counting by 1s) has bars stopping at: Face painting 12, Games 9, Crafts 7, Snacks 10. How many students chose crafts?",
    answer: "7", accept: ["7 students"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 14],
      bars: [
        { label: "Face painting", value: 12, tone: "a" },
        { label: "Games", value: 9 },
        { label: "Crafts", value: 7 },
        { label: "Snacks", value: 10 },
      ],
      axisLabels: { y: "students" },
      caption: "Crafts is the shortest bar on the graph. Travel from its top across to the axis label.",
    },
    hints: [
      "Which bar belongs to crafts?",
      "Crafts is the shortest bar on the graph.",
      "Its top touches the line labelled 7.",
    ],
    wrongFeedback: "Find the Crafts bar and travel from its top across to the axis label.",
  },
  {
    n: 3, type: "mc",
    question: "The fair bar graph (axis counting by 1s) has bars stopping at: Face painting 12, Games 9, Crafts 7, Snacks 10. Which sentence tells the story of the fair graph?",
    choices: [
      "Games were chosen most",
      "Face painting was chosen most, and crafts were chosen least",
      "Snacks were chosen least",
      "Every activity got the same number",
    ],
    answer: "Face painting was chosen most, and crafts were chosen least",
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 14],
      bars: [
        { label: "Face painting", value: 12, tone: "a" },
        { label: "Games", value: 9 },
        { label: "Crafts", value: 7 },
        { label: "Snacks", value: 10 },
      ],
      axisLabels: { y: "students" },
      caption: "Test each sentence against the counts: most is Face painting (12) and least is Crafts (7); Games (9) and Snacks (10) sit in between.",
    },
    hints: [
      "Test each sentence against the counts before choosing.",
      "Most = face painting (12); least = crafts (7). Games (9) and snacks (10) sit in between.",
      "Pick the sentence that names the right most AND the right least.",
    ],
    wrongFeedback:
      "Check each sentence against the counts: 12, 9, 7, 10. Only one sentence matches both the tallest and the shortest bar.",
  },
  {
    n: 4, type: "short",
    question: "The fair bar graph (axis counting by 1s) has bars stopping at: Face painting 12, Games 9, Crafts 7, Snacks 10. How many more students chose face painting than crafts?",
    answer: "5", accept: ["5 more students", "5 more"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 14],
      bars: [
        { label: "Face painting", value: 12, tone: "a" },
        { label: "Games", value: 9 },
        { label: "Crafts", value: 7 },
        { label: "Snacks", value: 10 },
      ],
      axisLabels: { y: "students" },
      caption: "The story's two extremes are compared here: Face painting 12, Crafts 7. Subtract.",
    },
    hints: [
      "The story's two extremes are compared here. What are their counts?",
      "Face painting: 12. Crafts: 7.",
      "Subtract: 12 - 7.",
    ],
    wrongFeedback: "The story compares the tallest (12) with the shortest (7). Subtract.",
  },
  {
    n: 5, type: "short",
    question: "The class asked: \"Which lunch do students choose most?\" A bar graph (axis counting by 1s) has bars stopping at: Pizza 11, Soup 6, Salad 4, Pasta 9. Answer the question using the graph.",
    answer: "Pizza - chosen by 11 students, more than any other lunch.",
    accept: ["Pizza (11 students)", "Pizza, chosen by 11 students"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 13],
      bars: [
        { label: "Pizza", value: 11, tone: "a" },
        { label: "Soup", value: 6 },
        { label: "Salad", value: 4 },
        { label: "Pasta", value: 9 },
      ],
      axisLabels: { y: "students" },
      caption: "The tallest bar answers any \"chosen most\" question. Name its lunch, and give its count as your proof.",
    },
    hints: [
      "The question asks for ONE activity. Where does the graph keep that answer?",
      "The tallest bar answers any \"chosen most\" question.",
      "Name the tallest bar's activity, and give its count as your proof.",
    ],
    wrongFeedback: "An answer must name the activity AND back it with its count from the graph.",
  },
  {
    n: 6, type: "short",
    question: "A winter count has one picture for each year. What does the picture for a year tell a reader?",
    answer: "The most important event of that year - what the community chose to remember about that year.",
    accept: ["The most important event of that year"],
    hints: [
      "Why did the keeper choose that picture for that year - was it the prettiest, or the most important?",
      "Each year's picture stands for the event the community most wanted to remember.",
      "Say it in one sentence: the picture tells the reader the year's most important ___.",
    ],
    wrongFeedback: "The picture is not random art. It stands for one chosen thing about its year.",
  },
  {
    n: 7, type: "mc",
    question: "Winter counts were kept by:",
    choices: [
      "School classes across Canada",
      "Some Plains First Nations peoples, who recorded each year with a picture",
      "Only teachers in schools",
      "One person, for one winter only",
    ],
    answer: "Some Plains First Nations peoples, who recorded each year with a picture",
    hints: [
      "Winter counts are old - older than computers and schools as we know them. Who lived on the Plains and kept them?",
      "They were kept by First Nations peoples of the Plains, one picture for each year.",
      "Choose the option that names those keepers and what they recorded.",
    ],
    wrongFeedback:
      "Winter counts are a real, old way of recording data: one picture per year, kept on the Plains for many generations.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "A class asks: \"Which recess activity do students like best?\" Dev builds a neat bar graph of the class's favourite colours. He says: \"My graph answers the question.\" What is Dev's mistake?",
    choices: ["His graph is about colours, so it cannot answer a question about recess activities", "Bar graphs cannot answer questions", "He should have used a dot plot instead"], answer: "His graph is about colours, so it cannot answer a question about recess activities",
    hints: [
      "Read the class's question slowly. What is it ABOUT? Now read Dev's graph title. What is IT about?",
      "Question: recess activities. Graph: favourite colours. Different topics - the data cannot cross over.",
      "Dev's mistake is a mismatch: his representation tells the story of colour data, so it cannot answer the recess question. He must collect and represent recess data.",
    ],
    wrongFeedback:
      "Hold the question in one hand and the graph in the other. Do they talk about the same thing? A graph tells the story of the data it was built from - nothing else.",
  },
  {
    n: 9, type: "short",
    question: "A dot plot shows goals scored by players: 0 goals - 3 dots, 1 goal - 5 dots, 2 goals - 2 dots. Tell the story: how many players scored no goals, and how many players are shown in all?",
    answer: "3 players scored no goals; 10 players in all", accept: ["3; 10", "3 players; 10 players"],
    visual: {
      kind: "dotPlot",
      min: 0, max: 2,
      stacks: [
        { value: 0, count: 3 },
        { value: 1, count: 5 },
        { value: 2, count: 2 },
      ],
      axisLabel: "Goals scored",
      caption: "The dot stacks: no goals is the stack above 0, with 3 players. \"In all\" adds every stack — each dot is one player.",
    },
    hints: [
      "Part 1 reads one stack; part 2 totals all stacks. Which stack means \"no goals\"?",
      "No goals = the stack above 0, with 3 dots. All players = 3 + 5 + 2 dots.",
      "Give both numbers, each tied to its stack or total.",
    ],
    wrongFeedback: "Read the stack above 0 for the first answer. For \"in all,\" add every stack - each dot is one player.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A teacher asks: \"How many books do students read each week?\" A dot plot shows: 1 book - 4 dots, 2 books - 6 dots, 3 books - 2 dots. (a) Tell the story: which number of books has the tallest stack, and how many students does it show? (b) How many students are shown in all?",
    answer: "(a) 2 books, with 6 students - the tallest stack. (b) 12 students.",
    accept: ["(a) 2 books (6 students) (b) 12", "2 books, 6 students; 12 students", "2 books; 12", "2 books (6); 12 students"],
    visual: {
      kind: "dotPlot",
      min: 1, max: 3,
      stacks: [
        { value: 1, count: 4 },
        { value: 2, count: 6 },
        { value: 3, count: 2 },
      ],
      axisLabel: "Books read each week",
      caption: "The dot stacks: the tallest stack is 6, above 2 books. \"In all\" totals the dots: 4 + 6 + 2 students.",
    },
    hints: [
      "For (a): compare the stack heights 4, 6, 2 - tallest wins. For (b): \"in all\" means add.",
      "(a) The tallest stack is 6 dots high, above the value 2 books. (b) The total is 4 + 6 + 2.",
      "(a) State the value and its student count. (b) Finish the addition.",
    ],
    wrongFeedback:
      "(a) Compare the stack heights: 4, 6, 2. The tallest stack's value and height are the story's main fact. (b) Total the dots: each dot is one student.",
  },
];
