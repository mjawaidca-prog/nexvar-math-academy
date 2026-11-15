// Lesson BCG1U01 L1 - BC G1 "likelihood of familiar life events"
import type { PracticeItem } from "../u04";
import type { BCG1U01LessonData } from "./index";

export const BCG1U01L1_GOAL =
  "I can use the words certain, impossible, always, sometimes and never to talk about everyday events, and I can say which of two events is more likely or less likely.";

export const BCG1U01L1_VOCAB = [
  { term: "Certain", def: "will definitely happen. The sun coming up tomorrow morning is certain." },
  { term: "Impossible", def: "can never happen. A fish riding a bicycle is impossible." },
  { term: "More likely", def: "has the better chance of happening. In a bag with 4 red marbles and 1 blue marble, picking red is more likely." },
  { term: "Less likely", def: "has the smaller chance of happening. In that same bag, picking blue is less likely." },
];

export const BCG1U01L1_TEACHING: BCG1U01LessonData["teaching"] = {
  workedExample:
    "Sort three everyday events. Event 1: \"The sun will come up tomorrow morning.\" This will definitely happen - it is CERTAIN. We can also say it ALWAYS happens. Event 2: \"A pig will fly over your school today.\" Pigs cannot fly, so this can NEVER happen - it is IMPOSSIBLE. Event 3: \"It will rain this afternoon.\" It might, or it might not - it SOMETIMES rains in the afternoon. Now compare two picks from one bag. The bag holds 4 red marbles and 1 blue marble. Picking red is MORE LIKELY, because there are more red marbles in the bag. Picking blue is LESS LIKELY, because there is only one blue marble.",
  selfExplanation: {
    prompt: "Picking red from this bag is more likely because...",
    choices: [
      "Blue marbles are luckier than red ones",
      "There are more red marbles in the bag",
      "Red is the colour most people like best in the whole world",
    ],
    answer: "There are more red marbles in the bag",
  },
  paired:
    "A bag holds 5 green marbles and 2 yellow marbles. You pick one without looking. Which colour is more likely, and which is less likely? -> More likely: green (there are more green marbles). Less likely: yellow (there are fewer yellow marbles).",
  faded:
    "\"An event that can never happen is ___, and an event that will definitely happen is ___\" -> impossible; certain",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "groups",
      clusters: [{ dots: [{ tone: "a", count: 4 }, { tone: "b", count: 1 }] }],
      caption: "The bag holds 4 red marbles and 1 blue marble. More of the bag is red, so picking red is more likely.",
    },
    paired: {
      kind: "array",
      layout: "groups",
      clusters: [{ dots: [{ tone: "a", count: 5 }, { tone: "b", count: 2 }] }],
      caption: "5 green marbles and 2 yellow marbles. Green fills more of the bag, so green is more likely.",
    },
  },
};

