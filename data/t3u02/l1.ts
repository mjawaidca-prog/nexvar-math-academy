// Lesson T3U02 L1 - transcribed from curriculum/content/T3U02-imperial-measurement.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U02L1_GOAL =
  "I can describe how the imperial system grew out of everyday objects, name its units for length, capacity, mass and temperature with their relationships, and explain why imperial measurements are written as fractions.";

export const T3U02L1_VOCAB = [
  { term: "Imperial system", def: "the older measurement system built from body parts and everyday containers; still used daily in the United States and on Canadian job sites." },
  { term: "Foot (ft)", def: "the length unit that began as an actual human foot; now defined as exactly 12 inches." },
  { term: "Yard (yd)", def: "3 feet; historically the distance from a king's nose to his outstretched fingertip." },
  { term: "Fractional measurement", def: "a measurement written as a whole number plus a fraction, like 5 3/8 in - the normal way imperial lengths are read off a tape." },
];

export const T3U02L1_TEACHING = {
  workedExample:
    "Imperial units were not designed on a desk; they grew out of bodies and trade. The inch was a thumb's width (three barleycorns long, by law), the foot was a foot, the yard a king's reach. Because nobody coordinated them, the relationships are whatever history left behind - and they are PROVIDED, never derived. They are printed on the REFERENCE STRIP for this unit - the strip below is always available while you work: Length: 1 ft = 12 in, 1 yd = 3 ft (= 36 in), 1 mi = 1760 yd. Capacity: 1 cup = 8 fl oz, 1 pt = 2 cups, 1 qt = 2 pt, 1 gal = 4 qt. Mass: 1 lb = 16 oz, 1 ton = 2000 lb. Temperature: degrees Fahrenheit (°F), water freezing at 32°F and boiling at 212°F. Say it plainly: SI asks 'how many tens?'; imperial asks 'what's the relationship THIS time?' - and the reference strip answers it.",
  selfExplanation: {
    prompt: "Imperial conversions are harder to do in your head than SI conversions because...",
    choices: [
      "Each pair has its own historical relationship number (12, 3, 1760, 16...) - no single step size",
      "Because imperial units grew by royal decree, so their relationships follow the king's measurements",
      "Because imperial units are measured in fractions instead of decimals",
    ],
    answer: "Each pair has its own historical relationship number (12, 3, 1760, 16...) - no single step size",
  },
  paired: "Using the reference strip: how many inches are in 1 yard, and how many cups are in 1 quart? -> 1 yd = 3 ft x 12 in = 36 in; 1 qt = 2 pt x 2 cups = 4 cups",
  faded:
    "\"Chain it: 1 gal = 4 qt, and 1 qt = 4 cups (from the paired problem), so 1 gal = ___ cups.\" -> 16",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["Inches (in)", "Feet (ft)"],
      columns: [
        {
          top: "12",
          bottom: "1"
        },
        {
          top: "36",
          bottom: "3"
        }
      ],
      caption: "The first link of the length chain, in table form: 12 inches per foot, and 36 inches is 3 feet. The other chains from the worked example use the same shape: 1 yard is 3 feet, 1 cup is 8 fluid ounces, 1 pint is 2 cups, 1 quart is 2 pints, 1 gallon is 4 quarts, and 1 pound is 16 ounces."
    } satisfies VisualSpec,
    paired: {
      kind: "ratioTable",
      rowLabels: ["Inches (in)", "Yards (yd)"],
      columns: [
        {
          top: "36",
          bottom: "1"
        },
        {
          top: "72",
          bottom: "2"
        }
      ],
      caption: "The paired chain, tabled: 1 yard is 36 inches — 3 feet of 12 inches each — and 2 yards is 72 inches. The capacity chain in the same problem runs 1 quart is 2 pints, and each pint is 2 cups, so 1 quart is 4 cups."
    } satisfies VisualSpec,
  },
};

