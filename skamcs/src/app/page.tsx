import { AlliesSignals } from "@/components/AlliesSignals";
import { ArchitectureCanvas } from "@/components/ArchitectureCanvas";
import { ContactCta } from "@/components/ContactCta";
import { FeatureMatrix } from "@/components/FeatureMatrix";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { InsightsPanel } from "@/components/InsightsPanel";
import { Navigation } from "@/components/Navigation";
import { PlaybookTimeline } from "@/components/PlaybookTimeline";
import { PricingBands } from "@/components/PricingBands";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-slate-100/60 text-slate-900 antialiased dark:bg-zinc-950 dark:text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(99,_102,_241,_0.18),_transparent_55%)] dark:bg-[radial-gradient(circle_at_top,_rgba(129,_140,_248,_0.12),_transparent_65%)]" />
      <div className="relative flex flex-col gap-8 pb-20">
        <Navigation />
        <Hero />
        <FeatureMatrix />
        <ArchitectureCanvas />
        <PlaybookTimeline />
        <AlliesSignals />
        <PricingBands />
        <InsightsPanel />
        <ContactCta />
        <Footer />
      </div>
    </main>
  );
}
