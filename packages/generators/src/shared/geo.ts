// Diagrams shared by the GCSE geometry steps: parallel lines cut by a transversal, right-angled
// triangles for Pythagoras and trigonometry, and general triangles for the sine and cosine rules.
import {
  regularPolygon,
  transversal,
  triangleASA,
  type Coord,
  type GeometrySpec,
} from "@mathsplanner/diagrams";

const rad = (d: number) => (d * Math.PI) / 180;

export type Relation = "corresponding" | "alternate" | "co-interior";

/** Parallel lines cut by a transversal: ∠BPQ is given, and its partner at Q is labelled x. */
export function parallelAngles(angle: number, relation: Relation): GeometrySpec {
  const partner = {
    corresponding: { vertex: "Q", from: "D", to: "T", value: angle, label: "x" },
    alternate: { vertex: "Q", from: "C", to: "P", value: angle, label: "x" },
    "co-interior": { vertex: "Q", from: "P", to: "D", value: 180 - angle, label: "x" },
  }[relation];
  return {
    ...transversal(angle),
    angles: [{ vertex: "P", from: "B", to: "Q", value: angle, label: `${angle}^\\circ` }, partner],
    description: `Two parallel lines cut by a transversal. One angle is ${angle}°; another, x, is marked.`,
  };
}

/**
 * A right-angled triangle, right angle at B, with the angle θ at A; labels on chosen sides.
 * AB is adjacent to θ, BC is opposite it, and CA is the hypotenuse.
 */
export function rightTriangle(
  angle: number,
  hyp: number,
  labels: { ab?: string; bc?: string; ca?: string; theta?: string },
): GeometrySpec {
  const ab = hyp * Math.cos(rad(angle));
  const bc = hyp * Math.sin(rad(angle));
  return {
    type: "geometry",
    points: { A: [0, 0], B: [ab, 0], C: [ab, bc] },
    polygons: [{ vertices: ["A", "B", "C"] }],
    segments: [
      ...(labels.ab ? [{ from: "A", to: "B", label: labels.ab }] : []),
      ...(labels.bc ? [{ from: "B", to: "C", label: labels.bc }] : []),
      ...(labels.ca ? [{ from: "C", to: "A", label: labels.ca }] : []),
    ],
    angles: [
      { vertex: "B", from: "C", to: "A", right: true },
      ...(labels.theta ? [{ vertex: "A", from: "B", to: "C", label: labels.theta }] : []),
    ],
    description: "A right-angled triangle with some sides and an angle labelled.",
  };
}

/** The right-angled triangle with legs a (along the base) and b (upright). */
export function legsTriangle(
  a: number,
  b: number,
  labels: { ab?: string; bc?: string; ca?: string; theta?: string },
): GeometrySpec {
  return rightTriangle((Math.atan2(b, a) * 180) / Math.PI, Math.hypot(a, b), labels);
}

/**
 * Triangle ABC from two angles and the side between them (A at the origin, B along the base),
 * with chosen sides and angles labelled. Angles given a label are drawn to their true size.
 */
export function triangle(
  angleA: number,
  ab: number,
  angleB: number,
  sides: { ab?: string; bc?: string; ca?: string },
  angles: { A?: string; B?: string; C?: string },
): GeometrySpec {
  const value = { A: angleA, B: angleB, C: 180 - angleA - angleB };
  const arms = { A: ["B", "C"], B: ["C", "A"], C: ["A", "B"] } as const;
  return {
    type: "geometry",
    points: triangleASA(angleA, ab, angleB),
    polygons: [{ vertices: ["A", "B", "C"] }],
    segments: [
      ...(sides.ab ? [{ from: "A", to: "B", label: sides.ab }] : []),
      ...(sides.bc ? [{ from: "B", to: "C", label: sides.bc }] : []),
      ...(sides.ca ? [{ from: "C", to: "A", label: sides.ca }] : []),
    ],
    angles: (["A", "B", "C"] as const).flatMap((v) => {
      const label = angles[v];
      return label ? [{ vertex: v, from: arms[v][0], to: arms[v][1], value: value[v], label }] : [];
    }),
    pointLabels: ["A", "B", "C"],
    description: "A triangle ABC with some sides and angles labelled.",
  };
}

const deg = (r: number) => (r * 180) / Math.PI;

/** Labels for triangle ABC's sides and angles, and the names to show at its corners. */
interface TriangleLabels {
  sides?: { ab?: string; bc?: string; ca?: string };
  angles?: { A?: string; B?: string; C?: string };
  /** Names shown at A, B and C, to draw the same shape with its corners named differently. */
  names?: { A?: string; B?: string; C?: string };
}

function named(spec: GeometrySpec, names: TriangleLabels["names"]): GeometrySpec {
  if (!names) return spec;
  const shown = Object.fromEntries(
    Object.entries(names).map(([k, v]) => [k, `\\mathrm{${v}}`]),
  ) as Record<string, string>;
  const corners = (["A", "B", "C"] as const)
    .map((k) => names[k] ?? k)
    .sort()
    .join("");
  return {
    ...spec,
    names: shown,
    description: `A triangle ${corners} with some sides and angles labelled.`,
  };
}

/** Triangle ABC from AB, AC and the angle A between them (SAS), drawn to scale. */
export function triangleSAS(
  ab: number,
  ac: number,
  angleA: number,
  labels: TriangleLabels,
): GeometrySpec {
  const C: [number, number] = [ac * Math.cos(rad(angleA)), ac * Math.sin(rad(angleA))];
  const angleB = deg(Math.atan2(C[1], ab - C[0]));
  return named(triangle(angleA, ab, angleB, labels.sides ?? {}, labels.angles ?? {}), labels.names);
}

