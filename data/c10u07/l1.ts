// Lesson C10U07 L1 - transcribed from curriculum/content/C10U07-linear-relations-functions.md
import type { PracticeItem } from "../u04";

export const C10U07L1_GOAL =
  "I can read a graph of a real situation segment by segment, explain what each part means, decide whether the data should be connected, and describe a situation that matches a given graph.";

export const C10U07L1_VOCAB = [
  { term: "Relation", def: "a pairing between two quantities (here: an input quantity and an output quantity), shown as data, a graph, or a situation." },
  { term: "Discrete data", def: "data that takes separate, countable values (goals per game, students per class). Points are plotted but NOT connected." },
  { term: "Continuous data", def: "data that can take any value in between (time, temperature, distance). Points ARE connected." },
  { term: "Turning point", def: "a point where a graph changes direction or behaviour (starts rising, levels off, starts falling)." },
];

export const C10U07L1_TEACHING = {
  workedExample:
    "Maya walks from home to school. Her graph plots distance from home (km) against time (min), and is described completely here: it starts at (0, 0), rises steadily to (10, 1.2), runs flat to (15, 1.2), then rises more steeply to (20, 2.4). Step 1: Read the axes first - time is the input, distance from home is the output. Step 2: Segment 1, (0, 0) to (10, 1.2): distance grows steadily - Maya walks at a steady speed and covers 1.2 km in 10 min. Step 3: Segment 2, flat from (10, 1.2) to (15, 1.2): time passes but distance does not change - she has stopped for 5 min (say, to talk to a friend). Step 4: Segment 3, (15, 1.2) to (20, 2.4): distance grows faster than in segment 1 (1.2 km in only 5 min) - she hurries the rest of the way and arrives at 2.4 km from home at 20 min. Say it plainly: a story graph is read left to right, one segment at a time, and every change in steepness or direction is something happening in the story.",
  selfExplanation: {
    prompt: "The flat segment means Maya was stopped because...",
    choices: [
      "The output (distance from home) stayed the same while the input (time) kept increasing",
      "Flat parts of a graph can be ignored",
      "Because a flat segment means time has stopped",
    ],
    answer: "The output (distance from home) stayed the same while the input (time) kept increasing",
  },
  paired:
    "A graph of a kettle's temperature starts at (0 min, 20°C), rises steadily to (4, 100), then stays flat to (6, 100). What happens in the flat part? -> The water has reached boiling point (100°C) and stays at 100°C while it boils, from minute 4 to minute 6.",
  faded:
    "\"A cyclist's graph rises from (0, 0) to (30, 15), then falls steadily to (50, 0). The falling part means the cyclist is ___.\" -> riding back toward the start (distance from start decreasing to 0 at 50 min)",
};

