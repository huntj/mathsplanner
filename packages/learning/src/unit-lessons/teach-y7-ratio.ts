// Teacher plans for Year 7, Ratio: writing ratios, sharing, part to whole, a ratio as n : 1, one
// quantity as a fraction of another, and fractions greater than 1. See teach-plan.ts.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, fr, hcfOf, range, reject, draw, factors } from "./vary.ts";

const notation: TeachPlan = {
  lesson: "y7-ratio/notation",
  preflight: [
    {
      prompt: "What is the HCF of 150 and 100?",
      answer: "$50$",
      reteach: "The biggest number that divides both: 50 goes into 150 three times and 100 twice.",
    },
    { prompt: "What is $12 \\div 4$?", answer: "$3$", reteach: "How many 4s make 12? Three." },
    {
      prompt: "What is the HCF of 12 and 8?",
      answer: "$4$",
      reteach:
        "List the factors: 12 has 1, 2, 3, 4, 6, 12; 8 has 1, 2, 4, 8. The biggest in both is 4.",
    },
  ],
  problem: {
    title: "Flapjack",
    context: "A flapjack recipe uses 150 g of oats and 100 g of syrup.",
    find: "The ratio of oats to syrup, in its simplest form.",
    steps: [
      { step: "Write both parts in the same units", result: "both in grams: 150 : 100" },
      { step: "Find the HCF of the parts", result: "50" },
      { step: "Divide every part by it", result: "$150 \\div 50 : 100 \\div 50 = 3 : 2$" },
    ],
    answer: "3 : 2",
  },
  nonExample: {
    text: "Simplify 7 : 5.",
    why: "The HCF of 7 and 5 is 1: it's already in its simplest form.",
  },
  hinge: {
    prompt: "Simplify 20 : 15.",
    options: [
      { text: "3 : 4", means: "Swapped the order: 20 comes first." },
      { text: "2 : 1.5", means: "Halved, but a ratio is simplest in whole numbers." },
      { text: "4 : 3", correct: true, means: "Both divided by the HCF, 5." },
      { text: "20 : 15", means: "Left it: the HCF is 5, not 1." },
    ],
  },
  faded: [
    {
      problem: "Simplify 6 : 9.",
      steps: [
        { step: "Find the HCF", result: "3" },
        { step: "Divide every part", result: "2 : 3" },
      ],
      answer: "2 : 3",
    },
    {
      problem: "Simplify 18 : 24.",
      steps: [
        { step: "Find the HCF", result: "6" },
        { step: "Divide every part", result: "3 : 4" },
      ],
      answer: "3 : 4",
    },
    {
      problem: "Simplify 50 cm : 2 m.",
      steps: [
        { step: "Same units", result: "50 cm : 200 cm" },
        { step: "Find the HCF", result: "50" },
        { step: "Divide every part", result: "1 : 4" },
      ],
      answer: "1 : 4",
    },
  ],
  youDo: {
    problem: "Write 16 : 12 in its simplest form.",
    steps: [
      { step: "Find the HCF", result: "4" },
      { step: "Divide every part", result: "4 : 3" },
    ],
    answer: "4 : 3",
  },
  change: [
    {
      prompt: "Simplify 10 : 5.",
      answer: "2 : 1",
      vary: (r) => {
        const [a, k] = [r.int(2, 9), r.int(2, 9)];
        return { prompt: `Simplify ${a * k}\u00a0:\u00a0${k}.`, answer: `${a}\u00a0:\u00a01` };
      },
    },
    {
      prompt: "Simplify 5 : 10.",
      changed: "The order swaps.",
      answer: "1 : 2",
      vary: (r) => {
        const [b, k] = [r.int(2, 9), r.int(2, 9)];
        return { prompt: `Simplify ${k}\u00a0:\u00a0${b * k}.`, answer: `1\u00a0:\u00a0${b}` };
      },
    },
    {
      prompt: "Simplify 10 : 15.",
      changed: "A different second part.",
      answer: "2 : 3",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 9), 2, (x, y) => hcfOf(x, y) === 1);
        const k = r.int(2, 9);
        return {
          prompt: `Simplify ${a * k}\u00a0:\u00a0${b * k}.`,
          answer: `${a}\u00a0:\u00a0${b}`,
        };
      },
    },
    {
      prompt: "Simplify 10 : 15 : 20.",
      changed: "Three parts.",
      answer: "2 : 3 : 4",
      vary: (r) => {
        const [a, b, c] = draw(r, range(1, 7), 3, (x, y, z) => hcfOf(hcfOf(x, y), z) === 1);
        const k = r.int(2, 8);
        return {
          prompt: `Simplify ${a * k}\u00a0:\u00a0${b * k}\u00a0:\u00a0${c * k}.`,
          answer: `${a}\u00a0:\u00a0${b}\u00a0:\u00a0${c}`,
        };
      },
    },
    {
      prompt: "Simplify 1 m : 50 cm.",
      changed: "Different units.",
      answer: "2 : 1",
      vary: (r) => {
        const [big, small, size] = r.pick([
          ["m", "cm", 100],
          ["kg", "g", 1000],
          ["£", "p", 100],
          ["km", "m", 1000],
          ["hours", "minutes", 60],
        ] as const);
        const x = r.int(1, 4);
        const y = r.pick(factors(size * x).filter((f) => f > 1 && f < size * x && f % 5 === 0));
        const h = hcfOf(size * x, y);
        const first = big === "£" ? `£${x}` : `${x} ${big === "hours" && x === 1 ? "hour" : big}`;
        const second = small === "p" ? `${y}p` : `${y} ${small}`;
        return {
          prompt: `Simplify ${first}\u00a0:\u00a0${second}.`,
          answer: `${(size * x) / h}\u00a0:\u00a0${y / h}`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "6 : □ = 2 : 5. What is in the box?",
      answer: "15",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => hcfOf(x, y) === 1);
        const k = r.int(2, 9);
        return {
          prompt: `${a * k}\u00a0:\u00a0□ = ${a}\u00a0:\u00a0${b}. What is in the box?`,
          answer: `${b * k}`,
        };
      },
    },
    {
      prompt: "□ : 12 = 3 : 4. What is in the box?",
      answer: "9",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => hcfOf(x, y) === 1);
        const k = r.int(2, 9);
        return {
          prompt: `□\u00a0:\u00a0${b * k} = ${a}\u00a0:\u00a0${b}. What is in the box?`,
          answer: `${a * k}`,
        };
      },
    },
    {
      prompt: "A ratio simplifies to 1 : 3. Give one it could be.",
      answer: "Such as 4 : 12",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => hcfOf(x, y) === 1);
        const k = r.int(2, 9);
        return {
          prompt: `A ratio simplifies to ${a}\u00a0:\u00a0${b}. Give one it could be.`,
          answer: `Such as ${a * k}\u00a0:\u00a0${b * k}`,
        };
      },
    },
    {
      prompt: "Is 9 : 12 the same as 3 : 4?",
      answer: "Yes: both divided by 3",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => hcfOf(x, y) === 1);
        const k = r.int(2, 9);
        const same = r.bool(0.7);
        const second = same ? b * k : b * k + r.pick([-1, 1]);
        return {
          prompt: `Is ${a * k}\u00a0:\u00a0${second} the same as ${a}\u00a0:\u00a0${b}?`,
          answer: same
            ? `Yes: both divided by ${k}`
            : `No: ${a * k}\u00a0:\u00a0${b * k} is the same as ${a}\u00a0:\u00a0${b}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A class has 12 boys and 18 girls. Write boys to girls in its simplest form.",
      steps: [
        { step: "Find the HCF", result: "6" },
        { step: "Divide every part", result: "2 : 3" },
      ],
      answer: "2 : 3",
    },
    {
      problem:
        "A paint mix is 2 litres of blue to 500 ml of white. Write blue to white in its simplest form.",
      steps: [
        { step: "Same units", result: "2000 ml : 500 ml" },
        { step: "Divide by the HCF, 500", result: "4 : 1" },
      ],
      answer: "4 : 1",
    },
  ],
  exit: [
    { prompt: "Simplify 15 : 25.", answer: "3 : 5" },
    { prompt: "□ : 20 = 3 : 4. What is in the box?", answer: "15" },
    {
      prompt: "A team won 8 games and lost 12. Write wins to losses in its simplest form.",
      answer: "2 : 3",
    },
  ],
};

const sharing: TeachPlan = {
  lesson: "y7-ratio/sharing",
  preflight: [
    { prompt: "What is $3 + 2$?", answer: "$5$", reteach: "Count on 2 from 3: 4, 5." },
    {
      prompt: "What is $40 \\div 5$?",
      answer: "$8$",
      reteach: "How many 5s in 40? $8 \\times 5 = 40$.",
    },
    { prompt: "What is $3 \\times 8$?", answer: "$24$", reteach: "Three lots of 8: 8, 16, 24." },
  ],
  problem: {
    title: "A prize",
    context: "Amy and Ben share a £40 prize in the ratio 3 : 2.",
    find: "How much each of them gets.",
    steps: [
      { step: "Add the ratio's numbers: the parts", result: "$3 + 2 = 5$" },
      { step: "One part: divide by the number of parts", result: "$40 \\div 5 = 8$" },
      { step: "Times one part by each share", result: "$3 \\times 8 = 24$ and $2 \\times 8 = 16$" },
    ],
    answer: "Amy £24 and Ben £16.",
  },
  nonExample: {
    text: "Share £40 so that Amy gets £10 more than Ben.",
    why: "That's a difference, not a ratio: take out the £10, then share the rest equally (£25 and £15).",
  },
  hinge: {
    prompt: "Share 30 in the ratio 2 : 3. What is the smaller share?",
    options: [
      { text: "$15$", means: "Shared it equally." },
      { text: "$10$", means: "Divided by 3 instead of by 5 parts." },
      {
        text: "$12$",
        correct: true,
        means: "One part is $30 \\div 5 = 6$, and $2 \\times 6 = 12$.",
      },
      { text: "$6$", means: "Found one part only." },
    ],
  },
  faded: [
    {
      problem: "Share 20 in the ratio 1 : 3.",
      steps: [
        { step: "The parts", result: "4" },
        { step: "One part", result: "$20 \\div 4 = 5$" },
        { step: "Each share", result: "5 and 15" },
      ],
      answer: "5 and 15",
    },
    {
      problem: "Share 45 in the ratio 4 : 5.",
      steps: [
        { step: "The parts", result: "9" },
        { step: "One part", result: "$45 \\div 9 = 5$" },
        { step: "Each share", result: "20 and 25" },
      ],
      answer: "20 and 25",
    },
    {
      problem: "Share 60 in the ratio 1 : 2 : 3.",
      steps: [
        { step: "The parts", result: "6" },
        { step: "One part", result: "$60 \\div 6 = 10$" },
        { step: "Each share", result: "10, 20 and 30" },
      ],
      answer: "10, 20 and 30",
    },
  ],
  youDo: {
    problem: "Share 48 sweets in the ratio 5 : 3.",
    steps: [
      { step: "The parts", result: "$5 + 3 = 8$" },
      { step: "One part", result: "$48 \\div 8 = 6$" },
      { step: "Each share", result: "30 and 18" },
    ],
    answer: "30 and 18",
  },
  change: [
    {
      prompt: "Share 24 in the ratio 1 : 1.",
      answer: "12 and 12",
      vary: (r) => {
        const t = r.int(3, 30) * 2;
        return {
          prompt: `Share ${t} in the ratio 1\u00a0:\u00a01.`,
          answer: `${t / 2} and ${t / 2}`,
        };
      },
    },
    {
      prompt: "Share 24 in the ratio 1 : 2.",
      changed: "Unequal shares.",
      answer: "8 and 16",
      vary: (r) => {
        const [a, b, k] = [1, r.int(2, 5), r.int(2, 12)];
        return {
          prompt: `Share ${(a + b) * k} in the ratio ${a}\u00a0:\u00a0${b}.`,
          answer: `${a * k} and ${b * k}`,
        };
      },
    },
    {
      prompt: "Share 24 in the ratio 1 : 3.",
      changed: "More parts.",
      answer: "6 and 18",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 7), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const k = r.int(2, 12);
        return {
          prompt: `Share ${(a + b) * k} in the ratio ${a}\u00a0:\u00a0${b}.`,
          answer: `${a * k} and ${b * k}`,
        };
      },
    },
    {
      prompt: "Share 24 in the ratio 3 : 1.",
      changed: "The order swaps.",
      answer: "18 and 6",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 7), 2, (x, y) => x > y && hcfOf(x, y) === 1);
        const k = r.int(2, 12);
        return {
          prompt: `Share ${(a + b) * k} in the ratio ${a}\u00a0:\u00a0${b}.`,
          answer: `${a * k} and ${b * k}`,
        };
      },
    },
    {
      prompt: "Share 24 in the ratio 1 : 2 : 3.",
      changed: "Three people.",
      answer: "4, 8 and 12",
      vary: (r) => {
        const [a, b, c] = draw(r, range(1, 6), 3, (x, y, z) => hcfOf(hcfOf(x, y), z) === 1);
        const k = r.int(2, 8);
        return {
          prompt: `Share ${(a + b + c) * k} in the ratio ${a}\u00a0:\u00a0${b}\u00a0:\u00a0${c}.`,
          answer: `${a * k}, ${b * k} and ${c * k}`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "In 2 : 3, the larger share is 30. What is the total?",
      answer: "50",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const k = r.int(2, 12);
        return {
          prompt: `In ${a}\u00a0:\u00a0${b}, the larger share is ${b * k}. What is the total?`,
          answer: `${(a + b) * k}`,
        };
      },
    },
    {
      prompt: "In 1 : 4, the smaller share is 7. What is the larger?",
      answer: "28",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const k = r.int(2, 12);
        return {
          prompt: `In ${a}\u00a0:\u00a0${b}, the smaller share is ${a * k}. What is the larger?`,
          answer: `${b * k}`,
        };
      },
    },
    {
      prompt: "The shares are 12 and 18. What is the ratio?",
      answer: "2 : 3",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => hcfOf(x, y) === 1);
        const k = r.int(2, 9);
        return {
          prompt: `The shares are ${a * k} and ${b * k}. What is the ratio?`,
          answer: `${a}\u00a0:\u00a0${b}`,
        };
      },
    },
    {
      prompt: "35 shared as 2 : □ gives 10 and 25. What is in the box?",
      answer: "5",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => hcfOf(x, y) === 1);
        const k = r.int(2, 9);
        return {
          prompt: `${(a + b) * k} shared as ${a}\u00a0:\u00a0□ gives ${a * k} and ${b * k}. What is in the box?`,
          answer: `${b}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "Concrete is cement and sand in the ratio 1 : 4. A builder makes 30 kg. How much cement?",
      steps: [
        { step: "The parts", result: "5" },
        { step: "One part", result: "$30 \\div 5 = 6$" },
      ],
      answer: "6 kg of cement and 24 kg of sand",
    },
    {
      problem:
        "£120 is split between three charities in the ratio 2 : 3 : 5. How much does each get?",
      steps: [
        { step: "The parts", result: "10" },
        { step: "One part", result: "$120 \\div 10 = 12$" },
        { step: "Each share", result: "24, 36 and 60" },
      ],
      answer: "£24, £36 and £60",
    },
  ],
  exit: [
    { prompt: "Share 35 in the ratio 2 : 5.", answer: "10 and 25" },
    { prompt: "In 3 : 4, the smaller share is 15. What is the larger?", answer: "20" },
    {
      prompt: "Squash and water are mixed 1 : 5. How much squash is in 600 ml of drink?",
      answer: "100 ml",
    },
  ],
};

