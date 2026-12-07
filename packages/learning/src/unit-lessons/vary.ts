// Variation questions with new numbers: a teacher expands a question in a variation set and
// shows up to ten more like it. Each question that can vary has a pattern, a function from a
// seeded source of random numbers to the same question with new numbers and its answer. The
// helpers here print those numbers the way the plans do: plain text uses a real minus sign and
// spaces between thousands, and maths for KaTeX uses LaTeX.
import { createRng, frac, Reject, toLatex, type Num, type Rng } from "@mathsplanner/core";

export { expression, frac, reject, term } from "@mathsplanner/core";
import type { Picture, Words } from "./types.ts";

/** A question with new numbers, and its answer. */
export interface Copy {
  prompt: Words;
  picture?: Picture;
  answer: Words;
}

/**
 * A pattern for a question: the same question with new numbers. It may throw Reject (as
 * `r.distinct` and `reject` do) when the numbers drawn don't suit, and new ones are drawn.
 */
export type Vary = (r: Rng) => Copy;

/** The most copies a teacher can show at once. */
export const MAX_COPIES = 10;

/**
 * Up to `count` copies of a question, different from it and from each other. The same seed gives
 * the same copies, so a teacher can go back to them.
 */
export function copiesOf(
  item: { prompt: Words; picture?: Picture; vary?: Vary },
  count: number,
  seed: string,
): Copy[] {
  const { vary } = item;
  if (!vary) return [];
  // Draw plenty, then choose copies that share as few numbers as possible, so a set of ten
  // doesn't keep coming back to the same few.
  const pool: Copy[] = [];
  const seen = new Set([keyOf(item)]);
  for (let i = 0; pool.length < count * 6 && i < count * 40; i++) {
    let copy: Copy;
    try {
      copy = vary(createRng(`${seed}|${i}`));
    } catch (e) {
      if (e instanceof Reject) continue;
      throw e;
    }
    if (seen.has(keyOf(copy))) continue;
    seen.add(keyOf(copy));
    pool.push(copy);
  }
  const used = new Map<string, number>();
  const copies: Copy[] = [];
  while (copies.length < count && pool.length > 0) {
    let best = 0;
    let bestScore = Infinity;
    pool.forEach((c, i) => {
      // A number repeated within the copy counts as reused, as if from another copy.
      const seen = new Map<string, number>();
      const score = numbersOf(c).reduce((s, n) => {
        const k = (used.get(n) ?? 0) + (seen.get(n) ?? 0);
        seen.set(n, (seen.get(n) ?? 0) + 1);
        return s + k;
      }, 0);
      if (score < bestScore) [best, bestScore] = [i, score];
    });
    const [chosen] = pool.splice(best, 1);
    if (!chosen) break;
    copies.push(chosen);
    for (const n of numbersOf(chosen)) used.set(n, (used.get(n) ?? 0) + 1);
  }
  return copies;
}

/**
 * A question as it is seen: its words and its picture, so "Find x." with a new picture is new.
 * Spelling that renders the same is ignored: \frac{2}{5} is \frac25, and 10^{4} is 10^4.
 */
const keyOf = (c: { prompt: Words; picture?: Picture }) => {
  const words = c.prompt.replace(/\{([^{}\s])\}/g, "$1").replace(/\s+/g, " ");
  return c.picture ? `${words}|${JSON.stringify(c.picture)}` : words;
};

/**
 * The numbers in a question, a repeat listed again, so "5 left, 5 up" isn't chosen for using
 * fewer numbers. For a picture, those in its answer stand in.
 */
const numbersOf = (c: Copy) => {
  const text = c.picture ? `${c.prompt} ${c.answer}` : c.prompt;
  return text.match(/\d+(?:\.\d+)?/g) ?? [];
};

/** A number without floating-point dust: 0.1 + 0.2 prints as 0.3. */
const clean = (x: number) => {
  const s = String(Number(x.toFixed(10)));
  return s === "-0" ? "0" : s;
};

/** Digits of a whole part, grouped in threes from 10 000 up with `sep`. */
const grouped = (s: string, sep: string) => {
  const [whole = "", part] = s.split(".");
  const w = whole.length >= 5 ? whole.replace(/\B(?=(\d{3})+(?!\d))/g, sep) : whole;
  return part === undefined ? w : `${w}.${part}`;
};

/** A number in plain text: −5, 0.25, 58 214. */
export function tn(x: number): string {
  const s = clean(x);
  const body = grouped(s.replace(/^-/, ""), " ");
  return s.startsWith("-") ? `−${body}` : body;
}

/** A number as LaTeX, for between dollar signs: -5, 0.25, 58\,214. */
export function ln(x: number): string {
  const s = clean(x);
  const body = grouped(s.replace(/^-/, ""), "\\,");
  return s.startsWith("-") ? `-${body}` : body;
}

