// Lesson ONG5U03 L1 - ON G5 D1.4 infographics with relative-frequency tables and stacked-bar graphs; D1.1 sampling techniques for a representative sample
import type { PracticeItem } from "../u04";
import type { ONG5U03LessonData } from "./index";

export const ONG5U03L1_GOAL = "I can build an infographic using a relative-frequency table and a stacked-bar graph, and explain which sampling techniques give a fair, representative sample.";

export const ONG5U03L1_VOCAB = [
  { term: "Relative frequency", def: "a category's share of the whole: its frequency divided by the total, often written as a fraction or a percent." },
  { term: "Stacked-bar graph", def: "one bar split into segments, one segment per category. All the segments together make the whole total." },
  { term: "Sample", def: "a smaller group chosen from a population to stand for the whole group." },
  { term: "Representative", def: "describing a sample that matches the population fairly - every part of the population has a fair chance to be included." },
];

export const ONG5U03L1_TEACHING: ONG5U03LessonData["teaching"] = {
  workedExample: "A school surveyed 40 students about travel to school: Bus 16, Walk 12, Car 8, Bike 4. Build a relative-frequency table: divide each frequency by the total, 40. Bus: 16/40 = 40%. Walk: 12/40 = 30%. Car: 8/40 = 20%. Bike: 4/40 = 10%. Check: 40 + 30 + 20 + 10 = 100% - relative frequencies must always total 100%. On a stacked-bar graph, one bar of length 40 is split into segments of 16, 12, 8 and 4, in the same proportions. Now the sampling question: these 40 students were picked by taking every 10th name from the whole school list. That is a fair technique - every student had an equal chance, and all grades are included - so the sample can represent the school. Asking only your friends would not: friends tend to live near each other and travel the same way. Relative frequency works because it compares shares of the whole, not raw counts.",
  selfExplanation: {
    prompt: "Why must the percents in a relative-frequency table add to 100%?",
    choices: ["Because 100 is the school's favourite number", "Because every category in the table must always have exactly the same percent as every other category", "Because the categories together make up the whole group surveyed"],
    answer: "Because the categories together make up the whole group surveyed",
  },
  paired: "A class of 24 students: 12 take the bus. What is the relative frequency of Bus, as a percent? -> 12/24 = 1/2 = 50%.",
  faded: "Out of 40 students, 10 walk to school. The relative frequency of Walk is 10/40 = ___%. -> 25",
};

