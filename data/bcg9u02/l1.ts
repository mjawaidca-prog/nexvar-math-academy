// Lesson BCG9U02 L1 - BC Grade 9 "statistics" (population vs sample, bias, ethics, sampling methods)
// Definition taught = definition graded: every assessed term is defined in VOCAB or the worked example, in the same words the keys use.
import type { PracticeItem } from "../u04";
import type { BCG9U02LessonData } from "./index";

export const BCG9U02L1_GOAL =
  "I can tell a population from a sample, choose a fair sampling method, and spot bias and unethical survey practices.";

export const BCG9U02L1_VOCAB = [
  { term: "Population", def: "the whole group you want information about. In a survey of a school's 600 students, the population is all 600 students." },
  { term: "Sample", def: "the part of the population that is actually studied. Surveying 60 of the 600 students means the sample is those 60 students." },
  { term: "Bias", def: "a systematic favouring of some members or answers over others, which makes a sample's results unrepresentative of the population." },
  { term: "Random sample", def: "a sample in which every member of the population has an equal chance of being chosen." },
];

export const BCG9U02L1_TEACHING: BCG9U02LessonData["teaching"] = {
  workedExample:
    "A principal wants to know whether the 600 students in her school get enough sleep. Asking all 600 is a CENSUS — studying the whole population. Instead she studies a SAMPLE of 60. How she picks the 60 decides whether the results can be trusted. (1) RANDOM sample: 60 names drawn by lot from the full list of 600 — every student has an equal chance, so the sample can represent the population. (2) SYSTEMATIC sample: every 10th name on the list (600 / 60 = every 10th) — also fair when the list is in no special order. (3) CONVENIENCE sample: asking the first 60 students she meets — easy, but biased: early arrivals may sleep differently from everyone else. (4) VOLUNTARY RESPONSE sample: posting a link and letting students choose to answer — biased: students with strong feelings answer, most do not. Ethics matter too: honest, neutral questions (not leading ones), answers kept private, and results reported fully — never throwing away answers you dislike.",
  selfExplanation: {
    prompt: "Why can a random sample of 60 speak for all 600 students, but 60 volunteers cannot?",
    choices: [
      "Because 60 is more than 10% of 600",
      "Because in a random sample every student had an equal chance, so the sample mirrors the population; volunteers are self-chosen and unrepresentative",
      "Because volunteers usually answer faster",
    ],
    answer: "Because in a random sample every student had an equal chance, so the sample mirrors the population; volunteers are self-chosen and unrepresentative",
  },
  paired: "A town of 50,000 wants opinions on library hours and surveys 500 residents chosen by lot. Population? Sample? Method? -> Population: all 50,000 residents. Sample: the 500 surveyed. Method: random sample.",
  faded: "\"Asking every member of the population is called a ___; asking only students in the chess club about school sports is a ___ sample.\" -> census; convenience",
};

