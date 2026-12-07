// Teacher plans for GCSE Foundation, Ratio 2: using ratio, ratio as a multiplier, equal ratios and
// ratio as a straight-line graph. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, fr, round, fixed, hcfOf, range, reject, draw, pt, gbp } from "./vary.ts";

const applying: TeachPlan = {
  lesson: "gf-ratio-2/applying",
  preflight: [
    {
      prompt: "Work out $240 \\times 1.15$.",
      answer: "276",
      reteach: "$240 + 240 \\times 0.15 = 240 + 36$.",
    },
    {
      prompt: "Work out $7.5 \\div 5$.",
      answer: "1.5",
      reteach: "$75 \\div 5 = 15$, so $7.5 \\div 5 = 1.5$.",
    },
    {
      prompt: "3 eggs make 12 cakes. Cakes per egg?",
      answer: "4",
      reteach: "Share the 12 cakes between 3 eggs.",
    },
  ],
  problem: {
    title: "Holiday money",
    context: "£1 is worth €1.15. You change £240 for a holiday.",
    find: "How many euros you get.",
    steps: [
      { step: "Write the rate", result: "£1 = €1.15" },
      { step: "Pounds to euros: multiply", result: "$240 \\times 1.15$" },
      { step: "Work it out", result: "€276" },
    ],
    answer: "€276",
  },
  nonExample: {
    text: "Changing £240 into pounds.",
    why: "Same currency: no rate needed.",
  },
  hinge: {
    prompt: "£1 = €1.15. €230 in pounds is…",
    options: [
      { text: "£264.50", means: "Multiplied: that goes the other way." },
      { text: "£200", correct: true, means: "$230 \\div 1.15$." },
      { text: "£228.85", means: "Took away 1.15." },
    ],
  },
  faded: [
    {
      problem: "£1 = €1.2. Euros for £50?",
      steps: [
        { step: "Pounds to euros", result: "× 1.2" },
        { step: "So", result: "€60" },
      ],
      answer: "€60",
    },
    {
      problem: "£1 = €1.25. Pounds for €100?",
      steps: [
        { step: "Euros to pounds", result: "÷ 1.25" },
        { step: "So", result: "£80" },
      ],
      answer: "£80",
    },
    {
      problem: "Red : yellow = 2 : 3, 15 litres. Red?",
      steps: [
        { step: "Parts", result: "5" },
        { step: "One part", result: "3 litres" },
        { step: "Red: × 2", result: "6 litres" },
      ],
      answer: "6 litres",
    },
  ],
  youDo: {
    problem: "1 US dollar = £0.80. A jacket costs 65 dollars. In pounds?",
    steps: [
      { step: "Write the rate", result: "1 dollar = £0.80" },
      { step: "Dollars to pounds: multiply", result: "$65 \\times 0.8$" },
      { step: "Work it out", result: "£52" },
    ],
    answer: "£52",
  },
  change: [
    {
      prompt: "£1 = €1.15. €230 in pounds?",
      answer: "£200",
      vary: (r) => {
        const [e, x] = [r.pick([1.1, 1.15, 1.2, 1.25]), 20 * r.int(1, 25)];
        return {
          prompt: `£1 = €${fixed(e, 2)}. ${gbp(x * e * 100).replace("£", "€")} in pounds?`,
          answer: `£${x}`,
        };
      },
    },
    {
      prompt: "£230 in euros?",
      changed: "Other way.",
      answer: "€264.50",
      vary: (r) => {
        const [e, x] = [r.pick([1.1, 1.15, 1.2, 1.25]), r.int(10, 400)];
        return {
          prompt: `£1 = €${fixed(e, 2)}. £${x} in euros?`,
          answer: gbp(x * e * 100).replace("£", "€"),
        };
      },
    },
    {
      prompt: "€115 in pounds?",
      changed: "Half.",
      answer: "£100",
      vary: (r) => {
        const [e, x] = [r.pick([1.1, 1.15, 1.2, 1.25]), 20 * r.int(1, 25)];
        return {
          prompt: `£1 = €${fixed(e, 2)}. ${gbp(x * e * 100).replace("£", "€")} in pounds?`,
          answer: `£${x}`,
        };
      },
    },
    {
      prompt: "€11.50 in pounds?",
      changed: "Tenth.",
      answer: "£10",
      vary: (r) => {
        const [e, x] = [r.pick([1.1, 1.15, 1.2, 1.25]), r.int(2, 20)];
        return {
          prompt: `£1 = €${fixed(e, 2)}. ${gbp(x * e * 100).replace("£", "€")} in pounds?`,
          answer: `£${x}`,
        };
      },
    },
    {
      prompt: "£1 = €1.20. €230 in pounds?",
      changed: "New rate.",
      answer: "£191.67",
      vary: (r) => {
        const [e, x] = [r.pick([1.15, 1.2, 1.3, 1.35]), 10 * r.int(5, 50)];
        if (Number.isInteger(((x / e) * 100) / 100)) reject();
        return { prompt: `£1 = €${fixed(e, 2)}. €${x} in pounds?`, answer: gbp((x / e) * 100) };
      },
    },
  ],
  unknown: [
    {
      prompt: "3 eggs for 12 cakes. Eggs for 20 cakes?",
      answer: "5",
      vary: (r) => {
        const [e, c, m] = [r.int(1, 5), r.int(2, 6), r.int(2, 6)];
        if (m === e) reject();
        return {
          prompt: `${e} egg${e === 1 ? "" : "s"} for ${e * c} cakes. Eggs for ${m * c} cakes?`,
          answer: `${m}`,
        };
      },
    },
    {
      prompt: "£50 = €60. The rate?",
      answer: "£1 = €1.20",
      vary: (r) => {
        const [x, e] = [10 * r.int(1, 20), r.pick([1.1, 1.15, 1.2, 1.25, 1.3])];
        return {
          prompt: `£${x} = ${gbp(x * e * 100).replace("£", "€")}. The rate?`,
          answer: `£1 = €${fixed(e, 2)}`,
        };
      },
    },
    {
      prompt: "Black : white = 1 : 4, 7.5 litres. White?",
      answer: "6 litres",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 5), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const l = round((a + b) * r.pick([0.5, 1, 1.5, 2, 2.5]), 1);
        return {
          prompt: `Black\u00a0:\u00a0white = ${a}\u00a0:\u00a0${b}, ${tn(l)} litres. White?`,
          answer: `${tn((l * b) / (a + b))} litres`,
        };
      },
    },
    { prompt: "When do you divide by the rate?", answer: "Going back to pounds" },
  ],
  contexts: [
    {
      problem: "A recipe: 200 g flour for 8 biscuits. Flour for 20?",
      steps: [
        { step: "Per biscuit", result: "25 g" },
        { step: "× 20", result: "500 g" },
      ],
      answer: "500 g",
    },
    {
      problem: "£1 = 160 yen. A meal costs 2400 yen. In pounds?",
      steps: [
        { step: "Yen to pounds", result: "÷ 160" },
        { step: "So", result: "£15" },
      ],
      answer: "£15",
    },
  ],
  exit: [
    { prompt: "£1 = €1.2. Euros for £50?", answer: "€60" },
    { prompt: "£1 = €1.25. Pounds for €100?", answer: "£80" },
    { prompt: "Mortar: cement : sand = 1 : 5. 18 kg in all. Cement?", answer: "3 kg" },
  ],
};