export const ONG5U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "The relative frequency of a category is...",
    choices: ["Its frequency divided by the total - its share of the whole", "Its frequency doubled", "The total minus its frequency"],
    answer: "Its frequency divided by the total - its share of the whole",
    hints: ["Relative frequency compares a part with the whole.", "Bus was 16 out of 40 - a division, 16/40.", "Share = frequency / total."],
    wrongFeedback: "Relative frequency is the share of the whole: frequency divided by total. For Bus, 16/40 = 40%.",
  },
  {
    n: 2, type: "short",
    question: "Out of 40 students, 16 take the bus. What percent take the bus?",
    answer: "40%",
    accept: ["40", "40 percent"],
    hints: ["Divide the frequency by the total: 16/40.", "16/40 = 0.4 - change that to a percent.", "16/40 = 40%."],
    wrongFeedback: "Relative frequency = 16/40 = 0.4 = 40% of the students take the bus.",
  },
  {
    n: 3, type: "short",
    question: "Out of 40 students, 12 walk to school. Write the relative frequency of Walk as a fraction in lowest terms.",
    answer: "3/10",
    accept: ["three tenths"],
    hints: ["Start with 12/40.", "Divide top and bottom by 4.", "12/40 = 3/10."],
    wrongFeedback: "12/40 simplifies by dividing top and bottom by 4: 12/40 = 3/10.",
  },
  {
    n: 4, type: "mc",
    question: "In a stacked-bar graph, all the segments together must add up to...",
    choices: ["The whole total (100% of the bar)", "Exactly 10", "Whatever looks neat"],
    answer: "The whole total (100% of the bar)",
    hints: ["The stacked bar represents the whole group.", "Segments are parts of ONE whole bar.", "All segments together = the whole total."],
    wrongFeedback: "A stacked bar shows one whole group split into categories, so its segments must add up to the whole total - 100% of the bar.",
  },
  {
    n: 5, type: "short",
    question: "A stacked bar shows 40 students: Bus 16, Walk 12, Car 8. How many students are in the Bike segment?",
    answer: "4",
    accept: ["4 students", "four"],
    hints: ["The segments must add to the whole bar: 40.", "16 + 12 + 8 = 36. Subtract from 40.", "40 - 36 = 4."],
    wrongFeedback: "The whole bar is 40 and the other segments total 16 + 12 + 8 = 36, so Bike = 40 - 36 = 4 students.",
  },
  {
    n: 6, type: "mc",
    question: "To survey a whole school fairly, which sample is best?",
    choices: ["Every 10th student on the full school list", "Only your own friends", "Only the Grade 5 students"],
    answer: "Every 10th student on the full school list",
    hints: ["A fair sample gives everyone a chance and includes all grades.", "Friends and one grade leave most of the school out.", "Every 10th name on the full list includes the whole school fairly."],
    wrongFeedback: "Taking every 10th student from the full school list gives every student an equal chance and includes all grades. Friends, or one grade only, cannot stand for the whole school.",
  },
  {
    n: 7, type: "mc",
    question: "Surveying only the basketball team about the school's favourite sport gives a biased result because...",
    choices: ["The sample does not represent the whole school", "Basketball players cannot answer surveys", "Teams are too big to survey"],
    answer: "The sample does not represent the whole school",
    hints: ["Think about who is missing from the sample.", "One team will mostly pick its own sport, and everyone else is left out.", "A sample that leaves out most of the population is not representative."],
    wrongFeedback: "The basketball team is one small, alike part of the school - its answers cannot stand for all students. A sample must represent the whole population.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - error analysis",
    question: "A student surveys 5 friends and announces: 'The whole school's favourite lunch is pizza.' What is the main problem with this claim?",
    choices: ["The sample is tiny and only friends - it is not representative of the school", "Pizza is not a school lunch", "Five is an odd number"],
    answer: "The sample is tiny and only friends - it is not representative of the school",
    hints: ["Ask two questions: how big is the sample, and who is in it?", "Five friends cannot speak for a whole school.", "The problem is the sample: tiny, and only friends."],
    wrongFeedback: "The claim fails because of the sample: 5 friends are far too few and far too alike to represent a whole school. A representative sample must be large enough and drawn fairly from the whole population.",
  },
  {
    n: 9, type: "short",
    question: "A school has 500 students. A survey samples 50 of them. What fraction of the population is sampled?",
    answer: "1/10",
    accept: ["one tenth", "50/500"],
    hints: ["Write it as a fraction: sampled / population.", "50/500 - simplify by dividing by 50.", "50/500 = 1/10."],
    wrongFeedback: "The sampled fraction is 50/500, which simplifies to 1/10 of the population.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "An infographic lists relative frequencies: Bus 40%, Walk 30%, Car 20%, Bike 15%. (a) Do they add to 100%? Answer yes or no. (b) What should relative frequencies always add to?",
    answer: "(a) No (b) 100%",
    accept: ["No; 100%", "no, 100 percent"],
    hints: ["Add the percents: 40 + 30 + 20 + 15.", "The sum is 105 - compare it with the whole.", "(a) No. (b) They must add to 100%."],
    wrongFeedback: "40 + 30 + 20 + 15 = 105%, so (a) No, they do not add to 100%. Relative frequencies are shares of one whole, so (b) they must always add to exactly 100%.",
  },
];
