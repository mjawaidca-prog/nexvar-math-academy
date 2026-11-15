// Lesson USG2U04 L2 - US G2 "length difference word problems" (CCSS 2.MD.A.4)
import type { PracticeItem } from "../u04";
import type { USG2U04LessonData } from "./index";

export const USG2U04L2_GOAL = "I can solve word problems about length differences in inches, feet and centimeters, and I can compare three lengths to find the longest, the shortest and the differences between them.";

export const USG2U04L2_VOCAB = [{"term": "Foot (feet)", "def": "a unit of length. 1 foot = 12 inches. A ruler is 1 foot long."}, {"term": "Difference", "def": "how much longer one length is than another, found by subtracting."}, {"term": "Compare", "def": "to look at two or more lengths and say which is longest or shortest and by how much."}];

export const USG2U04L2_TEACHING: USG2U04LessonData["teaching"] = {
  workedExample: "Solve: a jump rope is 6 feet long and a skipping rope is 4 feet long - how much longer is the jump rope? Both lengths are in feet, so subtract: 6 - 4 = 2. The jump rope is 2 feet longer. Now compare THREE lengths: red ribbon 8 inches, blue ribbon 12 inches, green ribbon 10 inches. Longest: blue (12). Shortest: red (8). Difference between longest and shortest: 12 - 8 = 4 inches. Always check the units match before you subtract - feet with feet, inches with inches, centimeters with centimeters.",
  selfExplanation: { prompt: "You subtract 6 - 4 for the ropes because...", choices: ["Both lengths use the same unit", "Ropes are always measured by subtracting their lengths from each other", "The bigger number must always come first in every subtraction problem"], answer: "Both lengths use the same unit" },
  paired: "A garden hose is 9 feet long and a cord is 5 feet long. How much longer is the hose? -> Both are in feet: 9 - 5 = 4, so the hose is 4 feet longer.",
  faded: "\"Ribbons: 7 inches, 11 inches, 9 inches. Longest is ___ inches and shortest is ___ inches, a difference of ___ inches\" -> 11; 7; 4"
};

export const USG2U04L2_ITEMS: PracticeItem[] = [
  {
    n: 1,
    type: "short",
    question: "A jump rope is 3 feet long. A ribbon is 1 foot long. How much longer is the jump rope? Answer in feet.",
    answer: "2 feet",
    accept: ["2", "2 ft"],
    hints: ["Both lengths are in feet, so subtract directly.", "Compute: 3 - 1.", "The answer keeps the unit: feet."],
    wrongFeedback: "3 - 1 = 2, so the jump rope is 2 feet longer.",
  },
  {
    n: 2,
    type: "short",
    question: "A sunflower is 14 inches tall. A tulip is 9 inches tall. How much taller is the sunflower? Answer in inches.",
    answer: "5 inches",
    accept: ["5", "5 in"],
    hints: ["Subtract the shorter height from the taller height.", "Compute: 14 - 9.", "Check: 9 + your answer should make 14."],
    wrongFeedback: "14 - 9 = 5, so the sunflower is 5 inches taller. Check: 9 + 5 = 14.",
  },
  {
    n: 3,
    type: "short",
    question: "Three ribbons: red is 8 inches, blue is 12 inches, green is 10 inches. How much longer is the longest ribbon than the shortest ribbon? Answer in inches.",
    answer: "4 inches",
    accept: ["4", "4 in"],
    hints: ["First find the longest and the shortest of the three.", "Longest is blue at 12 inches; shortest is red at 8 inches.", "Subtract: 12 - 8."],
    wrongFeedback: "Longest 12 inches minus shortest 8 inches is 4 inches. The middle ribbon (10 inches) is not part of this difference.",
  },
  {
    n: 4,
    type: "short",
    question: "A caterpillar is 9 centimeters long. A worm is 5 centimeters long. How much longer is the caterpillar? Answer in centimeters.",
    answer: "4 centimeters",
    accept: ["4", "4 cm"],
    hints: ["Both lengths are in centimeters.", "Subtract shorter from longer.", "Compute: 9 - 5."],
    wrongFeedback: "9 - 5 = 4, so the caterpillar is 4 centimeters longer.",
  },
  {
    n: 5,
    type: "short",
    question: "A bookshelf is 5 feet tall. A stool is 2 feet tall. How much taller is the bookshelf? Answer in feet.",
    answer: "3 feet",
    accept: ["3", "3 ft"],
    hints: ["Both heights are in feet.", "Subtract shorter from taller.", "Compute: 5 - 2."],
    wrongFeedback: "5 - 2 = 3, so the bookshelf is 3 feet taller.",
  },
  {
    n: 6,
    type: "mc",
    question: "A ribbon is 16 inches long. A string is 10 inches long. How much longer is the ribbon?",
    choices: ["26 inches", "6 inches", "10 inches"],
    answer: "6 inches",
    hints: ["Subtract shorter from longer.", "Compute: 16 - 10.", "Count up from 10 to 16 if that helps."],
    wrongFeedback: "16 - 10 = 6, so the ribbon is 6 inches longer.",
  },
  {
    n: 7,
    type: "short",
    question: "Three pencils: one is 6 inches, one is 9 inches, one is 7 inches. Which length is the shortest? Answer as a number of inches.",
    answer: "6 inches",
    accept: ["6", "6 in"],
    hints: ["Compare all three numbers: 6, 9 and 7.", "The smallest number is the shortest length.", "9 is the longest - that is not what is asked."],
    wrongFeedback: "Of 6, 9 and 7 inches, the smallest is 6 inches, so the 6-inch pencil is the shortest.",
  },
  {
    n: 8,
    type: "short",
    question: "Sam has a board 5 feet long and a board 2 feet long. Sam says: \"The longer board is 7 feet longer, because 5 + 2 = 7.\" Find Sam's mistake: how much longer is the longer board really? Answer in feet.",
    answer: "3 feet",
    accept: ["3", "3 ft"],
    gate: true, gateLabel: "Gate - error analysis",
    hints: ["Sam added. 'How much longer' means compare by subtracting.", "Subtract the shorter length from the longer length.", "Compute: 5 - 2."],
    wrongFeedback: "Sam added instead of subtracting. 5 - 2 = 3, so the longer board is 3 feet longer, not 7.",
  },
  {
    n: 9,
    type: "short",
    question: "A puppy's tail is 8 inches long. A kitten's tail is 8 inches long. How much longer is the puppy's tail than the kitten's tail? Answer in inches.",
    answer: "0 inches",
    accept: ["0", "0 in", "the same length"],
    hints: ["Subtract the two lengths.", "Compute: 8 - 8.", "Equal lengths have no difference."],
    wrongFeedback: "8 - 8 = 0, so the puppy's tail is 0 inches longer - the two tails are the same length.",
  },
  {
    n: 10,
    type: "short",
    question: "(a) A scarf is 16 inches long and a belt is 9 inches long. How much longer is the scarf? Answer in inches. (b) Three scarves are 16 inches, 11 inches and 13 inches. Which length is the longest? Answer as a number of inches.",
    answer: "(a) 7 inches (b) 16 inches",
    accept: ["7; 16", "(a) 7 inches. (b) 16 inches"],
    gate: true, gateLabel: "Gate - must-pass",
    hints: ["For (a): subtract 9 from 16.", "For (b): compare 16, 11 and 13 - pick the biggest.", "(a) 16 - 9; (b) the biggest of the three."],
    wrongFeedback: "Part (a): 16 - 9 = 7 inches longer. Part (b): of 16, 11 and 13, the longest is 16 inches.",
  },
];