const multiplicative: TeachPlan = {
  lesson: "gf-ratio-2/multiplicative",
  preflight: [
    { prompt: "Simplify 6 : 2.", answer: "3 : 1", reteach: "Divide both parts by 2." },
    {
      prompt: "Work out $\\frac25 \\times 10$.",
      answer: "4",
      reteach: "A fifth of 10 is 2; two fifths is 4.",
    },
    {
      prompt: "A : B = 2 : 3. How many parts in all?",
      answer: "5",
      reteach: "Add the numbers in the ratio.",
    },
  ],
  problem: {
    title: "Rope and cable",
    context: "A rope is $\\frac25$ the length of a cable.",
    find: "The ratio of rope to cable.",
    steps: [
      { step: "Write it as a multiplier", result: "rope = $\\frac25$ × cable" },
      { step: "A is $\\frac{a}{b}$ of B", result: "A : B = a : b" },
      { step: "So", result: "rope : cable = 2 : 5" },
    ],
    answer: "2 : 5",
  },
  nonExample: {
    text: "A rope is 2 m and a cable 5 m.",
    why: "Given lengths: just write 2 : 5. No multiplier to read.",
  },
  hinge: {
    prompt: "Tom earns $\\frac34$ as much as Sue. Sue earns ? as much as Tom.",
    options: [
      { text: "$\\frac34$", means: "Didn't flip it." },
      { text: "$\\frac43$", correct: true, means: "Tom : Sue = 3 : 4." },
      { text: "$\\frac14$", means: "Took the gap." },
    ],
  },
  faded: [
    {
      problem: "A is 4 times B. A : B?",
      steps: [
        { step: "k times", result: "k : 1" },
        { step: "So", result: "4 : 1" },
      ],
      answer: "4 : 1",
    },
    {
      problem: "A : B = 3 : 8. A as a fraction of B?",
      steps: [
        { step: "A's part over B's", result: "$\\frac38$" },
        { step: "So", result: "$\\frac38$" },
      ],
      answer: "$\\frac38$",
    },
    {
      problem: "$y = 4x$. Then $x : y$?",
      steps: [
        { step: "y is 4 times x", result: "y : x = 4 : 1" },
        { step: "Flip", result: "x : y = 1 : 4" },
        { step: "So", result: "1 : 4" },
      ],
      answer: "1 : 4",
    },
  ],
  youDo: {
    problem:
      "A puppy weighs $\\frac38$ of its mother. Puppy : mother? Mother as a fraction of puppy?",
    steps: [
      { step: "Write it as a multiplier", result: "puppy = $\\frac38$ × mother" },
      { step: "A is $\\frac{a}{b}$ of B", result: "3 : 8" },
      { step: "Flip for the other way", result: "$\\frac83$" },
    ],
    answer: "3 : 8; $\\frac83$",
  },
  change: [
    {
      prompt: "A : B = 2 : 3. A as a fraction of B?",
      answer: "$\\frac23$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        return {
          prompt: `A\u00a0:\u00a0B = ${a}\u00a0:\u00a0${b}. A as a fraction of B?`,
          answer: `$${fr(a, b)}$`,
        };
      },
    },
    {
      prompt: "A as a fraction of the total?",
      changed: "Total.",
      answer: "$\\frac25$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        return {
          prompt: `A\u00a0:\u00a0B = ${a}\u00a0:\u00a0${b}. A as a fraction of the total?`,
          answer: `$${fr(a, a + b)}$`,
        };
      },
    },
    {
      prompt: "B as a fraction of A?",
      changed: "Flipped.",
      answer: "$\\frac32$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        return {
          prompt: `A\u00a0:\u00a0B = ${a}\u00a0:\u00a0${b}. B as a fraction of A?`,
          answer: `$${fr(b, a)}$`,
        };
      },
    },
    {
      prompt: "B as a fraction of the total?",
      changed: "B of total.",
      answer: "$\\frac35$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        return {
          prompt: `A\u00a0:\u00a0B = ${a}\u00a0:\u00a0${b}. B as a fraction of the total?`,
          answer: `$${fr(b, a + b)}$`,
        };
      },
    },
    {
      prompt: "How many times A is B?",
      changed: "Times.",
      answer: "1.5",
      vary: (r) => {
        const a = r.pick([1, 2, 4, 5]);
        const b = r.pick(range(1, 12).filter((x) => x !== a && hcfOf(x, a) === 1));
        return {
          prompt: `A\u00a0:\u00a0B = ${a}\u00a0:\u00a0${b}. How many times A is B?`,
          answer: tn(b / a),
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "A is 2.5 times B. A : B in whole numbers?",
      answer: "5 : 2",
      vary: (r) => {
        const [p, q] = r.pick([
          [3, 2],
          [5, 2],
          [5, 4],
          [1, 2],
          [7, 2],
          [3, 4],
          [9, 4],
          [6, 5],
        ] as const);
        return {
          prompt: `A is ${tn(p / q)} times B. A\u00a0:\u00a0B in whole numbers?`,
          answer: `${p}\u00a0:\u00a0${q}`,
        };
      },
    },
    {
      prompt: "A : B = 1 : 4. B is □ times A.",
      answer: "4",
      vary: (r) => {
        const k = r.int(2, 12);
        return { prompt: `A\u00a0:\u00a0B = 1\u00a0:\u00a0${k}. B is □ times A.`, answer: `${k}` };
      },
    },
    {
      prompt: "A is $\\frac57$ of B. B : A?",
      answer: "7 : 5",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 12), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        return {
          prompt: `A is $${fr(a, b)}$ of B. B\u00a0:\u00a0A?`,
          answer: `${b}\u00a0:\u00a0${a}`,
        };
      },
    },
    {
      prompt: "$b = 3a$. Write $a : b$.",
      answer: "1 : 3",
      vary: (r) => {
        const k = r.int(2, 12);
        return { prompt: `$b = ${k}a$. Write $a : b$.`, answer: `1\u00a0:\u00a0${k}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A model car is $\\frac{1}{20}$ of the real car's length. Model : real?",
      steps: [
        { step: "Fraction", result: "$\\frac{1}{20}$" },
        { step: "Ratio", result: "1 : 20" },
      ],
      answer: "1 : 20",
    },
    {
      problem: "A daughter is $\\frac25$ of her father's age. Father's age as a fraction of hers?",
      steps: [
        { step: "Ratio", result: "2 : 5" },
        { step: "Flip", result: "$\\frac52$" },
      ],
      answer: "$\\frac52$",
    },
  ],
  exit: [
    { prompt: "A is 4 times B. A : B?", answer: "4 : 1" },
    { prompt: "A : B = 3 : 8. A as a fraction of B?", answer: "$\\frac38$" },
    { prompt: "A small bottle holds $\\frac34$ of a big one. Small : big?", answer: "3 : 4" },
  ],
};

const equalRatios: TeachPlan = {
  lesson: "gf-ratio-2/equal-ratios",
  preflight: [
    {
      prompt: "Simplify 7.5 : 5.",
      answer: "3 : 2",
      reteach: "Double to clear the decimal: 15 : 10, then ÷ 5.",
    },
    {
      prompt: "Solve $\\frac{x}{4} = \\frac{9}{12}$.",
      answer: "3",
      reteach: "$\\frac{9}{12} = \\frac34$, so x is 3.",
    },
    { prompt: "Simplify 6 : 9.", answer: "2 : 3", reteach: "Divide both parts by 3." },
  ],
  problem: {
    title: "Is it the same mix?",
    context:
      "Recipe A uses 3 cups of oats to 2 of milk. Recipe B uses 7.5 cups of oats to 5 of milk.",
    find: "Whether it's the same mix.",
    steps: [
      { step: "Find the multiplier from one pair", result: "$7.5 \\div 3 = 2.5$" },
      { step: "Check it on the other pair", result: "$5 \\div 2 = 2.5$ ✓" },
    ],
    answer: "Yes: both × 2.5",
  },
  nonExample: {
    text: "3 : 2 and 5 : 4",
    why: "Different multipliers (× 1.67, × 2): not the same mix. No need to go further.",
  },
  hinge: {
    prompt: "6 : 9 = x : 15. x is…",
    options: [
      { text: "7", means: "Added instead of multiplying." },
      { text: "10", correct: true, means: "2 : 3, × 5." },
      { text: "12", means: "Added 6 to both." },
    ],
  },
  faded: [
    {
      problem: "2 : 3 = x : 12.",
      steps: [
        { step: "Multiplier", result: "4" },
        { step: "× 2", result: "8" },
      ],
      answer: "8",
    },
    {
      problem: "Which is the same as 3 : 4: 9 : 12 or 6 : 7?",
      steps: [
        { step: "9 : 12", result: "÷ 3: 3 : 4 ✓" },
        { step: "6 : 7", result: "no" },
      ],
      answer: "9 : 12",
    },
    {
      problem: "6 : 9 = 10 : x.",
      steps: [
        { step: "Simplify", result: "2 : 3" },
        { step: "Multiplier", result: "5" },
        { step: "× 3", result: "15" },
      ],
      answer: "15",
    },
  ],
  youDo: {
    problem: "Squash A: 50 ml to 300 ml water. Squash B: 80 ml to 480 ml. Same strength?",
    steps: [
      { step: "Find the multiplier from one pair", result: "$80 \\div 50 = 1.6$" },
      { step: "Check it on the other pair", result: "$480 \\div 300 = 1.6$ ✓" },
    ],
    answer: "Yes",
  },
  change: [
    {
      prompt: "6 : 9 = x : 15",
      answer: "10",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 7), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        const [g, m] = draw(r, range(2, 6), 2);
        return {
          prompt: `${g * p}\u00a0:\u00a0${g * q} = x\u00a0:\u00a0${q * m}`,
          answer: `${p * m}`,
        };
      },
    },
    {
      prompt: "6 : 9 = x : 18",
      changed: "18.",
      answer: "12",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 7), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        const [g, m] = draw(r, range(2, 6), 2);
        return {
          prompt: `${g * p}\u00a0:\u00a0${g * q} = x\u00a0:\u00a0${q * m}`,
          answer: `${p * m}`,
        };
      },
    },
    {
      prompt: "6 : 9 = 10 : x",
      changed: "x second.",
      answer: "15",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 7), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        const [g, m] = draw(r, range(2, 6), 2);
        return {
          prompt: `${g * p}\u00a0:\u00a0${g * q} = ${p * m}\u00a0:\u00a0x`,
          answer: `${q * m}`,
        };
      },
    },
    {
      prompt: "6 : 9 = x : 4.5",
      changed: "Smaller.",
      answer: "3",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 7), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        const g = r.int(2, 6);
        const m = r.int(1, 4) + 0.5;
        return {
          prompt: `${g * p}\u00a0:\u00a0${g * q} = x\u00a0:\u00a0${tn(q * m)}`,
          answer: tn(p * m),
        };
      },
    },
    {
      prompt: "6 : 9 = x : 1",
      changed: "To 1.",
      answer: "$\\frac23$",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 9), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        const g = r.int(2, 6);
        return {
          prompt: `${g * p}\u00a0:\u00a0${g * q} = x\u00a0:\u00a01`,
          answer: q === 1 ? `${p}` : `$${fr(p, q)}$`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "Equal ratios have…", answer: "The same multiplier for both parts" },
    {
      prompt: "4 : 5 = 10 : x",
      answer: "12.5",
      vary: (r) => {
        const p = r.pick([2, 4, 5, 8]);
        const q = r.pick(range(1, 9).filter((x) => x !== p && hcfOf(x, p) === 1));
        const t = r.pick(range(p + 1, 4 * p).filter((x) => x % p !== 0));
        return { prompt: `${p}\u00a0:\u00a0${q} = ${t}\u00a0:\u00a0x`, answer: tn((q * t) / p) };
      },
    },
    {
      prompt: "Are 1.5 : 2 and 6 : 8 equal?",
      answer: "Yes",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 7), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        const m = r.int(2, 5);
        const same = r.bool();
        return {
          prompt: `Are ${tn(p / 2)}\u00a0:\u00a0${tn(q / 2)} and ${p * m}\u00a0:\u00a0${q * m + (same ? 0 : 1)} equal?`,
          answer: same ? "Yes" : "No",
        };
      },
    },
    {
      prompt: "Write 3 : 5 with a first part of 12.",
      answer: "12 : 20",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 9), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        const m = r.int(2, 8);
        return {
          prompt: `Write ${p}\u00a0:\u00a0${q} with a first part of ${p * m}.`,
          answer: `${p * m}\u00a0:\u00a0${q * m}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A map: 2 cm for 5 km. A road is 7 cm. How long really?",
      steps: [
        { step: "Multiplier", result: "3.5" },
        { step: "× 5", result: "17.5 km" },
      ],
      answer: "17.5 km",
    },
    {
      problem: "Concrete: 1 cement to 3 sand. 4.5 buckets of sand: cement?",
      steps: [
        { step: "Multiplier", result: "1.5" },
        { step: "× 1", result: "1.5" },
      ],
      answer: "1.5 buckets",
    },
  ],
  exit: [
    { prompt: "2 : 3 = x : 12", answer: "8" },
    { prompt: "Same as 3 : 4: 9 : 12 or 6 : 7?", answer: "9 : 12" },
    { prompt: "A smoothie: 2 bananas to 300 ml milk. Bananas for 750 ml?", answer: "5" },
  ],
};

