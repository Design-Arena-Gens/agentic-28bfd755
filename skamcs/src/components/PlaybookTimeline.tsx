const phases = [
  {
    title: "Reconnaissance Intake",
    detail:
      "Agents parse live feeds, transform raw signals into structured knowledge, and highlight critical anomalies.",
    metric: "Intake latency < 90s",
  },
  {
    title: "Collaborative Fusion",
    detail:
      "Cross-functional war rooms co-author synchronized plans with AI suggesting optimal resource alignment.",
    metric: "Consensus path in 11m",
  },
  {
    title: "Mission Execution",
    detail:
      "Workflow automations synchronize field teams, notify stakeholders, and enforce compliance guardrails.",
    metric: "Automations cover 78%",
  },
  {
    title: "After Action Proof",
    detail:
      "Immutable ledger captures every decision, enabling rapid playback, lessons learned, and audit-ready dossiers.",
    metric: "Reports generated in 2m",
  },
];

export function PlaybookTimeline() {
  return (
    <section
      id="playbooks"
      className="mx-auto max-w-5xl px-6 pb-24 pt-16 text-slate-900 dark:text-white"
    >
      <div className="text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500 dark:text-slate-300">
          Strategic Playbooks
        </span>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Codify institutional knowledge into rapidly deployable mission
          sequences.
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-base text-slate-600 dark:text-slate-300">
          Build playbooks that combine human expertise with supervised agents.
          Each phase captures provenance, context, and automation coverage while
          remaining fully auditable.
        </p>
      </div>
      <ol className="mt-12 space-y-6">
        {phases.map((phase, index) => (
          <li
            key={phase.title}
            className="relative overflow-hidden rounded-[28px] border border-white/40 bg-white/80 p-6 shadow-xl shadow-slate-500/10 dark:border-white/10 dark:bg-white/5"
          >
            <div className="absolute left-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-sky-500 to-cyan-400 text-sm font-semibold text-white shadow-lg">
              {index + 1}
            </div>
            <div className="pl-16">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {phase.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {phase.detail}
              </p>
              <p className="mt-4 inline-flex rounded-full border border-sky-200/60 bg-sky-50 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-sky-600 dark:border-sky-500/40 dark:bg-sky-500/10 dark:text-sky-300">
                {phase.metric}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
