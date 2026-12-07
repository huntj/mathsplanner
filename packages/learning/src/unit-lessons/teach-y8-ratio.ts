// Teacher plans for Year 8, Ratio and proportion: ratios and fractions, finding one first, and
// proportion graphs. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, fr, hcfOf, range, draw, pt, gbp } from "./vary.ts";

const R = " : ";

const fractions: TeachPlan = {
  lesson: "y8-ratio/fractions",
  preflight: [
    {
      prompt: `In the ratio 2${R}3, how many parts are there in all?`,
      answer: "5",
      reteach: "Add the parts to find the whole: 2 + 3 = 5.",
    },
    {
      prompt: "Simplify $\\frac{2}{10}$.",
      answer: "$\\frac15$",
      reteach: "Divide top and bottom by 2.",
    },
    {
      prompt: "What fraction of 8 is 3?",
      answer: "$\\frac38$",
      reteach: "The part over the whole: 3 out of 8 is $\\frac38$.",
    },
  ],
  problem: {
    title: "Squash and water",
    context: `A drink is squash and water in the ratio 1${R}4.`,
    find: "What fraction of the drink is squash.",
    steps: [
      { step: "Add the parts to find the whole", result: "$1 + 4 = 5$ parts" },
      { step: "Each share is its parts over the whole", result: "squash: $\\frac15$" },
    ],
    answer: "$\\frac15$",
  },
  nonExample: {
    text: `Squash${R}water is 1${R}4, so squash is $\\frac14$.`,
    why: "$\\frac14$ compares squash with water, not with the whole drink. The whole is 5 parts.",
  },
  hinge: {
    prompt: `Boys${R}girls is 3${R}5. What fraction are girls?`,
    options: [
      { text: "$\\frac35$", means: "Used the ratio as a fraction." },
      { text: "$\\frac53$", means: "Girls over boys: part to part." },
      { text: "$\\frac58$", correct: true, means: "5 parts of 8." },
    ],
  },
  faded: [
    {
      problem: `Boys${R}girls is 3${R}5. What fraction are girls?`,
      steps: [
        { step: "The whole", result: "8 parts" },
        { step: "Girls", result: "$\\frac58$" },
      ],
      answer: "$\\frac58$",
    },
    {
      problem: `Red${R}blue is 2${R}7. What fraction is red?`,
      steps: [
        { step: "The whole", result: "9 parts" },
        { step: "Red", result: "$\\frac29$" },
      ],
      answer: "$\\frac29$",
    },
    {
      problem: `Flour${R}sugar is 2${R}1. How many times the sugar is the flour? What fraction is sugar?`,
      steps: [
        { step: "Part to part", result: "flour = 2 × sugar" },
        { step: "The whole", result: "3 parts" },
        { step: "Sugar", result: "$\\frac13$" },
      ],
      answer: "2 times; $\\frac13$",
    },
  ],
  youDo: {
    problem: `Cats${R}dogs at a shelter is 4${R}3. What fraction are dogs? How many cats per dog?`,
    steps: [
      { step: "Add the parts to find the whole", result: "7 parts" },
      { step: "Each share is its parts over the whole", result: "dogs: $\\frac37$" },
      { step: "Part to part: one over the other", result: "cats per dog: $\\frac43$" },
    ],
    answer: "$\\frac37$; $\\frac43$ cats per dog",
  },
  change: [
    {
      prompt: `1${R}3. The fraction that is the first part?`,
      answer: "$\\frac14$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (p, q) => hcfOf(p, q) === 1);
        return {
          prompt: `${a}\u00a0:\u00a0${b}. The fraction that is the first part?`,
          answer: `$${fr(a, a + b)}$`,
        };
      },
    },
    {
      prompt: `1${R}5. The first part?`,
      changed: "A bigger second part.",
      answer: "$\\frac16$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (p, q) => hcfOf(p, q) === 1);
        return { prompt: `${a}\u00a0:\u00a0${b}. The first part?`, answer: `$${fr(a, a + b)}$` };
      },
    },
    {
      prompt: `2${R}3. The first part?`,
      changed: "Two parts first.",
      answer: "$\\frac25$",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 9), 2, (p, q) => hcfOf(p, q) === 1);
        return { prompt: `${a}\u00a0:\u00a0${b}. The first part?`, answer: `$${fr(a, a + b)}$` };
      },
    },
    {
      prompt: `2${R}3. The second part?`,
      changed: "The other share.",
      answer: "$\\frac35$",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 9), 2, (p, q) => hcfOf(p, q) === 1);
        return { prompt: `${a}\u00a0:\u00a0${b}. The second part?`, answer: `$${fr(b, a + b)}$` };
      },
    },
    {
      prompt: `1${R}1. The first part?`,
      changed: "Equal parts.",
      answer: "$\\frac12$",
      vary: (r) => {
        const a = r.int(2, 12);
        return { prompt: `${a}\u00a0:\u00a0${a}. The first part?`, answer: "$\\frac12$" };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\frac25$ of a bag are red; the rest green. Red to green?",
      answer: `2${R}3`,
      vary: (r) => {
        const n = r.int(3, 12);
        const a = r.pick(range(1, n - 1).filter((k) => hcfOf(k, n) === 1));
        return {
          prompt: `$${fr(a, n)}$ of a bag are red; the rest green. Red to green?`,
          answer: `${a}\u00a0:\u00a0${n - a}`,
        };
      },
    },
    {
      prompt: "$\\frac14$ of a class walk. Walkers to others?",
      answer: `1${R}3`,
      vary: (r) => {
        const n = r.int(3, 12);
        const a = r.pick(range(1, n - 1).filter((k) => hcfOf(k, n) === 1));
        return {
          prompt: `$${fr(a, n)}$ of a class walk. Walkers to others?`,
          answer: `${a}\u00a0:\u00a0${n - a}`,
        };
      },
    },
    {
      prompt: `A${R}B is 3${R}2, and A is 12. How much is B?`,
      answer: "8",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (p, q) => hcfOf(p, q) === 1);
        const k = r.int(2, 9);
        return {
          prompt: `A\u00a0:\u00a0B is ${a}\u00a0:\u00a0${b}, and A is ${a * k}. How much is B?`,
          answer: `${b * k}`,
        };
      },
    },
    {
      prompt: "Red is 3 times blue. Red to blue?",
      answer: `3${R}1`,
      vary: (r) => {
        const k = r.int(2, 12);
        return { prompt: `Red is ${k} times blue. Red to blue?`, answer: `${k}\u00a0:\u00a01` };
      },
    },
  ],
  contexts: [
    {
      problem: `Concrete is cement${R}sand in the ratio 1${R}4. What fraction is cement? In 30 kg, how much?`,
      steps: [
        { step: "The fraction", result: "$\\frac15$" },
        { step: "Of 30 kg", result: "6 kg" },
      ],
      answer: "$\\frac15$; 6 kg",
    },
    {
      problem: `A class is boys${R}girls 2${R}3, with 30 pupils. How many girls?`,
      steps: [
        { step: "The fraction", result: "$\\frac35$" },
        { step: "Of 30", result: "18" },
      ],
      answer: "18 girls",
    },
  ],
  exit: [
    { prompt: `A${R}B is 3${R}2. What fraction is A?`, answer: "$\\frac35$" },
    { prompt: "$\\frac37$ of a bag are red; the rest blue. Red to blue?", answer: `3${R}4` },
    {
      prompt: `Paint is blue${R}white 1${R}3. What fraction of 8 litres is white?`,
      answer: "$\\frac34$: 6 litres",
    },
  ],
};

