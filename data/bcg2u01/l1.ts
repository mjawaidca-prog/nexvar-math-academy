// Lesson BCG2U01 L1 - BC G2 "likelihood of familiar life events"
import type { PracticeItem } from "../u04";
import type { BCG2U01LessonData } from "./index";

export const BCG2U01L1_GOAL =
  "I can use the words certain, uncertain, more likely, less likely and equally likely to compare the chances of familiar events, and I can run simple chance experiments with coins, spinners and bags.";

export const BCG2U01L1_VOCAB = [
  { term: "Certain", def: "will definitely happen. The sun rising tomorrow is certain." },
  { term: "Uncertain", def: "might happen or might not - nobody can be sure. Rain on Saturday is uncertain." },
  { term: "Equally likely", def: "two results have exactly the same chance, like heads and tails on a fair coin." },
  { term: "Chance experiment", def: "a test you run to see what chance does: tossing a coin, spinning a spinner, or drawing a marble from a bag." },
];

export const BCG2U01L1_TEACHING: BCG2U01LessonData["teaching"] = {
  workedExample:
    "Compare three familiar events. Event 1: \"The sun will rise tomorrow.\" It will definitely happen - CERTAIN. Event 2: \"Your class will have a substitute teacher tomorrow.\" It might happen or might not - UNCERTAIN. Event 3: toss a coin. Heads and tails are EQUALLY LIKELY: the coin has two sides, and neither side is favoured, so each has the same chance. Now compare picks from a bag with 3 red marbles and 1 blue marble: red is MORE LIKELY (more red marbles), blue is LESS LIKELY. But if the bag held 2 red and 2 blue, the two colours would be EQUALLY LIKELY - the counts match, so the chances match.",
  selfExplanation: {
    prompt: "Heads and tails on a coin are equally likely because...",
    choices: [
      "Heads is printed first on the coin",
      "The coin has two sides, and neither side is favoured",
      "Coins always land on the side that was facing up when they were tossed into the air",
    ],
    answer: "The coin has two sides, and neither side is favoured",
  },
  paired:
    "A spinner has 4 equal parts: 1 red and 3 blue. You spin once. Which colour is more likely? -> Blue - it takes up 3 of the 4 equal parts, so it has the bigger chance.",
  faded:
    "\"Two results with exactly the same chance are called ___ likely. A bag with 3 white marbles and 3 black marbles gives two ___ likely picks\" -> equally; equally",
  visuals: {
    workedExample: {
      kind: "array",
      layout: "groups",
      clusters: [{ dots: [{ tone: "a", count: 3 }, { tone: "b", count: 1 }] }],
      caption: "3 red marbles and 1 blue marble: the counts do not match, so the chances do not match - red is more likely.",
    },
    paired: {
      kind: "array",
      layout: "groups",
      clusters: [{ dots: [{ tone: "a", count: 2 }, { tone: "b", count: 2 }] }],
      caption: "2 and 2: when the counts match, the picks are equally likely.",
    },
  },
};