const linearFunctions: TeachPlan = {
  lesson: "gf-ratio-2/linear-functions",
  preflight: [
    {
      prompt: "Red : white = 1 : 3. White for 2 litres red?",
      answer: "6",
      reteach: "Every litre of red needs 3 of white: $2 \\times 3$.",
    },
    { prompt: "White for 4 litres red?", answer: "12", reteach: "Four lots of 3: $4 \\times 3$." },
    {
      prompt: "Is $(2, 8)$ on $y = 4x$?",
      answer: "Yes",
      reteach: "Put in $x = 2$: $4 \\times 2 = 8$ ✓.",
    },
  ],
  problem: {
    title: "Paint mixes",
    context:
      "Paint is red : white in the ratio 1 : 3. You plot white against red for different amounts.",
    find: "What the graph looks like.",
    steps: [
      { step: "Write the ratio as 1 : k", result: "1 : 3" },
      { step: "The equation", result: "$w = 3r$" },
      { step: "Its graph", result: "a straight line through (0, 0)" },
    ],
    answer: "A straight line through the origin: $w = 3r$",
  },
  nonExample: {
    text: "A taxi: £3 plus £2 a mile.",
    why: "The £3 start means it doesn't go through (0, 0): not a fixed ratio.",
  },
  hinge: {
    prompt: "Juice : water = 1 : 4. The equation is…",
    options: [
      { text: "$w = j + 4$", means: "Added instead of multiplying." },
      { text: "$w = 4j$", correct: true, means: "4 water for every juice." },
      { text: "$j = 4w$", means: "Swapped them." },
    ],
  },
  faded: [
    {
      problem: "A : B = 1 : 5. The equation for B?",
      steps: [
        { step: "1 : k", result: "k = 5" },
        { step: "So", result: "$B = 5A$" },
      ],
      answer: "$B = 5A$",
    },
    {
      problem: "Is (3, 12) on $y = 4x$?",
      steps: [
        { step: "Put in 3", result: "12" },
        { step: "Match", result: "yes" },
      ],
      answer: "Yes",
    },
    {
      problem: "Juice : water = 2 : 5. The equation?",
      steps: [
        { step: "As 1 : k", result: "1 : 2.5" },
        { step: "Equation", result: "$w = 2.5j$" },
        { step: "Graph", result: "through (0, 0)" },
      ],
      answer: "$w = 2.5j$",
    },
  ],
  youDo: {
    problem:
      "Flour : sugar = 1 : 0.5. Write the equation and describe the graph of sugar against flour.",
    steps: [
      { step: "Write the ratio as 1 : k", result: "1 : 0.5" },
      { step: "The equation", result: "$s = 0.5f$" },
      { step: "Its graph", result: "a straight line through (0, 0)" },
    ],
    answer: "$s = 0.5f$; a line through the origin",
  },
  change: [
    {
      prompt: "Juice : water 1 : 4. Equation?",
      answer: "$w = 4j$",
      vary: (r) => {
        const k = r.int(2, 9);
        return {
          prompt: `Juice\u00a0:\u00a0water 1\u00a0:\u00a0${k}. Equation?`,
          answer: `$w = ${k}j$`,
        };
      },
    },
    {
      prompt: "4 : 1?",
      changed: "Swapped.",
      answer: "$j = 4w$",
      vary: (r) => {
        const k = r.int(2, 9);
        return {
          prompt: `Juice\u00a0:\u00a0water ${k}\u00a0:\u00a01. Equation?`,
          answer: `$j = ${k}w$`,
        };
      },
    },
    {
      prompt: "2 : 5?",
      changed: "Not 1.",
      answer: "$w = 2.5j$",
      vary: (r) => {
        const a = r.pick([2, 4, 5]);
        const b = r.pick(range(a + 1, 3 * a).filter((x) => hcfOf(x, a) === 1));
        return {
          prompt: `Juice\u00a0:\u00a0water ${a}\u00a0:\u00a0${b}. Equation?`,
          answer: `$w = ${ln(b / a)}j$`,
        };
      },
    },
    {
      prompt: "1 : 4. Is (5, 20) on its line?",
      changed: "A point.",
      answer: "Yes",
      vary: (r) => {
        const [k, x] = [r.int(2, 9), r.int(2, 12)];
        return {
          prompt: `Juice\u00a0:\u00a0water 1\u00a0:\u00a0${k}. Is ${pt(x, k * x)} on its line?`,
          answer: "Yes",
        };
      },
    },
    {
      prompt: "1 : 4. Is (5, 24) on its line?",
      changed: "Another.",
      answer: "No",
      vary: (r) => {
        const [k, x, d] = [r.int(2, 9), r.int(2, 12), r.pick([-3, -2, -1, 1, 2, 4])];
        return {
          prompt: `Juice\u00a0:\u00a0water 1\u00a0:\u00a0${k}. Is ${pt(x, k * x + d)} on its line?`,
          answer: "No",
        };
      },
    },
  ],
  unknown: [
    { prompt: "A fixed-ratio graph passes through…", answer: "(0, 0)" },
    {
      prompt: "The gradient of $w = 3r$?",
      answer: "3",
      vary: (r) => {
        const k = r.pick([2, 3, 4, 5, 6, 1.5, 2.5, 0.5]);
        return { prompt: `The gradient of $w = ${ln(k)}r$?`, answer: tn(k) };
      },
    },
    {
      prompt: "A line through (0, 0) and (2, 7). The ratio?",
      answer: "2 : 7",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x !== y && hcfOf(x, y) === 1);
        return {
          prompt: `A line through (0, 0) and ${pt(a, b)}. The ratio?`,
          answer: `${a}\u00a0:\u00a0${b}`,
        };
      },
    },
    {
      prompt: "Is $y = 2x + 1$ a fixed ratio?",
      answer: "No",
      vary: (r) => {
        const [k, c, fixedRatio] = [r.int(2, 9), r.int(1, 9), r.bool()];
        return {
          prompt: `Is $y = ${k}x${fixedRatio ? "" : ` + ${c}`}$ a fixed ratio?`,
          answer: fixedRatio ? "Yes" : "No",
        };
      },
    },
  ],
  contexts: [
    {
      problem: "Apples cost £2 a kg. Cost against mass: equation and graph?",
      steps: [
        { step: "Ratio", result: "1 : 2" },
        { step: "Equation", result: "$C = 2m$: through (0, 0)" },
      ],
      answer: "$C = 2m$",
    },
    {
      problem: "£1 = €1.15. Euros against pounds: equation?",
      steps: [
        { step: "Ratio", result: "1 : 1.15" },
        { step: "Equation", result: "$E = 1.15P$" },
      ],
      answer: "$E = 1.15P$",
    },
  ],
  exit: [
    { prompt: "A : B = 1 : 5. Equation for B?", answer: "$B = 5A$" },
    { prompt: "A fixed-ratio graph passes through…", answer: "(0, 0)" },
    { prompt: "Fuel: 1 litre per 15 km. Distance against litres: equation?", answer: "$d = 15l$" },
  ],
};

export const gfRatio2Plans: TeachPlan[] = [applying, multiplicative, equalRatios, linearFunctions];
