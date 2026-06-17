import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — S&M Enterprises" },
      {
        name: "description",
        content:
          "Text, call, or email S&M Enterprises in Atlanta. Mobile detailing, lawncare, gutters, painting and more.",
      },
      { property: "og:title", content: "Contact — S&M Enterprises" },
      {
        property: "og:description",
        content: "Reach the crew — text, call, or email. Atlanta, GA.",
      },
    ],
  }),
  component: ContactPage,
});

const CONTACT_METHODS = [
  { id: "text", label: "Text" },
  { id: "call", label: "Call" },
  { id: "email", label: "Email" },
] as const;
type ContactMethod = (typeof CONTACT_METHODS)[number]["id"];

const schema = z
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
      if (!v.phone || v.phone.length < 7)
        ctx.addIssue({ code: "custom", path: ["phone"], message: "Phone is required" });
      if (v.method === "text" && !v.consentSms)
        ctx.addIssue({ code: "custom", path: ["consentSms"], message: "SMS consent required" });
      if (v.method === "call" && !v.consentCall)
        ctx.addIssue({ code: "custom", path: ["consentCall"], message: "Call consent required" });
    }
    if (v.method === "email") {
      if (!v.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email))
        ctx.addIssue({ code: "custom", path: ["email"], message: "Valid email required" });
    }
  });

