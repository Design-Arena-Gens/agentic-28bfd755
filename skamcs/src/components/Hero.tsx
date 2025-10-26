"use client";

import { useEffect, useState } from "react";

const statusMessages = [
  { label: "Live Missions", value: "12" },
  { label: "Critical Alerts", value: "3" },
  { label: "Analytics Coverage", value: "99.8%" },
];

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % statusMessages.length);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="top"
      className="relative mx-auto mt-12 flex max-w-6xl flex-col gap-8 px-6 pb-24 pt-8 text-slate-900 dark:text-white"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-10 top-4 h-[520px] rounded-[40px] bg-gradient-to-br from-indigo-500/20 via-sky-400/15 to-cyan-300/10 blur-3xl dark:from-indigo-500/15 dark:via-sky-500/10 dark:to-cyan-400/10" />
        <div className="absolute left-10 top-20 h-56 w-56 rounded-full bg-sky-500/20 blur-[120px]" />
        <div className="absolute right-10 top-60 h-72 w-72 rounded-full bg-indigo-500/30 blur-[160px]" />
      </div>
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 shadow-sm backdrop-blur-lg dark:border-white/10 dark:bg-white/10 dark:text-slate-200">
            Strategic Knowledge & Command Suite
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Orchestrate missions with an adaptive, AI-secured command lattice.
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            SKAMCS aggregates and reasons over every signal—classified briefs,
            operational telemetry, human expertise—and transforms them into
            executable, auditable intelligence. Align your teams around a living
            source of truth that evolves with each decision.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:scale-[1.02]"
            >
              Request Clearance Briefing
            </a>
            <a
              href="#demo"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-sky-500 hover:text-sky-500 dark:border-slate-700 dark:text-slate-100"
            >
              Launch Interactive Demo
            </a>
          </div>
          <div className="grid gap-4 rounded-3xl border border-white/40 bg-white/80 p-4 shadow-lg backdrop-blur-lg sm:grid-cols-3 dark:border-white/10 dark:bg-white/10">
            {statusMessages.map((status, idx) => (
              <div
                key={status.label}
                className={`rounded-2xl p-4 transition ${
                  activeIndex === idx
                    ? "bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-lg shadow-sky-500/20 dark:from-white/5 dark:to-white/10"
                    : "bg-white/40 text-slate-800 shadow-sm dark:bg-white/5 dark:text-slate-200"
                }`}
              >
                <p className="text-xs font-medium uppercase text-slate-500 dark:text-slate-300">
                  {status.label}
                </p>
                <p className="mt-2 text-xl font-semibold">{status.value}</p>
              </div>
            ))}
          </div>
        </div>
        <div
          id="demo"
          className="relative overflow-hidden rounded-[32px] border border-white/30 bg-white/80 shadow-2xl backdrop-blur-2xl dark:border-white/10 dark:bg-zinc-900"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/15 via-sky-400/10 to-transparent" />
          <div className="relative p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold uppercase text-slate-500 dark:text-slate-200">
                Unified Operations Console
              </span>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-500">
                Realtime Synced
              </span>
            </div>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="space-y-3 rounded-2xl bg-white/70 p-4 shadow-lg dark:bg-white/5">
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-100">
                  Mission Priorities
                </h3>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  <li className="flex items-center justify-between rounded-xl bg-slate-900/90 px-3 py-2 text-white shadow-slate-900/30 dark:bg-white/5 dark:text-white">
                    Arctic Relay
                    <span className="text-[10px] font-semibold uppercase text-sky-300">
                      Phase III
                    </span>
                  </li>
                  <li className="flex items-center justify-between rounded-xl bg-white/70 px-3 py-2 dark:bg-white/10">
                    Maritime Shield
                    <span className="text-[10px] font-semibold uppercase text-slate-400">
                      Phase II
                    </span>
                  </li>
                  <li className="flex items-center justify-between rounded-xl bg-white/70 px-3 py-2 dark:bg-white/10">
                    Aero Horizon
                    <span className="text-[10px] font-semibold uppercase text-slate-400">
                      Phase I
                    </span>
                  </li>
                </ul>
              </div>
              <div className="space-y-3 rounded-2xl bg-white/70 p-4 shadow-lg dark:bg-white/10">
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-100">
                  Signal Intelligence
                </h3>
                <div className="grid gap-2 text-xs">
                  <div className="rounded-xl bg-gradient-to-r from-indigo-500/90 to-sky-500/90 p-3 text-white shadow-lg">
                    <p className="font-semibold uppercase tracking-wide">
                      Predictive Anomaly Window
                    </p>
                    <p className="mt-1 text-[11px] text-white/80">
                      7 anomalies resolved pre-incident · 4 pending validations
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/70 p-3 text-slate-700 shadow-sm dark:bg-white/5 dark:text-slate-200">
                    <p className="font-semibold uppercase tracking-wide">
                      Collaborative Thread
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-300">
                      21 specialists aligned · 3 branches locked-in · 14
                      automations engaged
                    </p>
                  </div>
                  <div className="rounded-xl border border-dashed border-slate-300/60 p-3 text-slate-500 dark:border-white/10 dark:text-slate-300">
                    Autonomous sandbox pipeline staged for next mission cycle.
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 rounded-2xl border border-slate-200/70 bg-white/60 p-4 text-xs text-slate-600 shadow-inner backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
              <p className="font-medium uppercase text-slate-500 dark:text-slate-300">
                Lattice Insight
              </p>
              <p className="mt-2 leading-relaxed">
                Autonomous threat modeling recalibrated via field telemetry. 92%
                of decision branches resolved under 180 seconds. Strategic
                reserve aligned with forecasted demand.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
