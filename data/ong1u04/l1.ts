// Lesson ONG1U04 L1 - ON G1 E1.5 "give and follow directions for moving
// from one location to another." All positions are described in words;
// no item depends on an unseen picture.
import type { PracticeItem } from "../u04";
import type { ONG1U04LessonData } from "./index";

export const ONG1U04L1_GOAL =
  "I can give and follow directions for moving from one place to another, and say where things are using words like above, below, beside, between, in front of and behind.";

export const ONG1U04L1_VOCAB = [
  { term: "Direction", def: "words that tell you which way to move, like forward, back, left and right." },
  { term: "Beside", def: "right next to something, at its side." },
  { term: "Between", def: "in the middle of two things, one on each side." },
  { term: "In front of / behind", def: "in front of is ahead of something; behind is at its back." },
];

export const ONG1U04L1_TEACHING: ONG1U04LessonData["teaching"] = {
  workedExample:
    "Follow these directions. Start at the classroom door, facing into the room. Take 3 steps forward - you reach the rug. Then take 2 steps to the right - you reach the bookshelf. You took 3 + 2 = 5 steps in all, and you end beside the bookshelf. Good directions say three things, in order: where to start, how many steps, and which way to go each time.",
  selfExplanation: {
    prompt: "Why do directions have to be followed in the order they are given?",
    choices: [
      "Each new step starts where the last step ended, so changing the order changes where you finish",
      "Because the teacher says so, and whatever the teacher writes down must be followed exactly as written",
      "Because steps can only be counted forward, never backward or sideways",
    ],
    answer: "Each new step starts where the last step ended, so changing the order changes where you finish",
  },
  paired:
    "Start at the gate of a park in Hamilton. Take 4 steps forward to the bench, then 3 steps forward to the slide. How many steps from the gate to the slide? -> 7 steps - 4 + 3 = 7, and both parts go forward.",
  faded:
    "Start at your desk. Take 6 steps forward, then 2 steps back. You end ___ steps from your desk. -> 4",
};

