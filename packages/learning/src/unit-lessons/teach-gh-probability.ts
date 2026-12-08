// Teacher plans for GCSE Higher, Probability: conditional probability from two-way tables, trees
// and Venn diagrams. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, round, reject } from "./vary.ts";
import type { Picture } from "./types.ts";

const TRAVEL: Picture = {
  kind: "table",
  head: ["", "Bus", "Walk", "Car", "Total"],
  rows: [
    ["Year 10", "30", "40", "10", "80"],
    ["Year 11", "20", "35", "15", "70"],
    ["Total", "50", "75", "25", "150"],
  ],
};

const CLUBS: Picture = {
  kind: "venn",
  a: "Drama",
  b: "Music",
  onlyA: ["14"],
  both: ["6"],
  onlyB: ["10"],
  neither: ["20"],
};

const twoWay: TeachPlan = {
  lesson: "gh-probability/two-way",
  preflight: [
    {
      prompt: "How many Year 11 pupils?",
      picture: TRAVEL,
      answer: "70",
      reteach: "Read the total at the end of the Year 11 row.",
    },
    {
      prompt: "How many Year 11 pupils walk?",
      picture: TRAVEL,
      answer: "35",
      reteach: "Where the Year 11 row meets the Walk column.",
    },
    {
      prompt: "Simplify $\\frac{35}{70}$.",
      answer: "$\\frac12$",
      reteach: "35 is half of 70, so it is a half.",
    },
  ],
  problem: {
    title: "How pupils travel",
    context:
      "The table shows how 150 pupils in Years 10 and 11 get to school. A Year 11 pupil is picked.",
    find: "The chance they walk.",
    picture: TRAVEL,
    steps: [
      { step: "Find the row you're given", result: "Year 11" },
      { step: "Its total is the bottom", result: "70" },
      { step: "The cell you want is the top", result: "$\\frac{35}{70} = \\frac12$" },
    ],
    answer: "$\\frac12$",
  },
  nonExample: {
    text: "A pupil is picked from all 150. P(walks)?",
    why: "No “given”: the total is 150, $\\frac{75}{150}$.",
  },
  hinge: {
    prompt: "P(Year 10 | walks) is…",
    picture: TRAVEL,
    options: [
      { text: "$\\frac{40}{80}$", means: "Used the Year 10 total, not the walkers." },
      { text: "$\\frac{40}{75}$", correct: true, means: "Given walks: out of 75." },
      { text: "$\\frac{40}{150}$", means: "Used everyone." },
    ],
  },
  faded: [
    {
      problem: "P(car | Year 11)",
      picture: TRAVEL,
      steps: [
        { step: "Given Year 11", result: "70" },
        { step: "Car", result: "$\\frac{15}{70}$" },
      ],
      answer: "$\\frac{15}{70}$",
    },
    {
      problem: "P(Year 10 | bus)",
      picture: TRAVEL,
      steps: [
        { step: "Given bus", result: "50" },
        { step: "Year 10", result: "$\\frac{30}{50}$" },
      ],
      answer: "$\\frac{30}{50}$",
    },
    {
      problem: "P(Year 11 | car)",
      picture: TRAVEL,
      steps: [
        { step: "Given car", result: "the Car column" },
        { step: "Total", result: "25" },
        { step: "Year 11", result: "$\\frac{15}{25}$" },
      ],
      answer: "$\\frac{15}{25}$",
    },
  ],
  youDo: {
    problem: "A bus traveller is picked. P(they're in Year 11)?",
    picture: TRAVEL,
    steps: [
      { step: "Find the column you're given", result: "Bus" },
      { step: "Its total is the bottom", result: "50" },
      { step: "The cell you want is the top", result: "$\\frac{20}{50} = \\frac25$" },
    ],
    answer: "$\\frac25$",
  },
  change: [
    { prompt: "P(Year 10 | walks)?", answer: "$\\frac{40}{75}$" },
    { prompt: "P(walks | Year 10)?", changed: "Swapped.", answer: "$\\frac{40}{80}$" },
    { prompt: "P(car | Year 11)?", changed: "Car.", answer: "$\\frac{15}{70}$" },
    { prompt: "P(Year 11 | car)?", changed: "Swapped.", answer: "$\\frac{15}{25}$" },
    { prompt: "P(walks)?", changed: "No given.", answer: "$\\frac{75}{150}$" },
  ],
  unknown: [
    { prompt: "“Given that” changes the…", answer: "Total" },
    { prompt: "Is P(A | B) the same as P(B | A)?", answer: "Not always" },
    { prompt: "P(bus | Year 10) as a decimal?", answer: "0.375" },
    { prompt: "Which total for P(walk | Year 11)?", answer: "The Year 11 total" },
  ],
  contexts: [
    {
      problem: "200 adults: 120 drive, 45 of them women. A driver is picked. P(woman)?",
      steps: [
        { step: "Given driver", result: "120" },
        { step: "Women", result: "$\\frac{45}{120} = \\frac38$" },
      ],
      answer: "$\\frac38$",
    },
    {
      problem:
        "A survey: 60 like tea, 25 of them also like coffee. A tea-lover is picked. P(likes coffee)?",
      steps: [
        { step: "Given tea", result: "60" },
        { step: "Coffee", result: "$\\frac{25}{60} = \\frac{5}{12}$" },
      ],
      answer: "$\\frac{5}{12}$",
    },
  ],
  exit: [
    { prompt: "P(car | Year 11)?", answer: "$\\frac{15}{70}$" },
    { prompt: "“Given that” changes the…", answer: "Total" },
    { prompt: "A walker is picked. P(Year 11)?", answer: "$\\frac{35}{75}$" },
  ],
};

