import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import svcDetail from "@/assets/svc-detail.jpg";
import svcLawn from "@/assets/svc-lawn.jpg";
import svcGutter from "@/assets/svc-gutter.jpg";
import svcTree from "@/assets/svc-tree.jpg";
import svcWash from "@/assets/svc-wash.jpg";
import svcPaint from "@/assets/svc-paint.jpg";
import svcRemodel from "@/assets/svc-remodel.jpg";
import svcWindow from "@/assets/svc-window.jpg";
import svcTires from "@/assets/svc-tires.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — S&M Enterprises" },
      {
        name: "description",
        content:
          "Mobile auto detailing, lawncare, gutter cleaning, small tree work, pressure washing, painting, remodeling and more. Atlanta, GA.",
      },
      { property: "og:title", content: "Services — S&M Enterprises" },
      {
        property: "og:description",
        content:
          "One crew, a whole menu — auto detail, lawncare, gutters, pressure washing, painting, remodels.",
      },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    name: "Mobile auto detail",
    image: svcDetail,
    blurb:
      "We come to you, or you bring it to us at the bank parking lot. Price depends on size and condition of the vehicle — we'll quote on sight.",
    details: [
      "Cars, trucks, SUVs",
      "Motorcycles, ATVs",
      "Boats, jet skis",
      "Semis (by appointment)",
    ],
  },
  {
    name: "Lawncare",
    image: svcLawn,
    blurb: "Cut, edge, trim, blow — weekly, biweekly, or one-time cleanups.",
    details: ["Mowing & edging", "Hedge trimming", "Leaf cleanup", "Seasonal cleanups"],
  },
  {
    name: "Gutter cleaning",
    image: svcGutter,
    blurb: "Clear the gutters, flush the downspouts, bag the debris.",
    details: ["Single & two-story", "Downspout flush", "Debris haul-off"],
  },
  {
    name: "Small tree work",
    image: svcTree,
    blurb:
      "Limb trimming, small tree removal, and brush clearing — within the size the local permit allows.",
    details: ["Limbing & pruning", "Small tree removal", "Brush clearing"],
  },
  {
    name: "Pressure washing",
    image: svcWash,
    blurb: "Driveways, walkways, siding, decks, fences — back to clean.",
    details: ["Driveways", "Siding", "Decks & fences", "Patios"],
  },
  {
    name: "Painting",
    image: svcPaint,
    blurb: "Interior and exterior repaints, touch-ups, and small accent work.",
    details: ["Interior rooms", "Exterior trim & siding", "Touch-ups"],
  },
  {
    name: "Remodeling",
    image: svcRemodel,
    blurb: "Small remodels, repairs, and handyman jobs around the house.",
    details: ["Small remodels", "Repairs", "Handyman"],
  },
  {
    name: "Window cleaning",
    image: svcWindow,
    blurb: "Streak-free in & out for residential and small commercial.",
    details: ["Interior & exterior", "Screens wiped", "Tracks cleared"],
  },
  {
    name: "Tire service",
    image: svcTires,
    blurb: "Mounts, swaps, and on-site help when you need it.",
    details: ["Mount & balance", "Rotations", "Spare swaps"],
  },
];

function ServicesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground" style={{ fontFamily: "var(--font-sans)" }}>
      <SiteHeader />

      <section className="mx-auto max-w-[1400px] px-6 pt-10 pb-20 lg:px-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          The full menu
        </div>
        <h1 className="mt-3 max-w-3xl text-4xl md:text-6xl" style={{ fontFamily: "var(--font-display)" }}>
          One crew. <span className="italic text-primary">A whole list of jobs done right.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
          Based out of Atlanta — most jobs done same week. Detail jobs work down to about 40°F;
          below that we reschedule so the finish actually holds.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.name} className="rounded-sm border border-foreground/10 bg-foreground/[0.02] p-6">
              <div className="-m-6 mb-6 overflow-hidden rounded-t-sm">
                <img
                  src={s.image}
                  alt={s.name}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="h-48 w-full object-cover"
                />
              </div>
              <div className="text-xl text-foreground" style={{ fontFamily: "var(--font-display)" }}>
                {s.name}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{s.blurb}</p>
              <ul className="mt-4 space-y-1 text-xs text-muted-foreground">
                {s.details.map((d) => (
                  <li key={d} className="flex items-center gap-2">
                    <span className="h-px w-3 bg-foreground/30" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-6 rounded-sm border border-foreground/10 bg-foreground/[0.02] p-8 md:grid-cols-3">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Hours</div>
            <div className="mt-2 text-sm text-foreground">Mon–Fri · 10am – 7pm</div>
            <div className="text-sm text-foreground">Sat–Sun · 12pm – 8pm (by appt)</div>
            <p className="mt-2 text-xs text-muted-foreground">
              Spring/summer we run until 8. Fall/winter we wrap at 7 — dark by 5:30–6.
              8pm slots are by appointment only.
            </p>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Season</div>
            <div className="mt-2 text-sm text-foreground">Slower Jan–Feb</div>
            <p className="mt-2 text-xs text-muted-foreground">
              Easier to grab a same-day appointment in winter. Detail work needs 40°F+ for proper
              cure and dry.
            </p>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Where</div>
            <div className="mt-2 text-sm text-foreground">We come to you</div>
            <div className="text-sm text-foreground">— or meet at the bank parking lot</div>
            <p className="mt-2 text-xs text-muted-foreground">
              Schedule a time and bring the vehicle by. 612 Lee St SW, Atlanta GA 30310.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Link
            to="/contact"
            className="inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            Request a quote →
          </Link>
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
            ← Back home
          </Link>
        </div>

        {/* How it works */}
        <div className="mt-24">
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            How it works
          </div>
          <h2
            className="mt-3 max-w-2xl text-3xl md:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Four steps from <span className="italic text-primary">call to clean.</span>
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", title: "Tell us the job", body: "Text, call, or email — share the vehicle or property and what you need done." },
              { n: "02", title: "Get a quote", body: "We confirm scope and price the same day, most of the time within the hour." },
              { n: "03", title: "Pick a time", body: "Come to you or meet at the lot. Weekend appointments open until 8pm." },
              { n: "04", title: "We handle it", body: "Crew shows up on time, does the work, leaves it clean. You inspect before we go." },
            ].map((s) => (
              <div key={s.n} className="rounded-sm border border-foreground/10 bg-foreground/[0.02] p-6">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Step {s.n}
                </div>
                <div
                  className="mt-3 text-lg text-foreground"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {s.title}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing notes */}
        <div className="mt-24 grid gap-10 rounded-sm border border-foreground/10 bg-foreground/[0.02] p-8 md:grid-cols-2 md:p-12">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              Pricing
            </div>
            <h2
              className="mt-3 text-3xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              We quote on the <span className="italic text-primary">real vehicle.</span>
            </h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Mobile detail prices depend on the size of the car and the condition it shows up
              in. We won't post a one-size price online and then add fees later. Send a couple
              photos when you reach out and we'll give you a number before we book the slot.
            </p>
          </div>
          <ul className="space-y-3 text-sm text-foreground">
            {[
              "No surprise fees — quote is the price",
              "Mobile-service fee included in detail quote",
              "Free re-clean on anything we miss",
              "Cash, card, Zelle, CashApp",
            ].map((l) => (
              <li key={l} className="flex items-start gap-3">
                <span className="mt-2 h-px w-4 bg-primary" />
                {l}
              </li>
            ))}
          </ul>
        </div>

        {/* FAQ */}
        <div className="mt-24">
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            FAQ
          </div>
          <h2
            className="mt-3 text-3xl md:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Good questions, <span className="italic text-primary">straight answers.</span>
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              { q: "Do you really come to my house?", a: "Yes. Detail work, gutter cleaning, lawncare, pressure washing — we bring the gear. Some painting and remodel work needs an estimate visit first." },
              { q: "What if it rains?", a: "We reschedule detail work to the next dry slot at no charge. Outdoor jobs that depend on dry surfaces (paint, seal) get rebooked the same way." },
              { q: "Do you do commercial work?", a: "Yes — fleet detailing, property pressure washing, and standing lawncare contracts. Ask for a walk-through." },
              { q: "How far do you travel?", a: "Atlanta and the surrounding metro. Anything past about 25 miles adds a small trip fee, quoted up front." },
              { q: "Tree work — what's the limit?", a: "Whatever the local permit allows for the property. We do limbing, small removals, and brush. Big removals we'll refer." },
              { q: "Slow season?", a: "January and February. Easier to grab a weekday slot, and we still detail down to about 40°F." },
            ].map((f) => (
              <div
                key={f.q}
                className="rounded-sm border border-foreground/10 bg-foreground/[0.02] p-6"
              >
                <div
                  className="text-base text-foreground"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {f.q}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        {/* Commercial */}
        <div className="mt-24 grid gap-10 md:grid-cols-3 md:items-start">
          <div className="md:col-span-1">
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              Commercial
            </div>
            <h2
              className="mt-3 text-3xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Standing accounts for <span className="italic text-primary">businesses.</span>
            </h2>
            <p className="mt-4 text-sm text-muted-foreground">
              Weekly lawncare, monthly pressure washing, fleet detailing — one invoice, one
              point of contact, one crew you actually know by name.
            </p>
          </div>
          <div className="grid gap-4 md:col-span-2 md:grid-cols-2">
            {[
              { t: "Property managers", b: "Rotating pressure washing, dumpster pad scrub-downs, parking lot sweeps." },
              { t: "Small fleets", b: "Detail packages for 3–25 vehicle fleets, after-hours or weekend slots." },
              { t: "Restaurants & retail", b: "Storefront windows, sidewalk pressure washing, scheduled gutter clearing." },
              { t: "Realtors", b: "Pre-listing exterior wash, gutter cleaning, and yard tidy in one visit." },
            ].map((c) => (
              <div
                key={c.t}
                className="rounded-sm border border-foreground/10 bg-foreground/[0.02] p-6"
              >
                <div
                  className="text-base text-foreground"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {c.t}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{c.b}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Customer notes */}
        <div className="mt-24">
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            Customer notes
          </div>
          <h2
            className="mt-3 text-3xl md:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            What folks said <span className="italic text-primary">after the job.</span>
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { q: "Booked Friday, detailed Saturday. Car looked unreal.", n: "Andre J.", s: "Mobile detail" },
              { q: "Gutters were packed. They cleared, flushed, and hauled it off in under two hours.", n: "Lena K.", s: "Gutter cleaning" },
              { q: "Used them for pressure washing and ended up signing a quarterly contract.", n: "Mike R.", s: "Pressure washing" },
            ].map((t) => (
              <figure
                key={t.n}
                className="rounded-sm border border-foreground/10 bg-foreground/[0.02] p-6"
              >
                <blockquote
                  className="text-base text-foreground"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  &ldquo;{t.q}&rdquo;
                </blockquote>
                <figcaption className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  <span>— {t.n}</span>
                  <span>{t.s}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-24 rounded-sm border border-foreground/10 bg-foreground p-10 text-background md:p-16">
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-background/60">
            Ready when you are
          </div>
          <h2
            className="mt-3 max-w-2xl text-3xl md:text-5xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Let's get a time on the <span className="italic text-primary">calendar.</span>
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
            >
              Start a request →
            </Link>
            <Link to="/about" className="text-sm text-background/60 hover:text-background">
              Meet the crew →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}