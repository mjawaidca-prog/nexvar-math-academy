// Lesson G1U14 L1 - transcribed from curriculum/content/G1U14-data.md
// NOTE: source Q8 is an open-ended item ("Write a wondering our class can answer by
// asking and counting", criteria-based key). Per the OPEN-ITEM RULE it is converted
// below to MC: the correct choice is the source's canonical example wondering, and
// the distractors are the source's own non-examples (a "why" question; an
// uncountable thing) from the lesson's misconception notes. Position (Q8) and
// must-pass gate preserved. (Wave 2: the Q8 hint ladder was replaced with
// choice-focused hints per panel finding G1U14-L1-W1; Q8 distractor lengthened
// per G1U14-F3.)
import type { PracticeItem } from "../u04";

export const G1U14L1_GOAL =
  "I can ask a wondering that our class can answer.";

export const G1U14L1_VOCAB = [
  { term: "Wondering", def: "a question we want to answer, like \"How many kids have a pet?\"" },
  { term: "Question", def: "the words we ask to find something out." },
  { term: "Data", def: "the answers we gather. Data helps us answer our wondering." },
  { term: "Count", def: "to say numbers in order to find how many." },
];

export const G1U14L1_TEACHING = {
  workedExample:
    "Our teacher's wondering. Step 1: The wondering is: \"How many kids in our class have a pet?\" Step 2: It asks about OUR class. Every kid can answer it: yes or no. Step 3: We can count the answers. The count answers the wondering. Say it plainly: a good wondering asks something we can find out by asking and counting.",
  selfExplanation: {
    prompt: "Why is this a good wondering?",
    choices: [
      "Our class can answer it, and we can count.",
      "Every kid gives the same answer.",
      "It is about pets.",
    ],
    answer: "Our class can answer it, and we can count.",
  },
  paired: "Is this a good wondering for our class: \"How many kids like pizza?\" -> Yes. We can ask the class and count the answers.",
  faded:
    "\"A good wondering asks something we can ___.\" -> count",
};

export const G1U14L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Jae wonders: \"How many kids in our class like dogs?\" Can we answer it by asking our class? Yes or no.",
    answer: "Yes", accept: ["yes"],
    hints: [
      "Can every kid in class answer Jae's question?",
      "The rule: a good wondering can be answered by asking and counting.",
      "Kids can say if they like dogs, and we can count them - so the answer is the yes word.",
    ],
    wrongFeedback:
      "Every kid can answer, and we can count the answers. That makes it a good data wondering.",
  },
  {
    n: 2, type: "mc",
    question: "Sam wonders: \"Do more kids like cats or dogs?\" What can Sam do to find out?",
    choices: ["Ask the class and count the answers", "Guess which one wins", "Ask one friend"], answer: "Ask the class and count the answers",
    hints: [
      "How do we answer a wondering - by guessing, or by gathering data?",
      "Data means answers from people. Sam needs answers from the class.",
      "Sam should ask everyone, then do the counting step.",
    ],
    wrongFeedback:
      "Wonderings are answered with data. Sam must ask everyone and count how many say cats and how many say dogs.",
  },
  {
    n: 3, type: "mc",
    question: "Which wondering can our class answer?",
    choices: ["How many kids walk to school?", "How many stars are in the sky?", "How far away is the moon?"], answer: "How many kids walk to school?",
    hints: [
      "Which question is about kids we can actually ask?",
      "We cannot ask the stars or the moon, and nobody can count them.",
      "Only one question is about our own class's day.",
    ],
    wrongFeedback:
      "We can ask our class about walking to school and count. Nobody can count the stars or measure to the moon by asking.",
  },
  {
    n: 4, type: "short",
    question: "Ana wants to know our class's favourite fruit. Who should Ana ask?",
    answer: "Her classmates (the kids in our class)", accept: ["Her classmates", "her classmates", "The kids in our class", "the kids in our class", "Classmates", "classmates"],
    hints: [
      "The wondering is about \"our class's\" favourite fruit. Whose fruit is it?",
      "Data must come from the people the question is about.",
      "Ana should ask the kids she learns with every day.",
    ],
    wrongFeedback:
      "The wondering is about our class, so Ana asks the kids in our class.",
  },
  {
    n: 5, type: "short",
    question: "Ben wonders which game kids like best. What must Ben do first?",
    answer: "Ask his classmates the question", accept: ["ask his classmates the question", "Ask his classmates", "ask his classmates"],
    hints: [
      "What is the very first step in answering any wondering?",
      "Before counting, Ben needs answers. Answers come from asking.",
      "First Ben asks; the counting comes after.",
    ],
    wrongFeedback:
      "Data starts with asking. Ben asks the question first; then he can count the answers.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Sofia's wondering is: \"Why do dogs bark?\" She asks her class. What is the problem?",
    choices: ["We cannot count our class's answers to tell why dogs bark", "Dogs do not bark", "Her class is too small"], answer: "We cannot count our class's answers to tell why dogs bark",
    hints: [
      "What kind of question is \"Why do dogs bark?\" - a counting question, or a why question?",
      "Sofia can count her friends' guesses, but guesses are not data about why dogs bark.",
      "The problem is that her answers cannot be counted into an answer. Her wondering needs to ask something countable.",
    ],
    wrongFeedback:
      "Sofia's question is a \"why\" question. Kids can guess, but counting guesses is not data about why dogs bark.",
  },
  {
    n: 7, type: "mc",
    question: "Which question has answers we can count?",
    choices: ["What snack do you like best?", "Why is rain wet?", "How far is the sun?"], answer: "What snack do you like best?",
    hints: [
      "Which question could we ask our class today and count the answers?",
      "\"Why\" questions cannot be counted, and no one can measure the sun by asking.",
      "Only the snack question gives answers we can count.",
    ],
    wrongFeedback:
      "We can ask the class about snacks and count each answer. \"Why\" questions and far-away measures cannot be answered by counting class answers.",
  },
  {
    // OPEN-ITEM CONVERSION (see file header): source Q8 asks the student to write
    // their own wondering (criteria-based key). Converted to MC using the source's
    // canonical example as the correct choice; distractors from the source's
    // misconception notes. Gate and position preserved.
    n: 8, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "Which of these is a wondering our class can answer by asking and counting?",
    choices: ["How many kids in our class have a pet?", "Why do dogs bark at night?", "How many stars are in the sky?"], answer: "How many kids in our class have a pet?",
    hints: [
      "Read all three choices. Which ones can our class answer by asking and counting?",
      "\"Why do dogs bark?\" is a why question, and nobody can count the stars.",
      "Only one choice asks about our own class with answers we can count.",
    ],
    wrongFeedback:
      "A must-pass wondering names something about our class (or people we can ask) with answers we can count. Questions about why things happen, or things nobody can count, do not pass.",
  },
];
