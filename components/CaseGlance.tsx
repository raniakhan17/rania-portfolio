type CaseGlanceProps = {
  problem?: string;
  outcomes?: string[];
};

export function CaseGlance({ problem, outcomes }: CaseGlanceProps) {
  const hasOutcomes = Boolean(outcomes && outcomes.length > 0);
  if (!problem && !hasOutcomes) return null;
  return (
    <dl className="case-glance">
      {problem ? (
        <div>
          <dt>The problem</dt>
          <dd>{problem}</dd>
        </div>
      ) : null}
      {hasOutcomes ? (
        <div>
          <dt>Outcome</dt>
          <dd>
            <ul>
              {outcomes!.map((outcome) => <li key={outcome}>{outcome}</li>)}
            </ul>
          </dd>
        </div>
      ) : null}
    </dl>
  );
}
