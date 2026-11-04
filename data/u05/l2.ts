// Lesson U05 L2 - transcribed from curriculum/content/U05-L2-equivalent-ratios.md
import type { PracticeItem } from "../u04";

export const U05L2_GOAL =
  "I can make an equivalent ratio by multiplying or dividing BOTH terms by the same number, use a ratio table to find missing terms, and judge whether two ratios are equivalent - and I know adding the same number to both terms does NOT work.";

export const U05L2_VOCAB = [
  { term: "Equivalent ratios", def: "ratios that describe the same comparison (2 : 3 and 6 : 9)." },
  { term: "Ratio table", def: "a table that lists pairs of terms in the same ratio, row by row." },
  { term: "Scale factor", def: "the number both terms are multiplied or divided by to move between equivalent ratios." },
];

export const U05L2_TEACHING = {
  workedExample:
    "Lemonade mixes 2 cups of concentrate with 3 cups of water: ratio 2 : 3. Step 1: To make a double batch, multiply BOTH terms by 2: 4 : 6. Same taste - same ratio. Step 2: Build the ratio table: concentrate 2, 4, 6, 8 over water 3, 6, 9, 12. Step 3: Scaling by 4 from the first row: 2 x 4 = 8 and 3 x 4 = 12, so 2 : 3 = 8 : 12. On the double number line, every pair of aligned marks is the same ratio. Multiplying only ONE term changes the comparison - both terms scale, or the ratio changes.",
  selfExplanation: {
    prompt: "Why is 6 : 9 the same ratio as 2 : 3?",
    choices: [
      "Both terms were multiplied by 3",
      "4 was added to both terms",
    ],
    answer: "Both terms were multiplied by 3",
  },
  paired: "Scale 3 : 5 by 2 -> 6 : 10",
  faded:
    "\"4 : 7 scaled by 3 is 12 : ___\" -> 21",
};

export const U05L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Scale the ratio 3 : 4 by 3. Write the new ratio.",
    answer: "9 : 12", accept: ["9:12"],
    hints: [
      "What does \"scale by 3\" tell each term to do?",
      "In the ratio table, the row under 3 : 4 with scale factor 3: multiply 3 x 3 and 4 x 3.",
      "3 x 3 = 9 and 4 x 3 = 12, so 9 : 12.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Complete the equivalent ratio: 5 : 2 = ___ : 8.",
    answer: "20",
    hints: [
      "What happened to the second term, 2 -> 8?",
      "2 x 4 = 8, so the scale factor is 4 - apply it to the first term on the double number line.",
      "5 x 4 = 20, so 5 : 2 = 20 : 8.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "Which ratio is equivalent to 4 : 6?",
    choices: ["6 : 8", "2 : 3", "8 : 10", "4 : 9"], answer: "2 : 3",
    hints: [
      "Can 4 : 6 be scaled down? By what?",
      "Divide both terms by 2.",
      "4 / 2 = 2 and 6 / 2 = 3, so 4 : 6 = 2 : 3. (The 6 : 8 choice scales down to 3 : 4 - a common look-alike.)",
    ],
    wrongFeedback:
      "Those numbers look similar but scale down differently: 6 : 8 = 3 : 4 and 4 : 6 = 2 : 3. Always scale down before you judge.",
  },
  {
    n: 4, type: "short",
    question: "Is 9 : 12 equivalent to 3 : 4? Answer yes or no, and give the scale factor you used.",
    answer: "Yes", accept: ["yes", "Yes - divide both terms by 3", "Yes, scale factor 3"],
    hints: [
      "Is there one number that divides both 9 and 12?",
      "Try 3 on the ratio table.",
      "9 / 3 = 3 and 12 / 3 = 4, so 9 : 12 = 3 : 4 - equivalent.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A paint mix uses 3 parts blue paint to 5 parts white paint. How many parts of white paint go with 9 parts of blue paint?",
    answer: "15 parts", accept: ["15"],
    hints: [
      "Blue went from 3 to 9 - what is the scale factor?",
      "Build the table row: blue 3 -> 9 is x 3; apply x 3 to white.",
      "5 x 3 = 15 parts of white paint.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "Which ratio is NOT equivalent to 5 : 3?",
    choices: ["10 : 6", "15 : 9", "20 : 15", "25 : 15"], answer: "20 : 15",
    hints: [
      "Scale each option down and compare with 5 : 3.",
      "20 : 15 scales down by 5 to 4 : 3 - check the others the same way.",
      "10 : 6 = 5 : 3, 15 : 9 = 5 : 3, 25 : 15 = 5 : 3, but 20 : 15 = 4 : 3, so 20 : 15 is NOT equivalent.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A bus route carries 12 students per bus. Complete the double number line: 1 bus -> 12 students, so 4 buses -> ___ students.",
    answer: "48 students", accept: ["48"],
    hints: [
      "This is the ratio 1 : 12 scaled by what?",
      "On the line, the marks go 12, 24, 36, ... for 1, 2, 3, ... buses.",
      "4 x 12 = 48 students.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Tom says: \"3 : 7 is equivalent to 6 : 10, because I added 3 to both terms.\" Find Tom's mistake and write a ratio that IS equivalent to 3 : 7.",
    answer: "6 : 14", accept: ["3 : 7 = 6 : 14", "Adding changes the comparison; multiply both terms by 2: 6 : 14"],
    hints: [
      "Check Tom's ratio on the double number line: does 6 : 10 scale down to 3 : 7?",
      "6 : 10 scales down to 3 : 5, not 3 : 7 - so the method failed. What operation keeps a ratio the same?",
      "Multiply both terms by 2: 3 : 7 = 6 : 14.",
    ],
    wrongFeedback:
      "Adding changes the comparison - 3 : 7 and 6 : 10 are different ratios. Equivalent ratios come from multiplying or dividing BOTH terms by the same number: 3 : 7 = 6 : 14.",
  },
  {
    n: 9, type: "short",
    question: "For every 4 red beads in a pattern, there are 6 blue beads. A necklace in this pattern has 24 blue beads. How many red beads does it have?",
    answer: "16 red beads", accept: ["16"],
    hints: [
      "Which term do you know the scaled value of - red or blue?",
      "Blue: 6 -> 24 is x 4 in the ratio table; apply x 4 to red.",
      "4 x 4 = 16 red beads.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - missing term",
    question: "Complete the equivalent ratio: 4 : 9 = 12 : ___.",
    answer: "27",
    hints: [
      "The first term went 4 -> 12. What is the scale factor?",
      "4 x 3 = 12, so use x 3 on the second term - check on the double number line.",
      "9 x 3 = 27, so 4 : 9 = 12 : 27.",
    ],
  },
];
