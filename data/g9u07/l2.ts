// Lesson G9U07 L2 - transcribed from curriculum/content/G9U07-linear-functions.md
import type { PracticeItem } from "../u04";

export const G9U07L2_GOAL =
  "I can compute the slope between two points of a real-world linear function and interpret it as a RATE OF CHANGE WITH UNITS - including negative rates - and I can compare two functions by their rates.";

export const G9U07L2_VOCAB = [
  { term: "Slope", def: "the steepness number of a line: how much the output changes when the input grows by 1." },
  { term: "Rate of change", def: "slope wearing its context: the change in the output quantity per one unit of the input quantity, e.g. 30 litres per minute." },
  { term: "Rise", def: "the change in the output between two points (change in output). It can be negative." },
  { term: "Run", def: "the change in the input between two points (change in input). Slope = rise / run." },
];

export const G9U07L2_TEACHING = {
  workedExample:
    "A tank is being filled. At 0 minutes it holds 40 L; at 5 minutes it holds 190 L. Step 1: Rise = change in output = 190 - 40 = 150 L. Run = change in input = 5 - 0 = 5 min. Step 2: Slope = rise / run = 150 / 5 = 30. Step 3: ATTACH THE UNITS: the slope is 30 litres per minute. That sentence is the answer a bare \"30\" is not: it says what grows (litres), by how much (30), per what (each minute). In function form the filling is V(t) = 30t + 40.",
  selfExplanation: {
    prompt: "A slope computed as change in distance / change in time has units...",
    choices: [
      "kilometres",
      "kilometres per hour",
    ],
    answer: "kilometres per hour",
  },
  paired: "A reader's page count: at 2 hours they are on page 30; at 6 hours, page 110. Find the reading rate. -> Rise = 110 - 30 = 80 pages; run = 6 - 2 = 4 h; rate = 80 / 4 = 20 pages per hour.",
  faded:
    "\"Points (0, 15) and (3, 60): slope = (60 - 15) / ___ = ___\" -> 3; 15",
};