function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-foreground" style={{ fontFamily: "var(--font-sans)" }}>
      <SiteHeader />

      <section className="mx-auto grid max-w-[1200px] gap-12 px-6 pt-10 pb-20 lg:grid-cols-2 lg:px-10">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            Get in touch
          </div>
          <h1 className="mt-3 text-4xl md:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
            Text, call, or <span className="italic text-primary">email the crew.</span>
          </h1>
          <p className="mt-4 max-w-md text-sm text-muted-foreground">
            Tell us what you need and when. We'll come back with a time and a number.
          </p>

          <div className="mt-10 space-y-6">
            <div className="rounded-sm border border-foreground/10 bg-foreground/[0.02] p-6">
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Studio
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
                Spring/summer until 8pm. Fall/winter wraps at 7. 8pm by appointment only.
              </p>
            </div>
          </div>
        </div>

        <ContactForm />
      </section>

      {/* What to expect */}
      <section className="mx-auto max-w-[1200px] px-6 pb-20 lg:px-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          What happens next
        </div>
        <h2
          className="mt-3 max-w-2xl text-3xl md:text-4xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          After you hit send, <span className="italic text-primary">here's the deal.</span>
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { n: "01", t: "We reach back fast", b: "Texts and calls during business hours usually inside the hour. Emails by end of day." },
            { n: "02", t: "Quick scope chat", b: "A couple questions about the vehicle or property so the quote is real, not a guess." },
            { n: "03", t: "Time on the calendar", b: "Pick a slot that works — mobile to you or meet at the lot. Confirmation comes by text." },
          ].map((s) => (
            <div key={s.n} className="rounded-sm border border-foreground/10 bg-foreground/[0.02] p-6">
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Step {s.n}
              </div>
              <div
                className="mt-3 text-lg text-foreground"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {s.t}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{s.b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Service area */}
      <section className="mx-auto grid max-w-[1200px] gap-10 px-6 pb-20 lg:grid-cols-2 lg:px-10">
        <div className="overflow-hidden rounded-sm border border-foreground/10">
          <iframe
            title="612 Lee St SW, Atlanta GA"
            src="https://www.google.com/maps?q=612+Lee+St+SW+Atlanta+GA+30310&output=embed"
            className="h-[360px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            Where we work
          </div>
          <h2
            className="mt-3 text-3xl md:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Atlanta and the <span className="italic text-primary">surrounding metro.</span>
          </h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Studio is at 612 Lee St SW, 30310. We cover most of metro Atlanta same-week. Past
            about 25 miles we add a small trip fee, always quoted up front.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-2 text-sm text-foreground">
            {[
              "West End",
              "Cascade",
              "East Atlanta",
              "Decatur",
              "Sandy Springs",
              "East Point",
              "College Park",
              "Smyrna",
            ].map((c) => (
              <li key={c} className="flex items-center gap-2">
                <span className="h-px w-3 bg-foreground/30" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quick FAQ */}
      {/* Direct lines */}
      <section className="mx-auto max-w-[1200px] px-6 pb-20 lg:px-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          Direct lines
        </div>
        <h2
          className="mt-3 max-w-2xl text-3xl md:text-4xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Skip the form. <span className="italic text-primary">Reach us directly.</span>
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { t: "Text", v: "(404) 555-0142", h: "sms:+14045550142", n: "Fastest. Replies in order." },
            { t: "Call", v: "(404) 555-0142", h: "tel:+14045550142", n: "Mon–Fri 10–7, Sat–Sun 12–8." },
            { t: "Email", v: "crew@sm-enterprises.com", h: "mailto:crew@sm-enterprises.com", n: "Replies same business day." },
          ].map((c) => (
            <a
              key={c.t}
              href={c.h}
              className="group block rounded-sm border border-foreground/10 bg-foreground/[0.02] p-6 transition-colors hover:border-primary/40 hover:bg-foreground/[0.04]"
            >
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {c.t}
              </div>
              <div
                className="mt-3 text-xl text-foreground group-hover:text-primary"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {c.v}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{c.n}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Availability strip */}
      <section className="mx-auto max-w-[1200px] px-6 pb-20 lg:px-10">
        <div className="grid gap-6 rounded-sm border border-foreground/10 bg-foreground/[0.02] p-8 md:grid-cols-4 md:p-10">
          {[
            { k: "Same week", l: "Most bookings" },
            { k: "< 1 hr", l: "Avg text reply" },
            { k: "40°F+", l: "Detail temp floor" },
            { k: "25 mi", l: "No trip fee" },
          ].map((s) => (
            <div key={s.l}>
              <div
                className="text-3xl text-foreground md:text-4xl"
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
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-24 lg:px-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          Before you ask
        </div>
        <h2
          className="mt-3 text-3xl md:text-4xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          The usual <span className="italic text-primary">questions.</span>
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[
            { q: "Fastest way to reach you?", a: "Text. We monitor the line all day and reply in order." },
            { q: "Same-day work?", a: "Often, especially Tue–Thu and during the Jan–Feb slow season." },
            { q: "Payment options?", a: "Cash, card, Zelle, or CashApp. Payment after the job, not before." },
            { q: "After-hours requests?", a: "Drop the message — we read it first thing next morning and confirm a time." },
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
      </section>
    </main>
  );
}

function ContactForm() {
  const [method, setMethod] = useState<ContactMethod>("text");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) errs[String(issue.path[0])] = issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setServerError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/public/contact-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || "Submission failed");
      }
      setSubmitted(true);
    } catch (err: any) {
      setServerError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-sm border border-foreground/10 bg-foreground/[0.03] p-8">
        <div className="text-2xl text-foreground" style={{ fontFamily: "var(--font-display)" }}>
          We got it.
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          Thanks — the crew will reach out shortly to confirm.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-sm border border-foreground/10 bg-foreground/[0.02] p-6 md:p-8"
    >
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
          maxLength={200}
          placeholder="e.g. Mobile detail — SUV"
          className="w-full rounded-sm border border-foreground/15 bg-transparent px-3 py-2 text-sm outline-none focus:border-primary"
        />
      </div>

      <div>
        <label className="mb-1 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          Notes (optional)
        </label>
        <textarea
          name="message"
          rows={4}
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
      {errors.consentSms && <p className="-mt-2 text-xs text-destructive">{errors.consentSms}</p>}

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

      {serverError && (
        <p className="text-xs text-destructive">{serverError}</p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
      >
        {submitting ? "Sending…" : <>Send request <span>→</span></>}
      </button>
    </form>
  );
}