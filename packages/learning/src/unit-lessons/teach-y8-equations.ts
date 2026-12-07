// Teacher plans for Year 8, Formulae and equations: using a formula, changing the subject,
// letters on both sides, brackets, and fractions. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, range, reject, draw, factors, poly } from "./vary.ts";

const formulae: TeachPlan = {
  lesson: "y8-equations/formulae",
  preflight: [
    {
      prompt: "Work out $3 \\times 4 + 5$.",
      answer: "$17$",
      reteach: "Multiply before adding: 12, then 17.",
    },
    {
      prompt: "If $a = 6$, what is $2a - 5$?",
      answer: "$7$",
      reteach: "$2a$ means $2 \\times 6 = 12$; take 5: 7.",
    },
    { prompt: "Work out $4^2$.", answer: "$16$", reteach: "4 squared is $4 \\times 4$." },
  ],
  problem: {
    title: "Dinner at six",
    context:
      "A turkey takes $T = 40w + 20$ minutes to cook, for w kg. Dinner is at 6 pm, with a 5 kg turkey.",
    find: "When the turkey goes in the oven.",
    steps: [
      { step: "Write the formula", result: "$T = 40w + 20$" },
      { step: "Put each number in place of its letter", result: "$T = 40 \\times 5 + 20$" },
      { step: "Work it out: × before +", result: "$T = 220$ minutes" },
      { step: "220 minutes is 3 h 40 min before 6 pm", result: "2:20 pm" },
    ],
    answer: "2:20 pm",
  },
  nonExample: {
    text: "$3x + 5 = 20$",
    why: "That's an equation to solve for one x, not a formula linking letters to put numbers into.",
  },
  hinge: {
    prompt: "$y = 3x^2$. Find y when $x = 4$.",
    options: [
      { text: "$144$", means: "Squared $3 \\times 4$: only the x is squared." },
      { text: "$24$", means: "Doubled 4 instead of squaring." },
      { text: "$48$", correct: true, means: "$4^2 = 16$, then $3 \\times 16$." },
    ],
  },
  faded: [
    {
      problem: "$v = u + at$. Find v when $u = 4$, $a = 3$, $t = 5$.",
      steps: [
        { step: "Put the numbers in", result: "$v = 4 + 3 \\times 5$" },
        { step: "Work it out", result: "$v = 19$" },
      ],
      answer: "$v = 19$",
    },
    {
      problem: "$P = 2l + 2w$. Find P when $l = 7$, $w = 3$.",
      steps: [
        { step: "Put the numbers in", result: "$P = 2 \\times 7 + 2 \\times 3$" },
        { step: "Work it out", result: "$P = 20$" },
      ],
      answer: "$P = 20$",
    },
    {
      problem: "$A = \\frac12 bh$. Find A when $b = 8$, $h = 5$.",
      steps: [
        { step: "Write the formula", result: "$A = \\frac12 bh$" },
        { step: "Put the numbers in", result: "$A = \\frac12 \\times 8 \\times 5$" },
        { step: "Work it out", result: "$A = 20$" },
      ],
      answer: "$A = 20$",
    },
  ],
  youDo: {
    problem: "$y = 2x^2 + 1$. Find y when $x = 3$.",
    steps: [
      { step: "Write the formula", result: "$y = 2x^2 + 1$" },
      { step: "Put each number in place of its letter", result: "$y = 2 \\times 3^2 + 1$" },
      { step: "Powers, then ×, then +", result: "$y = 2 \\times 9 + 1 = 19$" },
    ],
    answer: "$y = 19$",
  },
  change: [
    {
      prompt: "$v = u + at$: $u = 3$, $a = 2$, $t = 5$.",
      answer: "13",
      vary: (r) => {
        const [u, a, t] = [r.int(1, 12), r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `$v = u + at$: $u = ${u}$, $a = ${a}$, $t = ${t}$.`,
          answer: tn(u + a * t),
        };
      },
    },
    {
      prompt: "$v = u + at$: $u = 3$, $a = 2$, $t = 10$.",
      changed: "t doubles.",
      answer: "23",
      vary: (r) => {
        const [u, a, t] = [r.int(1, 12), r.int(2, 9), r.int(10, 20)];
        return {
          prompt: `$v = u + at$: $u = ${u}$, $a = ${a}$, $t = ${t}$.`,
          answer: tn(u + a * t),
        };
      },
    },
    {
      prompt: "$v = u + at$: $u = 0$, $a = 2$, $t = 5$.",
      changed: "u is 0.",
      answer: "10",
      vary: (r) => {
        const [a, t] = [r.int(2, 9), r.int(2, 12)];
        return { prompt: `$v = u + at$: $u = 0$, $a = ${a}$, $t = ${t}$.`, answer: tn(a * t) };
      },
    },
    {
      prompt: "$v = u + at$: $u = 3$, $a = -2$, $t = 5$.",
      changed: "A negative.",
      answer: "−7",
      vary: (r) => {
        const [u, a, t] = [r.int(1, 12), r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `$v = u + at$: $u = ${u}$, $a = -${a}$, $t = ${t}$.`,
          answer: tn(u - a * t),
        };
      },
    },
    {
      prompt: "$v = u + at$: $u = 3.5$, $a = 2$, $t = 0.5$.",
      changed: "Decimals.",
      answer: "4.5",
      vary: (r) => {
        const [u, a, t] = [r.int(1, 12) + 0.5, r.pick([2, 4, 6, 8]), r.pick([0.5, 1.5, 2.5])];
        return {
          prompt: `$v = u + at$: $u = ${ln(u)}$, $a = ${a}$, $t = ${ln(t)}$.`,
          answer: tn(u + a * t),
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$v = u + at$. $v = 20$, $u = 5$, $a = 3$. Find t.",
      answer: "5",
      vary: (r) => {
        const [u, a, t] = [r.int(1, 12), r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `$v = u + at$. $v = ${u + a * t}$, $u = ${u}$, $a = ${a}$. Find t.`,
          answer: `${t}`,
        };
      },
    },
    {
      prompt: "$P = 2l + 2w$. $P = 30$, $l = 9$. Find w.",
      answer: "6",
      vary: (r) => {
        const [l, w] = [r.int(3, 15), r.int(2, 12)];
        return {
          prompt: `$P = 2l + 2w$. $P = ${2 * l + 2 * w}$, $l = ${l}$. Find w.`,
          answer: `${w}`,
        };
      },
    },
    {
      prompt: "$T = 40w + 20$. A turkey takes 180 minutes. How heavy?",
      answer: "4 kg",
      vary: (r) => {
        const w = r.int(2, 12);
        return {
          prompt: `$T = 40w + 20$. A turkey takes ${40 * w + 20} minutes. How heavy?`,
          answer: `${w} kg`,
        };
      },
    },
    {
      prompt: "$y = x^2$. y is 49. What could x be?",
      answer: "7 or −7",
      vary: (r) => {
        const n = r.int(2, 15);
        return {
          prompt: `$y = x^2$. y is ${n * n}. What could x be?`,
          answer: `${n} or ${tn(-n)}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A taxi costs $C = 3 + 2m$ pounds. What do 6 miles cost?",
      steps: [
        { step: "Put the number in", result: "$C = 3 + 2 \\times 6$" },
        { step: "Work it out", result: "£15" },
      ],
      answer: "£15",
    },
    {
      problem: "°F $= 1.8C + 32$. What is 25 °C in °F?",
      steps: [
        { step: "Put the number in", result: "$1.8 \\times 25 + 32$" },
        { step: "Work it out", result: "$45 + 32 = 77$" },
      ],
      answer: "77 °F",
    },
  ],
  exit: [
    { prompt: "$P = 2l + 2w$. Find P: $l = 7$, $w = 3$.", answer: "20" },
    { prompt: "$v = u + at$. $v = 17$, $u = 2$, $t = 5$. Find a.", answer: "3" },
    { prompt: "A plumber charges $C = 30 + 25h$. What do 3 hours cost?", answer: "£105" },
  ],
};

const rearrange: TeachPlan = {
  lesson: "y8-equations/rearrange",
  preflight: [
    {
      prompt: "Solve $3x + 4 = 25$.",
      answer: "$x = 7$",
      reteach: "Undo + 4 first: $3x = 21$. Then undo × 3: 7.",
    },
    {
      prompt: "$C = 3 + 2m$. Find C when $m = 5$.",
      answer: "$13$",
      reteach: "$2 \\times 5 = 10$, then add 3.",
    },
    {
      prompt: "What undoes × 4?",
      answer: "÷ 4",
      reteach: "Inverse operations undo each other: × and ÷, + and −.",
    },
  ],
  problem: {
    title: "How far can you go?",
    context: "A taxi costs $C = 3 + 2m$ pounds for m miles. You have £19.",
    find: "A formula for m, and how far £19 goes.",
    steps: [
      { step: "See what's done to m: × 2, then + 3", result: "$C = 2m + 3$" },
      { step: "Undo the + 3 on both sides", result: "$C - 3 = 2m$" },
      { step: "Undo the × 2 on both sides", result: "$m = \\frac{C - 3}{2}$" },
      { step: "Use it for £19", result: "$m = \\frac{16}{2} = 8$" },
    ],
    answer: "$m = \\frac{C - 3}{2}$; 8 miles",
  },
  nonExample: {
    text: "$C = 3 + 2m$. Find C when $m = 8$.",
    why: "C is already the subject: just put 8 in. Rearrange only to get a different letter alone.",
  },
  hinge: {
    prompt: "Make x the subject of $y = 5x + 2$.",
    options: [
      { text: "$x = \\frac{y}{5} - 2$", means: "Divided first, without dividing the 2." },
      { text: "$x = \\frac{y - 2}{5}$", correct: true, means: "Undo + 2, then ÷ 5." },
      { text: "$x = 5y - 2$", means: "Did the operations, not their inverses." },
      { text: "$x = y - 7$", means: "Took 5 and 2 away." },
    ],
  },
  faded: [
    {
      problem: "Make t the subject of $v = u + at$.",
      steps: [
        { step: "Undo + u", result: "$v - u = at$" },
        { step: "Undo × a", result: "$t = \\frac{v - u}{a}$" },
      ],
      answer: "$t = \\frac{v - u}{a}$",
    },
    {
      problem: "Make x the subject of $y = 3x + 2$.",
      steps: [
        { step: "Undo + 2", result: "$y - 2 = 3x$" },
        { step: "Undo × 3", result: "$x = \\frac{y - 2}{3}$" },
      ],
      answer: "$x = \\frac{y - 2}{3}$",
    },
    {
      problem: "Make x the subject of $y = \\frac{x + 2}{3}$.",
      steps: [
        { step: "What's done to x: + 2, then ÷ 3", result: "in that order" },
        { step: "Undo ÷ 3", result: "$3y = x + 2$" },
        { step: "Undo + 2", result: "$x = 3y - 2$" },
      ],
      answer: "$x = 3y - 2$",
    },
  ],
  youDo: {
    problem: "Make x the subject of $y = 2x + 5$.",
    steps: [
      { step: "See what's done to x, in order", result: "× 2, then + 5" },
      { step: "Undo each step in reverse, on both sides", result: "$y - 5 = 2x$" },
      { step: "Write the letter on its own", result: "$x = \\frac{y - 5}{2}$" },
    ],
    answer: "$x = \\frac{y - 5}{2}$",
  },
  change: [
    {
      prompt: "Make x the subject of $y = x + 2$.",
      answer: "$x = y - 2$",
      vary: (r) => {
        const a = r.int(2, 12);
        return r.bool()
          ? { prompt: `Make x the subject of $y = x + ${a}$.`, answer: `$x = y - ${a}$` }
          : { prompt: `Make x the subject of $y = x - ${a}$.`, answer: `$x = y + ${a}$` };
      },
    },
    {
      prompt: "Make x the subject of $y = 3x$.",
      changed: "Times, not plus.",
      answer: "$x = \\frac{y}{3}$",
      vary: (r) => {
        const a = r.int(2, 12);
        return { prompt: `Make x the subject of $y = ${a}x$.`, answer: `$x = \\frac{y}{${a}}$` };
      },
    },
    {
      prompt: "Make x the subject of $y = 3x + 2$.",
      changed: "Both.",
      answer: "$x = \\frac{y - 2}{3}$",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(1, 12)];
        return r.bool()
          ? {
              prompt: `Make x the subject of $y = ${a}x + ${b}$.`,
              answer: `$x = \\frac{y - ${b}}{${a}}$`,
            }
          : {
              prompt: `Make x the subject of $y = ${a}x - ${b}$.`,
              answer: `$x = \\frac{y + ${b}}{${a}}$`,
            };
      },
    },
    {
      prompt: "Make x the subject of $y = 3(x + 2)$.",
      changed: "A bracket: the + comes first.",
      answer: "$x = \\frac{y}{3} - 2$",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(1, 12)];
        return {
          prompt: `Make x the subject of $y = ${a}(x + ${b})$.`,
          answer: `$x = \\frac{y}{${a}} - ${b}$`,
        };
      },
    },
    {
      prompt: "Make x the subject of $y = \\frac{x}{3} + 2$.",
      changed: "Dividing.",
      answer: "$x = 3(y - 2)$",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(1, 12)];
        return {
          prompt: `Make x the subject of $y = \\frac{x}{${a}} + ${b}$.`,
          answer: `$x = ${a}(y - ${b})$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$A = lw$. Make w the subject.",
      answer: "$w = \\frac{A}{l}$",
      vary: (r) => {
        const [s, p, q] = r.pick([
          ["A", "l", "w"],
          ["V", "I", "R"],
          ["d", "s", "t"],
          ["F", "m", "a"],
          ["P", "I", "V"],
        ] as const);
        const [keep, make] = r.bool() ? [p, q] : [q, p];
        return {
          prompt: `$${s} = ${p}${q}$. Make ${make} the subject.`,
          answer: `$${make} = \\frac{${s}}{${keep}}$`,
        };
      },
    },
    {
      prompt: "$P = 2l + 2w$. Make l the subject.",
      answer: "$l = \\frac{P - 2w}{2}$",
      vary: (r) => {
        const [a, b] = [r.int(2, 6), r.int(2, 6)];
        return r.bool()
          ? {
              prompt: `$P = ${a}l + ${b}w$. Make l the subject.`,
              answer: `$l = \\frac{P - ${b}w}{${a}}$`,
            }
          : {
              prompt: `$P = ${a}l + ${b}w$. Make w the subject.`,
              answer: `$w = \\frac{P - ${a}l}{${b}}$`,
            };
      },
    },
    { prompt: "$v = u + at$. Make u the subject.", answer: "$u = v - at$" },
    {
      prompt: "$C = 3 + 2m$ and $m = \\frac{C - 3}{2}$. Are they the same rule?",
      answer: "Yes: one rearranged",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 12), 2);
        return r.bool()
          ? {
              prompt: `$C = ${a} + ${b}m$ and $m = \\frac{C - ${a}}{${b}}$. Are they the same rule?`,
              answer: "Yes: one rearranged",
            }
          : {
              prompt: `$C = ${a} + ${b}m$ and $m = \\frac{C}{${b}} - ${a}$. Are they the same rule?`,
              answer: `No: it should be $m = \\frac{C - ${a}}{${b}}$`,
            };
      },
    },
  ],
  contexts: [
    {
      problem: "$F = 1.8C + 32$ changes °C to °F. Make C the subject, then change 68 °F.",
      steps: [
        { step: "Rearrange", result: "$C = \\frac{F - 32}{1.8}$" },
        { step: "Put in 68", result: "$\\frac{36}{1.8} = 20$" },
      ],
      answer: "$C = \\frac{F - 32}{1.8}$; 20 °C",
    },
    {
      problem: "A phone costs $C = 10m + 60$ for m months. Make m the subject. How long for £180?",
      steps: [
        { step: "Rearrange", result: "$m = \\frac{C - 60}{10}$" },
        { step: "Put in 180", result: "12" },
      ],
      answer: "12 months",
    },
  ],
  exit: [
    { prompt: "Make x the subject of $y = 4x$.", answer: "$x = \\frac{y}{4}$" },
    { prompt: "Make x the subject of $y = 2x - 7$.", answer: "$x = \\frac{y + 7}{2}$" },
    {
      prompt: "$C = 5 + 3h$ for h hours of bike hire. Make h the subject; how long for £20?",
      answer: "$h = \\frac{C - 5}{3}$; 5 hours",
    },
  ],
};

const bothSides: TeachPlan = {
  lesson: "y8-equations/both-sides",
  preflight: [
    {
      prompt: "Solve $3x + 5 = 20$.",
      answer: "$x = 5$",
      reteach: "Undo + 5: $3x = 15$. Undo × 3: 5.",
    },
    { prompt: "Simplify $7x - 4x$.", answer: "$3x$", reteach: "Like terms: 7 lots take 4 lots." },
    {
      prompt: "Which is smaller: $8x$ or $5x$?",
      answer: "$5x$",
      reteach: "Fewer x's: 5 is less than 8.",
    },
  ],
  problem: {
    title: "Which gym?",
    context: "Gym A costs £30 to join, then £5 a visit. Gym B costs £8 a visit.",
    find: "After how many visits they cost the same.",
    steps: [
      { step: "Write it as an equation", result: "$30 + 5v = 8v$" },
      { step: "Take the smaller number of v's from both sides", result: "$30 = 3v$" },
      { step: "Divide to get v on its own", result: "$v = 10$" },
    ],
    answer: "10 visits: both £80",
  },
  nonExample: {
    text: "$3x + 5 = 20$",
    why: "x is on one side only: solve it as usual. There's nothing to take from both sides.",
  },
  hinge: {
    prompt: "Solve $8x + 3 = 5x + 18$.",
    options: [
      { text: "$x = \\frac{15}{13}$", means: "Added 5x instead of taking it away." },
      { text: "$x = 5$", correct: true, means: "$3x + 3 = 18$, so $3x = 15$." },
      { text: "$x = 7$", means: "Took 3 from 18 but not from both sides properly: $3x = 21$." },
    ],
  },
  faded: [
    {
      problem: "Solve $7x - 4 = 3x + 12$.",
      steps: [
        { step: "Take 3x from both sides", result: "$4x - 4 = 12$" },
        { step: "Undo the − 4, then divide", result: "$x = 4$" },
      ],
      answer: "$x = 4$",
    },
    {
      problem: "Solve $5x + 1 = 3x + 9$.",
      steps: [
        { step: "Take 3x from both sides", result: "$2x + 1 = 9$" },
        { step: "Undo the + 1, then divide", result: "$x = 4$" },
      ],
      answer: "$x = 4$",
    },
    {
      problem: "Solve $9x - 5 = 4x + 15$.",
      steps: [
        { step: "Take 4x from both sides", result: "$5x - 5 = 15$" },
        { step: "Undo the − 5", result: "$5x = 20$" },
        { step: "Divide", result: "$x = 4$" },
      ],
      answer: "$x = 4$",
    },
  ],
  youDo: {
    problem: "Solve $6x + 4 = 2x + 20$.",
    steps: [
      { step: "Take the smaller number of x's from both sides", result: "$4x + 4 = 20$" },
      { step: "Undo the + 4 on both sides", result: "$4x = 16$" },
      { step: "Divide to get x on its own", result: "$x = 4$" },
    ],
    answer: "$x = 4$",
  },
  change: [
    {
      prompt: "Solve $4x = x + 9$.",
      answer: "$x = 3$",
      vary: (r) => {
        const [b, a] = draw(r, range(1, 9), 2, (p, q) => p < q);
        const x = r.int(2, 9);
        return {
          prompt: `Solve $${poly([a, "x"])} = ${poly([b, "x"], [(a - b) * x, ""])}$.`,
          answer: `$x = ${x}$`,
        };
      },
    },
    {
      prompt: "Solve $4x = x + 12$.",
      changed: "A bigger number.",
      answer: "$x = 4$",
      vary: (r) => {
        const [b, a] = draw(r, range(1, 9), 2, (p, q) => p < q);
        const x = r.int(2, 9);
        return {
          prompt: `Solve $${poly([a, "x"])} = ${poly([b, "x"], [(a - b) * x, ""])}$.`,
          answer: `$x = ${x}$`,
        };
      },
    },
    {
      prompt: "Solve $4x = 2x + 12$.",
      changed: "More x's on the right.",
      answer: "$x = 6$",
      vary: (r) => {
        const [b, a] = draw(r, range(2, 9), 2, (p, q) => p < q);
        const x = r.int(2, 9);
        return { prompt: `Solve $${a}x = ${b}x + ${(a - b) * x}$.`, answer: `$x = ${x}$` };
      },
    },
    {
      prompt: "Solve $4x + 2 = 2x + 12$.",
      changed: "A number on the left too.",
      answer: "$x = 5$",
      vary: (r) => {
        const [b, a] = draw(r, range(2, 9), 2, (p, q) => p < q);
        const [x, c] = [r.int(2, 9), r.int(1, 9)];
        return {
          prompt: `Solve $${a}x + ${c} = ${b}x + ${(a - b) * x + c}$.`,
          answer: `$x = ${x}$`,
        };
      },
    },
    {
      prompt: "Solve $2x + 12 = 4x$.",
      changed: "The sides swap.",
      answer: "$x = 6$",
      vary: (r) => {
        const [b, a] = draw(r, range(2, 9), 2, (p, q) => p < q);
        const x = r.int(2, 9);
        return { prompt: `Solve $${b}x + ${(a - b) * x} = ${a}x$.`, answer: `$x = ${x}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$5x + \\square  = 3x + 10$ has $x = 3$. What is □?",
      answer: "4",
      vary: (r) => {
        const [b, a] = draw(r, range(2, 9), 2, (p, q) => p < q);
        const [x, c] = [r.int(2, 6), r.int(1, 9)];
        return {
          prompt: `$${a}x + \\square  = ${b}x + ${(a - b) * x + c}$ has $x = ${x}$. What is □?`,
          answer: `${c}`,
        };
      },
    },
    {
      prompt: "Write an equation with x on both sides whose answer is 2.",
      answer: "Such as $3x + 1 = x + 5$",
      vary: (r) => {
        const n = r.int(2, 12);
        const [p, q] = [r.int(2, 5), r.int(1, 9)];
        return {
          prompt: `Write an equation with x on both sides whose answer is ${n}.`,
          answer: `Such as $${p}x + ${q} = x + ${q + (p - 1) * n}$`,
        };
      },
    },
    {
      prompt: "Does $3x + 2 = 3x + 5$ have a solution?",
      answer: "No: 2 never equals 5",
      vary: (r) => {
        const a = r.int(2, 9);
        const [b, c] = draw(r, range(1, 12), 2);
        return {
          prompt: `Does $${a}x + ${b} = ${a}x + ${c}$ have a solution?`,
          answer: `No: ${b} never equals ${c}`,
        };
      },
    },
    {
      prompt: "Gym A: £30 + £5 a visit. Gym B: £8 a visit. Which is cheaper for 15 visits?",
      answer: "Gym A (£105 v £120)",
      vary: (r) => {
        const [a, f, b] = [r.pick([20, 25, 30, 40, 50]), r.int(3, 6), r.int(7, 10)];
        const n = r.int(5, 25);
        const [costA, costB] = [a + f * n, b * n];
        if (costA === costB) reject();
        return {
          prompt: `Gym A: £${a} + £${f} a visit. Gym B: £${b} a visit. Which is cheaper for ${n} visits?`,
          answer: costA < costB ? `Gym A (£${costA} v £${costB})` : `Gym B (£${costB} v £${costA})`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "Phone plan A: £20 + 5p a minute. Plan B: 15p a minute. When are they equal?",
      steps: [
        { step: "The equation, in pence", result: "$2000 + 5m = 15m$" },
        { step: "Take 5m from both sides, then divide", result: "$2000 = 10m$, so $m = 200$" },
      ],
      answer: "200 minutes",
    },
    {
      problem:
        "Amir has £40 and saves £5 a week. Ben has £10 and saves £8 a week. When do they have the same?",
      steps: [
        { step: "The equation", result: "$40 + 5w = 10 + 8w$" },
        { step: "Take 5w, then 10, from both sides", result: "$30 = 3w$, so $w = 10$" },
      ],
      answer: "After 10 weeks",
    },
  ],
  exit: [
    { prompt: "Solve $5x + 1 = 3x + 9$.", answer: "$x = 4$" },
    { prompt: "$7x - \\square  = 4x + 6$ has $x = 3$. What is □?", answer: "3" },
    {
      prompt: "Hire A: £50 + £10 a day. Hire B: £20 a day. After how many days are they equal?",
      answer: "5 days",
    },
  ],
};

const brackets: TeachPlan = {
  lesson: "y8-equations/brackets",
  preflight: [
    {
      prompt: "Expand $3(x + 4)$.",
      answer: "$3x + 12$",
      reteach: "Multiply both terms inside by 3.",
    },
    {
      prompt: "Solve $2x - 6 = 14$.",
      answer: "$x = 10$",
      reteach: "Undo − 6: $2x = 20$. Undo × 2: 10.",
    },
    {
      prompt: "Work out $45 \\div 3$.",
      answer: "$15$",
      reteach: "How many 3s in 45? $3 \\times 15 = 45$.",
    },
  ],
  problem: {
    title: "Concert tickets",
    context: "Three friends each buy a concert ticket and a £4 programme. They pay £45 in all.",
    find: "The price of one ticket.",
    steps: [
      { step: "Write it as an equation", result: "$3(t + 4) = 45$" },
      { step: "Divide both sides by the number outside", result: "$t + 4 = 15$" },
      { step: "Undo the + 4", result: "$t = 11$" },
    ],
    answer: "£11",
  },
  nonExample: {
    text: "$3t + 4 = 45$",
    why: "No bracket: only the t is tripled. That's one programme in all, not one each.",
  },
  hinge: {
    prompt: "Solve $2(x + 5) = 18$.",
    options: [
      { text: "$x = 6.5$", means: "Expanded to $2x + 5$: the 2 multiplies the 5 too." },
      { text: "$x = 4$", correct: true, means: "$2x + 10 = 18$, or $x + 5 = 9$." },
      { text: "$x = 13$", means: "Took 5 from 18 before halving." },
    ],
  },
  faded: [
    {
      problem: "Solve $4(2x - 3) = 36$.",
      steps: [
        { step: "Expand", result: "$8x - 12 = 36$" },
        { step: "Undo, then divide", result: "$8x = 48$, so $x = 6$" },
      ],
      answer: "$x = 6$",
    },
    {
      problem: "Solve $4(x + 2) = 28$.",
      steps: [
        { step: "Divide both sides by 4", result: "$x + 2 = 7$" },
        { step: "Undo the + 2", result: "$x = 5$" },
      ],
      answer: "$x = 5$",
    },
    {
      problem: "Solve $2(3x - 1) = 22$.",
      steps: [
        { step: "Divide both sides by 2", result: "$3x - 1 = 11$" },
        { step: "Undo the − 1", result: "$3x = 12$" },
        { step: "Divide", result: "$x = 4$" },
      ],
      answer: "$x = 4$",
    },
  ],
  youDo: {
    problem: "Solve $5(x - 2) = 35$.",
    steps: [
      { step: "Divide both sides by the number outside", result: "$x - 2 = 7$" },
      { step: "Undo the − 2", result: "$x = 9$" },
      { step: "Check", result: "$5 \\times 7 = 35$ ✓" },
    ],
    answer: "$x = 9$",
  },
  change: [
    {
      prompt: "Solve $2(x + 5) = 20$.",
      answer: "$x = 5$",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(1, 9)];
        return { prompt: `Solve $${a}(x + ${b}) = ${a * (x + b)}$.`, answer: `$x = ${x}$` };
      },
    },
    {
      prompt: "Solve $2(x + 5) = 30$.",
      changed: "A bigger total.",
      answer: "$x = 10$",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(5, 15)];
        return { prompt: `Solve $${a}(x + ${b}) = ${a * (x + b)}$.`, answer: `$x = ${x}$` };
      },
    },
    {
      prompt: "Solve $5(x + 2) = 30$.",
      changed: "A different multiplier.",
      answer: "$x = 4$",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(1, 9)];
        return { prompt: `Solve $${a}(x + ${b}) = ${a * (x + b)}$.`, answer: `$x = ${x}$` };
      },
    },
    {
      prompt: "Solve $2(x + 5) = 7$.",
      changed: "A small total.",
      answer: "$x = -1.5$",
      vary: (r) => {
        const b = r.int(2, 9);
        const c = r.pick(range(1, 2 * b - 1).filter((k) => k % 2));
        return { prompt: `Solve $2(x + ${b}) = ${c}$.`, answer: `$x = ${ln(c / 2 - b)}$` };
      },
    },
    {
      prompt: "Solve $2(x + 5) = 3(x + 2)$.",
      changed: "Brackets on both sides.",
      answer: "$x = 4$",
      vary: (r) => {
        const [a, c] = draw(r, range(2, 6), 2, (p, q) => p < q);
        const [x, d] = [r.int(1, 9), r.int(1, 9)];
        const b = (c * (x + d) - a * x) / a;
        if (!Number.isInteger(b) || b < 1 || b > 12) reject();
        return { prompt: `Solve $${a}(x + ${b}) = ${c}(x + ${d})$.`, answer: `$x = ${x}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$3(x + \\square ) = 24$ has $x = 5$. What is □?",
      answer: "3",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `$${a}(x + \\square ) = ${a * (x + b)}$ has $x = ${x}$. What is □?`,
          answer: `${b}`,
        };
      },
    },
    {
      prompt: "$\\square (x + 1) = 20$ has $x = 3$. What is □?",
      answer: "5",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `$\\square (x + ${b}) = ${a * (x + b)}$ has $x = ${x}$. What is □?`,
          answer: `${a}`,
        };
      },
    },
    {
      prompt: "Write a bracket equation whose answer is 2.",
      answer: "Such as $4(x + 1) = 12$",
      vary: (r) => {
        const n = r.int(1, 12);
        const [a, b] = [r.int(2, 6), r.int(1, 9)];
        return {
          prompt: `Write a bracket equation whose answer is ${n}.`,
          answer: `Such as $${a}(x + ${b}) = ${a * (n + b)}$`,
        };
      },
    },
    {
      prompt: "Expand $5(x - 2)$.",
      answer: "$5x - 10$",
      vary: (r) => {
        const [a, b] = [r.int(2, 12), r.int(1, 12)];
        return { prompt: `Expand $${a}(x - ${b})$.`, answer: `$${a}x - ${a * b}$` };
      },
    },
  ],
  contexts: [
    {
      problem:
        "4 friends each pay for a cinema ticket and £3 of snacks: £52 in all. The ticket price?",
      steps: [
        { step: "The equation", result: "$4(t + 3) = 52$" },
        { step: "Divide, then undo", result: "$t + 3 = 13$, so $t = 10$" },
      ],
      answer: "£10",
    },
    {
      problem: "A rectangle is $(x + 3)$ cm long and 6 cm wide. Its area is 54 cm². Find x.",
      steps: [
        { step: "The equation", result: "$6(x + 3) = 54$" },
        { step: "Divide, then undo", result: "$x + 3 = 9$, so $x = 6$" },
      ],
      answer: "$x = 6$",
    },
  ],
  exit: [
    { prompt: "Solve $4(x + 2) = 28$.", answer: "$x = 5$" },
    { prompt: "$2(x + \\square ) = 18$ has $x = 6$. What is □?", answer: "3" },
    { prompt: "5 boxes each hold n pens plus 2 spares: 45 pens in all. Find n.", answer: "7" },
  ],
};

