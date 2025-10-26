export function ContactCta() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-5xl overflow-hidden rounded-[36px] border border-white/40 bg-gradient-to-br from-indigo-600 via-sky-500 to-cyan-400 px-8 py-16 text-white shadow-2xl shadow-indigo-500/30"
    >
      <div className="grid gap-10 md:grid-cols-[1.2fr,1fr] md:items-center">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Request mission clearance to deploy SKAMCS within your command
            stack.
          </h2>
          <p className="mt-4 text-base text-white/80">
            We partner with organizations requiring uncompromising security,
            explainability, and collaboration. Our team will assemble a tailored
            pilot cell aligned to your operational theater.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-white/80">
            <li className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-base font-semibold">
                1
              </span>
              Rapid readiness assessment and doctrine mapping
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-base font-semibold">
                2
              </span>
              Secure deployment in an isolated mission enclave
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-base font-semibold">
                3
              </span>
              Joint after-action review and scale-up roadmap
            </li>
          </ul>
        </div>
        <form className="space-y-4 rounded-3xl bg-white/10 p-6 shadow-xl backdrop-blur">
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Mission Lead
            </label>
            <input
              className="mt-2 w-full rounded-2xl border border-white/30 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
              placeholder="Full name"
              type="text"
              name="name"
              autoComplete="name"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Secure Contact Channel
            </label>
            <input
              className="mt-2 w-full rounded-2xl border border-white/30 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
              placeholder="Email or signal address"
              type="email"
              name="email"
              autoComplete="email"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Mission Scope
            </label>
            <textarea
              className="mt-2 w-full rounded-2xl border border-white/30 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
              placeholder="Describe your operational priorities..."
              rows={4}
              name="message"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-white/90 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white"
          >
            Submit Clearance Request
          </button>
        </form>
      </div>
    </section>
  );
}
