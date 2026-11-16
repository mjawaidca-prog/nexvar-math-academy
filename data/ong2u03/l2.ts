// Lesson ONG2U03 L2 - ON G2 C1.2 "create and translate patterns using various
// representations, including shapes and numbers" and C2.1 "identify when
// symbols are being used as variables, and describe how they are being used."
import type { PracticeItem } from "../u04";
import type { ONG2U03LessonData } from "./index";

export const ONG2U03L2_GOAL =
  "I can create and translate patterns between shapes, numbers and letters, and I can explain how a symbol can stand for a number that can change.";

export const ONG2U03L2_VOCAB = [
  { term: "Pattern", def: "something that repeats or changes in a regular way, like red, blue, blue, red, blue, blue." },
  { term: "Translate", def: "to show the same pattern in a different way - for example, showing a shape pattern with letters or numbers." },
  { term: "Symbol", def: "a picture or mark, like a box or a star, used in place of something else." },
  { term: "Variable", def: "a symbol that stands for a number. The number it stands for can change from problem to problem." },
];

export const ONG2U03L2_TEACHING: ONG2U03LessonData["teaching"] = {
  workedExample:
    "Part 1 - patterns. Look at this pattern: red bead, blue bead, blue bead, red bead, blue bead, blue bead. The part 'red, blue, blue' repeats, so the next bead is red. We can translate the same pattern into letters: A, B, B, A, B, B - and into numbers: 1, 2, 2, 1, 2, 2. The pattern stays the same; only how we show it changes. Part 2 - symbols. A box is drawn in the number sentence 'box + 3'. The box is a variable: it stands for a number of apples in a basket. Today the basket might hold 4 apples, so box = 4. Tomorrow it might hold 7, so box = 7. A variable can stand for different numbers at different times.",
  selfExplanation: {
    prompt: "In 'box + 3', why is the box called a variable?",
    choices: [
      "Because the number it stands for can change",
      "Because boxes are always made of cardboard",
      "Because the box is the biggest part of the sentence",
    ],
    answer: "Because the number it stands for can change",
  },
  paired:
    "Pattern: triangle, circle, triangle, circle, triangle. Translate it with A for triangle and B for circle. -> A, B, A, B, A - the AB part repeats.",
  faded:
    "Number pattern: 2, 4, 6, 8, ___. Each number grows by 2, so the next number is ___. -> 10",
};