export const BCG1U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Tomorrow morning, the sun will come up. Which word fits best?",
    choices: ["Impossible", "Certain", "Less likely"], answer: "Certain",
    hints: [
      "Think: does this happen every single day?",
      "The sun has come up every morning of your whole life.",
      "Pick the word that means \"will definitely happen.\"",
    ],
    wrongFeedback:
      "The sun coming up is not something that might fail to happen - it happens every day. That makes it certain, not impossible and not just less likely.",
  },
  {
    n: 2, type: "short",
    question: "A cow will jump over the moon tonight. Will this always happen, sometimes happen, or never happen?",
    answer: "Never", accept: ["never happen", "never happens", "impossible"],
    hints: [
      "Can a real cow jump all the way over the moon?",
      "Some events only happen in pretend stories. In real life, cows cannot jump to the moon.",
      "Use the word for \"it cannot happen at any time.\"",
    ],
    wrongFeedback:
      "In real life a cow cannot jump over the moon - not sometimes, and not always. It can never happen.",
  },
  {
    n: 3, type: "mc",
    question: "Which event is impossible?",
    choices: ["Rain falls from grey clouds", "Snow melts in the warm sun", "A dog grows wings and flies"], answer: "A dog grows wings and flies",
    hints: [
      "Two of these events really happen. One can never happen.",
      "Rain really falls, and snow really melts in warm sun. What about a dog growing wings?",
      "Pick the event that could never happen in real life.",
    ],
    wrongFeedback:
      "Rain falling and snow melting are real events that happen often. Dogs never grow wings, so a dog flying with wings is the impossible event.",
  },
  {
    n: 4, type: "short",
    question: "You will breathe air today. Is this certain or impossible?",
    answer: "Certain", accept: ["certain"],
    hints: [
      "Are you breathing right now?",
      "Breathing is something your body does all day, every day.",
      "Pick the word that means \"will definitely happen.\"",
    ],
    wrongFeedback:
      "You breathe all day without even thinking about it, so breathing air today is certain - it will definitely happen.",
  },
  {
    n: 5, type: "mc",
    question: "A bag holds 4 red marbles and 1 blue marble. You pick one marble without looking. Which colour are you MORE likely to pick?",
    choices: ["Blue", "Red", "Both colours are the same"], answer: "Red",
    hints: [
      "Count the marbles of each colour first.",
      "There are 4 red marbles and only 1 blue marble. Which colour fills more of the bag?",
      "The colour with more marbles is the more likely pick.",
    ],
    wrongFeedback:
      "Count before you choose: 4 red marbles, 1 blue marble. Red has more marbles in the bag, so red is more likely - the two colours are not the same chance.",
    visual: {
      kind: "array",
      layout: "groups",
      clusters: [{ dots: [{ tone: "a", count: 4 }, { tone: "b", count: 1 }] }],
      caption: "Count the marbles: 4 red and 1 blue.",
    },
  },
  {
    n: 6, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"Picking blue is more likely, because blue is my favourite colour.\" The bag holds 4 red marbles and 1 blue marble. Find Sam's mistake: which colour is really more likely?",
    answer: "Red", accept: ["red", "No - Sam is wrong. A favourite colour does not change the chance. There are 4 red marbles and only 1 blue marble, so red is more likely."],
    hints: [
      "Does liking a colour change how many marbles of that colour are in the bag?",
      "Likelihood comes from counting, not from favourites. Count each colour.",
      "4 of one colour, 1 of the other - name the colour with 4.",
    ],
    wrongFeedback:
      "Liking blue does not put more blue marbles in the bag. Count the marbles: 4 red and 1 blue, so red is more likely.",
  },
  {
    n: 7, type: "mc",
    question: "A box holds 5 pencils and 1 crayon. You pick one item without looking. Which are you LESS likely to pick?",
    choices: ["A pencil", "A crayon"], answer: "A crayon",
    hints: [
      "Less likely means the smaller chance. Which item is there fewer of?",
      "There are 5 pencils but only 1 crayon.",
      "Pick the item with the count of 1.",
    ],
    wrongFeedback:
      "Less likely means fewer in the box. There is only 1 crayon against 5 pencils, so the crayon is less likely.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A baby is born already knowing how to drive a car. Is that certain or impossible? (b) A bag holds 2 green blocks and 6 yellow blocks. Which colour is more likely to be picked?",
    answer: "(a) Impossible (b) Yellow", accept: ["impossible; yellow", "Impossible and Yellow", "(a) Impossible. (b) Yellow - there are more yellow blocks (6) than green blocks (2)."],
    hints: [
      "For (a): can a newborn baby drive? For (b): count the blocks of each colour.",
      "(a) Babies cannot drive - it can never happen. (b) 6 of one colour, 2 of the other.",
      "Write both answers: (a) the word for \"can never happen\"; (b) the colour with 6 blocks.",
    ],
    wrongFeedback:
      "Part (a): a baby knowing how to drive can never happen, so it is impossible. Part (b): count the blocks - 6 yellow against 2 green, so yellow is more likely.",
  },
];
