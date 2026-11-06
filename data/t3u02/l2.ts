// Lesson T3U02 L2 - transcribed from curriculum/content/T3U02-imperial-measurement.md
import type { PracticeItem } from "../u04";
import type { VisualSpec } from "../visuals";

export const T3U02L2_GOAL =
  "I can explain how the American and British imperial systems split, state the litre value of both gallons, convert between litres and each gallon, and keep tons and tonnes straight.";

export const T3U02L2_VOCAB = [
  { term: "US gallon", def: "the American capacity unit: 1 gal (US) ≈ 3.7854 L. The gallon in every US gas station and US recipe." },
  { term: "Imperial gallon", def: "the British/Canadian-historical capacity unit: 1 gal (imp) ≈ 4.5461 L - about 20% bigger than the US gallon." },
  { term: "Bushel", def: "a farm capacity unit for grain and produce; the US bushel ≈ 35.2391 L. (British bushels differed again - one more split.)" },
  { term: "Ton vs tonne", def: "a ton is imperial mass: 2000 lb. A tonne is SI mass: 1000 kg (≈ 2205 lb). Same sound, different amounts." },
];

export const T3U02L2_TEACHING = {
  workedExample:
    "Britain standardized its gallon in 1824 (the imperial gallon, based on 10 pounds of water). The young United States kept the OLDER, smaller gallon it had inherited - and the two systems have disagreed ever since. Canada used the imperial gallon until metrication in the 1970s, which is why older Canadian recipes, fuel economy figures and farm measures use the BIG gallon, while anything American uses the small one. The provided facts - these lines are added to the reference strip from L1: 1 gal (US) ≈ 3.7854 L; 1 gal (imp) ≈ 4.5461 L; 1 gal (imp) ≈ 1.2 gal (US). Worked conversion: a 10 L jerry can in both systems. US: 10 / 3.7854 = 2.64 -> ≈ 2.64 gal (US). Imperial: 10 / 4.5461 = 2.20 -> ≈ 2.20 gal (imp). Same can, two counts - the bigger gallon gives the smaller count, every time. Reasonableness anchor: an imperial gallon is about 3/4 L more than a US gallon (4.5461 - 3.7854 ≈ 0.76 L).",
  selfExplanation: {
    prompt: "The same 10 L can is 2.64 US gallons but only 2.20 imperial gallons because...",
    choices: [
      "The imperial gallon is a larger unit, so fewer of them fill the same volume",
      "Canadian litres are bigger than American litres",
      "Because the US gallon is measured in litres and the imperial gallon in millilitres",
    ],
    answer: "The imperial gallon is a larger unit, so fewer of them fill the same volume",
  },
  paired: "Convert 20 L to imperial gallons -> 20 / 4.5461 = 4.399... -> ≈ 4.40 gal (imp)",
  faded:
    "\"Convert 20 L to US gallons: 20 / 3.7854 = ___ gal (US) (nearest hundredth).\" -> 5.28",
  visuals: {
    workedExample: {
      kind: "ratioTable",
      rowLabels: ["Litres (L)", "US gallons (gal)"],
      columns: [
        {
          top: "3.7854",
          bottom: "1"
        },
        {
          top: "10",
          bottom: "2.64"
        }
      ],
      caption: "The jerry can in US gallons: 3.7854 litres per US gallon, and 10 litres, gives about 2.64 US gallons. In imperial gallons the same can is 10 divided by 4.5461, about 2.20 — the bigger gallon gives the smaller count."
    } satisfies VisualSpec,
    paired: {
      kind: "ratioTable",
      rowLabels: ["Litres (L)", "Imperial gallons (gal)"],
      columns: [
        {
          top: "4.5461",
          bottom: "1"
        },
        {
          top: "20",
          bottom: "4.40"
        }
      ],
      caption: "The paired conversion: 4.5461 litres per imperial gallon, scaled to 20 litres, gives about 4.40 imperial gallons."
    } satisfies VisualSpec,
  },
};

