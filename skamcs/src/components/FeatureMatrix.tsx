const features = [
  {
    title: "Mission Graph Fabric",
    description:
      "Map every asset, decision, and dependency inside an adaptive knowledge graph that updates at the speed of operations.",
    items: [
      "Dynamic threat clustering",
      "Cross-domain traceability",
      "Automated impact simulation",
    ],
  },
  {
    title: "Cognitive Automations",
    description:
      "Deploy scenario-aware agents that blend human oversight with rapid autonomous execution and policy compliance.",
    items: [
      "Human-in-the-loop approvals",
      "Guardrailed AI copilots",
      "Executable knowledge packs",
    ],
  },
  {
    title: "Unified Command Threads",
    description:
      "Fuse field telemetry, comms, and intelligence briefs into a single, permission-aware mission console.",
    items: [
      "Secure multi-org federation",
      "Realtime collaboration layers",
      "Full-lifecycle audit timeline",
    ],
  },
];

export function FeatureMatrix() {
  return (
    <section
      id="solutions"
      className="mx-auto max-w-6xl px-6 pb-24 pt-10 text-slate-900 dark:text-white"
    >
      <div className="flex flex-col gap-6">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
          Core Capabilities
        </span>
        <div className="grid gap-12 lg:grid-cols-[1.1fr,1fr] lg:items-start">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              A single lattice to ingest intelligence, orchestrate action, and
              confirm outcomes—without losing tempo.
            </h2>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
              SKAMCS eliminates fractured workflows with modular intelligence
              cells, data fusion, and secure automation rails. Every team
              interacts with the same living briefing file, enriched with AI
              reasoning that reflects your doctrine.
            </p>
          </div>
          <div className="rounded-[32px] border border-white/40 bg-white/70 p-6 shadow-xl shadow-sky-500/10 backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
            <p className="text-sm font-semibold uppercase text-slate-500 dark:text-slate-300">
              Strategic Impact Snapshot
            </p>
            <dl className="mt-4 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl bg-gradient-to-br from-indigo-500 via-sky-500 to-cyan-400 p-4 text-white shadow-lg">
                <dt className="text-xs uppercase tracking-wide text-white/70">
                  Response Acceleration
                </dt>
                <dd className="mt-2 text-2xl font-semibold">-72%</dd>
                <p className="mt-1 text-xs text-white/80">
                  Median time-to-decision across multi-domain incidents.
                </p>
              </div>
              <div className="rounded-2xl bg-white/80 p-4 text-slate-700 shadow-inner dark:bg-white/10 dark:text-slate-200">
                <dt className="text-xs uppercase tracking-wide text-slate-400 dark:text-slate-300">
                  Compliance Confidence
                </dt>
                <dd className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                  +41%
                </dd>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-300">
                  Proactive guardrails and automated reporting at every stage.
                </p>
              </div>
            </dl>
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300/70 p-4 text-xs text-slate-500 dark:border-white/15 dark:text-slate-200">
              Every automation chain ships with zero-trust policies, red-team
              audit scripts, and encrypted event replay. We designed SKAMCS to
              align with the most demanding operational theaters.
            </div>
          </div>
        </div>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="group relative overflow-hidden rounded-[28px] border border-white/30 bg-white/70 p-6 shadow-xl shadow-sky-500/5 transition-transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-sky-500/20 dark:border-white/10 dark:bg-zinc-900"
          >
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-sky-500/10 to-transparent opacity-0 transition group-hover:opacity-100" />
            <h3 className="relative text-lg font-semibold text-slate-900 dark:text-white">
              {feature.title}
            </h3>
            <p className="relative mt-3 text-sm text-slate-600 dark:text-slate-300">
              {feature.description}
            </p>
            <ul className="relative mt-5 space-y-2 text-sm text-slate-500 dark:text-slate-300">
              {feature.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 rounded-2xl bg-white/70 px-3 py-2 text-slate-700 shadow-sm dark:bg-white/5 dark:text-slate-200"
                >
                  <span className="text-sky-500">▹</span>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