const trees: TeachPlan = {
  lesson: "gh-probability/trees",
  preflight: [
    {
      prompt: "$0.4 \\times 0.9$",
      answer: "0.36",
      reteach: "$4 \\times 9 = 36$, two decimal places.",
    },
    {
      prompt: "$0.6 \\times 0.2$",
      answer: "0.12",
      reteach: "$6 \\times 2 = 12$, two decimal places.",
    },
    {
      prompt: "$0.36 \\div 0.48$",
      answer: "0.75",
      reteach: "Times both by 100: $36 \\div 48 = \\frac34$.",
    },
  ],
  problem: {
    title: "Rain and umbrellas",
    context:
      "P(rain) is 0.4. If it rains, Mo takes an umbrella with probability 0.9; if dry, 0.2. Mo has an umbrella.",
    find: "The chance it's raining.",
    steps: [
      { step: "Second branches are conditional", result: "R, U: 0.36; D, U: 0.12" },
      { step: "P(umbrella): add every path", result: "0.48" },
      { step: "P(rain | umbrella)", result: "$0.36 \\div 0.48 = 0.75$" },
    ],
    answer: "0.75",
  },
  nonExample: {
    text: "P(rain and umbrella).",
    why: "That's one path, 0.36: no dividing.",
  },
  hinge: {
    prompt: "P(rain | umbrella): divide 0.36 by…",
    options: [
      { text: "P(rain) = 0.4", means: "That gives P(umbrella | rain)." },
      { text: "P(umbrella) = 0.48", correct: true, means: "Given umbrella." },
      { text: "1", means: "Just the path." },
    ],
  },
  faded: [
    {
      problem: "P(A and B) = 0.2, P(B) = 0.5. P(A | B)?",
      steps: [
        { step: "Divide", result: "$0.2 \\div 0.5$" },
        { step: "So", result: "0.4" },
      ],
      answer: "0.4",
    },
    {
      problem: "P(umbrella) on the tree?",
      steps: [
        { step: "Paths", result: "0.36 and 0.12" },
        { step: "Add", result: "0.48" },
      ],
      answer: "0.48",
    },
    {
      problem: "P(snow) = 0.3; late 0.5 if snow, 0.1 if not. P(snow | late)?",
      steps: [
        { step: "Snow, late", result: "0.15" },
        { step: "P(late)", result: "$0.15 + 0.07 = 0.22$" },
        { step: "Divide", result: "0.68" },
      ],
      answer: "0.68",
    },
  ],
  youDo: {
    problem:
      "60% of pupils revise. Revisers pass with 0.8; others with 0.3. A pupil passed. P(they revised)?",
    steps: [
      { step: "Second branches are conditional", result: "R, P: 0.48; N, P: 0.12" },
      { step: "P(pass): add every path", result: "0.6" },
      { step: "P(revised | pass)", result: "$0.48 \\div 0.6 = 0.8$" },
    ],
    answer: "0.8",
  },
  change: [
    { prompt: "P(snow | late), 2 d.p.?", answer: "0.68" },
    { prompt: "P(clear | late)?", changed: "Clear.", answer: "0.32" },
    { prompt: "P(late | snow)?", changed: "Swapped.", answer: "0.5" },
    { prompt: "P(late)?", changed: "No given.", answer: "0.22" },
    { prompt: "P(on time)?", changed: "Opposite.", answer: "0.78" },
  ],
  unknown: [
    { prompt: "Second branches on a tree are…", answer: "Conditional" },
    { prompt: "P(A | B) = …", answer: "P(A and B) ÷ P(B)" },
    {
      prompt: "P(A and B) = 0.12, P(A | B) = 0.4. P(B)?",
      answer: "0.3",
      vary: (r) => {
        const [a, b] = [r.int(1, 9) / 10, r.int(1, 9) / 10];
        return {
          prompt: `P(A and B) = ${tn(round(a * b, 2))}, P(A | B) = ${tn(a)}. P(B)?`,
          answer: tn(b),
        };
      },
    },
    { prompt: "Do the branches from one point add to 1?", answer: "Yes" },
  ],
  contexts: [
    {
      problem: "A test is 95% right if ill, 10% wrong if well. 2% are ill. P(test positive)?",
      steps: [
        { step: "Ill, +", result: "0.019" },
        { step: "Well, +", result: "0.098: total 0.117" },
      ],
      answer: "0.117",
    },
    {
      problem: "Same test: a positive result. P(actually ill), 2 d.p.?",
      steps: [
        { step: "Divide", result: "$0.019 \\div 0.117$" },
        { step: "So", result: "0.16" },
      ],
      answer: "0.16",
    },
  ],
  exit: [
    { prompt: "P(A and B) = 0.2, P(B) = 0.5. P(A | B)?", answer: "0.4" },
    { prompt: "Second branches are…", answer: "Conditional" },
    { prompt: "P(rain) 0.5; late 0.6 if rain, 0.2 if dry. P(rain | late)?", answer: "0.75" },
  ],
};

