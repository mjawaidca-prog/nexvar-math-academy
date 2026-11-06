// Lesson T3U02 L3 - transcribed from curriculum/content/T3U02-imperial-measurement.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U02L3_GOAL =
  "I can convert up and down inside the imperial system by chaining the provided relationships - multiplying toward smaller units, dividing toward larger ones - and write results in remainder form (like 2 ft 6 in) when the job calls for it.";

export const T3U02L3_VOCAB = [
  { term: "Chain conversion", def: "converting through an in-between unit: yards -> feet -> inches, using one provided relationship per link." },
  { term: "Remainder form", def: "a measurement written as a big unit plus what's left over: 30 in = 2 ft 6 in. Job-site standard." },
  { term: "Relationship factor", def: "the provided count joining two units: 12 (in per ft), 3 (ft per yd), 16 (oz per lb), 8 (fl oz per cup)." },
];

export const T3U02L3_TEACHING = {
  workedExample:
    "Convert 5 ft to inches. The chain link is 12 in per ft, and feet are the BIGGER unit, so the count grows: 5 x 12 = 60 in. Now climb back up: convert 100 in to feet. Divide by the link: 100 / 12 = 8.33... - but job sites don't write 8.33 ft. They write the remainder form: 8 full feet use 96 in, leaving 4 in -> 8 ft 4 in. Two-link chain: convert 2 mi to yards directly from the strip: 2 x 1760 = 3520 yd. The imperial routine is identical every time: name the link, decide direction (smaller unit -> bigger count -> multiply; bigger unit -> smaller count -> divide), and use remainder form when a fractional foot would be useless.",
  selfExplanation: {
    prompt: "Converting 100 in to feet uses division because...",
    choices: [
      "Feet are bigger, so fewer measure the same length; the leftover inches become the remainder",
      "Inches are always divided, in every problem",
      "Because 100 is an even number, so it divides cleanly into feet",
    ],
    answer: "Feet are bigger, so fewer measure the same length; the leftover inches become the remainder",
  },
  paired: "Convert 7 ft to inches -> 7 x 12 = 84 in",
  faded:
    "\"Convert 45 in to remainder form: 45 / 12 = 3 full feet using ___ in, leaving ___ in -> 3 ft ___ in.\" -> 36; 9; 9",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["Feet (ft)", "Inches (in)"],
      columns: [
        {
          top: "1",
          bottom: "12"
        },
        {
          top: "5",
          bottom: "60"
        }
      ],
      caption: "The worked conversion in table form: 12 inches per foot, scaled by 5 feet, gives 60 inches. The worked example then climbs back: 100 inches is 8 full feet (96 inches) with 4 inches left over — 8 ft 4 in in remainder form."
    } satisfies VisualSpec,
    paired: {
      kind: "ratioTable",
      rowLabels: ["Feet (ft)", "Inches (in)"],
      columns: [
        {
          top: "1",
          bottom: "12"
        },
        {
          top: "7",
          bottom: "84"
        }
      ],
      caption: "The paired conversion: 7 feet at 12 inches per foot is 84 inches."
    } satisfies VisualSpec,
  },
};