const fractions: TeachPlan = {
  lesson: "y8-equations/fractions",
  preflight: [
    {
      prompt: "What number divided by 3 gives 7?",
      answer: "$21$",
      reteach: "Undo ÷ 3 by multiplying: $7 \\times 3$.",
    },
    {
      prompt: "Solve $2(x + 1) = 16$.",
      answer: "$x = 7$",
      reteach: "Divide by 2: $x + 1 = 8$, so 7.",
    },
    {
      prompt: "Work out $14 \\times 4$.",
      answer: "$56$",
      reteach: "$10 \\times 4 = 40$, $4 \\times 4 = 16$: 56.",
    },
  ],
  problem: {
    title: "Splitting the bill",
    context: "Four friends share the bill for a meal, plus a £6 tip. Each pays £14.",
    find: "How much the meal was.",
    steps: [
      { step: "Write it as an equation", result: "$\\frac{m + 6}{4} = 14$" },
      { step: "Whole side over 4? Times both sides by 4", result: "$m + 6 = 56$" },
      { step: "Then solve as usual", result: "$m = 50$" },
    ],
    answer: "£50",
  },
  nonExample: {
    text: "$\\frac{1}{2} + \\frac{1}{4} = x$",
    why: "That's adding fractions to find x: work it out, $\\frac34$. There's no x under a line to clear.",
  },
  hinge: {
    prompt: "Solve $\\frac{x}{3} + 4 = 10$.",
    options: [
      { text: "$x = 26$", means: "Times by 3 without multiplying the 4." },
      { text: "$x = 18$", correct: true, means: "$\\frac{x}{3} = 6$, so $x = 18$." },
      { text: "$x = 2$", means: "Divided 6 by 3 instead of multiplying." },
      { text: "$x = 42$", means: "Added 4 instead of taking it away." },
    ],
  },
  faded: [
    {
      problem: "Solve $\\frac{x}{5} - 2 = 3$.",
      steps: [
        { step: "Undo the − 2", result: "$\\frac{x}{5} = 5$" },
        { step: "Times by 5", result: "$x = 25$" },
      ],
      answer: "$x = 25$",
    },
    {
      problem: "Solve $\\frac{x + 3}{2} = 8$.",
      steps: [
        { step: "Times both sides by 2", result: "$x + 3 = 16$" },
        { step: "Undo the + 3", result: "$x = 13$" },
      ],
      answer: "$x = 13$",
    },
    {
      problem: "Solve $\\frac{x}{3} - 1 = 4$.",
      steps: [
        { step: "Undo the − 1", result: "$\\frac{x}{3} = 5$" },
        { step: "Times by 3", result: "$x = 15$" },
        { step: "Check", result: "$5 - 1 = 4$ ✓" },
      ],
      answer: "$x = 15$",
    },
  ],
  youDo: {
    problem: "Solve $\\frac{x - 4}{3} = 5$.",
    steps: [
      { step: "Whole side over 3? Times both sides by 3", result: "$x - 4 = 15$" },
      { step: "Undo the − 4", result: "$x = 19$" },
      { step: "Check", result: "$\\frac{15}{3} = 5$ ✓" },
    ],
    answer: "$x = 19$",
  },
  change: [
    {
      prompt: "Solve $\\frac{x}{4} = 3$.",
      answer: "$x = 12$",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 12)];
        return { prompt: `Solve $\\frac{x}{${a}} = ${b}$.`, answer: `$x = ${a * b}$` };
      },
    },
    {
      prompt: "Solve $\\frac{x}{4} = -3$.",
      changed: "A negative.",
      answer: "$x = -12$",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 12)];
        return { prompt: `Solve $\\frac{x}{${a}} = -${b}$.`, answer: `$x = -${a * b}$` };
      },
    },
    {
      prompt: "Solve $\\frac{x}{4} = 0.5$.",
      changed: "A decimal.",
      answer: "$x = 2$",
      vary: (r) => {
        const a = r.pick([2, 4, 6, 8, 10, 12, 14, 16, 20]);
        const d = r.pick([0.5, 1.5, 2.5]);
        return { prompt: `Solve $\\frac{x}{${a}} = ${ln(d)}$.`, answer: `$x = ${ln(a * d)}$` };
      },
    },
    {
      prompt: "Solve $\\frac{x}{4} + 1 = 3$.",
      changed: "Added after the fraction.",
      answer: "$x = 8$",
      vary: (r) => {
        const [a, b, c] = [r.int(2, 9), r.int(1, 9), r.int(1, 9)];
        return { prompt: `Solve $\\frac{x}{${a}} + ${b} = ${b + c}$.`, answer: `$x = ${a * c}$` };
      },
    },
    {
      prompt: "Solve $\\frac{x + 1}{4} = 3$.",
      changed: "Added inside.",
      answer: "$x = 11$",
      vary: (r) => {
        const [a, b, c] = [r.int(2, 9), r.int(1, 9), r.int(2, 9)];
        return { prompt: `Solve $\\frac{x + ${b}}{${a}} = ${c}$.`, answer: `$x = ${a * c - b}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\frac{x}{\\square } = 6$ has $x = 30$. What is □?",
      answer: "5",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 12)];
        return {
          prompt: `$\\frac{x}{\\square } = ${b}$ has $x = ${a * b}$. What is □?`,
          answer: `${a}`,
        };
      },
    },
    {
      prompt: "$\\frac{20}{x} = 4$. Find x.",
      answer: "5",
      vary: (r) => {
        const [x, b] = [r.int(2, 9), r.int(2, 9)];
        return { prompt: `$\\frac{${x * b}}{x} = ${b}$. Find x.`, answer: `${x}` };
      },
    },
    {
      prompt: "$\\frac{x + \\square }{2} = 7$ has $x = 10$. What is □?",
      answer: "4",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 5), r.int(1, 9), r.int(1, 15)];
        if ((x + b) % a) reject();
        return {
          prompt: `$\\frac{x + \\square }{${a}} = ${(x + b) / a}$ has $x = ${x}$. What is □?`,
          answer: `${b}`,
        };
      },
    },
    {
      prompt: "Write a fraction equation whose answer is 10.",
      answer: "Such as $\\frac{x}{2} = 5$",
      vary: (r) => {
        const n = r.pick(range(4, 40).filter((k) => factors(k).length > 2));
        const d = r.pick(factors(n).filter((f) => f > 1 && f < n));
        return {
          prompt: `Write a fraction equation whose answer is ${n}.`,
          answer: `Such as $\\frac{x}{${d}} = ${n / d}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A prize is shared by 5 people after £10 is kept back. Each gets £30. How big was the prize?",
      steps: [
        { step: "The equation", result: "$\\frac{p - 10}{5} = 30$" },
        { step: "Times by 5, then undo", result: "$p - 10 = 150$, so $p = 160$" },
      ],
      answer: "£160",
    },
    {
      problem: "The mean of x and 8 is 11. Find x.",
      steps: [
        { step: "The equation", result: "$\\frac{x + 8}{2} = 11$" },
        { step: "Times by 2, then undo", result: "$x + 8 = 22$, so $x = 14$" },
      ],
      answer: "14",
    },
  ],
  exit: [
    { prompt: "Solve $\\frac{x}{6} = 4$.", answer: "$x = 24$" },
    { prompt: "$\\frac{x + 3}{\\square } = 4$ has $x = 9$. What is □?", answer: "3" },
    { prompt: "Three friends share a bill and a £3 tip. Each pays £12. The bill?", answer: "£33" },
  ],
};

export const y8EquationsPlans: TeachPlan[] = [formulae, rearrange, bothSides, brackets, fractions];
