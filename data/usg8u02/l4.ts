// Lesson USG8U02 L4 - CCSS 8.SP.A.4 (two-way tables; relative frequencies;
// using row/column percents to judge association between two categorical variables)
import type { PracticeItem } from "../u04";
import type { USG8U02LessonData } from "./index";

export const USG8U02L4_GOAL =
  "I can read a two-way table, compute row percents, and use them to judge whether two categorical variables are associated.";

export const USG8U02L4_VOCAB = [
  { term: "Two-way table", def: "a table organizing counts by two categorical variables at once - like housing type (rows) against pet ownership (columns)." },
  { term: "Relative frequency", def: "a count expressed as a fraction or percent of a total: 36 of 60 is 60%. Percents let you compare groups of different sizes fairly." },
  { term: "Row percent", def: "each cell divided by its ROW total: 'of the students who live in houses, what percent have a dog?'" },
  { term: "Association (categorical)", def: "when the row percents differ a lot across rows, the variables are associated: one group's rate is much higher than the other's. Near-equal percents suggest little or no association." },
];

const SPORT = {
  kind: "ratioTable" as const,
  rowLabels: ["Soccer", "Basketball"] as [string, string],
  columns: [
    { top: "28", bottom: "22" },
    { top: "18", bottom: "32" },
  ],
  caption: "Favorite sport by grade. Columns are Grade 7 (28 soccer, 22 basketball) and Grade 8 (18 soccer, 32 basketball) - 50 students in each grade. Grade 7: 28/50 = 56% chose soccer. Grade 8: 18/50 = 36% chose soccer.",
};

export const USG8U02L4_TEACHING: USG8U02LessonData["teaching"] = {
  workedExample:
    "A survey asks 100 students their grade and favorite sport. Grade 7 (50 students): 28 chose soccer, 22 basketball. Grade 8 (50 students): 18 chose soccer, 32 basketball. Raw counts can mislead when group sizes differ, so convert each row to PERCENTS of its row total: Grade 7 soccer rate = 28/50 = 56%. Grade 8 soccer rate = 18/50 = 36%. Compare: 56% vs 36% is a big difference, so grade and favorite sport appear ASSOCIATED - seventh graders favor soccer much more than eighth graders do. If the percents had come out nearly equal (like 51% vs 49%), that would suggest little or no association. The method: never compare raw counts across unequal groups - compare percents within each row (or column).",
  selfExplanation: {
    prompt: "To compare two groups of different sizes in a two-way table, you should compare:",
    choices: ["The raw counts", "The percents within each group", "Only the larger group's counts"],
    answer: "The percents within each group",
  },
  paired:
    "Of 40 boys, 10 chose art. Of 80 girls, 20 chose art. Compare the rates. -> Boys: 10/40 = 25%. Girls: 20/80 = 25%. The percents are equal, so there is no association here - the bigger raw count for girls is just the bigger group.",
  faded:
    "\"18 of 60 students is ___%. To judge association, compare ___ across the rows, not raw counts.\" -> 30; percents",
  visuals: {
    workedExample: SPORT,
  },
};

