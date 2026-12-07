// Teacher plans for GCSE Foundation, Ratio 1: fractions and ratio, one quantity as a fraction of
// another, ratio notation, sharing in a ratio, and part and whole. Each opens with the pupil
// lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, fr, hcfOf, range, reject, draw } from "./vary.ts";

const fractionsInRatio: TeachPlan = {
  lesson: "gf-ratio-1/fractions-in-ratio",
  preflight: [
    {
      prompt: "How many parts in the ratio 3 : 5?",
      answer: "8",
      reteach: "Add the numbers in the ratio: $3 + 5$.",
    },
    {
      prompt: "$1 - \\frac25$",
      answer: "$\\frac35$",
      reteach: "A whole is five fifths: take away two.",
    },
    {
      prompt: "Simplify $\\frac{2}{10}$.",
      answer: "$\\frac15$",
      reteach: "Divide top and bottom by 2.",
    },
  ],
  problem: {
    title: "The class",
    context: "In a class, boys : girls is 3 : 5.",
    find: "The fraction of the class that are girls.",
    steps: [
      { step: "Add the parts: the whole", result: "$3 + 5 = 8$" },
      { step: "Each part over the whole", result: "girls: $\\frac58$" },
    ],
    answer: "$\\frac58$",
  },
  nonExample: {
    text: "“There are 5 girls for every 3 boys”, as a fraction: $\\frac53$?",
    why: "That compares girls to boys, part to part. A fraction of the class needs the whole.",
  },
  hinge: {
    prompt: "$\\frac38$ is grass, the rest paving. Grass : paving is…",
    options: [
      { text: "3 : 8", means: "Compared part with whole." },
      { text: "3 : 5", correct: true, means: "Part with part." },
      { text: "5 : 3", means: "Wrong order." },
    ],
  },
  faded: [
    {
      problem: "A : B = 1 : 4. What fraction is A?",
      steps: [
        { step: "Whole", result: "5 parts" },
        { step: "A", result: "$\\frac15$" },
      ],
      answer: "$\\frac15$",
    },
    {
      problem: "$\\frac13$ are red, the rest blue. Red : blue?",
      steps: [
        { step: "Blue", result: "$\\frac23$" },
        { step: "Part : part", result: "1 : 2" },
      ],
      answer: "1 : 2",
    },
    {
      problem: "3 : 7. What fraction is the 7 part?",
      steps: [
        { step: "Whole", result: "10" },
        { step: "Part over whole", result: "$\\frac{7}{10}$" },
        { step: "Simplest?", result: "yes" },
      ],
      answer: "$\\frac{7}{10}$",
    },
  ],
  youDo: {
    problem: "Squash : water is 2 : 7. What fraction of the drink is water?",
    steps: [
      { step: "Add the parts: the whole", result: "9" },
      { step: "Each part over the whole", result: "water: $\\frac79$" },
    ],
    answer: "$\\frac79$",
  },
  change: [
    {
      prompt: "$\\frac38$ grass, rest paving. Grass : paving?",
      answer: "3 : 5",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 12), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return {
          prompt: `$${fr(a, b)}$ grass, rest paving. Grass\u00a0:\u00a0paving?`,
          answer: `${a}\u00a0:\u00a0${b - a}`,
        };
      },
    },
    {
      prompt: "$\\frac58$ grass?",
      changed: "More grass.",
      answer: "5 : 3",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 12), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return {
          prompt: `$${fr(a, b)}$ grass, rest paving. Grass\u00a0:\u00a0paving?`,
          answer: `${a}\u00a0:\u00a0${b - a}`,
        };
      },
    },
    {
      prompt: "$\\frac14$ grass?",
      changed: "Quarters.",
      answer: "1 : 3",
      vary: (r) => {
        const b = r.int(2, 12);
        return {
          prompt: `$${fr(1, b)}$ grass, rest paving. Grass\u00a0:\u00a0paving?`,
          answer: `1\u00a0:\u00a0${b - 1}`,
        };
      },
    },
    {
      prompt: "$\\frac{2}{10}$ grass?",
      changed: "Tenths.",
      answer: "1 : 4",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 6), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const k = r.int(2, 4);
        return {
          prompt: `$\\frac{${a * k}}{${b * k}}$ grass, rest paving. Grass\u00a0:\u00a0paving?`,
          answer: `${a}\u00a0:\u00a0${b - a}`,
        };
      },
    },
    {
      prompt: "$\\frac12$ grass?",
      changed: "Half.",
      answer: "1 : 1",
      vary: (r) => {
        const k = r.int(2, 8);
        return {
          prompt: `$\\frac{${k}}{${2 * k}}$ grass, rest paving. Grass\u00a0:\u00a0paving?`,
          answer: "1\u00a0:\u00a01",
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "A : B = 2 : □. A is $\\frac29$. Find □.",
      answer: "7",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 12), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return {
          prompt: `A\u00a0:\u00a0B = ${a}\u00a0:\u00a0□. A is $${fr(a, b)}$. Find □.`,
          answer: `${b - a}`,
        };
      },
    },
    {
      prompt: "Boys are $\\frac{4}{11}$. Boys : girls?",
      answer: "4 : 7",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 15), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return {
          prompt: `Boys are $${fr(a, b)}$. Boys\u00a0:\u00a0girls?`,
          answer: `${a}\u00a0:\u00a0${b - a}`,
        };
      },
    },
    {
      prompt: "1 : 1. Fraction for each?",
      answer: "$\\frac12$",
      vary: (r) => {
        const k = r.int(3, 6);
        return {
          prompt: `${Array(k).fill("1").join("\u00a0:\u00a0")}. Fraction for each?`,
          answer: `$${fr(1, k)}$`,
        };
      },
    },
    {
      prompt: "A : B : C = 1 : 2 : 3. Fraction C?",
      answer: "$\\frac12$",
      vary: (r) => {
        const [a, b, c] = [r.int(1, 5), r.int(1, 5), r.int(1, 6)];
        return {
          prompt: `A\u00a0:\u00a0B\u00a0:\u00a0C = ${a}\u00a0:\u00a0${b}\u00a0:\u00a0${c}. Fraction C?`,
          answer: `$${fr(c, a + b + c)}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "Cats : dogs at a shelter is 4 : 5. What fraction are cats?",
      steps: [
        { step: "Whole", result: "9" },
        { step: "Cats", result: "$\\frac49$" },
      ],
      answer: "$\\frac49$",
    },
    {
      problem: "$\\frac{3}{10}$ of a garden is pond, the rest lawn. Pond : lawn?",
      steps: [
        { step: "Lawn", result: "$\\frac{7}{10}$" },
        { step: "Part : part", result: "3 : 7" },
      ],
      answer: "3 : 7",
    },
  ],
  exit: [
    { prompt: "A : B = 1 : 4. Fraction A?", answer: "$\\frac15$" },
    { prompt: "$\\frac13$ red, the rest blue. Red : blue?", answer: "1 : 2" },
    { prompt: "Paint is mixed white : blue = 5 : 1. What fraction is blue?", answer: "$\\frac16$" },
  ],
};

const fractionOfAnother: TeachPlan = {
  lesson: "gf-ratio-1/fraction-of-another",
  preflight: [
    {
      prompt: "How many minutes in 2 hours?",
      answer: "120",
      reteach: "60 minutes in an hour: $2 \\times 60$.",
    },
    {
      prompt: "Simplify $\\frac{40}{120}$.",
      answer: "$\\frac13$",
      reteach: "Divide top and bottom by 40.",
    },
    {
      prompt: "How many cm in 2 m?",
      answer: "200",
      reteach: "100 cm in a metre: $2 \\times 100$.",
    },
  ],
  problem: {
    title: "Screen time",
    context: "Kai spends 40 minutes of a 2-hour evening gaming.",
    find: "What fraction of the evening that is.",
    steps: [
      { step: "Make the units the same", result: "2 hours = 120 minutes" },
      { step: "Part over whole", result: "$\\frac{40}{120}$" },
      { step: "Simplify", result: "$\\frac13$" },
    ],
    answer: "$\\frac13$",
  },
  nonExample: {
    text: "40 minutes of a 120-minute evening.",
    why: "Already the same units: go straight to part over whole.",
  },
  hinge: {
    prompt: "45 seconds as a fraction of 3 minutes is…",
    options: [
      { text: "4", means: "Put the whole over the part." },
      { text: "$\\frac14$", correct: true, means: "$\\frac{45}{180}$." },
      { text: "$\\frac{45}{3}$", means: "Didn't change the units." },
    ],
  },
  faded: [
    {
      problem: "20 minutes of an hour.",
      steps: [
        { step: "Same units", result: "$\\frac{20}{60}$" },
        { step: "Simplify", result: "$\\frac13$" },
      ],
      answer: "$\\frac13$",
    },
    {
      problem: "40 cm of 2 m.",
      steps: [
        { step: "Same units", result: "$\\frac{40}{200}$" },
        { step: "Simplify", result: "$\\frac15$" },
      ],
      answer: "$\\frac15$",
    },
    {
      problem: "300 g of 2 kg.",
      steps: [
        { step: "Same units", result: "2000 g" },
        { step: "Part over whole", result: "$\\frac{300}{2000}$" },
        { step: "Simplify", result: "$\\frac{3}{20}$" },
      ],
      answer: "$\\frac{3}{20}$",
    },
  ],
  youDo: {
    problem: "A 1.5 km walk: 600 m is uphill. What fraction is uphill?",
    steps: [
      { step: "Make the units the same", result: "1500 m" },
      { step: "Part over whole", result: "$\\frac{600}{1500}$" },
      { step: "Simplify", result: "$\\frac25$" },
    ],
    answer: "$\\frac25$",
  },
  change: [
    {
      prompt: "20 s of 2 minutes?",
      answer: "$\\frac16$",
      vary: (r) => {
        const m = r.int(1, 5);
        const s = 5 * r.int(1, 12 * m - 1);
        return {
          prompt: `${s} s of ${m} minute${m === 1 ? "" : "s"}?`,
          answer: `$${fr(s, 60 * m)}$`,
        };
      },
    },
    {
      prompt: "40 s of 2 minutes?",
      changed: "Double the part.",
      answer: "$\\frac13$",
      vary: (r) => {
        const m = r.int(1, 5);
        const s = 10 * r.int(1, 6 * m - 1);
        return {
          prompt: `${s} s of ${m} minute${m === 1 ? "" : "s"}?`,
          answer: `$${fr(s, 60 * m)}$`,
        };
      },
    },
    {
      prompt: "20 s of 4 minutes?",
      changed: "Double the whole.",
      answer: "$\\frac{1}{12}$",
      vary: (r) => {
        const m = r.int(2, 6);
        const s = 5 * r.int(1, 11);
        return { prompt: `${s} s of ${m} minutes?`, answer: `$${fr(s, 60 * m)}$` };
      },
    },
    {
      prompt: "20 minutes of 2 hours?",
      changed: "Minutes and hours.",
      answer: "$\\frac16$",
      vary: (r) => {
        const h = r.int(1, 4);
        const m = 5 * r.int(1, 12 * h - 1);
        return {
          prompt: `${m} minutes of ${h} hour${h === 1 ? "" : "s"}?`,
          answer: `$${fr(m, 60 * h)}$`,
        };
      },
    },
    {
      prompt: "2 hours of a day?",
      changed: "A day.",
      answer: "$\\frac{1}{12}$",
      vary: (r) => {
        const h = r.int(1, 20);
        return { prompt: `${h} hour${h === 1 ? "" : "s"} of a day?`, answer: `$${fr(h, 24)}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "12 of 16 people?",
      answer: "$\\frac34$",
      vary: (r) => {
        const b = r.int(5, 40);
        const a = r.int(1, b - 1);
        return { prompt: `${a} of ${b} people?`, answer: `$${fr(a, b)}$` };
      },
    },
    {
      prompt: "□ minutes is $\\frac14$ of an hour. Find □.",
      answer: "15",
      vary: (r) => {
        const d = r.pick([2, 3, 4, 5, 6, 10, 12]);
        const a = r.pick(range(1, d - 1).filter((x) => hcfOf(x, d) === 1));
        return {
          prompt: `□ minutes is $${fr(a, d)}$ of an hour. Find □.`,
          answer: `${(60 * a) / d}`,
        };
      },
    },
    {
      prompt: "50p as a fraction of £2?",
      answer: "$\\frac14$",
      vary: (r) => {
        const [l, p] = [r.int(1, 5), 5 * r.int(1, 19)];
        return { prompt: `${p}p as a fraction of £${l}?`, answer: `$${fr(p, 100 * l)}$` };
      },
    },
    {
      prompt: "Which is bigger: 30 min of 2 h, or 20 min of 1 h?",
      answer: "20 min of 1 h",
      vary: (r) => {
        const [h1, h2] = [r.int(1, 4), r.int(1, 4)];
        const [m1, m2] = [10 * r.int(1, 6 * h1 - 1), 10 * r.int(1, 6 * h2 - 1)];
        if (m1 * h2 === m2 * h1) reject();
        const [one, two] = [`${m1} min of ${h1} h`, `${m2} min of ${h2} h`];
        return {
          prompt: `Which is bigger: ${one}, or ${two}?`,
          answer: m1 * h2 > m2 * h1 ? one : two,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A film is 1 hour 30 minutes. 18 minutes are adverts. What fraction?",
      steps: [
        { step: "Same units", result: "90 minutes" },
        { step: "Simplify", result: "$\\frac{18}{90} = \\frac15$" },
      ],
      answer: "$\\frac15$",
    },
    {
      problem: "£1.20 of a £4 bill is the tip. What fraction?",
      steps: [
        { step: "Pence", result: "$\\frac{120}{400}$" },
        { step: "Simplify", result: "$\\frac{3}{10}$" },
      ],
      answer: "$\\frac{3}{10}$",
    },
  ],
  exit: [
    { prompt: "20 minutes of an hour?", answer: "$\\frac13$" },
    { prompt: "40 cm of 2 m?", answer: "$\\frac15$" },
    { prompt: "A 2 kg bag of flour: 500 g is used. What fraction?", answer: "$\\frac14$" },
  ],
};

const notation: TeachPlan = {
  lesson: "gf-ratio-1/notation",
  preflight: [
    {
      prompt: "1.5 kg in grams?",
      answer: "1500",
      reteach: "1000 g in a kilogram: $1.5 \\times 1000$.",
    },
    {
      prompt: "HCF of 400 and 1500?",
      answer: "100",
      reteach: "Both end in 00, and 4 and 15 share no factor.",
    },
    { prompt: "Simplify 6 : 9.", answer: "2 : 3", reteach: "Divide both by 3, the HCF." },
  ],
  problem: {
    title: "The recipe",
    context: "A recipe uses 400 g of flour and 1.5 kg of potatoes.",
    find: "The ratio of flour to potatoes, as simply as possible.",
    steps: [
      { step: "Make the units the same", result: "400 : 1500" },
      { step: "Divide by the HCF", result: "÷ 100" },
      { step: "Simplest form", result: "4 : 15" },
    ],
    answer: "4 : 15",
  },
  nonExample: {
    text: "3 : 4",
    why: "3 and 4 share no factor: already as simple as it gets.",
  },
  hinge: {
    prompt: "24 : 36 in its simplest form is…",
    options: [
      { text: "6 : 9", means: "Stopped too soon: 3 still divides both." },
      { text: "2 : 3", correct: true, means: "÷ 12." },
      { text: "12 : 18", means: "Only halved." },
    ],
  },
  faded: [
    {
      problem: "Simplify 15 : 25.",
      steps: [
        { step: "HCF", result: "5" },
        { step: "Divide", result: "3 : 5" },
      ],
      answer: "3 : 5",
    },
    {
      problem: "Simplify 1.2 : 0.8.",
      steps: [
        { step: "× 10", result: "12 : 8" },
        { step: "÷ 4", result: "3 : 2" },
      ],
      answer: "3 : 2",
    },
    {
      problem: "30 min : 2 hours.",
      steps: [
        { step: "Same units", result: "30 : 120" },
        { step: "HCF", result: "30" },
        { step: "Divide", result: "1 : 4" },
      ],
      answer: "1 : 4",
    },
  ],
  youDo: {
    problem: "A drink: 250 ml squash, 1.25 litres water. Simplest squash : water?",
    steps: [
      { step: "Make the units the same", result: "250 : 1250" },
      { step: "Divide by the HCF", result: "÷ 250" },
      { step: "Simplest form", result: "1 : 5" },
    ],
    answer: "1 : 5",
  },
  change: [
    {
      prompt: "30 : 45",
      answer: "2 : 3",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        const k = r.int(2, 15);
        return { prompt: `${a * k}\u00a0:\u00a0${b * k}`, answer: `${a}\u00a0:\u00a0${b}` };
      },
    },
    {
      prompt: "30 : 75",
      changed: "75.",
      answer: "2 : 5",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        const k = r.int(2, 15);
        return { prompt: `${a * k}\u00a0:\u00a0${b * k}`, answer: `${a}\u00a0:\u00a0${b}` };
      },
    },
    {
      prompt: "30 : 45 : 60",
      changed: "Three parts.",
      answer: "2 : 3 : 4",
      vary: (r) => {
        const [a, b, c] = [r.int(1, 6), r.int(1, 6), r.int(1, 6)];
        if (hcfOf(hcfOf(a, b), c) !== 1) reject();
        const k = r.int(2, 12);
        return {
          prompt: `${a * k}\u00a0:\u00a0${b * k}\u00a0:\u00a0${c * k}`,
          answer: `${a}\u00a0:\u00a0${b}\u00a0:\u00a0${c}`,
        };
      },
    },
    {
      prompt: "£3 : 45p",
      changed: "Units.",
      answer: "20 : 3",
      vary: (r) => {
        const [l, p] = [r.int(1, 9), 5 * r.int(1, 19)];
        const h = hcfOf(100 * l, p);
        return {
          prompt: `£${l}\u00a0:\u00a0${p}p`,
          answer: `${(100 * l) / h}\u00a0:\u00a0${p / h}`,
        };
      },
    },
    {
      prompt: "0.3 : 0.45",
      changed: "Decimals.",
      answer: "2 : 3",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        const k = r.int(2, 9);
        return {
          prompt: `${tn((a * k) / 100)}\u00a0:\u00a0${tn((b * k) / 100)}`,
          answer: `${a}\u00a0:\u00a0${b}`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "□ : 20 = 3 : 4. Find □.",
      answer: "15",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        const k = r.int(2, 9);
        return {
          prompt: `□\u00a0:\u00a0${b * k} = ${a}\u00a0:\u00a0${b}. Find □.`,
          answer: `${a * k}`,
        };
      },
    },
    {
      prompt: "Is 4 : 6 the same as 6 : 9?",
      answer: "Yes: both 2 : 3",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 7), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const [k, m] = draw(r, range(2, 6), 2);
        const same = r.bool();
        const d = same ? 0 : 1;
        return {
          prompt: `Is ${a * k}\u00a0:\u00a0${b * k} the same as ${a * m}\u00a0:\u00a0${b * m + d}?`,
          answer: same ? `Yes: both ${a}\u00a0:\u00a0${b}` : "No",
        };
      },
    },
    {
      prompt: "Write 2 : 5 in the form 1 : n.",
      answer: "1 : 2.5",
      vary: (r) => {
        const a = r.pick([2, 4, 5, 8]);
        const b = r.pick(range(a + 1, 3 * a).filter((x) => hcfOf(x, a) === 1));
        return {
          prompt: `Write ${a}\u00a0:\u00a0${b} in the form 1\u00a0:\u00a0n.`,
          answer: `1\u00a0:\u00a0${tn(b / a)}`,
        };
      },
    },
    {
      prompt: "Simplify $\\frac12 : \\frac14$.",
      answer: "2 : 1",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 9), 2);
        const h = hcfOf(a, b);
        return {
          prompt: `Simplify $${fr(1, a)} : ${fr(1, b)}$.`,
          answer: `${b / h}\u00a0:\u00a0${a / h}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A map: 2 cm stands for 1 km. As a ratio?",
      steps: [
        { step: "Same units", result: "2 : 100 000" },
        { step: "Simplify", result: "1 : 50 000" },
      ],
      answer: "1 : 50 000",
    },
    {
      problem: "A class has 12 boys and 18 girls. Boys : girls, simplest?",
      steps: [
        { step: "HCF", result: "6" },
        { step: "Divide", result: "2 : 3" },
      ],
      answer: "2 : 3",
    },
  ],
  exit: [
    { prompt: "Simplify 15 : 25.", answer: "3 : 5" },
    { prompt: "Simplify 1.2 : 0.8.", answer: "3 : 2" },
    { prompt: "Mortar uses 2 kg cement and 7.5 kg sand. Simplest ratio?", answer: "4 : 15" },
  ],
};

const partPart: TeachPlan = {
  lesson: "gf-ratio-1/part-part",
  preflight: [
    { prompt: "Work out $3 + 5$.", answer: "8", reteach: "Count on 5 from 3: 4, 5, 6, 7, 8." },
    { prompt: "Work out £120 ÷ 8.", answer: "£15", reteach: "Halve three times: 60, 30, 15." },
    { prompt: "Work out 3 × £15.", answer: "£45", reteach: "Three fifteens: 15, 30, 45." },
  ],
  problem: {
    title: "The prize",
    context: "Ali and Ben share a £120 prize in the ratio 3 : 5.",
    find: "How much each gets.",
    steps: [
      { step: "Add the ratio's numbers", result: "8 parts" },
      { step: "One part", result: "£120 ÷ 8 = £15" },
      { step: "Times one part by each share", result: "£45 and £75" },
      { step: "Check", result: "45 + 75 = 120 ✓" },
    ],
    answer: "Ali £45, Ben £75",
  },
  nonExample: {
    text: "Share £120 equally between Ali and Ben.",
    why: "Equal shares: just halve it. The ratio is 1 : 1.",
  },
  hinge: {
    prompt: "72 sweets shared in 5 : 3. The shares are…",
    options: [
      { text: "40 and 24", means: "Took one part as 8." },
      { text: "45 and 27", correct: true, means: "One part is $72 \\div 8 = 9$." },
      { text: "14.4 and 24", means: "Divided by each number." },
    ],
  },
  faded: [
    {
      problem: "Share £56 in 3 : 4. The larger share?",
      steps: [
        { step: "One part", result: "£8" },
        { step: "× 4", result: "£32" },
      ],
      answer: "£32",
    },
    {
      problem: "In 2 : 3, the smaller share is £18. The larger?",
      steps: [
        { step: "One part", result: "£9" },
        { step: "× 3", result: "£27" },
      ],
      answer: "£27",
    },
    {
      problem: "Share 2 kg in 3 : 1. The larger, in grams?",
      steps: [
        { step: "Grams", result: "2000" },
        { step: "One part", result: "500" },
        { step: "× 3", result: "1500 g" },
      ],
      answer: "1500 g",
    },
  ],
  youDo: {
    problem: "A £90 bill is split 1 : 2 : 3. The largest share?",
    steps: [
      { step: "Add the ratio's numbers", result: "6 parts" },
      { step: "One part", result: "£15" },
      { step: "Times one part by each share", result: "£15, £30, £45" },
      { step: "Check", result: "15 + 30 + 45 = 90 ✓" },
    ],
    answer: "£45",
  },
  change: [
    {
      prompt: "£60 in 1 : 2. Larger?",
      answer: "£40",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const k = r.int(2, 20);
        return { prompt: `£${(a + b) * k} in ${a}\u00a0:\u00a0${b}. Larger?`, answer: `£${b * k}` };
      },
    },
    {
      prompt: "£120 in 1 : 2?",
      changed: "Double.",
      answer: "£80",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const k = r.int(2, 20);
        return { prompt: `£${(a + b) * k} in ${a}\u00a0:\u00a0${b}. Larger?`, answer: `£${b * k}` };
      },
    },
    {
      prompt: "£120 in 1 : 3?",
      changed: "1 : 3.",
      answer: "£90",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const k = r.int(2, 20);
        return { prompt: `£${(a + b) * k} in ${a}\u00a0:\u00a0${b}. Larger?`, answer: `£${b * k}` };
      },
    },
    {
      prompt: "£120 in 1 : 2 : 3. Largest?",
      changed: "Three people.",
      answer: "£60",
      vary: (r) => {
        const [a, b, c] = draw(r, range(1, 7), 3, (x, y, z) => x < y && y < z);
        const k = r.int(2, 12);
        return {
          prompt: `£${(a + b + c) * k} in ${a}\u00a0:\u00a0${b}\u00a0:\u00a0${c}. Largest?`,
          answer: `£${c * k}`,
        };
      },
    },
    {
      prompt: "£120 in 3 : 1. Larger?",
      changed: "Swapped.",
      answer: "£90",
      vary: (r) => {
        const [b, a] = draw(r, range(1, 9), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const k = r.int(2, 20);
        return { prompt: `£${(a + b) * k} in ${a}\u00a0:\u00a0${b}. Larger?`, answer: `£${a * k}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "In 1 : 4, the larger share is £20. The total?",
      answer: "£25",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const k = r.int(2, 15);
        return {
          prompt: `In ${a}\u00a0:\u00a0${b}, the larger share is £${b * k}. The total?`,
          answer: `£${(a + b) * k}`,
        };
      },
    },
    {
      prompt: "In 3 : 5, the difference is £10. The total?",
      answer: "£40",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const k = r.int(2, 15);
        return {
          prompt: `In ${a}\u00a0:\u00a0${b}, the difference is £${(b - a) * k}. The total?`,
          answer: `£${(a + b) * k}`,
        };
      },
    },
    {
      prompt: "Shared in 2 : □, the shares are £10 and £35. Find □.",
      answer: "7",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        const k = r.int(2, 10);
        return {
          prompt: `Shared in ${a}\u00a0:\u00a0□, the shares are £${a * k} and £${b * k}. Find □.`,
          answer: `${b}`,
        };
      },
    },
    { prompt: "How do you check a sharing answer?", answer: "The shares add to the total" },
  ],
  contexts: [
    {
      problem: "Orange paint is red : yellow = 2 : 3. 10 litres are needed. How much red?",
      steps: [
        { step: "One part", result: "2 litres" },
        { step: "× 2", result: "4 litres" },
      ],
      answer: "4 litres",
    },
    {
      problem: "A recipe: flour : butter = 5 : 2. With 350 g of flour, how much butter?",
      steps: [
        { step: "One part", result: "70 g" },
        { step: "× 2", result: "140 g" },
      ],
      answer: "140 g",
    },
  ],
  exit: [
    { prompt: "Share £56 in 3 : 4. Larger share?", answer: "£32" },
    { prompt: "In 2 : 3, smaller share £18. Larger?", answer: "£27" },
    { prompt: "Two friends share £150 in 2 : 3. How much each?", answer: "£60 and £90" },
  ],
};

