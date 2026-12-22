import { Star, ShieldCheck, ExternalLink, PlayCircle, User } from "lucide-react";
import {
  BRAND,
  GOOGLE_REVIEWS,
  TRANSPARENCY_POINTS,
  type VerifiedReviewCard,
} from "../lib/data";
import { useReveal } from "../lib/useReveal";

function ReviewCard({ item }: { item: VerifiedReviewCard }) {
  return (
    <article
      className="w-[310px] sm:w-[360px] shrink-0 snap-start rounded-2xl border p-5 space-y-3.5 flex flex-col justify-between"
      style={{
        backgroundColor: "var(--sf-card)",
        borderColor: "var(--sf-border)",
      }}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-0.5" aria-label={item.stars + " out of 5 stars"}>
            {Array.from({ length: item.stars }).map((_, i) => (
              <Star key={i} className="size-3.5 fill-current text-[#F5B942]" aria-hidden="true" />
            ))}
          </div>
          <span
            className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
            style={{
              backgroundColor: "var(--sf-emerald-soft)",
              color: "var(--sf-emerald)",
            }}
          >
            {item.topic}
          </span>
        </div>
        <p className="text-xs sm:text-sm leading-relaxed line-clamp-4" style={{ color: "var(--sf-ink-2)" }}>
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      <div className="flex items-center gap-2.5 pt-2 border-t" style={{ borderColor: "var(--sf-border)" }}>
        <span
          className="flex size-8 shrink-0 items-center justify-center rounded-full font-display text-xs font-bold"
          style={{
            backgroundColor: "var(--sf-gold-soft)",
            color: "var(--sf-eyebrow)",
          }}
        >
          {item.initials}
        </span>
        <div className="min-w-0">
          <p className="text-xs sm:text-sm font-bold truncate" style={{ color: "var(--sf-ink)" }}>
            {item.author}
          </p>
          <p className="text-[11px]" style={{ color: "var(--sf-ink-muted)" }}>
            {item.contextLabel}
          </p>
        </div>
      </div>
    </article>
  );
}

