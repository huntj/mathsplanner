// Shared pieces for position and direction: coordinates, shapes on grids and the transformations
// that move them (translations, reflections, rotations and enlargements).
import type { RichInput } from "@mathsplanner/archetypes";
import type { Rng } from "@mathsplanner/core";
import type { CartesianPolygon, CartesianSpec, Coord } from "@mathsplanner/diagrams";

/** (3, -2) as LaTeX. */
export const coord = ([x, y]: Coord) => `(${x}, ${y})`;
export const same = (a: Coord, b: Coord) => a[0] === b[0] && a[1] === b[1];
export const sameShape = (a: Coord[], b: Coord[]) =>
  a.length === b.length && a.every((p, i) => same(p, b[i] as Coord));

export const translate = (s: Coord[], dx: number, dy: number): Coord[] =>
  s.map(([x, y]) => [x + dx, y + dy]);
/** Reflect in the vertical line x = m. */
export const reflectX = (s: Coord[], m: number): Coord[] => s.map(([x, y]) => [2 * m - x, y]);
/** Reflect in the horizontal line y = m. */
export const reflectY = (s: Coord[], m: number): Coord[] => s.map(([x, y]) => [x, 2 * m - y]);
/** Rotate about (cx, cy) by quarter turns clockwise (1, 2 or 3). */
export function rotate(s: Coord[], quarters: number, [cx, cy]: Coord = [0, 0]): Coord[] {
  return s.map(([x, y]) => {
    let [u, v] = [x - cx, y - cy];
    for (let i = 0; i < ((quarters % 4) + 4) % 4; i++) [u, v] = [v, -u];
    return [cx + u, cy + v];
  });
}
export const enlarge = (s: Coord[], k: number, [cx, cy]: Coord): Coord[] =>
  s.map(([x, y]) => [cx + k * (x - cx), cy + k * (y - cy)]);

/** Words for a translation: "3 squares right and 2 squares down". */
export function moveWords(dx: number, dy: number): string {
  const part = (n: number, pos: string, neg: string) =>
    n === 0 ? "" : `${Math.abs(n)} square${Math.abs(n) === 1 ? "" : "s"} ${n > 0 ? pos : neg}`;
  return [part(dx, "right", "left"), part(dy, "up", "down")].filter(Boolean).join(" and ");
}

/** Small shapes with whole-number vertices, drawn from their bottom-left corner. */
export const SHAPES: Coord[][] = [
  [
    [0, 0],
    [2, 0],
    [0, 3],
  ],
  [
    [0, 0],
    [3, 0],
    [3, 1],
    [1, 1],
    [1, 2],
    [0, 2],
  ],
  [
    [0, 0],
    [2, 0],
    [3, 2],
    [0, 2],
  ],
  [
    [0, 0],
    [3, 0],
    [1, 2],
  ],
];

/** A random shape placed with its bottom-left corner at (x, y). */
export function placeShape(rng: Rng, x: number, y: number): Coord[] {
  return translate(rng.pick(SHAPES), x, y);
}

export const inRange = (s: Coord[], lo: number, hi: number) =>
  s.every(([x, y]) => x >= lo && x <= hi && y >= lo && y <= hi);

/**
 * A grid from lo to hi on both axes with shapes (optionally labelled), points and dashed mirror
 * lines. First-quadrant grids have lo = 0.
 */
export function shapesGrid(
  lo: number,
  hi: number,
  shapes: { vertices: Coord[]; label?: string; shaded?: boolean; dashed?: boolean }[],
  description: string,
  extra: Partial<CartesianSpec> = {},
): CartesianSpec {
  const polygons: CartesianPolygon[] = shapes.map((s) => ({
    vertices: s.vertices,
    ...(s.label ? { label: s.label } : {}),
    ...(s.shaded === false ? {} : { shaded: true }),
    ...(s.dashed ? { dashed: true } : {}),
  }));
  return {
    type: "cartesian",
    x: { min: lo, max: hi, step: 1 },
    y: { min: lo, max: hi, step: 1 },
    grid: true,
    polygons,
    description,
    ...extra,
  };
}

