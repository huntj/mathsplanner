// Growing patterns of square tiles for linear sequences: pattern n has step × n + extra tiles.
import type { Coord, GeometrySpec } from "@mathsplanner/diagrams";

/** Whether tilePatterns can draw this sequence clearly: small steps and a small extra column. */
export const patternFits = (step: number, extra: number) =>
  step >= 2 && step <= 5 && extra >= 1 && extra <= 4;

/**
 * Patterns 1 to `count` of a growing tile pattern, drawn left to right without labels, so the
 * question must say which is which. Pattern n is a column of `extra` tiles beside a block of
 * `step` rows and n columns: it has step × n + extra tiles, and each pattern adds a column.
 */
export function tilePatterns(step: number, extra: number, count = 3): GeometrySpec {
  const points: Record<string, Coord> = {};
  const polygons: GeometrySpec["polygons"] = [];
  const segments: NonNullable<GeometrySpec["segments"]> = [];
  let id = 0;
  const pt = (c: Coord) => {
    const name = `p${id++}`;
    points[name] = c;
    return name;
  };
  // A w × h block of unit tiles with its bottom-left corner at (x, 0): an outline and grid lines.
  const block = (x: number, w: number, h: number) => {
    polygons.push({
      vertices: [pt([x, 0]), pt([x + w, 0]), pt([x + w, h]), pt([x, h])],
      shaded: true,
    });
    for (let i = 1; i < w; i++) segments.push({ from: pt([x + i, 0]), to: pt([x + i, h]) });
    for (let j = 1; j < h; j++) segments.push({ from: pt([x, j]), to: pt([x + w, j]) });
  };
  let x = 0;
  for (let n = 1; n <= count; n++) {
    const width = n + 1;
    block(x, 1, extra);
    block(x + 1, n, step);
    x += width + 1.6;
  }
  return {
    type: "geometry",
    points,
    polygons,
    segments,
    description: `Patterns 1 to ${count} made of square tiles. Pattern 1 has ${step + extra} tiles, and each pattern adds a column of ${step}.`,
  };
}
