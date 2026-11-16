// Lesson ON9U05 L2 - ON G9 D2.2 (also touches D2.3): identify a question of
// interest requiring the collection and analysis of data, and identify the
// information needed to answer the question; create a data-collection plan,
// identify assumptions, and identify what may vary and what may remain the
// same.
import type { PracticeItem } from "../u04";
import type { ON9U05LessonData } from "./index";

export const ON9U05L2_GOAL =
  "I can state a question of interest, name the data needed to answer it, outline a sensible collection plan, and identify assumptions and what varies or stays the same.";

export const ON9U05L2_VOCAB = [
  { term: "Question of interest", def: "a specific question that can be answered by collecting and analysing data, like how long students' bus rides take." },
  { term: "Data source", def: "where the needed data comes from - measurements, records, or a survey of the right people." },
  { term: "Variable quantity", def: "something in the situation that can change, like the number of riders each day." },
  { term: "Constant quantity", def: "something in the situation that stays the same, like the number of seats on one bus." },
];

export const ON9U05L2_TEACHING: ON9U05LessonData["teaching"] = {
  workedExample:
    "A school in Mississauga asks: how long is the typical student's bus ride to school? Step 1 - question of interest: 'What is the typical one-way bus ride time for students at this school?' It needs data, so it qualifies. Step 2 - information needed: each bus student's ride time in minutes, and which route they take. Step 3 - collection plan: ask every bus student (or record bus arrival and pickup times) over one school week - an appropriate source is the students who actually ride the bus, not all students. Step 4 - assumptions and variation: assume ride times are similar from day to day; ride time and number of riders may vary, while the route distances stay the same. Each step is needed: without the right data from the right source, no model built later can answer the question.",
  selfExplanation: {
    prompt: "Why does the collection plan survey only students who ride the bus, rather than every student at the school?",
    choices: [
      "The data must come from the people the question is actually about",
      "Bus students are easier to find, so surveys should always use the easiest group",
      "Surveys must always be small, so only a few students should ever be asked",
    ],
    answer: "The data must come from the people the question is actually about",
  },
  paired:
    "Question of interest: 'Does the new bike rack get more use than the old one?' What data is needed? -> A daily count of bikes at the new rack, and the matching daily counts recorded for the old rack - counts from both racks are needed to compare them.",
  faded:
    "Question of interest: 'How much water does the school garden use each week?' The information needed is the ___ used each week, measured over several weeks. -> volume of water (in litres)",
};