export const ONG2U03L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Number pattern: 5, 10, 15, 20, ___. What number comes next?",
    choices: ["21", "25", "30"],
    answer: "25",
    hints: [
      "Look at how the numbers grow from one to the next.",
      "Each number is 5 more than the one before it.",
      "20 + 5 = 25.",
    ],
    wrongFeedback:
      "The pattern counts by 5s: 5, 10, 15, 20. Each step adds 5, so the next number is 20 + 5 = 25.",
  },
  {
    n: 2, type: "short",
    question: "Translate this pattern using letters. Use A for star and B for moon: star, star, moon, star, star, moon. Write the letters in order, like A A B.",
    answer: "A A B A A B", accept: ["AAB AAB", "A, A, B, A, A, B", "a a b a a b"],
    hints: [
      "Change each shape into its letter, one at a time.",
      "Star becomes A and moon becomes B.",
      "Star, star, moon becomes A A B - then the pattern repeats.",
    ],
    wrongFeedback:
      "Replace each shape with its letter: star = A, star = A, moon = B, then it repeats: star = A, star = A, moon = B. The translation is A A B A A B.",
  },
  {
    n: 3, type: "mc",
    question: "In the number sentence 'triangle + 4 = 9', what is the triangle doing?",
    choices: [
      "It stands for a number we can find (5)",
      "It is the plus sign",
      "It means nothing - it is just a drawing",
    ],
    answer: "It stands for a number we can find (5)",
    hints: [
      "The triangle is sitting where a number belongs.",
      "What number plus 4 makes 9?",
      "The triangle is a variable standing for 5, because 5 + 4 = 9.",
    ],
    wrongFeedback:
      "The triangle is a variable: it stands in place of a number. Since 5 + 4 = 9, the triangle stands for 5 in this sentence.",
  },
  {
    n: 4, type: "short",
    question: "Number pattern: 3, 6, 9, 12, ___. What number comes next?",
    answer: "15", accept: ["fifteen"],
    hints: [
      "Find the jump from one number to the next.",
      "Each number is 3 more than the one before: the pattern counts by 3s.",
      "12 + 3 = 15.",
    ],
    wrongFeedback:
      "The pattern counts by 3s: 3, 6, 9, 12. Each step adds 3, so the next number is 12 + 3 = 15.",
  },
  {
    n: 5, type: "mc",
    question: "True or false: a symbol used as a variable must stand for the same number in every problem.",
    choices: ["True", "False"],
    answer: "False",
    hints: [
      "Think about the box of apples in the teaching: 4 apples one day, 7 the next.",
      "A variable is allowed to stand for different numbers at different times.",
      "The statement is false - the number can change.",
    ],
    wrongFeedback:
      "False. A variable stands for a number, but that number can change from problem to problem - a box might stand for 4 apples today and 7 apples tomorrow.",
  },
  {
    n: 6, type: "short",
    question: "A box stands for the number of books Sam has. Sam buys 2 more books. If the box stands for 7, how many books does Sam have now?",
    answer: "9", accept: ["9 books", "nine"],
    hints: [
      "Start with the number the box stands for: 7 books.",
      "Sam buys 2 more, so add 2.",
      "7 + 2 = 9 books.",
    ],
    wrongFeedback:
      "The box stands for 7, so Sam starts with 7 books. Buying 2 more gives 7 + 2 = 9 books.",
  },
  {
    n: 7, type: "mc",
    question: "A pattern goes: circle, square, circle, square, circle, square. Which number pattern shows the same pattern, using 1 for circle and 2 for square?",
    choices: ["1, 2, 1, 2, 1, 2", "1, 1, 2, 2, 1, 1", "2, 1, 2, 1, 2, 2"],
    answer: "1, 2, 1, 2, 1, 2",
    hints: [
      "Translate one shape at a time: circle = 1, square = 2.",
      "Circle, square becomes 1, 2 - and that pair repeats.",
      "The translation is 1, 2, 1, 2, 1, 2.",
    ],
    wrongFeedback:
      "Circle becomes 1 and square becomes 2. Circle, square, circle, square, circle, square translates to 1, 2, 1, 2, 1, 2 - the pair 1, 2 repeats.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - value",
    question: "Number pattern: 4, 8, 12, 16, ___. What number comes next?",
    answer: "20", accept: ["twenty"],
    hints: [
      "Find the size of each jump: 4 to 8, 8 to 12.",
      "Each jump adds 4 - the pattern counts by 4s.",
      "16 + 4 = 20.",
    ],
    wrongFeedback:
      "The pattern counts by 4s: 4, 8, 12, 16. Each step adds 4, so the next number is 16 + 4 = 20.",
  },
  {
    n: 9, type: "mc",
    question: "In the number sentence 'star - 2 = 6', the star is a variable. What number does the star stand for?",
    choices: ["4", "8", "12"],
    answer: "8",
    hints: [
      "Think: what number, take away 2, leaves 6?",
      "Work backwards: 6 + 2 gives the starting number.",
      "8 - 2 = 6, so the star stands for 8.",
    ],
    wrongFeedback:
      "The star stands for the starting number. Since 8 - 2 = 6, the star stands for 8. (4 - 2 = 2, not 6, and 12 - 2 = 10.)",
  },
  {
    n: 10, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "In one problem, a heart symbol stands for 5. In a different problem, the same heart symbol stands for 9. Is this allowed?",
    choices: [
      "Yes - a variable can stand for different numbers in different problems",
      "No - a symbol must always stand for the same number forever",
    ],
    answer: "Yes - a variable can stand for different numbers in different problems",
    hints: [
      "Remember what the word variable means: the value can vary, or change.",
      "Each problem can give the symbol a new number.",
      "Yes, it is allowed - that is what makes it a variable.",
    ],
    wrongFeedback:
      "Yes, it is allowed. A variable stands for a number in one problem, but a new problem can give it a different number. That is why it is called a variable - its value can vary.",
  },
];
