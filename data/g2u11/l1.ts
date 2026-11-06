// Lesson G2U11 L1 - transcribed from curriculum/content/G2U11-data-graphs.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G2U11L1_GOAL =
  "I can tell a data question from a question with just one answer.";

export const G2U11L1_VOCAB = [
  { term: "Data", def: "information we collect, like answers and counts." },
  { term: "First-hand data", def: "data you collect yourself, by asking or counting." },
  { term: "Question", def: "what we ask to start collecting data." },
  { term: "Collect", def: "to gather data by asking people or counting things." },
];

export const G2U11L1_TEACHING = {
  workedExample:
    "Two questions: Question 1: \"Which fruit do you like best?\" Question 2: \"What colour is Ana's shirt?\" Step 1: Question 1 is answered by asking MANY people. The answers can be different - apple, banana, grapes. Step 2: Question 2 has just one answer. You can find it by looking. Step 3: Question 1 is a data question. Question 2 is not. Say it plainly: a data question is answered by collecting answers from many people, and the answers can be different.",
  selfExplanation: {
    prompt: "Why is \"Which fruit do you like best?\" a data question?",
    choices: [
      "Many people answer, and the answers can be different",
      "Only one person needs to answer it",
      "It can be answered by looking at one person",
    ],
    answer: "Many people answer, and the answers can be different",
  },
  paired: "Is \"How many pencils are in my desk?\" a class data question? -> No - it has one answer; you just count the pencils in one desk",
  faded:
    "\"A data question is answered by asking ___ people, and the answers can be ___.\" -> Many; different",
};

