import { ArrowRight, NotebookPen, PackageSearch, Receipt, WifiOff } from "lucide-react";
import LedgerMockup from "./components/LedgerMockup";
import ZigzagSection from "./components/ZigzagSection";

const features = [
  {
    icon: NotebookPen,
    title: "Utang Tracker",
    description:
      "Know exactly who owes what, without flipping through a worn notebook. Every entry is timestamped and searchable by name.",
    tone: "emerald" as const,
  },
  {
    icon: PackageSearch,
    title: "Stock Alerts",
    description:
      "Get notified when items are running low, before you run out and lose a sale.",
    tone: "slate" as const,
  },
  {
    icon: Receipt,
    title: "Daily Sales Log",
    description: "See how much you made today without doing the math by hand.",
    tone: "emerald" as const,
  },
  {
    icon: WifiOff,
    title: "Works Offline",
    description:
      "Keep logging sales even without signal — everything syncs automatically once you're back online.",
    tone: "slate" as const,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-20 border-b border-[#e9efeb] bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <span className="text-lg font-bold tracking-tight text-foreground">
            SariTally
          </span>
          <a
            href="#cta"
            className="rounded-full bg-[#059669] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#047a57] sm:px-5"
          >
            Get Started
          </a>
        </div>
      </header>

      {/* Hero — vertical, phone-dominant */}
      <section className="mx-auto max-w-2xl px-5 pt-14 pb-16 text-center sm:px-8 sm:pt-20 sm:pb-20">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#059669]">
          For Sari-Sari Store Owners
        </p>
        <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
          Run Your Sari-Sari Store Without the Notebook
        </h1>
        <p className="mx-auto mt-6 max-w-[42ch] text-lg leading-relaxed text-muted">
          Track your stock, log customer utang, and know exactly how your
          store is doing — right from your phone.
        </p>
        <div className="mt-8">
          <a
            href="#cta"
            className="inline-flex items-center gap-2 rounded-full bg-[#059669] px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-[#047a57]"
          >
            Get Started
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-14 flex justify-center sm:mt-16">
          <LedgerMockup />
        </div>
      </section>

      {/* Zig-zag alternating feature sections */}
      <section className="border-t border-[#e9efeb] bg-[#f7fdfa]">
        <div className="mx-auto max-w-5xl space-y-20 px-5 py-16 sm:space-y-24 sm:px-8 sm:py-24">
          {features.map(({ icon, title, description, tone }, i) => (
            <ZigzagSection
              key={title}
              icon={icon}
              title={title}
              description={description}
              tone={tone}
              reverse={i % 2 === 1}
            />
          ))}
        </div>
      </section>

      {/* Store Photo Band */}
      <section className="relative isolate flex min-h-90 items-center justify-center overflow-hidden sm:min-h-110">
        <img
          src="/store-photo.jpg"
          alt="A small shop counter with a warm, welcoming setup"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#0f1712]/70 via-[#0f1712]/60 to-[#059669]/70" />
        <div className="mx-auto max-w-2xl px-5 py-20 text-center sm:px-8">
          <p className="text-2xl font-bold leading-snug tracking-tight text-white sm:text-4xl">
            &ldquo;Built for how you already run your store.&rdquo;
          </p>
        </div>
      </section>

      {/* Simple closing CTA */}
      <section id="cta" className="mx-auto max-w-2xl px-5 py-20 text-center sm:px-8 sm:py-28">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Getting started takes about 2 minutes.
        </h2>
        <p className="mx-auto mt-4 max-w-[42ch] text-base leading-relaxed text-muted">
          Set up your store, add your first few items, and start logging
          sales and utang today.
        </p>
        <div className="mt-8">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full bg-[#059669] px-7 py-3.5 text-base font-medium text-white transition-colors hover:bg-[#047a57]"
          >
            Get Started
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e9efeb]">
        <div className="mx-auto max-w-6xl px-5 py-10 text-center sm:px-8">
          <p className="text-lg font-bold tracking-tight text-foreground">
            SariTally
          </p>
          <p className="mt-2 text-sm text-muted">&copy; 2026 SariTally.</p>
        </div>
      </footer>
    </div>
  );
}