export const T3U02L3_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Convert 4 ft to inches.",
    answer: "48 in",
    hints: [
      "Which unit is smaller - and so which operation grows the count?",
      "The link is 12 inches per foot.",
      "Multiply the feet by the link value.",
    ],
    wrongFeedback:
      "Feet to inches multiplies by the link: 4 x 12 = 48 in.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Feet (ft)", "Inches (in)"],
      columns: [
        {
          top: "1",
          bottom: "12"
        },
        {
          top: "4",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The link: 12 inches per foot. The ? is 4 feet in inches."
    },
  },
  {
    n: 2, type: "short",
    question: "Convert 72 in to feet.",
    answer: "6 ft",
    hints: [
      "Bigger unit means the count shrinks: which operation?",
      "Divide by the inches-per-foot link.",
      "72 shared into groups of 12 - count the groups.",
    ],
    wrongFeedback:
      "72 / 12 = 6 ft exactly - no remainder this time. Division, because feet are the bigger unit.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Inches (in)", "Feet (ft)"],
      columns: [
        {
          top: "12",
          bottom: "1"
        },
        {
          top: "72",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "Climbing up the chain: 12 inches group into 1 foot. The ? is how many feet are in 72 inches."
    },
  },
  {
    n: 3, type: "mc",
    question: "A recipe needs 3 qt of stock. How many cups is that?",
    choices: ["6 cups", "12 cups", "3 cups", "24 cups"], answer: "12 cups",
    hints: [
      "How many chain links sit between quarts and cups?",
      "Each link multiplies by 2: qt -> pt, then pt -> cups.",
      "3 x 2 = 6 (pints), then 6 x 2 - finish the chain before choosing.",
    ],
    wrongFeedback:
      "Chain it: 3 qt -> 6 pt -> 12 cups. A stops one link early (that's the pints); D doubles once too often.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Quarts (qt)", "Cups"],
      columns: [
        {
          top: "1",
          bottom: "4"
        },
        {
          top: "3",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The chained link: 1 quart is 4 cups — 2 pints of 2 cups each. The recipe needs 3 quarts; the ? is that amount in cups. Compute it, then match it to a choice."
    },
  },
  {
    n: 4, type: "short",
    question: "Convert 5 gal to quarts.",
    answer: "20 qt",
    hints: [
      "Gallons to quarts is a single link. What is its value on the strip?",
      "Gallons are bigger, quarts smaller - the count grows.",
      "Multiply the gallons by the link.",
    ],
    wrongFeedback:
      "One link: 5 x 4 = 20 qt. (4 quarts per gallon - the only imperial fact where 'quart' tells the truth about its name: a quart is a quarter of a gallon.)",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Gallons (gal)", "Quarts (qt)"],
      columns: [
        {
          top: "1",
          bottom: "4"
        },
        {
          top: "5",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "One link: 4 quarts per gallon. The ? is 5 gallons in quarts."
    },
  },
  {
    n: 5, type: "short",
    question:
      "A stage crew is hanging a streamer across a hall. The roll holds 10 yd of ribbon. The crew chief measures the hall in inches. How many inches of ribbon are on the roll?",
    answer: "360 in",
    hints: [
      "Yards to inches has an in-between unit. Name it.",
      "First link: yards to feet, x3. Second link: feet to inches, x12.",
      "Multiply all three numbers: roll length x 3 x 12.",
    ],
    wrongFeedback:
      "Chain both links: 10 yd x 3 ft/yd = 30 ft, then 30 x 12 in/ft = 360 in. Skipping the feet link is how this comes out as 30 or 120.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Yards (yd)", "Inches (in)"],
      columns: [
        {
          top: "1",
          bottom: "36"
        },
        {
          top: "10",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The whole chain in one column: 1 yard is 36 inches, through the feet link (×3, then ×12). The roll holds 10 yards; the ? is its length in inches."
    },
  },
  {
    n: 6, type: "short",
    question: "Convert 96 fl oz to cups.",
    answer: "12 cups",
    hints: [
      "Which is bigger, the cup or the fluid ounce? What does that say about the operation?",
      "Divide 96 by the fluid-ounces-per-cup value.",
      "Count groups of 8 in 96: 8 x 12 = 96 confirms it.",
    ],
    wrongFeedback:
      "96 / 8 = 12 cups. Cups are the BIGGER unit, so divide by the 8 fl oz link.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Fluid ounces (fl oz)", "Cups"],
      columns: [
        {
          top: "8",
          bottom: "1"
        },
        {
          top: "96",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The link, inverted: 8 fluid ounces group into 1 cup. The ? is how many cups are in 96 fluid ounces."
    },
  },
  {
    n: 7, type: "short",
    question: "Convert 3 tons to pounds.",
    answer: "6000 lb",
    hints: [
      "Find the ton's link value on the mass part of the strip.",
      "Tons are bigger than pounds, so the count grows: multiply.",
      "3 x 2000 - three groups of two thousand.",
    ],
    wrongFeedback:
      "3 x 2000 = 6000 lb. The imperial ton - not the tonne - is the 2000 lb unit.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Tons", "Pounds (lb)"],
      columns: [
        {
          top: "1",
          bottom: "2000"
        },
        {
          top: "3",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The mass link: 2000 pounds per imperial ton. The ? is 3 tons in pounds."
    },
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Kim converts 30 in to feet. She divides: 30 / 12 = 2.5, and writes \"2 ft 5 in.\" Find Kim's mistake and write the correct remainder form.",
    answer: "2 ft 6 in - 0.5 ft is half of 12 in = 6 in, not 5 in",
    accept: ["Kim's mistake: she read the decimal 0.5 ft as \"5 inches.\" Half a foot is 0.5 x 12 = 6 inches, not 5. Correct: 30 in = 2 ft 6 in.", "30 in = 2 ft 6 in"],
    hints: [
      "Check Kim backwards: 2 ft 5 in is how many inches in total? Does it equal 30?",
      "The 0.5 in \"2.5 ft\" is half of one foot. How many inches is half of 12?",
      "Subtract the full feet first (2 x 12 = 24 in used), then count what's left over in inches.",
    ],
    wrongFeedback:
      "0.5 ft is a decimal of a FOOT, not an inch count: half of 12 in is 6 in. 30 in = 2 ft 6 in. Never read the decimal part as inches.",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 36,
      step: 6,
      start: 0,
      points: [
        {
          value: 12,
          label: "1 ft"
        },
        {
          value: 24,
          label: "2 ft"
        }
      ],
      bracket: {
        from: 24,
        to: 30,
        label: "leftover = ? in"
      },
      caption: "Kim's 30 inches laid out on a line: full feet land at 12 and 24 inches, and the bracket shows what is left over after 2 full feet, out to the given 30 inches. The ? is that leftover in inches — the second half of the remainder form."
    },
  },
  {
    n: 9, type: "short",
    question:
      "A hallway runner is 4 yd 2 ft long. The store sells runners by the inch for a custom cut. How many inches is the runner?",
    answer: "168 in",
    hints: [
      "The measurement has two parts in two units. Convert EACH part to inches before adding.",
      "Yards to inches chains through feet (x3 then x12, or x36 directly). Feet to inches is x12.",
      "Add the two inch counts.",
    ],
    wrongFeedback:
      "Convert each part, then add: 4 yd = 4 x 36 = 144 in; 2 ft = 2 x 12 = 24 in; total 144 + 24 = 168 in.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Yards (yd)", "Inches (in)"],
      columns: [
        {
          top: "1",
          bottom: "36"
        },
        {
          top: "4",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The runner's yard part, converted: 1 yard is 36 inches, and the runner has 4 yards. The ? is that part in inches. The runner's other part, 2 feet, converts with the ×12 link — the total is the two inch counts added."
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Convert 1.5 mi to yards. (b) Check your answer by converting it to feet, using 1 yd = 3 ft - and confirm it matches 1.5 mi x 5280 ft/mi.",
    answer: "(a) 2640 yd (b) 7920 ft by both routes",
    accept: ["2640 yd; 7920 ft", "(a) 2640 yd. (b) 2640 x 3 = 7920 ft, and 1.5 x 5280 = 7920 ft - the two routes agree"],
    hints: [
      "For (a), find the direct miles-to-yards link on the strip.",
      "(a) 1.5 x 1760: compute 1760 + half of 1760. (b) Now yards to feet with the x3 link, and separately miles to feet with 5280.",
      "Compare the two feet counts - they must be identical.",
    ],
    wrongFeedback:
      "For (a): 1.5 x 1760 = 2640 yd. For (b): the check only means something if BOTH routes land on 7920 ft - if yours disagree, one link value is wrong.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Miles (mi)", "Yards (yd)"],
      columns: [
        {
          top: "1",
          bottom: "1760"
        },
        {
          top: "1.5",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "For part (a): the direct link is 1760 yards per mile, and the distance is 1.5 miles. The ? is that distance in yards. Part (b) checks it through feet, at 3 feet per yard."
    },
  },
];
