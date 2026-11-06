// Lesson G3U13 L1 - transcribed from curriculum/content/G3U13-data-graphs.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G3U13L1_GOAL =
  "I can tell a statistical question from a question with just one answer, and I can make a prediction before data is collected, then check my prediction against the data.";

export const G3U13L1_VOCAB = [
  { term: "Statistical question", def: "a question that is answered by collecting data from many people or things. The answers can be different." },
  { term: "Data", def: "the information we collect: the answers and counts." },
  { term: "Predict", def: "to say what you think the answer will be BEFORE you collect the data." },
  { term: "Collect", def: "to gather the data by asking, counting, or measuring." },
];

export const G3U13L1_TEACHING = {
  workedExample:
    "A Grade 3 class wants to learn about pets. Step 1 - THE QUESTION: \"Which pet do students in our class like best?\" This is a statistical question: we answer it by collecting answers from MANY students, and the answers can be different. Step 2 - PREDICT: before collecting, Zara predicts, \"I think cats will be chosen most.\" A prediction is a smart guess made BEFORE the data comes in. Step 3 - NOT statistical: \"How many legs does a dog have?\" has one answer, and it never changes. Nobody needs to collect data to answer it. Say it plainly: statistical questions need data from many people or things. If a question has one answer that is always the same, it is not statistical.",
  selfExplanation: {
    prompt: "Why is \"Which pet do students like best?\" a statistical question?",
    choices: [
      "We must collect answers from many students, and their answers can be different",
      "It can be answered by asking one student",
    ],
    answer: "We must collect answers from many students, and their answers can be different",
  },
  paired:
    "Is this question statistical? \"What is the favourite colour of the students in our school?\" -> Yes - it is answered by collecting answers from many students, and the answers can differ",
  faded:
    "\"A question is statistical when we answer it by collecting data from ___ people or things, and the answers can be ___.\" -> many; different",
};