const venn: TeachPlan = {
  lesson: "gh-probability/venn",
  preflight: [
    {
      prompt: "How many in music?",
      picture: CLUBS,
      answer: "16",
      reteach: "Music only and both: $10 + 6$.",
    },
    {
      prompt: "How many in both?",
      picture: CLUBS,
      answer: "6",
      reteach: "The overlap in the middle.",
    },
    {
      prompt: "Simplify $\\frac{6}{16}$.",
      answer: "$\\frac38$",
      reteach: "Divide top and bottom by 2.",
    },
  ],
  problem: {
    title: "Drama and music",
    context: "A Venn diagram shows 50 pupils' clubs. A pupil from the music club is picked.",
    find: "The chance they do drama too.",
    picture: CLUBS,
    steps: [
      { step: "Find the given circle", result: "Music" },
      { step: "Its total is the bottom", result: "16" },
      { step: "Also in drama: the top", result: "$\\frac{6}{16} = \\frac38$" },
    ],
    answer: "$\\frac38$",
  },
  nonExample: {
    text: "P(Drama ∩ Music) from all 50.",
    why: "No “given”: out of 50, $\\frac{6}{50}$.",
  },
  hinge: {
    prompt: "P(Music | Drama) is…",
    picture: CLUBS,
    options: [
      { text: "$\\frac{6}{14}$", means: "Used drama only, not the whole circle." },
      { text: "$\\frac{6}{20}$", correct: true, means: "The drama circle is 20." },
      { text: "$\\frac{6}{50}$", means: "Used everyone." },
    ],
  },
  faded: [
    {
      problem: "n(A) = 12, n(A ∩ B) = 3. P(B | A)?",
      steps: [
        { step: "Given A", result: "12" },
        { step: "Divide", result: "$\\frac{3}{12} = \\frac14$" },
      ],
      answer: "$\\frac14$",
    },
    {
      problem: "P(Music | not Drama)",
      picture: CLUBS,
      steps: [
        { step: "Not drama", result: "$10 + 20 = 30$" },
        { step: "Music", result: "$\\frac{10}{30}$" },
      ],
      answer: "$\\frac{10}{30}$",
    },
    {
      problem: "P(both | in a club)",
      picture: CLUBS,
      steps: [
        { step: "In a club", result: "$14 + 6 + 10 = 30$" },
        { step: "Both", result: "6" },
        { step: "So", result: "$\\frac{6}{30}$" },
      ],
      answer: "$\\frac{6}{30}$",
    },
  ],
  youDo: {
    problem:
      "40 people: 18 only own a car, 7 own a car and a bike, 9 only a bike. A bike owner is picked. P(also owns a car)?",
    steps: [
      { step: "Find the given circle", result: "Bike" },
      { step: "Its total is the bottom", result: "16" },
      { step: "Also a car: the top", result: "$\\frac{7}{16}$" },
    ],
    answer: "$\\frac{7}{16}$",
  },
  change: [
    { prompt: "P(Music | Drama)?", answer: "$\\frac{6}{20}$" },
    { prompt: "P(Drama | Music)?", changed: "Swapped.", answer: "$\\frac{6}{16}$" },
    { prompt: "P(Music | not Drama)?", changed: "Not drama.", answer: "$\\frac{10}{30}$" },
    { prompt: "P(both | in a club)?", changed: "In a club.", answer: "$\\frac{6}{30}$" },
    { prompt: "P(Drama | neither)?", changed: "Neither.", answer: "0" },
  ],
  unknown: [
    { prompt: "P(A | B) uses the total…", answer: "n(B)" },
    { prompt: "P(A | B) = P(B | A)?", answer: "Not always" },
    {
      prompt: "n(B) = 20, P(A | B) = 0.25. n(A ∩ B)?",
      answer: "5",
      vary: (r) => {
        const [n, p] = [
          r.pick([10, 20, 40, 50, 60, 80, 100]),
          r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75]),
        ];
        const k = n * p;
        if (!Number.isInteger(round(k, 6))) reject();
        return { prompt: `n(B) = ${n}, P(A | B) = ${tn(p)}. n(A ∩ B)?`, answer: tn(round(k, 6)) };
      },
    },
    { prompt: "When are they equal?", answer: "When n(A) = n(B)" },
  ],
  contexts: [
    {
      problem: "Of 30 pupils, 12 study French, 8 Spanish, 3 both. A Spanish pupil: P(also French)?",
      steps: [
        { step: "Given Spanish", result: "8" },
        { step: "Both", result: "$\\frac38$" },
      ],
      answer: "$\\frac38$",
    },
    {
      problem: "Of 100 shoppers, 45 bought milk, 30 bread, 15 both. A bread buyer: P(milk too)?",
      steps: [
        { step: "Given bread", result: "30" },
        { step: "Both", result: "$\\frac{15}{30} = \\frac12$" },
      ],
      answer: "$\\frac12$",
    },
  ],
  exit: [
    { prompt: "n(A) = 12, n(A ∩ B) = 3. P(B | A)?", answer: "$\\frac14$" },
    { prompt: "P(A | B) uses the total…", answer: "n(B)" },
    { prompt: "A drama pupil is picked. P(music too)?", answer: "$\\frac{6}{20}$" },
  ],
};

export const ghProbabilityPlans: TeachPlan[] = [twoWay, trees, venn];