/** A number as LaTeX, bracketed when negative: (-3). */
export const lb = (x: number) => (x < 0 ? `(${ln(x)})` : ln(x));

/** n tenths, hundredths…: dec(503, 2) is 5.03, with no floating-point error. */
export const dec = (n: number, places: number) => Number((n / 10 ** places).toFixed(places));

/** A fraction as LaTeX in lowest terms, \frac{3}{4}; a whole number if it is one. */
export const fr = (n: Num, den: Num = 1) => toLatex(frac(n, den));

/** A fraction as a mixed number in LaTeX, 2\frac{1}{4}. */
export const mix = (n: Num, den: Num = 1) => toLatex(frac(n, den), { form: "mixed" });

/** Rounds to a number of decimal places, halves away from zero, exactly. */
export const round = (x: number, places = 0) => frac(x).round(places).toNumber();

/** Rounds to a number of significant figures, halves away from zero, exactly. */
export const sf = (x: number, figures: number) => frac(x).roundSf(figures).toNumber();

/** A number rounded and printed to exactly `places` places: 3.10. */
export const fixed = (x: number, places: number) => round(x, places).toFixed(places);

/**
 * A number near x, a number with one significant figure such as 40 or 0.5, that still rounds to
 * x to 1 significant figure: 43 or 37 for 40, 0.52 for 0.5. For 1 or 10 it only goes up.
 */
export function near(r: Rng, x: number): number {
  const step = 10 ** (Math.floor(Math.log10(Math.abs(x)) + 1e-9) - 1);
  const leading = Math.round(x / step / 10);
  const down = leading === 1 ? 1 : r.pick([1, -1]);
  return Number((x + down * r.int(1, 4) * step).toFixed(10));
}

/** The highest common factor of two whole numbers. */
export function hcfOf(a: number, c: number): number {
  let [x, y] = [Math.abs(a), Math.abs(c)];
  while (y) [x, y] = [y, x % y];
  return x;
}

/** The lowest common multiple of two whole numbers. */
export const lcmOf = (a: number, c: number) => Math.abs(a * c) / hcfOf(a, c);

/** The whole numbers from a to b, inclusive. */
export const range = (a: number, c: number) => Array.from({ length: c - a + 1 }, (_, i) => a + i);

type Tuple<T, N extends number, A extends T[] = []> = A["length"] extends N
  ? A
  : Tuple<T, N, [...A, T]>;

/** n different items, as `r.distinct` draws them, typed as n items. */
export const draw = <T, N extends number>(
  r: Rng,
  items: readonly T[],
  n: N,
  accept?: (...picked: T[]) => boolean,
) => r.distinct(items, n, accept) as Tuple<T, N>;

/** The digits 1 to 9. */
export const DIGITS = range(1, 9);

/** A whole number as a product of primes in LaTeX, with powers: 2^3 \times 3. */
export function pf(n: number): string {
  const parts: string[] = [];
  let rest = n;
  for (let p = 2; p * p <= rest; p++) {
    let k = 0;
    while (rest % p === 0) {
      rest /= p;
      k++;
    }
    if (k) parts.push(k > 1 ? `${p}^${k}` : `${p}`);
  }
  if (rest > 1) parts.push(`${rest}`);
  return parts.join(" \\times ");
}

/** The factors of a whole number, from smallest to largest. */
export const factors = (n: number) => range(1, n).filter((x) => n % x === 0);

/** Whether a whole number is prime. */
export const isPrime = (n: number) => n > 1 && factors(n).length === 2;

/** Items as a list in words: "4, 8 or 12". */
export const list = (items: readonly (string | number)[], last = "or") =>
  items.length < 2
    ? String(items[0] ?? "")
    : `${items.slice(0, -1).join(", ")} ${last} ${String(items.at(-1))}`;

/** Letters that name a triangle's corners. */
export const TRIANGLES = [
  ["A", "B", "C"],
  ["P", "Q", "R"],
  ["X", "Y", "Z"],
  ["D", "E", "F"],
  ["L", "M", "N"],
] as const;

/** Letters for algebra. */
export const VARS = ["a", "b", "c", "k", "m", "n", "p", "t", "x", "y"] as const;

/** Polygons by name, with their number of sides. */
export const SHAPES = [
  ["a triangle", 3],
  ["a quadrilateral", 4],
  ["a pentagon", 5],
  ["a hexagon", 6],
  ["a heptagon", 7],
  ["an octagon", 8],
  ["a nonagon", 9],
  ["a decagon", 10],
  ["a 12-sided shape", 12],
  ["a 20-sided shape", 20],
] as const;

