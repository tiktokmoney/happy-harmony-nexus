import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — S&M Enterprises" },
      { name: "description", content: "Full service menu coming soon." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-center text-foreground">
      <div>
        <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          Coming soon
        </div>
        <h1
          className="text-4xl md:text-6xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Full service menu — <span className="italic text-primary">on the way.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm text-muted-foreground">
          Detailed pricing, packages, and gallery for every service we offer. In the meantime, head
          back home and start a request.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          ← Back home
        </Link>
      </div>
    </main>
  );
}