export const G3U13L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A class wants to find out which snack students like best. Which question should they ask?",
    choices: [
      "Which snack do students in our class like best?",
      "What is Sam's favourite snack?",
      "How many legs does a dog have?",
      "How old is Ben?",
    ],
    answer: "Which snack do students in our class like best?",
    hints: [
      "Will the class ask one student, or the whole group?",
      "Copy the shape of the question from Chunk A: \"Which pet do students in our class like best?\"",
      "Begin the same way: \"Which snack do students...\"",
    ],
    wrongFeedback:
      "A statistical question asks a GROUP and is answered by collecting answers. \"What is Sam's favourite snack?\" asks one person, so it is not statistical.",
  },
  {
    n: 2, type: "short",
    question: "Pet counts: Dogs 10, Cats 8, Fish 4, Birds 3. Using the pet counts, how many students chose dogs?",
    answer: "10", accept: ["10 students"],
    hints: [
      "Which row of the table holds the pet counts?",
      "Find the word \"Dogs\" and read the number under it.",
      "The number under Dogs is the count of students who chose dogs.",
    ],
    wrongFeedback: "Find \"Dogs\" in the data table. The number under it is the count.",
  },
  {
    n: 3, type: "mc",
    question: "Which of these is a statistical question?",
    choices: [
      "How old is Ben?",
      "Which game do students in our class like best?",
      "What is 5 + 3?",
      "What colour is Ana's hat?",
    ],
    answer: "Which game do students in our class like best?",
    hints: [
      "For each option ask: would I collect answers from many people?",
      "A, C and D are each answered by one person or one fact.",
      "The statistical question is the one about the whole class's favourite.",
    ],
    wrongFeedback:
      "A statistical question is answered by collecting answers from MANY people, and the answers can differ. A, C and D each have one answer that never changes.",
  },
  {
    n: 4, type: "short",
    question: "Pet counts: Dogs 10, Cats 8, Fish 4, Birds 3. Using the pet counts, how many more students chose dogs than birds?",
    answer: "7", accept: ["7 more students", "7 more"],
    hints: [
      "\"How many more\" - which two counts do you need, and what operation compares them?",
      "Dogs: 10. Birds: 3.",
      "Subtract the smaller count from the larger: 10 - 3.",
    ],
    wrongFeedback: "Find both counts first (dogs 10, birds 3), then subtract. \"How many more\" always means subtract.",
  },
  {
    n: 5, type: "short",
    question: "Pet counts: Dogs 10, Cats 8, Fish 4, Birds 3. Before collecting, Mia predicted cats would be chosen most. Was Mia's prediction right? Tell why.",
    answer: "No. Dogs got 10 students and cats got 8, so dogs were chosen most.",
    accept: ["No - dogs were chosen most (10), not cats (8)", "No. Dogs got 10 and cats got 8."],
    hints: [
      "Which two counts decide it: the predicted one and the biggest one?",
      "Cats: 8. Dogs: 10. A prediction is right only when its count is the biggest.",
      "Compare 8 and 10, then say whether \"cats most\" matches the data.",
    ],
    wrongFeedback:
      "Compare the prediction with the two counts that matter: the predicted one (cats, 8) and the biggest one (dogs, 10).",
  },
  {
    n: 6, type: "short",
    question: "Pet counts: Dogs 10, Cats 8, Fish 4, Birds 3. Using the pet counts, how many students answered in all?",
    answer: "25", accept: ["25 students"],
    hints: [
      "\"In all\" signals which operation on the four counts?",
      "Line up the counts: 10, 8, 4, 3.",
      "Add them in pairs: 10 + 8 = 18 and 4 + 3 = 7, then add the pair totals.",
    ],
    wrongFeedback: "\"In all\" means add every count in the table: dogs + cats + fish + birds.",
  },
  {
    n: 7, type: "mc",
    question: "Why is \"Which fruit do students like best?\" a statistical question?",
    choices: [
      "It has one answer that never changes",
      "We collect answers from many students, and the answers can be different",
      "It has only one right answer",
      "Only one student is asked",
    ],
    answer: "We collect answers from many students, and the answers can be different",
    hints: [
      "What is special about the ANSWERS to a statistical question?",
      "The answers come from many students and can all be different.",
      "Pick the option that talks about collecting answers from many students.",
    ],
    wrongFeedback:
      "The reason must be about collecting data from many people - not about the topic or the length of the question.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Leo says: \"'How many pages are in my book?' is a statistical question, because it is about numbers.\" What is Leo's mistake?",
    choices: ["It has one answer from one book - statistical questions need data from many", "There is no mistake - it is about numbers, so it is statistical", "It is statistical, but only for big books"], answer: "It has one answer from one book - statistical questions need data from many",
    hints: [
      "How many answers does Leo's question have? How many books does he need to check?",
      "One book, one answer. A statistical question needs data from many people or things.",
      "Leo's question is about one thing with one fixed answer - that is what makes it NOT statistical, even though it mentions a number.",
    ],
    wrongFeedback:
      "Ask: how many books would Leo need to look at to answer his question? How many answers are there? Statistical questions need many sources and can have different answers.",
  },
  {
    n: 9, type: "short",
    question: "Sam predicts more students will choose hockey than soccer. What must the class do next to check Sam's prediction?",
    answer: "Ask many students the question, count the answers for each sport, and compare the counts.",
    accept: ["Ask many students, count each sport, compare the counts", "Ask many students and count the answers", "Collect the data, then compare the counts"],
    hints: [
      "A prediction is a guess. What turns a guess into a checked answer?",
      "Real answers from many students, counted for each sport.",
      "The steps are: ask many students, count each sport's answers, compare the two counts.",
    ],
    wrongFeedback: "A prediction is checked with real data. Name the steps: ask, count, compare.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A class asked, \"Which colour do students like best?\" Counts: Red 9, Blue 12, Green 5, Yellow 4. (a) Which colour was chosen most? (b) Before collecting, Jo predicted green would be chosen most. Was Jo right?",
    answer: "(a) Blue, with 12 students. (b) No - green got only 5 students; blue was chosen most.",
    accept: ["(a) Blue (12) (b) No - green got 5", "Blue; No", "Blue, No", "Blue (12); No"],
    visual: {
      kind: "graph",
      xRange: [0, 0], yRange: [0, 14],
      bars: [
        { label: "Red", value: 9 },
        { label: "Blue", value: 12, tone: "a" },
        { label: "Green", value: 5 },
        { label: "Yellow", value: 4 },
      ],
      axisLabels: { y: "students" },
      caption: "The colour counts: the tallest bar is Blue, with 12 students. Jo predicted Green — Green has only 5.",
    },
    hints: [
      "For (a): compare 9, 12, 5 and 4 - which is biggest? For (b): what count did the prediction need to be biggest?",
      "(a) The biggest count is 12. (b) Green has 5, which is not the biggest.",
      "(a) Name the colour with 12. (b) Say \"no,\" and point to green's count versus the biggest count.",
    ],
    wrongFeedback:
      "(a) Compare all four counts and pick the biggest. (b) Check the prediction (green) against the biggest count - a prediction is right only if the data agrees with it.",
  },
];