export const G9U07L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A worker is paid per hour. After 2 hours she has earned $90 in total piece-rate pay; after 6 hours, $210. Find her rate of pay.",
    answer: "$30 per hour", accept: ["30 dollars per hour", "$30/hour"],
    hints: [
      "Rate = change in pay / change in time. Which differences do you need?",
      "Rise 210 - 90 = 120 dollars; run 6 - 2 = 4 hours.",
      "120 / 4 = $30 per hour.",
    ],
  },
  {
    n: 2, type: "mc",
    question: "The slope of a distance-time graph (distance in km, time in hours) is measured in:",
    choices: ["km", "hours", "km per hour", "km x hours"], answer: "km per hour",
    hints: [
      "Slope = change in output / change in input. What are the output and input units here?",
      "km / hours - a \"per\" unit: kilometres for EACH hour.",
      "C. (A is the unit of distance itself; a rate is never a single bare unit.)",
    ],
  },
  {
    n: 3, type: "short",
    question: "A pump fills a tank. At 1 minute the tank holds 50 L; at 4 minutes it holds 140 L. Find the filling rate.",
    answer: "30 litres per minute", accept: ["30 L/min", "30 litres/min"],
    hints: [
      "Two points: (1, 50) and (4, 140). Rise first, or run first - but they must come from the SAME pair of points.",
      "Rise = 90 L; run = 3 min.",
      "90 / 3 = 30 litres per minute.",
    ],
  },
  {
    n: 4, type: "short",
    question: "A hiker's elevation is 1200 m at the start of a climb and 1700 m after 5 hours of steady climbing. Find her average rate of elevation gain.",
    answer: "100 metres per hour", accept: ["100 m/h", "100 metres/hour"],
    hints: [
      "\"Average rate\" = total change / total time.",
      "Change = +500 m over 5 h.",
      "100 metres per hour.",
    ],
  },
  {
    n: 5, type: "short",
    question: "A tank holds 800 L at time 0 and 560 L at 4 minutes. Find the rate of change and say what the sign means.",
    answer: "-60 litres per minute - the tank is draining (losing) 60 L each minute", accept: ["-60 L/min; the tank is draining", "-60 litres per minute"],
    hints: [
      "Rise = FINAL - initial. Careful with the order - it decides the sign.",
      "560 - 800 = -240 L over 4 min.",
      "-60 L/min; negative because the amount is decreasing.",
    ],
  },
  {
    n: 6, type: "short",
    question: "Two cleaning companies quote by the hour. Company A's table: (0 h, $0 of hourly charges) and (3 h, $75 of hourly charges). Company B's hourly charge function is f(x) = 20x + 50. Which company has the higher HOURLY rate, and what is it?",
    answer: "Company A: $25 per hour", accept: ["Company A, $25 per hour (B's rate is $20 per hour)", "A: $25 per hour"],
    hints: [
      "The hourly rate is the SLOPE in each representation: A hides it in a table, B shows it as a coefficient. (B's +50 is a fee, not a rate.)",
      "A's rate = (75 - 0) / (3 - 0).",
      "A: $25/h > B: $20/h - company A has the higher rate.",
    ],
  },
  {
    n: 7, type: "short",
    question: "A graph shows a seedling's height: the line passes through (0, 20) and (10, 70) (weeks, centimetres). Find the slope and interpret it in context.",
    answer: "5 centimetres per week - the seedling grows 5 cm each week", accept: ["5 cm per week", "5 centimetres/week; it grows 5 cm each week from a starting height of 20 cm"],
    hints: [
      "Slope = rise / run from the two given points; then translate the number into a sentence about the plant.",
      "Rise 50 cm, run 10 weeks.",
      "5 cm per week, from a starting height of 20 cm.",
    ],
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Ben computes the slope between (2, 5) and (6, 25) as (6 - 2) / (25 - 5) = 4 / 20 = 0.2. Find Ben's mistake and write the correct slope.",
    answer: "5", accept: ["Ben divided run by rise. Slope is rise / run: (25 - 5) / (6 - 2) = 20 / 4 = 5.", "Slope = 5"],
    hints: [
      "Ben's two differences are both correct - check their ORDER in the division. Which change belongs on top?",
      "Slope = change in output / change in input: the OUTPUT change (25 - 5) is the numerator.",
      "20 / 4 = 5. (His 0.2 is the reciprocal - the tell-tale sign of an inverted slope.)",
    ],
    wrongFeedback:
      "Slope is output-change OVER input-change: rise / run. Your answer is the reciprocal of the slope - flip the division. Check with the context: does the bigger number make sense as the rate?",
  },
  {
    n: 9, type: "short",
    question: "A phone battery reads 100% at noon and 55% after 3 hours of use. Find the average rate of change, and predict the reading after 5 hours if the rate holds.",
    answer: "-15 percent per hour; after 5 hours: 25%", accept: ["-15% per hour; 25%", "-15 percent/hour; 25 percent"],
    hints: [
      "Rate first: percent change / hours. Then use the rate as a multiplier over 5 hours.",
      "Change = -45 points over 3 h -> -15 per hour. Over 5 hours the drop is 75 points.",
      "100 - 75 = 25%.",
    ],
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "A savings jar starts with some money and grows steadily: x (weeks): 0, 3, 6, 9 -> y (dollars): 12, 30, 48, 66. Find the rate of change, write the function in function notation, and interpret both numbers in context.",
    answer: "Rate: $6 per week; f(x) = 6x + 12", accept: ["$6 per week; f(x) = 6x + 12 - the jar started with $12 and $6 is added each week", "6 dollars per week; f(x) = 6x + 12"],
    hints: [
      "The table gives you three chances to compute the same slope - use two different pairs and check they agree.",
      "(48 - 12) / 6 = 6 also works: rise and run must come from the SAME two rows. The constant is the value at x = 0.",
      "f(x) = 6x + 12; $6 per week on top of a $12 start.",
    ],
  },
];
