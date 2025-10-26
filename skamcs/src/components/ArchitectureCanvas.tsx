const layers = [
  {
    title: "Signal Intake",
    description:
      "Unify structured intel, mission chatter, sensor streams, and external data feeds.",
    nodes: ["Classified Channels", "Field Telemetry", "Partner APIs"],
  },
  {
    title: "Knowledge Lattice",
    description:
      "Normalize context with auto-tagged ontologies and adaptive mission graphs.",
    nodes: ["Doctrine Engine", "Mission Graph DB", "Risk Arbiter"],
  },
  {
    title: "Execution Layer",
    description:
      "Translate intent into orchestrated workflows with human-in-the-loop checkpoints.",
    nodes: ["Ops Playbooks", "Adaptive Agents", "Guardrail Studio"],
  },
  {
    title: "Verification Core",
    description:
      "Log events in tamper-evident ledgers and synthesize compliance reports automatically.",
    nodes: ["Audit Ledger", "Continuous Red Team", "After Action Review"],
  },
];

export function ArchitectureCanvas() {
  return (
    <section
      id="architecture"
      className="relative mx-auto max-w-6xl overflow-hidden rounded-[40px] border border-white/30 bg-gradient-to-br from-slate-50 via-white to-sky-50 px-6 py-20 shadow-2xl shadow-sky-500/20 dark:border-white/10 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,_189,_248,_0.18),_transparent_55%)] dark:bg-[radial-gradient(circle_at_top,_rgba(56,_189,_248,_0.12),_transparent_60%)]" />
      <div className="relative grid gap-12 lg:grid-cols-[1.1fr,1fr]">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
            Systems Layout
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Four-tier lattice linking mission intelligence to verifiable action.
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
            Each layer of SKAMCS is built for secure federation, policy-aware AI
            orchestration, and immutable traceability. Your teams operate inside
            a synchronized ecosystem that keeps every decision accountable.
          </p>
          <div className="mt-8 rounded-3xl border border-slate-200/70 bg-white/80 p-6 text-sm shadow-xl dark:border-white/10 dark:bg-white/5">
            <p className="font-semibold text-slate-900 dark:text-white">
              Adaptive Guardrails
            </p>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              Mission profiles trigger automated containment, legal review, and
              policy overlays. Guardrails adjust instantly as intelligence
              evolves, ensuring the right level of autonomy every time.
            </p>
          </div>
        </div>
        <div className="grid gap-6">
          {layers.map((layer, index) => (
            <div
              key={layer.title}
              className="group relative overflow-hidden rounded-[28px] border border-white/40 bg-white/75 p-6 shadow-xl shadow-slate-500/10 transition hover:-translate-y-1 hover:border-sky-300 dark:border-white/10 dark:bg-white/5"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-sky-500/10 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="relative flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {index + 1}. {layer.title}
                </h3>
                <span className="rounded-full border border-slate-200/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:border-white/10 dark:text-slate-300">
                  Layer {index + 1}
                </span>
              </div>
              <p className="relative mt-3 text-sm text-slate-600 dark:text-slate-300">
                {layer.description}
              </p>
              <div className="relative mt-4 flex flex-wrap gap-2 text-xs">
                {layer.nodes.map((node) => (
                  <span
                    key={node}
                    className="rounded-full border border-slate-200/60 bg-white/80 px-3 py-1 font-medium text-slate-600 shadow-sm dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
                  >
                    {node}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
