"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "#solutions", label: "Solutions" },
  { href: "#architecture", label: "Architecture" },
  { href: "#playbooks", label: "Playbooks" },
  { href: "#pricing", label: "Pricing" },
  { href: "#insights", label: "Insights" },
];

function MenuIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      className="stroke-current"
    >
      <path
        d="M4 6h16M4 12h16M4 18h16"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      className="stroke-current"
    >
      <path
        d="M6 6l12 12M18 6l-12 12"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative z-30 mx-auto max-w-6xl px-6 pt-8">
      <div className="flex items-center justify-between rounded-full border border-white/15 bg-white/70 px-6 py-4 shadow-lg backdrop-blur-lg dark:border-white/10 dark:bg-zinc-900/80">
        <Link
          href="#top"
          className="flex items-center gap-3 text-lg font-semibold tracking-tight text-slate-900 drop-shadow-sm dark:text-white"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-sky-500 to-cyan-400 text-white shadow-md">
            Σ
          </span>
          <span>SKAMCS Command</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-800 md:flex dark:text-slate-200">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-zinc-950"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#demo"
            className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:border-sky-400 hover:text-sky-500 dark:border-slate-700 dark:text-slate-100 dark:hover:border-sky-500"
          >
            View Console
          </a>
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:scale-[1.02]"
          >
            Activate Access
          </a>
        </div>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-slate-300 p-2 text-slate-700 transition hover:border-sky-300 hover:text-sky-500 dark:border-slate-700 dark:text-slate-200 md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
        >
          {isOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
      {isOpen && (
        <div className="mt-4 space-y-2 rounded-3xl border border-white/15 bg-white/80 p-6 text-sm font-medium shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/95 md:hidden">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block rounded-2xl px-3 py-2 text-slate-800 transition hover:bg-slate-900/[0.04] hover:text-sky-500 dark:text-slate-100 dark:hover:bg-white/5"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="flex flex-col gap-2 pt-2">
            <a
              href="#demo"
              className="rounded-full border border-slate-300 px-4 py-2 text-center text-slate-900 transition hover:border-sky-400 hover:text-sky-500 dark:border-slate-700 dark:text-slate-100"
            >
              View Console
            </a>
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 px-4 py-2 text-center text-white shadow-lg shadow-sky-500/30 transition hover:scale-[1.02]"
              onClick={() => setIsOpen(false)}
            >
              Activate Access
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