export const T3U02L1_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "How many inches are there in 1 foot?",
    answer: "12 in", accept: ["12"],
    hints: [
      "Look at the length chain on the reference strip: what is the first relationship listed?",
      "The chain reads in -> ft -> yd -> mi, and the first link joins inches to feet.",
      "State the count that defines one foot.",
    ],
    wrongFeedback:
      "The foot is DEFINED as exactly 12 inches - it is the first link in the length chain on the reference strip.",
  },
  {
    n: 2, type: "mc",
    question: "Which of these is a unit of capacity?",
    choices: ["pound", "quart", "mile", "degree"], answer: "quart",
    hints: [
      "Sort the choices by what they measure: mass, capacity, length, temperature.",
      "Only one choice belongs to the fl oz -> cup -> pt -> qt -> gal chain.",
      "Find the unit that sits between the pint and the gallon in that chain.",
    ],
    wrongFeedback:
      "A quart measures how much a container holds - capacity. A pound is mass, a mile is length, a degree is temperature.",
  },
  {
    n: 3, type: "short",
    question: "How many feet are there in 1 yard?",
    answer: "3 ft", accept: ["3"],
    hints: [
      "On the length chain, which two units does the yard connect to directly?",
      "The yard's link to the foot is a single small number on the reference strip.",
      "State the feet in one yard.",
    ],
    wrongFeedback:
      "1 yd = 3 ft. (12 is inches-per-foot - a different link in the chain. Imperial makes you check WHICH link you are on.)",
  },
  {
    n: 4, type: "short",
    question: "Add these two board lengths: 4 3/8 in + 2 1/4 in.",
    answer: "6 5/8 in", accept: ["6 5/8 in", "6.625 in"],
    hints: [
      "The denominators are 8 and 4. What common denominator lets both fractions live together?",
      "Quarters convert to eighths by doubling top and bottom: 1/4 = 2/8.",
      "Add whole inches, then add eighths: 4 + 2 and 3 + 2 eighths.",
    ],
    wrongFeedback:
      "Rewrite 1/4 as 2/8 first: 4 3/8 + 2 2/8 = 6 5/8 in. Adding fractions with different denominators without rewriting them is how cuts come up short.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "3/8 in",
          parts: 8,
          shaded: 3,
          tone: "a"
        },
        {
          label: "1/4 in",
          parts: 4,
          shaded: 1,
          tone: "b"
        }
      ],
      caption: "The two board lengths' fraction parts, each bar one inch: the first board adds 3 of 8 equal parts of an inch (tone a); the second adds 1 of 4 equal parts (tone b). The whole inches are 4 and 2. Before the parts can be added, both must be counted in the same size of part."
    },
  },
  {
    n: 5, type: "short",
    question:
      "A carpenter in Ohio orders lumber and marks her cuts as 5 7/16 in. (a) Which measurement system is she working in? (b) Explain why her cut is written with a fraction like 7/16 instead of a decimal.",
    answer: "(a) The imperial system. (b) Imperial tapes divide by halving, so sixteenths are the tape's exact marks - a fraction names the mark exactly",
    accept: ["(a) The imperial system. (b) Imperial tapes and units divide by halving - halves, quarters, eighths, sixteenths - so the marks on her tape ARE sixteenths; a fraction names the mark exactly, while a decimal (0.4375) matches no mark on the tool.", "Imperial; tape marks are sixteenths"],
    hints: [
      "For (a): which system's length unit is the inch?",
      "For (b): how were the tape's smallest marks made - by dividing into tens, or by halving over and over?",
      "Sixteen comes from halving four times: 2, 4, 8, 16. A fraction with denominator 16 names one of those marks exactly.",
    ],
    wrongFeedback:
      "For (a): inches with fractional parts are imperial's signature. For (b): the reason lives in the tool - repeated halving built the tape's marks, so fractions are the exact language of the marks.",
  },
  {
    n: 6, type: "short",
    question: "How many fluid ounces are there in 1 cup?",
    answer: "8 fl oz", accept: ["8"],
    hints: [
      "Find the capacity chain on the reference strip. What is its first relationship?",
      "The chain starts with the cup and the fluid ounce.",
      "State the count of fluid ounces in one cup.",
    ],
    wrongFeedback:
      "1 cup = 8 fl oz - the first link of the capacity chain. (Do not confuse it with the 16 ounces in a pound: fluid ounces measure volume, ounces measure mass.)",
  },
  {
    n: 7, type: "short",
    question: "Which is the longest: 1 yd, 40 in, or 3 ft?",
    answer: "40 in", accept: ["40 in - 1 yd and 3 ft tie at 36 in", "40 inches"],
    hints: [
      "Pick inches as the common unit and convert the yard and the feet.",
      "Yard: 3 x 12. Feet: 3 x 12. Notice anything?",
      "Both conversions land on the same number, below 40.",
    ],
    wrongFeedback:
      "Convert to one unit: 1 yd = 36 in and 3 ft = 36 in - those two tie - and 40 in beats both. Imperial comparisons always need the chain first.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "Dev says: \"A mile must be 1000 yards - 'mile' sounds like 'milli', and milli means a thousand.\" Find Dev's mistake and state the correct relationship between miles and yards.",
    answer: "1 mile = 1760 yards - imperial relationships come from history, not from SI prefixes",
    accept: ["Dev's mistake: he imported an SI word into an imperial system that never used it. Imperial relationships come from history, not from prefixes: 1 mile = 1760 yards (provided on the reference strip).", "1760 yards"],
    hints: [
      "Does the imperial system use SI prefixes at all? What does that do to Dev's sound-alike argument?",
      "Go to the reference strip and read the mile's actual relationship to the yard.",
      "State the correct count, and note that it is not a power of ten - no imperial relationship is.",
    ],
    wrongFeedback:
      "'Mile' is not an SI prefix word - imperial relationships come from history, not from the SI ladder. 1 mile = 1760 yards (from the reference strip).",
  },
  {
    n: 9, type: "short",
    question:
      "A US recipe calls for 2 1/2 cups of flour. The cook is doubling the recipe for a bake sale. How many cups of flour does she need?",
    answer: "5 cups",
    hints: [
      "Write 2 1/2 as a single fraction to see what is being doubled.",
      "2 1/2 = 5/2. Double it.",
      "5/2 x 2 = 10/2 - simplify to a whole number of cups.",
    ],
    wrongFeedback:
      "Doubling 2 1/2 cups: 2 x 2 1/2 = 5 cups. (In fractions: 5/2 x 2 = 5.) If you got 4 1/2, you doubled only the whole-number part.",
    visual: {
      kind: "fraction",
      bars: [
        {
          label: "2 1/2 cups",
          parts: 2,
          shaded: 2,
          tone: "a"
        },
        {
          label: "whole",
          parts: 2,
          shaded: 2,
          tone: "a"
        },
        {
          label: "and 1 half",
          parts: 2,
          shaded: 1,
          tone: "a"
        }
      ],
      caption: "The recipe amount, drawn as cups: two full cups and one cup filled to its half mark — 2 1/2 cups in all. Doubling the recipe means doubling every part of this amount; the doubled total is not drawn."
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) How many feet are there in 1 mile? (Chain it: miles -> yards -> feet.) (b) A ribbon for a parade float is 2 yd long. Write its length in inches.",
    answer: "(a) 5280 ft (b) 72 in", accept: ["5280 ft; 72 in", "(a) 5280 ft. (b) 72 in"],
    hints: [
      "For (a), chain two links: miles to yards, then yards to feet. For (b), chain yards to feet to inches.",
      "(a) 1 mi = 1760 yd, and each yard is 3 ft - multiply 1760 by 3. (b) One yard is 36 in - scale by the number of yards.",
      "(a) 1760 x 3 = ? ft. (b) 2 x 36 = ? in.",
    ],
    wrongFeedback:
      "For (a): chain the links - 1 mi = 1760 yd and 1 yd = 3 ft, so 1760 x 3 = 5280 ft. For (b): 1 yd = 36 in, so 2 x 36 = 72 in. Chaining two relationships is the standard imperial move.",
  },
];
