// Lesson G8U11 L3 - transcribed from curriculum/content/G8U11-distribution-shape.md
import type { PracticeItem } from "../u04";
import type { G8U11LessonData } from "./index";

export const G8U11L3_GOAL =
  "I can represent categorical data in a circle graph: turn counts into percents of the whole, turn each percent into a central angle (percent x 360°), draw and label every sector - and check that the percents sum to 100% and the angles sum to 360°. Each sector is PROPORTIONAL: its share of the circle equals its share of the data.";

export const G8U11L3_VOCAB = [
  { term: "Categorical data", def: "data sorted into categories (ways to travel, favourite fruits). This is the kind of data a circle graph shows." },
  { term: "Sector", def: "one slice of the circle, standing for one category." },
  { term: "Central angle", def: "the angle at the centre of the circle that opens up a sector; it decides how big the slice is." },
  { term: "Proportional", def: "each sector's angle is the same fraction of 360° as its category is of the whole data: a category with twice the percent gets twice the angle." },
];

export const G8U11L3_TEACHING: G8U11LessonData["teaching"] = {
  workedExample:
    "A survey of 200 students asked how they get to school. Results: Walk 35%, Bus 30%, Car 25%, Bike 10%. Step 1: Check the shares: 35 + 30 + 25 + 10 = 100%. Good - the parts make the whole. Step 2: The whole circle is 360°, so each category gets its percent OF 360°: Walk: 35% x 360° = 126°. Bus: 30% x 360° = 108°. Car: 25% x 360° = 90°. Bike: 10% x 360° = 36°. Step 3: Check the angles: 126 + 108 + 90 + 36 = 360°. Good. Step 4: Draw each sector with a protractor and label it with the category name AND its percent. A sector without a label is just a slice. Say it plainly: the sectors are PROPORTIONAL - Walk has 3.5 times Bike's percent (35% vs 10%), and it gets exactly 3.5 times Bike's angle (126° vs 36°). That is what makes the graph honest.",
  selfExplanation: {
    prompt: "A category's percent doubles. What happens to its central angle?",
    choices: [
      "It doubles too, because the sector must stay proportional to the data",
      "Nothing - angles are fixed by the drawing",
      "Because a bigger percent needs a bigger circle, so the angle grows with the radius",
    ],
    answer: "It doubles too, because the sector must stay proportional to the data",
  },
  paired:
    "Favourite colour in a class: Red 20%, Blue 45%, Green 25%, Yellow 10%. Find the four central angles. -> Red 72°, Blue 162°, Green 90°, Yellow 36° (sum 360°)",
  faded:
    "\"Magazines are 15% of a library's loans. The sector angle: 15% x 360° = ___.\" -> 54°",
  visuals: {
    workedExample: {
      kind: "circle",
      sectors: [
        { angle: 126, label: "Walk 35%" },
        { angle: 108, label: "Bus 30%" },
        { angle: 90, label: "Car 25%" },
        { angle: 36, label: "Bike 10%" },
      ],
      caption: "The finished circle graph. Each sector is PROPORTIONAL: its angle is its percent of 360° — Walk 126°, Bus 108°, Car 90°, Bike 36° — and the angles check: 126 + 108 + 90 + 36 = 360°. Walk has 3.5 times Bike's percent, and exactly 3.5 times its angle.",
    },
    paired: {
      kind: "circle",
      sectors: [
        { angle: 72, label: "Red 20%" },
        { angle: 162, label: "Blue 45%" },
        { angle: 90, label: "Green 25%" },
        { angle: 36, label: "Yellow 10%" },
      ],
      caption: "The four sectors drawn to size: Red 72°, Blue 162°, Green 90°, Yellow 36° — each is its percent of 360°, and they sum to 360°. Blue, at 45%, takes just under half the circle.",
    },
  },
};

