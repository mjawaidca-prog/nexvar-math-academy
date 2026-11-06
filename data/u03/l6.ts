// Lesson U03 L6 - transcribed from curriculum/content/U03-L6-multiply-divide-problem-solving.md
import type { PracticeItem } from "../u04";
import type { U03LessonData } from "./index";

export const U03L6_GOAL =
  "I can read a problem, choose multiply or divide (sometimes both, in steps), solve it, and interpret the answer in context - keeping a decimal answer when the thing can be split, and rounding up when the context needs whole containers.";

export const U03L6_VOCAB = [
  { term: "Multi-step problem", def: "a problem that needs two (or more) operations, in the right order, before the final answer." },
  { term: "Quotient in context", def: "what a division answer means in the story: 18 / 4 = 4.5 can be 4.5 litres in a jug, but never 4.5 buses." },
  { term: "Round up (for containers)", def: "when groups must be whole (vans, boxes, trips), any part group still needs one more whole container, so the quotient rounds UP to the next whole number." },
  { term: "Unit price / unit amount", def: "the amount for ONE item or ONE share, found by dividing a total by how many there are." },
];

export const U03L6_TEACHING: U03LessonData["teaching"] = {
  workedExample:
    "A class buys 6 packs of markers at $3.75 per pack and one storage box for $8.50. What is the total cost? Step 1: Read for the steps. '6 packs at $3.75 per pack' is a multiplication - equal groups. The box is a single extra amount - an addition at the end. Step 2: Multiply first. Use the place-value chart for 3.75 (3 ones, 7 tenths, 5 hundredths): 6 x $3.75 = $22.50. Step 3: Add the single item: $22.50 + $8.50 = $31.00. Step 4: Check with an estimate: 6 x $4 = $24, plus about $9, is about $33 - $31.00 sits close to the estimate on the number line, so it is reasonable.",
  selfExplanation: {
    prompt: "Why do we multiply 6 x $3.75 BEFORE adding $8.50?",
    choices: [
      "Addition always comes last",
      "The $3.75 is the price of ONE pack, so we must build the cost of all 6 packs before it can be combined with the box",
      "Multiplication is harder",
    ],
    answer: "The $3.75 is the price of ONE pack, so we must build the cost of all 6 packs before it can be combined with the box",
  },
  paired:
    "Five notebooks cost $2.40 each, plus one pen for $3.00. Total? -> 5 x $2.40 = $12.00; $12.00 + $3.00 = $15.00",
  faded:
    "\"8 x $4.25 = ___. Then add a $6.00 case: ___ + $6.00 = ___.\" -> $34.00; $34.00; $40.00",
  visuals: {
    workedExample: {
      kind: "numberLine", min: 0, max: 40, step: 5,
      points: [
        { value: 31, label: "exact: $31.00", tone: "result" },
        { value: 33, label: "estimate: about $33", tone: "attention" },
      ],
      caption: "Multiply first, then add the box: 6 × $3.75 = $22.50, and $22.50 + $8.50 = $31.00. The exact total lands right beside the estimate point, about $33 — reasonable.",
    },
  },
};

