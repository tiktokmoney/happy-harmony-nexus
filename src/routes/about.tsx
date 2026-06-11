import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import aboutCrew from "@/assets/about-crew.jpg";
import aboutDetail from "@/assets/about-detail.jpg";
import aboutTools from "@/assets/about-tools.jpg";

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
      <SiteHeader />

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

        {/* Stats */}
        <div className="mt-20 grid gap-6 rounded-sm border border-foreground/10 bg-foreground/[0.02] p-8 md:grid-cols-4 md:p-10">
          {[
            { k: "12+", l: "Years in Atlanta" },
            { k: "9", l: "Services under one crew" },
            { k: "2k+", l: "Vehicles detailed" },
            { k: "40°F", l: "Coldest we'll detail" },
          ].map((s) => (
            <div key={s.l}>
              <div
                className="text-4xl text-foreground md:text-5xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {s.k}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {s.l}
              </div>
            </div>
          ))}
        </div>

        {/* What we believe */}
        <div className="mt-24 grid gap-10 md:grid-cols-2 md:items-center">
          <div className="overflow-hidden rounded-sm border border-foreground/10">
            <img
              src={aboutDetail}
              alt="Polishing a vehicle hood"
              width={1024}
              height={1024}
              loading="lazy"
              className="h-[420px] w-full object-cover"
            />
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              What we believe
            </div>
            <h2
              className="mt-3 text-3xl md:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Show up. <span className="italic text-primary">Do the work.</span> Leave it better.
            </h2>
            <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
              {[
                { t: "On time", b: "We give a real arrival window, not a four-hour guess." },
                { t: "Honest quote", b: "Price is the price. We don't tack fees on at the end." },
                { t: "Treat the place like ours", b: "Driveway swept, gear packed, no trash left behind." },
                { t: "Stand behind it", b: "If we missed something, we come back. No drama." },
              ].map((v) => (
                <li key={v.t} className="flex gap-4">
                  <span className="mt-1.5 h-px w-6 bg-primary" />
                  <div>
                    <div className="text-foreground">{v.t}</div>
                    <div className="text-xs">{v.b}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-24">
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            The story
          </div>
          <h2
            className="mt-3 text-3xl md:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            One bucket and a <span className="italic text-primary">good attitude.</span>
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {[
              { y: "2013", t: "Started", b: "Mobile detailing in a bank parking lot off Lee St." },
              { y: "2016", t: "Added lawncare", b: "Same customers kept asking. We said yes." },
              { y: "2019", t: "Crew grew", b: "Hired the first full-time hands. Bought the second van." },
              { y: "Today", t: "One-stop", b: "Nine services, same crew, same phone number." },
            ].map((e) => (
              <div key={e.y} className="rounded-sm border border-foreground/10 bg-foreground/[0.02] p-6">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {e.y}
                </div>
                <div
                  className="mt-2 text-lg text-foreground"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {e.t}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{e.b}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-24 grid gap-10 md:grid-cols-3 md:items-start">
          <div className="md:col-span-1">
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              Word of mouth
            </div>
            <h2
              className="mt-3 text-3xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              What folks <span className="italic text-primary">tell their neighbors.</span>
            </h2>
            <div className="mt-6 overflow-hidden rounded-sm border border-foreground/10">
              <img
                src={aboutTools}
                alt="Detailing tools"
                width={1024}
                height={1024}
                loading="lazy"
                className="h-56 w-full object-cover"
              />
            </div>
          </div>
          <div className="grid gap-6 md:col-span-2 md:grid-cols-2">
            {[
              { q: "Truck came back looking better than the day I bought it. Showed up on time, didn't try to upsell.", n: "Marcus T." },
              { q: "Booked the gutters and ended up using them for the lawn too. Easier than juggling vendors.", n: "Priya R." },
              { q: "Painted my mom's living room over a weekend. Clean lines, no mess, fair price.", n: "DeShawn B." },
              { q: "Texted on a Saturday morning. Got a quote in 20 minutes, detailed the same day.", n: "Hannah M." },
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
                <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  — {t.n}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 rounded-sm border border-foreground/10 bg-foreground p-10 text-background md:p-16">
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-background/60">
            Got a job?
          </div>
          <h2
            className="mt-3 max-w-2xl text-3xl md:text-5xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Reach the crew <span className="italic text-primary">directly.</span>
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
            >
              Start a request →
            </Link>
            <Link to="/services" className="text-sm text-background/60 hover:text-background">
              See the menu →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}