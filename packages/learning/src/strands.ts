// Phases and strands: how a pupil finds their way into the course. A phase (primary, secondary,
// A level) holds its years; a year's units are split into the strands of maths, each with a path
// of its own. Secondary follows the six strands of the Key Stage 3 and 4 programmes of study, and
// primary the domains of Key Stage 1 and 2, which are the topic families themselves.
import type { CourseSection, Stage } from "@mathsplanner/core";
import { sectionFor } from "./course.ts";
import { familyOf, type Family } from "./families.ts";

export type Phase = "primary" | "secondary" | "a-level";

export interface PhaseYear {
  stage: Stage;
  /** The year's name within its phase, such as "Year 7" or "Higher". */
  name: string;
}

export interface PhaseInfo {
  id: Phase;
  name: string;
  /** The years it covers, in words. */
  years: string;
  /** The years in groups, each under a heading such as "Key Stage 3". */
  groups: { name: string; years: PhaseYear[] }[];
}

export const PHASES: readonly PhaseInfo[] = [
  {
    id: "primary",
    name: "Primary",
    years: "Years 1 to 6",
    groups: [
      {
        name: "Key Stage 1",
        years: [
          { stage: "Y1", name: "Year 1" },
          { stage: "Y2", name: "Year 2" },
        ],
      },
      {
        name: "Key Stage 2",
        years: [
          { stage: "Y3", name: "Year 3" },
          { stage: "Y4", name: "Year 4" },
          { stage: "Y5", name: "Year 5" },
          { stage: "Y6", name: "Year 6" },
        ],
      },
    ],
  },
  {
    id: "secondary",
    name: "Secondary",
    years: "Years 7 to 11",
    groups: [
      {
        name: "Key Stage 3",
        years: [
          { stage: "Y7", name: "Year 7" },
          { stage: "Y8", name: "Year 8" },
          { stage: "Y9", name: "Year 9" },
        ],
      },
      {
        name: "Years 10 and 11 (GCSE)",
        years: [
          { stage: "GF", name: "Foundation" },
          { stage: "GH", name: "Higher" },
        ],
      },
    ],
  },
  { id: "a-level", name: "A level", years: "Years 12 and 13", groups: [] },
];

/** The phase a year belongs to. */
export const phaseOf = (stage: Stage): Phase | undefined =>
  PHASES.find((p) => p.groups.some((g) => g.years.some((y) => y.stage === stage)))?.id;

/** A phase is ready once any of its years has a path. */
export const phaseReady = (phase: PhaseInfo) =>
  phase.groups.some((g) => g.years.some((y) => sectionFor(y.stage) !== undefined));

/** Strands are named by the topic family that leads them, which gives their colour and icon. */
export type StrandId = Family;

const SECONDARY_STRANDS: readonly [StrandId, string][] = [
  ["number", "Number"],
  ["algebra", "Algebra"],
  ["ratio", "Ratio, proportion and rates"],
  ["geometry", "Geometry and measures"],
  ["probability", "Probability"],
  ["statistics", "Statistics"],
];

const PRIMARY_STRANDS: readonly [StrandId, string][] = [
  ["number", "Number and place value"],
  ["calculation", "Calculation"],
  ["fractions", "Fractions, decimals and percentages"],
  ["measures", "Measurement"],
  ["geometry", "Geometry"],
  ["statistics", "Statistics"],
  ["ratio", "Ratio and proportion"],
  ["algebra", "Algebra"],
];

/** In secondary, calculation and fractions join Number, and measures join Geometry. */
const SECONDARY_HOME: Record<Family, StrandId> = {
  number: "number",
  calculation: "number",
  fractions: "number",
  algebra: "algebra",
  ratio: "ratio",
  measures: "geometry",
  geometry: "geometry",
  statistics: "statistics",
  probability: "probability",
};

const isPrimary = (stage: Stage) => phaseOf(stage) === "primary";

/** The strand a topic belongs to in a year. */
export const strandOf = (stage: Stage, topic: string): StrandId =>
  isPrimary(stage) ? familyOf(topic) : SECONDARY_HOME[familyOf(topic)];

export interface Strand {
  id: StrandId;
  name: string;
  /** The year cut down to this strand's units, in course order, named after the strand. */
  section: CourseSection;
}

/** A year's strands in their fixed order, leaving out any with no units that year. */
export function strandsOf(section: CourseSection): Strand[] {
  const list = isPrimary(section.stage) ? PRIMARY_STRANDS : SECONDARY_STRANDS;
  return list
    .map(([id, name]) => ({
      id,
      name,
      section: {
        ...section,
        name,
        units: section.units.filter((u) => strandOf(section.stage, u.topic) === id),
      },
    }))
    .filter((s) => s.section.units.length > 0);
}

/** One strand of a year, or undefined if the year has no such strand. */
export const strandIn = (section: CourseSection, id: string): Strand | undefined =>
  strandsOf(section).find((s) => s.id === id);
