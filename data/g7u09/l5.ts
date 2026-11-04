// Lesson G7U09 L5 - transcribed from curriculum/content/G7U09-L5-interpreting-circle-graphs.md
import type { PracticeItem } from "../u04";

export const G7U09L5_GOAL =
  "I can read a circle graph to solve problems: turn a percent into a number of people or items, turn a central angle back into a percent, compare sectors, and combine sectors - all from the labels given in the graph.";

export const G7U09L5_VOCAB = [
  { term: "Interpret", def: "to read a graph and answer questions from it: what it shows, how big each part is, and what the numbers mean." },
  { term: "Sector label", def: "the text on or beside a sector giving its category and its percent or angle. The label is where every answer starts." },
  { term: "Estimate", def: "to judge a value that is close to exact, like seeing that a sector is a little more than a quarter of the circle, so a little more than 25%." },
  { term: "Combine sectors", def: "to add the percents of two or more sectors when a question asks about them together." },
];

export const G7U09L5_TEACHING = {
  workedExample:
    "A circle graph shows how 200 students chose their lunch: Pizza 40%, Sandwich 25%, Salad 20%, Pasta 15%. Step 1: Every answer starts at the label and the total. The total is 200 students. Step 2: Pizza: 40% of 200 = 80 students. Sandwich: 25% of 200 = 50. Salad: 20% of 200 = 40. Pasta: 15% of 200 = 30. Step 3: Check: 80 + 50 + 40 + 30 = 200. Every student is counted exactly once. Model both ways: the circle with its four labelled sectors, AND a table with columns category / percent / count, filled in from the graph. Say it plainly: a percent on a graph is not an answer until you apply it to the total. 40% means nothing countable until you know \"40% of how many?\"",
  selfExplanation: {
    prompt: "Why do you need the total number of students before you can say how many chose pizza?",
    choices: [
      "The sector only gives a share (40%); the count is that share of the total",
      "Bigger graphs always have more pizza",
    ],
    answer: "The sector only gives a share (40%); the count is that share of the total",
  },
  paired:
    "A circle graph shows how 120 students get to school: Bus 50%, Walk 30%, Car 20%. How many students use each? -> Bus 60, Walk 36, Car 24 (sum 120)",
  faded:
    "\"A sector has central angle 90°. As a percent that is 90 / 360 = 25%. Out of 80 students, that sector stands for 25% x 80 = ___ students.\" -> 20 students",
};

export const G7U09L5_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A circle graph of 100 students shows \"Sports\" with 35%. How many students chose Sports?",
    answer: "35 students", accept: ["35"],
    hints: [
      "The percent must be applied to the total - what is the total here?",
      "35% of 100 students.",
      "35% x 100 = 35 students.",
    ],
    wrongFeedback:
      "35% is a share, not a number of students. Multiply the share by the total: 35% of the total is the count.",
  },
  {
    n: 2, type: "short",
    question: "A sector of a circle graph has a central angle of 72°. What percent of the data does it represent?",
    answer: "20%", accept: ["20", "1/5", "0.2"],
    hints: [
      "Percent is the share of the whole circle - the angle out of how many degrees?",
      "Share = 72 / 360.",
      "72/360 = 1/5 = 20%.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A circle graph shows favourite activities: Reading 15%, Games 45%, Sports 25%, Music 15%. Which activity was chosen by the most students?",
    choices: ["Reading", "Games", "Sports", "Music"], answer: "Games",
    hints: [
      "\"Most students\" means the biggest share - compare the four percents.",
      "45% is larger than 25% and both 15%s.",
      "Games, at 45%, is the largest sector.",
    ],
    wrongFeedback:
      "Do not trust the drawing - read the labels. The percents (or angles) tell you which sector is biggest, and by how much.",
  },
  {
    n: 4, type: "short",
    question: "A circle graph represents 300 people. The \"Travel\" sector is 30%. How many people does it represent?",
    answer: "90 people", accept: ["90"],
    hints: [
      "Share x total. What is 10% of 300, to build from?",
      "10% of 300 = 30, so 30% is three times that.",
      "30% x 300 = 90 people.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A circle graph shows 60 kg of fruit sold: Apples 25%, Bananas 35%, Oranges 40%. How many kilograms of bananas were sold?",
    answer: "21 kg", accept: ["21"],
    hints: [
      "Find the bananas sector's percent, then apply it to the total mass.",
      "Bananas: 35% of 60 kg. 10% of 60 is 6, so 30% is 18 and 5% is 3.",
      "35% x 60 = 21 kg.",
    ],
  },
  {
    n: 6, type: "mc",
    question: "A sector has a central angle of 270°. What percent of the data does it represent?",
    choices: ["27%", "75%", "90%", "33%"], answer: "75%",
    hints: [
      "Convert the angle to a share of 360°.",
      "270 out of 360 - that is three quarters of the circle.",
      "270/360 = 3/4 = 75%.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A circle graph of 80 pets shows Cats 30% and Dogs 45%. How many more dogs than cats are there?",
    answer: "12 more dogs", accept: ["12"],
    hints: [
      "This is a comparison - you will need two counts and a subtraction.",
      "Dogs: 45% x 80 = 36. Cats: 30% x 80 = 24.",
      "36 - 24 = 12.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Mia looks at a sector labelled with a central angle of 36° and says: \"That sector is 36% of the students.\" Find Mia's mistake and give the correct percent.",
    answer: "10%", accept: ["36/360 = 10%", "10", "1/10"],
    hints: [
      "36° is an angle. A percent is a share out of 100 - what is this sector's share out of 360?",
      "Share = 36 / 360 = 1/10.",
      "1/10 = 10%, not 36%. The degree label and the percent are different languages for the share, and they are only equal if the whole were 100°.",
    ],
    wrongFeedback:
      "36° is an angle, not a percent. The percent is the angle's share of the whole circle: 36 / 360 = 10%.",
  },
  {
    n: 9, type: "short",
    question: "A town survey of 500 people is shown in a circle graph. The \"Recycling\" sector is 18%. How many people does it represent?",
    answer: "90 people", accept: ["90"],
    hints: [
      "Share x total: 18% of 500.",
      "10% of 500 = 50 and 8% of 500 = 40.",
      "50 + 40 = 90 people. (Or 18% x 500 = 90.)",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - angles to percents to counts",
    question:
      "A circle graph shows the favourite colours of 80 students. The sector angles are: Red 162°, Blue 90°, Green 72°, Yellow 36°. (a) State each colour's percent. (b) How many students chose the most popular colour?",
    answer: "(a) Red 45%, Blue 25%, Green 20%, Yellow 10%. (b) Red: 36 students",
    accept: ["45%, 25%, 20%, 10%; 36 students", "Red 45%, Blue 25%, Green 20%, Yellow 10%; Red 36"],
    hints: [
      "Two conversions again, in reverse order to L4: angle -> percent -> count. What do you divide each angle by?",
      "Divide each angle by 360: 162 / 360 = 0.45 to get you started. The largest angle gives the most popular colour.",
      "Red 45%, Blue 25%, Green 20%, Yellow 10%. Most popular is Red: 45% of 80 = 36 students.",
    ],
  },
];
