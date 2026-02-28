import Link from "next/link";
import { Button } from "@/components/ui/button";

/* ─────────────────────────────────────────────────────────────
   Certificate Mockup — shows the actual product output
   ───────────────────────────────────────────────────────────── */
function CertificateMockup() {
  return (
    <div className="relative mx-auto w-full max-w-xl mt-16 px-4 sm:px-0">
      {/* Floating badge overlay */}
      <div className="absolute -top-4 -right-2 sm:-right-8 z-20">
        <div className="flex items-center gap-1.5 bg-foreground text-background text-[11px] font-semibold px-3 py-1.5 rounded-full shadow-lg">
          <svg className="w-3 h-3 text-emerald-bright" viewBox="0 0 24 24" fill="currentColor">
            <path d="M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Generated from CSV in 0.8s
        </div>
      </div>

      {/* Row count pill */}
      <div className="absolute -left-2 sm:-left-8 top-8 z-20">
        <div className="bg-card border border-border rounded-xl px-3 py-2 shadow-md text-[11px]">
          <p className="text-muted-foreground">Processing</p>
          <p className="font-bold text-foreground text-lg leading-tight">248</p>
          <p className="text-muted-foreground">certificates</p>
        </div>
      </div>

      {/* The certificate card */}
      <div className="cert-float rounded-2xl overflow-hidden">
        <div
          className="relative bg-card border border-primary/20 rounded-2xl p-px"
          style={{ boxShadow: '0 0 0 1px oklch(0.50 0.17 155 / 0.08)' }}
        >
          {/* Certificate inner content */}
          <div className="bg-card rounded-2xl">
            {/* Top accent bar */}
            <div className="h-1 w-full rounded-t-2xl bg-gradient-to-r from-emerald-dim via-emerald-bright to-emerald-dim" />

            <div className="px-8 pt-6 pb-7">
              {/* Certificate header */}
              <div className="text-center mb-5">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 mb-3">
                  <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" strokeWidth="1.75" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.562.562 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                  </svg>
                </div>
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground">
                  Certificate of Achievement
                </p>
              </div>

              {/* Divider with emerald line */}
              <div className="flex items-center gap-3 mb-5">
                <div className="flex-1 h-px bg-border" />
                <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                <div className="flex-1 h-px bg-border" />
              </div>

              {/* Recipient */}
              <div className="text-center mb-4">
                <p className="text-[11px] text-muted-foreground mb-1">This certifies that</p>
                <p className="text-2xl font-bold tracking-tight text-foreground" style={{ fontFamily: 'Georgia, serif' }}>
                  Sarah Johnson
                </p>
                <p className="text-[12px] text-muted-foreground mt-1.5">has successfully completed</p>
                <p className="text-[15px] font-semibold text-foreground mt-1">
                  Advanced Web Development
                </p>
                <p className="text-[11px] text-primary font-medium mt-1.5">
                  March 2026 · With Distinction
                </p>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-3 my-4">
                <div className="flex-1 h-px bg-border" />
                <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                <div className="flex-1 h-px bg-border" />
              </div>

              {/* Signature row */}
              <div className="flex items-end justify-between">
                <div className="text-center">
                  <div className="w-24 h-px bg-foreground/20 mb-1.5" />
                  <p className="text-[10px] text-muted-foreground">Program Director</p>
                </div>
                {/* Seal */}
                <div className="w-12 h-12 rounded-full border-2 border-primary/30 flex items-center justify-center bg-primary/5">
                  <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
                    <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.5" className="text-primary/40" strokeDasharray="4 2" />
                    <text x="20" y="17" textAnchor="middle" className="text-primary" fill="currentColor" fontSize="5" fontWeight="bold">CERT</text>
                    <text x="20" y="24" textAnchor="middle" className="text-primary" fill="currentColor" fontSize="4">VERIFIED</text>
                  </svg>
                </div>
                <div className="text-center">
                  <div className="w-24 h-px bg-foreground/20 mb-1.5" />
                  <p className="text-[10px] text-muted-foreground">Lead Instructor</p>
                </div>
              </div>
            </div>

            {/* Bottom accent */}
            <div className="h-0.5 w-full rounded-b-2xl bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          </div>
        </div>
      </div>

      {/* CSV source label */}
      <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-20">
        <div className="flex items-center gap-2 bg-muted border border-border text-[11px] text-muted-foreground px-3 py-1.5 rounded-full shadow-sm whitespace-nowrap">
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
          </svg>
          recipients.csv &rarr; 248 certificates
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Scrolling trust marquee
   ───────────────────────────────────────────────────────────── */
const trustItems = [
  "CSV Import", "Drag & Drop Editor", "Bulk PNG Export",
  "Live Preview", "Duplicate Handling", "Custom Fonts",
  "High-Res Output", "ZIP Download", "Instant Generation",
  "CSV Import", "Drag & Drop Editor", "Bulk PNG Export",
  "Live Preview", "Duplicate Handling", "Custom Fonts",
  "High-Res Output", "ZIP Download", "Instant Generation",
];

/* ─────────────────────────────────────────────────────────────
   Page
   ───────────────────────────────────────────────────────────── */
export default function MarketingHome() {
  return (
    <div className="min-h-screen overflow-x-hidden">

      {/* ════════════════════════════════════════════════════
          HERO
         ════════════════════════════════════════════════════ */}
      <section className="relative px-6 lg:px-8 pt-20 pb-36 sm:pt-28 sm:pb-44">

        {/* Subtle radial background */}
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: 'radial-gradient(ellipse 80% 50% at 50% -20%, oklch(0.50 0.17 155 / 0.07), transparent)',
          }}
        />

        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1 text-xs font-medium text-primary mb-8 animate-fade-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-50" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Bulk certificate generation — no code needed
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-tight text-foreground leading-[1.04] animate-fade-up-delay-1">
            Turn your spreadsheet
            <br />
            <span className="text-gradient-emerald">into certificates.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-up-delay-2">
            Upload a CSV, drop in a template, map your fields — and generate
            hundreds of polished, individually-named certificates in under a minute.
          </p>

          {/* CTA row */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 animate-fade-up-delay-3">
            <Link href="/sign-up">
              <Button
                size="lg"
                className="h-12 px-7 text-sm font-semibold shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200"
              >
                Start generating free
                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Button>
            </Link>
            <Link href="/sign-in">
              <Button
                variant="outline"
                size="lg"
                className="h-12 px-7 text-sm font-medium hover:bg-accent/70 transition-colors"
              >
                Sign in
              </Button>
            </Link>
          </div>

          {/* Trust line */}
          <p className="mt-6 text-xs text-muted-foreground/60 animate-fade-up-delay-4">
            Free to start &nbsp;·&nbsp; No credit card &nbsp;·&nbsp; Export unlimited certificates
          </p>
        </div>

        {/* Certificate mockup */}
        <CertificateMockup />
      </section>

      {/* ════════════════════════════════════════════════════
          MARQUEE FEATURE STRIP
         ════════════════════════════════════════════════════ */}
      <div className="border-y border-border bg-muted/40 py-3 overflow-hidden">
        <div className="marquee-track flex items-center gap-0">
          {trustItems.map((item, i) => (
            <div key={i} className="flex items-center gap-6 px-6">
              <span className="text-[12px] font-medium text-muted-foreground whitespace-nowrap">{item}</span>
              <span className="w-1 h-1 rounded-full bg-primary/40 shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════════════════════════
          STATS
         ════════════════════════════════════════════════════ */}
      <section className="py-16 px-6 lg:px-8 scroll-reveal">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-border rounded-xl overflow-hidden shadow-sm">
            {[
              { number: "500+", label: "Certificates", sub: "generated in a single batch" },
              { number: "<60s", label: "Time to export", sub: "from CSV to ZIP download" },
              { number: "0", label: "Lines of code", sub: "no engineering required" },
            ].map((stat) => (
              <div key={stat.label} className="bg-card p-8 text-center">
                <p className="text-4xl font-bold text-primary tracking-tight">{stat.number}</p>
                <p className="text-[15px] font-semibold text-foreground mt-1">{stat.label}</p>
                <p className="text-sm text-muted-foreground mt-0.5">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          HOW IT WORKS
         ════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 px-6 lg:px-8 bg-muted/20 border-y border-border scroll-reveal">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">How it works</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              From spreadsheet to certificates —<br className="hidden sm:block" />
              <span className="text-muted-foreground font-normal">three steps.</span>
            </h2>
          </div>

          {/* Steps with connecting SVG line */}
          <div className="relative">
            {/* Connecting SVG line (desktop only) */}
            <div className="hidden md:block absolute top-8 left-[16.66%] right-[16.66%] -translate-y-1/2">
              <svg width="100%" height="2" className="overflow-visible">
                <line
                  x1="0%" y1="1" x2="100%" y2="1"
                  strokeWidth="2"
                  className="flow-line text-primary/40"
                  stroke="currentColor"
                />
              </svg>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              {[
                {
                  num: "1",
                  title: "Upload your CSV",
                  body: "Any spreadsheet works. We parse and validate every column — Name, Course, Date, whatever you need.",
                  icon: (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.75" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                    </svg>
                  ),
                },
                {
                  num: "2",
                  title: "Design your template",
                  body: "Upload a background image, then drag text fields to precisely position recipient data anywhere on the canvas.",
                  icon: (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.75" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763" />
                    </svg>
                  ),
                },
                {
                  num: "3",
                  title: "Generate & download",
                  body: "Preview with real data from row one. When you're happy, bulk-generate the entire batch and download as a ZIP.",
                  icon: (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.75" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 8.25H7.5a2.25 2.25 0 00-2.25 2.25v9a2.25 2.25 0 002.25 2.25h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25H15M9 12l3 3m0 0l3-3m-3 3V2.25" />
                    </svg>
                  ),
                },
              ].map((step, i) => (
                <div
                  key={step.num}
                  className="flex flex-col items-center text-center"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg mb-5">
                    {step.icon}
                  </div>
                  <p className="text-[15px] font-semibold text-foreground mb-2">{step.title}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">{step.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/sign-up">
              <Button className="h-11 px-7 text-sm font-semibold shadow-md">
                Try it now — it&apos;s free
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          FEATURES
         ════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 px-6 lg:px-8 scroll-reveal">
        <div className="mx-auto max-w-5xl">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Capabilities</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground max-w-sm">
                Built for volume.<br />
                <span className="text-muted-foreground font-normal">Ready for one.</span>
              </h2>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Whether you need one certificate or ten thousand, the workflow is the same — and it takes minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
            {[
              {
                title: "Smart CSV parsing",
                body: "Drop any CSV. We detect headers, validate types, handle empty rows, and give you a live data preview before you touch the editor.",
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.75" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
                  </svg>
                ),
              },
              {
                title: "Pixel-accurate canvas editor",
                body: "Drag, resize, and layer text fields directly on your certificate template. Set font, size, color, and alignment per field.",
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.75" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                ),
              },
              {
                title: "First-row preview",
                body: "Preview the real first-row data on your certificate before committing to a full batch. No surprises, no wasted exports.",
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.75" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
              },
              {
                title: "Named ZIP export",
                body: "Each certificate is saved as a PNG named after the recipient, with automatic duplicate handling. Download everything in one ZIP.",
                icon: (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.75" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 8.25H7.5a2.25 2.25 0 00-2.25 2.25v9a2.25 2.25 0 002.25 2.25h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25H15M9 12l3 3m0 0l3-3m-3 3V2.25" />
                  </svg>
                ),
              },
            ].map((feat, i) => (
              <div
                key={feat.title}
                className="group relative rounded-xl border border-border bg-card p-6 hover:border-primary/40 hover:shadow-md transition-all duration-200"
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                {/* Top accent line on hover */}
                <div className="absolute top-0 left-6 right-6 h-px bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-full" />

                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-200">
                  {feat.icon}
                </div>
                <h3 className="text-[15px] font-semibold text-foreground mb-2">{feat.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feat.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          SOCIAL PROOF / QUOTE
         ════════════════════════════════════════════════════ */}
      <section className="border-y border-border bg-muted/20 py-16 sm:py-20 px-6 lg:px-8 scroll-reveal">
        <div className="mx-auto max-w-3xl text-center">
          <svg className="w-8 h-8 text-primary/40 mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <p className="text-xl sm:text-2xl font-medium text-foreground leading-relaxed mb-6">
            &ldquo;We used to spend an entire afternoon generating certificates manually in Photoshop.
            CertGen replaced that with a 90-second workflow.&rdquo;
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
              A
            </div>
            <div className="text-left">
              <p className="text-[13px] font-semibold text-foreground">Aisha Okafor</p>
              <p className="text-[12px] text-muted-foreground">Training Coordinator, TechAcademy</p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          FINAL CTA
         ════════════════════════════════════════════════════ */}
      <section className="relative py-24 sm:py-32 px-6 lg:px-8 bg-primary overflow-hidden scroll-reveal">
        {/* Subtle grid pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, oklch(1 0 0 / 0.1) 0px, oklch(1 0 0 / 0.1) 1px, transparent 1px, transparent 48px),
              repeating-linear-gradient(90deg, oklch(1 0 0 / 0.1) 0px, oklch(1 0 0 / 0.1) 1px, transparent 1px, transparent 48px)`,
          }}
        />

        <div className="relative mx-auto max-w-2xl text-center">
          <p className="text-primary-foreground/60 text-xs font-bold uppercase tracking-widest mb-5">
            Get started today
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-primary-foreground mb-5 leading-tight">
            Your first batch
            <br />is one click away.
          </h2>
          <p className="text-primary-foreground/70 text-base mb-10 max-w-lg mx-auto leading-relaxed">
            Create a free account, upload your CSV, and generate your first
            certificate in under 5 minutes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/sign-up">
              <Button
                size="lg"
                className="h-12 px-8 text-sm font-semibold bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-200"
              >
                Create free account
              </Button>
            </Link>
            <Link href="/sign-in">
              <Button
                variant="ghost"
                size="lg"
                className="h-12 px-7 text-sm font-medium text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
              >
                Sign in instead
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          FOOTER
         ════════════════════════════════════════════════════ */}
      <footer className="border-t border-border py-8 px-6">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-primary-foreground" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-[13px] font-semibold text-foreground">CertGen</span>
          </div>
          <p className="text-[12px] text-muted-foreground">© 2026 CertGen. All rights reserved.</p>
          <div className="flex items-center gap-1.5 text-[12px] text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            All systems operational
          </div>
        </div>
      </footer>

    </div>
  );
}
