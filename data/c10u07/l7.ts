// Lesson C10U07 L7 - transcribed from curriculum/content/C10U07-linear-relations-functions.md
import type { PracticeItem } from "../u04";

export const C10U07L7_GOAL =
  "I can state the domain and range of a linear relation - from a graph description, a set of pairs, or a context - as a description, a list, in set-builder notation, or in interval notation, and I can apply the restrictions a context imposes.";

export const C10U07L7_VOCAB = [
  { term: "Domain", def: "the set of all input (x) values of a relation." },
  { term: "Range", def: "the set of all output (y) values of a relation." },
  { term: "Set-builder notation", def: "describes a set by a rule: {x | 1 <= x <= 5, x in R} reads \"x such that x is between 1 and 5, x a real number.\"" },
  { term: "Interval notation", def: "describes a set by its endpoints: [1, 5]; square brackets include the endpoint, parentheses exclude it; infinity always takes a parenthesis." },
];

export const C10U07L7_TEACHING = {
  workedExample:
    "A graph is the straight segment from (1, 2) to (5, 10), endpoints included. The domain is every x the segment touches: from 1 to 5. Three ways to say it - description: \"all real numbers from 1 to 5\"; set-builder: {x | 1 <= x <= 5, x in R}; interval: [1, 5]. The range is every y the segment touches: {y | 2 <= y <= 10, y in R}, i.e. [2, 10]. For a set of ordered pairs, the domain is the list of first coordinates and the range the list of second coordinates - with NO repeats in a list.",
  selfExplanation: {
    prompt: "The segment's domain starts at 1, not 0, because...",
    choices: [
      "Domain is what the graph actually covers — it does not exist for x < 1, however far the line could extend",
      "Domains always start at 1",
      "Because the range of a segment is read from its x-endpoints",
    ],
    answer: "Domain is what the graph actually covers — it does not exist for x < 1, however far the line could extend",
  },
  paired:
    "A segment runs from (0, 3) to (4, 11). Give domain and range in interval notation. -> Domain [0, 4]; range [3, 11]",
  faded:
    "\"For the segment from (-2, 1) to (3, 6): domain in set-builder is {x | ___}, range in interval notation is ___.\" -> {x | -2 <= x <= 3, x in R}; [1, 6]",
};

