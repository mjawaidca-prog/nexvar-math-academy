// Lesson G1U13 L1 - transcribed from curriculum/content/G1U13-time-cycles.md
import type { PracticeItem } from "../u04";

export const G1U13L1_GOAL =
  "I can name the parts of my day and say them in order - and I know the day starts again.";

export const G1U13L1_VOCAB = [
  { term: "Cycle", def: "something that happens again and again, in the same order." },
  { term: "Routine", def: "the things we do every day, like eating breakfast." },
  { term: "Morning", def: "the first part of the day, when we wake up." },
];

export const G1U13L1_TEACHING = {
  workedExample:
    "Sara's day cards. Step 1: Sara wakes up and eats breakfast. That is morning, the first part. Step 2: After lunch, Sara plays outside. That is afternoon. Step 3: The sun goes down and Sara eats supper. That is evening. Step 4: Sara goes to bed and sleeps. That is night, the last part. Say it plainly: the parts of a day go morning, afternoon, evening, night - always in that order.",
  selfExplanation: {
    prompt: "Why does afternoon come after morning?",
    choices: [
      "Lunch comes after breakfast.",
      "Breakfast comes after lunch.",
      "Afternoon is the first part of the day.",
    ],
    answer: "Lunch comes after breakfast.",
  },
  paired: "Tom's cards are: night, morning, evening. Put them in order, starting with morning. -> morning, evening, night",
  faded:
    "\"Morning, afternoon, ___, night.\" -> evening",
};

export const G1U13L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "What part of the day comes after morning?",
    answer: "Afternoon", accept: ["afternoon"],
    hints: [
      "Think of your day. What comes after breakfast time?",
      "The parts go: morning, afternoon, evening, night.",
      "Morning is first. The part right after it is the answer.",
    ],
    wrongFeedback:
      "The parts go in this order: morning, afternoon, evening, night. Say the list and stop one step after morning.",
  },
  {
    n: 2, type: "short",
    question: "You wake up and eat breakfast. What part of the day is it?",
    answer: "Morning", accept: ["morning"],
    hints: [
      "Is breakfast at the start of the day or the end?",
      "Breakfast is the first meal, right after we wake up.",
      "The first part of the day is the answer.",
    ],
    wrongFeedback:
      "Breakfast is the first meal of the day, right after we wake up. The first part of the day is morning.",
  },
  {
    n: 3, type: "mc",
    question: "Which one happens at night?",
    choices: ["We eat lunch.", "We sleep in our beds.", "We play at recess."], answer: "We sleep in our beds.",
    hints: [
      "Which thing do we do when it is dark outside?",
      "Lunch and recess happen in the daytime.",
      "We sleep in our beds when it is night.",
    ],
    wrongFeedback:
      "Lunch and recess happen in the daytime. We sleep when it is dark - that is night.",
  },
  {
    n: 4, type: "short",
    question: "After night, a new day starts. What part of the day comes next?",
    answer: "Morning", accept: ["morning"],
    hints: [
      "The day is a cycle. It goes around and starts again.",
      "The parts go: morning, afternoon, evening, night - then back to the start.",
      "After the last part, the first part comes again.",
    ],
    wrongFeedback:
      "The day is a cycle. After the last part (night), it starts again with the first part (morning).",
  },
  {
    n: 5, type: "short",
    question: "Mia wakes up, eats lunch, and goes to bed. Which does Mia do last?",
    answer: "Goes to bed", accept: ["goes to bed"],
    hints: [
      "Which thing does Mia do when her day is ending?",
      "Waking up is first. Lunch is in the middle of the day.",
      "The thing she does at the very end of her day is the answer.",
    ],
    wrongFeedback:
      "Waking up is first and lunch is in the middle. Going to bed ends the day, so it is last.",
  },
  {
    n: 6, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "Ben's cards are in this order: morning, night, afternoon. What is wrong?",
    choices: ["Night and afternoon are swapped — afternoon comes after morning, and night is last", "Nothing is wrong", "Morning should be last"], answer: "Night and afternoon are swapped — afternoon comes after morning, and night is last",
    hints: [
      "Say the day in order: morning, afternoon, evening, night.",
      "In Ben's order, night is second. But night is the last part.",
      "Afternoon must come right after morning, and night must move to the end.",
    ],
    wrongFeedback:
      "The day goes morning, afternoon, evening, night. Night is the last part - it cannot be second.",
  },
  {
    n: 7, type: "mc",
    question: "Which one happens again and again, every day?",
    choices: ["The sun comes up.", "A birthday party.", "A trip to the zoo."], answer: "The sun comes up.",
    hints: [
      "Which thing happens every day, not just sometimes?",
      "Parties and trips happen only on some days.",
      "The sun comes up every day. That is a cycle.",
    ],
    wrongFeedback:
      "Parties and zoo trips happen only on some days. The sun comes up every day - that is a cycle.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - must-pass",
    question: "Start at evening. Which two parts come next, in order?",
    choices: ["Night, then morning", "Morning, then night", "Afternoon, then night"], answer: "Night, then morning",
    hints: [
      "Start at evening. Go around the day circle from there.",
      "The order from evening is: evening, night, then the new day starts.",
      "Name the part after evening, then the part that starts the new day.",
    ],
    wrongFeedback:
      "Go around the day circle from evening: evening -> night -> morning. After night, the new day starts.",
  },
];