export function TrustReviewsFounders() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="founders-reviews"
      className="py-10 sm:py-14 border-b space-y-12"
      style={{
        backgroundColor: "var(--sf-band-a)",
        borderColor: "var(--sf-border)",
      }}
    >
      {/* FundsIndia-style 2-Row Opposite-Direction Google Review Scroller */}
      <div
        ref={ref}
        className={"space-y-6 sf-reveal " + (visible ? "sf-reveal-visible" : "")}
      >
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div
              className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full px-3.5 py-1.5 text-xs font-bold border"
              style={{
                backgroundColor: "var(--sf-card)",
                borderColor: "var(--sf-border-strong)",
                color: "var(--sf-ink)",
              }}
            >
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span className="font-display font-extrabold" style={{ color: "var(--sf-emerald)" }}>G</span>
                <span>Google Reviews</span>
              </span>
              <span className="inline-flex items-center gap-1 whitespace-nowrap" style={{ color: "var(--sf-gold)" }}>
                <Star className="size-3.5 fill-current" aria-hidden="true" />
                {GOOGLE_REVIEWS.summaryLabel}
              </span>
              <span className="tabular-nums whitespace-nowrap" style={{ color: "var(--sf-ink-2)" }}>
                {GOOGLE_REVIEWS.countLabel}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold" style={{ color: "var(--sf-ink)" }}>
              What families say on Google
            </h2>
          </div>
          <p className="text-xs" style={{ color: "var(--sf-ink-muted)" }}>
            Hover or focus any card to pause · Verified Google client reviews
          </p>
        </div>

        {/* Row 1: Leftward */}
        <div className="sf-marquee-viewport" aria-label="Verified Google reviews row 1">
          <div className="sf-marquee-track px-5 sm:px-0">
            {GOOGLE_REVIEWS.rowOne.map((item) => (
              <ReviewCard key={item.id} item={item} />
            ))}
            {GOOGLE_REVIEWS.rowOne.map((item) => (
              <div key={item.id + "-clone"} className="sf-marquee-clone contents" aria-hidden="true">
                <ReviewCard item={item} />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Rightward */}
        <div className="sf-marquee-viewport" aria-label="Verified Google reviews row 2">
          <div className="sf-marquee-track-reverse px-5 sm:px-0">
            {GOOGLE_REVIEWS.rowTwo.map((item) => (
              <ReviewCard key={item.id} item={item} />
            ))}
            {GOOGLE_REVIEWS.rowTwo.map((item) => (
              <div key={item.id + "-clone"} className="sf-marquee-clone contents" aria-hidden="true">
                <ReviewCard item={item} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Founders + Transparent Fee Disclosure */}
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Prakash */}
          <div
            className="lg:col-span-4 rounded-2xl border p-6 space-y-4"
            style={{ backgroundColor: "var(--sf-card)", borderColor: "var(--sf-border)" }}
          >
            <div className="flex items-center gap-3.5">
              <div
                className="flex size-14 shrink-0 items-center justify-center rounded-2xl border"
                style={{
                  backgroundColor: "var(--sf-card-soft)",
                  borderColor: "var(--sf-border-strong)",
                  color: "var(--sf-eyebrow)",
                }}
                aria-label="Founder portrait placeholder"
              >
                <User className="size-7" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold" style={{ color: "var(--sf-ink)" }}>
                  {BRAND.registrations.prakash.name}
                </h3>
                <p className="text-xs font-semibold" style={{ color: "var(--sf-eyebrow)" }}>
                  {BRAND.registrations.prakash.role} · {BRAND.registrations.prakash.credentials}
                </p>
                <p className="text-[11px] tabular-nums" style={{ color: "var(--sf-ink-muted)" }}>
                  {BRAND.registrations.prakash.arn} · EUIN {BRAND.registrations.prakash.euin}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--sf-ink-2)" }}>
              {BRAND.registrations.prakash.bio}
            </p>
          </div>

          {/* Darshini */}
          <div
            className="lg:col-span-4 rounded-2xl border p-6 space-y-4"
            style={{ backgroundColor: "var(--sf-card)", borderColor: "var(--sf-border)" }}
          >
            <div className="flex items-center gap-3.5">
              <div
                className="flex size-14 shrink-0 items-center justify-center rounded-2xl border"
                style={{
                  backgroundColor: "var(--sf-card-soft)",
                  borderColor: "var(--sf-border-strong)",
                  color: "var(--sf-emerald)",
                }}
                aria-label="Founder portrait placeholder"
              >
                <User className="size-7" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold" style={{ color: "var(--sf-ink)" }}>
                  {BRAND.registrations.darshini.name}
                </h3>
                <p className="text-xs font-semibold" style={{ color: "var(--sf-emerald)" }}>
                  {BRAND.registrations.darshini.role} · {BRAND.registrations.darshini.credentials}
                </p>
                <p className="text-[11px] tabular-nums" style={{ color: "var(--sf-ink-muted)" }}>
                  {BRAND.registrations.darshini.arn} · EUIN {BRAND.registrations.darshini.euin}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--sf-ink-2)" }}>
              {BRAND.registrations.darshini.bio}
            </p>
          </div>

          {/* Founder About Video Placeholder */}
          <div
            className="lg:col-span-4 rounded-2xl border p-6 flex flex-col justify-between gap-4"
            style={{
              backgroundColor: "var(--sf-card-soft)",
              borderColor: "var(--sf-border-strong)",
            }}
          >
            <div className="space-y-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold"
                style={{ backgroundColor: "var(--sf-gold-soft)", color: "var(--sf-eyebrow)" }}
              >
                <PlayCircle className="size-3.5" aria-hidden="true" />
                Founder Introduction Video
              </span>
              <h3 className="font-display text-lg font-bold" style={{ color: "var(--sf-ink)" }}>
                Meet Prakash &amp; Darshini in 90 Seconds
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--sf-ink-2)" }}>
                A short founder welcome film from our Begumpet, Hyderabad office explaining how we work with families
                and why calm discipline beats chasing trends.
              </p>
            </div>
            <div
              className="rounded-xl border border-dashed px-4 py-3 text-xs font-medium text-center"
              style={{ borderColor: "var(--sf-border)", color: "var(--sf-ink-muted)" }}
            >
              Founder video slot ready · Official portrait &amp; film to be added
            </div>
          </div>
        </div>

        {/* How We're Paid Transparency Strip */}
        <div
          className="rounded-2xl border p-6 sm:p-7 space-y-5"
          style={{
            backgroundColor: "var(--sf-card)",
            borderColor: "var(--sf-border)",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-5" style={{ color: "var(--sf-emerald)" }} aria-hidden="true" />
              <h3 className="font-display text-lg sm:text-xl font-bold" style={{ color: "var(--sf-ink)" }}>
                How We&apos;re Paid — Full AMFI Transparency
              </h3>
            </div>
            <a
              href={BRAND.commissionDisclosureUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline underline-offset-4"
              style={{ color: "var(--sf-eyebrow)" }}
            >
              Read Official Commission Disclosure
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TRANSPARENCY_POINTS.map((pt) => (
              <div
                key={pt.title}
                className="rounded-xl border p-4 space-y-1.5"
                style={{
                  backgroundColor: "var(--sf-card-soft)",
                  borderColor: "var(--sf-border)",
                }}
              >
                <p className="text-sm font-bold" style={{ color: "var(--sf-ink)" }}>
                  {pt.title}
                </p>
                <p className="text-xs leading-relaxed" style={{ color: "var(--sf-ink-2)" }}>
                  {pt.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
