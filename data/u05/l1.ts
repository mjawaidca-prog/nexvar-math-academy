// Lesson U05 L1 - transcribed from curriculum/content/U05-L1-ratios-comparing-two-quantities.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const U05L1_GOAL =
  "I can write a ratio to compare two quantities - part to part and part to whole - and I know the order of the numbers matters, because each number stands for a named quantity.";

export const U05L1_VOCAB = [
  { term: "Ratio", def: "a comparison of two quantities, written with a colon, like 3 : 5, read '3 to 5.'" },
  { term: "Term", def: "each number in a ratio. In 3 : 5, the terms are 3 and 5." },
  { term: "Part-to-part ratio", def: "compares one part of a group with another part (red marbles to blue marbles)." },
  { term: "Part-to-whole ratio", def: "compares one part with the whole group (red marbles to all marbles)." },
];

export const U05L1_TEACHING = {
  workedExample:
    "A fruit bowl holds 4 apples and 6 oranges. Step 1: Name what is being compared, in order: apples first, oranges second. Step 2: The ratio of apples to oranges is 4 : 6. Step 3: Swap the order and the meaning changes: oranges to apples is 6 : 4 - a different ratio. A ratio is not two loose numbers: each term stands for a named quantity, in a named order.",
  selfExplanation: {
    prompt: "In the ratio 4 : 6 for this fruit bowl, what does the 4 stand for?",
    choices: [
      "The number of apples",
      "The total number of pieces of fruit",
    ],
    answer: "The number of apples",
  },
  paired: "A class has 5 boys and 7 girls. Write the ratio of boys to girls -> 5 : 7",
  faded:
    "\"There are 2 cats and 9 dogs. The ratio of cats to dogs is ___ : ___\" -> 2 : 9",
  visuals: {
    workedExample: {
      kind: "doubleLine",
      top: { label: "apples", max: 8, marks: [{ value: 0, text: "0" }, { value: 4, text: "4" }] },
      bottom: { label: "oranges", max: 8, marks: [{ value: 0, text: "0" }, { value: 6, text: "6" }] },
      caption: "One line counts apples, the other oranges. Both start at 0 — the order you name them in is the ratio: apples to oranges is 4 : 6.",
    } satisfies VisualSpec,
    paired: {
      kind: "doubleLine",
      top: { label: "boys", max: 8, marks: [{ value: 0, text: "0" }, { value: 5, text: "5" }] },
      bottom: { label: "girls", max: 8, marks: [{ value: 0, text: "0" }, { value: 7, text: "7" }] },
      caption: "Boys first, girls second: 5 : 7.",
    } satisfies VisualSpec,
  },
};

