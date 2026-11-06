// Lesson G1U11 L5 - transcribed from curriculum/content/G1U11-comparing-length-size.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G1U11L5_GOAL =
  "I can talk about how far it is between places I know. I can say which place is nearer or farther.";

export const G1U11L5_VOCAB = [
  { term: "Distance", def: "how far it is from one place to another place." },
  { term: "Far", def: "a long way away." },
  { term: "Near", def: "a short way away; close." },
  { term: "Between", def: "in the middle of two places or things." },
];

const G1U11L5_VISUALS: {
  workedExample?: VisualSpec;
  paired?: VisualSpec;
  faded?: VisualSpec;
} = {
  workedExample: {
    kind: "numberLine",
    min: 0,
    max: 11,
    points: [
      {
        value: 2,
        label: "the door — near",
        tone: "b",
      },
      {
        value: 9,
        label: "the window — far",
        tone: "a",
      },
    ],
    caption: "From Sam's desk: the door is a short distance (near); the window is a long distance (far).",
  },
};

export const G1U11L5_TEACHING = {
  workedExample:
    "Sam sits at his desk. Step 1: From Sam's desk to the door is a short way. The door is near his desk. Step 2: From Sam's desk to the window is a long way, all across the room. The window is far from his desk. Step 3: Say it: the distance from the desk to the door is shorter. The distance from the desk to the window is longer. Say it plainly: distance is the length between two places. Near means a short distance. Far means a long distance. One more: a plane high in the sky looks tiny, but it is not tiny and it is not close. Far things look small.",
  selfExplanation: {
    prompt: "What does distance tell us?",
    choices: [
      "How far it is between two places",
      "How tall a thing is",
      "How heavy a thing is",
    ],
    answer: "How far it is between two places",
  },
  paired: "The gym is far from our classroom. The library is near our classroom. Which one is closer to our classroom? -> The library",
  faded:
    "\"The park is a long way from Ana's home. The park is ___ from her home.\" -> far",
  visuals: G1U11L5_VISUALS,
};

export const G1U11L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What does distance tell us?",
    answer: "How far it is between two places", accept: ["how far it is between two places", "How far it is between two places (or things)"],
    hints: [
      "Think of two places. What could we say about the way between them?",
      "Distance is about the way from one place to another.",
      "Distance tells us how ___ it is between two places.",
    ],
    wrongFeedback:
      "Distance is not about tall or heavy. It tells how far apart two places are.",
  },
  {
    n: 2, type: "mc",
    question: "From Ana's home, the park is near and the school is far. Which trip is longer?",
    choices: ["Home to the park", "Home to the school", "They are the same"], answer: "Home to the school",
    hints: [
      "Which place is far from home?",
      "Far means the distance is long. Near means the distance is short.",
      "The longer trip goes to the ___ place - park or school?",
    ],
    wrongFeedback:
      "Far means a long distance. The trip to the far place is the longer trip.",
  },
  {
    n: 3, type: "short",
    question: "The door is close to Sam's desk. The window is far from Sam's desk. Which distance is shorter: desk to door, or desk to window?",
    answer: "Desk to door", accept: ["desk to door"],
    hints: [
      "Which place is close to the desk?",
      "Close means the distance is short.",
      "The shorter distance is desk to the place that is close - the ___.",
    ],
    wrongFeedback:
      "Close means a short distance. The near place has the shorter distance.",
  },
  {
    n: 4, type: "short",
    question: "Two towns are on a map. Town A is near our town. Town B is far from our town. Which town is the longer trip from our town?",
    answer: "Town B", accept: ["town b"],
    hints: [
      "Which town is far from our town?",
      "A far place makes a long trip. A near place makes a short trip.",
      "The longer trip goes to Town ___.",
    ],
    wrongFeedback:
      "A far town takes the longer trip. Near towns are short trips.",
  },
  {
    n: 5, type: "short",
    question: "Mia stands between Ben and Zoe. Mia is close to Ben. Mia is far from Zoe. Who is nearer to Mia?",
    answer: "Ben", accept: ["ben"],
    hints: [
      "Who is Mia close to?",
      "Close means near - a short distance away.",
      "The nearer person is the one Mia is close to - ___.",
    ],
    wrongFeedback:
      "Nearer means the shorter distance. Close and near say the same thing.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A plane flies high in the sky. It looks tiny. Jay says, \"The plane is tiny and close to us.\" Why is Jay wrong?",
    choices: ["The plane looks small because it is far away", "The plane is really tiny", "Planes are always close"], answer: "The plane looks small because it is far away",
    hints: [
      "Is the plane really small? Think of a plane at the airport.",
      "Things that are far away look small, even big things.",
      "The plane looks tiny because it is ___ away, not because it is close.",
    ],
    wrongFeedback:
      "Far things look small. The plane is big - it only looks tiny because it is so far away.",
  },
  {
    n: 7, type: "mc",
    question: "Which distance is longer?",
    choices: ["Across our classroom", "All the way down the long hall", "From my desk to my chair"], answer: "All the way down the long hall",
    hints: [
      "Picture each trip. Which one goes the farthest?",
      "A chair is very close. A classroom is one room. A long hall keeps going.",
      "Pick the trip with the longest distance - A, B, or C?",
    ],
    wrongFeedback:
      "The long hall goes much farther than across one room or to a chair.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question:
      "The store is near. The farm is far. The park is farther than the store, but not as far as the farm. Which order is nearest to farthest?",
    choices: ["Store, park, farm", "Store, farm, park", "Park, store, farm"], answer: "Store, park, farm",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 11,
      points: [
        {
          value: 2,
          label: "store — nearest",
          tone: "b",
        },
        {
          value: 5,
          label: "park",
          tone: "neutral",
        },
        {
          value: 9,
          label: "farm — farthest",
          tone: "a",
        },
      ],
      caption: "From home, nearest to farthest: the store, the park, the farm.",
    },
    hints: [
      "Which place is near home? Which place is far?",
      "The park is in between: farther than the store, not as far as the farm.",
      "Nearest first, the in-between place in the middle, farthest last - say all three.",
    ],
    wrongFeedback:
      "Start with the near place. The park sits in between. The far place goes last.",
  },
];
