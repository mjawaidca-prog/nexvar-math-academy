// Lesson USALG1U03 L1 - US Algebra I HSS-ID.B.5 (two-way tables, relative frequencies)
import type { PracticeItem } from "../u04";
import type { USALG1U03LessonData } from "./index";

export const USALG1U03L1_GOAL =
  "I can build and read a two-way frequency table, compute joint, marginal and conditional relative frequencies, and use conditional relative frequencies to spot a possible association.";

export const USALG1U03L1_VOCAB = [
  { term: "Two-way table", def: "a table that counts how often each combination of two categorical variables occurs, with row totals, column totals and a grand total." },
  { term: "Joint relative frequency", def: "one cell count divided by the grand total; it tells what percent of all responses fall in that one combination." },
  { term: "Marginal relative frequency", def: "a row total or column total divided by the grand total; it tells what percent of all responses fall in one category." },
  { term: "Conditional relative frequency", def: "one cell count divided by the total for its row (or column); it tells the percent within just that one group." },
];

export const USALG1U03L1_TEACHING: USALG1U03LessonData["teaching"] = {
  workedExample:
    "A survey of 200 students asked whether they prefer outdoor or indoor sports, split by school level. The two-way table is: Middle school - Outdoor 70, Indoor 30 (row total 100). High school - Outdoor 50, Indoor 50 (row total 100). Column totals: Outdoor 120, Indoor 80, grand total 200. Step 1 (joint relative frequency): the cell for middle school and outdoor is 70, so 70 / 200 = 0.35 = 35% of ALL students are middle schoolers who prefer outdoor sports. Step 2 (marginal relative frequency): the column total for outdoor is 120, so 120 / 200 = 0.60 = 60% of all students prefer outdoor sports. Step 3 (conditional relative frequency): restrict to middle school students only, so the denominator is the row total 100, not 200: 70 / 100 = 0.70 = 70% of middle school students prefer outdoor sports. For high school students the same calculation is 50 / 100 = 50%. Step 4 (reading for association): the conditional percents, 70% and 50%, are quite different, so there may be an association between school level and sports preference - middle school students in this survey are more likely to prefer outdoor sports.",
  selfExplanation: {
    prompt: "To find the percent of middle school students who prefer outdoor sports, we divide 70 by 100 (the middle school total), not by 200, because...",
    choices: [
      "The question is only about middle school students",
      "Outdoor sports are more popular than indoor sports overall",
      "Every percent in a two-way table must use 100 as its denominator in all cases",
    ],
    answer: "The question is only about middle school students",
  },
  paired:
    "A survey of 100 students asked about weekend plans. Freshmen: Movies 30, Sports 20. Sophomores: Movies 10, Sports 40. Among freshmen, what percent chose Sports? -> Freshman row total: 30 + 20 = 50. Conditional relative frequency: 20 / 50 = 40%.",
  faded:
    "\"In a survey of 200 students, 50 chose Art. The marginal relative frequency for Art is 50 / 200 = ___%\" -> 25",
};