const findOne: TeachPlan = {
  lesson: "y8-ratio/find-one",
  preflight: [
    {
      prompt: "Work out $300 \\div 4$.",
      answer: "$75$",
      reteach: "Dividing by 4 is halving twice: 150, then 75.",
    },
    {
      prompt: "3 pens cost 90p. How much for 6 pens?",
      answer: "180p",
      reteach: "Twice as many pens, twice the cost.",
    },
    {
      prompt: "Work out $75 \\times 6$.",
      answer: "$450$",
      reteach: "$70 \\times 6 = 420$, $5 \\times 6 = 30$: 450.",
    },
  ],
  problem: {
    title: "Pancakes for 6",
    context: "A recipe uses 300 g of flour to make pancakes for 4 people.",
    find: "How much flour for 6 people.",
    steps: [
      { step: "Divide to find the value for one", result: "$300 \\div 4 = 75$ g" },
      { step: "Multiply by how many you need", result: "$75 \\times 6 = 450$ g" },
      { step: "Check it makes sense", result: "more people, more flour ✓" },
    ],
    answer: "450 g",
  },
  nonExample: {
    text: "4 painters take 6 hours. How long for 8 painters?",
    why: "More painters means less time: that's inverse proportion. Finding one and multiplying gives a wrong answer.",
  },
  hinge: {
    prompt: "3 kg of apples cost £4.20. 5 kg cost…",
    options: [
      { text: "£3.57", means: "Divided the kilograms by the cost." },
      { text: "£7.00", correct: true, means: "£1.40 a kg, times 5." },
      { text: "£6.20", means: "Added £2 for the extra 2 kg." },
    ],
  },
  faded: [
    {
      problem: "300 g of flour feeds 4. How much for 6?",
      steps: [
        { step: "For one", result: "75 g" },
        { step: "For 6", result: "450 g" },
      ],
      answer: "450 g",
    },
    {
      problem: "5 books cost £30. How much for 8?",
      steps: [
        { step: "For one", result: "£6" },
        { step: "For 8", result: "£48" },
      ],
      answer: "£48",
    },
    {
      problem: "200 g of oats make 5 bowls. Oats for 8 bowls?",
      steps: [
        { step: "Divide to find one", result: "$200 \\div 5 = 40$ g" },
        { step: "Multiply", result: "$40 \\times 8 = 320$ g" },
        { step: "Check", result: "more bowls, more oats ✓" },
      ],
      answer: "320 g",
    },
  ],
  youDo: {
    problem: "4 tickets cost £26. How much for 7 tickets?",
    steps: [
      { step: "Divide to find the value for one", result: "$26 \\div 4 = 6.50$" },
      { step: "Multiply by how many you need", result: "$6.50 \\times 7 = 45.50$" },
      { step: "Check it makes sense", result: "more tickets, more cost ✓" },
    ],
    answer: "£45.50",
  },
  change: [
    {
      prompt: "200 g feeds 4. Flour for 6?",
      answer: "300 g",
      vary: (r) => {
        const [n, m] = draw(r, range(2, 12), 2);
        const each = r.pick([25, 30, 40, 50, 60, 75]);
        return { prompt: `${each * n} g feeds ${n}. Flour for ${m}?`, answer: `${each * m} g` };
      },
    },
    {
      prompt: "200 g feeds 4. For 8?",
      changed: "Double the people.",
      answer: "400 g",
      vary: (r) => {
        const n = r.int(2, 6);
        const each = r.pick([25, 30, 40, 50, 60, 75]);
        return { prompt: `${each * n} g feeds ${n}. For ${2 * n}?`, answer: `${2 * each * n} g` };
      },
    },
    {
      prompt: "200 g feeds 4. For 2?",
      changed: "Fewer people.",
      answer: "100 g",
      vary: (r) => {
        const n = r.pick([4, 6, 8, 10, 12]);
        const each = r.pick([25, 30, 40, 50, 60, 75]);
        return { prompt: `${each * n} g feeds ${n}. For ${n / 2}?`, answer: `${(each * n) / 2} g` };
      },
    },
    {
      prompt: "200 g feeds 4. For 1?",
      changed: "Just one.",
      answer: "50 g",
      vary: (r) => {
        const n = r.int(2, 12);
        const each = r.pick([25, 30, 40, 50, 60, 75]);
        return { prompt: `${each * n} g feeds ${n}. For 1?`, answer: `${each} g` };
      },
    },
    {
      prompt: "200 g feeds 4. For 10?",
      changed: "Not a multiple of 4.",
      answer: "500 g",
      vary: (r) => {
        const n = r.int(2, 6);
        const m = r.int(n + 4, 15);
        const each = r.pick([25, 30, 40, 50, 60, 75]);
        return { prompt: `${each * n} g feeds ${n}. For ${m}?`, answer: `${each * m} g` };
      },
    },
  ],
  unknown: [
    {
      prompt: "6 eggs make 15 muffins. How many eggs for 25 muffins?",
      answer: "10",
      vary: (r) => {
        const [b, c] = draw(r, range(1, 6), 2, (p, q) => p < q && hcfOf(p, q) === 1);
        const [k1, k2] = draw(r, range(2, 8), 2);
        return {
          prompt: `${b * k1} eggs make ${c * k1} muffins. How many eggs for ${c * k2} muffins?`,
          answer: `${b * k2}`,
        };
      },
    },
    {
      prompt: "450 g feeds 6. How many does 750 g feed?",
      answer: "10",
      vary: (r) => {
        const each = r.pick([25, 50, 60, 75, 80]);
        const [n, m] = draw(r, range(2, 12), 2);
        return {
          prompt: `${each * n} g feeds ${n}. How many does ${each * m} g feed?`,
          answer: `${m}`,
        };
      },
    },
    {
      prompt: "5 litres of paint cover 40 m². How much paint for 64 m²?",
      answer: "8 litres",
      vary: (r) => {
        const per = r.pick([6, 8, 10, 12]);
        const [n, m] = draw(r, range(2, 12), 2);
        return {
          prompt: `${n} litres of paint cover ${per * n} m². How much paint for ${per * m} m²?`,
          answer: `${m} litres`,
        };
      },
    },
    {
      prompt: "Better value: 4 for £2.40 or 6 for £3.30?",
      answer: "6 for £3.30 (55p v 60p each)",
      vary: (r) => {
        const [n1, n2] = draw(r, range(2, 8), 2);
        const [p1, p2] = draw(
          r,
          range(30, 90).filter((p) => p % 5 === 0),
          2,
        );
        const [wn, wp, lp] = p1 < p2 ? [n1, p1, p2] : [n2, p2, p1];
        return {
          prompt: `Better value: ${n1} for ${gbp(n1 * p1)} or ${n2} for ${gbp(n2 * p2)}?`,
          answer: `${wn} for ${gbp(wn * wp)} (${wp}p v ${lp}p each)`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A car uses 8 litres of fuel for 100 km. How much for 350 km?",
      steps: [
        { step: "Per km", result: "0.08 litres" },
        { step: "For 350 km", result: "28 litres" },
      ],
      answer: "28 litres",
    },
    {
      problem: "£10 buys €11.50. How many euros for £35?",
      steps: [
        { step: "For £1", result: "€1.15" },
        { step: "For £35", result: "€40.25" },
      ],
      answer: "€40.25",
    },
  ],
  exit: [
    { prompt: "5 books cost £30. How much for 8?", answer: "£48" },
    { prompt: "200 g of oats make 5 bowls. How many bowls from 360 g?", answer: "9" },
    { prompt: "A recipe for 4 uses 6 eggs. Eggs for 10 people?", answer: "15" },
  ],
};

const graph: TeachPlan = {
  lesson: "y8-ratio/graph",
  preflight: [
    {
      prompt: "Apples are £2 a kg. What do 3 kg cost?",
      answer: "£6",
      reteach: "£2 for each kg: $2 \\times 3$.",
    },
    {
      prompt: "Where does $y = 2x$ cross the y-axis?",
      answer: "(0, 0)",
      reteach: "When x = 0, y = 0: the origin.",
    },
    {
      prompt: "$10 = k \\times 4$. Find k.",
      answer: "2.5",
      reteach: "Divide both sides by 4: $10 \\div 4 = 2.5$.",
    },
  ],
  problem: {
    title: "Phone plans",
    context: "Plan A costs 5p a minute. Plan B costs £1, plus 3p a minute.",
    find: "Which plan's cost is in direct proportion to the minutes.",
    steps: [
      { step: "Write each as a formula", result: "A: $C = 5m$; B: $C = 3m + 100$" },
      { step: "Direct proportion is $y = kx$: through (0, 0)", result: "A is; B starts at 100" },
    ],
    answer: "Plan A: $C = 5m$, through (0, 0)",
  },
  nonExample: {
    text: "$C = 3m + 100$",
    why: "A straight line, but it starts at 100, not 0: double the minutes doesn't double the cost.",
  },
  hinge: {
    prompt: "$y = kx$, and $y = 12$ when $x = 3$. Find y when $x = 5$.",
    options: [
      { text: "14", means: "Added: x went up 2, so y up 2." },
      { text: "20", correct: true, means: "$k = 4$, so $4 \\times 5$." },
      { text: "15", means: "Used k = 3." },
    ],
  },
  faded: [
    {
      problem: "y ∝ x. When x = 4, y = 10. Find y when x = 7.",
      steps: [
        { step: "Find k", result: "$k = 2.5$" },
        { step: "Use it", result: "$y = 17.5$" },
      ],
      answer: "17.5",
    },
    {
      problem: "y ∝ x. When x = 4, y = 12. Find y when x = 10.",
      steps: [
        { step: "Find k", result: "$k = 3$" },
        { step: "Use it", result: "$y = 30$" },
      ],
      answer: "30",
    },
    {
      problem: "y ∝ x. When x = 5, y = 8. Find x when y = 20.",
      steps: [
        { step: "Write $y = kx$", result: "$8 = 5k$" },
        { step: "Find k", result: "$k = 1.6$" },
        { step: "Use it", result: "$20 = 1.6x$, so $x = 12.5$" },
      ],
      answer: "12.5",
    },
  ],
  youDo: {
    problem:
      "The cost of fuel is proportional to the litres: 40 litres cost £60. What do 25 litres cost?",
    steps: [
      { step: "Write $y = kx$", result: "$C = kL$" },
      { step: "Put in one pair to find k", result: "$60 = 40k$, so $k = 1.5$" },
      { step: "Use k", result: "$1.5 \\times 25 = 37.50$" },
    ],
    answer: "£37.50",
  },
  change: [
    {
      prompt: "Is $y = 3x$ direct proportion?",
      answer: "Yes",
      vary: (r) => {
        const k = r.int(2, 12);
        return { prompt: `Is $y = ${k}x$ direct proportion?`, answer: "Yes" };
      },
    },
    {
      prompt: "Is $y = 3x + 1$?",
      changed: "A number added.",
      answer: "No: it misses (0, 0)",
      vary: (r) => {
        const [k, c] = [r.int(2, 9), r.int(1, 9)];
        return { prompt: `Is $y = ${k}x + ${c}$?`, answer: "No: it misses (0, 0)" };
      },
    },
    {
      prompt: "Is $y = \\frac{x}{2}$?",
      changed: "Dividing.",
      answer: "Yes: $k = \\frac12$",
      vary: (r) => {
        const a = r.int(3, 10);
        return { prompt: `Is $y = \\frac{x}{${a}}$?`, answer: `Yes: $k = ${fr(1, a)}$` };
      },
    },
    {
      prompt: "Is $y = x^2$?",
      changed: "A square.",
      answer: "No: not a straight line",
      vary: (r) => {
        const [k, p] = [r.int(1, 5), r.pick([2, 3])];
        return { prompt: `Is $y = ${k === 1 ? "" : k}x^${p}$?`, answer: "No: not a straight line" };
      },
    },
    {
      prompt: "Is $y = 7x$?",
      changed: "A steeper line.",
      answer: "Yes",
      vary: (r) => {
        const k = r.int(2, 12);
        return { prompt: `Is $y = ${k}x$?`, answer: "Yes" };
      },
    },
  ],
  unknown: [
    {
      prompt: "$y = kx$ goes through (2, 9). Find k.",
      answer: "4.5",
      vary: (r) => {
        const [x, k] = [r.pick([2, 4]), r.int(1, 9) + 0.5];
        return { prompt: `$y = kx$ goes through ${pt(x, k * x)}. Find k.`, answer: tn(k) };
      },
    },
    {
      prompt: "$y = 4x$. Find x when y = 30.",
      answer: "7.5",
      vary: (r) => {
        const [k, x] = [r.pick([2, 4, 6]), r.int(2, 9) + 0.5];
        return { prompt: `$y = ${k}x$. Find x when y = ${k * x}.`, answer: tn(x) };
      },
    },
    { prompt: "A direct proportion graph must…", answer: "be straight and go through (0, 0)" },
    {
      prompt: "y ∝ x. If x trebles, y…",
      answer: "trebles",
      vary: (r) => {
        const word = r.pick([
          "doubles",
          "halves",
          "is multiplied by 5",
          "is divided by 3",
          "is multiplied by 10",
        ]);
        return { prompt: `y ∝ x. If x ${word}, y…`, answer: word };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A spring stretches in proportion to the mass: 3 kg stretches it 15 cm. How far for 7 kg?",
      steps: [
        { step: "Find k", result: "5 cm per kg" },
        { step: "Use it", result: "35 cm" },
      ],
      answer: "35 cm",
    },
    {
      problem: "Pay is proportional to hours: 8 hours pay £92. What do 30 hours pay?",
      steps: [
        { step: "Find k", result: "£11.50 an hour" },
        { step: "Use it", result: "£345" },
      ],
      answer: "£345",
    },
  ],
  exit: [
    { prompt: "y ∝ x, y = 12 when x = 4. Find y when x = 10.", answer: "30" },
    { prompt: "Which is direct proportion: $y = 7x$ or $y = 7x + 1$?", answer: "$y = 7x$" },
    {
      prompt: "Fabric costs are proportional to length: 3 m cost £18. What do 5 m cost?",
      answer: "£30",
    },
  ],
};

export const y8RatioPlans: TeachPlan[] = [fractions, findOne, graph];