/** A filter for choice distractors: drops any equal to the right answer or to an earlier one. */
export const distinctFrom =
  (right: RichInput) =>
  <D extends { content: RichInput }>(d: D, i: number, all: D[]): boolean => {
    const key = JSON.stringify(d.content);
    return (
      key !== JSON.stringify(right) && all.findIndex((e) => JSON.stringify(e.content) === key) === i
    );
  };

/** Whether a shape stays clear of the "O" label just below and left of the origin. */
export function shapeClearOfOrigin(v: Coord[]): boolean {
  const xs = v.map((q) => q[0]);
  const ys = v.map((q) => q[1]);
  return !(
    Math.min(...xs) <= 0 &&
    Math.max(...xs) >= -1 &&
    Math.min(...ys) <= 0 &&
    Math.max(...ys) >= -1
  );
}

/** A mirror line on a coordinate grid: x = a, y = b, y = x or y = −x. */
export type GridLine = { x: number } | { y: number } | { diagonal: 1 | -1 };

const lineLabel = (l: GridLine) =>
  "x" in l ? `x = ${l.x}` : "y" in l ? `y = ${l.y}` : l.diagonal === 1 ? "y = x" : "y = -x";

/**
 * Coordinate axes around some labelled points, with an optional mirror line, centre and arrow.
 * The axes reach one square past every point given in `fit` as well, so a pupil has room for
 * the image without the grid giving it away.
 */
export function pointsGrid(
  points: { at: Coord; label?: string }[],
  description: string,
  opts: { fit?: Coord[]; line?: GridLine; centre?: Coord; arrow?: [Coord, Coord] } = {},
): CartesianSpec {
  const all: Coord[] = [
    [0, 0],
    ...points.map((p) => p.at),
    ...(opts.fit ?? []),
    ...(opts.centre ? [opts.centre] : []),
  ];
  const line = opts.line;
  if (line && "x" in line) all.push([line.x, 0]);
  if (line && "y" in line) all.push([0, line.y]);
  const xs = all.map((c) => c[0]);
  const ys = all.map((c) => c[1]);
  const x = { min: Math.min(...xs) - 1, max: Math.max(...xs) + 1, step: 1 };
  const y = { min: Math.min(...ys) - 1, max: Math.max(...ys) + 1, step: 1 };
  // Keep the squares square: no axis shorter than 6 or than half the other.
  for (const [a, b] of [
    [x, y],
    [y, x],
  ] as const) {
    const want = Math.max(6, Math.ceil((b.max - b.min) / 2));
    while (a.max - a.min < want) {
      if (a.max - a.min < want) a.max += 1;
      if (a.max - a.min < want) a.min -= 1;
    }
  }
  if (line && "diagonal" in line) {
    const lo = Math.min(x.min, y.min);
    const hi = Math.max(x.max, y.max);
    x.min = y.min = lo;
    x.max = y.max = hi;
  }
  const spec: CartesianSpec = {
    type: "cartesian",
    x,
    y,
    grid: true,
    points: points.map((p) => ({ at: p.at, ...(p.label ? { label: p.label } : {}) })),
    description,
  };
  if (opts.centre) spec.points?.push({ at: opts.centre, open: true });
  if (line && "x" in line) spec.verticals = [{ x: line.x, dashed: true, label: lineLabel(line) }];
  else if (line) {
    const y = "y" in line ? String(line.y) : line.diagonal === 1 ? "x" : "-x";
    spec.curves = [{ y, dashed: true, label: lineLabel(line) }];
  }
  if (opts.arrow)
    (spec.segments ??= []).push({ from: opts.arrow[0], to: opts.arrow[1], arrow: true });
  return spec;
}

/** Whether pointsGrid can show these points with squares big enough to count on a phone. */
export function gridFits(points: Coord[]): boolean {
  const xs = [0, ...points.map((c) => c[0])];
  const ys = [0, ...points.map((c) => c[1])];
  return Math.max(...xs) - Math.min(...xs) <= 12 && Math.max(...ys) - Math.min(...ys) <= 10;
}
