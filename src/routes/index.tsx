import { createFileRoute } from "@tanstack/react-router";
import heroAsset from "@/assets/hero-car.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "S&M Enterprises — Mobile Auto Detailing in Atlanta" },
      { name: "description", content: "Premium mobile auto detailing serving Atlanta from 612 Lee St SW. Showroom shine, delivered to your driveway." },
      { property: "og:title", content: "S&M Enterprises — Mobile Auto Detailing in Atlanta" },
      { property: "og:description", content: "Premium mobile auto detailing serving Atlanta. Showroom shine, delivered to your driveway." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroAsset.url}
          alt="Classic blue Chevrolet Bel Air being detailed by S&M Enterprises in Atlanta"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      {/* Top bar */}
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-12">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">S</div>
          <span className="text-sm font-semibold tracking-widest text-foreground/90">S&amp;M ENTERPRISES</span>
        </div>
        <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
          <a href="#services" className="hover:text-foreground transition-colors">Services</a>
          <a href="#work" className="hover:text-foreground transition-colors">Our Work</a>
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
        </nav>
        <a
          href="tel:+1"
          className="hidden rounded-full border border-foreground/20 px-5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-foreground/10 md:inline-flex"
        >
          Book a Detail
        </a>
      </header>

      {/* Hero content */}
      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-96px)] max-w-7xl flex-col justify-center px-6 pb-20 lg:px-12">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-foreground/5 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Atlanta · Mobile Detailing
          </div>

          <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            Showroom shine,
            <span className="block text-primary">delivered to your driveway.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-muted-foreground md:text-xl">
            S&amp;M Enterprises is a full-service mobile auto detailing crew based at
            612 Lee St SW, Atlanta — treating every car like the centerpiece it is,
            from daily drivers to classic Chevys.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#book"
              className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              Book a detail
            </a>
            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-full border border-foreground/20 px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-foreground/10"
            >
              See our work →
            </a>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-foreground/10 pt-8">
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Cars detailed</dt>
              <dd className="mt-1 text-2xl font-semibold">2,400+</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Years serving ATL</dt>
              <dd className="mt-1 text-2xl font-semibold">12</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Avg. rating</dt>
              <dd className="mt-1 text-2xl font-semibold">4.9★</dd>
            </div>
          </dl>
        </div>
      </section>
    </main>
  );
}
