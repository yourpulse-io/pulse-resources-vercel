import Image from "next/image";
import {
  ArrowRight,
  BellRing,
  Layers,
  SplitSquareHorizontal,
  Sparkles,
} from "lucide-react";
import Calculator from "@/components/Calculator";

const PULSEHUB_URL = "https://yourpulse.io";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Image
              src="/logo.png"
              alt="PulseHub"
              width={44}
              height={44}
              className="h-9 w-9 shrink-0 rounded-xl sm:h-11 sm:w-11"
              priority
            />
            <div className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-sm font-bold text-foreground sm:text-lg">
                Accommodation Ops Tools
              </span>
              <span className="hidden font-mono text-[10px] font-medium tracking-[0.14em] text-primary sm:block">
                POWERED BY PULSEHUB
              </span>
            </div>
          </div>
          <a
            href={PULSEHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 sm:px-4"
          >
            <span className="sm:hidden">Try Free</span>
            <span className="hidden sm:inline">Try PulseHub Free</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 pb-6 pt-12 sm:px-6 sm:pt-16">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground shadow-sm">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-amber-brand" />
              Free · No sign-up · Instant results
            </span>
            <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Calculate Your Property&apos;s True Occupancy &amp; Monthly Rent
              Potential
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
              A free instant revenue, vacancy loss, and utility split calculator
              built for HMO, hostel, co-living, and student accommodation
              operators.
            </p>
          </div>
        </section>

        {/* Calculator */}
        <section
          aria-labelledby="calculator-heading"
          className="mx-auto max-w-6xl px-4 pb-16 sm:px-6"
        >
          <h2 id="calculator-heading" className="sr-only">
            Occupancy &amp; revenue calculator
          </h2>
          <Calculator />
        </section>

        {/* Tips / SEO content */}
        <section className="border-y border-border bg-card">
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-primary">
              Operator playbook
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              3 Ways Room-Based Operators Reduce Vacancy &amp; Rent Arrears
            </h2>
            <p className="mt-3 text-muted-foreground">
              Occupancy and arrears are the two biggest levers on your monthly
              revenue. Here is where room-based operators recover the money the
              calculator above shows they are losing.
            </p>

            <div className="mt-10 space-y-10">
              <article className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <BellRing className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    1. Automate rent reminders &amp; tracking
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    Manual spreadsheets are where follow-ups go to die. A
                    payment slips a day, nobody notices for a week, and a
                    one-off late payment quietly becomes an arrears problem
                    across a dozen rooms. Automated reminders and a live
                    payment ledger mean every resident gets chased on time,
                    every time, without you remembering to do it. Purpose-built{" "}
                    <a
                      href={PULSEHUB_URL}
                      className="font-semibold text-primary underline decoration-primary/40 underline-offset-2 hover:text-primary/80"
                    >
                      accommodation management software
                    </a>{" "}
                    tracks who has paid, who is late, and who needs escalating,
                    so arrears stop leaking out of your collected revenue.
                  </p>
                </div>
              </article>

              <article className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    2. Centralize resident timelines &amp; deposits
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    Keep admissions, room changes, charges, and refundable
                    deposits in one record per resident. When a tenant moves
                    rooms, extends a stay, or requests a deposit refund, you
                    should not be reconstructing their history from three
                    spreadsheets and an inbox. A single resident timeline means
                    faster turnarounds, cleaner deposit returns, and fewer
                    disputes — all of which keep rooms filled and occupancy high.
                  </p>
                </div>
              </article>

              <article className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <SplitSquareHorizontal
                    className="h-5 w-5"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    3. Split shared utilities fairly
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    In co-living and HMO setups, shared electricity, water,
                    internet, and council costs are a constant source of
                    friction. Transparent, rule-based utility and bill
                    allocation — split per room, per head, or by occupancy
                    period — makes charges easy to explain and easy to collect.
                    When residents can see exactly how their share was
                    calculated, bills get paid faster and your operating costs
                    stay fully recovered.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Conversion banner */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="overflow-hidden rounded-3xl border border-border bg-secondary p-8 shadow-sm sm:p-12">
            <div className="mx-auto max-w-2xl text-center">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-amber-brand">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                PulseHub
              </div>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-secondary-foreground sm:text-3xl">
                Outgrowing spreadsheets?
              </h2>
              <p className="mt-3 text-base text-secondary-foreground/70 sm:text-lg">
                Manage every room, resident, rent payment, and utility bill in
                one place.
              </p>
              <a
                href={PULSEHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition hover:bg-primary/90"
              >
                Explore PulseHub (14-Day Free Trial)
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="PulseHub"
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg"
              />
              <div>
                <span className="block text-sm font-bold text-foreground">
                  Accommodation Ops Tools
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  Powered by PulseHub
                </span>
              </div>
            </div>
            <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a
                href={PULSEHUB_URL}
                className="font-medium text-muted-foreground transition hover:text-primary"
              >
                HMO Management Software
              </a>
              <a
                href={PULSEHUB_URL}
                className="font-medium text-muted-foreground transition hover:text-primary"
              >
                Student Housing &amp; Hostel Software
              </a>
              <a
                href={PULSEHUB_URL}
                className="font-medium text-muted-foreground transition hover:text-primary"
              >
                Co-Living Operations
              </a>
            </nav>
          </div>
          <p className="mt-8 border-t border-border pt-6 text-xs text-muted-foreground">
            This free calculator provides estimates for planning purposes only
            and does not constitute financial advice. ©{" "}
            {new Date().getFullYear()} Accommodation Ops Tools.
          </p>
        </div>
      </footer>
    </div>
  );
}
