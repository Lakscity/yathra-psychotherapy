import Link from "next/link";
import { SITE } from "@/lib/seo";
import { WebSiteSchema } from "@/components/seo/website-schema";

export default function Home() {
  return (
    <>
      <WebSiteSchema />
      <Hero />
      <WhatYathraMeans />
      <FinalCta />
    </>
  );
}

function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-8 pb-16 md:pt-16 md:pb-24">
      <div className="grid gap-8 md:grid-cols-[1.05fr_1fr] md:gap-12 md:items-stretch">
        <div className="flex flex-col justify-center">
          <Eyebrow>Therapy · A journey in Tamil</Eyebrow>
          <h1 className="mt-5 font-serif text-5xl leading-[1.05] tracking-tight text-charcoal md:text-6xl">
            Therapy that holds{" "}
            <span className="italic font-medium">all</span> of who you are.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal/80">
            Warm, culturally grounded psychotherapy for children, youth, and
            adults — delivered virtually across Ontario. A space where your
            story, your languages, and your lineage are welcomed.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-base font-medium text-cream transition-colors hover:bg-terracotta/90"
            >
              Book a free consult
              <span aria-hidden>→</span>
            </a>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-6 py-3 text-base font-medium text-charcoal transition-colors hover:bg-charcoal/[0.04]"
            >
              Meet Vaveena
            </Link>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-charcoal/70">
            <li>Accepting new clients</li>
            <li aria-hidden>·</li>
            <li>Virtual across Ontario</li>
            <li aria-hidden>·</li>
            <li>English · தமிழ் welcomed</li>
          </ul>
        </div>

        <div className="relative overflow-hidden rounded-[1.5rem] bg-ink p-8 md:p-10 min-h-80 md:min-h-[26rem]">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-terracotta/30 blur-3xl"
          />
          <div className="relative flex h-full flex-col justify-end gap-3 text-cream">
            <p className="text-xs uppercase tracking-[0.2em] text-cream/60">
              Free 15-min consult · No obligation
            </p>
            <p className="font-serif text-2xl leading-snug">
              The first step is the hardest. You don&apos;t have to take it
              alone.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatYathraMeans() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <div>
          <Eyebrow>What Yathra means</Eyebrow>
          <h2 className="mt-5 font-serif text-4xl leading-[1.1] tracking-tight text-charcoal md:text-5xl">
            <span className="italic font-medium">Yathra</span> — the journey,
            and the one who walks beside you.
          </h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-charcoal/80">
          <p>
            <span className="font-serif italic">Yathra</span> (யாத்ரா) is Tamil
            and Sanskrit for <em>journey</em>. It carries the sense of a path
            taken with purpose — pilgrimage, passage, a moving forward that
            keeps faith with where you came from.
          </p>
          <p>
            Therapy here borrows that frame. Your story has a direction, even
            when it doesn&apos;t feel like it. My role is to walk a part of
            that path with you — listening for what you carry, what you&apos;ve
            outgrown, and what wants to come next.
          </p>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 md:py-20">
      <div className="relative overflow-hidden rounded-[1.5rem] bg-ink p-8 md:p-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-terracotta/25 blur-3xl"
        />
        <div className="relative grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-center">
          <div>
            <Eyebrow tone="cream">Ready when you are</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl leading-[1.1] tracking-tight text-cream md:text-4xl">
              The first step is the hardest. You don&apos;t have to take it
              alone.
            </h2>
            <p className="mt-5 max-w-md text-cream/80">
              Book a free 15-minute consultation directly through my Jane
              booking page. I&apos;ll reach out within one business day.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-7 py-4 text-base font-medium text-cream transition-colors hover:bg-terracotta/90 md:w-auto"
            >
              Book on Jane
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Eyebrow({
  children,
  tone = "default",
}: {
  children: React.ReactNode;
  tone?: "default" | "cream";
}) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] ${
        tone === "cream" ? "text-terracotta" : "text-terracotta"
      }`}
    >
      <span
        aria-hidden
        className={`h-px w-8 ${tone === "cream" ? "bg-cream/40" : "bg-terracotta/60"}`}
      />
      {children}
    </p>
  );
}