/** Triangle ABC from its three sides (SSS), drawn to scale. */
export function triangleFromSides(
  ab: number,
  bc: number,
  ca: number,
  labels: TriangleLabels,
): GeometrySpec {
  const angleA = deg(Math.acos((ab ** 2 + ca ** 2 - bc ** 2) / (2 * ab * ca)));
  const angleB = deg(Math.acos((ab ** 2 + bc ** 2 - ca ** 2) / (2 * ab * bc)));
  return named(triangle(angleA, ab, angleB, labels.sides ?? {}, labels.angles ?? {}), labels.names);
}

/**
 * Two similar triangles side by side, ABC and DEF = k × ABC, with AB = ab, BC = bc and angle B
 * fixed. Sides are labelled as given; unlabelled ones are left plain.
 */
export function similarPair(
  ab: number,
  bc: number,
  k: number,
  labels: { ab?: string; bc?: string; de?: string; ef?: string },
): GeometrySpec {
  const turn = rad(115);
  const C: [number, number] = [ab + bc * Math.cos(turn), bc * Math.sin(turn)];
  const left = Math.min(0, k * (ab + bc * Math.cos(turn)));
  const ox = ab + 0.3 * Math.max(ab, bc) - left;
  const F: [number, number] = [ox + k * C[0], k * C[1]];
  const side = (from: string, to: string, label?: string) => (label ? [{ from, to, label }] : []);
  return {
    type: "geometry",
    points: { A: [0, 0], B: [ab, 0], C, D: [ox, 0], E: [ox + k * ab, 0], F },
    polygons: [{ vertices: ["A", "B", "C"] }, { vertices: ["D", "E", "F"] }],
    segments: [
      ...side("A", "B", labels.ab),
      ...side("B", "C", labels.bc),
      ...side("D", "E", labels.de),
      ...side("E", "F", labels.ef),
    ],
    pointLabels: true,
    description: "Two similar triangles, ABC and DEF, with some sides labelled.",
  };
}

const r3 = (v: number) => Math.round(v * 1000) / 1000;

/**
 * A polygon with these interior angles in order, each marked with its label. The first sides
 * have length 1 and the last two close the shape; if they cannot, a regular polygon is drawn
 * instead, marked not to scale.
 */
export function polygonWithAngles(angles: number[], labels: string[]): GeometrySpec {
  const n = angles.length;
  const names = Array.from({ length: n }, (_, i) => String.fromCharCode(65 + i));
  const dirs: number[] = [0];
  for (let i = 1; i < n; i++) dirs.push((dirs[i - 1] ?? 0) + 180 - (angles[i] ?? 0));
  // Sides 0 … n−3 have length 1; solve for the last two so the shape closes.
  let sx = 0;
  let sy = 0;
  for (let i = 0; i < n - 2; i++) {
    sx += Math.cos(rad(dirs[i] ?? 0));
    sy += Math.sin(rad(dirs[i] ?? 0));
  }
  const [a1, a2] = [rad(dirs[n - 2] ?? 0), rad(dirs[n - 1] ?? 0)];
  const det = Math.cos(a1) * Math.sin(a2) - Math.sin(a1) * Math.cos(a2);
  const l1 = (-sx * Math.sin(a2) + sy * Math.cos(a2)) / det;
  const l2 = (sx * Math.sin(a1) - sy * Math.cos(a1)) / det;
  const drawn = Math.abs(det) > 1e-6 && l1 > 0.5 && l1 < 2 && l2 > 0.5 && l2 < 2;
  let points: Record<string, Coord> = {};
  if (drawn) {
    let at: Coord = [0, 0];
    for (let i = 0; i < n; i++) {
      points[names[i] ?? ""] = [r3(at[0]), r3(at[1])];
      const len = i < n - 2 ? 1 : i === n - 2 ? l1 : l2;
      at = [at[0] + len * Math.cos(rad(dirs[i] ?? 0)), at[1] + len * Math.sin(rad(dirs[i] ?? 0))];
    }
  } else {
    points = regularPolygon(n).points;
  }
  return {
    type: "geometry",
    points,
    polygons: [{ vertices: names }],
    angles: names.map((v, i) => ({
      vertex: v,
      from: names[(i + 1) % n] ?? "",
      to: names[(i + n - 1) % n] ?? "",
      ...(drawn ? { value: angles[i] ?? 0 } : {}),
      label: labels[i] ?? "",
    })),
    ...(drawn ? {} : { notToScale: true }),
    description: `A polygon with ${n} sides and its angles marked.`,
  };
}

/**
 * A regular polygon with one interior angle marked x, or with its bottom side extended and the
 * exterior angle marked x. The angle is the answer, so it is never labelled with its value.
 */
export function regularMarked(n: number, mark: "interior" | "exterior", label = "x"): GeometrySpec {
  const base = regularPolygon(n);
  const { A, B } = base.points;
  if (!A || !B) return base;
  const ext = 360 / n;
  return {
    ...base,
    ...(mark === "exterior"
      ? {
          points: { ...base.points, X: [r3(B[0] + (B[0] - A[0]) * 0.8), B[1]] },
          segments: [{ from: "B", to: "X" }],
        }
      : {}),
    angles: [
      mark === "exterior"
        ? { vertex: "B", from: "X", to: "C", value: ext, label }
        : { vertex: "B", from: "C", to: "A", value: 180 - ext, label },
    ],
    description:
      mark === "exterior"
        ? `A regular polygon with ${n} sides. One side is extended and the exterior angle marked.`
        : `A regular polygon with ${n} sides and one interior angle marked.`,
  };
}
