// Lesson U05 L4 - transcribed from curriculum/content/U05-L4-rates-and-unit-rates.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const U05L4_GOAL =
  "I can tell a rate from a ratio, and find a unit rate by scaling the second quantity down to 1 - then use unit rates to compare two rates fairly.";

export const U05L4_VOCAB = [
  { term: "Rate", def: "a ratio comparing two quantities measured in DIFFERENT units, like 150 km in 3 hours." },
  { term: "Unit rate", def: "a rate whose second quantity is 1, like 50 km per 1 hour (50 km/h)." },
  { term: "Per", def: "the word that means 'for each one' in a unit rate: $3 per notebook = $3 for each 1 notebook." },
];

export const U05L4_TEACHING = {
  workedExample:
    "A car travels 240 km in 4 hours, at a steady speed. Step 1: This is a rate: two different units, kilometres and hours. Write it as a ratio table: km 240, hours 4. Step 2: A unit rate has 1 as the second quantity. Scale both terms down by 4 (4 -> 1): 240 / 4 = 60. Step 3: The unit rate is 60 km per hour (60 km/h). Finding a unit rate is just scaling a ratio down until the second term is 1 - the same skill as L2, with units attached. Worked example 2 - comparing fairly: Tap A fills 36 L in 4 minutes. Tap B fills 30 L in 3 minutes. Which tap is faster? The totals cannot be compared - the times differ. Unit rates first: A: 36 / 4 = 9 L per minute. B: 30 / 3 = 10 L per minute. Tap B is faster, even though Tap A delivered more water in total. Comparing unit rates is comparing 'per 1' - that is what makes the comparison fair.",
  selfExplanation: {
    prompt: "A unit rate always has which number as its second quantity?",
    choices: [
      "1",
      "100",
      "The first quantity is always 1",
    ],
    answer: "1",
  },
  paired: "A cyclist rides 100 km in 2 hours. Find the unit rate -> 50 km per hour",
  faded:
    "\"$12 for 4 kg of rice is $___ per kg\" -> $3",
  visuals: {
    workedExample: {
      kind: "doubleLine",
      top: {
        label: "hours", max: 4,
        marks: [
          { value: 0, text: "0" },
          { value: 1, text: "1", emphasis: true },
          { value: 2, text: "2" },
          { value: 3, text: "3" },
          { value: 4, text: "4" },
        ],
      },
      bottom: {
        label: "km", max: 240,
        marks: [
          { value: 0, text: "0" },
          { value: 60, text: "60", emphasis: true },
          { value: 120, text: "120" },
          { value: 180, text: "180" },
          { value: 240, text: "240" },
        ],
      },
      caption: "The ringed pair is the unit rate: above 1 hour sits 60 km. The car travels 60 km per hour.",
    } satisfies VisualSpec,
    paired: {
      kind: "doubleLine",
      top: {
        label: "hours", max: 2,
        marks: [
          { value: 0, text: "0" },
          { value: 1, text: "1", emphasis: true },
          { value: 2, text: "2" },
        ],
      },
      bottom: {
        label: "km", max: 100,
        marks: [
          { value: 0, text: "0" },
          { value: 50, text: "50", emphasis: true },
          { value: 100, text: "100" },
        ],
      },
      caption: "Above 1 hour: 50 km. Unit rate 50 km per hour.",
    } satisfies VisualSpec,
  },
};

export const U05L4_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A bus travels 150 km in 3 hours at a steady speed. Find its unit rate in km per hour.",
    answer: "50 km per hour", accept: ["50 km/h", "50"],
    hints: [
      "A unit rate needs the hours scaled down to what number?",
      "Divide both terms by 3: hours 3 -> 1, km 150 -> ?",
      "150 / 3 = 50, so 50 km per hour.",
    ],
    wrongFeedback:
      "Scale the hours down to 1: divide both terms by 3. 150 / 3 = 50, so the unit rate is 50 km per hour. A unit rate always says what happens in ONE hour.",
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
    wrongFeedback:
      "The notebooks are what must become 1: divide both terms by 5. $15 / 5 = $3, so the unit rate is $3 per notebook. Dividing the other way prices a fraction of one notebook, not one notebook.",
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
      "The unit rate is named 'laps per minute' - laps first, minutes second, and the minutes are what scale down to 1. If you divided the other way (6 / 24) you found minutes per lap, not laps per minute. Here: 24 / 6 = 4 laps per minute.",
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
    wrongFeedback:
      "The minutes become 1 by dividing both terms by 8: 400 / 8 = 50 words per minute. Both terms always divide together - the first quantity scales down alongside the second.",
  },
  {
    n: 5, type: "short",
    question: "A car travels at a unit rate of 45 km per hour. How far does it travel in 3 hours at this rate?",
    answer: "135 km", accept: ["135"],
    hints: [
      "A unit rate tells you the distance for 1 hour. What does scaling UP from 1 hour look like?",
      "Scale the ratio 45 km : 1 h by 3 - the L2 move, run forwards.",
      "45 x 3 = 135 km.",
    ],
    wrongFeedback:
      "Run the unit rate forwards: 45 km for EACH of the 3 hours is 45 x 3 = 135 km. Dividing here would shrink the answer below one hour's travel - the wrong direction.",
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
    wrongFeedback:
      "The minutes become 1 by dividing both terms by 5: 45 / 5 = 9 L per minute. Keep the units attached - the answer is a rate, not a bare count.",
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
      "A unit rate's second quantity must be exactly 1. Check each choice: '$5 per 2 kg' has second quantity 2; '3 scarves for $9' never reaches 1; '100 m in 4 seconds' has second quantity 4. Only '20 km per hour' - per 1 hour - is a unit rate.",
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
      "60 pages sounds like more than 45 pages, but the times are different too - Sam took 2 hours, Ali took 1. Unit rates put both on 'per 1 hour' footing first: Sam reads 30 pages per hour; Ali reads 45 pages per hour. Ali reads faster.",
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