const partWhole: TeachPlan = {
  lesson: "y7-ratio/part-whole",
  preflight: [
    {
      prompt: "What is $\\frac15$ of 1500?",
      answer: "$300$",
      reteach: "A fifth means divide by 5: $1500 \\div 5 = 300$.",
    },
    {
      prompt: "Squash : water is 1 : 4. How many parts altogether?",
      answer: "$5$",
      reteach: "Add the parts: 1 part squash and 4 parts water make 5.",
    },
    {
      prompt: "What is $\\frac23$ of 30?",
      answer: "$20$",
      reteach: "One third is $30 \\div 3 = 10$, so two thirds is 20.",
    },
  ],
  problem: {
    title: "Squash",
    context: "A 1500 ml jug of drink is made so that squash : the whole drink is 1 : 5.",
    find: "How much of the drink is squash.",
    steps: [
      { step: "The whole is", result: "5 parts" },
      { step: "Each part is a fraction of the whole", result: "squash is $\\frac15$" },
      { step: "Find that fraction of the amount", result: "$1500 \\div 5 = 300$" },
    ],
    answer: "300 ml of squash.",
  },
  nonExample: {
    text: "Squash : water is 1 : 4.",
    why: "That's part to part. The whole is $1 + 4 = 5$ parts, so squash is $\\frac15$, not $\\frac14$.",
  },
  hinge: {
    prompt: "Red : blue = 2 : 3. What fraction of the counters are red?",
    options: [
      { text: "$\\frac23$", means: "Used part to part, not part to whole." },
      { text: "$\\frac25$", correct: true, means: "The whole is 5 parts; red is 2 of them." },
      { text: "$\\frac35$", means: "Gave blue's fraction." },
      { text: "$\\frac12$", means: "Thought two colours means half each." },
    ],
  },
  faded: [
    {
      problem: "Boys : girls = 3 : 5 in a class of 32. How many boys?",
      steps: [
        { step: "Add the parts: the whole", result: "8" },
        { step: "Boys as a fraction", result: "$\\frac38$" },
        { step: "That fraction of 32", result: "12" },
      ],
      answer: "12",
    },
    {
      problem: "Red beads : all beads = 2 : 7. There are 63 beads. How many are red?",
      steps: [
        { step: "The whole", result: "7 parts" },
        { step: "Red as a fraction", result: "$\\frac27$" },
        { step: "That fraction of 63", result: "18" },
      ],
      answer: "18",
    },
    {
      problem: "Wins : losses = 4 : 1 over 30 games. How many wins?",
      steps: [
        { step: "Add the parts: the whole", result: "5" },
        { step: "Wins as a fraction", result: "$\\frac45$" },
        { step: "That fraction of 30", result: "24" },
      ],
      answer: "24",
    },
  ],
  youDo: {
    problem: "Green beads : all beads = 3 : 8. There are 40 beads. How many are green?",
    steps: [
      { step: "The whole", result: "8 parts" },
      { step: "Green as a fraction", result: "$\\frac38$" },
      { step: "That fraction of 40", result: "15" },
    ],
    answer: "15",
  },
  change: [
    {
      prompt: "Red : blue = 1 : 1. What fraction is red?",
      answer: "$\\frac12$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => hcfOf(x, y) === 1);
        return {
          prompt: `Red\u00a0:\u00a0blue = ${a}\u00a0:\u00a0${b}. What fraction is red?`,
          answer: `$${fr(a, a + b)}$`,
        };
      },
    },
    {
      prompt: "Red : blue = 1 : 2. What fraction is red?",
      changed: "More blue.",
      answer: "$\\frac13$",
      vary: (r) => {
        const b = r.int(2, 9);
        return {
          prompt: `Red\u00a0:\u00a0blue = 1\u00a0:\u00a0${b}. What fraction is red?`,
          answer: `$${fr(1, 1 + b)}$`,
        };
      },
    },
    {
      prompt: "Red : blue = 2 : 1. What fraction is red?",
      changed: "The order swaps.",
      answer: "$\\frac23$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x > y && hcfOf(x, y) === 1);
        return {
          prompt: `Red\u00a0:\u00a0blue = ${a}\u00a0:\u00a0${b}. What fraction is red?`,
          answer: `$${fr(a, a + b)}$`,
        };
      },
    },
    {
      prompt: "Red : blue : green = 1 : 2 : 3. What fraction is red?",
      changed: "Three colours.",
      answer: "$\\frac16$",
      vary: (r) => {
        const [a, b, c] = [r.int(1, 5), r.int(1, 5), r.int(1, 5)];
        const [colour, part] = r.pick([
          ["red", a],
          ["blue", b],
          ["green", c],
        ] as const);
        return {
          prompt: `Red\u00a0:\u00a0blue\u00a0:\u00a0green = ${a}\u00a0:\u00a0${b}\u00a0:\u00a0${c}. What fraction is ${colour}?`,
          answer: `$${fr(part, a + b + c)}$`,
        };
      },
    },
    {
      prompt: "Red : all counters = 1 : 3. What fraction is red?",
      changed: "Part to whole already.",
      answer: "$\\frac13$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 12), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return {
          prompt: `Red\u00a0:\u00a0all counters = ${a}\u00a0:\u00a0${b}. What fraction is red?`,
          answer: `$${fr(a, b)}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\frac25$ of the beads are red; the rest are blue. Write red : blue.",
      answer: "2 : 3",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 12), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return {
          prompt: `$${fr(p, q)}$ of the beads are red; the rest are blue. Write red\u00a0:\u00a0blue.`,
          answer: `${p}\u00a0:\u00a0${q - p}`,
        };
      },
    },
    {
      prompt: "$\\frac38$ of a class are boys. Write boys : girls.",
      answer: "3 : 5",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 12), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return {
          prompt: `$${fr(p, q)}$ of a class are boys. Write boys\u00a0:\u00a0girls.`,
          answer: `${p}\u00a0:\u00a0${q - p}`,
        };
      },
    },
    {
      prompt: "Girls : boys = 4 : 5, and there are 20 girls. How many pupils?",
      answer: "45",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => hcfOf(x, y) === 1);
        const k = r.int(2, 6);
        return {
          prompt: `Girls\u00a0:\u00a0boys = ${a}\u00a0:\u00a0${b}, and there are ${a * k} girls. How many pupils?`,
          answer: `${(a + b) * k}`,
        };
      },
    },
    {
      prompt: "Squash is $\\frac14$ of a drink. Write squash : water.",
      answer: "1 : 3",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 10), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return {
          prompt: `Squash is $${fr(p, q)}$ of a drink. Write squash\u00a0:\u00a0water.`,
          answer: `${p}\u00a0:\u00a0${q - p}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A 60 kg concrete mix is cement : sand = 1 : 5. How much cement?",
      steps: [
        { step: "The whole", result: "6 parts" },
        { step: "Cement as a fraction", result: "$\\frac16$" },
        { step: "That fraction of 60", result: "10" },
      ],
      answer: "10 kg",
    },
    {
      problem: "Lemonade is lemon juice : water = 1 : 7. How much juice is in 400 ml?",
      steps: [
        { step: "The whole", result: "8 parts" },
        { step: "Juice as a fraction", result: "$\\frac18$" },
        { step: "That fraction of 400", result: "50" },
      ],
      answer: "50 ml",
    },
  ],
  exit: [
    { prompt: "Red : blue = 3 : 7. What fraction is red?", answer: "$\\frac{3}{10}$" },
    { prompt: "Cats : dogs = 2 : 3, and there are 10 cats. How many animals?", answer: "25" },
    { prompt: "Squash : water = 1 : 9. How much squash is in 1 litre?", answer: "100 ml" },
  ],
};

