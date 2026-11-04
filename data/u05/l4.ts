// Lesson U05 L4 - transcribed from curriculum/content/U05-L4-rates-and-unit-rates.md
import type { PracticeItem } from "../u04";

export const U05L4_GOAL =
  "I can tell a rate from a ratio, and find a unit rate by scaling the second quantity down to 1 - then use unit rates to compare two rates fairly.";

export const U05L4_VOCAB = [
  { term: "Rate", def: "a ratio comparing two quantities measured in DIFFERENT units, like 150 km in 3 hours." },
  { term: "Unit rate", def: "a rate whose second quantity is 1, like 50 km per 1 hour (50 km/h)." },
  { term: "Per", def: "the word that means 'for each one' in a unit rate: $3 per notebook = $3 for each 1 notebook." },
];

export const U05L4_TEACHING = {
  workedExample:
    "A car travels 240 km in 4 hours, at a steady speed. Step 1: This is a rate: two different units, kilometres and hours. Write it as a ratio table: km 240, hours 4. Step 2: A unit rate has 1 as the second quantity. Scale both terms down by 4 (4 -> 1): 240 / 4 = 60. Step 3: The unit rate is 60 km per hour (60 km/h). On the double number line, hours 0, 1, 2, 3, 4 align with km 0, 60, 120, 180, 240 - the unit rate is the mark above 1 hour. Finding a unit rate is just scaling a ratio down until the second term is 1 - the same skill as L2, with units attached.",
  selfExplanation: {
    prompt: "A unit rate always has which number as its second quantity?",
    choices: [
      "1",
      "100",
    ],
    answer: "1",
  },
  paired: "A cyclist rides 100 km in 2 hours. Find the unit rate -> 50 km per hour",
  faded:
    "\"$12 for 4 kg of rice is $___ per kg\" -> $3",
};

export const U05L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A bus travels 180 km in 3 hours at a steady speed. Find its unit rate in km per hour.",
    answer: "60 km per hour", accept: ["60 km/h", "60"],
    hints: [
      "A unit rate needs the hours scaled down to what number?",
      "On the double number line, divide both terms by 3: hours 3 -> 1, km 180 -> ?",
      "180 / 3 = 60, so 60 km per hour.",
    ],
  },
  {
    n: 2, type: "short",
    question: "Notebooks cost $15 for 5 notebooks. Find the unit rate in dollars per notebook.",
    answer: "$3 per notebook", accept: ["$3", "3"],
    hints: [
      "Which quantity must become 1?",
      "Scale 5 notebooks down to 1 by dividing both terms by 5.",
      "15 / 5 = 3, so $3 per notebook.",
    ],
  },
  {
    n: 3, type: "mc",
    question: "A runner completes 24 laps in 6 minutes. The unit rate is:",
    choices: ["4 laps per minute", "6 laps per minute", "0.25 laps per minute", "30 laps per minute"], answer: "4 laps per minute",
    hints: [
      "Divide laps by minutes - or minutes by laps? The unit rate is 'laps per minute,' so laps is the first term.",
      "Scale 24 : 6 down by 6 on the table.",
      "24 / 6 = 4 laps per minute.",
    ],
    wrongFeedback:
      "The unit rate is named 'km per hour' - kilometres first, hours second, and the hours are what scale down to 1. Here: laps first, minutes second, scaled down to 1 minute: 24 / 6 = 4 laps per minute.",
  },
  {
    n: 4, type: "short",
    question: "A writer writes 400 words in 8 minutes. Find the unit rate in words per minute.",
    answer: "50 words per minute", accept: ["50"],
    hints: [
      "What must the minutes become?",
      "Divide both terms by 8.",
      "400 / 8 = 50 words per minute.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A printer prints 96 pages in 4 minutes. How many pages does it print per minute?",
    answer: "24 pages per minute", accept: ["24"],
    hints: [
      "'Per minute' means the second quantity is 1 - set up the rate 96 pages : 4 minutes.",
      "Scale down by 4 on the double number line.",
      "96 / 4 = 24 pages per minute.",
    ],
  },
  {
    n: 6, type: "short",
    question: "A tap fills a tank with 45 L of water in 5 minutes. Find the unit rate in litres per minute.",
    answer: "9 L per minute", accept: ["9", "9 L/min"],
    hints: [
      "Which term is divided down to 1?",
      "45 : 5, divide both by 5.",
      "45 / 5 = 9 L per minute.",
    ],
  },
  {
    n: 7, type: "mc",
    question: "Which of these is a unit rate?",
    choices: ["$5 per 2 kg", "20 km per hour", "3 scarves for $9", "100 m in 4 seconds"], answer: "20 km per hour",
    hints: [
      "A unit rate's second quantity is exactly 1 - check each second quantity.",
      "'Per hour' means per 1 hour; the others have second quantities 2, 3 (scarves counted the other way), and 4.",
      "Only one choice has second quantity 1: 20 km per hour.",
    ],
    wrongFeedback:
      "60 km in 2 hours is a rate, but not a UNIT rate - the second quantity must be exactly 1.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Rosa says: \"A car went 120 km in 4 hours, so its unit rate is 480 km/h, because 120 x 4 = 480.\" Find Rosa's mistake and give the correct unit rate.",
    answer: "30 km per hour", accept: ["30 km/h", "30"],
    hints: [
      "Should the kilometres get bigger or smaller when the time shrinks from 4 hours to 1 hour?",
      "On the double number line, the mark at 1 hour sits at one quarter of 120.",
      "Divide both terms by 4: 120 / 4 = 30 km per hour.",
    ],
    wrongFeedback:
      "A unit rate must make the second quantity SMALLER - down to 1 - so we divide both terms. 120 km in 4 hours cannot become 480 km in 1 hour; the car would have to travel farther in less time.",
  },
  {
    n: 9, type: "short",
    question: "Sam reads 60 pages in 2 hours. Ali reads 45 pages in 1 hour. Who reads faster, and how do the unit rates show it?",
    answer: "Ali reads faster", accept: ["Ali", "Ali - 45 pages per hour vs Sam 30 pages per hour"],
    hints: [
      "The reading times differ, so compare unit rates, not totals.",
      "Sam's rate scaled to 1 hour: 60 / 2. Ali's is already a unit rate.",
      "Sam 30 pages/h, Ali 45 pages/h - Ali is faster.",
    ],
    wrongFeedback:
      "84 L sounds like more than 65 L, but the times are different too. Unit rates put both on 'per 1' footing first - only then is the comparison fair. Sam reads 30 pages per hour; Ali reads 45.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - comparing unit rates",
    question: "Hose A delivers 84 L of water in 7 minutes. Hose B delivers 65 L in 5 minutes. Which hose has the greater unit rate?",
    answer: "Hose B", accept: ["B", "Hose B - 13 L per minute vs 12 L per minute"],
    hints: [
      "The totals 84 and 65 cannot be compared directly - what must you find first?",
      "Scale each rate down to per 1 minute on its own double number line.",
      "A gives 12 L/min and B gives 13 L/min, so Hose B has the greater unit rate.",
    ],
    wrongFeedback:
      "84 L sounds like more than 65 L, but the times are different too. Unit rates put both hoses on 'per 1 minute' footing first - A: 12 L/min, B: 13 L/min, so Hose B is greater.",
  },
];