export const C10U07L7_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "For the relation {(-2, 1), (0, 3), (4, 1), (5, 7)}, state the domain and the range as lists.",
    answer: "Domain {-2, 0, 4, 5}; range {1, 3, 7} (the output 1 occurs twice but is listed once).",
    accept: ["Domain {-2, 0, 4, 5}; range {1, 3, 7}", "{-2, 0, 4, 5}; {1, 3, 7}"],
    hints: [
      "Domain = first coordinates; range = second coordinates.",
      "Firsts: -2, 0, 4, 5. Seconds: 1, 3, 1, 7 - write 1 once.",
      "Domain {-2, 0, 4, 5}; range {1, 3, 7}.",
    ],
    wrongFeedback: "Domain lists the INPUTS {-2, 0, 4, 5}; range lists the OUTPUTS with duplicates removed: 1 occurs twice but is listed once - {1, 3, 7}. Lists never repeat a value.",
    visual: {
      kind: "graph",
      xRange: [-3, 6],
      yRange: [0, 8],
      xStep: 1,
      yStep: 1,
      points: [
        {
          at: [-2, 1],
        },
        {
          at: [0, 3],
        },
        {
          at: [4, 1],
        },
        {
          at: [5, 7],
        },
      ],
      caption: "The four pairs plotted as separate points — this relation IS four points, nothing between them. The domain is read off the points' first coordinates and the range off their second coordinates; if a second coordinate repeats, the range still lists it only once.",
    },
  },
  {
    n: 2, type: "short",
    question: "A graph is the segment from (0, 2) to (6, 8), endpoints included. State the domain and range in interval notation.",
    answer: "Domain [0, 6]; range [2, 8].",
    accept: ["[0, 6]; [2, 8]", "Domain [0, 6], range [2, 8]"],
    hints: [
      "Domain uses the x-endpoints; range uses the y-endpoints; included endpoints take square brackets.",
      "x runs 0 to 6; y runs 2 to 8.",
      "[0, 6] and [2, 8].",
    ],
    wrongFeedback: "For a segment, both coordinates run continuously between the endpoints: domain [0, 6] from the x's, range [2, 8] from the y's. Endpoints are included, so both brackets are square.",
  },
  {
    n: 3, type: "mc",
    question: "Which set-builder notation describes \"all real numbers greater than -3\"?",
    choices: ["{x | x >= -3, x in R}", "{x | x > -3, x in R}", "{x | -3 > x, x in R}", "{x | x < -3, x in R}"],
    answer: "{x | x > -3, x in R}",
    hints: [
      "\"Greater than -3\" excludes -3 itself - look for the strict symbol pointing the right way.",
      "The >= option includes -3. The other two describe numbers BELOW -3.",
      "{x | x > -3, x in R}.",
    ],
    wrongFeedback: "Set-builder must match the inequality exactly: x > -3 is strict (no bracket at -3, no equality), and {x | -3 > x} says the opposite inequality. Read the symbol's direction before choosing.",
  },
  {
    n: 4, type: "short",
    question: "State the domain and range of the unrestricted line y = 2x - 4.",
    answer: "Domain: all real numbers, (-∞, ∞). Range: all real numbers, (-∞, ∞).",
    accept: ["All real numbers; all real numbers", "(-∞, ∞); (-∞, ∞)"],
    hints: [
      "The line extends forever in both directions - what x-values does it cover? What y-values?",
      "Every real x has a point on the line, and every real y is reached.",
      "Domain and range are both all real numbers.",
    ],
    wrongFeedback: "An unrestricted line extends forever in both directions: domain and range are both all real numbers, (-∞, ∞). No endpoint exists to bracket - infinity always takes a parenthesis.",
    visual: {
      kind: "graph",
      xRange: [-3, 4],
      yRange: [-6, 6],
      xStep: 1,
      yStep: 2,
      lines: [
        {
          p1: [0, -4],
          p2: [3, 2],
          tone: "a",
          label: "y = 2x − 4",
        },
      ],
      caption: "The line y = 2x − 4. The chart window is finite but the line is not — it runs off every edge of the grid and keeps going in both directions forever. State which x values it reaches and which y values it reaches, in interval notation.",
    },
  },
  {
    n: 5, type: "short",
    question: "A movie rental charges $5 per movie, for at most 6 movies, modelled by the pairs (0, 0), (1, 5), (2, 10), (3, 15), (4, 20), (5, 25), (6, 30). State the domain and range as lists.",
    answer: "Domain {0, 1, 2, 3, 4, 5, 6}; range {0, 5, 10, 15, 20, 25, 30}.",
    accept: ["{0, 1, 2, 3, 4, 5, 6}; {0, 5, 10, 15, 20, 25, 30}", "Domain {0, ..., 6}; range {0, 5, ..., 30}"],
    hints: [
      "The data is discrete - collect the first coordinates, then the second.",
      "Inputs run 0 to 6 in whole steps; outputs run 0 to 30 in steps of 5.",
      "Domain {0, ..., 6}; range {0, 5, ..., 30}.",
    ],
    wrongFeedback: "The pairs themselves are the list: domain {0, 1, 2, 3, 4, 5, 6} (whole movies, at most 6) and range {0, 5, 10, 15, 20, 25, 30} (dollars in steps of 5). Discrete data gets lists, not intervals.",
    visual: {
      kind: "graph",
      xRange: [0, 7],
      yRange: [0, 32],
      xStep: 1,
      yStep: 5,
      axisLabels: {
        x: "movies (n)",
        y: "cost ($)",
      },
      points: [
        {
          at: [0, 0],
        },
        {
          at: [1, 5],
        },
        {
          at: [2, 10],
        },
        {
          at: [3, 15],
        },
        {
          at: [4, 20],
        },
        {
          at: [5, 25],
        },
        {
          at: [6, 30],
        },
      ],
      caption: "The rental pairs plotted as seven separate points, deliberately not joined — movies come whole, so there is no point between two neighbours. Collect the domain from the first coordinates that actually have a point, and the range from their heights.",
    },
  },
  {
    n: 6, type: "mc",
    question: "Which interval notation matches {x | -2 < x <= 5}?",
    choices: ["[-2, 5]", "(-2, 5)", "(-2, 5]", "[-2, 5)"],
    answer: "(-2, 5]",
    hints: [
      "Match each endpoint: -2 is excluded (<), 5 is included (<=).",
      "Excluded takes a parenthesis; included takes a bracket.",
      "(-2, 5].",
    ],
    wrongFeedback: "Bracket discipline: -2 < x is strict, so ( at -2; x <= 5 includes 5, so ] at 5: (-2, 5]. The bracket reports whether the endpoint itself is included.",
  },
  {
    n: 7, type: "short",
    question: "A hiker's elevation graph is a continuous segment from (0 h, 400 m) to (3 h, 1000 m). State the domain and range in set-builder notation.",
    answer: "Domain {t | 0 <= t <= 3, t in R}; range {h | 400 <= h <= 1000, h in R}.",
    accept: ["{t | 0 <= t <= 3, t in R}; {h | 400 <= h <= 1000, h in R}", "Domain {t | 0 <= t <= 3}; range {h | 400 <= h <= 1000}"],
    hints: [
      "Time is the input, elevation the output; use the segment's endpoints.",
      "t runs 0 to 3; h runs 400 to 1000.",
      "Domain {t | 0 <= t <= 3, t in R}; range {h | 400 <= h <= 1000, h in R}.",
    ],
    wrongFeedback: "The hiker's segment is continuous between its endpoints: domain {t | 0 <= t <= 3, t in R} for time, range {h | 400 <= h <= 1000, h in R} for elevation. Each set-builder names its own variable.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question: "For the horizontal segment from (2, 3) to (7, 3), Tom writes: \"Domain [2, 7], range [3, 7].\" Find and correct his error.",
    answer: "Domain [2, 7]; range {3}",
    accept: ["Range is {3}, not [3, 7]; domain [2, 7] stands", "The range is just {3}", "The domain [2, 7] is right, but the range is wrong: every point on the segment has y = 3, so the range is the single value {3}. Tom took the range's second endpoint from the x-values - range comes only from y-coordinates."],
    hints: [
      "Check the range by asking: which y-values actually occur on the segment?",
      "Both endpoints have y = 3, and a horizontal segment never leaves y = 3. The 7 in Tom's range is an x-value.",
      "Range = {3}; domain [2, 7] stands.",
    ],
    wrongFeedback: "Range comes only from Y-coordinates. Every point on this segment has y = 3, so the range is the single value {3} - Tom borrowed the 7 from the x-endpoints. Domain [2, 7] was right.",
  },
  {
    n: 9, type: "short",
    question: "A linear relation's graph is the segment from (-4, 5) to (0, -3). State its range in interval notation.",
    answer: "[-3, 5]",
    accept: ["[-3, 5]", "Range [-3, 5]"],
    hints: [
      "Range reads the y-endpoints - careful: the segment falls, so order them smallest first.",
      "y runs from 5 down to -3; as a set, that is -3 to 5.",
      "Range [-3, 5].",
    ],
    wrongFeedback: "Range comes only from the y-coordinates: from 5 down to -3, written low to high as [-3, 5]. The x-endpoints (-4 and 0) describe the domain, not the range.",
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question: "Notebooks cost $12 each. The relation C = 12n models the cost of n notebooks, where n is a whole number and at most 25 can be bought. (a) State the domain and range as lists/descriptions. (b) Explain why writing the domain as the interval [0, 25] would be WRONG.",
    answer: "Domain {0, 1, 2, ..., 25}; range {0, 12, 24, ..., 300}",
    accept: ["Domain {0, 1, ..., 25}; range {0, 12, ..., 300}; [0, 25] would allow fractional notebooks", "(a) {0, 1, 2, ..., 25} and {0, 12, 24, ..., 300} (b) the data is discrete", "(a) Domain {0, 1, 2, ..., 25}; range {0, 12, 24, ..., 300}. (b) Interval notation [0, 25] claims every real number between 0 and 25 is a possible input - including n = 2.5 - but notebooks are bought whole; the data is discrete, so only the whole-number list is correct."],
    hints: [
      "Notebooks come in whole numbers only - the domain is a list, not a continuum.",
      "n runs over whole numbers 0 to 25; C takes the values 12 x those numbers, up to 12 x 25 = 300.",
      "Lists as stated; [0, 25] would falsely allow fractional notebooks.",
    ],
    wrongFeedback: "(a) Domain {0, 1, 2, ..., 25}; range {0, 12, 24, ..., 300}. (b) [0, 25] would claim n = 2.5 notebooks is a possible input - notebooks are bought whole, so the domain is a list of whole numbers, not an interval.",
    visual: {
      kind: "graph",
      xRange: [0, 26],
      yRange: [0, 320],
      xStep: 5,
      yStep: 50,
      axisLabels: {
        x: "notebooks (n)",
        y: "cost C ($)",
      },
      points: [
        {
          at: [0, 0],
        },
        {
          at: [1, 12],
        },
        {
          at: [2, 24],
        },
        {
          at: [3, 36],
        },
        {
          at: [4, 48],
        },
        {
          at: [5, 60],
        },
        {
          at: [6, 72],
        },
        {
          at: [7, 84],
        },
        {
          at: [8, 96],
        },
        {
          at: [9, 108],
        },
        {
          at: [10, 120],
        },
        {
          at: [11, 132],
        },
        {
          at: [12, 144],
        },
        {
          at: [13, 156],
        },
        {
          at: [14, 168],
        },
        {
          at: [15, 180],
        },
        {
          at: [16, 192],
        },
        {
          at: [17, 204],
        },
        {
          at: [18, 216],
        },
        {
          at: [19, 228],
        },
        {
          at: [20, 240],
        },
        {
          at: [21, 252],
        },
        {
          at: [22, 264],
        },
        {
          at: [23, 276],
        },
        {
          at: [24, 288],
        },
        {
          at: [25, 300],
        },
      ],
      caption: "C = 12n plotted the honest way for this context: one separate point for each whole number of notebooks from 0 to 25, and no line joining them — between two neighbouring points there is no possible purchase at all. Read the domain off the x values that carry a point and the range off their heights, then use the gaps between the points in your part (b) explanation.",
    },
  },
];
