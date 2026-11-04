// Lesson G4U12 L1 - transcribed from curriculum/content/G4U12-statistics-scale.md
import type { PracticeItem } from "../u04";

export const G4U12L1_GOAL =
  "I can run a whole data investigation in four steps - ask a statistical question, collect the data, represent it in a graph, and interpret what the graph tells us - and I can read a one-to-one pictograph where each symbol stands for exactly one.";

export const G4U12L1_VOCAB = [
  { term: "Statistical question", def: "a question that is answered by collecting data from many people or things, like \"Which fruit do students like best?\" It does not have just one person's answer." },
  { term: "Data", def: "the information we collect: the answers, counts and measurements." },
  { term: "Represent", def: "to show the data in a graph so other people can see it." },
  { term: "Interpret", def: "to read a graph and say what it tells us: what is most, what is least, and what we might decide." },
];

export const G4U12L1_TEACHING = {
  workedExample:
    "A Grade 4 class runs a full investigation. Step 1 - QUESTION: \"Which recess activity do Grade 4 students choose most?\" Step 2 - COLLECT: every student picks one activity. The counts are: Tag 12, Swings 8, Soccer 10, Reading 6. Step 3 - REPRESENT: a pictograph is drawn with one star symbol for each student (one-to-one). The Tag row has 12 stars, Swings 8 stars, Soccer 10 stars, Reading 6 stars. Beside the graph is the key: \"Each star = 1 student.\" Step 4 - INTERPRET: Tag is chosen most (12 students). Reading is chosen least (6 students). In all, 12 + 8 + 10 + 6 = 36 students answered. Say it plainly: the four steps always march in the same order, and each step needs the one before it. No question -> you don't know what to collect. No collecting -> nothing to draw. No graph -> the story stays hidden in a pile of counts.",
  selfExplanation: {
    prompt: "Why does the investigation start with a question instead of with collecting?",
    choices: [
      "The question decides what data to collect - without it, you might collect the wrong information",
      "Questions are always easy, so we do them first",
    ],
    answer: "The question decides what data to collect - without it, you might collect the wrong information",
  },
  paired: "Here is a new investigation: \"Which drink do students choose at lunch?\" Counts: Milk 14, Juice 9, Water 11. Which step of the process are these counts? -> Step 2, collect - they are the data gathered by asking",
  faded:
    "\"The four steps in order are: 1 question, 2 collect, 3 ___, 4 ___. The step where we SAY what the graph tells us is step ___.\" -> represent; interpret; 4",
};

