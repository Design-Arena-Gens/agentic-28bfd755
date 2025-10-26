const allies = [
  {
    name: "Vanguard Response Group",
    quote:
      "SKAMCS turned fragmented mission threads into a synchronized command fabric. We compress weeks of prep into hours.",
    role: "Chief Operations Officer",
  },
  {
    name: "Orbital Recon Initiative",
    quote:
      "The automation guardrails let us deploy AI agents across contested airspace with uncompromised accountability.",
    role: "Director of Space Systems",
  },
  {
    name: "Northern Shield Alliance",
    quote:
      "With SKAMCS, cross-border partners align instantly around a living briefing file backed by immutable audit logs.",
    role: "Joint Task Force Lead",
  },
];

export function AlliesSignals() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-24 pt-12 text-slate-900 dark:text-white">
      <div className="rounded-[36px] border border-white/40 bg-white/80 p-10 shadow-2xl shadow-slate-700/10 dark:border-white/10 dark:bg-white/5">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-300">
              Allied Signals
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Proven across joint operations where trust, tempo, and clarity are
              non-negotiable.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-600 dark:text-slate-300">
            Names anonymized under operational agreements. References available
            through secure exchange.
          </p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {allies.map((ally) => (
            <blockquote
              key={ally.name}
              className="flex h-full flex-col justify-between rounded-[28px] border border-white/40 bg-white p-6 text-sm shadow-xl shadow-slate-500/10 dark:border-white/10 dark:bg-white/5"
            >
              <p className="text-slate-600 dark:text-slate-300">“{ally.quote}”</p>
              <footer className="mt-6">
                <p className="font-semibold text-slate-900 dark:text-white">
                  {ally.name}
                </p>
                <p className="text-xs uppercase tracking-wide text-slate-400 dark:text-slate-400">
                  {ally.role}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
