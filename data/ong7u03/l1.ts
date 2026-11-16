// Lesson ONG7U03 L1 - ON G7 D1.1 why percentages represent the distribution of a variable in large data sets; D1.2 collecting and organizing data using percentages
import type { PracticeItem } from "../u04";
import type { ONG7U03LessonData } from "./index";

export const ONG7U03L1_GOAL = "I can explain why percentages are used to show how a variable is distributed in a large data set, and organize data using percentages.";

export const ONG7U03L1_VOCAB = [
  { term: "Percent", def: "a share out of 100. 40% means 40 out of every 100." },
  { term: "Distribution", def: "how a variable's values are spread across its categories - what share falls in each category." },
  { term: "Population", def: "the whole group the data describes, like all 800 students in a school." },
];

export const ONG7U03L1_TEACHING: ONG7U03LessonData["teaching"] = {
  workedExample: "A school of 800 students was surveyed on travel to school: Bus 320, Walk 240, Car 160, Bike 80. Change each count to a percent of 800: Bus 320/800 = 40%, Walk 240/800 = 30%, Car 160/800 = 20%, Bike 80/800 = 10%. Check: 40 + 30 + 20 + 10 = 100%. Now compare with a smaller school of 200 students where 90 ride the bus. Counts mislead: 320 looks far bigger than 90. But as percents, the big school's bus share is 40% and the small school's is 90/200 = 45% - the SMALLER school actually has the greater share of bus riders. That is why percentages are used for large data sets: they put every distribution on the same scale of 100, so populations of different sizes can be compared fairly.",
  selfExplanation: {
    prompt: "Why do counts alone mislead when comparing the two schools?",
    choices: ["Because percents are always whole numbers", "Because the schools have different totals, so the same share gives different counts", "Because 320 is a bigger number than 90 in every possible way, no matter what the totals are"],
    answer: "Because the schools have different totals, so the same share gives different counts",
  },
  paired: "A school of 200 students has 50 who walk. What percent walk? -> 50/200 = 25%.",
  faded: "A town of 400 people has 100 who take the bus to work. The bus percent is 100/400 = ___%. -> 25",
};

export const ONG7U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Why are percentages used to describe the distribution of a variable in a large data set?",
    choices: ["They let us compare shares fairly when totals are different sizes", "They make the numbers look smaller and neater", "They are required by law for big schools"],
    answer: "They let us compare shares fairly when totals are different sizes",
    hints: ["Think of the two schools: 800 students and 200 students.", "A percent puts every total on the same scale: out of 100.", "Percents make different-sized groups comparable."],
    wrongFeedback: "Percentages express every category as a share out of 100, so distributions from populations of different sizes can be compared fairly. Raw counts cannot do that.",
  },
  {
    n: 2, type: "short",
    question: "A school has 500 students and 150 walk to school. What percent of the students walk?",
    answer: "30%",
    accept: ["30", "30 percent"],
    hints: ["Divide walkers by the total: 150/500.", "150/500 = 0.3 - write it as a percent.", "150/500 = 30%."],
    wrongFeedback: "150/500 = 0.3 = 30% of the students walk.",
  },
  {
    n: 3, type: "short",
    question: "A school has 1000 students and 12% of them ride a bike. How many students ride a bike?",
    answer: "120",
    accept: ["120 students", "one hundred twenty"],
    hints: ["Find 12% of 1000.", "10% of 1000 is 100, and 2% is 20.", "100 + 20 = 120 students."],
    wrongFeedback: "12% of 1000 = 0.12 x 1000 = 120 students ride a bike.",
  },
  {
    n: 4, type: "mc",
    question: "The percents for all the categories of one distribution must add up to...",
    choices: ["100%", "50%", "Any total at all"],
    answer: "100%",
    hints: ["The categories together make the whole population.", "The whole is 100 out of 100.", "All category percents add to 100%."],
    wrongFeedback: "The categories partition the whole population, so their percents must add to exactly 100%.",
  },
  {
    n: 5, type: "short",
    question: "In a survey of 200 people, 70 chose art as their favourite subject. What percent chose art?",
    answer: "35%",
    accept: ["35", "35 percent"],
    hints: ["Divide 70 by 200.", "70/200 = 0.35.", "70/200 = 35%."],
    wrongFeedback: "70/200 = 0.35 = 35% chose art.",
  },
  {
    n: 6, type: "mc",
    question: "School A: 90 of 200 students ride the bus (45%). School B: 320 of 800 students ride the bus (40%). Which school has the greater SHARE of bus riders?",
    choices: ["School A", "School B", "The shares are equal"],
    answer: "School A",
    hints: ["Compare the percents, not the counts.", "45% is greater than 40%.", "School A's share, 45%, is greater."],
    wrongFeedback: "Shares are compared in percent: School A's 45% beats School B's 40%, even though School B has more bus riders in raw count (320 vs 90).",
  },
  {
    n: 7, type: "short",
    question: "Favourite colours in a class of 60 students: Red 30, Blue 18, Green 12. What percent chose Blue?",
    answer: "30%",
    accept: ["30", "30 percent"],
    hints: ["Divide Blue's count by the total: 18/60.", "18/60 = 0.3.", "18/60 = 30%."],
    wrongFeedback: "18/60 = 0.3 = 30% chose Blue.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "A report on travel says: Bus 45%, Walk 30%, Car 15%, Bike 15%. (a) What is the total of these percents? (b) Is the report correct? Answer yes or no.",
    answer: "(a) 105% (b) No",
    accept: ["105%; no", "(a) 105% (b) No"],
    hints: ["Add the four percents.", "45 + 30 + 15 + 15 = 105.", "(a) 105%. (b) No - percents of one distribution must total 100%."],
    wrongFeedback: "The percents total 45 + 30 + 15 + 15 = 105%, so (a) 105% and (b) No - a correct distribution must total exactly 100%.",
  },
  {
    n: 9, type: "mc",
    question: "Which is a good reason to report a city of 500,000 people's travel data in percentages?",
    choices: ["Counts would be huge and hard to compare with other cities of different sizes", "Percentages are prettier than counts", "Counts are not allowed in large cities"],
    answer: "Counts would be huge and hard to compare with other cities of different sizes",
    hints: ["The point of percent is fair comparison across different totals.", "A city of 500,000 and a town of 5,000 need a common scale.", "Percents put both on the scale of 100."],
    wrongFeedback: "With very large populations, counts are huge and cannot be compared with smaller places. Percentages put every place on the same scale of 100.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "In a town survey, 250 people were asked and 50 drive to work. (a) What percent drive to work? (b) What percent do NOT drive to work?",
    answer: "(a) 20% (b) 80%",
    accept: ["20%; 80%", "(a) 20% (b) 80%"],
    hints: ["For (a): 50/250 as a percent. For (b): the rest of the whole.", "50/250 = 20%. The rest is 100% - 20%.", "(a) 20%. (b) 80%."],
    wrongFeedback: "Part (a): 50/250 = 0.2 = 20% drive. Part (b): everyone else is 100% - 20% = 80%.",
  },
];
