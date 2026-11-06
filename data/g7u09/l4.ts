// Lesson G7U09 L4 - transcribed from curriculum/content/G7U09-L4-constructing-circle-graphs.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const G7U09L4_GOAL =
  "I can turn each percent into a central angle: percent x 360°.";

export const G7U09L4_VOCAB = [
  { term: "Circle graph", def: "a graph that shows data as parts of one whole, drawn as sectors of a circle. Also called a pie chart." },
  { term: "Sector", def: "one slice of the circle, standing for one category of the data." },
  { term: "Central angle", def: "the angle at the centre of the circle that opens up a sector. It decides how big the slice is." },
  { term: "Percent of 360°", def: "how a category's share becomes its angle: central angle = percent x 360°. For example, 25% of 360° = 90°." },
];

export const G7U09L4_TEACHING = {
  workedExample:
    "A survey asked students their favourite season. Results: Spring 25%, Summer 50%, Fall 15%, Winter 10%. Step 1: Check the shares: 25 + 50 + 15 + 10 = 100%. Good - the parts make the whole. Step 2: The whole circle is 360°, so each category gets its percent OF 360°: Spring: 25% x 360° = 90°. Summer: 50% x 360° = 180°. Fall: 15% x 360° = 54°. Winter: 10% x 360° = 36°. Step 3: Check the angles: 90 + 180 + 54 + 36 = 360°. Good. Step 4: Draw each sector with a protractor and label it with the category name AND its percent. A sector without a label is just a slice. Say it plainly: the angle is NOT the percent with a degree sign stuck on. 10% of the circle is 36°, because the angle is 10% of the whole 360°.",
  selfExplanation: {
    prompt: "Why do we multiply the percent by 360°?",
    choices: [
      "The category owns that percent of the whole circle, and the whole circle is 360°",
      "Because every percent is worth 3.6 degrees, and 100 x 3.6 = 360",
    ],
    answer: "The category owns that percent of the whole circle, and the whole circle is 360°",
  },
  paired:
    "Favourite pets: Dogs 40%, Cats 30%, Fish 20%, Birds 10%. Find the four central angles. -> Dogs 144°, Cats 108°, Fish 72°, Birds 36° (sum 360°)",
  faded:
    "\"Snacks: Chips 35%, Fruit 30%, Cookies 20%, Other 15%. The Chips sector: 35% x 360° = ___.\" -> 126°",
  visuals: {
    workedExample: {
      kind: "circle",
      sectors: [
        { angle: 90, label: "Spring 25% — 90°" },
        { angle: 180, label: "Summer 50% — 180°" },
        { angle: 54, label: "Fall 15% — 54°" },
        { angle: 36, label: "Winter 10% — 36°" },
      ],
      caption: "Each angle is the percent OF 360°: 25% → 90°, 50% → 180°, 15% → 54°, 10% → 36°. The angles sum to 360° — check passed.",
    } satisfies VisualSpec,
    paired: {
      kind: "circle",
      sectors: [
        { angle: 144, label: "Dogs 40% — 144°" },
        { angle: 108, label: "Cats 30% — 108°" },
        { angle: 72, label: "Fish 20% — 72°" },
        { angle: 36, label: "Birds 10% — 36°" },
      ],
      caption: "40% of 360° is 144° — the angle is never the percent with a degree sign stuck on.",
    } satisfies VisualSpec,
  },
};

