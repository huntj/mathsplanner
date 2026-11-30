import { describe, expect, it } from "vitest";
import { course } from "./course.ts";
import { PHASES, phaseOf, phaseReady, strandIn, strandOf, strandsOf } from "./strands.ts";

describe("phases", () => {
  it("puts every year in the course in exactly one phase", () => {
    for (const s of course.sections) {
      const phases = PHASES.filter((p) =>
        p.groups.some((g) => g.years.some((y) => y.stage === s.stage)),
      );
      expect(phases, s.stage).toHaveLength(1);
    }
    expect(phaseOf("Y3")).toBe("primary");
    expect(phaseOf("GH")).toBe("secondary");
  });

  it("opens primary and secondary, with A level to come", () => {
    expect(PHASES.map((p) => [p.id, phaseReady(p)])).toEqual([
      ["primary", true],
      ["secondary", true],
      ["a-level", false],
    ]);
  });
});

describe("strands", () => {
  it("puts every unit of every year in exactly one strand, keeping the course order", () => {
    for (const section of course.sections) {
      const strands = strandsOf(section);
      const units = strands.flatMap((s) => s.section.units.map((u) => u.id));
      expect(units.toSorted(), section.stage).toEqual(section.units.map((u) => u.id).toSorted());
      for (const s of strands) {
        expect(s.section.units.length, `${section.stage} ${s.id}`).toBeGreaterThan(0);
        const order = s.section.units.map((u) => section.units.indexOf(u));
        expect(order).toEqual(order.toSorted((a, b) => a - b));
      }
    }
  });

  it("uses the six secondary strands, and the primary domains", () => {
    const y7 = course.sections.find((s) => s.stage === "Y7");
    if (!y7) throw new Error("no Year 7");
    expect(strandsOf(y7).map((s) => s.section.name)).toEqual([
      "Number",
      "Algebra",
      "Ratio, proportion and rates",
      "Geometry and measures",
      "Probability",
      "Statistics",
    ]);
    expect(strandOf("Y7", "fractions")).toBe("number");
    expect(strandOf("Y7", "measures")).toBe("geometry");
    expect(strandOf("Y4", "fractions")).toBe("fractions");
    expect(strandOf("Y4", "measures")).toBe("measures");
    expect(strandIn(y7, "calculation")).toBeUndefined();
  });

  it("leaves out a strand with no units that year", () => {
    const y8 = course.sections.find((s) => s.stage === "Y8");
    if (!y8) throw new Error("no Year 8");
    expect(strandIn(y8, "probability")).toBeUndefined();
  });
});
