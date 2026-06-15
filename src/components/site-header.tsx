import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";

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
  const [open, setOpen] = useState(false);
  return (
    <header className="relative z-20 mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-5 py-5 sm:px-6 sm:py-6 lg:px-10">
      <Link to="/" className="flex min-w-0 items-center gap-3">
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
        <div className="min-w-0 leading-tight">
          <div className="hidden text-[11px] uppercase tracking-[0.28em] text-muted-foreground sm:block">
            Est. 2013 · Atlanta
          </div>
          <div className="truncate text-sm font-semibold tracking-wide">S&amp;M Enterprises</div>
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

      <div className="flex shrink-0 items-center gap-2">
        {onBook ? (
          <button
            type="button"
            onClick={onBook}
            className="group relative hidden cursor-pointer items-center gap-3 rounded-full bg-foreground px-1 py-1 pl-5 text-sm font-medium text-background sm:inline-flex"
          >
            Book the crew
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:rotate-45">
              ↗
            </span>
          </button>
        ) : (
          <Link
            to={bookHref}
            className="group relative hidden items-center gap-3 rounded-full bg-foreground px-1 py-1 pl-5 text-sm font-medium text-background sm:inline-flex"
          >
            Book the crew
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:rotate-45">
              ↗
            </span>
          </Link>
        )}

        {/* Mobile menu trigger */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            aria-label="Open menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 text-foreground md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </SheetTrigger>
          <SheetContent side="right" className="w-[82%] max-w-sm bg-background p-0">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <div className="flex h-full flex-col">
              <div className="border-b border-foreground/10 px-6 py-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  S&amp;M Enterprises
                </div>
                <div className="mt-1 text-sm text-foreground">Est. 2013 · Atlanta</div>
              </div>
              <nav className="flex flex-1 flex-col px-2 py-4">
                {NAV.map((l, i) => (
                  <Link
                    key={l.label}
                    to={l.to}
                    activeOptions={{ exact: true }}
                    activeProps={{ className: "text-foreground bg-foreground/[0.04]" }}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-4 rounded-md px-4 py-3 text-base text-muted-foreground transition-colors hover:bg-foreground/[0.04] hover:text-foreground"
                  >
                    <span className="font-mono text-[10px] text-foreground/40">
                      0{i + 1}
                    </span>
                    {l.label}
                  </Link>
                ))}
              </nav>
              <div className="border-t border-foreground/10 p-6">
                {onBook ? (
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      onBook();
                    }}
                    className="group flex w-full items-center justify-between rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background"
                  >
                    Book the crew
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      ↗
                    </span>
                  </button>
                ) : (
                  <Link
                    to={bookHref}
                    onClick={() => setOpen(false)}
                    className="group flex w-full items-center justify-between rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background"
                  >
                    Book the crew
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      ↗
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}