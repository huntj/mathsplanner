// Teacher plans for Year 9, Probability: listing outcomes, Venn diagrams, single events, and two
// events at once. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, fr, hcfOf, range, reject, an, WORDS } from "./vary.ts";

const listing: TeachPlan = {
  lesson: "y9-probability/listing",
  preflight: [
    {
      prompt: "How many ways can one dice land?",
      answer: "6",
      reteach: "A dice has six faces, 1 to 6: six outcomes.",
    },
    {
      prompt: "What is $6 \\times 6$?",
      answer: "36",
      reteach: "Six sixes: count 6, 12, … up to 36.",
    },
    {
      prompt: "A coin lands…",
      answer: "Heads or tails: 2 ways",
      reteach: "A coin has two sides: two outcomes.",
    },
  ],
  problem: {
    title: "The meal deal",
    context: "A meal deal is a main and a drink. There are 3 mains and 4 drinks.",
    find: "How many different meal deals there are.",
    steps: [
      { step: "Mains along the top, drinks down the side", result: "a 3 by 4 grid" },
      { step: "Fill every square: one meal each", result: "each main with each drink" },
      { step: "Count: along × down", result: "$3 \\times 4 = 12$" },
    ],
    answer: "12 meal deals",
  },
  nonExample: {
    text: "Adding: 3 mains + 4 drinks = 7.",
    why: "Each main goes with each drink: multiply, don't add.",
  },
  hinge: {
    prompt: "Two coins are flipped. How many outcomes?",
    options: [
      { text: "3: HH, HT, TT", means: "Missed that HT and TH differ." },
      { text: "4", correct: true, means: "HH, HT, TH, TT." },
      { text: "2", means: "Counted one coin." },
    ],
  },
  faded: [
    {
      problem: "A spinner (1, 2, 3) and a coin. How many outcomes?",
      steps: [
        { step: "List", result: "1H, 2H, 3H, 1T, 2T, 3T" },
        { step: "Count", result: "6" },
      ],
      answer: "6",
    },
    {
      problem: "A coin and a dice. How many outcomes?",
      steps: [
        { step: "Grid", result: "2 by 6" },
        { step: "Count", result: "12" },
      ],
      answer: "12",
    },
    {
      problem: "Two dice: how many ways to total 4?",
      steps: [
        { step: "The grid", result: "36 squares" },
        { step: "Find total 4", result: "(1, 3), (2, 2), (3, 1)" },
        { step: "Count", result: "3" },
      ],
      answer: "3",
    },
  ],
  youDo: {
    problem: "3 starters and 5 mains. How many two-course meals?",
    steps: [
      { step: "One choice along the top, the other down", result: "3 by 5" },
      { step: "Fill every square", result: "one meal each" },
      { step: "Count: along × down", result: "15" },
    ],
    answer: "15",
  },
  change: [
    {
      prompt: "2 starters and 5 mains?",
      answer: "10",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 9)];
        return { prompt: `${a} starters and ${b} mains?`, answer: `${a * b}` };
      },
    },
    {
      prompt: "4 starters and 5 mains?",
      changed: "More starters.",
      answer: "20",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 9)];
        return { prompt: `${a} starters and ${b} mains?`, answer: `${a * b}` };
      },
    },
    {
      prompt: "4 starters, 5 mains, 2 desserts?",
      changed: "A third course.",
      answer: "40",
      vary: (r) => {
        const [a, b, c] = [r.int(2, 6), r.int(2, 6), r.int(2, 6)];
        return { prompt: `${a} starters, ${b} mains, ${c} desserts?`, answer: `${a * b * c}` };
      },
    },
    {
      prompt: "A coin and a 10-sided spinner?",
      changed: "A spinner.",
      answer: "20",
      vary: (r) => {
        const n = r.int(3, 12);
        return { prompt: `A coin and ${an(n)} ${n}-sided spinner?`, answer: `${2 * n}` };
      },
    },
    {
      prompt: "Codes using 1, 2, 3 once each?",
      changed: "No repeats.",
      answer: "6",
      vary: (r) => {
        const k = r.int(2, 5);
        return {
          prompt: `Codes using ${range(1, k).join(", ")} once each?`,
          answer: `${range(1, k).reduce((p, q) => p * q, 1)}`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "A menu gives 24 meals; 4 starters. How many mains?",
      answer: "6",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `A menu gives ${a * b} meals; ${a} starters. How many mains?`,
          answer: `${b}`,
        };
      },
    },
    {
      prompt: "Two dice: P(total 4)?",
      answer: "$\\frac{3}{36} = \\frac{1}{12}$",
      vary: (r) => {
        const t = r.int(2, 12);
        const w = 6 - Math.abs(t - 7);
        if (hcfOf(w, 36) === 1) reject();
        return { prompt: `Two dice: P(total ${t})?`, answer: `$\\frac{${w}}{36} = ${fr(w, 36)}$` };
      },
    },
    {
      prompt: "3-letter codes from A, B, C, repeats allowed?",
      answer: "27",
      vary: (r) => {
        const [k, n] = [r.int(2, 5), r.int(2, 4)];
        return {
          prompt: `${n}-letter codes from ${"ABCDE".slice(0, k).split("").join(", ")}, repeats allowed?`,
          answer: `${k ** n}`,
        };
      },
    },
    { prompt: "Why list in a grid?", answer: "So none are missed or counted twice" },
  ],
  contexts: [
    {
      problem: "A café offers 4 sandwiches, 3 snacks and 2 drinks. How many lunches?",
      steps: [
        { step: "Multiply", result: "$4 \\times 3 \\times 2$" },
        { step: "So", result: "24" },
      ],
      answer: "24",
    },
    {
      problem: "A bike lock has 3 wheels of 0–9. How many codes?",
      steps: [
        { step: "Multiply", result: "$10 \\times 10 \\times 10$" },
        { step: "So", result: "1000" },
      ],
      answer: "1000",
    },
  ],
  exit: [
    { prompt: "A coin and a dice: how many outcomes?", answer: "12" },
    { prompt: "30 outfits from 5 tops. How many trousers?", answer: "6" },
    { prompt: "A pizza: 3 bases and 6 toppings, one of each. How many pizzas?", answer: "18" },
  ],
};

