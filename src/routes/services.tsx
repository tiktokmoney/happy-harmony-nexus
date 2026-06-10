import { createFileRoute, Link } from "@tanstack/react-router";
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
      <header className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 lg:px-10">
        <Link to="/" className="text-sm font-semibold tracking-wide">S&amp;M Enterprises</Link>
        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <Link to="/services" className="text-foreground">Services</Link>
          <Link to="/about" className="hover:text-foreground">About</Link>
          <Link to="/contact" className="hover:text-foreground">Contact</Link>
        </nav>
      </header>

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
      </section>
    </main>
  );
}