export const T3U02L2_ITEMS: PracticeItem[] = [
  {
    n: 1, type: "short",
    question: "Which is the larger unit: the US gallon or the imperial gallon?",
    answer: "The imperial gallon", accept: ["Imperial gallon"],
    hints: [
      "Both gallons have provided litre values on the reference strip. Read them side by side.",
      "Compare 4.5461 with 3.7854 - which litre count is bigger?",
      "The gallon with the bigger litre count is the bigger unit.",
    ],
    wrongFeedback:
      "1 gal (imp) ≈ 4.5461 L beats 1 gal (US) ≈ 3.7854 L. The imperial gallon is about 20% larger.",
    visual: {
      kind: "numberLine",
      min: 0,
      max: 7,
      step: 1,
      points: [
        {
          value: 3.7854,
          label: "1 gal (US) ≈ 3.7854 L",
          tone: "a"
        },
        {
          value: 4.5461,
          label: "1 gal (imp) ≈ 4.5461 L",
          tone: "b"
        }
      ],
      caption: "Both gallons measured in litres, on one line: the US gallon sits at about 3.7854 litres (tone a) and the imperial gallon at about 4.5461 litres (tone b). The point further right is the larger unit — say which one it is."
    },
  },
  {
    n: 2, type: "short",
    question: "Using the provided relationship, 1 imperial gallon is about how many US gallons?",
    answer: "≈ 1.2 US gallons", accept: ["1.2 US gallons", "About 1.2"],
    hints: [
      "Find the line on the reference strip that relates the two gallons to each other (not to litres).",
      "The factor is a little above 1 - the imperial gallon is worth a little more than one US gallon.",
      "State the provided factor.",
    ],
    wrongFeedback:
      "The strip gives it directly: 1 gal (imp) ≈ 1.2 gal (US). Check it against the litres: 4.5461 / 3.7854 = 1.201... ✓.",
  },
  {
    n: 3, type: "short",
    question: "Convert 15 L to US gallons. (1 gal (US) ≈ 3.7854 L; nearest hundredth.)",
    answer: "≈ 3.96 gal (US)", accept: ["3.96 gal (US)", "3.96"],
    hints: [
      "The factor is litres PER gallon, so the operation that counts gallons is...?",
      "Divide 15 by 3.7854.",
      "Round to the nearest hundredth; the count should be between 3 and 4.",
    ],
    wrongFeedback:
      "Gallons = litres / litres-per-gallon: 15 / 3.7854 = 3.9626... ≈ 3.96. (Multiplying would claim the can holds 56.8 gallons.)",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Litres (L)", "US gallons (gal)"],
      columns: [
        {
          top: "3.7854",
          bottom: "1"
        },
        {
          top: "15",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The given factor: 1 US gallon is about 3.7854 litres. The ? is 15 litres in US gallons, to the nearest hundredth."
    },
  },
  {
    n: 4, type: "short",
    question: "Convert 15 L to imperial gallons. (1 gal (imp) ≈ 4.5461 L; nearest hundredth.)",
    answer: "≈ 3.30 gal (imp)", accept: ["3.30 gal (imp)", "3.30"],
    hints: [
      "Same setup as Q3, but swap in the imperial factor.",
      "Divide 15 by 4.5461.",
      "Your count must come out SMALLER than Q3's 3.96 - if it didn't, the factors got swapped.",
    ],
    wrongFeedback:
      "15 / 4.5461 = 3.2995... ≈ 3.30 gal (imp). Compare with Q3: same 15 L, smaller count - because this gallon is bigger.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Litres (L)", "Imperial gallons (gal)"],
      columns: [
        {
          top: "4.5461",
          bottom: "1"
        },
        {
          top: "15",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The same 15 litres with the other factor: 1 imperial gallon is about 4.5461 litres. The ? must come out smaller than the US-gallon count, because this gallon is bigger."
    },
  },
  {
    n: 5, type: "short",
    question:
      "A US car's fuel tank holds 12 US gallons. The owner is filling up in litres in Ontario. How many litres will a full tank take? (1 gal (US) ≈ 3.7854 L; nearest tenth.)",
    answer: "≈ 45.4 L", accept: ["45.4 L"],
    hints: [
      "You HAVE gallons and want litres - the factor gives litres per one gallon. Scale it or divide by it?",
      "Multiply 12 by 3.7854.",
      "Round to the nearest tenth; a mid-size car tank in the mid-40s of litres is reasonable.",
    ],
    wrongFeedback:
      "This direction multiplies - litres per gallon scaled by the gallon count: 12 x 3.7854 = 45.4248 ≈ 45.4 L.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["US gallons (gal)", "Litres (L)"],
      columns: [
        {
          top: "1",
          bottom: "3.7854"
        },
        {
          top: "12",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The tank, converted the building way: each of the 12 US gallons contributes 3.7854 litres. The ? is a full tank in litres, to the nearest tenth."
    },
  },
  {
    n: 6, type: "mc",
    question:
      "A cookbook printed in Canada in 1965 calls for \"1 gallon of water\" for a soup batch. In litres, that is closest to:",
    choices: ["3.79 L", "4.55 L", "1.2 L", "4.0 L"], answer: "4.55 L",
    hints: [
      "Which country's gallon did Canada use before metrication - and in what decade was this book printed?",
      "Pre-1970s Canada = imperial gallon. Find its litre value on the strip.",
      "Match the litre value to the closest choice.",
    ],
    wrongFeedback:
      "Canada used the IMPERIAL gallon until the 1970s, so a 1965 Canadian recipe means the big gallon: ≈ 4.5461 L -> 4.55 L. A is the US gallon - the trap this lesson exists for.",
  },
  {
    n: 7, type: "short",
    question:
      "Which is heavier: 5 tons or 5 tonnes? Use the provided facts (1 ton = 2000 lb; 1 tonne = 1000 kg; 1 kg ≈ 2.2046 lb).",
    answer: "5 tonnes is heavier", accept: ["5 tonnes (11,023 lb vs 10,000 lb)", "5 tonnes"],
    hints: [
      "Convert each side to pounds separately before comparing anything.",
      "Tons side: 5 x 2000. Tonnes side: first to kilograms (5 x 1000), then kilograms to pounds with the provided factor.",
      "Compare the two pound counts.",
    ],
    wrongFeedback:
      "Compute both in pounds: 5 tons = 5 x 2000 = 10,000 lb. 5 tonnes = 5000 kg x 2.2046 ≈ 11,023 lb. The tonnes outweigh the tons by about 1023 lb - the sound-alike trap, measured.",
  },
  {
    n: 8, type: "short", gate: true, gateLabel: "Gate - error analysis",
    question:
      "A website converts a vintage Canadian boat's 20 imperial gallon fuel tank like this: 20 x 3.7854 = 75.708, and reports \"the tank holds about 75.7 L.\" Find the website's mistake and give the correct capacity in litres (nearest tenth).",
    answer: "≈ 90.9 L - the site used the US gallon factor for an imperial gallon tank",
    accept: ["The website's mistake: it used the US gallon factor for an IMPERIAL gallon tank. Correct: 20 x 4.5461 = 90.922 ≈ 90.9 L. The error under-reports the tank by about 15 L.", "90.9 L"],
    hints: [
      "The tank is Canadian and vintage - which gallon applies, and which factor did the site actually use?",
      "Recompute with the imperial factor from the strip: 20 x 4.5461.",
      "Round to the nearest tenth, then subtract the site's 75.7 to feel the size of the mistake.",
    ],
    wrongFeedback:
      "The tank is IMPERIAL gallons, so the US factor 3.7854 does not apply. Use the imperial factor: 20 x 4.5461 = 90.922 ≈ 90.9 L. The US factor under-reports the tank by about 15 L.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Imperial gallons (gal)", "Litres (L)"],
      columns: [
        {
          top: "1",
          bottom: "4.5461"
        },
        {
          top: "20",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The tank's own factor: 1 imperial gallon is about 4.5461 litres, and the tank holds 20 imperial gallons. The ? is its capacity in litres. The website used the US factor, 3.7854 — that factor is not in this table."
    },
  },
  {
    n: 9, type: "short",
    question:
      "A grain elevator buys wheat by the bushel; 1 US bushel ≈ 35.2391 L. A farmer delivers 40 bushels. About how many litres of volume is that? (Nearest ten litres.)",
    answer: "≈ 1410 L", accept: ["1410 L", "≈ 1,410 L", "1,410 L"],
    hints: [
      "You know the count (40) and the volume per unit. Which operation scales a unit value up to a total?",
      "Multiply 40 by 35.2391.",
      "Round to the nearest ten: your answer sits just above 1400.",
    ],
    wrongFeedback:
      "40 x 35.2391 = 1409.564 L -> about 1410 L. Bushels scale by multiplication - you have the count and the per-bushel volume.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["Bushels (US)", "Litres (L)"],
      columns: [
        {
          top: "1",
          bottom: "35.2391"
        },
        {
          top: "40",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "The delivery, scaled from the unit value: 1 US bushel is about 35.2391 litres, and the farmer delivered 40 bushels. The ? is the volume in litres, to the nearest ten litres."
    },
  },
  {
    n: 10, type: "short", gate: true, gateLabel: "Gate - must-pass",
    question:
      "(a) Convert 5 US gallons to litres (nearest tenth). (b) Convert 5 imperial gallons to litres (nearest tenth), and state how many more litres the imperial amount is.",
    answer: "(a) ≈ 18.9 L (b) ≈ 22.7 L - about 3.8 L more",
    accept: ["18.9 L; 22.7 L; 3.8 L more", "(a) 18.9 L (b) 22.7 L; 3.8 L more"],
    hints: [
      "Both parts multiply a 5-gallon count by a litres-per-gallon factor - but the factors differ. Pull both from the strip first.",
      "(a) 5 x 3.7854. (b) 5 x 4.5461. Round each to the nearest tenth.",
      "Subtract the (a) result from the (b) result for the difference.",
    ],
    wrongFeedback:
      "(a) 5 x 3.7854 = 18.927 ≈ 18.9 L. (b) 5 x 4.5461 = 22.7305 ≈ 22.7 L. Difference: 22.7 - 18.9 = 3.8 L - five gallons a side, and the split is worth almost a full US gallon.",
    visual: {
      kind: "ratioTable",
      rowLabels: ["US gallons (gal)", "Litres (L)"],
      columns: [
        {
          top: "1",
          bottom: "3.7854"
        },
        {
          top: "5",
          bottom: "?"
        }
      ],
      highlightCol: 1,
      caption: "For part (a): each of the 5 US gallons contributes 3.7854 litres; the ? is the total, to the nearest tenth. Part (b) repeats this shape with the imperial factor, 4.5461 — then compare the two totals."
    },
  },
];