export const G4U12L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A class wanted to find out which fruit students like best for snack. Write the statistical question they asked.",
    answer: "Which fruit do students like best for snack?", accept: ["\"Which fruit do students like best for snack?\""],
    hints: [
      "Who was asked - one student, or the whole class? Statistical questions are about groups.",
      "Look at Chunk B's first line: the class's question is written above its data table.",
      "Copy the shape of that question: it begins \"Which fruit do students...\"",
    ],
    wrongFeedback:
      "A statistical question is asked of a GROUP and answered by collecting data. \"What is Maya's favourite fruit?\" asks one person, so it is not statistical.",
  },
  {
    n: 2, type: "short",
    question: "Fruit pictograph (key: each symbol = 1 student). Data table: Apples 9, Bananas 6, Grapes 5, Oranges 4. How many students chose apples?",
    answer: "9 students", accept: ["9"],
    hints: [
      "Which row of the pictograph is the apples row, and what does the key say each symbol means?",
      "Count the symbols in the apples row of the graph, or find \"Apples\" in the data table.",
      "The row has 9 symbols and each symbol is 1 student, so the count is 9 x 1.",
    ],
    wrongFeedback:
      "Read the Apples row: in a one-to-one pictograph, count the symbols - or check the data table, where symbols and students are the same number.",
  },
  {
    n: 3, type: "mc",
    question: "In the fruit pictograph, each symbol stands for how many students?",
    choices: ["2 students", "1 student", "5 students", "10 students"], answer: "1 student",
    hints: [
      "Where on a pictograph does it tell you what a symbol means?",
      "Find the key written beside the fruit pictograph.",
      "The key for this graph says each symbol = 1 - choose the option that matches 1.",
    ],
    wrongFeedback:
      "Read the KEY beside the graph before counting anything. This lesson's key says one symbol is one student.",
  },
  {
    n: 4, type: "short",
    question: "Fruit pictograph (key: each symbol = 1 student). Data table: Apples 9, Bananas 6, Grapes 5, Oranges 4. How many more students chose apples than oranges?",
    answer: "5 more students", accept: ["5", "5 students"],
    hints: [
      "\"How many more\" asks for a difference - which two rows do you need?",
      "Apples: 9 (longest row). Oranges: 4 (shortest row).",
      "Subtract the smaller count from the larger: 9 - 4.",
    ],
    wrongFeedback:
      "Find both counts first (apples from the longest row, oranges from the shortest), then subtract. Comparing means subtracting the two counts.",
  },
  {
    n: 5, type: "short",
    question: "Fruit pictograph (key: each symbol = 1 student). Data table: Apples 9, Bananas 6, Grapes 5, Oranges 4. How many students were surveyed about fruit in all?",
    answer: "24 students", accept: ["24"],
    hints: [
      "\"In all\" signals which operation on the four row counts?",
      "Line up the data table's counts: 9, 6, 5, 4.",
      "Add them in pairs: 9 + 6 = 15 and 5 + 4 = 9, then add the two pair totals.",
    ],
    wrongFeedback:
      "\"In all\" means add every row: apples + bananas + grapes + oranges. The total should match the size of the group that answered.",
  },
  {
    n: 6, type: "short",
    question: "In the statistical process, which step comes right after collecting the data?",
    answer: "Represent (make the graph)", accept: ["Represent", "Make the graph"],
    hints: [
      "Say the four steps in order out loud - where does \"collect\" sit?",
      "The worked example numbered the steps: 1 question, 2 collect, 3 represent, 4 interpret.",
      "The step in position 3, right after collecting, is the step where the graph is made.",
    ],
    wrongFeedback:
      "March the steps in order: question, collect, represent, interpret. The graph is built from the data, so representing follows collecting.",
  },
  {
    n: 7, type: "mc",
    question: "Which of these is a statistical question?",
    choices: ["What is Noah's favourite colour?", "What is the favourite colour of the students in our class?", "How old is the teacher?", "What colour is this pencil?"], answer: "What is the favourite colour of the students in our class?",
    hints: [
      "For each option ask: would I need to collect data from many people to answer this?",
      "A, C and D are each answered by looking at one person or one thing. Only one option surveys a whole class.",
      "The statistical question is the one about the favourite colour of the students (plural) in the class.",
    ],
    wrongFeedback:
      "A statistical question needs answers from MANY people, with answers that can vary. Options A, C and D each have a single fact as the answer.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Priya wants to study favourite sports. She starts collecting data right away and says, \"The question step doesn't matter - data is data.\" Explain Priya's mistake.",
    answer: "The question decides what to collect and what the data means", accept: ["Without a question first, Priya does not know what to ask or collect - she might record games played, or teams watched, instead of favourite sports - and at the end she cannot interpret her data, because there is no question for it to answer. The question decides what to collect and what the results mean."],
    hints: [
      "Imagine Priya finishes collecting and stares at her counts. What can she say they MEAN if she never chose a question?",
      "Her counts might mix different things - sports played, sports watched, sports liked - because nothing told her what to record.",
      "The missing question was supposed to do two jobs: decide what to collect, and give the finished data something to answer.",
    ],
    wrongFeedback:
      "Think about what could go wrong at the END: if no question was asked at the start, what can Priya actually conclude from a pile of counts?",
  },
  {
    n: 9, type: "short",
    question: "Fruit pictograph (key: each symbol = 1 student). Data table: Apples 9, Bananas 6, Grapes 5, Oranges 4. The teacher will buy snack fruit for the class, using the fruit pictograph. Which two fruits should she buy the most of, and why?",
    answer: "Apples and bananas", accept: ["Apples and bananas - they have the two longest rows (9 and 6 students), so the most students chose them."],
    hints: [
      "This is the interpret step: the graph must drive a decision. Which rows matter for buying?",
      "The teacher buys for the whole class, so she follows the longest rows in the pictograph.",
      "The longest row is apples (9) and the next longest is bananas (6) - those are the two to buy most.",
    ],
    wrongFeedback:
      "Interpreting means using the graph to decide. Look for the two rows with the highest counts, not the two you like best.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) The four steps of an investigation got scrambled: interpret, question, represent, collect. Write them in the correct order. (b) A survey asks 22 students how they get to school. Counts: Bus 10, Walk 7, Car 5. Interpret the data: what does it tell us?",
    answer: "(a) Question -> collect -> represent -> interpret (b) Most students take the bus (10); the fewest come by car (5); walking (7) sits in between", accept: ["(a) Question, collect, represent, interpret. (b) Most students take the bus (10); the fewest come by car (5); walking (7) sits in between. (Check: 10 + 7 + 5 = 22.)"],
    hints: [
      "For (a): which step can nothing else start without? For (b): what three things does a good interpretation name?",
      "(a) Question first, interpret last; collect and represent fill the middle in the order data-then-graph. (b) Most = bus (10), least = car (5), and walk (7) between them.",
      "(a) Write the chain with arrows. (b) Check your interpretation by adding the counts: 10 + 7 + 5 should equal the 22 students surveyed.",
    ],
    wrongFeedback:
      "(a) The question must exist before anything is collected, and interpreting can only happen once a graph exists. (b) \"Interpret\" means naming the most, the least, and anything in between - using the counts, not just repeating them.",
  },
];