const division: TeachPlan = {
  lesson: "y7-ratio/division",
  preflight: [
    {
      prompt: "What is $2400 \\div 600$?",
      answer: "$4$",
      reteach: "How many 600s in 2400? Count: 600, 1200, 1800, 2400: four.",
    },
    {
      prompt: "Simplify 12 : 3.",
      answer: "4 : 1",
      reteach: "Divide both by 3, and keep the order: 12 first.",
    },
    {
      prompt: "What is $35 \\div 7$?",
      answer: "$5$",
      reteach: "How many 7s in 35? $5 \\times 7 = 35$.",
    },
  ],
  problem: {
    title: "A bakery batch",
    context: "A cake recipe uses 600 g of flour. A bakery's batch uses 2400 g.",
    find: "Batch : recipe in the form n : 1.",
    steps: [
      { step: "Same units first", result: "both in grams" },
      { step: "For n : 1, divide the first by the second", result: "$2400 \\div 600 = 4$" },
      { step: "Write it", result: "4 : 1" },
    ],
    answer: "4 : 1: the batch is four times the recipe.",
  },
  nonExample: {
    text: "Share £40 in the ratio 3 : 2.",
    why: "Sharing splits a total into parts. n : 1 compares two amounts by dividing one by the other.",
  },
  hinge: {
    prompt: "Write 15 : 6 in the form n : 1.",
    options: [
      { text: "1 : 2.5", means: "Divided the wrong way." },
      { text: "5 : 2", means: "Simplified, but not to n : 1." },
      { text: "2.5 : 1", correct: true, means: "$15 \\div 6 = 2.5$." },
      { text: "9 : 1", means: "Took away instead of dividing." },
    ],
  },
  faded: [
    {
      problem: "Write 20 : 4 in the form n : 1.",
      steps: [
        { step: "Divide the first by the second", result: "$20 \\div 4 = 5$" },
        { step: "Write it", result: "5 : 1" },
      ],
      answer: "5 : 1",
    },
    {
      problem: "Write 3 : 12 in the form 1 : n.",
      steps: [
        { step: "Divide the second by the first", result: "$12 \\div 3 = 4$" },
        { step: "Write it", result: "1 : 4" },
      ],
      answer: "1 : 4",
    },
    {
      problem: "Write 2 m : 40 cm in the form n : 1.",
      steps: [
        { step: "Same units first", result: "200 cm : 40 cm" },
        { step: "Divide the first by the second", result: "$200 \\div 40 = 5$" },
        { step: "Write it", result: "5 : 1" },
      ],
      answer: "5 : 1",
    },
  ],
  youDo: {
    problem: "A car goes 84 km on 7 litres. Write km : litres in the form n : 1.",
    steps: [
      { step: "Divide the first by the second", result: "$84 \\div 7 = 12$" },
      { step: "Write it", result: "12 : 1" },
    ],
    answer: "12 : 1",
  },
  change: [
    {
      prompt: "Write 10 : 2 in the form n : 1.",
      answer: "5 : 1",
      vary: (r) => {
        const [n, b] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `Write ${n * b}\u00a0:\u00a0${b} in the form n\u00a0:\u00a01.`,
          answer: `${n}\u00a0:\u00a01`,
        };
      },
    },
    {
      prompt: "Write 10 : 4 in the form n : 1.",
      changed: "Not a whole number now.",
      answer: "2.5 : 1",
      vary: (r) => {
        const b = r.pick([2, 4, 5]);
        const a = r.int(b + 1, 5 * b);
        if (a % b === 0) reject();
        return {
          prompt: `Write ${a}\u00a0:\u00a0${b} in the form n\u00a0:\u00a01.`,
          answer: `${tn(a / b)}\u00a0:\u00a01`,
        };
      },
    },
    {
      prompt: "Write 2 : 10 in the form 1 : n.",
      changed: "The other form.",
      answer: "1 : 5",
      vary: (r) => {
        const [a, n] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `Write ${a}\u00a0:\u00a0${a * n} in the form 1\u00a0:\u00a0n.`,
          answer: `1\u00a0:\u00a0${n}`,
        };
      },
    },
    {
      prompt: "Write 4 : 10 in the form 1 : n.",
      changed: "A decimal again.",
      answer: "1 : 2.5",
      vary: (r) => {
        const a = r.pick([2, 4, 5]);
        const b = r.int(a + 1, 5 * a);
        if (b % a === 0) reject();
        return {
          prompt: `Write ${a}\u00a0:\u00a0${b} in the form 1\u00a0:\u00a0n.`,
          answer: `1\u00a0:\u00a0${tn(b / a)}`,
        };
      },
    },
    {
      prompt: "Write 1 kg : 200 g in the form n : 1.",
      changed: "Different units.",
      answer: "5 : 1",
      vary: (r) => {
        const [big, small, size] = r.pick([
          ["kg", "g", 1000],
          ["m", "cm", 100],
          ["km", "m", 1000],
          ["litre", "ml", 1000],
        ] as const);
        const y = r.pick(factors(size).filter((f) => f > 1 && f < size && f % 10 === 0));
        return {
          prompt: `Write 1 ${big}\u00a0:\u00a0${y} ${small} in the form n\u00a0:\u00a01.`,
          answer: `${size / y}\u00a0:\u00a01`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "□ : 4 = 3 : 1. What is in the box?",
      answer: "12",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `□\u00a0:\u00a0${b} = ${a}\u00a0:\u00a01. What is in the box?`,
          answer: `${a * b}`,
        };
      },
    },
    {
      prompt: "6 : □ = 1.5 : 1. What is in the box?",
      answer: "4",
      vary: (r) => {
        const q = r.pick([1.5, 2.5, 0.5, 1.25, 3.5, 0.25, 4.5]);
        const b = r.int(2, 12);
        const a = q * b;
        if (!Number.isInteger(a)) reject();
        return {
          prompt: `${a}\u00a0:\u00a0□ = ${tn(q)}\u00a0:\u00a01. What is in the box?`,
          answer: `${b}`,
        };
      },
    },
    {
      prompt: "A map's scale is 1 : 25 000. What does 1 cm stand for?",
      answer: "25 000 cm, which is 250 m",
      vary: (r) => {
        const n = r.pick([5000, 10000, 20000, 50000, 100000, 200000, 250000, 2500, 40000]);
        const m = n / 100;
        const real = m >= 1000 ? `${tn(m / 1000)} km` : `${tn(m)} m`;
        return {
          prompt: `A map's scale is 1\u00a0:\u00a0${tn(n)}. What does 1 cm stand for?`,
          answer: `${tn(n)} cm, which is ${real}`,
        };
      },
    },
    {
      prompt: "Which is bigger: 3 : 1 or 7 : 2?",
      answer: "7 : 2, which is 3.5 : 1",
      vary: (r) => {
        const [a, d] = [r.int(2, 6), r.pick([2, 4, 5])];
        const c = a * d + r.pick([-1, 1]);
        const big = c / d > a;
        return {
          prompt: `Which is bigger: ${a}\u00a0:\u00a01 or ${c}\u00a0:\u00a0${d}?`,
          answer: big
            ? `${c}\u00a0:\u00a0${d}, which is ${tn(c / d)}\u00a0:\u00a01`
            : `${a}\u00a0:\u00a01: ${c}\u00a0:\u00a0${d} is ${tn(c / d)}\u00a0:\u00a01`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A map's scale is 1 : 50 000. Two places are 4 cm apart on it. How far apart are they?",
      steps: [
        { step: "1 cm stands for 50 000 cm", result: "$4 \\times 50\\,000 = 200\\,000$ cm" },
        { step: "In km", result: "2 km" },
      ],
      answer: "2 km",
    },
    {
      problem:
        "A school has 1200 pupils and 80 teachers. Write pupils : teachers in the form n : 1.",
      steps: [
        { step: "Divide the first by the second", result: "$1200 \\div 80 = 15$" },
        { step: "Write it", result: "15 : 1" },
      ],
      answer: "15 : 1",
    },
  ],
  exit: [
    { prompt: "Write 18 : 4 in the form n : 1.", answer: "4.5 : 1" },
    { prompt: "□ : 5 = 6 : 1. What is in the box?", answer: "30" },
    {
      prompt: "A recipe uses 300 g of flour and 75 g of butter. Write flour : butter as n : 1.",
      answer: "4 : 1",
    },
  ],
};