export const USALG1U03L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A survey of 100 students recorded grade and how they get to school. Grade 9: Bus 30, Walk 20. Grade 10: Bus 25, Walk 25. What is the joint relative frequency of Grade 9 students who take the Bus? Give your answer as a percent.",
    answer: "30%", accept: ["0.30", "0.3", "30 percent"],
    hints: [
      "A joint relative frequency uses one cell and the grand total.",
      "The Grade 9 and Bus cell is 30, and the grand total is 100.",
      "Compute: 30 / 100, then write the result as a percent.",
    ],
    wrongFeedback:
      "A joint relative frequency is one cell divided by the grand total: 30 / 100 = 30%. Dividing 30 by the Grade 9 row total of 50 would give 60%, but that is a conditional relative frequency - it answers a different question, about Grade 9 students only.",
  },
  {
    n: 2, type: "short",
    question: "A survey of 200 students recorded a favorite recess activity. Middle school: Soccer 60, Basketball 40. High school: Soccer 40, Basketball 60. What is the marginal relative frequency for Soccer? Give your answer as a percent.",
    answer: "50%", accept: ["0.50", "0.5", "50 percent"],
    hints: [
      "A marginal relative frequency uses a full row or column total, not a single cell.",
      "The Soccer column total is 60 + 40 = 100, and the grand total is 200.",
      "Compute: 100 / 200, then write the result as a percent.",
    ],
    wrongFeedback:
      "The marginal relative frequency uses the whole Soccer column total, 60 + 40 = 100, over the grand total: 100 / 200 = 50%. Using just one cell, like 60 / 200 = 30%, gives a joint relative frequency instead - it leaves out the high school students who also chose Soccer.",
  },
  {
    n: 3, type: "mc",
    question: "A survey of 100 students recorded grade and whether they play a sport. Sophomores: Plays a sport 36, No sport 24. Juniors: Plays a sport 16, No sport 24. Among sophomores, what percent play a sport?",
    choices: ["36%", "52%", "60%", "40%"], answer: "60%",
    hints: [
      "Among sophomores means restrict to the sophomore row only.",
      "The sophomore row total is 36 + 24 = 60, and 36 of them play a sport.",
      "Compute: 36 / 60, then write the result as a percent.",
    ],
    wrongFeedback:
      "This is a conditional relative frequency, so the denominator is the sophomore row total, 60: 36 / 60 = 60%. The choice 36% divides by the grand total of 100 (that is the joint relative frequency), and 52% is the percent of all 100 students who play a sport.",
  },
  {
    n: 4, type: "short",
    question: "A teacher tracked 120 students. Studied 2 or more hours: Passed 72, Did not pass 8. Studied less than 2 hours: Passed 20, Did not pass 20. Among students who studied 2 or more hours, what percent passed? Give your answer as a percent.",
    answer: "90%", accept: ["0.90", "0.9", "90 percent"],
    hints: [
      "Restrict to the row for students who studied 2 or more hours.",
      "That row total is 72 + 8 = 80, and 72 of those students passed.",
      "Compute: 72 / 80, then write the result as a percent.",
    ],
    wrongFeedback:
      "The condition is studying 2 or more hours, so the denominator is that row total, 80: 72 / 80 = 90%. Dividing 72 by the grand total of 120 gives 60%, which is the joint relative frequency - it mixes in students who studied less and answers the wrong question.",
  },
  {
    n: 5, type: "mc",
    question: "A survey recorded grade and whether homework was finished. Grade 9: Finished 45, Did not finish 5. Grade 12: Finished 20, Did not finish 30. Each grade has 50 students. Which conclusion is best supported by the table?",
    choices: ["There is a possible association between grade level and finishing homework", "There is no association between grade level and finishing homework", "Being in Grade 9 causes students to finish homework", "Grade 12 students never finish homework"], answer: "There is a possible association between grade level and finishing homework",
    hints: [
      "Compare conditional percents: the percent who finished within each grade.",
      "Grade 9: 45 / 50 = 90% finished. Grade 12: 20 / 50 = 40% finished.",
      "The two conditional percents are far apart - what does that suggest?",
    ],
    wrongFeedback:
      "The conditional percents are 90% for Grade 9 and 40% for Grade 12. Because they differ a lot, the table suggests a possible association between grade level and finishing homework. A two-way table alone can never prove that one variable causes the other, and 20 Grade 12 students did finish, so never is wrong.",
  },
  {
    n: 6, type: "short",
    question: "A survey of 100 students asked about joining a club. Freshmen: Yes 24, No 16. Sophomores: Yes 36, No 24. What is the marginal frequency (the total count) for Yes?",
    answer: "60", accept: ["60 students"],
    hints: [
      "A marginal frequency is a row or column total - here, add down the Yes column.",
      "The Yes column holds 24 freshmen and 36 sophomores.",
      "Compute: 24 + 36.",
    ],
    wrongFeedback:
      "The marginal frequency for Yes is the full column total: 24 + 36 = 60 students. Reporting just one cell, 24 or 36, counts only one grade and misses the rest of the Yes responses.",
  },
  {
    n: 7, type: "short",
    question: "Students picked an after-school activity. Grade 8: Library 15, Gym 35. Grade 9: Library 40, Gym 60. Among Grade 8 students, what percent chose the Gym? Give your answer as a percent.",
    answer: "70%", accept: ["0.70", "0.7", "70 percent"],
    hints: [
      "Among Grade 8 students means use the Grade 8 row total as the denominator.",
      "The Grade 8 row total is 15 + 35 = 50, and 35 chose the Gym.",
      "Compute: 35 / 50, then write the result as a percent.",
    ],
    wrongFeedback:
      "Restrict to Grade 8: the row total is 50, so the conditional relative frequency is 35 / 50 = 70%. Dividing 35 by the grand total of 150 gives about 23%, but that is a joint relative frequency - it does not answer a question about Grade 8 students only.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A survey of 200 students recorded a world language choice. Grade 9: Spanish 32, French 48. Grade 10: Spanish 48, French 72. Sofia says: \"Among Grade 9 students, 16% chose Spanish, because 32 / 200 = 16%.\" Find Sofia's mistake: what is the correct percent of Grade 9 students who chose Spanish?",
    answer: "40%", accept: ["0.40", "0.4", "40 percent", "Sofia used the grand total 200 instead of the Grade 9 total 80. 32 / 80 = 40%."],
    hints: [
      "Sofia's 16% is a real value from this table - but which kind of relative frequency is it?",
      "Among Grade 9 students means the denominator is the Grade 9 row total: 32 + 48 = 80.",
      "Compute: 32 / 80, then write the result as a percent.",
    ],
    wrongFeedback:
      "Sofia divided by the grand total, 200, which gives the joint relative frequency, 16%. The question asks about Grade 9 students only, so the denominator is the Grade 9 row total, 80: 32 / 80 = 40%. Choosing the denominator - grand total versus one row - is what separates joint from conditional relative frequencies.",
  },
  {
    n: 9, type: "mc",
    question: "A conditional relative frequency is found by dividing...",
    choices: ["A cell count by the grand total", "A cell count by the total for its row or column", "A row total by the grand total", "The grand total by a cell count"], answer: "A cell count by the total for its row or column",
    hints: [
      "Conditional means within one group only, like within one row.",
      "Dividing by the grand total gives a joint or marginal relative frequency instead.",
      "Pick the choice whose denominator is a single row or column total.",
    ],
    wrongFeedback:
      "A conditional relative frequency restricts attention to one group, so a cell count is divided by the total for its row or column. Dividing a cell by the grand total gives a joint relative frequency, and dividing a row total by the grand total gives a marginal relative frequency.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A survey of 200 students recorded school level and lunch choice. Middle school: Buys lunch 60, Brings lunch 40. High school: Buys lunch 40, Brings lunch 60. (a) What is the joint relative frequency of high school students who bring lunch? Give your answer as a percent. (b) Among middle school students, what percent buy lunch?",
    answer: "(a) 30% (b) 60%", accept: ["30%; 60%", "(a) 30 percent (b) 60 percent", "30% and 60%"],
    hints: [
      "For (a): one cell over the grand total. For (b): one cell over the middle school row total.",
      "(a) The high school and Brings lunch cell is 60, over a grand total of 200. (b) The middle school row total is 100, and 60 buy lunch.",
      "Compute: (a) 60 / 200 as a percent; (b) 60 / 100 as a percent.",
    ],
    wrongFeedback:
      "Part (a) is joint, so it uses the grand total: 60 / 200 = 30%. Part (b) is conditional on middle school, so it uses the middle school row total of 100: 60 / 100 = 60%. The two parts look similar, but the denominators - 200 versus 100 - are the whole point.",
  },
];