export const C10U07L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "A cyclist's graph (distance from start in km against time in min) is described by the points (0, 0), (20, 6), (30, 6), (45, 12), connected in order. How far from the start is the cyclist at 20 min?",
    answer: "6 km",
    hints: [
      "Find the point whose first coordinate is 20.",
      "The point (20, 6): across 20 (minutes), up 6 (km).",
      "At 20 min the cyclist is 6 km from the start.",
    ],
    wrongFeedback: "Read the point at t = 20 straight off the description: the graph reaches (20, 6), so the cyclist is 6 km from the start. The flat stretch comes after - do not average the two segments.",
    visual: {
      kind: "graph",
      xRange: [0, 50],
      yRange: [0, 14],
      xStep: 5,
      yStep: 2,
      axisLabels: {
        x: "time (min)",
        y: "distance from start (km)",
      },
      points: [
        {
          at: [0, 0],
        },
        {
          at: [20, 6],
        },
        {
          at: [30, 6],
        },
        {
          at: [45, 12],
        },
      ],
      caption: "The cyclist's four points, plotted and deliberately not joined: the joins would be straight segments, and reading this graph starts from the points themselves. Find the point that stands over 20 minutes and read its height — that height is the distance from the start at that moment.",
    },
  },
  {
    n: 2, type: "short",
    question: "Using the same cyclist graph as Q1, during which time interval was the cyclist stopped?",
    answer: "From 20 min to 30 min", accept: ["20 min to 30 min", "Between 20 and 30 minutes", "20 to 30 minutes"],
    hints: [
      "\"Stopped\" means distance is not changing - look for the flat part.",
      "Between (20, 6) and (30, 6) the distance stays at 6 km.",
      "The cyclist was stopped from 20 min to 30 min (a 10-minute stop).",
    ],
    wrongFeedback: "Stopped means the distance stops changing: the graph is flat from 20 min to 30 min, between the points (20, 6) and (30, 6). A rising or falling segment is motion.",
    visual: {
      kind: "graph",
      xRange: [0, 50],
      yRange: [0, 14],
      xStep: 5,
      yStep: 2,
      axisLabels: {
        x: "time (min)",
        y: "distance from start (km)",
      },
      points: [
        {
          at: [0, 0],
        },
        {
          at: [20, 6],
        },
        {
          at: [30, 6],
        },
        {
          at: [45, 12],
        },
      ],
      caption: "The same four points as the question before. Stopped means the distance stops changing while time keeps passing — look along the points for two neighbours sitting at exactly the same height, and read the times underneath them.",
    },
  },
  {
    n: 3, type: "mc",
    question: "Which situation matches a graph that rises steadily, then is flat, then falls steadily back to zero?",
    choices: ["A pool being filled with water", "Walking to a friend's house, visiting for a while, then walking home", "A car's speed on a highway trip", "The height of a growing plant over a month"],
    answer: "Walking to a friend's house, visiting for a while, then walking home",
    hints: [
      "The output falls back to zero - which quantity returns to its starting value?",
      "Distance from home: rises as you walk away, flat while you visit, falls to 0 when you arrive home.",
      "Walking to a friend's house, visiting for a while, then walking home.",
    ],
    wrongFeedback: "Match the three phases in order: rise = moving away, flat = staying (visiting), fall back to zero = returning home. A pool only fills and a plant only grows - neither falls back to zero.",
  },
  {
    n: 4, type: "short",
    question: "A graph shows the temperature of a cup of coffee over 60 minutes, starting at 90°C and levelling off near room temperature. Is this data continuous or discrete, and should the points be connected?",
    answer: "Continuous - the coffee has a temperature at every instant, so the points are connected.",
    accept: ["Continuous - connect the points", "Continuous, points connected"],
    hints: [
      "Does the quantity exist between measurements?",
      "Temperature changes smoothly through every value between 90°C and room temperature.",
      "Continuous data; connect the points.",
    ],
    wrongFeedback: "Temperature exists at EVERY instant between measurements, not just at sampled times - that is continuous data, and continuous data is plotted connected. Discrete counts (goals, cars) are the ones left unconnected.",
  },
  {
    n: 5, type: "short",
    question: "A bus trip graph (distance from the depot in km against time in hours) passes through (0, 0), rises to (1, 60), is flat to (1.5, 60), then rises to (2.5, 150). How long was the bus stopped?",
    answer: "0.5 h (30 min)", accept: ["30 min", "0.5 h", "Half an hour", "0.5 hours"],
    hints: [
      "Find the flat segment - where does distance stay at 60 km?",
      "Flat from t = 1 to t = 1.5.",
      "Stop length = 1.5 - 1 = 0.5 h = 30 min.",
    ],
    wrongFeedback: "Stopped time is the flat segment only: from 1 h to 1.5 h at 60 km, which is 0.5 h (30 min). The rising segments are travel, however slow.",
    visual: {
      kind: "graph",
      xRange: [0, 3],
      yRange: [0, 160],
      xStep: 0.5,
      yStep: 20,
      axisLabels: {
        x: "time (h)",
        y: "distance from depot (km)",
      },
      points: [
        {
          at: [0, 0],
        },
        {
          at: [1, 60],
        },
        {
          at: [1.5, 60],
        },
        {
          at: [2.5, 150],
        },
      ],
      caption: "The bus trip's four points, plotted without joins. Two of them share a height — between those two times the distance from the depot did not change at all. The stop lasts from the first of those times to the second: subtract them.",
    },
  },
  {
    n: 6, type: "mc",
    question: "For which data set should the plotted points NOT be connected?",
    choices: ["Temperature recorded every hour", "Number of cars passing a corner each hour", "Water level in a tank over one day", "Distance travelled by a train over time"],
    answer: "Number of cars passing a corner each hour",
    hints: [
      "Which quantity only exists as whole counts at whole hours?",
      "Cars are counted - there is no value \"between\" hours, and no half-car. The others change continuously.",
      "Number of cars passing a corner each hour.",
    ],
    wrongFeedback: "Cars passing per hour is a count for each separate hour - there is no value 'between' hours, so the points stay unconnected. Temperature, water level and distance all exist continuously.",
  },
  {
    n: 7, type: "short",
    question: "Describe a possible situation for this graph: it starts at (0, 40) and falls steadily to (25, 0), where the input is minutes.",
    answer: "Any steady-drain situation, e.g.: a 40 L tank drains at a constant rate and is empty after 25 min (output = litres of water in the tank).",
    accept: ["A 40 L tank draining steadily, empty after 25 min", "A 40 L tank drains at a constant rate and is empty after 25 min", "A 40 L tank empties after 25 min", "Any quantity starting at 40 and decreasing steadily to 0 at 25 min"],
    hints: [
      "The output starts at 40 and decreases steadily to 0 - what quantity behaves like that?",
      "Something starting at 40 units, used up at a steady rate, gone at 25 min.",
      "E.g., a 40 L tank draining steadily, empty after 25 min.",
    ],
    wrongFeedback: "Your situation needs three features: a starting value of 40, a STEADY (constant-rate) decrease, and zero at 25 min. Check yours against all three - a tank draining steadily is the model example.",
    visual: {
      kind: "graph",
      xRange: [0, 25],
      yRange: [0, 40],
      xStep: 5,
      yStep: 10,
      axisLabels: {
        x: "time (min)",
      },
      lines: [
        {
          p1: [0, 40],
          p2: [25, 0],
          tone: "a",
        },
      ],
      points: [
        {
          at: [0, 40],
          label: "(0, 40)",
        },
        {
          at: [25, 0],
          label: "(25, 0)",
        },
      ],
      caption: "The graph itself: it starts at (0, 40) and falls steadily in one straight run to (25, 0), where the chart ends — nothing is drawn past either endpoint. Invent a situation that behaves exactly like this: something that starts at 40 units and is used up at a steady rate until nothing is left at 25 minutes.",
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "Jordan graphs \"goals scored in each of 8 games\" and connects the points, saying \"connecting them shows the trend better.\" Explain Jordan's error.",
    answer: "Discrete data - do not connect the points",
    accept: ["The data is discrete, so the points should not be connected", "Jordan should not connect the points - goals per game are discrete data", "Goals per game are discrete data - values exist only for whole games, and connecting the points claims the player scored, say, 2.5 goals \"between\" games, which is impossible. The points should be plotted unconnected."],
    hints: [
      "Ask whether the quantity can take values between the plotted inputs.",
      "Between game 3 and game 4 there is no game, and goals are whole numbers - the line segment invents both.",
      "Discrete data: plot the points, do not connect them.",
    ],
    wrongFeedback: "Goals per game are DISCRETE - a game count is whole, and there is no 'between games' value to plot. Connecting the points invents fractional goals (2.5 goals mid-gap) that cannot exist. Plot the points unconnected.",
  },
  {
    n: 9, type: "short",
    question: "Describe, segment by segment, the graph of this situation (give the key points): a kettle starts at 20°C, heats steadily to 100°C in 4 min, boils at 100°C for 1 min, then is switched off - ignore what happens after minute 5.",
    answer: "The graph rises steadily from (0, 20) to (4, 100), then runs flat from (4, 100) to (5, 100).",
    accept: ["Rise (0, 20) to (4, 100); flat (4, 100) to (5, 100)", "Rises from (0, 20) to (4, 100), then flat to (5, 100)"],
    hints: [
      "The graph has two behaviours: heating, then boiling at a constant temperature.",
      "Heating: (0, 20) -> (4, 100). Boiling: temperature stays 100 from minute 4 to minute 5.",
      "Rise (0, 20) to (4, 100); flat (4, 100) to (5, 100).",
    ],
    wrongFeedback: "Describe segment by segment with the key points: rise steadily from (0, 20) to (4, 100), then flat from (4, 100) to (5, 100) - the flat part lasts 1 min (the boil), ending at minute 5, not 6.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "A thrown ball's height graph rises from (0 s, 1 m) to a peak at (2 s, 21 m), then falls to (4 s, 1 m). (a) At what time is the ball highest? (b) Is the ball rising or falling at t = 3 s?",
    answer: "(a) 2 s (b) Falling",
    accept: ["(a) At 2 s - the turning point (peak) of the graph. (b) Falling - after the peak at 2 s, height decreases until 4 s.", "Highest at 2 s; falling at 3 s", "2 s; falling"],
    hints: [
      "The greatest height is the highest point of the graph - find its time coordinate.",
      "The peak is (2, 21); everything to the right of it decreases.",
      "Highest at 2 s; at 3 s the ball is on the falling part.",
    ],
    wrongFeedback: "Read the peak first: the highest point is at t = 2 s, so (a) 2 s. After the peak the height falls, so at t = 3 s the ball is (b) falling.",
    visual: {
      kind: "graph",
      xRange: [0, 4],
      yRange: [0, 24],
      xStep: 1,
      yStep: 4,
      axisLabels: {
        x: "time (s)",
        y: "height (m)",
      },
      points: [
        {
          at: [0, 1],
        },
        {
          at: [2, 21],
        },
        {
          at: [4, 1],
        },
      ],
      caption: "The ball's three named heights, plotted without the curve: the throw, the peak and the landing height. The highest point sits over the peak time — read that time off the axis for part (a). For part (b), 3 seconds falls on the peak's far side: decide from the peak's position whether the height is still growing there or already shrinking.",
    },
  },
];
