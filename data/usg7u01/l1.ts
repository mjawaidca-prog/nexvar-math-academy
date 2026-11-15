// Lesson USG7U01 L1 - CCSS 7.SP.A.1 (populations, samples, representative samples)
// Definition taught = definition graded: every assessed term is defined in VOCAB
// or the worked example, in the same words the keys use.
import type { PracticeItem } from "../u04";
import type { USG7U01LessonData } from "./index";

export const USG7U01L1_GOAL =
  "I can tell a population from a sample, name common sampling methods, and judge whether a sample is representative - knowing a claim about a population is trustworthy only when the sample represents it.";

export const USG7U01L1_VOCAB = [
  { term: "Population", def: "the whole group you want information about. In a study of a school's 900 students, the population is all 900 students." },
  { term: "Sample", def: "the part of the population that is actually studied. Surveying 90 of the 900 students means the sample is those 90 students." },
  { term: "Representative sample", def: "a sample that mirrors the population, so conclusions from the sample can be trusted for the whole group." },
  { term: "Random sample", def: "a sample in which every member of the population has an equal chance of being chosen. Random sampling tends to produce representative samples." },
];

export const USG7U01L1_TEACHING: USG7U01LessonData["teaching"] = {
  workedExample:
    "A school has 900 students, and the principal wants to know the most popular after-school activity. Asking all 900 students is a CENSUS - studying the whole population. Instead she studies a SAMPLE of 90. HOW the 90 are picked decides whether the results can be trusted. (1) RANDOM sample: 90 names drawn by lot from the full list of 900 - every student has an equal chance, so the sample tends to mirror the population: it is representative. (2) Surveying 90 members of the soccer teams: NOT representative - soccer players will name soccer far more often than the whole school would. (3) Asking the first 90 students who walk in: a CONVENIENCE sample - easy to get, but early arrivals are not like everyone else. (4) Posting a link and letting students choose to answer: a VOLUNTARY RESPONSE sample - students with strong opinions answer, most do not. Rule: a generalization about a population is valid only if the sample is representative of that population.",
  selfExplanation: {
    prompt: "Why does drawing names by lot tend to give a representative sample?",
    choices: [
      "Because 90 is exactly 10% of 900",
      "Every student had an equal chance of being chosen, so the sample tends to mirror the whole school",
      "Because a lottery is the method most professional polling companies use when they survey adults about elections",
    ],
    answer: "Every student had an equal chance of being chosen, so the sample tends to mirror the whole school",
  },
  paired:
    "A town wants residents' views on a new park. Which sample is representative: (a) 200 residents chosen by lot from the town list, or (b) 200 people already playing in the park? Why? -> (a). Sample (b) over-represents park users, who already like the park.",
  faded:
    "\"Asking every member of the population is called a ___; a sample that mirrors the population is called ___.\" -> census; representative",
};

