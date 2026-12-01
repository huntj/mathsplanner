// The printed handout for a teacher plan, on A4: the faded examples with their gaps and the You do
// question; the variation sets and the contexts; a page of exit slips, four to a page; and the
// answers. On screen it stays hidden, and Print shows it alone (teach.css).
import {
  BLANK,
  stepLine,
  type PlanExample,
  type TeachPlan,
  type UnitLesson,
} from "@mathsplanner/learning/unit-lessons";
import { PictureView, W } from "@mathsplanner/lesson-player";
import { blanksIn } from "@mathsplanner/learning/unit-lessons";

const plain = (words: string) => words.replace(/\$/g, "");

function Example({
  number,
  example,
  blanks,
}: {
  number: number;
  example: PlanExample;
  /** Steps left as gaps, from the end; every step for a question to do from scratch. */
  blanks: number;
}) {
  const given = example.steps.length - blanks;
  return (
    <li className="handout-question">
      <p className="handout-prompt">
        <span className="handout-number">{number}</span> <W text={example.problem} />
      </p>
      {example.picture && (
        <div className="handout-picture">
          <PictureView picture={example.picture} />
        </div>
      )}
      <ol className="handout-lines">
        {example.steps.map((s, i) => (
          <li key={i}>
            <W text={i < given ? stepLine(s) : s.step ? `${s.step}: ${BLANK}` : BLANK} />
          </li>
        ))}
      </ol>
    </li>
  );
}

function Items({ items, start }: { items: { prompt: string; changed?: string }[]; start: number }) {
  return (
    <ol className="handout-items">
      {items.map((q, i) => (
        <li key={i}>
          <span className="handout-number">{start + i}</span>{" "}
          {q.changed && (
            <span className="handout-changed">
              <W text={q.changed} />{" "}
            </span>
          )}
          <W text={q.prompt} />
          <span className="handout-space" />
        </li>
      ))}
    </ol>
  );
}

function ExitSlip({ plan, title }: { plan: TeachPlan; title: string }) {
  return (
    <div className="handout-slip">
      <p className="handout-slip-title">Exit ticket: {title}</p>
      <p className="handout-name">Name ____________________</p>
      <ol>
        {plan.exit.map((q, i) => (
          <li key={i}>
            <W text={q.prompt} />
            <span className="handout-space" />
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Handout({ plan, lesson }: { plan: TeachPlan; lesson: UnitLesson }) {
  const title = plain(lesson.title);
  const worked = [...plan.faded, plan.youDo];
  return (
    <div className="teach-print handout">
      <section className="handout-page">
        <h1>{title}</h1>
        {lesson.method && (
          <div className="handout-method">
            <strong>The method</strong>
            <ol>
              {lesson.method.map((m, i) => (
                <li key={i}>
                  <W text={m} />
                </li>
              ))}
            </ol>
          </div>
        )}
        <h2>We do: fill the gaps</h2>
        <ol className="handout-list">
          {plan.faded.map((e, k) => (
            <Example key={k} number={k + 1} example={e} blanks={blanksIn(k, e.steps.length)} />
          ))}
        </ol>
        <h2>You do: start to finish</h2>
        <ol className="handout-list">
          <li className="handout-question">
            <p className="handout-prompt">
              <span className="handout-number">4</span> <W text={plan.youDo.problem} />
            </p>
            {plan.youDo.picture && (
              <div className="handout-picture">
                <PictureView picture={plan.youDo.picture} />
              </div>
            )}
            <span className="handout-space handout-tall" />
          </li>
        </ol>
      </section>

      <section className="handout-page">
        <h2>One thing changes each time</h2>
        <p className="handout-tip">Before each one, say what has changed and what it will do.</p>
        <Items items={plan.change} start={1} />
        <h2>The unknown moves</h2>
        <Items items={plan.unknown} start={plan.change.length + 1} />
        <h2>In context</h2>
        <ol className="handout-list">
          {plan.contexts.map((e, k) => (
            <li key={k} className="handout-question">
              <p className="handout-prompt">
                <span className="handout-number">
                  {plan.change.length + plan.unknown.length + k + 1}
                </span>{" "}
                <W text={e.problem} />
              </p>
              <span className="handout-space handout-tall" />
            </li>
          ))}
        </ol>
      </section>

      <section className="handout-page handout-slips">
        {[0, 1, 2, 3].map((n) => (
          <ExitSlip key={n} plan={plan} title={title} />
        ))}
      </section>

      <section className="handout-page">
        <h1>Answers: {title}</h1>
        <h2>We do and You do</h2>
        <ol className="handout-answers">
          {worked.map((e, k) => (
            <li key={k}>
              <span className="handout-number">{k + 1}</span>{" "}
              {e.steps.map((s, i) => (
                <span key={i}>
                  <W text={stepLine(s)} />
                  {"; "}
                </span>
              ))}
              <strong>
                <W text={e.answer} />
              </strong>
            </li>
          ))}
        </ol>
        <h2>Variation</h2>
        <ol className="handout-answers">
          {[...plan.change, ...plan.unknown].map((q, i) => (
            <li key={i}>
              <span className="handout-number">{i + 1}</span> <W text={q.answer} />
            </li>
          ))}
        </ol>
        <h2>In context</h2>
        <ol className="handout-answers">
          {plan.contexts.map((e, k) => (
            <li key={k}>
              <span className="handout-number">
                {plan.change.length + plan.unknown.length + k + 1}
              </span>{" "}
              <W text={e.answer} />
            </li>
          ))}
        </ol>
        <h2>Exit ticket</h2>
        <ol className="handout-answers">
          {plan.exit.map((q, i) => (
            <li key={i}>
              <span className="handout-number">{i + 1}</span> <W text={q.answer} />
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