export const U03L6_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A movie ticket costs $13.50. How much do 8 tickets cost?",
    answer: "$108.00", accept: ["108", "108.00", "$108"],
    hints: [
      "Is this equal groups of the same price - multiply or divide?",
      "Use the place-value chart for 13.50: 8 x 13 ones = 104, 8 x 5 tenths = 40 tenths = 4 ones. Add the parts.",
      "8 x $13.50 = $108.00.",
    ],
    wrongFeedback:
      "Equal groups of the same price means multiply: 8 x $13.50 = $108.00. (Dividing would shrink one ticket's price instead of building the cost of 8.)",
  },
  {
    n: 2, type: "short",
    question: "A 8.4 m ribbon is cut into 6 equal pieces. How long is each piece?",
    answer: "1.4 m", accept: ["1.4", "1.40 m", "1.40"],
    hints: [
      "A total length split into equal pieces - which operation?",
      "Estimate on the number line first: 8.4 is close to 9, and 9 / 6 is between 1 and 2, so each piece is between 1 m and 2 m. Divide 8.4 by 6 by place value: 84 tenths / 6 = 14 tenths.",
      "8.4 / 6 = 1.4 m.",
    ],
    wrongFeedback:
      "Splitting a length into equal pieces is division, and ribbon can be split, so keep the decimal: 8.4 / 6 = 1.4 m per piece.",
    visual: {
      kind: "numberLine", min: 0, max: 3, step: 1,
      points: [
        { value: 1, label: "1 m" },
        { value: 2, label: "2 m" },
      ],
      bracket: { from: 1, to: 2, label: "each piece: ?" },
      caption: "The 8.4 m ribbon is close to 9 m, and 9 ÷ 6 lands between 1 and 2 — so each of the 6 equal pieces lands inside the bracket.",
    },
  },
  {
    n: 3, type: "short",
    question: "A team buys 5 water bottles at $3.20 each and one ball for $4.50. What is the total cost?",
    answer: "$20.50", accept: ["20.50", "20.5", "$20.5"],
    hints: [
      "Which part is equal groups, and which part is a single extra? Which operation comes first?",
      "Estimate first: 5 x $3 is $15, plus about $5, so the total is near $20. Now multiply the bottles on the place-value chart: 5 x $3.20 = $16.00.",
      "5 x $3.20 = $16.00; $16.00 + $4.50 = $20.50.",
    ],
    wrongFeedback:
      "Two moves, in story order: build the equal groups first (5 x $3.20 = $16.00), then add the single extra ($16.00 + $4.50 = $20.50). Adding first mixes the ball into the bottle price.",
  },
  {
    n: 4, type: "short",
    question: "35 L of water is poured equally into 4 containers. How many litres are in each container?",
    answer: "8.75 L", accept: ["8.75", "8.75 litres"],
    hints: [
      "The total does not split evenly into whole litres. What do we do with the remainder?",
      "Divide by place value: 4 goes into 35 eight times, remainder 3. Trade the 3 for 30 tenths: 30 / 4 = 7 tenths, remainder 2 tenths. Trade for 20 hundredths: 20 / 4 = 5 hundredths. Water splits, so keep the decimal.",
      "35 / 4 = 8.75 L.",
    ],
    wrongFeedback:
      "Juice and water CAN be split - 8.75 L is a real amount you can pour. Do not round a decimal answer when the thing being shared splits into parts: money to cents, lengths, and liquids keep their decimals.",
  },
  {
    n: 5, type: "mc",
    question: "Mina has $48. Scarves cost $6 each. Which calculation finds how many scarves she can buy?",
    choices: ["48 + 6", "48 - 6", "48 x 6", "48 / 6"], answer: "48 / 6",
    hints: [
      "Is Mina building a bigger total, or splitting $48 into equal groups of $6?",
      "Picture the estimation number line: groups of 6 laid along 48 - counting equal groups from a total is division.",
      "48 / 6 = 8 scarves.",
    ],
    wrongFeedback:
      "Do not hunt for a keyword - draw the story. Are there EQUAL groups being built up, or a total being split into equal groups? Equal groups built up is multiplication; a total split equally is division.",
  },
  {
    n: 6, type: "mc",
    question: "23 students are going home in cars that hold 5 students each. 23 / 5 = 4.6. How many cars are needed?",
    choices: ["4", "4.6", "5", "6"], answer: "5",
    hints: [
      "Can a car be split into 0.6 of a car? What happens to the leftover students if only 4 cars come?",
      "On the estimation number line, 4.6 sits between 4 and 5. Check 4 cars: 4 x 5 = 20 students - 3 students are left behind, so the context pushes you UP to the next whole number.",
      "5 cars.",
    ],
    wrongFeedback:
      "4.6 is the arithmetic answer, but cars cannot be split. 4 cars carry only 20 students and leave 3 behind, so the story rounds the quotient UP - 5 cars.",
    visual: {
      kind: "numberLine", min: 0, max: 6, step: 1,
      points: [{ value: 4.6, label: "4.6 cars", tone: "attention" }],
      bracket: { from: 4, to: 5, label: "between 4 and 5 cars" },
      caption: "The division lands at 4.6 — inside the bracket, between 4 whole cars and 5 whole cars. Cars cannot be split, and 4 cars carry only 20 of the 23 students: the story decides which end of the bracket to use.",
    },
  },
  {
    n: 7, type: "short",
    question: "$56.70 is shared equally among 6 friends. How much does each friend get?",
    answer: "$9.45", accept: ["9.45", "$9.45 each"],
    hints: [
      "A money total split into equal shares - multiply or divide? Does the decimal answer make sense for money?",
      "Divide by place value: 54 / 6 = 9 dollars, remainder $2.70. Trade into cents: 270 cents / 6 = 45 cents. So each share is 9 dollars and 45 cents.",
      "$56.70 / 6 = $9.45.",
    ],
    wrongFeedback:
      "A money total split equally is division, and money keeps its decimals: $56.70 / 6 = $9.45 for each friend.",
  },
  {
    n: 8, type: "short",
    question: "A baker packs 144 muffins into boxes of 12. Each full box sells for $5.50. How much money do all the boxes bring in?",
    answer: "$66.00", accept: ["66", "66.00", "$66"],
    hints: [
      "What must you find BEFORE you can use the $5.50 price?",
      "Step 1 is a division: 144 / 12 = 12 boxes. Step 2 is a multiplication on the place-value chart: 12 x $5.50. Estimate the check: 12 x $5 = $60, so the answer is a little above $60.",
      "144 / 12 = 12 boxes; 12 x $5.50 = $66.00.",
    ],
    wrongFeedback:
      "You multiplied before you knew how many boxes there are. The price is per BOX, not per muffin. First divide to find the boxes (144 / 12 = 12), then multiply by the price per box.",
  },
  {
    n: 9, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Leo shares $25 equally among 4 friends and says: \"25 / 4 = 62.5, so each friend gets $62.50.\" Find Leo's mistake and write the correct amount.",
    answer: "$6.25", accept: ["6.25", "$6.25 each", "25 / 4 = $6.25"],
    hints: [
      "Estimate before you judge: about how much should each share be if 4 shares must add back to $25?",
      "Reverse-check on the number line: multiply Leo's answer back - 4 x $62.50 = $250. That is ten times the money Leo actually had. Now divide 25 by 4 by place value: 6 ones, remainder 1 -> 10 tenths / 4 = 2, remainder 2 -> 20 hundredths / 4 = 5.",
      "25 / 4 = $6.25.",
    ],
    wrongFeedback:
      "Check the size by multiplying back: 4 x $62.50 is $250 - ten times the money in the problem. The digits are nearly right; the point belongs one place over: $6.25.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - multi-step money",
    question: "Sara buys 3 games at $12.75 each and pays with a $50 bill. How much change should she get?",
    answer: "$11.75", accept: ["11.75", "$11.75 change"],
    hints: [
      "What two steps does this problem need, and in which order?",
      "Step 1, multiply on the place-value chart: 3 x $12.75 - 3 x 12 = 36 dollars, 3 x 75 cents = 225 cents = $2.25, so the games cost $38.25. Estimate the change: $50 - about $38 is about $12.",
      "3 x $12.75 = $38.25; $50.00 - $38.25 = $11.75.",
    ],
    wrongFeedback:
      "Two steps in story order: cost first, change second. 3 x $12.75 = $38.25; $50.00 - $38.25 = $11.75. Estimate the change at about $12 before you trust the exact cents.",
    visual: {
      kind: "numberLine", min: 0, max: 50, step: 10,
      points: [
        { value: 38.25, label: "games: $38.25" },
        { value: 50, label: "$50 bill" },
      ],
      bracket: { from: 38.25, to: 50, label: "change: ?" },
      caption: "Step 1: the games cost 3 × $12.75 = $38.25. Step 2: Sara's change is the gap from the games point up to her $50 bill.",
    },
  },
];