export const ONG1U04L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "You are facing the library door. Your teacher says, 'Take 2 steps forward.' Which way do you move?",
    choices: ["Toward the door", "Away from the door", "Straight up"],
    answer: "Toward the door",
    hints: [
      "Forward means the way you are facing.",
      "You are facing the door, so forward takes you closer to it.",
      "Forward, while facing the door, is toward the door.",
    ],
    wrongFeedback:
      "Forward always means the direction your body is facing. You face the door, so 2 steps forward moves you toward the door, not away from it.",
  },
  {
    n: 2, type: "short",
    question: "Start at the gate. Take 4 steps forward, then take 3 more steps forward. How many steps do you take in all?",
    answer: "7 steps", accept: ["7", "seven steps", "seven"],
    hints: [
      "Both parts move you forward, so add them.",
      "4 steps and then 3 more steps.",
      "4 + 3 = 7 steps.",
    ],
    wrongFeedback:
      "Both parts go forward, so the total is 4 + 3 = 7 steps.",
  },
  {
    n: 3, type: "mc",
    question: "A book is on top of a table. A ball is under the table. Where is the ball compared to the book?",
    choices: ["Above the book", "Below the book", "Between the book"],
    answer: "Below the book",
    hints: [
      "The book is up on the table. The ball is under the table.",
      "Under the table is lower than on top of the table.",
      "The ball is below the book.",
    ],
    wrongFeedback:
      "The book sits on top of the table and the ball is underneath the table, so the ball is lower: it is below the book.",
  },
  {
    n: 4, type: "short",
    question: "Three cushions sit in a row on a sofa in this order: red, blue, green. Which cushion is between the red cushion and the green cushion?",
    answer: "The blue cushion", accept: ["blue", "blue cushion"],
    hints: [
      "Between means in the middle, with one cushion on each side.",
      "Look at the cushion in the middle of the row of three.",
      "The middle cushion is the blue cushion.",
    ],
    wrongFeedback:
      "Between means in the middle. In the row red, blue, green, the blue cushion has one cushion on each side, so it is between the red and green cushions.",
  },
  {
    n: 5, type: "short",
    question: "The sink is 9 steps from the door. Priya has already taken 4 steps toward the sink. How many more steps does she need to reach the sink?",
    answer: "5 steps", accept: ["5", "five steps", "five"],
    hints: [
      "The whole trip is 9 steps and 4 are done.",
      "Subtract the steps taken from the whole trip.",
      "9 - 4 = 5 steps.",
    ],
    wrongFeedback:
      "Priya needs the rest of the 9 steps: 9 - 4 = 5 more steps to reach the sink.",
  },
  {
    n: 6, type: "mc",
    question: "Sam stands behind his chair. The chair is between Sam and the board. Who is closer to the board?",
    choices: ["Sam", "The chair", "They are the same distance from the board"],
    answer: "The chair",
    hints: [
      "Between Sam and the board means the chair is in the middle.",
      "Sam - chair - board. Which one touches the middle spot nearest the board?",
      "The chair is between Sam and the board, so the chair is closer.",
    ],
    wrongFeedback:
      "The order along the line is Sam, then the chair, then the board. The chair is in the middle, so it is closer to the board than Sam is.",
  },
  {
    n: 7, type: "short",
    question: "You face the board. The window is on your left. You turn all the way around to face the back wall. Is the window now on your left or on your right?",
    answer: "On my right", accept: ["right", "on the right", "my right"],
    hints: [
      "Turning all the way around swaps your left and your right sides.",
      "The window does not move - you do.",
      "It was on your left; after turning around it is on your right.",
    ],
    wrongFeedback:
      "The window stays where it is. When you turn all the way around, your left and right swap sides, so the window that was on your left is now on your right.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "A shelf unit has three shelves. The top shelf holds games, the middle shelf holds books, and the bottom shelf holds shoes. True or false: the books are below the games.",
    choices: ["True", "False"],
    answer: "True",
    hints: [
      "Books are on the middle shelf. Games are on the top shelf.",
      "Middle is lower than top.",
      "The books sit on a lower shelf than the games: true.",
    ],
    wrongFeedback:
      "The games are on the top shelf and the books are on the middle shelf, which is lower. So the books are below the games: the statement is true.",
  },
  {
    n: 9, type: "mc",
    question: "Noor gives directions: 'Start at the door. Take 5 steps forward. Then turn and take 2 steps to the left.' What makes these directions clear?",
    choices: [
      "They say where to start, how many steps, and which way to go, in order",
      "They are very short",
      "They use the word 'then'",
    ],
    answer: "They say where to start, how many steps, and which way to go, in order",
    hints: [
      "What information does a person need to end up in the right place?",
      "A start, a number of steps, and a direction for each part.",
      "Clear directions give the start, the step counts, and the ways to go, in order.",
    ],
    wrongFeedback:
      "Directions are clear when they give the starting place, how many steps to take, and which way to go for each part, in the right order. Being short or using 'then' does not by itself tell a person where to go.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "(a) Start at the door. Take 5 steps forward, then 2 steps back. How many steps from the door are you now? (b) Did the 2 steps back move you toward the door or away from the door?",
    answer: "(a) 3 steps (b) toward the door",
    accept: ["3 steps; toward", "(a) 3 (b) toward", "3 steps and toward the door"],
    hints: [
      "(a) Forward steps add distance from the door; back steps take it away.",
      "(a) 5 - 2. (b) Steps back undo forward steps, heading back to the start.",
      "(a) 3 steps. (b) Toward the door.",
    ],
    wrongFeedback:
      "Part (a): 5 steps forward minus 2 steps back leaves you 5 - 2 = 3 steps from the door. Part (b): stepping back moves you toward where you started - toward the door.",
  },
];
