const insights = [
  {
    title: "Hardening Joint Operations with AI-native Doctrine",
    summary:
      "How coalition teams are using SKAMCS to synchronize reconnaissance, logistics, and incident response in contested environments.",
    category: "Doctrine Deep Dive",
  },
  {
    title: "Beyond Dashboards: Building a Living Briefing File",
    summary:
      "We unpack how knowledge fabrics surpass static dashboards by embedding context, provenance, and AI-authored insights.",
    category: "Engineering Signal",
  },
  {
    title: "Designing Auditable Autonomous Agents",
    summary:
      "Principles behind our guardrail studio, from policy graphs to explainable decision traces that satisfy regulators.",
    category: "Compliance Intel",
  },
];

export function InsightsPanel() {
  return (
    <section
      id="insights"
      className="mx-auto max-w-6xl px-6 pb-24 pt-12 text-slate-900 dark:text-white"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
            Knowledge Briefings
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Intelligence reports from the teams building tomorrow&apos;s mission
            infrastructure.
          </h2>
        </div>
        <a
          href="#contact"
          className="inline-flex items-center justify-center rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-sky-400 hover:text-sky-500 dark:border-slate-700 dark:text-slate-200"
        >
          Subscribe for Dispatches
        </a>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {insights.map((item) => (
          <article
            key={item.title}
            className="group flex h-full flex-col justify-between rounded-[28px] border border-white/40 bg-white/75 p-6 shadow-xl shadow-slate-500/10 transition hover:-translate-y-1 hover:bg-white dark:border-white/10 dark:bg-white/5"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-500">
                {item.category}
              </p>
              <h3 className="mt-4 text-lg font-semibold text-slate-900 transition group-hover:text-sky-500 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                {item.summary}
              </p>
            </div>
            <span className="mt-6 inline-flex items-center text-sm font-semibold text-sky-600 transition group-hover:translate-x-1 dark:text-sky-400">
              Read briefing →
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
