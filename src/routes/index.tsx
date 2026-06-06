import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import heroAsset from "@/assets/hero-car.png.asset.json";
import svcBoat from "@/assets/svc-boat.jpg";
import svcMoto from "@/assets/svc-moto.jpg";
import svcLawn from "@/assets/svc-lawn.jpg";
import svcWash from "@/assets/svc-wash.jpg";
import svcRemodel from "@/assets/svc-remodel.jpg";
import svcTires from "@/assets/svc-tires.jpg";
import svcAtv from "@/assets/svc-atv.jpg";
import svcSemi from "@/assets/svc-semi.jpg";
import svcWindow from "@/assets/svc-window.jpg";
import svcPaint from "@/assets/svc-paint.jpg";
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
  const [contactOpen, setContactOpen] = useState(false);
  const [contactPrefill, setContactPrefill] = useState<string>("");
  const openContact = (prefill = "") => {
    setContactPrefill(prefill);
    setContactOpen(true);
  };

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
        <button
          type="button"
          onClick={() => openContact()}
          className="group relative inline-flex cursor-pointer items-center gap-3 rounded-full bg-foreground px-1 py-1 pl-5 text-sm font-medium text-background"
        >
          Book the crew
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:rotate-45">
            ↗
          </span>
        </button>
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
            <button
              type="button"
              onClick={() => openContact("Detail")}
              className="group inline-flex cursor-pointer items-center gap-4 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Reserve a detail
              <span className="h-2 w-2 rounded-full bg-primary-foreground/70 transition-transform group-hover:scale-150" />
            </button>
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
            { n: "01", t: "Cars", d: "Daily drivers to weekend showpieces. New or classic.", img: heroAsset.url },
            { n: "02", t: "Motorcycles", d: "Frame-up cleans, chrome polish, leather care.", img: svcMoto },
            { n: "03", t: "Boats", d: "Hull wash, oxidation removal, deck & cabin renewal.", img: svcBoat },
            { n: "04", t: "ATVs", d: "Mud out, plastics restored, ready for the next ride.", img: svcAtv },
            { n: "05", t: "Semi Trucks", d: "Cab, trailer, tanks — rolling billboards made spotless.", img: svcSemi },
          ].map((s) => (
            <div key={s.n} className="group relative flex flex-col bg-background transition-colors hover:bg-foreground/5">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={s.img}
                  alt={s.t}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />
                <div className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-widest text-foreground/80">{s.n}</div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="text-xl tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
                  {s.t}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{s.d}</p>
                <button
                  type="button"
                  onClick={() => openContact(s.t)}
                  className="mt-4 inline-flex cursor-pointer items-center gap-2 self-start font-mono text-[10px] uppercase tracking-widest text-foreground/60 transition-colors group-hover:text-primary"
                >
                  Book →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Before / after gallery */}
        <div className="mt-24">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                [ 02b / Receipts ]
              </div>
              <h3
                className="text-[clamp(1.75rem,4vw,3rem)] font-normal leading-[0.95] tracking-[-0.02em]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Before. <span className="italic text-primary">After.</span> No filter.
              </h3>
            </div>
            <p className="hidden max-w-xs text-sm text-muted-foreground md:block">
              Real customer rides. Hover or tap a frame to slide between the two.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              { before: ba1Before, after: ba1After, label: "Exterior · mud → mirror" },
              { before: ba2Before, after: ba2After, label: "Interior · daily mess → showroom" },
            ].map((p) => (
              <figure key={p.label} className="group relative overflow-hidden rounded-sm border border-foreground/10">
                <div className="relative aspect-[4/3]">
                  <img src={p.before} alt={`${p.label} — before`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  <img
                    src={p.after}
                    alt={`${p.label} — after`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover [clip-path:polygon(50%_0,100%_0,100%_100%,50%_100%)] transition-all duration-700 group-hover:[clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]"
                  />
                  <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-background/80 transition-opacity duration-700 group-hover:opacity-0" />
                  <span className="absolute left-3 top-3 rounded-full bg-background/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-foreground backdrop-blur">
                    Before
                  </span>
                  <span className="absolute right-3 top-3 rounded-full bg-primary px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-primary-foreground">
                    After
                  </span>
                </div>
                <figcaption className="flex items-center justify-between border-t border-foreground/10 bg-background/60 px-4 py-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                  <span>{p.label}</span>
                  <span className="text-foreground/60">hover →</span>
                </figcaption>
              </figure>
            ))}
          </div>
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
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-3 rounded-full border border-foreground/20 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  See all services
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
                <button
                  type="button"
                  onClick={() => openContact()}
                  className="inline-flex cursor-pointer items-center gap-3 text-sm font-medium text-foreground"
                >
                  <span className="font-mono text-xs text-muted-foreground">REQUEST</span>
                  <span className="underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-primary">
                    a free estimate
                  </span>
                </button>
              </div>
            </div>

            <ul className="grid grid-cols-1 gap-px bg-foreground/10 lg:col-span-8 sm:grid-cols-2">
              {[
                { n: "06", t: "Lawncare", d: "Cuts, edges, cleanups — yard kept sharp on schedule.", img: svcLawn },
                { n: "07", t: "Pressure Washing", d: "Driveways, decks, siding, fleets. Power without damage.", img: svcWash },
                { n: "08", t: "Window Cleaning", d: "Streak-free inside and out, residential & storefront.", img: svcWindow },
                { n: "09", t: "Painting", d: "Interior & exterior, prep done right, lines kept clean.", img: svcPaint },
                { n: "10", t: "Home Remodeling", d: "Updates, repairs, and full refreshes for your space.", img: svcRemodel },
                { n: "11", t: "Tires", d: "We sell tires too — mounted and ready, ask for sizes.", img: svcTires },
              ].map((s) => (
                <li key={s.n} className="group relative flex items-stretch gap-0 overflow-hidden bg-background">
                  <div className="relative h-auto w-28 shrink-0 overflow-hidden sm:w-32">
                    <img src={s.img} alt={s.t} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div className="flex flex-1 items-start gap-4 p-5">
                    <span className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{s.n}</span>
                    <div>
                      <div className="text-lg" style={{ fontFamily: "var(--font-display)" }}>{s.t}</div>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Map + hours */}
      <section id="visit" className="relative z-10 border-t border-foreground/10">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-0 lg:grid-cols-12">
          <div className="relative lg:col-span-7">
            <div className="absolute left-6 top-6 z-10 rounded-full bg-background/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-foreground backdrop-blur lg:left-10 lg:top-10">
              [ 04 / Find the Studio ]
            </div>
            <iframe
              title="S&M Enterprises — 612 Lee St SW, Atlanta, GA 30310"
              src="https://www.google.com/maps?q=612+Lee+St+SW,+Atlanta,+GA+30310&output=embed"
              loading="lazy"
              className="h-[420px] w-full grayscale lg:h-full lg:min-h-[560px]"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="flex flex-col justify-between gap-10 border-t border-foreground/10 bg-foreground/[0.02] p-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-12">
            <div>
              <h2
                className="text-[clamp(2rem,4vw,3rem)] font-normal leading-[0.95] tracking-[-0.02em]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Roll through, or we <span className="italic text-primary">roll out.</span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                We work mobile across the Atlanta metro and keep a shop on Lee St SW for drop-offs, tire pickup, and meet-ups.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Studio</div>
                <div className="mt-2 text-foreground">612 Lee St SW</div>
                <div className="text-muted-foreground">Atlanta, GA 30310</div>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=612+Lee+St+SW,+Atlanta,+GA+30310"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-xs underline decoration-foreground/30 underline-offset-4 hover:decoration-primary"
                >
                  Get directions →
                </a>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Contact</div>
                <a href="tel:+14045550199" className="mt-2 block text-foreground hover:text-primary">
                  (404) 555·0199
                </a>
                <a href="sms:+14045550199" className="block text-muted-foreground hover:text-primary">
                  Text anytime
                </a>
              </div>
            </div>

            <div>
              <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Hours</div>
              <ul className="divide-y divide-foreground/10 text-sm">
                {[
                  ["Monday", "08:00 — 20:00"],
                  ["Tuesday", "08:00 — 20:00"],
                  ["Wednesday", "08:00 — 20:00"],
                  ["Thursday", "08:00 — 20:00"],
                  ["Friday", "08:00 — 20:00"],
                  ["Saturday", "08:00 — 20:00"],
                  ["Sunday", "By appointment"],
                ].map(([d, h]) => (
                  <li key={d} className="flex items-center justify-between py-2">
                    <span className="text-muted-foreground">{d}</span>
                    <span className="font-mono text-xs text-foreground">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive estimator */}
      <Estimator onRequest={(prefill) => openContact(prefill)} />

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
              <button
                type="button"
                onClick={() => openContact()}
                className="inline-flex cursor-pointer items-center gap-4 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Start a request
                <span className="h-2 w-2 rounded-full bg-primary-foreground/70" />
              </button>
              <a
                href="tel:+14045550199"
                className="text-sm font-medium underline decoration-foreground/30 underline-offset-4 hover:decoration-primary"
              >
                Or call (404) 555·0199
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

      <ContactDialog
        open={contactOpen}
        onOpenChange={setContactOpen}
        prefillService={contactPrefill}
      />
    </main>
  );
}

/* -------------------- Interactive estimator -------------------- */

const ESTIMATOR_SERVICES = [
  { id: "car", label: "Car", base: 180, hours: 3 },
  { id: "moto", label: "Motorcycle", base: 120, hours: 2 },
  { id: "boat", label: "Boat", base: 320, hours: 5 },
  { id: "atv", label: "ATV", base: 140, hours: 2 },
  { id: "semi", label: "Semi truck", base: 450, hours: 6 },
  { id: "lawn", label: "Lawncare", base: 75, hours: 1 },
  { id: "wash", label: "Pressure wash", base: 220, hours: 3 },
  { id: "window", label: "Window cleaning", base: 140, hours: 2 },
  { id: "paint", label: "Painting", base: 600, hours: 8 },
  { id: "remodel", label: "Remodeling", base: 1200, hours: 16 },
] as const;

type EstimatorService = (typeof ESTIMATOR_SERVICES)[number];

const ESTIMATOR_PACKAGES = [
  { id: "essential", label: "Essential", mult: 1, desc: "Quick refresh, exterior focus." },
  { id: "signature", label: "Signature", mult: 1.6, desc: "Inside + out, dressing, sealant." },
  { id: "showroom", label: "Showroom", mult: 2.4, desc: "Paint correction & full restoration." },
] as const;

function Estimator({ onRequest }: { onRequest: (prefill: string) => void }) {
  const [service, setService] = useState<EstimatorService>(ESTIMATOR_SERVICES[0]);
  const [pkg, setPkg] = useState<(typeof ESTIMATOR_PACKAGES)[number]>(ESTIMATOR_PACKAGES[1]);
  const [mobile, setMobile] = useState(true);

  const { price, hours } = useMemo(() => {
    const mobileFee = mobile ? 25 : 0;
    const low = Math.round((service.base * pkg.mult + mobileFee) / 5) * 5;
    const high = Math.round((low * 1.35) / 5) * 5;
    return {
      price: `$${low}–$${high}`,
      hours: `${Math.max(1, Math.round(service.hours * pkg.mult * 0.85))}–${Math.round(service.hours * pkg.mult * 1.2)} hrs`,
    };
  }, [service, pkg, mobile]);

  return (
    <section id="estimate" className="relative z-10 border-t border-foreground/10 bg-foreground/[0.02]">
      <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              [ 05 / Build a Ballpark ]
            </div>
            <h2
              className="text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[0.95] tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Price it out in <span className="italic text-primary">10 seconds.</span>
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Pick what you need, choose a package, see a ballpark on the spot. Final quote comes
              from a real human after we look at the job.
            </p>
          </div>

          <div className="rounded-sm border border-foreground/10 bg-background p-6 lg:col-span-8 lg:p-10">
            <div className="mb-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              01 — What needs doing?
            </div>
            <div className="flex flex-wrap gap-2">
              {ESTIMATOR_SERVICES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setService(s)}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs transition-colors ${
                    s.id === service.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-foreground/15 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div className="mt-8 mb-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              02 — Pick your package
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {ESTIMATOR_PACKAGES.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPkg(p)}
                  className={`cursor-pointer rounded-sm border p-4 text-left transition-colors ${
                    p.id === pkg.id
                      ? "border-primary bg-primary/5"
                      : "border-foreground/15 hover:border-foreground/40"
                  }`}
                >
                  <div className="text-sm font-semibold text-foreground" style={{ fontFamily: "var(--font-display)" }}>
                    {p.label}
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">{p.desc}</div>
                </button>
              ))}
            </div>

            <label className="mt-6 flex cursor-pointer items-center gap-3 text-sm text-muted-foreground">
              <input
                type="checkbox"
                checked={mobile}
                onChange={(e) => setMobile(e.target.checked)}
                className="h-4 w-4 cursor-pointer accent-[color:var(--color-primary)]"
              />
              Come to me (mobile service · +$25)
            </label>

            <div className="mt-8 flex flex-col gap-6 border-t border-foreground/10 pt-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Ballpark
                </div>
                <div className="mt-1 flex items-baseline gap-3">
                  <span className="text-4xl text-foreground" style={{ fontFamily: "var(--font-display)" }}>
                    {price}
                  </span>
                  <span className="text-xs text-muted-foreground">· {hours}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onRequest(`${service.label} — ${pkg.label}${mobile ? " (mobile)" : ""} · ${price}`)
                }
                className="inline-flex cursor-pointer items-center gap-3 self-start rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 sm:self-auto"
              >
                Lock in this estimate
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------- Contact dialog -------------------- */

const CONTACT_METHODS = [
  { id: "text", label: "Text" },
  { id: "call", label: "Call" },
  { id: "email", label: "Email" },
] as const;

type ContactMethod = (typeof CONTACT_METHODS)[number]["id"];

const contactSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required").max(100),
    method: z.enum(["text", "call", "email"]),
    phone: z.string().trim().max(40).optional().or(z.literal("")),
    email: z.string().trim().max(255).optional().or(z.literal("")),
    service: z.string().trim().max(200).optional().or(z.literal("")),
    message: z.string().trim().max(1000).optional().or(z.literal("")),
    consentSms: z.boolean().optional(),
    consentCall: z.boolean().optional(),
  })
  .superRefine((v, ctx) => {
    if (v.method === "text" || v.method === "call") {
      if (!v.phone || v.phone.length < 7) {
        ctx.addIssue({ code: "custom", path: ["phone"], message: "Phone is required" });
      }
      if (v.method === "text" && !v.consentSms) {
        ctx.addIssue({ code: "custom", path: ["consentSms"], message: "SMS consent required" });
      }
      if (v.method === "call" && !v.consentCall) {
        ctx.addIssue({ code: "custom", path: ["consentCall"], message: "Call consent required" });
      }
    }
    if (v.method === "email") {
      if (!v.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)) {
        ctx.addIssue({ code: "custom", path: ["email"], message: "Valid email required" });
      }
    }
  });

