import { createFileRoute } from "@tanstack/react-router";
import heroAsset from "@/assets/hero-car.png.asset.json";
import svcBoat from "@/assets/svc-boat.jpg";
import svcMoto from "@/assets/svc-moto.jpg";
import svcLawn from "@/assets/svc-lawn.jpg";
import svcWash from "@/assets/svc-wash.jpg";
import svcRemodel from "@/assets/svc-remodel.jpg";
import svcTires from "@/assets/svc-tires.jpg";
import ba1Before from "@/assets/ba1-before.jpg";
import ba1After from "@/assets/ba1-after.jpg";
import ba2Before from "@/assets/ba2-before.jpg";
import ba2After from "@/assets/ba2-after.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "S&M Enterprises — Mobile Auto Detailing in Atlanta" },
      { name: "description", content: "Mobile detailing for cars, bikes, boats, ATVs & semis — plus lawncare, pressure washing, painting, remodeling, and tires. Serving Atlanta from 612 Lee St SW." },
      { property: "og:title", content: "S&M Enterprises — Mobile Auto Detailing in Atlanta" },
      { property: "og:description", content: "Detailing for every ride and a full-service crew for your home — all from one Atlanta team." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main
      className="relative min-h-screen overflow-hidden bg-background text-foreground"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      {/* Decorative grain + radial wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "3px 3px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-20 h-[480px] w-[480px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, oklch(0.78 0.13 230 / 0.25), transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, oklch(0.85 0.15 85 / 0.18), transparent 70%)" }}
      />

      {/* Header */}
      <header className="relative z-20 mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 lg:px-10">
        <div className="flex items-center gap-3">
          <svg width="34" height="34" viewBox="0 0 40 40" className="text-foreground">
            <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeWidth="1" />
            <text x="20" y="26" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="18" fontWeight="600" fill="currentColor" fontStyle="italic">s</text>
            <text x="28" y="14" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="6" fill="currentColor">&amp;m</text>
          </svg>
          <div className="leading-tight">
            <div className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">Est. 2013 · Atlanta</div>
            <div className="text-sm font-semibold tracking-wide">S&amp;M Enterprises</div>
          </div>
        </div>
        <nav className="hidden items-center gap-10 text-sm text-muted-foreground md:flex">
          {["Services", "Gallery", "Studio", "Journal"].map((l, i) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="group relative transition-colors hover:text-foreground">
              <span className="mr-2 font-mono text-[10px] text-foreground/40">0{i + 1}</span>
              {l}
            </a>
          ))}
        </nav>
        <a
          href="#book"
          className="group relative inline-flex items-center gap-3 rounded-full bg-foreground px-1 py-1 pl-5 text-sm font-medium text-background"
        >
          Book the crew
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:rotate-45">
            ↗
          </span>
        </a>
      </header>

      {/* Hero grid */}
      <section className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-6 pt-10 pb-16 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pt-16">
        {/* Left vertical meta */}
        <aside className="hidden lg:col-span-1 lg:flex lg:flex-col lg:items-center lg:justify-between lg:pt-6">
          <div className="origin-center -rotate-90 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.5em] text-muted-foreground">
            612 Lee St SW · 30310
          </div>
          <div className="flex flex-col items-center gap-3 text-muted-foreground">
            <div className="h-16 w-px bg-foreground/20" />
            <span className="font-mono text-[10px]">scroll</span>
          </div>
        </aside>

        {/* Headline column */}
        <div className="lg:col-span-7">
          <div className="mb-8 flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            <span className="font-mono">[ 01 / Detail Studio ]</span>
            <span className="h-px flex-1 bg-foreground/15" />
            <span className="font-mono">ATL · GA</span>
          </div>

          <h1
            className="text-[clamp(3rem,8.5vw,7.5rem)] font-normal leading-[0.92] tracking-[-0.03em] text-foreground"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Every ride,
            <br />
            every yard, a{" "}
            <span className="italic text-primary" style={{ fontWeight: 400 }}>
              second
            </span>
            <br />
            <span className="relative inline-block">
              <span className="italic" style={{ fontWeight: 400 }}>debut.</span>
              <svg
                aria-hidden
                viewBox="0 0 320 18"
                className="absolute -bottom-3 left-0 w-[min(320px,80%)] text-accent"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 12 Q 80 2, 160 8 T 318 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <div className="mt-12 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-[1fr_auto]">
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              <span className="text-foreground">S&amp;M Enterprises</span> details
              cars, bikes, boats, ATVs and semi trucks — classic or brand new — and
              the same trusted crew handles your lawncare, pressure washing, painting,
              window cleaning, home remodeling, and tires.
            </p>
            <div className="flex flex-col gap-2 border-l border-foreground/15 pl-6 font-mono text-[11px] uppercase tracking-wider text-muted-foreground sm:items-end sm:border-l-0 sm:border-r sm:pl-0 sm:pr-6 sm:text-right">
              <span>Open today</span>
              <span className="text-foreground">08:00 — 20:00</span>
              <span>by appointment</span>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6">
            <a
              href="#book"
              className="group inline-flex items-center gap-4 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Reserve a detail
              <span className="h-2 w-2 rounded-full bg-primary-foreground/70 transition-transform group-hover:scale-150" />
            </a>
            <a
              href="tel:+14045550199"
              className="group inline-flex items-center gap-3 text-sm font-medium text-foreground"
            >
              <span className="font-mono text-xs text-muted-foreground">CALL</span>
              <span className="underline decoration-foreground/30 underline-offset-4 transition-colors group-hover:decoration-primary">
                (404) 555&#x202F;·&#x202F;0199
              </span>
            </a>
          </div>
        </div>

        {/* Image card column */}
        <div className="relative lg:col-span-4">
          <div className="relative">
            {/* Frame label */}
            <div className="absolute -top-6 left-0 right-0 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              <span>Field log · No. 247</span>
              <span>f/2.8 · 1/60s</span>
            </div>

            <div className="group relative overflow-hidden rounded-[2px] border border-foreground/10 bg-foreground/5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
              <img
                src={heroAsset.url}
                alt="1956 Chevrolet Bel Air being hand-detailed at dusk in Atlanta"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              {/* Inner corner ticks */}
              {[
                "left-3 top-3 border-l border-t",
                "right-3 top-3 border-r border-t",
                "left-3 bottom-3 border-l border-b",
                "right-3 bottom-3 border-r border-b",
              ].map((c) => (
                <span key={c} className={`pointer-events-none absolute h-4 w-4 border-foreground/70 ${c}`} />
              ))}
              {/* Caption pill */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-full bg-background/70 px-4 py-2 text-[11px] backdrop-blur-md">
                <span className="font-mono uppercase tracking-wider text-muted-foreground">'56 Bel Air</span>
                <span className="flex items-center gap-1.5 text-foreground">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                  on location
                </span>
              </div>
            </div>

            {/* Floating stat card */}
            <div className="absolute -left-10 -bottom-10 hidden w-56 rotate-[-3deg] rounded-sm border border-foreground/10 bg-background/90 p-5 shadow-xl backdrop-blur md:block">
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                client rating
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-4xl" style={{ fontFamily: "var(--font-display)" }}>4.9</span>
                <span className="text-xs text-muted-foreground">/ 5.0</span>
              </div>
              <div className="mt-2 flex gap-0.5 text-accent">
                {"★★★★★".split("").map((s, i) => (
                  <span key={i}>{s}</span>
                ))}
              </div>
              <div className="mt-3 text-[11px] leading-snug text-muted-foreground">
                “They treat your car like it's their own. Best in the city.”
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee / services strip */}
      <div className="relative z-10 border-y border-foreground/10 bg-background/40 backdrop-blur">
        <div className="flex animate-[scroll_40s_linear_infinite] gap-12 whitespace-nowrap px-6 py-4 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          {[
            "Cars",
            "Bikes",
            "Boats",
            "ATVs",
            "Semi trucks",
            "Lawncare",
            "Pressure washing",
            "Window cleaning",
            "Painting",
            "Home remodeling",
            "Tires",
          ]
            .concat([
              "Cars",
              "Bikes",
              "Boats",
              "ATVs",
              "Semi trucks",
              "Lawncare",
              "Pressure washing",
              "Window cleaning",
              "Painting",
              "Home remodeling",
              "Tires",
            ])
            .map((s, i) => (
              <span key={i} className="flex items-center gap-12">
                <span>✦</span>
                <span>{s}</span>
              </span>
            ))}
        </div>
      </div>

      {/* Detailing — every vehicle */}
      <section id="services" className="relative z-10 mx-auto max-w-[1400px] px-6 py-24 lg:px-10">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              [ 02 / Detailing Menu ]
            </div>
            <h2
              className="text-[clamp(2rem,5vw,4rem)] font-normal leading-[0.95] tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              If it rolls, floats,
              <br />
              or rips —{" "}
              <span className="italic text-primary">we detail it.</span>
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm text-muted-foreground md:block">
            Not just classic cars. We bring the same shine to anything with a paint job, a windshield, or a saddle.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-sm bg-foreground/10 md:grid-cols-3 lg:grid-cols-5">
          {[
            { n: "01", t: "Cars", d: "Daily drivers to weekend showpieces. New or classic." },
            { n: "02", t: "Motorcycles", d: "Frame-up cleans, chrome polish, leather care." },
            { n: "03", t: "Boats", d: "Hull wash, oxidation removal, deck and cabin renewal." },
            { n: "04", t: "ATVs", d: "Mud out, plastics restored, ready for the next ride." },
            { n: "05", t: "Semi Trucks", d: "Cab, trailer, tanks — rolling billboards made spotless." },
          ].map((s) => (
            <div key={s.n} className="group relative flex flex-col justify-between bg-background p-6 transition-colors hover:bg-foreground/5">
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{s.n}</div>
              <div className="mt-10">
                <div
                  className="text-2xl tracking-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {s.t}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-foreground/60 transition-colors group-hover:text-primary">
                Book →
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Beyond the driveway */}
      <section id="studio" className="relative z-10 border-t border-foreground/10 bg-foreground/[0.02]">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                [ 03 / Beyond the Driveway ]
              </div>
              <h2
                className="text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[0.95] tracking-[-0.02em]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                One crew.{" "}
                <span className="italic text-primary">A whole list</span> of jobs done right.
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Detailing pays the bills, but our team is bigger than that. From the curb to the roofline, here&apos;s everything else we&apos;ll show up for.
              </p>
              <a
                href="#book"
                className="mt-8 inline-flex items-center gap-3 text-sm font-medium text-foreground"
              >
                <span className="font-mono text-xs text-muted-foreground">REQUEST</span>
                <span className="underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-primary">
                  a free estimate
                </span>
              </a>
            </div>

            <ul className="grid grid-cols-1 gap-px bg-foreground/10 lg:col-span-8 sm:grid-cols-2">
              {[
                { n: "06", t: "Lawncare", d: "Cuts, edges, cleanups — yard kept sharp on schedule." },
                { n: "07", t: "Pressure Washing", d: "Driveways, decks, siding, fleets. Power without damage." },
                { n: "08", t: "Window Cleaning", d: "Streak-free inside and out, residential & storefront." },
                { n: "09", t: "Painting", d: "Interior & exterior, prep done right, lines kept clean." },
                { n: "10", t: "Home Remodeling", d: "Updates, repairs, and full refreshes for your space." },
                { n: "11", t: "Tires", d: "We sell tires too — mounted and ready, ask for sizes." },
              ].map((s) => (
                <li key={s.n} className="flex items-start gap-5 bg-background p-6">
                  <span className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{s.n}</span>
                  <div>
                    <div className="text-lg" style={{ fontFamily: "var(--font-display)" }}>{s.t}</div>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA / contact */}
      <section id="book" className="relative z-10 border-t border-foreground/10">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 py-24 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              [ 04 / Get on the Schedule ]
            </div>
            <h2
              className="text-[clamp(2.5rem,6vw,5rem)] font-normal leading-[0.95] tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Tell us what needs <span className="italic text-primary">done.</span>
            </h2>
            <p className="mt-6 max-w-md text-base text-muted-foreground">
              Detail, lawn, paint, tires — give us a call or a text. We&apos;ll lock in a time and roll out to you.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a
                href="tel:+14045550199"
                className="inline-flex items-center gap-4 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Call (404) 555·0199
                <span className="h-2 w-2 rounded-full bg-primary-foreground/70" />
              </a>
              <a
                href="sms:+14045550199"
                className="text-sm font-medium underline decoration-foreground/30 underline-offset-4 hover:decoration-primary"
              >
                Text the crew
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-sm border border-foreground/10 bg-foreground/[0.03] p-8">
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Studio</div>
              <div className="mt-2 text-xl" style={{ fontFamily: "var(--font-display)" }}>
                S&amp;M Enterprises
              </div>
              <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                <div>612 Lee St SW<br />Atlanta, GA 30310</div>
                <div className="h-px bg-foreground/10" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest">Hours</div>
                  <div className="mt-1 text-foreground">Mon — Sun · 08:00 — 20:00</div>
                  <div>By appointment</div>
                </div>
                <div className="h-px bg-foreground/10" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest">Service area</div>
                  <div className="mt-1 text-foreground">Atlanta metro · mobile to your driveway</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-foreground/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-4 px-6 py-8 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:flex-row md:items-center lg:px-10">
          <span>© {new Date().getFullYear()} S&amp;M Enterprises · Atlanta, GA</span>
          <span>Detail · Lawn · Paint · Remodel · Tires</span>
        </div>
      </footer>

      <style>{`
        @keyframes scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </main>
  );
}
