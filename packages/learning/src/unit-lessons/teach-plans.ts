// The teacher plans written so far, by the id of the pupil lesson each teaches. A lesson without
// one is shown screen by screen instead (teach.ts).
import { teachSlides, type TeachSlide } from "./teach.ts";
import { planSlides, type TeachPlan } from "./teach-plan.ts";
import type { UnitLesson } from "./types.ts";
import { y7AnglesPlans } from "./teach-y7-angles.ts";
import { y7AreaPlans } from "./teach-y7-area.ts";
import { y7AveragesPlans } from "./teach-y7-averages.ts";
import { y7CalculatingPlans } from "./teach-y7-calculating.ts";
import { y7EquationsPlans } from "./teach-y7-equations.ts";
import { y7FactorsPlans } from "./teach-y7-factors.ts";
import { y7FdpPlans } from "./teach-y7-fdp.ts";
import { y7LinesPlans } from "./teach-y7-lines.ts";
import { y7MeasuresPlans } from "./teach-y7-measures.ts";
import { y7NotationPlans } from "./teach-y7-notation.ts";
import { y7OrderOfOperationsPlans } from "./teach-y7-order-of-operations.ts";
import { y7PlaceValuePlans } from "./teach-y7-place-value.ts";
import { y7PowersPlans } from "./teach-y7-powers.ts";
import { y7ProbabilityPlans } from "./teach-y7-probability.ts";
import { y7RatioPlans } from "./teach-y7-ratio.ts";
import { y7RoundingPlans } from "./teach-y7-rounding.ts";
import { y7SimplifyingPlans } from "./teach-y7-simplifying.ts";

/** Each unit's plans, in course order within its strand. */
const UNITS: readonly TeachPlan[][] = [
  y7PlaceValuePlans,
  y7CalculatingPlans,
  y7OrderOfOperationsPlans,
  y7FactorsPlans,
  y7FdpPlans,
  y7PowersPlans,
  y7RoundingPlans,
  y7NotationPlans,
  y7SimplifyingPlans,
  y7EquationsPlans,
  y7LinesPlans,
  y7AnglesPlans,
  y7MeasuresPlans,
  y7AreaPlans,
  y7RatioPlans,
  y7AveragesPlans,
  y7ProbabilityPlans,
];

export const TEACH_PLANS: ReadonlyMap<string, TeachPlan> = new Map(
  UNITS.flat().map((p) => [p.lesson, p]),
);

/** A lesson to teach: its teacher plan, stage by stage, or else its own screens. */
export function teachLesson(lesson: UnitLesson): TeachSlide[] {
  const plan = TEACH_PLANS.get(lesson.id ?? lesson.unit);
  return plan ? planSlides(plan, lesson) : teachSlides(lesson);
}