export const ON9U05L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "mc",
    question: "Which of these is a question of interest that requires collecting and analysing data?",
    choices: [
      "What is the capital of Ontario?",
      "How many minutes do students at this school spend on homework each night?",
      "What is the definition of a triangle?",
    ],
    answer: "How many minutes do students at this school spend on homework each night?",
    hints: [
      "A question of interest cannot be answered from a reference book alone.",
      "Homework time differs from student to student, so it must be measured.",
      "Only one choice needs data collected from people.",
    ],
    wrongFeedback:
      "Homework time varies and is unknown until it is measured, so it requires data collection and analysis. A capital city and a definition are facts looked up, not data questions.",
  },
  {
    n: 2, type: "mc",
    question: "Question of interest: 'Is the cafeteria lineup shorter after 12:30 p.m.?' Which information is needed to answer it?",
    choices: [
      "The cafeteria's menu for the week",
      "Lineup lengths (or wait times) measured both before and after 12:30 p.m.",
      "The number of tables in the cafeteria",
    ],
    answer: "Lineup lengths (or wait times) measured both before and after 12:30 p.m.",
    hints: [
      "The question compares two times of day.",
      "Data must cover both sides of the comparison.",
      "Only one choice measures lineups at both times.",
    ],
    wrongFeedback:
      "The question compares lineup length before and after 12:30, so wait times or lineup lengths must be measured at both times. The menu and table count do not measure the lineup.",
  },
  {
    n: 3, type: "mc",
    question: "A student wants to know whether Grade 9 students prefer morning or afternoon gym classes. Which is the most appropriate data source?",
    choices: [
      "Asking the school principal for an opinion",
      "Surveying Grade 9 students themselves",
      "Counting gym shoes in the locker room",
    ],
    answer: "Surveying Grade 9 students themselves",
    hints: [
      "The question is about Grade 9 students' preferences.",
      "Preferences are known by the people who hold them.",
      "The source must be the group the question is about.",
    ],
    wrongFeedback:
      "The question is about Grade 9 students' preferences, so Grade 9 students are the appropriate source. One person's opinion and a shoe count do not record the group's preferences.",
  },
  {
    n: 4, type: "mc",
    question: "A plan collects data on daily high temperatures in Ottawa for a model of ice-cream sales at one shop, at a fixed price of $4 per cone. Which quantity may vary from day to day and could also affect sales?",
    choices: [
      "The price of a cone",
      "Whether the day is a weekend or a weekday",
      "The location of the shop",
    ],
    answer: "Whether the day is a weekend or a weekday",
    hints: [
      "The price and the location are fixed by the plan's setup.",
      "Ask which listed quantity changes over the days of data collection.",
      "Weekend versus weekday changes from day to day and changes customer traffic.",
    ],
    wrongFeedback:
      "The price is fixed at $4 and the shop does not move, so those remain the same. Weekend versus weekday varies from day to day and affects how many customers visit, so it may also affect sales.",
  },
  {
    n: 5, type: "mc",
    question: "In a study of how plant height grows with days since planting, in the same pot with the same soil, which quantity remains the same throughout?",
    choices: [
      "The plant's height",
      "The number of days since planting",
      "The size of the pot",
    ],
    answer: "The size of the pot",
    hints: [
      "Height and days both change as the study goes on.",
      "Ask which listed quantity is fixed by the setup.",
      "The pot is chosen once and never changes.",
    ],
    wrongFeedback:
      "Height grows and the day count increases - both vary. The pot size is fixed by the experimental setup, so it remains the same.",
  },
  {
    n: 6, type: "mc",
    question: "Which collection plan best fits the question 'How reliable is the 7:40 a.m. bus in Barrie?'",
    choices: [
      "Record the bus's actual arrival time every school day for a month and compare with 7:40",
      "Ask one passenger once whether the bus is usually on time",
      "Look up the scheduled arrival time in the timetable",
    ],
    answer: "Record the bus's actual arrival time every school day for a month and compare with 7:40",
    hints: [
      "Reliability is about actual performance over many days.",
      "A schedule states the plan, not what actually happens.",
      "Repeated actual measurements are needed.",
    ],
    wrongFeedback:
      "Reliability means how actual arrivals compare with the schedule over time, so the plan must record actual arrival times on many days. One opinion and the timetable itself do not measure actual performance.",
  },
  {
    n: 7, type: "short",
    question: "A survey in Windsor asks 400 randomly chosen residents, and 150 say they cycle to work. If the sample represents the town, what fraction of residents does the survey suggest cycle to work? Give the fraction in lowest terms.",
    answer: "3/8", accept: ["0.375", "37.5%"],
    hints: [
      "The fraction is 150 out of 400.",
      "Simplify 150/400 by dividing top and bottom by 50.",
      "150/400 = 3/8.",
    ],
    wrongFeedback:
      "The suggested fraction is 150/400. Dividing numerator and denominator by 50 gives 3/8.",
  },
  {
    n: 8, type: "mc", gate: true, gateLabel: "Gate - verdict",
    question: "A student investigates 'Do taller students jump farther?' and measures the height and jump distance of 30 students. A classmate says: 'That data cannot answer the question, because jump distance was not measured.' Is the classmate right? Answer right or wrong.",
    choices: ["Right", "Wrong"],
    answer: "Wrong",
    hints: [
      "List what was actually measured: height and jump distance.",
      "The question relates exactly those two quantities.",
      "The classmate's claim contradicts the described measurements.",
    ],
    wrongFeedback:
      "Jump distance WAS measured, along with height - exactly the two quantities the question relates. The data can be analysed for a connection, so the classmate is wrong.",
  },
  {
    n: 9, type: "mc",
    question: "A model of snow shovelling time assumes every driveway on a street in Sudbury is the same size. Which statement about this assumption is correct?",
    choices: [
      "It is an assumption because driveways are taken as equal without being measured",
      "It is a measured fact because all driveways really are identical",
      "It is not an assumption because it appears in a model",
    ],
    answer: "It is an assumption because driveways are taken as equal without being measured",
    hints: [
      "An assumption is something taken as true without checking.",
      "Real driveways differ in size.",
      "The model simplifies reality by treating them as equal.",
    ],
    wrongFeedback:
      "Treating all driveways as the same size is a simplifying assumption - it is taken as true for the model without measuring each driveway. Real driveways are not identical.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - value",
    question: "A library in Guelph plans to survey readers about extending evening hours. It surveys every 5th visitor on a list of 240 daily visitors, starting with the 5th. How many visitors are surveyed?",
    answer: "48", accept: ["48 visitors"],
    hints: [
      "Every 5th visitor means one out of each group of 5.",
      "Divide the total number of visitors by 5.",
      "240 / 5 = 48.",
    ],
    wrongFeedback:
      "Sampling every 5th of 240 visitors gives 240 / 5 = 48 visitors surveyed.",
  },
];