export const G7U09L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A category makes up 50% of a circle graph. What is its central angle?",
    answer: "180°", accept: ["180"],
    hints: [
      "The angle is the percent OF something - of what?",
      "The whole circle is 360°, and 50% means half of it.",
      "50% x 360° = 180°.",
    ],
    wrongFeedback:
      "The angle is the percent OF the whole circle: 50% x 360° = 180°. Half of the data owns half of the circle.",
  },
  {
    n: 2, type: "short",
    question: "A category makes up 25% of a circle graph. What is its central angle?",
    answer: "90°", accept: ["90"],
    hints: [
      "What fraction of the circle is 25%?",
      "25% is one quarter; a quarter of 360° is a right angle.",
      "25% x 360° = 90°.",
    ],
    wrongFeedback:
      "25% is one quarter, and a quarter of 360° is 90°. The angle is the percent taken of 360° - never the percent number wearing a degree sign.",
  },
  {
    n: 3, type: "mc",
    question: "A category is 10% of the data. Its sector's central angle is:",
    choices: ["10°", "36°", "100°", "3.6°"], answer: "36°",
    hints: [
      "Is the angle just the percent with a degree sign? What is the angle a percent OF?",
      "The whole circle is 360°; take 10% of 360°.",
      "10% x 360° = 36°. (Option A is the classic trap.)",
    ],
    wrongFeedback:
      "The angle is not the percent with a degree sign. The sector owns that percent OF the whole circle: angle = percent x 360°. 10% of 360° is 36°.",
  },
  {
    n: 4, type: "short",
    question: "A category makes up 45% of a circle graph. Find its central angle.",
    answer: "162°", accept: ["162"],
    hints: [
      "Set it up as a percent of 360°.",
      "45% is close to one half - your answer should be a bit less than 180°. Compute 45% of 360°: 10% is 36°, so 40% is 144° and 5% is 18°.",
      "144° + 18° = 162°.",
    ],
    wrongFeedback:
      "Take the percent of 360°: 45% x 360° = 162°. Build it in pieces if needed: 10% is 36°, so 40% is 144° and 5% is 18° - 144 + 18 = 162.",
  },
  {
    n: 5, type: "short",
    question: "In a survey of 40 students, 10 students chose swimming as their favourite activity. For a circle graph of this survey, find the percent and the central angle for swimming.",
    answer: "25%, angle 90°", accept: ["25%; 90°", "25%, 90"],
    hints: [
      "Two steps: count -> percent -> angle. What is the whole here?",
      "The whole is 40 students; swimming's share is 10/40. Simplify: 10/40 = 25%.",
      "Percent 25%; angle = 25% x 360° = 90°.",
    ],
    wrongFeedback:
      "10 students is a count, not a share. Divide by the total first: 10 out of 40 is 25%, and only a percent can become an angle.",
  },
  {
    n: 6, type: "mc",
    question: "In any complete circle graph, the percents of all the sectors must add to:",
    choices: ["180%", "360%", "100%", "90%"], answer: "100%",
    hints: [
      "The circle stands for the whole data set - the whole is always what percent?",
      "Parts of one whole add to the whole: the whole is 100%. (It is the ANGLES that add to 360°.)",
      "Percents add to 100%.",
    ],
    wrongFeedback:
      "The sectors are parts of ONE whole, so their percents add to the whole: 100%. (It is the ANGLES that add to 360° - the two checks use different totals.)",
  },
  {
    n: 7, type: "short",
    question:
      "A breakfast survey asked 20 students what they ate: Eggs 5, Cereal 8, Toast 4, Fruit 3. For a circle graph, find each category's percent and central angle, label each sector, and show both checks.",
    answer: "Eggs 25% -> 90°; Cereal 40% -> 144°; Toast 20% -> 72°; Fruit 15% -> 54°",
    accept: ["Eggs 90°, Cereal 144°, Toast 72°, Fruit 54°", "90°, 144°, 72°, 54°"],
    hints: [
      "What is the whole, and what are the two conversions every category needs?",
      "The whole is 20 students. Each count / 20 gives the percent (5/20 = 25% to get you started); each percent x 360° gives the angle.",
      "Eggs 25% -> 90°; Cereal 40% -> 144°; Toast 20% -> 72°; Fruit 15% -> 54°. Percents sum to 100 and angles to 360 - both checks pass.",
    ],
    wrongFeedback:
      "Your angles must add to 360°. Recompute each percent x 360° and check the percents sum to 100 first.",
    visual: {
      kind: "circle",
      sectors: [
        { angle: 90, label: "Eggs — 5 students" },
        { angle: 144, label: "Cereal — 8 students" },
        { angle: 72, label: "Toast — 4 students" },
        { angle: 54, label: "Fruit — 3 students" },
      ],
      caption: "The sectors are drawn to size. Each angle is its percent of 360° — work them out and check they sum to 360°.",
    } satisfies VisualSpec,
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Jae says: \"This category is 30% of the data, so its sector angle is 30°. 30% just means 30.\" Find Jae's mistake and give the correct angle.",
    answer: "108°", accept: ["30% x 360° = 108°", "108"],
    hints: [
      "Jae's angle would only be right if the whole circle were 100°. Is it?",
      "A percent is a share of a whole. For a circle graph the whole is 360°, so take 30% of 360°.",
      "30% x 360° = 108°, not 30°.",
    ],
    wrongFeedback:
      "The angle is not the percent with a degree sign. The sector owns that percent OF the whole circle: angle = percent x 360°. 30% of 360° is 108°.",
  },
  {
    n: 9, type: "short",
    question: "Fifty students were asked about their main way to get to school, and 15 said they take the bus. For a circle graph, find the percent and the central angle for \"Bus.\"",
    answer: "30%, angle 108°", accept: ["30%; 108°", "30%, 108"],
    hints: [
      "Start from the count - what must it become before it can be an angle?",
      "Share of the whole: 15 out of 50 students. 15/50 = 30%.",
      "Percent 30%; angle = 30% x 360° = 108°.",
    ],
    wrongFeedback:
      "Two steps: count to percent first - 15 out of 50 students is 30% - then percent to angle: 30% x 360° = 108°. A count cannot become an angle until it is a percent of the whole.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - full construction from counts",
    question:
      "A breakfast survey asked 20 students what they ate: Eggs 5, Cereal 8, Toast 4, Fruit 3. For a circle graph, find the percent and the central angle for Eggs and for Cereal.",
    answer: "Eggs 25% -> 90°; Cereal 40% -> 144°",
    accept: ["Eggs 90°, Cereal 144°", "90°, 144°", "25%, 90°; 40%, 144°"],
    hints: [
      "What is the whole, and what are the two conversions each of these categories needs?",
      "The whole is 20 students. Each count / 20 gives the percent (5/20 = 25% to get you started); each percent x 360° gives the angle.",
      "Eggs 25% -> 90°; Cereal 40% -> 144°.",
    ],
    wrongFeedback:
      "Work one category at a time, count -> percent -> angle. Eggs: 5 out of 20 students is 25%, and 25% x 360° = 90°. Cereal: 8 out of 20 is 40%, and 40% x 360° = 144°. A count is not an angle until it has been through the percent.",
    visual: {
      kind: "circle",
      sectors: [
        { angle: 90, label: "Eggs — 5 students" },
        { angle: 144, label: "Cereal — 8 students" },
        { angle: 72, label: "Toast — 4 students" },
        { angle: 54, label: "Fruit — 3 students" },
      ],
      caption: "20 students in all. Each sector's share of the circle is its share of the 20 — percents first, then angles.",
    } satisfies VisualSpec,
  },
];