/** Regular polygons by name, with their number of sides; each divides 360 exactly. */
export const REGULAR = [
  ["An equilateral triangle", 3],
  ["A square", 4],
  ["A regular pentagon", 5],
  ["A regular hexagon", 6],
  ["A regular octagon", 8],
  ["A regular nonagon", 9],
  ["A regular decagon", 10],
  ["A regular 12-sided shape", 12],
  ["A regular 18-sided shape", 18],
  ["A regular 20-sided shape", 20],
] as const;

/** "a" or "an" before a number as it is said: an 8, an 11, an 18 000, a 7. */
export function an(n: number): string {
  const s = String(Math.abs(Math.trunc(n)));
  const eleven = /^1[18]$/.test(s.slice(0, 2)) && s.length % 3 === 2;
  return s.startsWith("8") || eleven ? "an" : "a";
}

/** "A" or "An" before a number, to start a sentence. */
export const An = (n: number) => (an(n) === "an" ? "An" : "A");

/**
 * Terms added up as LaTeX, signs tidied and zero terms left out: poly([2, "x^2"], [-3, "x"],
 * [1, ""]) is 2x^2 - 3x + 1, and poly([1, "x"], [-1, ""]) is x - 1.
 */
export function poly(...terms: readonly (readonly [number, string])[]): string {
  let out = "";
  for (const [k, v] of terms) {
    if (k === 0) continue;
    const size = Math.abs(k) === 1 && v ? "" : ln(Math.abs(k));
    const sign = k < 0 ? (out ? " - " : "-") : out ? " + " : "";
    out += `${sign}${size}${v}`;
  }
  return out || "0";
}

/** 1st, 2nd, 3rd, 4th, 11th, 21st… */
export function ordinal(n: number): string {
  const teen = Math.floor(n / 10) % 10 === 1;
  const end = teen ? "th" : (["th", "st", "nd", "rd"][n % 10] ?? "th");
  return `${n}${end}`;
}

/** A point in plain text: (2, −3). */
export const pt = (x: number, y: number) => `(${tn(x)}, ${tn(y)})`;

/** An amount of money from pence: £2.80, £3 when whole, or 35p under a pound if asked. */
export function gbp(pence: number, smallInPence = false): string {
  const p = Math.round(pence);
  if (smallInPence && Math.abs(p) < 100) return `${p}p`;
  return p % 100 === 0 ? `£${tn(p / 100)}` : `£${(p / 100).toFixed(2)}`;
}

/**
 * m × 10^e in standard form as LaTeX, with m from 1 up to 10: sform(12, 3) is
 * 1.2 \times 10^{4}.
 */
export function sform(m: number, e = 0): string {
  let [a, p] = [m, e];
  while (Math.abs(a) >= 10) [a, p] = [a / 10, p + 1];
  while (a !== 0 && Math.abs(a) < 1) [a, p] = [a * 10, p - 1];
  return `${ln(Number(a.toPrecision(12)))} \\times 10^{${p}}`;
}

/** A letter to a power as LaTeX: pow("x", 1) is x, pow("x", 0) is nothing, pow("x", 5) is x^{5}. */
export const pow = (v: string, n: number) => (n === 0 ? "" : n === 1 ? v : `${v}^{${n}}`);

/** Numbers as words, for the start of a sentence: WORDS[3] is "Three". */
export const WORDS = [
  "Zero",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
] as const;

/** A multiple of π in LaTeX: \pi, 12\pi or \frac{3}{2}\pi. */
export function piOf(n: number, d = 1): string {
  const k = fr(n, d);
  return k === "1" ? "\\pi" : `${k}\\pi`;
}

/** A column vector in LaTeX. */
export const col = (a: number, b: number) => `\\begin{pmatrix} ${a} \\\\ ${b} \\end{pmatrix}`;

/**
 * p/q as a decimal in LaTeX, with dots over the first and last digits that repeat: 0.1\dot{6},
 * 0.\dot{1}4285\dot{7}, or 0.125 when it ends.
 */
export function recurring(p: number, q: number): string {
  const whole = Math.floor(p / q);
  let rem = p % q;
  const digits: number[] = [];
  const at = new Map<number, number>();
  while (rem !== 0 && !at.has(rem)) {
    at.set(rem, digits.length);
    rem *= 10;
    digits.push(Math.floor(rem / q));
    rem %= q;
  }
  if (rem === 0) return digits.length ? `${whole}.${digits.join("")}` : `${whole}`;
  const start = at.get(rem) ?? 0;
  const cycle = digits.slice(start);
  const dot = (d: number[]) => `\\dot{${d.join("")}}`;
  const dotted =
    cycle.length === 1
      ? dot(cycle)
      : `${dot(cycle.slice(0, 1))}${cycle.slice(1, -1).join("")}${dot(cycle.slice(-1))}`;
  return `${whole}.${digits.slice(0, start).join("")}${dotted}`;
}
