// Lesson G7U09 L5 - transcribed from curriculum/content/G7U09-L5-interpreting-circle-graphs.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U09L5_GOAL =
  "I can use a circle graph's labels and total to find counts.";

export const G7U09L5_VOCAB = [
  { term: "Interpret", def: "to read a graph and answer questions from it: what it shows, how big each part is, and what the numbers mean." },
  { term: "Sector label", def: "the text on or beside a sector giving its category and its percent or angle. The label is where every answer starts." },
  { term: "Estimate", def: "to judge a value that is close to exact, like seeing that a sector is a little more than a quarter of the circle, so a little more than 25%." },
  { term: "Combine sectors", def: "to add the percents of two or more sectors when a question asks about them together." },
];

export const G7U09L5_TEACHING = {
  workedExample:
    "A circle graph shows how 200 students chose their lunch: Pizza 40%, Sandwich 25%, Salad 20%, Pasta 15%. Step 1: Every answer starts at the label and the total. The total is 200 students. Step 2: Pizza: 40% of 200 = 80 students. Sandwich: 25% of 200 = 50. Salad: 20% of 200 = 40. Pasta: 15% of 200 = 30. Step 3: Check: 80 + 50 + 40 + 30 = 200. Every student is counted exactly once. Say it plainly: a percent on a graph is not an answer until you apply it to the total. 40% means nothing countable until you know \"40% of how many?\"",
  selfExplanation: {
    prompt: "Why do you need the total number of students before you can say how many chose pizza?",
    choices: [
      "The sector only gives a share (40%); the count is that share of the total",
      "Because 40% of a larger total is always 80 students",
    ],
    answer: "The sector only gives a share (40%); the count is that share of the total",
  },
  paired:
    "A circle graph shows how 120 students get to school: Bus 50%, Walk 30%, Car 20%. How many students use each? -> Bus 60, Walk 36, Car 24 (sum 120)",
  faded:
    "\"A sector has central angle 90°. As a percent that is 90 / 360 = 25%. Out of 80 students, that sector stands for 25% x 80 = ___ students.\" -> 20 students",
  visuals: {
    workedExample: {
      kind: "circle",
      sectors: [
        { angle: 144, label: "Pizza 40%" },
        { angle: 90, label: "Sandwich 25%" },
        { angle: 72, label: "Salad 20%" },
        { angle: 54, label: "Pasta 15%" },
      ],
      caption: "200 students stand behind this graph. 40% of 200 is 80 pizza choosers — a percent means nothing countable until you apply it to the total.",
    } satisfies VisualSpec,
    paired: {
      kind: "circle",
      sectors: [
        { angle: 180, label: "Bus 50%" },
        { angle: 108, label: "Walk 30%" },
        { angle: 72, label: "Car 20%" },
      ],
      caption: "Of 120 students: half ride the bus — 60. Walk 36, car 24; the counts sum to 120.",
    } satisfies VisualSpec,
  },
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
    wrongFeedback:
      "A percent is the share of the whole circle: 72 / 360 = 1/5 = 20%. The angle is a share of 360°, not of 100.",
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
      "Read the labels, not the slice sizes: the percents tell you which sector is biggest. Games has 45% - larger than Sports (25%) and larger than Reading and Music (15% each).",
    visual: {
      kind: "circle",
      sectors: [
        { angle: 54, label: "Reading 15%" },
        { angle: 162, label: "Games 45%" },
        { angle: 90, label: "Sports 25%" },
        { angle: 54, label: "Music 15%" },
      ],
      caption: "The biggest sector is the most chosen. Read its label.",
    } satisfies VisualSpec,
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
    wrongFeedback:
      "Apply the share to the total: 30% of 300 people. Build from 10%: 10% of 300 = 30, so 30% is 90 people.",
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
    wrongFeedback:
      "Apply the bananas share to the total mass: 35% of 60 kg. 10% of 60 is 6, so 30% is 18 and 5% is 3: 18 + 3 = 21 kg.",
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
    wrongFeedback:
      "Convert the angle to a share of 360°: 270 / 360 = 3/4 = 75%. Three quarters of the circle is 75% of the data.",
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
    wrongFeedback:
      "Find both counts before comparing: dogs 45% of 80 = 36; cats 30% of 80 = 24. The difference is 36 - 24 = 12 more dogs. Comparing the percents alone (45 - 30 = 15) answers a different question.",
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
    question: "A circle graph shows the favourite colours of 80 students. The sector angles are: Red 162°, Blue 90°, Green 72°, Yellow 36°. State each colour's percent.",
    answer: "Red 45%, Blue 25%, Green 20%, Yellow 10%", accept: ["45%, 25%, 20%, 10%"],
    hints: [
      "Each percent is that angle's share of the whole circle - divide each angle by what?",
      "Red to start you: 162 / 360 = 0.45 = 45%. The four percents must sum to 100%.",
      "Red 45%, Blue 25%, Green 20%, Yellow 10%.",
    ],
    wrongFeedback:
      "Each percent is the angle's share of the whole 360°: divide each angle by 360. Red: 162 / 360 = 45%; Blue: 90 / 360 = 25%; Green: 72 / 360 = 20%; Yellow: 36 / 360 = 10%. Check: the percents sum to 100.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - angles to percents to counts",
    question:
      "A circle graph shows the favourite colours of 80 students. The Red sector has central angle 162°. How many students chose Red?",
    answer: "36 students", accept: ["36"],
    hints: [
      "Two conversions: angle -> percent -> count. What is the Red sector's share of the whole circle?",
      "162 / 360 = 45%, so Red stands for 45% of the 80 students.",
      "45% x 80 = 36 students.",
    ],
    wrongFeedback:
      "Two conversions, in order. Angle to percent: 162 / 360 = 45%. Percent to count: 45% of 80 students = 36 students. An answer of 45 has stopped after the first conversion - a percent is not yet a number of students.",
    visual: {
      kind: "circle",
      sectors: [
        { angle: 162, label: "Red — 162°" },
        { angle: 90, label: "Blue — 90°" },
        { angle: 72, label: "Green — 72°" },
        { angle: 36, label: "Yellow — 36°" },
      ],
      caption: "Angles are given; percents are angles out of 360°. Red's 162° is the largest share of the 80 students.",
    } satisfies VisualSpec,
  },
];