export const G8U11L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A category makes up 40% of a circle graph. What is its central angle?",
    answer: "144°", accept: ["144"],
    hints: [
      "The angle is the percent OF something. Of what?",
      "The whole circle is 360°. Picture the percent table with an angle column: angle = percent x 360°.",
      "Compute 40% of 360°: 10% is 36°, so 40% is four times that.",
    ],
    wrongFeedback:
      "The angle is the percent OF 360°, not the percent itself and not a percent of 100. 40% x 360° = 144°.",
  },
  {
    n: 2, type: "short",
    question: "A category makes up 5% of a circle graph. What is its central angle?",
    answer: "18°", accept: ["18"],
    hints: [
      "What is 10% of 360°? Start from that anchor.",
      "5% is half of 10%, so its angle is half of the 10% angle.",
      "10% x 360° = 36°, and half of 36° is your answer.",
    ],
    wrongFeedback:
      "Use the anchor: 10% of 360° is 36°. 5% is half of 10%, so the angle is half of 36°.",
  },
  {
    n: 3, type: "mc",
    question: "A category is 20% of the data. Its sector's central angle is:",
    choices: ["20°", "72°", "200°", "7.2°"], answer: "72°",
    hints: [
      "Is the angle just the percent with a degree sign? What is the angle a percent OF?",
      "The whole circle is 360°; take 20% of 360°.",
      "20% x 360° = 72° - find the option that says that.",
    ],
    wrongFeedback:
      "A sticks a degree sign on the percent. The angle is 20% OF the whole circle: 20% x 360° = 72°. (Option D divides by 100 twice.)",
  },
  {
    n: 4, type: "short",
    question: "In a class of 30 students, 12 chose drawing as their favourite activity. For a circle graph, find the percent and the central angle for drawing.",
    answer: "40%; 144°", accept: ["40%, angle 144°", "40% and 144°"],
    hints: [
      "Two conversions: count -> percent -> angle. What is the whole here?",
      "The whole is 30 students; drawing's share is 12/30. Simplify that fraction to a percent.",
      "12/30 = 40%; now 40% x 360° for the angle.",
    ],
    wrongFeedback:
      "Two steps. First the share: 12 out of 30 is 12/30 = 40% - a count is not a percent until it is divided by the total. Then the angle: 40% of 360°.",
  },
  {
    n: 5, type: "short",
    question: "In a survey of 60 students, 15 chose hockey as their favourite sport. For a circle graph of this survey, find the percent and the central angle for hockey.",
    answer: "25%; 90°", accept: ["25%, angle 90°", "25% and 90°"],
    hints: [
      "What fraction of the 60 students chose hockey?",
      "15/60 simplifies - divide top and bottom by 15. A quarter of the students means a quarter of the circle.",
      "Percent 25%; angle = 25% x 360° = a quarter of 360°.",
    ],
    wrongFeedback:
      "Start from the count: hockey's share is 15 out of 60 students. Simplify 15/60 to a percent first, then take that percent of 360°.",
  },
  {
    n: 6, type: "mc",
    question: "The central angles of all sectors in a complete circle graph must add to:",
    choices: ["100°", "180°", "360°", "90°"], answer: "360°",
    hints: [
      "The sectors tile the whole circle with no gaps. How many degrees in a full circle?",
      "Careful: two different totals live in this topic - the percents total 100, and the angles total the full circle.",
      "Angles total 360°; percents total 100%.",
    ],
    wrongFeedback:
      "It is the PERCENTS that add to 100. The angles tile the full circle, and a full circle is 360° - if your angles do not sum to 360°, a sector is the wrong size.",
  },
  {
    n: 7, type: "short",
    question: "Library loans last month: Fiction 45%, Non-fiction 25%, Comics 20%, Magazines 10%. Find the central angle for each sector, and check your work.",
    answer: "Fiction 162°, Non-fiction 90°, Comics 72°, Magazines 36°", accept: ["Fiction 162°, Non-fiction 90°, Comics 72°, Magazines 36°; the angles sum to 360°"],
    hints: [
      "Four angles, one repeated calculation - what is it?",
      "Build the table: percent x 360° for each row. Fiction: 45% x 360°.",
      "Fiction 162°, Non-fiction 90°, Comics 72°, Magazines 36° - then add them: the check must give 360°.",
    ],
    wrongFeedback:
      "One calculation, four times: each angle is the percent of 360°. 45% x 360° = 162° to start you. Then run the check: the four angles must total exactly 360°.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Sam converts 60% into an angle like this: \"60% of 100 is 60, so the sector angle is 60°.\" Find Sam's mistake and give the correct angle.",
    answer: "216°", accept: ["Sam took the percent of the wrong whole. A central angle is a percent OF 360° (the full circle), not of 100. Correct: 60% x 360° = 216°."],
    hints: [
      "Sam found 60% of 100. What SHOULD the percent be taken of, for a circle graph?",
      "The sectors of a graph must add up to a full circle. If every sector used \"percent of 100,\" the angles would sum to 100° - can sectors summing to 100° fill a circle?",
      "The whole is 360°: 60% x 360° = 216°.",
    ],
    wrongFeedback:
      "Ask: 60% of WHAT? Percents in a circle graph are shares of the circle, and the circle's whole is 360°. Sam's method would make all the sectors of every graph sum to 100° - but sectors must tile a full 360° circle.",
  },
  {
    n: 9, type: "short",
    question: "Of 80 students surveyed, 30 take the bus to school. For a circle graph, find the percent and the central angle for \"Bus.\"",
    answer: "37.5%; 135°", accept: ["37.5%, angle 135°", "37.5% and 135°"],
    hints: [
      "First make the count into a share: 30 out of 80 is what percent?",
      "30/80 = 3/8. As a percent that is 37.5%. Now the angle is that percent of 360°.",
      "37.5% x 360°: 3/8 of 360° = 3 x 45° = 135°.",
    ],
    wrongFeedback:
      "Share first: 30 out of 80 = 30/80 = 37.5%. Percents do not have to be whole numbers. Then 37.5% of 360°: work it as 3/8 of 360° = 135°.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A survey of 40 students asked how they get to school: Walk 14, Bus 12, Car 8, Bike 6. For a circle graph, find each category's percent and central angle, and show both checks.",
    answer: "Walk 35% -> 126°; Bus 30% -> 108°; Car 20% -> 72°; Bike 15% -> 54°", accept: ["Walk 35% -> 126°; Bus 30% -> 108°; Car 20% -> 72°; Bike 15% -> 54°. Checks: percents 35 + 30 + 20 + 15 = 100%; angles 126 + 108 + 72 + 54 = 360°.", "35%, 126°; 30%, 108°; 20%, 72°; 15%, 54°"],
    hints: [
      "What is the whole, and what two conversions does every category need?",
      "Each count / 40 gives the percent (14/40 = 35% to start you); each percent x 360° gives the angle.",
      "Walk 35% -> 126°; Bus 30% -> 108°; Car 20% -> 72°; Bike 15% -> 54°. Run both checks: percents to 100, angles to 360.",
    ],
    wrongFeedback:
      "Every category needs BOTH conversions: count / 40 for the percent, then percent x 360° for the angle. If a check fails, the mistake is in the conversion whose total failed - percents off 100 means a division went wrong; angles off 360 with percents at 100 means an angle multiplication went wrong.",
  },
];