export const BCG9U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A school wants to know about the lunch habits of ALL 800 of its students. In this study, the 800 students are the:",
    choices: ["Sample", "Population", "Census", "Bias"], answer: "Population",
    hints: [
      "The population is the WHOLE group you want information about.",
      "Nothing has been chosen or asked yet — this is the entire group of interest.",
      "All 800 students = the population.",
    ],
    wrongFeedback: "The population is the whole group you want information about — all 800 students. A sample would be a smaller part actually surveyed.",
  },
  {
    n: 2, type: "mc",
    question: "The school then surveys 60 of the 800 students. Those 60 students are the:",
    choices: ["Population", "Census", "Sample", "Random sample"], answer: "Sample",
    hints: [
      "A sample is the part of the population that is actually studied.",
      "60 is a part of the 800, not the whole group.",
      "The 60 students actually studied are the sample.",
    ],
    wrongFeedback: "The part actually studied is the sample. The population stays all 800 students; the 60 surveyed are the sample.",
  },
  {
    n: 3, type: "short",
    question: "A researcher lists all 900 members of a club and surveys every 15th name on the list. What is this sampling method called?",
    answer: "A systematic sample", accept: ["systematic", "systematic sample", "systematic sampling"],
    hints: [
      "Choosing names at a fixed interval (every 15th) has its own name.",
      "It is not random-by-lot and not convenience — the interval is the clue.",
      "Every 15th name = a systematic sample.",
    ],
    wrongFeedback: "Choosing at a fixed interval — every 15th name — is a systematic sample, as defined in the lesson.",
  },
  {
    n: 4, type: "mc",
    question: "A student asks only her friends whether the school dance was fun, then reports the result for the whole school. The problem with her sample is that it is a:",
    choices: ["Random sample", "Systematic sample", "Census", "Convenience sample"], answer: "Convenience sample",
    hints: [
      "She chose the people easiest to reach — her friends.",
      "Friends are chosen for convenience, and they do not represent the whole school.",
      "Asking people who are easy to reach = a convenience sample.",
    ],
    wrongFeedback: "Asking only people who are easy to reach (her friends) is a convenience sample — it is biased because friends do not represent the whole school.",
  },
  {
    n: 5, type: "mc",
    question: "Which of these sampling methods is NOT biased?",
    choices: ["Surveying only fans at a concert about how good the band is", "Posting an online poll that anyone may choose to answer", "Choosing names randomly from the full membership list", "Asking only morning gym members about evening class times"], answer: "Choosing names randomly from the full membership list",
    hints: [
      "Look for the method where every member has an equal chance.",
      "Fans, volunteers, and one time-of-day group all favour some members over others.",
      "Random choice from the full list gives everyone an equal chance.",
    ],
    wrongFeedback: "Fans at a concert, voluntary online voters, and morning-only members all systematically favour part of the population. Only random choice from the full list is unbiased.",
  },
  {
    n: 6, type: "short",
    question: "A survey asks: \"Don't you agree the new park is a great idea?\" What is wrong with this question? Name the problem.",
    answer: "It is a leading question", accept: ["leading question", "it is leading", "the question is biased/leading"],
    hints: [
      "Look at the wording: does it push the reader toward one answer?",
      "\"Don't you agree\" suggests the answer the survey wants.",
      "A question worded to push one answer is a leading question.",
    ],
    wrongFeedback: "The wording pushes respondents toward agreeing — that is a leading question, an ethical problem because it builds bias into the answers.",
  },
  {
    n: 7, type: "mc",
    question: "Which practice is ethical in survey research?",
    choices: ["Sharing respondents' names without their permission", "Worded questions that push one answer", "Throwing away answers you dislike", "Telling participants what the survey is for and keeping their answers private"], answer: "Telling participants what the survey is for and keeping their answers private",
    hints: [
      "Ethics means honesty and respect for participants.",
      "Three choices deceive participants or misuse their answers.",
      "Explaining the purpose and protecting privacy is the ethical practice.",
    ],
    wrongFeedback: "Ethical surveying is honest and protects people: explain the purpose, keep answers private, report everything. Publishing names, leading questions, and deleting answers are all unethical.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A radio host asks listeners to phone in about firing the team's coach. 90% of callers say yes, and the host announces: \"90% of all fans want the coach fired.\" Find the flaw in the host's conclusion.",
    answer: "The callers are a voluntary response sample, not a representative sample of all fans", accept: ["voluntary response sample", "It is a voluntary (self-chosen) sample - fans with strong feelings call in, so it does not represent all fans"],
    hints: [
      "Who chose the sample — the host, or the respondents themselves?",
      "People who phone in are self-chosen, and strong opinions phone in most.",
      "A self-chosen group is a voluntary response sample; it cannot speak for all fans.",
    ],
    wrongFeedback: "The callers chose themselves — a voluntary response sample. Fans with the strongest feelings dominate it, so its 90% cannot be claimed for all fans.",
  },
  {
    n: 9, type: "short",
    question: "A town of 50,000 people wants to know opinions about library hours. Is a census or a sample the practical choice? Name it.",
    answer: "A sample", accept: ["sample", "sampling"],
    hints: [
      "A census means asking all 50,000 people.",
      "Which method is actually possible to carry out well here?",
      "Surveying a sample of the 50,000 is the practical choice.",
    ],
    wrongFeedback: "Asking all 50,000 residents (a census) is impractical; a properly chosen sample gives the information at a workable size.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A principal surveys 40 students chosen by lot from all 600 students in the school. (a) What is the population? (b) Is the sample a random sample? Answer yes or no.",
    answer: "(a) All 600 students in the school (b) Yes", accept: ["600 students; yes", "(a) all 600 students (b) yes"],
    hints: [
      "For (a): the population is the whole group of interest, not the group surveyed. For (b): chosen by lot means equal chance.",
      "(a) The surveyed 40 are the sample — so the population is bigger. (b) By lot = equal chance for everyone.",
      "(a) All 600 students. (b) Yes — chosen by lot is random.",
    ],
    wrongFeedback: "Part (a): the population is the whole group you want information about — all 600 students (the 40 are the sample). Part (b): yes — choosing by lot gives every student an equal chance, which is exactly a random sample.",
  },
];