const partWhole: TeachPlan = {
  lesson: "gf-ratio-1/part-whole",
  preflight: [
    {
      prompt: "1.5 litres in ml?",
      answer: "1500",
      reteach: "1000 ml in a litre: $1.5 \\times 1000$.",
    },
    {
      prompt: "$\\frac15$ of 1500?",
      answer: "300",
      reteach: "Divide by the bottom: $1500 \\div 5$.",
    },
    {
      prompt: "Squash : water = 1 : 3. How many parts?",
      answer: "4",
      reteach: "Add the numbers in the ratio: $1 + 3$.",
    },
  ],
  problem: {
    title: "The orange drink",
    context: "Orange squash is $\\frac15$ of a drink. The rest is water.",
    find: "The ratio of water to squash.",
    steps: [
      { step: "Part : whole", result: "squash 1 part of 5" },
      { step: "Take it away for the other part", result: "water 4 parts" },
      { step: "Water : squash", result: "4 : 1" },
    ],
    answer: "4 : 1",
  },
  nonExample: {
    text: "Squash : water = 1 : 4.",
    why: "Already part : part. Nothing to take away.",
  },
  hinge: {
    prompt: "Squash : water = 1 : 3, in 2 litres. The squash is…",
    options: [
      { text: "0.67 litres", means: "Used $\\frac13$: the whole is 4 parts." },
      { text: "0.5 litres", correct: true, means: "$\\frac14$ of 2." },
      { text: "1.5 litres", means: "That's the water." },
    ],
  },
  faded: [
    {
      problem: "$\\frac14$ red, the rest blue. Red : blue?",
      steps: [
        { step: "Blue", result: "3 parts" },
        { step: "Ratio", result: "1 : 3" },
      ],
      answer: "1 : 3",
    },
    {
      problem: "$\\frac27$ of 63.",
      steps: [
        { step: "÷ 7", result: "9" },
        { step: "× 2", result: "18" },
      ],
      answer: "18",
    },
    {
      problem: "1 : 4 part : part. The fraction of the whole for the 1?",
      steps: [
        { step: "Whole", result: "5" },
        { step: "Part over whole", result: "$\\frac15$" },
        { step: "So", result: "$\\frac15$" },
      ],
      answer: "$\\frac15$",
    },
  ],
  youDo: {
    problem: "Concrete is $\\frac16$ cement; the rest is sand and gravel. Cement : the rest?",
    steps: [
      { step: "Part : whole", result: "1 of 6" },
      { step: "Take it away for the other part", result: "5" },
      { step: "Ratio", result: "1 : 5" },
    ],
    answer: "1 : 5",
  },
  change: [
    {
      prompt: "Squash : water 1 : 3, 2 litres. Squash?",
      answer: "0.5 litres",
      vary: (r) => {
        const [w, l] = [r.pick([1, 3, 4, 7, 9]), r.int(1, 5)];
        const s = l / (w + 1);
        return {
          prompt: `Squash\u00a0:\u00a0water 1\u00a0:\u00a0${w}, ${l} litre${l === 1 ? "" : "s"}. Squash?`,
          answer: `${tn(s)} litre${s === 1 ? "" : "s"}`,
        };
      },
    },
    {
      prompt: "1 : 3, 4 litres?",
      changed: "More drink.",
      answer: "1 litre",
      vary: (r) => {
        const [w, k] = [r.int(2, 5), r.int(1, 4)];
        const l = (w + 1) * k;
        return {
          prompt: `Squash\u00a0:\u00a0water 1\u00a0:\u00a0${w}, ${l} litres. Squash?`,
          answer: `${k} litre${k === 1 ? "" : "s"}`,
        };
      },
    },
    {
      prompt: "1 : 4, 2 litres?",
      changed: "1 : 4.",
      answer: "0.4 litres",
      vary: (r) => {
        const [w, l] = [r.pick([1, 3, 4, 7, 9]), r.int(1, 5)];
        const s = l / (w + 1);
        return {
          prompt: `Squash\u00a0:\u00a0water 1\u00a0:\u00a0${w}, ${l} litre${l === 1 ? "" : "s"}. Squash?`,
          answer: `${tn(s)} litre${s === 1 ? "" : "s"}`,
        };
      },
    },
    {
      prompt: "Squash : drink 1 : 4, 2 litres?",
      changed: "Part : whole.",
      answer: "0.5 litres",
      vary: (r) => {
        const [d, l] = [r.pick([2, 4, 5, 8, 10]), r.int(1, 5)];
        const s = l / d;
        return {
          prompt: `Squash\u00a0:\u00a0drink 1\u00a0:\u00a0${d}, ${l} litre${l === 1 ? "" : "s"}. Squash?`,
          answer: `${tn(s)} litre${s === 1 ? "" : "s"}`,
        };
      },
    },
    {
      prompt: "Squash : water 1 : 1, 2 litres?",
      changed: "Equal.",
      answer: "1 litre",
      vary: (r) => {
        const l = r.int(1, 9);
        return {
          prompt: `Squash\u00a0:\u00a0water 1\u00a0:\u00a01, ${l} litre${l === 1 ? "" : "s"}. Squash?`,
          answer: `${tn(l / 2)} litre${l === 2 ? "" : "s"}`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Boys are $\\frac25$ of a class of 30. Girls?",
      answer: "18",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const n = b * r.int(2, 6);
        if (n > 34 || n < 12) reject();
        return {
          prompt: `Boys are $${fr(a, b)}$ of a class of ${n}. Girls?`,
          answer: `${n - (a * n) / b}`,
        };
      },
    },
    {
      prompt: "Squash : water = 1 : 5. Water is what fraction?",
      answer: "$\\frac56$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        return {
          prompt: `Squash\u00a0:\u00a0water = ${a}\u00a0:\u00a0${b}. Water is what fraction?`,
          answer: `$${fr(b, a + b)}$`,
        };
      },
    },
    {
      prompt: "300 ml squash is $\\frac15$. The whole drink?",
      answer: "1500 ml",
      vary: (r) => {
        const [s, d] = [50 * r.int(1, 8), r.int(2, 8)];
        return {
          prompt: `${s} ml squash is $${fr(1, d)}$. The whole drink?`,
          answer: `${tn(s * d)} ml`,
        };
      },
    },
    {
      prompt: "Part : whole 3 : 8. Part : part?",
      answer: "3 : 5",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 12), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return {
          prompt: `Part\u00a0:\u00a0whole ${a}\u00a0:\u00a0${b}. Part\u00a0:\u00a0part?`,
          answer: `${a}\u00a0:\u00a0${b - a}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "Of 40 sweets, $\\frac38$ are red. Red : not red?",
      steps: [
        { step: "Red", result: "15" },
        { step: "Not red", result: "25: 3 : 5" },
      ],
      answer: "3 : 5",
    },
    {
      problem: "A 500 g bag is 1 part nuts to 4 parts raisins. Nuts?",
      steps: [
        { step: "Whole", result: "5 parts" },
        { step: "One part", result: "100 g" },
      ],
      answer: "100 g",
    },
  ],
  exit: [
    { prompt: "$\\frac14$ red, the rest blue. Red : blue?", answer: "1 : 3" },
    { prompt: "$\\frac27$ of 63", answer: "18" },
    { prompt: "Juice : lemonade = 1 : 4 in a 1 litre jug. How much juice?", answer: "200 ml" },
  ],
};

export const gfRatio1Plans: TeachPlan[] = [
  fractionsInRatio,
  fractionOfAnother,
  notation,
  partPart,
  partWhole,
];