const fractionOf: TeachPlan = {
  lesson: "y7-ratio/fraction-of",
  preflight: [
    {
      prompt: "How many minutes in an hour?",
      answer: "$60$",
      reteach: "The minute hand goes round once an hour, passing 60 minute marks.",
    },
    {
      prompt: "Simplify $\\frac{45}{60}$.",
      answer: "$\\frac34$",
      reteach: "Divide the top and bottom by 15: $\\frac{3}{4}$.",
    },
    {
      prompt: "How many grams in 1 kg?",
      answer: "1000 g",
      reteach: "Kilo means a thousand: 1000 grams.",
    },
  ],
  problem: {
    title: "Screen time",
    context: "In a 1-hour lesson, a class spends 45 minutes using screens.",
    find: "What fraction of the lesson is screen time.",
    steps: [
      { step: "Write both in the same units", result: "1 hour = 60 minutes" },
      { step: "Part over whole", result: "$\\frac{45}{60}$" },
      { step: "Simplify", result: "$\\frac34$" },
    ],
    answer: "$\\frac34$ of the lesson.",
  },
  nonExample: {
    text: "What is $\\frac34$ of 60 minutes?",
    why: "That finds an amount from a fraction (45 minutes). Here we find the fraction from the two amounts.",
  },
  hinge: {
    prompt: "What fraction of 2 m is 50 cm?",
    options: [
      { text: "$\\frac{50}{2}$", means: "Mixed the units: change 2 m to cm first." },
      { text: "$\\frac14$", correct: true, means: "$\\frac{50}{200}$, simplified." },
      { text: "$\\frac{2}{50}$", means: "Put the whole over the part." },
    ],
  },
  faded: [
    {
      problem: "What fraction of an hour is 20 minutes?",
      steps: [
        { step: "Same units", result: "60 minutes" },
        { step: "Part over whole", result: "$\\frac{20}{60}$" },
        { step: "Simplify", result: "$\\frac13$" },
      ],
      answer: "$\\frac13$",
    },
    {
      problem: "What fraction of 2 kg is 400 g?",
      steps: [
        { step: "Same units", result: "2000 g" },
        { step: "Part over whole", result: "$\\frac{400}{2000}$" },
        { step: "Simplify", result: "$\\frac15$" },
      ],
      answer: "$\\frac15$",
    },
    {
      problem: "What fraction of 1.2 m is 30 cm?",
      steps: [
        { step: "Same units", result: "120 cm" },
        { step: "Part over whole", result: "$\\frac{30}{120}$" },
        { step: "Simplify", result: "$\\frac14$" },
      ],
      answer: "$\\frac14$",
    },
  ],
  youDo: {
    problem: "What fraction of 3 kg is 600 g?",
    steps: [
      { step: "Same units", result: "3 kg = 3000 g" },
      { step: "Part over whole", result: "$\\frac{600}{3000}$" },
      { step: "Simplify", result: "$\\frac15$" },
    ],
    answer: "$\\frac15$",
  },
  change: [
    {
      prompt: "What fraction of an hour is 15 minutes?",
      answer: "$\\frac14$",
      vary: (r) => {
        const m = r.pick([5, 10, 12, 15, 20, 25, 35, 40, 45, 50]);
        return { prompt: `What fraction of an hour is ${m} minutes?`, answer: `$${fr(m, 60)}$` };
      },
    },
    {
      prompt: "What fraction of an hour is 30 minutes?",
      changed: "Double the part.",
      answer: "$\\frac12$",
      vary: (r) => {
        const m = r.pick([6, 10, 12, 20, 24, 36, 40, 48, 54, 15]);
        return { prompt: `What fraction of an hour is ${m} minutes?`, answer: `$${fr(m, 60)}$` };
      },
    },
    {
      prompt: "What fraction of 2 hours is 30 minutes?",
      changed: "Double the whole.",
      answer: "$\\frac14$",
      vary: (r) => {
        const h = r.int(2, 4);
        const m = r.pick([10, 15, 20, 30, 40, 45, 60]);
        return {
          prompt: `What fraction of ${h} hours is ${m} minutes?`,
          answer: `$${fr(m, h * 60)}$`,
        };
      },
    },
    {
      prompt: "What fraction of 2 hours is 90 minutes?",
      changed: "A bigger part.",
      answer: "$\\frac34$",
      vary: (r) => {
        const h = r.int(2, 4);
        const m = r.pick([70, 75, 80, 90, 100, 105, 135, 150]);
        if (m >= h * 60) reject();
        return {
          prompt: `What fraction of ${h} hours is ${m} minutes?`,
          answer: `$${fr(m, h * 60)}$`,
        };
      },
    },
    {
      prompt: "What fraction of a day is 2 hours?",
      changed: "A day is the whole.",
      answer: "$\\frac{1}{12}$",
      vary: (r) => {
        const h = r.pick([1, 3, 4, 6, 8, 9, 12, 16, 18, 20]);
        return {
          prompt: `What fraction of a day is ${h} hour${h > 1 ? "s" : ""}?`,
          answer: `$${fr(h, 24)}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "□ minutes is $\\frac13$ of an hour. What is in the box?",
      answer: "20",
      vary: (r) => {
        const [p, q] = r.pick([
          [1, 4],
          [3, 4],
          [2, 3],
          [1, 5],
          [2, 5],
          [1, 6],
          [5, 6],
          [1, 10],
          [3, 10],
          [1, 12],
          [5, 12],
        ] as const);
        return {
          prompt: `□ minutes is $${fr(p, q)}$ of an hour. What is in the box?`,
          answer: `${(60 * p) / q}`,
        };
      },
    },
    {
      prompt: "250 g is □ of 1 kg. What fraction?",
      answer: "$\\frac14$",
      vary: (r) => {
        const g = r.pick([100, 200, 500, 750, 125, 400, 600, 50, 20, 800]);
        return { prompt: `${g} g is □ of 1 kg. What fraction?`, answer: `$${fr(g, 1000)}$` };
      },
    },
    {
      prompt: "What fraction of 1 m is 1 cm?",
      answer: "$\\frac{1}{100}$",
      vary: (r) => {
        const [n, small, size] = r.pick([
          [r.int(2, 99), "cm", 100],
          [r.int(1, 9), "mm", 1000],
          [r.int(2, 9), "mm", 100],
        ] as const);
        const big = size === 100 && small === "mm" ? "10 cm" : "1 m";
        return { prompt: `What fraction of ${big} is ${n} ${small}?`, answer: `$${fr(n, size)}$` };
      },
    },
    {
      prompt: "What fraction of £1.50 is 60p?",
      answer: "$\\frac25$",
      vary: (r) => {
        const b = r.pick([120, 150, 200, 250, 300, 80, 90]);
        const a = r.pick(factors(b).filter((f) => f >= 10 && f < b));
        const money = (p: number) => (p >= 100 ? `£${(p / 100).toFixed(2)}` : `${p}p`);
        return { prompt: `What fraction of ${money(b)} is ${money(a)}?`, answer: `$${fr(a, b)}$` };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A 500 ml bottle is poured into a 2-litre jug. What fraction of the jug does it fill?",
      steps: [
        { step: "Same units", result: "2000 ml" },
        { step: "Part over whole", result: "$\\frac{500}{2000}$" },
        { step: "Simplify", result: "$\\frac14$" },
      ],
      answer: "$\\frac14$",
    },
    {
      problem: "Ali sleeps 8 hours a day. What fraction of the day is that?",
      steps: [
        { step: "Same units", result: "24 hours" },
        { step: "Part over whole", result: "$\\frac{8}{24}$" },
        { step: "Simplify", result: "$\\frac13$" },
      ],
      answer: "$\\frac13$",
    },
  ],
  exit: [
    { prompt: "What fraction of an hour is 40 minutes?", answer: "$\\frac23$" },
    { prompt: "□ g is $\\frac25$ of 1 kg. What is in the box?", answer: "400" },
    {
      prompt: "A runner has run 750 m of a 3 km race. What fraction is that?",
      answer: "$\\frac14$",
    },
  ],
};

const moreThanOne: TeachPlan = {
  lesson: "y7-ratio/more-than-one",
  preflight: [
    {
      prompt: "What fraction of 8 is 4?",
      answer: "$\\frac12$",
      reteach: "Part over whole: $\\frac48$, which simplifies to $\\frac12$.",
    },
    {
      prompt: "Write $\\frac32$ as a mixed number.",
      answer: "$1\\frac12$",
      reteach: "2 halves make 1 whole, with 1 half left over.",
    },
    {
      prompt: "Simplify $\\frac{15}{6}$.",
      answer: "$\\frac52$",
      reteach: "Divide the top and bottom by 3.",
    },
  ],
  problem: {
    title: "A growing plant",
    context: "A plant grew from 80 cm tall to 120 cm tall.",
    find: "Its new height as a fraction of its old height.",
    steps: [
      { step: "Part over whole, as always: new over old", result: "$\\frac{120}{80}$" },
      { step: "Simplify", result: "$\\frac32$" },
      { step: "Over 1? Write it as a mixed number too", result: "$1\\frac12$" },
    ],
    answer: "$\\frac32$, or $1\\frac12$ times its old height.",
  },
  nonExample: {
    text: "What fraction of 120 is 80?",
    why: "Now 80 is the part: $\\frac{80}{120} = \\frac23$, less than 1. Which amount is the whole matters.",
  },
  hinge: {
    prompt: "What fraction of 20 is 30?",
    options: [
      { text: "$\\frac23$", means: "Put the whole on top." },
      {
        text: "$\\frac32$",
        correct: true,
        means: "$\\frac{30}{20}$, simplified: more than the whole.",
      },
      { text: "$\\frac{10}{20}$", means: "Found the difference, 10, over 20." },
    ],
  },
  faded: [
    {
      problem: "What fraction of 10 is 15?",
      steps: [
        { step: "Part over whole", result: "$\\frac{15}{10}$" },
        { step: "Simplify, and as a mixed number", result: "$\\frac32 = 1\\frac12$" },
      ],
      answer: "$1\\frac12$",
    },
    {
      problem: "What fraction of 30 is 40?",
      steps: [
        { step: "Part over whole", result: "$\\frac{40}{30}$" },
        { step: "Simplify, and as a mixed number", result: "$\\frac43 = 1\\frac13$" },
      ],
      answer: "$1\\frac13$",
    },
    {
      problem: "What fraction of 18 is 45?",
      steps: [
        { step: "Part over whole", result: "$\\frac{45}{18}$" },
        { step: "Simplify, and as a mixed number", result: "$\\frac52 = 2\\frac12$" },
      ],
      answer: "$2\\frac12$",
    },
  ],
  youDo: {
    problem: "What fraction of 16 is 28?",
    steps: [
      { step: "Part over whole, even when it's bigger", result: "$\\frac{28}{16}$" },
      { step: "Simplify", result: "$\\frac74$" },
      { step: "As a mixed number", result: "$1\\frac34$" },
    ],
    answer: "$1\\frac34$",
  },
  change: [
    {
      prompt: "What fraction of 20 is 10?",
      answer: "$\\frac12$",
      vary: (r) => {
        const b = r.int(2, 12) * 2;
        const a = r.int(1, b - 1);
        return { prompt: `What fraction of ${b} is ${a}?`, answer: `$${fr(a, b)}$` };
      },
    },
    {
      prompt: "What fraction of 20 is 20?",
      changed: "The same amount.",
      answer: "$1$",
      vary: (r) => {
        const b = r.int(3, 50);
        return { prompt: `What fraction of ${b} is ${b}?`, answer: "$1$" };
      },
    },
    {
      prompt: "What fraction of 20 is 30?",
      changed: "More than the whole.",
      answer: "$\\frac32$",
      vary: (r) => {
        const b = r.int(2, 12) * 2;
        const a = r.int(b + 1, 2 * b - 1);
        return { prompt: `What fraction of ${b} is ${a}?`, answer: `$${fr(a, b)}$` };
      },
    },
    {
      prompt: "What fraction of 20 is 40?",
      changed: "Double the whole.",
      answer: "$2$",
      vary: (r) => {
        const [b, k] = [r.int(2, 15), r.int(2, 5)];
        return { prompt: `What fraction of ${b} is ${b * k}?`, answer: `$${k}$` };
      },
    },
    {
      prompt: "What fraction of 20 is 50?",
      changed: "More again.",
      answer: "$\\frac52$",
      vary: (r) => {
        const b = r.int(2, 12) * 2;
        const a = r.int(2 * b + 1, 3 * b - 1);
        return { prompt: `What fraction of ${b} is ${a}?`, answer: `$${fr(a, b)}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "□ is $\\frac32$ of 40. What is in the box?",
      answer: "60",
      vary: (r) => {
        const [p, q] = draw(r, range(2, 9), 2, (x, y) => x > y && hcfOf(x, y) === 1);
        const b = q * r.int(2, 10);
        return {
          prompt: `□ is $${fr(p, q)}$ of ${b}. What is in the box?`,
          answer: `${(p * b) / q}`,
        };
      },
    },
    {
      prompt: "45 is □ of 30. What fraction?",
      answer: "$\\frac32$",
      vary: (r) => {
        const [p, q] = draw(r, range(2, 9), 2, (x, y) => x > y && hcfOf(x, y) === 1);
        const k = r.int(2, 10);
        return { prompt: `${p * k} is □ of ${q * k}. What fraction?`, answer: `$${fr(p, q)}$` };
      },
    },
    {
      prompt: "A price rose from £20 to £25. What fraction of the old price is the new one?",
      answer: "$\\frac54$",
      vary: (r) => {
        const [p, q] = draw(r, range(2, 9), 2, (x, y) => x > y && hcfOf(x, y) === 1);
        const k = r.int(2, 10);
        return {
          prompt: `A price rose from £${q * k} to £${p * k}. What fraction of the old price is the new one?`,
          answer: `$${fr(p, q)}$`,
        };
      },
    },
    {
      prompt: "Which is bigger: $\\frac74$ of 12 or $\\frac32$ of 12?",
      answer: "$\\frac74$ of 12: 21 against 18",
      vary: (r) => {
        const b = r.pick([12, 24, 36, 60, 30, 20]);
        const options = [
          [3, 2],
          [5, 4],
          [7, 4],
          [4, 3],
          [5, 3],
          [6, 5],
          [7, 6],
          [9, 4],
          [7, 3],
        ].filter(([, q]) => b % (q ?? 1) === 0);
        const [one, two] = draw(
          r,
          options,
          2,
          (x, y) => (x[0] ?? 0) * (y[1] ?? 1) !== (y[0] ?? 0) * (x[1] ?? 1),
        );
        const value = ([p, q]: number[]) => ((p ?? 0) * b) / (q ?? 1);
        const name = ([p, q]: number[]) => `$\\frac{${p ?? 0}}{${q ?? 1}}$ of ${b}`;
        const [big, small] = value(one) > value(two) ? [one, two] : [two, one];
        return {
          prompt: `Which is bigger: ${name(one)} or ${name(two)}?`,
          answer: `${name(big)}: ${value(big)} against ${value(small)}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A club sold 60 tickets last year and 90 this year. What fraction of last year's sales is this year's?",
      steps: [
        { step: "Part over whole: new over old", result: "$\\frac{90}{60}$" },
        { step: "Simplify", result: "$\\frac32$" },
      ],
      answer: "$\\frac32$",
    },
    {
      problem:
        "A puppy weighed 4 kg. It now weighs 10 kg. What fraction of its old weight is that?",
      steps: [
        { step: "Part over whole: new over old", result: "$\\frac{10}{4}$" },
        { step: "Simplify, and as a mixed number", result: "$\\frac52 = 2\\frac12$" },
      ],
      answer: "$2\\frac12$ times its old weight",
    },
  ],
  exit: [
    { prompt: "What fraction of 10 is 25?", answer: "$\\frac52$" },
    { prompt: "□ is $\\frac43$ of 30. What is in the box?", answer: "40" },
    {
      prompt: "Savings grew from £50 to £80. What fraction of the old amount is the new one?",
      answer: "$\\frac85$",
    },
  ],
};

export const y7RatioPlans: TeachPlan[] = [
  notation,
  sharing,
  partWhole,
  division,
  fractionOf,
  moreThanOne,
];
