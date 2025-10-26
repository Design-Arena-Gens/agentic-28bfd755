const tiers = [
  {
    name: "Recon Cell",
    price: "Custom",
    description:
      "Build a mission prototype with curated data pipelines, intel graph, and supervised automations.",
    highlights: [
      "Up to 3 mission playbooks",
      "Secure enclave deployment",
      "Joint engineering squad",
      "Compliance alignment workshop",
    ],
    badge: "Pilot",
  },
  {
    name: "Joint Command",
    price: "Custom",
    description:
      "Scale SKAMCS across cross-functional teams with high-availability fabrics and 24/7 mission support.",
    highlights: [
      "Unlimited playbooks & agents",
      "Multi-domain federation",
      "Live threat intelligence",
      "Dedicated command crew",
    ],
    badge: "Most Deployed",
  },
  {
    name: "Strategic Sovereign",
    price: "Custom",
    description:
      "Full sovereign control with air-gapped deployment, hardware attestation, and sovereign AI models.",
    highlights: [
      "On-prem or sovereign cloud",
      "Hardware security modules",
      "Custom AI model pipelines",
      "Embedded field operators",
    ],
    badge: "Sovereign",
  },
];

export function PricingBands() {
  return (
    <section
      id="pricing"
      className="mx-auto max-w-6xl px-6 pb-24 pt-12 text-slate-900 dark:text-white"
    >
      <div className="text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500 dark:text-slate-300">
          Deployment Tracks
        </span>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Choose the theatre of deployment. Every engagement is mission-driven
          and co-engineered.
        </h2>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className="flex h-full flex-col justify-between rounded-[32px] border border-white/40 bg-white/75 p-6 shadow-xl shadow-slate-600/10 transition hover:-translate-y-1 hover:shadow-2xl dark:border-white/10 dark:bg-white/5"
          >
            <div>
              <div className="mb-4 inline-flex rounded-full border border-slate-200/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:border-white/15 dark:text-slate-300">
                {tier.badge}
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                {tier.name}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {tier.description}
              </p>
              <p className="mt-6 text-3xl font-semibold text-slate-900 dark:text-white">
                {tier.price}
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
                Mission-based pricing
              </p>
            </div>
            <div className="mt-6 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {tier.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-start gap-2 rounded-2xl bg-white/80 px-3 py-2 text-left shadow-sm dark:bg-white/5"
                >
                  <span className="mt-[2px] text-sky-500">✹</span>
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center justify-center rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-sky-500 hover:text-sky-500 dark:border-slate-700 dark:text-slate-200"
            >
              Initiate Briefing
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