export const G2U11L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Mia asks her class: \"Which book do you like best?\" Is this a data question? Tell why in a few words.",
    answer: "Yes - many students answer, and the answers can be different",
    accept: ["Yes - many answers, and they can differ", "Yes"],
    hints: [
      "How many people would answer this question?",
      "Everyone in the class can answer, and they will not all say the same book.",
      "A question answered by many people, with answers that can differ, is a ___ question.",
    ],
    wrongFeedback:
      "A data question is answered by asking many people. One person's answer is not enough.",
  },
  {
    n: 2, type: "short",
    question: "Tom asks: \"What colour is my shirt?\" Is this a data question for the class?",
    answer: "No - it has just one answer (you can just look)",
    accept: ["No - one answer only", "No"],
    hints: [
      "How many answers does this question have?",
      "A shirt has one colour. You can find it by looking, without asking the class.",
      "A question with just one answer is ___ a data question. (Say yes or no, then why.)",
    ],
    wrongFeedback:
      "This question has only one answer, and nobody needs to be asked. A data question collects many answers.",
  },
  {
    n: 3, type: "mc",
    question: "Which question can be answered by asking everyone in class?",
    choices: ["How old is our teacher?", "Which pet do you like best?", "What day is today?"],
    answer: "Which pet do you like best?",
    hints: [
      "Which question asks each student for their own answer?",
      "Questions A and C each have one answer that is the same for everyone.",
      "Pick the question where answers can be different from student to student.",
    ],
    wrongFeedback:
      "Only one question asks each student for their own answer, and those answers can be different.",
  },
  {
    n: 4, type: "short",
    question: "Mia asked her class the fruit question herself. Did she collect first-hand data?",
    answer: "Yes",
    accept: ["Yes - she collected it herself"],
    hints: [
      "Who did the asking - Mia, or someone else?",
      "First-hand data is collected by the person herself.",
      "Mia asked and recorded it herself, so the answer is ___.",
    ],
    wrongFeedback:
      "First-hand data is data you collect yourself. Mia asked and recorded the answers herself.",
  },
  {
    n: 5, type: "short",
    question: "Sam asks his class about pets: dogs 7, cats 5, fish 3. How many students did Sam ask?",
    answer: "15 students", accept: ["15"],
    hints: [
      "What do the three counts add up to?",
      "Each student answered once, so add all the votes: 7, 5, and 3.",
      "Add in steps: 7 + 5 = 12, then 12 + 3 = ___.",
    ],
    wrongFeedback:
      "Add the counts: each student answered once, so the counts add up to the number asked.",
    visual: {
      kind: "array",
      layout: "grid",
      rowCounts: [7, 5, 3],
      rowLabels: ["dogs", "cats", "fish"],
      caption: "Sam's results: dogs 7, cats 5, fish 3. Add the rows: 7 + 5 + 3 = 15 students asked.",
    } satisfies VisualSpec,
  },
  {
    n: 6, type: "short",
    question: "Ana reads a book about her class's favourite games. Is the book's data first-hand data for Ana?",
    answer: "No",
    accept: ["No - Ana did not collect it herself"],
    hints: [
      "Who collected the data in the book - Ana, or someone else?",
      "First-hand means \"I collected it myself.\" Ana is only reading it.",
      "So for Ana, the book's data is ___ first-hand. (Answer with yes or no.)",
    ],
    wrongFeedback:
      "Ana did not collect the data herself. First-hand data is collected by the person who uses it.",
  },
  {
    n: 7, type: "mc",
    question: "Where do we collect first-hand data for a class question?",
    choices: ["From a book", "From people in our class", "From a poster"], answer: "From people in our class",
    hints: [
      "\"First-hand\" means asking and counting ourselves. Where are the people we ask?",
      "Our investigation is about our class, in our learning environment.",
      "The data comes from the people in our ___.",
    ],
    wrongFeedback:
      "First-hand data comes from questioning people in our own learning environment.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kai asks one friend about favourite snacks. He says: \"Now I know the class's favourite snack.\" What is Kai's mistake?",
    answer: "He asked only one person - class data needs answers from everyone (many people), not just one friend",
    accept: ["He asked only one person; class data needs everyone", "He asked only one person", "He only asked one person", "He asked one friend only", "One person is not the whole class"],
    hints: [
      "How many answers did Kai collect?",
      "One friend's answer tells about one person, not the class.",
      "Kai's mistake: he asked only ___ person. The class's favourite needs answers from ___.",
    ],
    wrongFeedback:
      "One answer tells about one person. To learn about the class, ask everyone and record all the answers.",
  },
  {
    n: 9, type: "short",
    question: "A class votes for a game: tag 6, ball 4, ropes 5. How many students voted?",
    answer: "15 students", accept: ["15"],
    hints: [
      "What do the vote counts add up to?",
      "Add all the votes: 6, 4, and 5.",
      "Add in steps: 6 + 4 = 10, then 10 + 5 = ___.",
    ],
    wrongFeedback:
      "Add all three counts: 6 + 4 + 5. Each student voted once.",
    visual: {
      kind: "array",
      layout: "grid",
      rowCounts: [6, 4, 5],
      rowLabels: ["tag", "ball", "ropes"],
      caption: "Votes: tag 6, ball 4, ropes 5 \u2014 15 students voted in all.",
    } satisfies VisualSpec,
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "Lena asks everyone in class: \"Which colour do you like best?\" Results: red 8, blue 6, green 4. (a) How many students did Lena ask? (b) Was her data first-hand?",
    answer: "(a) 18 students (b) Yes",
    accept: ["18 students; Yes", "18; yes", "18 students. Yes"],
    hints: [
      "Do (a) first: add the three counts.",
      "8 + 6 = 14, then 14 + 4 gives the number asked.",
      "For (b): Lena asked the class herself. Data you collect yourself is called ___-hand data.",
    ],
    wrongFeedback:
      "(a) Add: 8 + 6 + 4. (b) Lena asked the class herself, so the data is first-hand.",
    visual: {
      kind: "array",
      layout: "grid",
      rowCounts: [8, 6, 4],
      rowLabels: ["red", "blue", "green"],
      caption: "Lena's first-hand results: red 8, blue 6, green 4. She asked 8 + 6 + 4 = 18 students.",
    } satisfies VisualSpec,
  },
];
