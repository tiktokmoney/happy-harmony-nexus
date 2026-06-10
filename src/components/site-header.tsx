import { Link } from "@tanstack/react-router";

const NAV = [
  { label: "Home", to: "/" as const },
  { label: "Services", to: "/services" as const },
  { label: "About", to: "/about" as const },
  { label: "Contact", to: "/contact" as const },
];

export function SiteHeader({
  onBook,
  bookHref = "/contact",
}: {
  /** If provided, "Book the crew" runs this handler (opens a dialog, etc). */
  onBook?: () => void;
  /** Otherwise the button links here. */
  bookHref?: "/contact";
}) {
  return (
    <header className="relative z-20 mx-auto flex max-w-[1400px] items-center justify-between px-6 py-6 lg:px-10">
      <Link to="/" className="flex items-center gap-3">
        <svg width="34" height="34" viewBox="0 0 40 40" className="text-foreground">
          <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeWidth="1" />
          <text
            x="20"
            y="26"
            textAnchor="middle"
            fontFamily="Fraunces, serif"
            fontSize="18"
            fontWeight="600"
            fill="currentColor"
            fontStyle="italic"
          >
            s
          </text>
          <text
            x="28"
            y="14"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="6"
            fill="currentColor"
          >
            &amp;m
          </text>
        </svg>
        <div className="leading-tight">
          <div className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
            Est. 2013 · Atlanta
          </div>
          <div className="text-sm font-semibold tracking-wide">S&amp;M Enterprises</div>
        </div>
      </Link>

      <nav className="hidden items-center gap-10 text-sm text-muted-foreground md:flex">
        {NAV.map((l, i) => (
          <Link
            key={l.label}
            to={l.to}
            activeOptions={{ exact: true }}
            activeProps={{ className: "text-foreground" }}
            className="group relative transition-colors hover:text-foreground"
          >
            <span className="mr-2 font-mono text-[10px] text-foreground/40">
              0{i + 1}
            </span>
            {l.label}
          </Link>
        ))}
      </nav>

      {onBook ? (
        <button
          type="button"
          onClick={onBook}
          className="group relative inline-flex cursor-pointer items-center gap-3 rounded-full bg-foreground px-1 py-1 pl-5 text-sm font-medium text-background"
        >
          Book the crew
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:rotate-45">
            ↗
          </span>
        </button>
      ) : (
        <Link
          to={bookHref}
          className="group relative inline-flex items-center gap-3 rounded-full bg-foreground px-1 py-1 pl-5 text-sm font-medium text-background"
        >
          Book the crew
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:rotate-45">
            ↗
          </span>
        </Link>
      )}
    </header>
  );
}