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
import { y8StandardFormPlans } from "./teach-y8-standard-form.ts";
import { y8ExpressionsPlans } from "./teach-y8-expressions.ts";
import { y8AreaPlans } from "./teach-y8-area.ts";
import { y8PercentagesPlans } from "./teach-y8-percentages.ts";
import { y8EquationsPlans } from "./teach-y8-equations.ts";
import { y8ShapesPlans } from "./teach-y8-shapes.ts";
import { y8GraphsPlans } from "./teach-y8-graphs.ts";
import { y8RatioPlans } from "./teach-y8-ratio.ts";
import { y8ConstructionsPlans } from "./teach-y8-constructions.ts";
import { y8RatesPlans } from "./teach-y8-rates.ts";
import { y8TransformationsPlans } from "./teach-y8-transformations.ts";
import { y8DataPlans } from "./teach-y8-data.ts";
import { y9IndicesPlans } from "./teach-y9-indices.ts";
import { y9SimilarityPlans } from "./teach-y9-similarity.ts";
import { y9FactorisingPlans } from "./teach-y9-factorising.ts";
import { y9StraightLinePlans } from "./teach-y9-straight-line.ts";
import { y9TrigonometryPlans } from "./teach-y9-trigonometry.ts";
import { y9SimultaneousPlans } from "./teach-y9-simultaneous.ts";
import { y9PercentagesPlans } from "./teach-y9-percentages.ts";
import { y9GraphsPlans } from "./teach-y9-graphs.ts";
import { y9ProbabilityPlans } from "./teach-y9-probability.ts";
import { gfCalculationPlans } from "./teach-gf-calculation.ts";
import { gfExpressions1Plans } from "./teach-gf-expressions-1.ts";
import { gfFormulaePlans } from "./teach-gf-formulae.ts";
import { gfStraightLinePlans } from "./teach-gf-straight-line.ts";
import { gfShapesPlans } from "./teach-gf-shapes.ts";
import { gfTransformationsPlans } from "./teach-gf-transformations.ts";
import { gfSimilarityPlans } from "./teach-gf-similarity.ts";
import { gfAnglesPlans } from "./teach-gf-angles.ts";
import { gfFactorsPlans } from "./teach-gf-factors.ts";
import { gfExpressions2Plans } from "./teach-gf-expressions-2.ts";
import { gfFdpPlans } from "./teach-gf-fdp.ts";
import { gfProbability1Plans } from "./teach-gf-probability-1.ts";
import { gfPowersPlans } from "./teach-gf-powers.ts";
import { gfEquationsPlans } from "./teach-gf-equations.ts";
import { gfAreaPlans } from "./teach-gf-area.ts";
import { gfRatio1Plans } from "./teach-gf-ratio-1.ts";
import { gfRoundingPlans } from "./teach-gf-rounding.ts";
import { gfSequencesPlans } from "./teach-gf-sequences.ts";
import { gfDataPlans } from "./teach-gf-data.ts";
import { gfRatio2Plans } from "./teach-gf-ratio-2.ts";
import { gfPercentagesPlans } from "./teach-gf-percentages.ts";
import { gfMeasuresPlans } from "./teach-gf-measures.ts";
import { gfConstructionsPlans } from "./teach-gf-constructions.ts";
import { gfSimultaneousPlans } from "./teach-gf-simultaneous.ts";
import { gfAveragesPlans } from "./teach-gf-averages.ts";
import { gfProportionPlans } from "./teach-gf-proportion.ts";
import { gfCirclesPlans } from "./teach-gf-circles.ts";
import { gfQuadraticsPlans } from "./teach-gf-quadratics.ts";
import { gfRatesPlans } from "./teach-gf-rates.ts";
import { gfTrigonometryPlans } from "./teach-gf-trigonometry.ts";
import { gfGraphsPlans } from "./teach-gf-graphs.ts";
import { gfGrowthDecayPlans } from "./teach-gf-growth-decay.ts";
import { gfProbability2Plans } from "./teach-gf-probability-2.ts";
import { gfProofPlans } from "./teach-gf-proof.ts";
import { gfVectorsPlans } from "./teach-gf-vectors.ts";
import { ghSurdsPlans } from "./teach-gh-surds.ts";
import { ghExpressionsPlans } from "./teach-gh-expressions.ts";
import { ghTransformationsPlans } from "./teach-gh-transformations.ts";
import { ghFdpPlans } from "./teach-gh-fdp.ts";
import { ghQuadraticsPlans } from "./teach-gh-quadratics.ts";
import { ghProbabilityPlans } from "./teach-gh-probability.ts";
import { ghEquationsPlans } from "./teach-gh-equations.ts";
import { ghTrigonometryPlans } from "./teach-gh-trigonometry.ts";
import { ghSequencesPlans } from "./teach-gh-sequences.ts";
import { ghProportionPlans } from "./teach-gh-proportion.ts";
import { ghDataPlans } from "./teach-gh-data.ts";
import { ghGraphsPlans } from "./teach-gh-graphs.ts";
import { ghCirclesPlans } from "./teach-gh-circles.ts";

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
  y8StandardFormPlans,
  y8ExpressionsPlans,
  y8AreaPlans,
  y8PercentagesPlans,
  y8EquationsPlans,
  y8ShapesPlans,
  y8GraphsPlans,
  y8RatioPlans,
  y8ConstructionsPlans,
  y8RatesPlans,
  y8TransformationsPlans,
  y8DataPlans,
  y9IndicesPlans,
  y9SimilarityPlans,
  y9FactorisingPlans,
  y9StraightLinePlans,
  y9TrigonometryPlans,
  y9SimultaneousPlans,
  y9PercentagesPlans,
  y9GraphsPlans,
  y9ProbabilityPlans,
  gfCalculationPlans,
  gfExpressions1Plans,
  gfFormulaePlans,
  gfStraightLinePlans,
  gfShapesPlans,
  gfTransformationsPlans,
  gfSimilarityPlans,
  gfAnglesPlans,
  gfFactorsPlans,
  gfExpressions2Plans,
  gfFdpPlans,
  gfProbability1Plans,
  gfPowersPlans,
  gfEquationsPlans,
  gfAreaPlans,
  gfRatio1Plans,
  gfRoundingPlans,
  gfSequencesPlans,
  gfDataPlans,
  gfRatio2Plans,
  gfPercentagesPlans,
  gfMeasuresPlans,
  gfConstructionsPlans,
  gfSimultaneousPlans,
  gfAveragesPlans,
  gfProportionPlans,
  gfCirclesPlans,
  gfQuadraticsPlans,
  gfRatesPlans,
  gfTrigonometryPlans,
  gfGraphsPlans,
  gfGrowthDecayPlans,
  gfProbability2Plans,
  gfProofPlans,
  gfVectorsPlans,
  ghSurdsPlans,
  ghExpressionsPlans,
  ghTransformationsPlans,
  ghFdpPlans,
  ghQuadraticsPlans,
  ghProbabilityPlans,
  ghEquationsPlans,
  ghTrigonometryPlans,
  ghSequencesPlans,
  ghProportionPlans,
  ghDataPlans,
  ghGraphsPlans,
  ghCirclesPlans,
];

export const TEACH_PLANS: ReadonlyMap<string, TeachPlan> = new Map(
  UNITS.flat().map((p) => [p.lesson, p]),
);

/** A lesson to teach: its teacher plan, stage by stage, or else its own screens. */
export function teachLesson(lesson: UnitLesson): TeachSlide[] {
  const plan = TEACH_PLANS.get(lesson.id ?? lesson.unit);
  return plan ? planSlides(plan, lesson) : teachSlides(lesson);
}