export const U05L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A box holds 7 pens and 3 pencils. One pen is taken out. Write the ratio of pens to pencils now.",
    answer: "6 : 3", accept: ["6:3"],
    hints: [
      "Which count changed when the pen was taken out?",
      "Pens are named first: there were 7, and 1 was taken out. Pencils are unchanged.",
      "Pens now 6, pencils 3: 6 : 3.",
    ],
    wrongFeedback:
      "Only the pen count changed: 7 - 1 = 6 pens, while the pencils stayed at 3. Pens to pencils = 6 : 3. An answer of 7 : 3 has kept the count from before the pen was taken out.",
  },
  {
    n: 2, type: "short",
    question: "Using the same box of 7 pens and 3 pencils, write the ratio of pencils to pens.",
    answer: "3 : 7", accept: ["3:7"],
    hints: [
      "What changed from Q1 - the counts, or the order?",
      "Pencils are named first this time; find the pencil count in the table.",
      "Pencils first (3), pens second (7): 3 : 7. Order changes the ratio.",
    ],
    wrongFeedback:
      "The counts did not change - the order did. Pencils are named first this time, so the pencil count leads: 3 : 7. A ratio's first term is always the quantity named first.",
  },
  {
    n: 3, type: "mc",
    question: "A team has 8 wins and 4 losses. The ratio of wins to losses is:",
    choices: ["4 : 8", "8 : 4", "8 : 12", "4 : 12"], answer: "8 : 4",
    hints: [
      "Wins are named first - which option starts with the wins count?",
      "Wins = 8, losses = 4; 12 would be the total, which is not asked for here.",
      "Wins to losses = 8 : 4. (The 8 : 12 choice compares wins to the whole season - a part-to-whole ratio, not what was asked.)",
    ],
    wrongFeedback:
      "8 : 12 compares wins to the whole season. The question asked wins to losses - that is part to part, 8 : 4.",
  },
  {
    n: 4, type: "short",
    question: "A bunch of 15 flowers has 6 tulips. Write the ratio of tulips to all flowers.",
    answer: "6 : 15", accept: ["6:15"],
    hints: [
      "Is this part-to-part or part-to-whole? What is the whole?",
      "The whole is all 15 flowers; the part is 6 tulips.",
      "Tulips to all flowers = 6 : 15.",
    ],
    wrongFeedback:
      "The second term of a part-to-whole ratio is the WHOLE group. Here the whole is all 15 flowers, so tulips to all flowers = 6 : 15. A second term of 9 has counted only the other flowers - a part, not the whole.",
  },
  {
    n: 5, type: "short",
    question: "A recipe mixes 2 cups of flour and 3 cups of milk. Write the ratio of milk to flour.",
    answer: "3 : 2", accept: ["3:2"],
    hints: [
      "Which ingredient is named first in the question - not in the recipe list?",
      "Milk = 3 cups, flour = 2 cups.",
      "Milk first: 3 : 2.",
    ],
    wrongFeedback:
      "The question names milk first, even though the recipe lists flour first. Milk = 3 cups and flour = 2 cups, so milk to flour = 3 : 2. Take the order from the question, not from the list.",
  },
  {
    n: 6, type: "mc",
    question: "A class of 20 students has 9 girls. The ratio of girls to all students is:",
    choices: ["9 : 11", "11 : 20", "9 : 20", "20 : 9"], answer: "9 : 20",
    hints: [
      "The second term must be the whole class. What is the whole?",
      "Whole = 20 students; girls = 9. (11 is the number of boys - a part-to-part trap.)",
      "Girls to all students = 9 : 20.",
    ],
    wrongFeedback:
      "That second number is another part, not the whole. A part-to-whole ratio needs the total - the whole class is 20, so girls to all students = 9 : 20.",
  },
  {
    n: 7, type: "short",
    question: "On a shelf there are 6 books and 4 clocks. Write the ratio of books to clocks.",
    answer: "6 : 4", accept: ["6:4"],
    hints: [
      "Name the first quantity and count it.",
      "Books 6, clocks 4, in the order named.",
      "6 : 4.",
    ],
    wrongFeedback:
      "Books are named first: 6 books, then 4 clocks, so the ratio is 6 : 4. The first term of a ratio is the count of the quantity named first.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Sam says: \"There are 10 boys and 14 girls in our class, so the ratio of boys to girls is 14 : 10.\" Find Sam's mistake and write the correct ratio.",
    answer: "10 : 14", accept: ["10:14", "Sam wrote the counts in the wrong order; boys to girls = 10 : 14"],
    hints: [
      "In a ratio, which count goes first: the one named first in the comparison, or the bigger one?",
      "Boys are named first and there are 10 boys.",
      "First term = boys = 10, second term = girls = 14: 10 : 14.",
    ],
    wrongFeedback:
      "A ratio keeps its order. The first term is the quantity named first in the comparison - boys are named first, so the boys' count, 10, goes first: 10 : 14.",
  },
  {
    n: 9, type: "short",
    question: "A bag holds 4 red counters and 6 green counters. Write the ratio of green counters to all the counters in the bag.",
    answer: "6 : 10", accept: ["6:10"],
    hints: [
      "The second term is the whole bag - do you know it yet, or must you build it?",
      "Whole = 4 + 6 = 10 counters; green = 6.",
      "Green to all = 6 : 10.",
    ],
    wrongFeedback:
      "Build the whole before you write the ratio: 4 + 6 = 10 counters in the bag. Green to all = 6 : 10. A second term of 4 or 6 has used a part where the whole belongs.",
    visual: {
      kind: "doubleLine",
      top: { label: "green counters", max: 10, marks: [{ value: 0, text: "0" }, { value: 6, text: "6" }] },
      bottom: { label: "all counters", max: 10, marks: [{ value: 0, text: "0" }, { value: 10, text: "10" }] },
      caption: "Part on top, whole underneath: 6 of the 10 counters are green — 6 : 10.",
    } satisfies VisualSpec,
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - part-to-part and part-to-whole",
    question:
      "A parking lot has 12 cars and 8 trucks. Write (a) the ratio of cars to trucks, and (b) the ratio of trucks to all vehicles. Write your two ratios in order: cars to trucks first, then trucks to all vehicles.",
    answer: "(a) 12 : 8, (b) 8 : 20", accept: ["12 : 8 and 8 : 20", "(a) 12:8, (b) 8:20", "12:8, 8:20", "12 : 8, 8 : 20"],
    hints: [
      "For (b), what is the whole, and how do you find it?",
      "Whole = 12 + 8 = 20 vehicles; trucks = 8.",
      "(a) Cars first, then trucks: 12 : 8. (b) Trucks to the whole 20: 8 : 20.",
    ],
    wrongFeedback:
      "Keep the two comparisons separate. (a) Cars to trucks is part to part: 12 : 8. (b) Trucks to ALL vehicles needs the whole first: 12 + 8 = 20, so 8 : 20. An answer of 8 : 12 in (b) has used another part where the whole belongs.",
  },
];
