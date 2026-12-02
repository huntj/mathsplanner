// Teacher plans for Year 7, Sequences and equations: term-to-term rules, position-to-term rules,
// one-step and two-step equations. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, dec, mix, range, reject, draw, expression } from "./vary.ts";

const termToTerm: TeachPlan = {
  lesson: "y7-equations/term-to-term",
  preflight: [
    {
      prompt: "2, 4, 6, 8, … what comes next?",
      answer: "$10$",
      reteach: "Each term is 2 more than the one before: 8 + 2.",
    },
    {
      prompt: "20, 17, 14, … what comes next?",
      answer: "$11$",
      reteach: "Each term is 3 less: 14 − 3.",
    },
    {
      prompt: "What is $6 \\times 3$?",
      answer: "$18$",
      reteach: "Six lots of 3: 3, 6, 9, 12, 15, 18.",
    },
  ],
  problem: {
    title: "Fence panels",
    context:
      "A fence needs 3 rails for 1 panel, 5 rails for 2 panels and 7 rails for 3 panels. Kai says 6 panels need 14 rails, double the 7.",
    find: "How many rails 6 panels really need.",
    steps: [
      { step: "Find the gap between each pair of terms", result: "3 to 5 is +2, 5 to 7 is +2" },
      { step: "Check the gap is the same each time", result: "always + 2" },
      { step: "Use the rule to find the next terms", result: "9, 11, 13" },
    ],
    answer: "13 rails. Doubling doesn't work: the first panel needs an extra rail.",
  },
  nonExample: {
    text: "1, 4, 9, 16, …",
    why: "The gaps are 3, 5, 7: not the same each time, so there is no single 'add' rule. These are square numbers.",
  },
  hinge: {
    prompt: "The rule is 'add 4' and the first term is 3. What is the 4th term?",
    options: [
      { text: "$15$", correct: true, means: "3, 7, 11, 15." },
      { text: "$19$", means: "Found the 5th term: counted one too many." },
      { text: "$16$", means: "Timesed 4 by 4." },
      { text: "$12$", means: "Added 4 three times to 0, not to 3." },
    ],
  },
  faded: [
    {
      problem: "5, 8, 11, … Find the next two terms.",
      steps: [
        { step: "Find the gap", result: "+ 3" },
        { step: "Check it's the same each time", result: "8 − 5 = 3, 11 − 8 = 3" },
        { step: "Use the rule", result: "14, 17" },
      ],
      answer: "14, 17",
    },
    {
      problem: "50, 43, 36, … Find the next two terms.",
      steps: [
        { step: "Find the gap", result: "− 7" },
        { step: "Check it's the same each time", result: "43 − 50 = −7, 36 − 43 = −7" },
        { step: "Use the rule", result: "29, 22" },
      ],
      answer: "29, 22",
    },
    {
      problem: "The rule is 'times by 2'. The first term is 3. Find the next three.",
      steps: [
        { step: "Use the rule on the first term", result: "$3 \\times 2 = 6$" },
        { step: "Use it on each new term", result: "$6 \\times 2 = 12$" },
        { step: "And again", result: "$12 \\times 2 = 24$" },
      ],
      answer: "6, 12, 24",
    },
  ],
  youDo: {
    problem: "The rule is 'times by 3'. The first term is 4. Find the next three.",
    steps: [
      { step: "Use the rule on the first term", result: "$4 \\times 3 = 12$" },
      { step: "Use it on each new term", result: "$12 \\times 3 = 36$" },
      { step: "And again", result: "$36 \\times 3 = 108$" },
    ],
    answer: "12, 36, 108",
  },
  change: [
    {
      prompt: "3, 7, 11, … what comes next?",
      answer: "$15$",
      vary: (r) => {
        const [a, d] = [r.int(1, 20), r.int(2, 9)];
        return {
          prompt: `${a}, ${a + d}, ${a + 2 * d}, … what comes next?`,
          answer: `$${a + 3 * d}$`,
        };
      },
    },
    {
      prompt: "3, 8, 13, … what comes next?",
      changed: "A bigger gap.",
      answer: "$18$",
      vary: (r) => {
        const [a, d] = [r.int(1, 20), r.int(2, 12)];
        return {
          prompt: `${a}, ${a + d}, ${a + 2 * d}, … what comes next?`,
          answer: `$${a + 3 * d}$`,
        };
      },
    },
    {
      prompt: "13, 8, 3, … what comes next?",
      changed: "Going down.",
      answer: "$-2$",
      vary: (r) => {
        const d = r.int(2, 9);
        const a = 2 * d + r.int(1, d - 1);
        return {
          prompt: `${a}, ${a - d}, ${a - 2 * d}, … what comes next?`,
          answer: `$${ln(a - 3 * d)}$`,
        };
      },
    },
    {
      prompt: "3, 6, 12, … what comes next?",
      changed: "The gaps grow.",
      answer: "$24$: double each time",
      vary: (r) => {
        const [a, m] = [r.int(1, 9), r.int(2, 4)];
        const rule = m === 2 ? "double each time" : `times by ${m} each time`;
        return {
          prompt: `${a}, ${a * m}, ${a * m * m}, … what comes next?`,
          answer: `$${a * m ** 3}$: ${rule}`,
        };
      },
    },
    {
      prompt: "0.5, 1, 1.5, … what comes next?",
      changed: "Decimals.",
      answer: "$2$",
      vary: (r) => {
        const d = r.pick([0.5, 0.2, 0.25, 0.1, 1.5]);
        const a = dec(r.int(1, 20), 1);
        const t = (k: number) => Number((a + k * d).toFixed(6));
        return {
          prompt: `${tn(t(0))}, ${tn(t(1))}, ${tn(t(2))}, … what comes next?`,
          answer: `$${ln(t(3))}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "The rule is 'add 5' and the 3rd term is 17. What is the 1st term?",
      answer: "$7$",
      vary: (r) => {
        const [a, d] = [r.int(1, 20), r.int(2, 9)];
        return {
          prompt: `The rule is 'add ${d}' and the 3rd term is ${a + 2 * d}. What is the 1st term?`,
          answer: `$${a}$`,
        };
      },
    },
    {
      prompt: "__, 9, 15, 21: what is the first term?",
      answer: "$3$",
      vary: (r) => {
        const [a, d] = [r.int(1, 20), r.int(2, 9)];
        return {
          prompt: `__, ${a + d}, ${a + 2 * d}, ${a + 3 * d}: what is the first term?`,
          answer: `$${a}$`,
        };
      },
    },
    {
      prompt: "4, __, 16, 22: what goes in the gap?",
      answer: "$10$",
      vary: (r) => {
        const [a, d] = [r.int(1, 20), r.int(2, 9)];
        return {
          prompt: `${a}, __, ${a + 2 * d}, ${a + 3 * d}: what goes in the gap?`,
          answer: `$${a + d}$`,
        };
      },
    },
    {
      prompt: "A sequence starts 2 and the 3rd term is 18. Give a rule.",
      answer: "Add 8, or times by 3",
      vary: (r) => {
        const [a, m] = [r.int(1, 5), r.int(2, 4)];
        const t = a * m * m;
        if ((t - a) % 2 !== 0) reject();
        return {
          prompt: `A sequence starts ${a} and the 3rd term is ${t}. Give a rule.`,
          answer: `Add ${(t - a) / 2}, or times by ${m}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "Chairs round tables in a row: 6 chairs for 1 table, 10 for 2, 14 for 3. How many chairs for 5 tables?",
      steps: [
        { step: "Find the gap", result: "+ 4" },
        { step: "Use the rule", result: "18, 22" },
      ],
      answer: "22 chairs",
    },
    {
      problem: "A plant is 4 cm tall and grows 3 cm a week. How tall is it after 4 weeks?",
      steps: [
        { step: "The rule", result: "+ 3 each week" },
        { step: "Use the rule", result: "7, 10, 13, 16" },
      ],
      answer: "16 cm",
    },
  ],
  exit: [
    { prompt: "4, 10, 16, … what comes next?", answer: "$22$" },
    { prompt: "__, 12, 19, 26: what is the first term?", answer: "$5$" },
    { prompt: "A taxi charges £3, then £2 for each mile. What does 4 miles cost?", answer: "£11" },
  ],
};

const positionToTerm: TeachPlan = {
  lesson: "y7-equations/position-to-term",
  preflight: [
    {
      prompt: "What is $2 \\times 100 + 1$?",
      answer: "$201$",
      reteach: "Times first: $2 \\times 100 = 200$, then add 1.",
    },
    {
      prompt: "5, 9, 13, … what is the term-to-term rule?",
      answer: "Add 4",
      reteach: "Find the gap between neighbours: 9 − 5 = 4, 13 − 9 = 4.",
    },
    {
      prompt: "If $n = 4$, what is $3n$?",
      answer: "$12$",
      reteach: "$3n$ means $3 \\times n$: $3 \\times 4 = 12$.",
    },
  ],
  problem: {
    title: "The 100th panel",
    context: "A fence needs 3, 5, 7, … rails for 1, 2, 3, … panels. The nth term is $2n + 1$.",
    find: "How many rails 100 panels need, without counting up.",
    steps: [
      { step: "Put the position in for n", result: "$n = 100$" },
      { step: "Work it out: times first", result: "$2 \\times 100 + 1$" },
      { step: "Then add", result: "$201$" },
    ],
    answer: "201 rails.",
  },
  nonExample: {
    text: "Find the 4th term of 2, 4, 8, 16, …",
    why: "It's already there: 16. And doubling sequences don't have an nth term like $an + b$.",
  },
  hinge: {
    prompt: "The nth term is $4n - 1$. What is the 10th term?",
    options: [
      { text: "$39$", correct: true, means: "$4 \\times 10 - 1$." },
      { text: "$40$", means: "Forgot the − 1." },
      { text: "$13$", means: "Added 4 and 10, then took 1: $4 + 10 - 1$." },
      { text: "$36$", means: "Worked out $4(10 - 1)$: took away first." },
    ],
  },
  faded: [
    {
      problem: "The nth term is $5n + 2$. Find the 4th term.",
      steps: [
        { step: "Put the position in for n", result: "$5 \\times 4 + 2$" },
        { step: "Work it out: times first", result: "$20 + 2 = 22$" },
      ],
      answer: "$22$",
    },
    {
      problem: "The nth term is $3n - 4$. Find the 10th term.",
      steps: [
        { step: "Put the position in for n", result: "$3 \\times 10 - 4$" },
        { step: "Work it out: times first", result: "$30 - 4 = 26$" },
      ],
      answer: "$26$",
    },
    {
      problem: "The nth term is $6n + 5$. Find the 100th term.",
      steps: [
        { step: "Put the position in for n", result: "$6 \\times 100 + 5$" },
        { step: "Work it out: times first", result: "$600 + 5 = 605$" },
      ],
      answer: "$605$",
    },
  ],
  youDo: {
    problem: "The nth term is $4n + 3$. Find the 20th term.",
    steps: [
      { step: "Put the position in for n", result: "$n = 20$" },
      { step: "Work it out: times first", result: "$4 \\times 20 + 3 = 83$" },
    ],
    answer: "$83$",
  },
  change: [
    {
      prompt: "The nth term is $2n$. What is the 5th term?",
      answer: "$10$",
      vary: (r) => {
        const [k, n] = [r.int(2, 9), r.int(3, 12)];
        return {
          prompt: `The nth term is $${k}n$. What is the ${n}th term?`,
          answer: `$${k * n}$`,
        };
      },
    },
    {
      prompt: "The nth term is $2n + 3$. What is the 5th term?",
      changed: "Add 3.",
      answer: "$13$",
      vary: (r) => {
        const [k, c, n] = [r.int(2, 9), r.int(1, 12), r.int(4, 12)];
        return {
          prompt: `The nth term is $${k}n + ${c}$. What is the ${n}th term?`,
          answer: `$${k * n + c}$`,
        };
      },
    },
    {
      prompt: "The nth term is $2n - 3$. What is the 5th term?",
      changed: "Take 3.",
      answer: "$7$",
      vary: (r) => {
        const [k, c, n] = [r.int(2, 9), r.int(1, 12), r.int(4, 12)];
        return {
          prompt: `The nth term is $${k}n - ${c}$. What is the ${n}th term?`,
          answer: `$${ln(k * n - c)}$`,
        };
      },
    },
    {
      prompt: "The nth term is $5n - 3$. What is the 5th term?",
      changed: "A bigger gap.",
      answer: "$22$",
      vary: (r) => {
        const [k, c, n] = [r.int(3, 9), r.int(1, 9), r.int(4, 12)];
        return {
          prompt: `The nth term is $${k}n - ${c}$. What is the ${n}th term?`,
          answer: `$${ln(k * n - c)}$`,
        };
      },
    },
    {
      prompt: "The nth term is $5n - 3$. What is the 50th term?",
      changed: "Further along.",
      answer: "$247$",
      vary: (r) => {
        const [k, c, n] = [r.int(2, 9), r.int(1, 9), r.pick([20, 30, 40, 50, 60, 100])];
        return {
          prompt: `The nth term is $${k}n - ${c}$. What is the ${n}th term?`,
          answer: `$${k * n - c}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Which nth term gives 4, 7, 10, …: $3n + 1$ or $n + 3$?",
      answer: "$3n + 1$",
      vary: (r) => {
        const [k, c] = draw(r, range(2, 9), 2);
        const right = `${k}n + ${c}`;
        const wrong = `${c}n + ${k}`;
        const [p, q] = r.bool() ? [right, wrong] : [wrong, right];
        return {
          prompt: `Which nth term gives ${k + c}, ${2 * k + c}, ${3 * k + c}, …: $${p}$ or $${q}$?`,
          answer: `$${right}$`,
        };
      },
    },
    {
      prompt: "The nth term is $2n + 1$. Which term is 41?",
      answer: "The 20th",
      vary: (r) => {
        const [k, c, n] = [r.int(2, 9), r.int(1, 9), r.int(8, 30)];
        return {
          prompt: `The nth term is $${k}n + ${c}$. Which term is ${k * n + c}?`,
          answer: `The ${n}th`,
        };
      },
    },
    {
      prompt: "Is 50 in the sequence $3n + 2$?",
      answer: "Yes: $3n = 48$ gives $n = 16$, the 16th term",
      vary: (r) => {
        const [k, c] = [r.int(3, 9), r.int(1, 9)];
        const t = r.int(30, 99);
        const n = (t - c) / k;
        return {
          prompt: `Is ${t} in the sequence $${k}n + ${c}$?`,
          answer: Number.isInteger(n)
            ? `Yes: $${k}n = ${t - c}$ gives $n = ${n}$, the ${n}th term`
            : `No: $${k}n = ${t - c}$ gives $n = ${ln(Number(n.toFixed(2)))}${Number.isInteger(n * 100) ? "" : "\\ldots"}$, not a whole number`,
        };
      },
    },
    {
      prompt: "The gap is 5 and the first term is 7. What is the nth term?",
      answer: "$5n + 2$",
      vary: (r) => {
        const [d, a] = [r.int(2, 9), r.int(1, 15)];
        return {
          prompt: `The gap is ${d} and the first term is ${a}. What is the nth term?`,
          answer: `$${expression([
            [d, "n"],
            [a - d, ""],
          ])}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A gym charges $5n + 20$ pounds for n visits. What do 12 visits cost?",
      steps: [
        { step: "Put the position in for n", result: "$5 \\times 12 + 20$" },
        { step: "Work it out: times first", result: "$60 + 20 = 80$" },
      ],
      answer: "£80",
    },
    {
      problem:
        "Matchstick squares in a row need $3n + 1$ matches for n squares. How many matches for 30 squares?",
      steps: [
        { step: "Put the position in for n", result: "$3 \\times 30 + 1$" },
        { step: "Work it out: times first", result: "$91$" },
      ],
      answer: "91 matches",
    },
  ],
  exit: [
    { prompt: "The nth term is $4n + 1$. What is the 5th term?", answer: "$21$" },
    { prompt: "The nth term is $2n + 5$. Which term is 25?", answer: "The 10th" },
    {
      prompt: "Tables in a row seat $2n + 2$ people for n tables. How many for 15 tables?",
      answer: "32",
    },
  ],
};

const oneStep: TeachPlan = {
  lesson: "y7-equations/one-step",
  preflight: [
    {
      prompt: "What number plus 4 makes 9?",
      answer: "$5$",
      reteach: "Count on from 4 to 9: 5 steps. Or take 4 from 9.",
    },
    {
      prompt: "What number times 3 makes 12?",
      answer: "$4$",
      reteach: "Use the 3 times table: $4 \\times 3 = 12$. Or $12 \\div 3$.",
    },
    {
      prompt: "What undoes × 5?",
      answer: "÷ 5",
      reteach: "$3 \\times 5 = 15$, and $15 \\div 5$ gets back to 3.",
    },
  ],
  problem: {
    title: "The mystery weight",
    context:
      "A balance has a bag of x kg and a 4 kg weight on one side, and 9 kg on the other. It balances.",
    find: "How heavy the bag is.",
    steps: [
      { step: "Write the equation", result: "$x + 4 = 9$" },
      { step: "See what's done to x", result: "+ 4" },
      { step: "Do the inverse to both sides", result: "$x = 9 - 4 = 5$" },
      { step: "Check: put x back in", result: "$5 + 4 = 9$" },
    ],
    answer: "5 kg",
  },
  nonExample: {
    text: "Simplify $x + 4 + 9$.",
    why: "No = sign, so nothing to solve: it simplifies to $x + 13$.",
  },
  hinge: {
    prompt: "Solve $4x = 28$.",
    options: [
      { text: "$x = 24$", means: "Took 4 away: used the inverse of +, not ×." },
      { text: "$x = 112$", means: "Timesed by 4 instead of dividing." },
      { text: "$x = 7$", correct: true, means: "Divide both sides by 4." },
      { text: "$x = 32$", means: "Added 4." },
    ],
  },
  faded: [
    {
      problem: "Solve $x + 8 = 15$.",
      steps: [
        { step: "See what's done to x", result: "+ 8" },
        { step: "Take 8 from both sides", result: "$x = 7$" },
      ],
      answer: "$x = 7$",
    },
    {
      problem: "Solve $6x = 42$.",
      steps: [
        { step: "See what's done to x", result: "× 6" },
        { step: "Divide both sides by 6", result: "$x = 7$" },
      ],
      answer: "$x = 7$",
    },
    {
      problem: "Solve $\\frac{x}{3} = 5$.",
      steps: [
        { step: "See what's done to x", result: "÷ 3" },
        { step: "Times both sides by 3", result: "$x = 15$" },
      ],
      answer: "$x = 15$",
    },
  ],
  youDo: {
    problem: "Solve $7x = 56$.",
    steps: [
      { step: "$7x$ means $7 \\times x$", result: "so divide to undo it" },
      { step: "Divide both sides by 7", result: "$x = 8$" },
      { step: "Check: put x back in", result: "$7 \\times 8 = 56$" },
    ],
    answer: "$x = 8$",
  },
  change: [
    {
      prompt: "Solve $x + 5 = 12$.",
      answer: "$x = 7$",
      vary: (r) => {
        const [a, x] = [r.int(2, 15), r.int(1, 20)];
        return { prompt: `Solve $x + ${a} = ${x + a}$.`, answer: `$x = ${x}$` };
      },
    },
    {
      prompt: "Solve $x - 5 = 12$.",
      changed: "Take away, not add.",
      answer: "$x = 17$",
      vary: (r) => {
        const [a, b] = [r.int(2, 15), r.int(1, 20)];
        return { prompt: `Solve $x - ${a} = ${b}$.`, answer: `$x = ${a + b}$` };
      },
    },
    {
      prompt: "Solve $5x = 12$.",
      changed: "Times, not add.",
      answer: "$x = 2.4$",
      vary: (r) => {
        const a = r.pick([2, 4, 5, 8, 10]);
        const b = r.int(a + 1, 40);
        if (b % a === 0) reject();
        return { prompt: `Solve $${a}x = ${b}$.`, answer: `$x = ${ln(b / a)}$` };
      },
    },
    {
      prompt: "Solve $\\frac{x}{5} = 12$.",
      changed: "Divide, not times.",
      answer: "$x = 60$",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 15)];
        return { prompt: `Solve $\\frac{x}{${a}} = ${b}$.`, answer: `$x = ${a * b}$` };
      },
    },
    {
      prompt: "Solve $12 = x + 5$.",
      changed: "x is on the right.",
      answer: "$x = 7$",
      vary: (r) => {
        const [a, x] = [r.int(2, 15), r.int(1, 20)];
        return { prompt: `Solve $${x + a} = x + ${a}$.`, answer: `$x = ${x}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$x + \\square = 20$ and $x = 13$. What is in the box?",
      answer: "$7$",
      vary: (r) => {
        const [x, a] = [r.int(2, 20), r.int(2, 15)];
        return {
          prompt: `$x + \\square = ${x + a}$ and $x = ${x}$. What is in the box?`,
          answer: `$${a}$`,
        };
      },
    },
    {
      prompt: "$\\square x = 36$ and $x = 4$. What is in the box?",
      answer: "$9$",
      vary: (r) => {
        const [x, a] = [r.int(2, 12), r.int(2, 12)];
        return {
          prompt: `$\\square x = ${x * a}$ and $x = ${x}$. What is in the box?`,
          answer: `$${a}$`,
        };
      },
    },
    {
      prompt: "Write an equation whose answer is $x = 6$.",
      answer: "Such as $x + 2 = 8$",
      vary: (r) => {
        const [x, c] = [r.int(-5, 20), r.int(1, 9)];
        return {
          prompt: `Write an equation whose answer is $x = ${ln(x)}$.`,
          answer: `Such as $x + ${c} = ${ln(x + c)}$`,
        };
      },
    },
    {
      prompt: "Solve $x + 3 = 1$.",
      answer: "$x = -2$",
      vary: (r) => {
        const b = r.int(0, 9);
        const a = r.int(b + 1, 15);
        return { prompt: `Solve $x + ${a} = ${b}$.`, answer: `$x = ${ln(b - a)}$` };
      },
    },
  ],
  contexts: [
    {
      problem: "Five equal bags of rice weigh 30 kg in all. How heavy is one bag?",
      steps: [
        { step: "Write the equation", result: "$5b = 30$" },
        { step: "Divide both sides by 5", result: "$b = 6$" },
      ],
      answer: "6 kg",
    },
    {
      problem: "After spending £18, Nia has £27 left. How much did she start with?",
      steps: [
        { step: "Write the equation", result: "$m - 18 = 27$" },
        { step: "Add 18 to both sides", result: "$m = 45$" },
      ],
      answer: "£45",
    },
  ],
  exit: [
    { prompt: "Solve $x + 7 = 15$.", answer: "$x = 8$" },
    { prompt: "$\\square x = 42$ and $x = 6$. What is in the box?", answer: "$7$" },
    { prompt: "4 identical books cost £24. How much is one?", answer: "£6" },
  ],
};

const twoStep: TeachPlan = {
  lesson: "y7-equations/two-step",
  preflight: [
    {
      prompt: "Solve $x + 3 = 17$.",
      answer: "$x = 14$",
      reteach: "Undo + 3 by taking 3 from both sides: $17 - 3 = 14$.",
    },
    {
      prompt: "Solve $2x = 14$.",
      answer: "$x = 7$",
      reteach: "$2x$ means $2 \\times x$: divide both sides by 2.",
    },
    {
      prompt: "What is $3 \\times 5 + 2$?",
      answer: "$17$",
      reteach: "Times first: 15, then add 2.",
    },
  ],
  problem: {
    title: "A taxi ride",
    context: "A taxi charges £3, plus £2 for each mile. Leah's ride costs £17.",
    find: "How many miles she went.",
    steps: [
      { step: "Write the equation", result: "$2m + 3 = 17$" },
      { step: "Undo the + on both sides", result: "$2m = 14$" },
      { step: "Undo the × on both sides", result: "$m = 7$" },
      { step: "Check: put m back in", result: "$2 \\times 7 + 3 = 17$" },
    ],
    answer: "7 miles",
  },
  nonExample: {
    text: "Solve $x + 3 = 10$.",
    why: "Only one thing is done to x: one step undoes it, $x = 7$.",
  },
  hinge: {
    prompt: "Solve $3x + 5 = 26$.",
    options: [
      { text: "$x = 7$", correct: true, means: "Take 5: $3x = 21$. Divide by 3." },
      { text: "$x = 3\\frac23$", means: "Divided first, then took 5: the wrong order." },
      { text: "$x = 10\\frac13$", means: "Added 5 instead of taking it away." },
      { text: "$x = 21$", means: "Stopped after one step." },
    ],
  },
  faded: [
    {
      problem: "Solve $2x + 5 = 17$.",
      steps: [
        { step: "Take 5 from both sides", result: "$2x = 12$" },
        { step: "Divide both sides by 2", result: "$x = 6$" },
      ],
      answer: "$x = 6$",
    },
    {
      problem: "Solve $4x - 3 = 25$.",
      steps: [
        { step: "Add 3 to both sides", result: "$4x = 28$" },
        { step: "Divide both sides by 4", result: "$x = 7$" },
      ],
      answer: "$x = 7$",
    },
    {
      problem: "Solve $\\frac{x}{2} + 6 = 10$.",
      steps: [
        { step: "Take 6 from both sides", result: "$\\frac{x}{2} = 4$" },
        { step: "Times both sides by 2", result: "$x = 8$" },
      ],
      answer: "$x = 8$",
    },
  ],
  youDo: {
    problem: "Solve $5x - 2 = 18$.",
    steps: [
      { step: "Add 2 to both sides", result: "$5x = 20$" },
      { step: "Divide both sides by 5", result: "$x = 4$" },
      { step: "Check: put x back in", result: "$5 \\times 4 - 2 = 18$" },
    ],
    answer: "$x = 4$",
  },
  change: [
    {
      prompt: "Solve $3x + 2 = 20$.",
      answer: "$x = 6$",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 15), r.int(1, 12)];
        return { prompt: `Solve $${a}x + ${b} = ${a * x + b}$.`, answer: `$x = ${x}$` };
      },
    },
    {
      prompt: "Solve $3x - 2 = 20$.",
      changed: "Take away instead of add.",
      answer: "$x = 7\\frac13$",
      vary: (r) => {
        const [a, b, c] = [r.int(2, 6), r.int(1, 15), r.int(5, 40)];
        if ((b + c) % a === 0) reject();
        return { prompt: `Solve $${a}x - ${b} = ${c}$.`, answer: `$x = ${mix(b + c, a)}$` };
      },
    },
    {
      prompt: "Solve $3(x + 2) = 21$.",
      changed: "Brackets: now the × comes off first.",
      answer: "$x = 5$",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(1, 12)];
        return { prompt: `Solve $${a}(x + ${b}) = ${a * (x + b)}$.`, answer: `$x = ${x}$` };
      },
    },
    {
      prompt: "Solve $20 = 3x + 2$.",
      changed: "x is on the right.",
      answer: "$x = 6$",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 15), r.int(1, 12)];
        return { prompt: `Solve $${a * x + b} = ${a}x + ${b}$.`, answer: `$x = ${x}$` };
      },
    },
    {
      prompt: "Solve $3x + 20 = 2$.",
      changed: "A negative answer.",
      answer: "$x = -6$",
      vary: (r) => {
        const [a, x] = [r.int(2, 9), r.int(1, 9)];
        const c = r.int(0, 12);
        const b = a * x + c;
        return { prompt: `Solve $${a}x + ${b} = ${c}$.`, answer: `$x = -${x}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$2x + \\square = 15$ and $x = 4$. What is in the box?",
      answer: "$7$",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 15), r.int(1, 12)];
        return {
          prompt: `$${a}x + \\square = ${a * x + b}$ and $x = ${x}$. What is in the box?`,
          answer: `$${b}$`,
        };
      },
    },
    {
      prompt: "$\\square x - 1 = 19$ and $x = 5$. What is in the box?",
      answer: "$4$",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(2, 12)];
        return {
          prompt: `$\\square x - ${b} = ${a * x - b}$ and $x = ${x}$. What is in the box?`,
          answer: `$${a}$`,
        };
      },
    },
    {
      prompt: "Write a two-step equation whose answer is $x = 3$.",
      answer: "Such as $2x + 1 = 7$",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(-3, 12)];
        return {
          prompt: `Write a two-step equation whose answer is $x = ${ln(x)}$.`,
          answer: `Such as $${a}x + ${b} = ${ln(a * x + b)}$`,
        };
      },
    },
    {
      prompt: "I think of a number, times it by 4 and add 1. I get 33. What was my number?",
      answer: "$8$",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 15), r.int(2, 15)];
        const [words, out] = r.pick([
          [`add ${b}`, a * x + b],
          [`take away ${b}`, a * x - b],
        ] as const);
        if (out < 1) reject();
        return {
          prompt: `I think of a number, times it by ${a} and ${words}. I get ${out}. What was my number?`,
          answer: `$${x}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A plumber charges a £30 call-out fee plus £20 an hour. A bill is £110. How many hours?",
      steps: [
        { step: "Write the equation", result: "$20h + 30 = 110$" },
        { step: "Take 30 from both sides", result: "$20h = 80$" },
        { step: "Divide both sides by 20", result: "$h = 4$" },
      ],
      answer: "4 hours",
    },
    {
      problem: "Three equal tickets and a £4 programme cost £31. How much is one ticket?",
      steps: [
        { step: "Write the equation", result: "$3t + 4 = 31$" },
        { step: "Take 4 from both sides", result: "$3t = 27$" },
        { step: "Divide both sides by 3", result: "$t = 9$" },
      ],
      answer: "£9",
    },
  ],
  exit: [
    { prompt: "Solve $3x + 2 = 20$.", answer: "$x = 6$" },
    { prompt: "$\\square x + 5 = 35$ and $x = 6$. What is in the box?", answer: "$5$" },
    {
      prompt: "A gym charges £10 to join and £5 a visit. Sam paid £45. How many visits?",
      answer: "7",
    },
  ],
};

export const y7EquationsPlans: TeachPlan[] = [termToTerm, positionToTerm, oneStep, twoStep];