function ContactDialog({
  open,
  onOpenChange,
  prefillService,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  prefillService: string;
}) {
  const [method, setMethod] = useState<ContactMethod>("text");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") ?? ""),
      method,
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      service: String(fd.get("service") ?? ""),
      message: String(fd.get("message") ?? ""),
      consentSms: fd.get("consentSms") === "on",
      consentCall: fd.get("consentCall") === "on",
    };
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        errs[String(issue.path[0])] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const close = (v: boolean) => {
    onOpenChange(v);
    if (!v) {
      setTimeout(() => {
        setSubmitted(false);
        setErrors({});
        setMethod("text");
      }, 200);
    }
  };

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="max-w-lg border-foreground/10 bg-background text-foreground">
        <DialogHeader>
          <DialogTitle style={{ fontFamily: "var(--font-display)" }} className="text-2xl">
            {submitted ? "We got it." : "Start a request"}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {submitted
              ? "Thanks — the crew will reach out shortly to confirm."
              : "Tell us how to reach you. We answer fast."}
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="mt-2 flex justify-end">
            <button
              type="button"
              onClick={() => close(false)}
              className="cursor-pointer rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Your name
              </label>
              <input
                name="name"
                maxLength={100}
                className="w-full rounded-sm border border-foreground/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-primary"
              />
              {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name}</p>}
            </div>

            <div>
              <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Preferred contact
              </div>
              <div className="flex gap-2">
                {CONTACT_METHODS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMethod(m.id)}
                    className={`flex-1 cursor-pointer rounded-full border px-4 py-2 text-xs transition-colors ${
                      m.id === method
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-foreground/15 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {(method === "text" || method === "call") && (
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Phone
                </label>
                <input
                  name="phone"
                  type="tel"
                  maxLength={40}
                  className="w-full rounded-sm border border-foreground/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-primary"
                />
                {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
              </div>
            )}

            {method === "email" && (
              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  maxLength={255}
                  className="w-full rounded-sm border border-foreground/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-primary"
                />
                {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
              </div>
            )}

            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Service interested in
              </label>
              <input
                name="service"
                defaultValue={prefillService}
                maxLength={200}
                placeholder="e.g. Detail — Signature"
                className="w-full rounded-sm border border-foreground/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Notes (optional)
              </label>
              <textarea
                name="message"
                rows={3}
                maxLength={1000}
                className="w-full rounded-sm border border-foreground/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-primary"
              />
            </div>

            {method === "text" && (
              <label className="flex items-start gap-2 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  name="consentSms"
                  className="mt-0.5 h-4 w-4 cursor-pointer accent-[color:var(--color-primary)]"
                />
                <span>
                  I agree to receive SMS text messages from S&amp;M Enterprises at the phone number
                  provided. Message and data rates may apply. Message frequency varies. Reply STOP to
                  opt out, HELP for help. Consent is not a condition of purchase.
                </span>
              </label>
            )}
            {errors.consentSms && (
              <p className="-mt-2 text-xs text-destructive">{errors.consentSms}</p>
            )}

            {method === "call" && (
              <label className="flex items-start gap-2 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  name="consentCall"
                  className="mt-0.5 h-4 w-4 cursor-pointer accent-[color:var(--color-primary)]"
                />
                <span>
                  I authorize S&amp;M Enterprises to contact me by phone at the number provided,
                  including via automated dialing or pre-recorded message, regarding my request.
                  Standard call rates may apply. Consent is not a condition of purchase.
                </span>
              </label>
            )}
            {errors.consentCall && (
              <p className="-mt-2 text-xs text-destructive">{errors.consentCall}</p>
            )}

            <button
              type="submit"
              className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Send request
              <span>→</span>
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
