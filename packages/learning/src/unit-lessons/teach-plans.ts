// The teacher plans written so far, by the id of the pupil lesson each teaches. A lesson without
// one is shown screen by screen instead (teach.ts).
import { teachSlides, type TeachSlide } from "./teach.ts";
import { planSlides, type TeachPlan } from "./teach-plan.ts";
import type { UnitLesson } from "./types.ts";
import { y7PlaceValuePlans } from "./teach-y7-place-value.ts";

export const TEACH_PLANS: ReadonlyMap<string, TeachPlan> = new Map(
  [...y7PlaceValuePlans].map((p) => [p.lesson, p]),
);

/** A lesson to teach: its teacher plan, stage by stage, or else its own screens. */
export function teachLesson(lesson: UnitLesson): TeachSlide[] {
  const plan = TEACH_PLANS.get(lesson.id ?? lesson.unit);
  return plan ? planSlides(plan, lesson) : teachSlides(lesson);
}