export const BCG2U01L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The sun will rise tomorrow morning. Is this event certain, uncertain, or impossible?",
    choices: ["Uncertain", "Impossible", "Certain"], answer: "Certain",
    hints: [
      "Has the sun ever failed to rise?",
      "Some events are not chances at all - they always happen.",
      "Use the word for \"will definitely happen.\"",
    ],
    wrongFeedback:
      "The sun rising is not a maybe - it happens every day without fail, so it is certain, not uncertain.",
  },
  {
    n: 2, type: "short",
    question: "It will rain in your town on Saturday. Is this event certain or uncertain?",
    answer: "Uncertain", accept: ["uncertain"],
    hints: [
      "Can anyone know for sure, today, whether it will rain on Saturday?",
      "Weather can change. It might rain, or it might not.",
      "Use the word for \"might happen or might not.\"",
    ],
    wrongFeedback:
      "Nobody can be sure today about Saturday's rain - it might happen or might not. That is exactly what uncertain means.",
  },
  {
    n: 3, type: "mc",
    question: "You toss a fair coin. Getting heads and getting tails are...",
    choices: ["Heads is more likely", "Tails is more likely", "Equally likely"], answer: "Equally likely",
    hints: [
      "How many sides does the coin have, and is either side favoured?",
      "A fair coin has two sides and does not favour one over the other.",
      "When two results have the same chance, they are ___ likely.",
    ],
    wrongFeedback:
      "A fair coin does not favour heads or tails - the two sides have exactly the same chance, so they are equally likely.",
  },
  {
    n: 4, type: "short",
    question: "A bag holds 4 red marbles and 4 blue marbles. You pick one without looking. Picking red and picking blue are: more likely, less likely, or equally likely?",
    answer: "Equally likely", accept: ["equally likely"],
    hints: [
      "Compare the counts of the two colours.",
      "4 red and 4 blue - the counts match.",
      "When the counts match, the chances match: the picks are ___ likely.",
    ],
    wrongFeedback:
      "Count first: 4 red and 4 blue. The counts are the same, so neither colour has a bigger chance - the picks are equally likely.",
  },
  {
    n: 5, type: "mc",
    question: "A spinner has 3 equal parts: 2 parts say CAT and 1 part says DOG. Landing on DOG is ___ landing on CAT.",
    choices: ["More likely than", "Less likely than", "Just as likely as"], answer: "Less likely than",
    hints: [
      "How many of the 3 equal parts say DOG?",
      "DOG takes up 1 of 3 parts; CAT takes up 2 of 3.",
      "The result with fewer parts has the smaller chance.",
    ],
    wrongFeedback:
      "DOG covers only 1 of the 3 equal parts, while CAT covers 2. Fewer parts means a smaller chance, so DOG is less likely than CAT.",
  },
  {
    n: 6, type: "short",
    question: "A bag holds 5 white marbles and 3 black marbles. You pick one without looking. Which colour is more likely?",
    answer: "White", accept: ["white"],
    hints: [
      "Which colour has more marbles in the bag?",
      "5 of one colour, 3 of the other.",
      "Name the colour with the count of 5.",
    ],
    wrongFeedback:
      "More marbles means a bigger chance. There are 5 white marbles and only 3 black marbles, so white is more likely.",
  },
  {
    n: 7, type: "mc",
    question: "Which is NOT a chance experiment?",
    choices: ["Tossing a coin", "Spinning a spinner", "Reading the answer printed on a card"], answer: "Reading the answer printed on a card",
    hints: [
      "A chance experiment has a result you cannot know ahead of time.",
      "Coins and spinners surprise you. Does a printed answer surprise you?",
      "Pick the activity whose result is already known for sure.",
    ],
    wrongFeedback:
      "A chance experiment must have an uncertain result. The answer printed on a card is already fixed and known, so there is no chance in it - coin tosses and spinner spins do involve chance.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jae says: \"A coin is more likely to land on heads, because heads is listed first.\" Find Jae's mistake: heads and tails are really...?",
    answer: "Equally likely", accept: ["equally likely", "Jae is wrong. Being listed first does not change the chance. A coin has two sides and favours neither, so heads and tails are equally likely."],
    hints: [
      "Does the order words are listed in change how a coin lands?",
      "Think about the coin itself: two sides, neither favoured.",
      "Name the comparison for two results with exactly the same chance.",
    ],
    wrongFeedback:
      "Listing heads first is just word order - it does not load the coin. A fair coin favours neither side, so heads and tails are equally likely.",
  },
  {
    n: 9, type: "short",
    question: "A bag holds 1 red marble and 6 blue marbles. You pick one without looking. Which colour is less likely?",
    answer: "Red", accept: ["red"],
    hints: [
      "Less likely means the smaller count.",
      "One colour has 6 marbles; the other has only 1.",
      "Name the colour with the count of 1.",
    ],
    wrongFeedback:
      "Less likely means fewer marbles. Red has only 1 marble against 6 blue, so red is less likely.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) A fish swimming in water: is that certain, uncertain, or impossible? (b) A spinner has 4 equal parts: 3 green and 1 yellow. Which colour is more likely?",
    answer: "(a) Certain (b) Green", accept: ["certain; green", "Certain and Green", "(a) Certain. (b) Green - it covers 3 of the 4 equal parts."],
    hints: [
      "For (a): do fish swim in water, always or only maybe? For (b): which colour covers more equal parts?",
      "(a) Fish live and swim in water - it will definitely happen. (b) 3 parts against 1 part.",
      "Write both answers: (a) the word for \"will definitely happen\"; (b) the colour with 3 parts.",
    ],
    wrongFeedback:
      "Part (a): fish swimming in water is what fish do - it is certain. Part (b): green covers 3 of the 4 equal parts against yellow's 1, so green is more likely.",
  },
];