export const USG7U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "A city wants to know how ALL 40,000 of its households recycle. In this study, the 40,000 households are the:",
    choices: ["Sample", "Population", "Census", "Bias"], answer: "Population",
    hints: [
      "The population is the WHOLE group you want information about.",
      "Nothing has been chosen or asked yet - this is the entire group of interest.",
      "All 40,000 households = the population.",
    ],
    wrongFeedback: "The population is the whole group you want information about - all 40,000 households. A sample would be a smaller part actually surveyed.",
  },
  {
    n: 2, type: "mc",
    question: "Inspectors check 30 light bulbs from a day's production of 12,000 bulbs to estimate quality. The 30 bulbs are the:",
    choices: ["Population", "Census", "Sample", "Random sample"], answer: "Sample",
    hints: [
      "A sample is the part of the population that is actually studied.",
      "30 is a part of the 12,000, not the whole production run.",
      "The 30 bulbs actually checked are the sample.",
    ],
    wrongFeedback: "The part actually studied is the sample. The population is all 12,000 bulbs made that day; the 30 checked are the sample. (Nothing says they were chosen at random, so 'random sample' claims too much.)",
  },
  {
    n: 3, type: "short",
    question: "A researcher wants to know the average height of all 500 students in a school. She measures 50 students whose names were drawn by lot. How many students are in the population?",
    answer: "500", accept: ["500 students", "all 500"],
    hints: [
      "The population is the whole group the researcher wants information about.",
      "She wants the average for ALL students in the school, not just the ones measured.",
      "The whole group is every student in the school.",
    ],
    wrongFeedback: "The population is all 500 students - the group she wants to describe. The 50 measured students are the sample.",
  },
  {
    n: 4, type: "short",
    question: "A researcher lists all 900 members of a club and surveys every 20th name on the list. What is this sampling method called?",
    answer: "A systematic sample", accept: ["systematic", "systematic sample", "systematic sampling"],
    hints: [
      "Choosing names at a fixed interval (every 20th) has its own name.",
      "It is not random - the picks follow a regular pattern or system.",
      "A fixed-interval pick from a list is a systematic sample.",
    ],
    wrongFeedback: "Picking every 20th name follows a fixed interval, which is a systematic sample. In a random sample, names would be drawn by lot with no fixed pattern.",
  },
  {
    n: 5, type: "short",
    question: "A gym surveys 40 members who arrive before 6 a.m. to decide the best workout time for all 2,000 members. Is this sample representative of all members? Answer yes or no.",
    answer: "No", accept: ["no", "not representative"],
    hints: [
      "Ask whether early-morning members are like ALL members.",
      "People who arrive before 6 a.m. already prefer early workouts.",
      "A sample made only of early arrivals cannot speak for members who come at other times.",
    ],
    wrongFeedback: "No. Members who arrive before 6 a.m. are exactly the people who like early workouts, so the sample favors early times and does not represent all 2,000 members.",
  },
  {
    n: 6, type: "mc",
    question: "A radio host asks listeners to call in and vote for the best song, then announces the winner as 'the favorite of all 50,000 listeners.' Why can this claim not be trusted?",
    choices: [
      "The callers chose themselves, so the sample is not representative of all listeners",
      "The station has too many listeners",
      "Songs cannot be voted on by phone",
      "The host should have asked more questions",
    ],
    answer: "The callers chose themselves, so the sample is not representative of all listeners",
    hints: [
      "Think about WHO ends up in this sample.",
      "Only listeners who bother to call are counted - a voluntary response sample.",
      "Self-chosen callers are not a mirror of all 50,000 listeners.",
    ],
    wrongFeedback: "Call-in voters are a voluntary response sample: they chose themselves, and people with strong feelings call far more than others. The sample does not represent all 50,000 listeners, so the claim cannot be trusted.",
  },
  {
    n: 7, type: "short",
    question: "A principal puts all 750 student names in a box and draws 75 without looking. What sampling method is this?",
    answer: "A random sample", accept: ["random", "random sample", "random sampling"],
    hints: [
      "Every name in the box has the same chance of being drawn.",
      "Equal chance for every member of the population is the key idea.",
      "Drawing by lot without looking gives a random sample.",
    ],
    wrongFeedback: "Drawing names by lot gives every student an equal chance, which is a random sample - the method that tends to produce representative samples.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo surveys the 25 members of the school chess team and reports: \"60% of our school's 1,000 students play chess.\" Find Leo's mistake: (a) How many students does Leo's claim say play chess? (b) Is his sample representative of the whole school? Answer yes or no.",
    answer: "(a) 600 (b) No",
    accept: ["600; no", "(a) 600. (b) no", "600 students; no"],
    hints: [
      "For (a): compute 60% of 1,000 students.",
      "For (b): ask who Leo surveyed, and whether they mirror the whole school.",
      "Every person in his sample is already a chess player, so it cannot represent all 1,000 students.",
    ],
    wrongFeedback:
      "Leo claims 60% of 1,000 = 600 students play chess. But his sample is only chess team members - students who play chess by definition. It is not representative of all 1,000 students, so the claim cannot be trusted.",
  },
  {
    n: 9, type: "short",
    question: "A factory makes 8,000 bottles a day. Quality control tests every 100th bottle off the line. How many bottles are tested in a day?",
    answer: "80", accept: ["80 bottles"],
    hints: [
      "Every 100th bottle means the day's production is divided into groups of 100.",
      "Compute 8,000 divided by 100.",
      "8,000 / 100 = ?",
    ],
    wrongFeedback: "Testing every 100th bottle means one test per 100 bottles: 8,000 / 100 = 80 bottles tested.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A sample must represent a population of 2,500 voters. Sample X: 250 names drawn by lot from the voter list. Sample Y: 250 people leaving a campaign rally for one candidate. Which sample can support a claim about ALL voters? (b) The other sample's problem is one word: bias or size?",
    answer: "(a) Sample X (b) bias", accept: ["X; bias", "sample X; bias", "(a) Sample X. (b) Bias - rally-goers already support one candidate, so Sample Y is not representative."],
    hints: [
      "For (a): which sample gives every voter an equal chance?",
      "For (b): rally-goers are not too few - they are one-sided.",
      "(a) The by-lot sample. (b) The rally sample's flaw is that it favors one side.",
    ],
    wrongFeedback:
      "(a) Sample X: names drawn by lot give every voter an equal chance, so it can represent all 2,500 voters. (b) Bias: people at one candidate's rally already support that candidate, so Sample Y is one-sided - its problem is bias, not size.",
  },
];
