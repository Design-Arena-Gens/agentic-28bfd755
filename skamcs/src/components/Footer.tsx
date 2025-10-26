export function Footer() {
  return (
    <footer className="mx-auto mt-24 max-w-6xl border-t border-white/20 px-6 py-12 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-base font-semibold text-slate-800 dark:text-slate-100">
            SKAMCS Strategic Command Suite
          </p>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">
            © {new Date().getFullYear()} SKAMCS Labs. All operations monitored.
          </p>
        </div>
        <div className="flex gap-6">
          <a
            href="#solutions"
            className="transition hover:text-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-zinc-950"
          >
            Solutions
          </a>
          <a
            href="#playbooks"
            className="transition hover:text-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-zinc-950"
          >
            Playbooks
          </a>
          <a
            href="#contact"
            className="transition hover:text-sky-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-zinc-950"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
