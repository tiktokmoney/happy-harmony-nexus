import { createFileRoute, Link } from "@tanstack/react-router";
import aboutCrew from "@/assets/about-crew.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — S&M Enterprises" },
      {
        name: "description",
        content:
          "Atlanta-based crew running mobile detailing, lawncare, gutters, painting, and small remodels since 2013.",
      },
      { property: "og:title", content: "About — S&M Enterprises" },
      {
        property: "og:description",
        content:
          "One crew, a whole list of jobs done right — based at 612 Lee St SW, Atlanta GA.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground" style={{ fontFamily: "var(--font-sans)" }}>
      <header className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 lg:px-10">
        <Link to="/" className="text-sm font-semibold tracking-wide">S&amp;M Enterprises</Link>
        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <Link to="/about" className="text-foreground">About</Link>
          <Link to="/contact" className="hover:text-foreground">Contact</Link>
        </nav>
      </header>

      <section className="mx-auto max-w-[1100px] px-6 pt-10 pb-20 lg:px-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          About us
        </div>
        <h1 className="mt-3 max-w-3xl text-4xl md:text-6xl" style={{ fontFamily: "var(--font-display)" }}>
          A local crew that <span className="italic text-primary">actually shows up.</span>
        </h1>

        <div className="mt-10 overflow-hidden rounded-sm border border-foreground/10">
          <img
            src={aboutCrew}
            alt="The S&M Enterprises crew in Atlanta"
            width={1024}
            height={1024}
            loading="lazy"
            className="h-[360px] w-full object-cover md:h-[460px]"
          />
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div className="space-y-4 text-sm text-muted-foreground">
            <p>
              S&amp;M Enterprises has been working out of Atlanta since 2013. What started as
              mobile detailing in a bank parking lot off Lee Street has grown into a one-stop crew
              for the things homeowners and drivers don't want to chase three different vendors for.
            </p>
            <p>
              Cars, bikes, boats, ATVs, semis — we detail them. Gutters, lawns, small tree
              trimming, pressure washing, painting, small remodels — we do those too. Same crew,
              same standards, same phone number.
            </p>
            <p>
              We work down to about 40°F on detail jobs and slow down a bit in January and
              February. The rest of the year we're moving — most jobs are scheduled inside the
              same week you call.
            </p>
          </div>

          <div className="space-y-6">
            <div className="rounded-sm border border-foreground/10 bg-foreground/[0.02] p-6">
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Based at
              </div>
              <div className="mt-2 text-base text-foreground">612 Lee St SW</div>
              <div className="text-base text-foreground">Atlanta, GA 30310</div>
            </div>
            <div className="rounded-sm border border-foreground/10 bg-foreground/[0.02] p-6">
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Hours
              </div>
              <div className="mt-2 text-sm text-foreground">Mon–Fri · 10am – 7pm</div>
              <div className="text-sm text-foreground">Sat–Sun · 12pm – 8pm (by appt)</div>
              <p className="mt-2 text-xs text-muted-foreground">
                Spring/summer we run until 8pm. Fall/winter we wrap at 7. 8pm slots by appointment.
              </p>
            </div>
            <div className="rounded-sm border border-foreground/10 bg-foreground/[0.02] p-6">
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                How we work
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                Come to you, or meet us at the bank parking lot. Schedule a time, bring the
                vehicle, and we'll handle the rest.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Link
            to="/contact"
            className="inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            Start a request →
          </Link>
          <Link to="/services" className="text-sm text-muted-foreground hover:text-foreground">
            See the full menu →
          </Link>
        </div>
      </section>
    </main>
  );
}