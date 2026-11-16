// Lesson ONG1U03 L1 - ON G1 C2.1 "identify quantities that can change and
// quantities that always remain the same in real-life contexts."
import type { PracticeItem } from "../u04";
import type { ONG1U03LessonData } from "./index";

export const ONG1U03L1_GOAL =
  "I can look at a real-life situation and tell whether a quantity can change or always stays the same.";

export const ONG1U03L1_VOCAB = [
  { term: "Quantity", def: "an amount of something you can count or measure, like the number of apples in a basket." },
  { term: "Change", def: "to become a different amount. A quantity that changes does not stay at one number." },
  { term: "Stay the same", def: "to keep the same amount, no matter what. The number of days in a week stays the same at 7." },
];

export const ONG1U03L1_TEACHING: ONG1U03LessonData["teaching"] = {
  workedExample:
    "Situation: our class in Toronto. Quantity 1: the number of students in the classroom. On Monday everyone is here, but on Tuesday two students are home sick, so the number goes down. This quantity CAN CHANGE. Quantity 2: the number of days in a week. Last week had 7 days, this week has 7 days, and next week will have 7 days too. This quantity ALWAYS STAYS THE SAME. Asking 'could this amount ever be different?' is how we sort quantities: if yes, it changes; if no, it stays the same.",
  selfExplanation: {
    prompt: "Why does the number of days in a week stay the same, while the number of students in class can change?",
    choices: [
      "Because weeks are more important than students in every school timetable",
      "Because a week is always 7 days, but students can be away or new students can arrive",
      "Because 7 is a bigger number than the number of students in most classes",
    ],
    answer: "Because a week is always 7 days, but students can be away or new students can arrive",
  },
  paired:
    "Quantity: the number of wheels on a bicycle. Could it ever be different? A bicycle always has 2 wheels. -> It stays the same: 2 wheels.",
  faded:
    "Quantity: the number of leaves on a tree in the fall. Leaves fall off all autumn, so the number goes down week by week. This quantity ___ (change / stay the same). -> It can change",
};

export const ONG1U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "What is a quantity?",
    choices: [
      "An amount of something you can count or measure",
      "The name of a shape",
      "A word you say when you are guessing",
    ],
    answer: "An amount of something you can count or measure",
    hints: [
      "Think of the apples in a basket from the vocabulary.",
      "A quantity is about how much or how many.",
      "Pick the choice about an amount you can count or measure.",
    ],
    wrongFeedback:
      "A quantity is an amount - how many or how much of something. The number of apples in a basket is a quantity because you can count the apples.",
  },
  {
    n: 2, type: "mc",
    question: "The number of wheels on a car. Does this quantity change or stay the same?",
    choices: ["It can change", "It stays the same at 4"],
    answer: "It stays the same at 4",
    hints: [
      "Picture a car. How many wheels does it have?",
      "Could a car drive around with a different number of wheels tomorrow?",
      "A car always has 4 wheels, so the number stays the same.",
    ],
    wrongFeedback:
      "A car always has 4 wheels - today, tomorrow, every day. The quantity stays the same at 4. Quantities that change are amounts like the number of people in a park, which goes up and down.",
  },
  {
    n: 3, type: "short",
    question: "The number of children playing in the park on a Saturday. Does this quantity change or stay the same? Answer: change or stay the same.",
    answer: "It can change", accept: ["change", "changes", "it changes", "can change", "it can change"],
    hints: [
      "Think about the park in the morning and then in the afternoon.",
      "Children arrive and children go home. Does the number stay at one amount?",
      "The number goes up and down during the day, so it can change.",
    ],
    wrongFeedback:
      "Children keep arriving at the park and going home, so the number of children there goes up and down. This quantity can change.",
  },
  {
    n: 4, type: "mc",
    question: "The number of legs on a dog. Does this quantity change or stay the same?",
    choices: ["It stays the same at 4", "It can change"],
    answer: "It stays the same at 4",
    hints: [
      "Count a dog's legs in your mind.",
      "Does a dog grow extra legs or lose legs as it gets older?",
      "Every dog has 4 legs, always - the number stays the same.",
    ],
    wrongFeedback:
      "A dog always has 4 legs. It never has 3 one day and 5 the next, so this quantity stays the same at 4.",
  },
  {
    n: 5, type: "short",
    question: "The amount of water in a bathtub while the water is draining out. Does this quantity change or stay the same? Answer: change or stay the same.",
    answer: "It can change", accept: ["change", "changes", "it changes", "can change", "it can change"],
    hints: [
      "The water is going down the drain the whole time.",
      "Is there the same amount of water at the end as at the start?",
      "The amount keeps going down, so it changes.",
    ],
    wrongFeedback:
      "While the tub drains, the amount of water keeps getting smaller and smaller. A quantity that keeps getting smaller is changing.",
  },
  {
    n: 6, type: "mc",
    question: "Which quantity always stays the same?",
    choices: [
      "The temperature outside in Ottawa",
      "The number of months in a year",
      "The number of puddles after it rains",
    ],
    answer: "The number of months in a year",
    hints: [
      "Check each one: could it be different next week?",
      "Temperature and puddles go up and down. What about months in a year?",
      "A year always has 12 months - that one never changes.",
    ],
    wrongFeedback:
      "Temperature changes from day to day and puddles come and go, but a year always has exactly 12 months. The number of months in a year stays the same.",
  },
  {
    n: 7, type: "mc",
    question: "You take one book off a shelf of books. The number of books left on the shelf - does it change or stay the same?",
    choices: ["It can change", "It stays the same"],
    answer: "It can change",
    hints: [
      "What happens to the count when you take a book away?",
      "Taking a book away makes the number smaller than it was.",
      "The number went down, so this quantity changed.",
    ],
    wrongFeedback:
      "Before you took the book, the shelf had more books; after, it has fewer. The number went down, so this quantity can change - every time someone takes or adds a book, it changes again.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - verdict",
    question: "There are 5 fingers on one of Maya's hands. Maya puts on a pair of mittens. Does the number of fingers on her hand change or stay the same? Answer: change or stay the same.",
    answer: "It stays the same", accept: ["stay the same", "stays the same", "it stays the same", "same"],
    hints: [
      "The mittens cover her hand. Do they add or take away fingers?",
      "Covering something does not change how many there are.",
      "She still has 5 fingers under the mitten - it stays the same.",
    ],
    wrongFeedback:
      "The mitten only covers Maya's hand - it does not add a finger or take one away. She still has 5 fingers, so the quantity stays the same.",
  },
  {
    n: 9, type: "mc",
    question: "The height of a sunflower growing in a garden all summer. Does this quantity change or stay the same?",
    choices: ["It stays the same", "It can change"],
    answer: "It can change",
    hints: [
      "The sunflower is growing. What does growing do to its height?",
      "In June it is short. By August it is tall.",
      "Its height keeps going up, so it changes.",
    ],
    wrongFeedback:
      "A growing sunflower gets taller and taller all summer, so its height changes. It is not the same in August as it was in June.",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "Which quantity always stays the same?",
    choices: [
      "The amount of snow on the ground in winter",
      "The number of cents in a dime",
      "The amount of water in a puddle",
    ],
    answer: "The number of cents in a dime",
    hints: [
      "Snow melts and puddles dry up - those amounts change.",
      "A dime is a coin with a value that never changes. How many cents is a dime worth?",
      "A dime is always worth 10 cents, so that quantity stays the same.",
    ],
    wrongFeedback:
      "Snow on the ground melts and puddle water dries up, so those quantities change. But a dime is always worth 10 cents - the number of cents in a dime stays the same.",
  },
];