const venn: TeachPlan = {
  lesson: "y9-probability/venn",
  preflight: [
    {
      prompt: "How many multiples of 3 are there from 1 to 12?",
      answer: "4",
      reteach: "Count in threes: 3, 6, 9, 12. That's four.",
    },
    {
      prompt: "Which is even and a multiple of 3: 4, 6 or 9?",
      answer: "6",
      reteach: "It must be both: 6 is even and in the 3 times table.",
    },
    { prompt: "18 − 5?", answer: "13", reteach: "Count back 5 from 18: 17, 16, 15, 14, 13." },
  ],
  problem: {
    title: "Sports clubs",
    context: "In a class of 30, 18 play football, 12 play tennis and 5 play both.",
    find: "How many play neither.",
    steps: [
      { step: "Fill the overlap first", result: "5" },
      { step: "Take it away for the 'only's", result: "football only 13, tennis only 7" },
      { step: "The rest go outside", result: "$30 - 13 - 5 - 7 = 5$" },
    ],
    answer: "5 play neither",
  },
  nonExample: {
    text: "Adding 18 + 12 = 30, so nobody plays neither.",
    why: "The 5 who play both were counted twice.",
  },
  hinge: {
    prompt: "15 like apples, 9 like pears, 4 like both. How many like apples only?",
    options: [
      { text: "15", means: "Forgot to take out the overlap." },
      { text: "11", correct: true, means: "15 − 4." },
      { text: "19", means: "Added the overlap." },
    ],
  },
  faded: [
    {
      problem: "Sort 1 to 10: even, and square.",
      steps: [
        { step: "Both", result: "4" },
        {
          step: "Only and neither",
          result: "even only 2, 6, 8, 10; square only 1, 9; neither 3, 5, 7",
        },
      ],
      answer: "As listed",
    },
    {
      problem: "20 pupils: 12 have a cat, 8 a dog, 3 both. How many neither?",
      steps: [
        { step: "Overlap, then onlys", result: "3; 9 and 5" },
        { step: "The rest", result: "$20 - 17 = 3$" },
      ],
      answer: "3",
    },
    {
      problem: "Numbers 1 to 10: P(even or square)?",
      steps: [
        { step: "Overlap", result: "4" },
        { step: "Count each once", result: "2, 4, 6, 8, 10, 1, 9: 7" },
        { step: "Probability", result: "$\\frac{7}{10}$" },
      ],
      answer: "$\\frac{7}{10}$",
    },
  ],
  youDo: {
    problem: "40 people: 25 drink tea, 20 coffee, 10 both. How many drink neither?",
    steps: [
      { step: "Fill the overlap first", result: "10" },
      { step: "Take it away for the 'only's", result: "tea only 15, coffee only 10" },
      { step: "The rest go outside", result: "$40 - 35 = 5$" },
    ],
    answer: "5",
  },
  change: [
    {
      prompt: "30 pupils: 20 cat, 14 dog, 8 both. Cat only?",
      answer: "12",
      vary: (r) => {
        const [c, d, b] = [r.int(8, 20), r.int(8, 20), r.int(2, 7)];
        const t = c + d - b + r.int(0, 6);
        return {
          prompt: `${t} pupils: ${c} cat, ${d} dog, ${b} both. Cat only?`,
          answer: `${c - b}`,
        };
      },
    },
    {
      prompt: "Dog only?",
      changed: "The other set.",
      answer: "6",
      vary: (r) => {
        const [c, d, b] = [r.int(8, 20), r.int(8, 20), r.int(2, 7)];
        const t = c + d - b + r.int(0, 6);
        return {
          prompt: `${t} pupils: ${c} cat, ${d} dog, ${b} both. Dog only?`,
          answer: `${d - b}`,
        };
      },
    },
    {
      prompt: "Cat or dog?",
      changed: "Either.",
      answer: "26",
      vary: (r) => {
        const [c, d, b] = [r.int(8, 20), r.int(8, 20), r.int(2, 7)];
        const t = c + d - b + r.int(0, 6);
        return {
          prompt: `${t} pupils: ${c} cat, ${d} dog, ${b} both. Cat or dog?`,
          answer: `${c + d - b}`,
        };
      },
    },
    {
      prompt: "Neither?",
      changed: "Outside.",
      answer: "4",
      vary: (r) => {
        const [c, d, b, n] = [r.int(8, 20), r.int(8, 20), r.int(2, 7), r.int(0, 6)];
        return {
          prompt: `${c + d - b + n} pupils: ${c} cat, ${d} dog, ${b} both. Neither?`,
          answer: `${n}`,
        };
      },
    },
    {
      prompt: "P(both)?",
      changed: "A probability.",
      answer: "$\\frac{8}{30}$",
      vary: (r) => {
        const [c, d, b] = [r.int(8, 20), r.int(8, 20), r.int(2, 7)];
        const t = c + d - b + r.int(0, 6);
        return {
          prompt: `${t} pupils: ${c} cat, ${d} dog, ${b} both. P(both)?`,
          answer: `$\\frac{${b}}{${t}}$`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "In a Venn diagram, 'A and B' means…", answer: "The overlap" },
    {
      prompt: "30 pupils; 5 neither; football 18; tennis 12. How many both?",
      answer: "5",
      vary: (r) => {
        const [f, s, b, n] = [r.int(8, 20), r.int(8, 20), r.int(2, 7), r.int(1, 6)];
        return {
          prompt: `${f + s - b + n} pupils; ${n} neither; football ${f}; tennis ${s}. How many both?`,
          answer: `${b}`,
        };
      },
    },
    {
      prompt: "Where does 10 go: even, and multiples of 5?",
      answer: "The overlap",
      vary: (r) => {
        const k = r.pick([3, 5]);
        const n = r.int(1, 30);
        const [even, mult] = [n % 2 === 0, n % k === 0];
        const answer =
          even && mult
            ? "The overlap"
            : even
              ? "Even only"
              : mult
                ? `Multiples of ${k} only`
                : "Outside both";
        return { prompt: `Where does ${n} go: even, and multiples of ${k}?`, answer };
      },
    },
    { prompt: "Can the overlap be bigger than either set?", answer: "No" },
  ],
  contexts: [
    {
      problem: "50 shoppers: 30 bought bread, 25 milk, 15 both. P(neither)?",
      steps: [
        { step: "Onlys", result: "15 and 10" },
        { step: "Neither", result: "$50 - 40 = 10$: $\\frac{10}{50}$" },
      ],
      answer: "$\\frac15$",
    },
    {
      problem: "A club: 14 swim, 11 run, 6 both, 3 neither. How many members?",
      steps: [
        { step: "Onlys", result: "8 and 5" },
        { step: "Add all", result: "$8 + 6 + 5 + 3 = 22$" },
      ],
      answer: "22",
    },
  ],
  exit: [
    { prompt: "15 like apples, 9 pears, 4 both. Apples only?", answer: "11" },
    { prompt: "25 pupils: 4 neither, 15 maths, 12 art. How many both?", answer: "6" },
    {
      prompt: "60 people: 35 watch football, 30 rugby, 20 both. How many watch neither?",
      answer: "15",
    },
  ],
};

const single: TeachPlan = {
  lesson: "y9-probability/single",
  preflight: [
    {
      prompt: "Simplify $\\frac{5}{10}$.",
      answer: "$\\frac12$",
      reteach: "Divide top and bottom by 5.",
    },
    {
      prompt: "3 red, 5 blue and 2 green counters. How many in all?",
      answer: "10",
      reteach: "Add them all: 3 + 5 + 2 = 10 counters.",
    },
    {
      prompt: "What is $1 - 0.3$?",
      answer: "0.7",
      reteach: "1 is 10 tenths; take 3 tenths away: 0.7.",
    },
  ],
  problem: {
    title: "A bag of sweets",
    context: "A bag has 8 strawberry, 5 lemon and 7 lime sweets. You don't like lime.",
    find: "The chance you pick one you like.",
    steps: [
      { step: "Count all the equally likely outcomes", result: "20" },
      { step: "Count the ways it can happen", result: "$8 + 5 = 13$" },
      { step: "Probability = ways ÷ all", result: "$\\frac{13}{20}$" },
    ],
    answer: "$\\frac{13}{20}$",
  },
  nonExample: {
    text: "P(win) of a football match is ⅓: win, draw or lose.",
    why: "The three aren't equally likely, so you can't just count them.",
  },
  hinge: {
    prompt: "A dice: P(more than 4) is…",
    options: [
      { text: "$\\frac12$", means: "Included 4." },
      { text: "$\\frac13$", correct: true, means: "5 and 6: 2 of 6." },
      { text: "$\\frac46$", means: "Counted 1 to 4." },
    ],
  },
  faded: [
    {
      problem: "3 red, 5 blue, 2 green. P(red)?",
      steps: [
        { step: "All", result: "10" },
        { step: "Ways ÷ all", result: "$\\frac{3}{10}$" },
      ],
      answer: "$\\frac{3}{10}$",
    },
    {
      problem: "A dice. P(less than 3)?",
      steps: [
        { step: "Ways", result: "1 and 2: 2" },
        { step: "Ways ÷ all", result: "$\\frac26 = \\frac13$" },
      ],
      answer: "$\\frac13$",
    },
    {
      problem: "4 red and 6 blue. P(not red)?",
      steps: [
        { step: "All", result: "10" },
        { step: "Ways", result: "6 blue" },
        { step: "Ways ÷ all", result: "$\\frac{6}{10} = \\frac35$" },
      ],
      answer: "$\\frac35$",
    },
  ],
  youDo: {
    problem: "A bag has 6 red, 3 blue and 1 green counter. P(not blue)?",
    steps: [
      { step: "Count all the equally likely outcomes", result: "10" },
      { step: "Count the ways", result: "6 + 1 = 7" },
      { step: "Probability = ways ÷ all", result: "$\\frac{7}{10}$" },
    ],
    answer: "$\\frac{7}{10}$",
  },
  change: [
    {
      prompt: "6 red, 3 blue, 1 green. P(red)?",
      answer: "$\\frac{6}{10}$",
      vary: (r) => {
        const [a, b, c] = [r.int(1, 9), r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `${a} red, ${b} blue, ${c} green. P(red)?`,
          answer: `$\\frac{${a}}{${a + b + c}}$`,
        };
      },
    },
    {
      prompt: "2 red, 2 blue, 2 green. P(red)?",
      changed: "Equal amounts.",
      answer: "$\\frac13$",
      vary: (r) => {
        const [k, n] = [r.int(2, 4), r.int(1, 6)];
        const colours = ["red", "blue", "green", "yellow"].slice(0, k);
        return {
          prompt: `${colours.map((c) => `${n} ${c}`).join(", ")}. P(red)?`,
          answer: `$${fr(1, k)}$`,
        };
      },
    },
    {
      prompt: "0 red, 10 blue. P(blue)?",
      changed: "All one colour.",
      answer: "1",
      vary: (r) => {
        const n = r.int(2, 20);
        return { prompt: `0 red, ${n} blue. P(blue)?`, answer: "1" };
      },
    },
    {
      prompt: "5 red, 5 green. P(blue)?",
      changed: "None of that colour.",
      answer: "0",
      vary: (r) => {
        const [a, b] = [r.int(1, 9), r.int(1, 9)];
        return { prompt: `${a} red, ${b} green. P(blue)?`, answer: "0" };
      },
    },
    {
      prompt: "6 red, 3 blue, 1 green. P(red or green)?",
      changed: "Either.",
      answer: "$\\frac{7}{10}$",
      vary: (r) => {
        const [a, b, c] = [r.int(1, 9), r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `${a} red, ${b} blue, ${c} green. P(red or green)?`,
          answer: `$\\frac{${a + c}}{${a + b + c}}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "P(rain) = 0.3. P(no rain)?",
      answer: "0.7",
      vary: (r) => {
        const p = r.int(1, 19) / 20;
        return { prompt: `P(rain) = ${tn(p)}. P(no rain)?`, answer: tn(1 - p) };
      },
    },
    {
      prompt: "P(red) = $\\frac14$ from 20 counters. How many red?",
      answer: "5",
      vary: (r) => {
        const d = r.int(2, 6);
        const a = r.pick(range(1, d - 1).filter((x) => hcfOf(x, d) === 1));
        const n = d * r.int(2, 8);
        return {
          prompt: `P(red) = $${fr(a, d)}$ from ${n} counters. How many red?`,
          answer: `${(n * a) / d}`,
        };
      },
    },
    {
      prompt: "A bag of 12 has P(blue) = $\\frac13$. How many blue?",
      answer: "4",
      vary: (r) => {
        const d = r.int(2, 6);
        const a = r.pick(range(1, d - 1).filter((x) => hcfOf(x, d) === 1));
        const n = d * r.int(2, 8);
        return {
          prompt: `A bag of ${n} has P(blue) = $${fr(a, d)}$. How many blue?`,
          answer: `${(n * a) / d}`,
        };
      },
    },
    {
      prompt: "Add a red to 3 red and 1 blue. P(red) now?",
      answer: "$\\frac45$",
      vary: (r) => {
        const [a, b] = [r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `Add a red to ${a} red and ${b} blue. P(red) now?`,
          answer: `$\\frac{${a + 1}}{${a + b + 1}}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A raffle sells 200 tickets. You buy 5. P(you win)?",
      steps: [
        { step: "Ways ÷ all", result: "$\\frac{5}{200}$" },
        { step: "Simplify", result: "$\\frac{1}{40}$" },
      ],
      answer: "$\\frac{1}{40}$",
    },
    {
      problem: "A class of 30 has 12 who walk. A pupil is picked at random. P(doesn't walk)?",
      steps: [
        { step: "Ways", result: "18" },
        { step: "Ways ÷ all", result: "$\\frac{18}{30} = \\frac35$" },
      ],
      answer: "$\\frac35$",
    },
  ],
  exit: [
    { prompt: "4 red and 6 blue. P(red)?", answer: "$\\frac{4}{10}$" },
    { prompt: "P(blue) = $\\frac15$ from 30 counters. How many blue?", answer: "6" },
    {
      prompt: "A tin of 24 biscuits has 6 chocolate. P(not chocolate)?",
      answer: "$\\frac{18}{24} = \\frac34$",
    },
  ],
};

const combined: TeachPlan = {
  lesson: "y9-probability/combined",
  preflight: [
    {
      prompt: "Two dice: how many outcomes?",
      answer: "36",
      reteach: "Each of 6 faces with each of 6: a 6 by 6 grid.",
    },
    {
      prompt: "One dice: P(6)?",
      answer: "$\\frac16$",
      reteach: "One way out of six equally likely faces.",
    },
    {
      prompt: "Simplify $\\frac{3}{36}$.",
      answer: "$\\frac{1}{12}$",
      reteach: "Divide top and bottom by 3.",
    },
  ],
  problem: {
    title: "A dice game",
    context: "You roll two dice and add them. You win with a total of 7 or more.",
    find: "Your chance of winning.",
    steps: [
      { step: "Draw the sample space grid", result: "36 totals" },
      { step: "Count the squares that fit", result: "21 are 7 or more" },
      { step: "Divide by all the squares", result: "$\\frac{21}{36} = \\frac{7}{12}$" },
    ],
    answer: "$\\frac{7}{12}$: more than half",
  },
  nonExample: {
    text: "Totals 2 to 12 are 11 outcomes, so P(7) = $\\frac{1}{11}$.",
    why: "The totals aren't equally likely: 7 can be made 6 ways, 2 only one.",
  },
  hinge: {
    prompt: "Two dice. P(at least one 6)?",
    options: [
      { text: "$\\frac{12}{36}$", means: "Counted (6, 6) twice." },
      { text: "$\\frac{11}{36}$", correct: true, means: "Six plus six, less the double." },
      { text: "$\\frac{2}{12}$", means: "Added two dice's chances wrongly." },
    ],
  },
  faded: [
    {
      problem: "Two dice. P(total of 10)?",
      steps: [
        { step: "Squares", result: "(4, 6), (5, 5), (6, 4)" },
        { step: "Divide", result: "$\\frac{3}{36} = \\frac{1}{12}$" },
      ],
      answer: "$\\frac{1}{12}$",
    },
    {
      problem: "Two dice. P(total of 7)?",
      steps: [
        { step: "Squares", result: "6 of them" },
        { step: "Divide", result: "$\\frac{6}{36} = \\frac16$" },
      ],
      answer: "$\\frac16$",
    },
    {
      problem: "Two dice. P(both odd)?",
      steps: [
        { step: "Odd on each", result: "3 ways each" },
        { step: "Squares", result: "$3 \\times 3 = 9$" },
        { step: "Divide", result: "$\\frac{9}{36} = \\frac14$" },
      ],
      answer: "$\\frac14$",
    },
  ],
  youDo: {
    problem: "Two dice. P(total of 9)?",
    steps: [
      { step: "Draw the sample space grid", result: "36 squares" },
      { step: "Count the squares that fit", result: "(3, 6), (4, 5), (5, 4), (6, 3): 4" },
      { step: "Divide by all the squares", result: "$\\frac{4}{36} = \\frac19$" },
    ],
    answer: "$\\frac19$",
  },
  change: [
    {
      prompt: "Two dice. P(total 7)?",
      answer: "$\\frac{6}{36}$",
      vary: (r) => {
        const t = r.int(2, 12);
        return {
          prompt: `Two dice. P(total ${t})?`,
          answer: `$\\frac{${6 - Math.abs(t - 7)}}{36}$`,
        };
      },
    },
    {
      prompt: "P(total 12)?",
      changed: "The biggest total.",
      answer: "$\\frac{1}{36}$",
      vary: (r) => {
        const t = r.int(2, 12);
        return {
          prompt: `Two dice. P(total ${t})?`,
          answer: `$\\frac{${6 - Math.abs(t - 7)}}{36}$`,
        };
      },
    },
    { prompt: "P(a double)?", changed: "Both the same.", answer: "$\\frac{6}{36}$" },
    { prompt: "P(at least one 6)?", changed: "Either dice.", answer: "$\\frac{11}{36}$" },
    {
      prompt: "Two coins. P(two tails)?",
      changed: "Coins.",
      answer: "$\\frac14$",
      vary: (r) => {
        const n = r.int(2, 5);
        const w = (WORDS[n] ?? "").toLowerCase();
        const side = r.pick(["heads", "tails"]);
        return {
          prompt: `${WORDS[n] ?? ""} coins. P(${w} ${side})?`,
          answer: `$${fr(1, 2 ** n)}$`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "Which total is most likely with two dice?", answer: "7" },
    {
      prompt: "Two dice. P(total 2)?",
      answer: "$\\frac{1}{36}$",
      vary: (r) => {
        const t = r.int(2, 12);
        return {
          prompt: `Two dice. P(total ${t})?`,
          answer: `$\\frac{${6 - Math.abs(t - 7)}}{36}$`,
        };
      },
    },
    {
      prompt: "A coin and a dice. P(head and a 6)?",
      answer: "$\\frac{1}{12}$",
      vary: (r) => {
        const n = r.int(3, 10);
        const k = r.int(1, n);
        return {
          prompt: `A coin and ${an(n)} ${n}-sided spinner. P(head and ${an(k)} ${k})?`,
          answer: `$${fr(1, 2 * n)}$`,
        };
      },
    },
    {
      prompt: "Two dice. P(total less than 4)?",
      answer: "$\\frac{3}{36}$",
      vary: (r) => {
        const t = r.int(3, 8);
        const w = range(2, t - 1).reduce((s, x) => s + 6 - Math.abs(x - 7), 0);
        return { prompt: `Two dice. P(total less than ${t})?`, answer: `$\\frac{${w}}{36}$` };
      },
    },
  ],
  contexts: [
    {
      problem: "A board game: you need a double to start. P(double)?",
      steps: [
        { step: "Squares", result: "6 doubles" },
        { step: "Divide", result: "$\\frac{6}{36} = \\frac16$" },
      ],
      answer: "$\\frac16$",
    },
    {
      problem: "A fair game: you win on a total of 7 or 11. P(win)?",
      steps: [
        { step: "Squares", result: "6 + 2 = 8" },
        { step: "Divide", result: "$\\frac{8}{36} = \\frac29$" },
      ],
      answer: "$\\frac29$",
    },
  ],
  exit: [
    { prompt: "Two dice. P(total 2)?", answer: "$\\frac{1}{36}$" },
    { prompt: "Two coins. P(two tails)?", answer: "$\\frac14$" },
    {
      prompt: "To win, you need a total of 10 or more on two dice. P(win)?",
      answer: "$\\frac{6}{36} = \\frac16$",
    },
  ],
};

export const y9ProbabilityPlans: TeachPlan[] = [listing, venn, single, combined];