export const USG8U02L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Use this table for Questions 1-4. Students were asked about pets. HOUSE row: 36 have a dog, 24 have no dog (60 students). APARTMENT row: 12 have a dog, 48 have no dog (60 students). How many students in all have a dog?",
    answer: "48", accept: ["48 students"],
    hints: [
      "Add the 'have a dog' cells from both rows.",
      "House row: 36 have a dog. Apartment row: 12 have a dog.",
      "36 + 12 = ?",
    ],
    wrongFeedback: "Add down the dog column: 36 + 12 = 48 students in all have a dog.",
  },
  {
    n: 2, type: "short",
    question: "From the same table: what percent of HOUSE students have a dog?",
    answer: "60%", accept: ["60", "60 percent"],
    hints: [
      "House students with a dog: 36. Total house students: 60.",
      "Compute 36/60 as a percent.",
      "36/60 = 0.6.",
    ],
    wrongFeedback: "36 of 60 house students have a dog: 36/60 = 60%.",
  },
  {
    n: 3, type: "short",
    question: "From the same table: what percent of APARTMENT students have a dog?",
    answer: "20%", accept: ["20", "20 percent"],
    hints: [
      "Apartment students with a dog: 12. Total apartment students: 60.",
      "Compute 12/60 as a percent.",
      "12/60 = 0.2.",
    ],
    wrongFeedback: "12 of 60 apartment students have a dog: 12/60 = 20%.",
  },
  {
    n: 4, type: "mc",
    question: "Using Questions 2 and 3 (house 60% vs apartment 20% have dogs), what is the correct conclusion?",
    choices: [
      "Housing type and dog ownership show no association",
      "House students are more likely to have a dog - the variables appear associated",
      "Apartment students are more likely to have a dog",
      "Nothing can be concluded from percents",
    ],
    answer: "House students are more likely to have a dog - the variables appear associated",
    hints: [
      "Compare the two row percents: 60% versus 20%.",
      "A large gap between row percents signals association.",
      "Which group's rate is higher?",
    ],
    wrongFeedback: "60% vs 20% is a large difference: house students are much more likely to have a dog, so housing type and dog ownership appear associated.",
  },
  {
    n: 5, type: "short",
    question: "In a survey of 200 adults, 80 prefer tea. What percent prefer tea?",
    answer: "40%", accept: ["40", "40 percent"],
    hints: [
      "Percent = count divided by total, times 100.",
      "80/200 = 0.4.",
      "Write 0.4 as a percent.",
    ],
    wrongFeedback: "80/200 = 40% of the adults prefer tea.",
  },
  {
    n: 6, type: "short",
    question: "A row of a two-way table has a total of 80 students, and 20 of them chose 'band' as their activity. What is the row percent for band?",
    answer: "25%", accept: ["25", "25 percent"],
    hints: [
      "Row percent = cell divided by the row total.",
      "20/80 = 0.25.",
      "Write 0.25 as a percent.",
    ],
    wrongFeedback: "20/80 = 25% of the row chose band.",
  },
  {
    n: 7, type: "mc",
    question: "Two groups' rates for preferring online homework are 51% (Group A) and 49% (Group B). The best conclusion is:",
    choices: [
      "Strong association - Group A prefers it much more",
      "Little or no association - the percents are nearly equal",
      "Group B prefers it more",
      "The groups must have different sizes",
    ],
    answer: "Little or no association - the percents are nearly equal",
    hints: [
      "Association is judged by the SIZE of the gap between percents.",
      "51% and 49% differ by only 2 percentage points.",
      "Nearly equal percents mean the variable makes little difference.",
    ],
    wrongFeedback: "51% vs 49% is nearly equal, suggesting little or no association between group and preference.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A report says: 'School Y has MORE students who bike to school (90) than School X (45), so Y students are more likely to bike.' But Y has 200 students and X has 50. Find the report's mistake: which school's students are actually more likely to bike, and what are the two percents?",
    answer: "School X - X's rate is 90% vs Y's 45%",
    accept: ["school x: 90% vs 45%", "x is more likely: 90% vs 45%", "X (90%) over Y (45%)"],
    hints: [
      "Raw counts mislead when totals differ. Convert both to percents.",
      "Y: 90 of 200. X: 45 of 50.",
      "90/200 = 45%. 45/50 = 90%. Now compare.",
    ],
    wrongFeedback:
      "The report compared raw counts from unequal groups. As percents: School Y's rate is 90/200 = 45%, while School X's rate is 45/50 = 90%. School X's students are far more likely to bike - the opposite conclusion.",
  },
  {
    n: 9, type: "short",
    question: "Of 150 surveyed commuters, 60 take the bus. What percent take the bus?",
    answer: "40%", accept: ["40", "40 percent"],
    hints: [
      "Percent = 60/150 as a percent.",
      "60/150 = 0.4.",
      "Write 0.4 as a percent.",
    ],
    wrongFeedback: "60/150 = 40% of the commuters take the bus.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A survey of 80 students records free-time preference. BOYS (40): 24 chose video games, 16 chose sports. GIRLS (40): 14 chose video games, 26 chose sports. (a) What percent of boys chose video games? (b) What percent of girls chose video games?",
    answer: "(a) 60% (b) 35%", accept: ["60%; 35%", "(a) 60 percent. (b) 35 percent."],
    hints: [
      "For (a): boys choosing games / total boys = 24/40.",
      "24/40 = 0.6.",
      "For (b): 14/40 = 0.35.",
    ],
    wrongFeedback:
      "(a) 24/40 = 60% of boys chose video games. (b) 14/40 = 35% of girls chose video games. The 25-point gap suggests gender and free-time preference are associated in this survey.",
  },
];
