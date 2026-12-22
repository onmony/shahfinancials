import { useState } from "react";
import { Star, CheckCircle2, ArrowRight } from "lucide-react";
import { SEVEN_STARS } from "../lib/data";
import { useReveal } from "../lib/useReveal";
import { PrimaryCta } from "./Cta";

interface SevenStarsRailProps {
  onDiscussStar: (starSummary: string) => void;
}

export function SevenStarsRail({ onDiscussStar }: SevenStarsRailProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { ref, visible } = useReveal();
  const activeStar = SEVEN_STARS[activeIndex];

  return (
    <section
      id="seven-stars"
      className="py-10 sm:py-14 border-b"
      style={{
        background: "var(--sf-band-warm)",
        borderColor: "var(--sf-border)",
      }}
    >
      <div
        ref={ref}
        className={
          "mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10 space-y-8 sf-reveal " +
          (visible ? "sf-reveal-visible" : "")
        }
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <p
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--sf-eyebrow)" }}
            >
              <Star className="size-3.5 fill-current" aria-hidden="true" />
              Our Signature Framework
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold" style={{ color: "var(--sf-ink)" }}>
              The 7 Stars of Financial Freedom
            </h2>
            <p className="text-sm sm:text-base" style={{ color: "var(--sf-ink-2)" }}>
              Select any Star below to see how we structure family wealth calmly — from emergency buffers to
              multi-generational continuity.
            </p>
          </div>
          <p className="text-xs font-semibold tabular-nums" style={{ color: "var(--sf-ink-muted)" }}>
            Star {activeStar.number} of 7 · Interactive Roadmap
          </p>
        </div>

        {/* Wealthy-style Active Left-Bar Rail + Swapping Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Interactive Rail */}
          <div
            role="tablist"
            aria-label="The 7 Stars of Financial Freedom"
            className="lg:col-span-5 space-y-2"
          >
            {SEVEN_STARS.map((star, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={star.number}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className="w-full text-left rounded-xl px-4 py-3.5 border transition-all duration-200 flex items-center gap-3.5 cursor-pointer relative overflow-hidden"
                  style={{
                    backgroundColor: active ? "var(--sf-rail-active-bg)" : "var(--sf-card)",
                    borderColor: active ? "var(--sf-rail-bar)" : "var(--sf-border)",
                  }}
                >
                  {/* Luminous Left Accent Bar */}
                  <span
                    className="absolute left-0 top-0 bottom-0 w-1 transition-opacity duration-200"
                    style={{
                      backgroundColor: "var(--sf-rail-bar)",
                      opacity: active ? 1 : 0,
                    }}
                    aria-hidden="true"
                  />
                  <span
                    className="flex size-8 shrink-0 items-center justify-center rounded-lg font-display text-xs font-bold tabular-nums"
                    style={{
                      backgroundColor: active ? "var(--sf-rail-bar)" : "var(--sf-card-soft)",
                      color: active ? "var(--sf-cta-fg)" : "var(--sf-ink-muted)",
                    }}
                  >
                    ★{star.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className="font-display text-sm sm:text-base font-bold truncate"
                      style={{ color: "var(--sf-ink)" }}
                    >
                      Star {star.number}: {star.name}
                    </p>
                    <p className="text-xs truncate" style={{ color: "var(--sf-ink-muted)" }}>
                      {star.tagline}
                    </p>
                  </div>
                  <ArrowRight
                    className="size-4 shrink-0 transition-transform duration-200"
                    style={{
                      color: active ? "var(--sf-eyebrow)" : "var(--sf-ink-muted)",
                      transform: active ? "translateX(2px)" : "none",
                      opacity: active ? 1 : 0.45,
                    }}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Swapping Detail Panel */}
          <div
            role="tabpanel"
            key={activeStar.number}
            className="lg:col-span-7 rounded-2xl border p-6 sm:p-8 space-y-6 shadow-xl"
            style={{
              backgroundColor: "var(--sf-card)",
              borderColor: "var(--sf-border-strong)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold"
                style={{
                  backgroundColor: "var(--sf-gold-soft)",
                  color: "var(--sf-eyebrow)",
                }}
              >
                <Star className="size-3.5 fill-current" aria-hidden="true" />
                Star {activeStar.number} of 7 · {activeStar.name}
              </span>
              <div className="flex items-center gap-1" aria-hidden="true">
                {SEVEN_STARS.map((s, i) => (
                  <span
                    key={s.number}
                    className="h-1.5 rounded-full transition-all duration-200"
                    style={{
                      width: i === activeIndex ? "20px" : "6px",
                      backgroundColor: i === activeIndex ? "var(--sf-rail-bar)" : "var(--sf-border)",
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold" style={{ color: "var(--sf-ink)" }}>
                {activeStar.tagline}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--sf-ink-2)" }}>
                {activeStar.whatItBuilds}
              </p>
            </div>

            <div
              className="rounded-xl p-4 sm:p-5 border space-y-1.5"
              style={{
                backgroundColor: "var(--sf-emerald-soft)",
                borderColor: "var(--sf-border-strong)",
              }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--sf-emerald)" }}>
                What This Means For Your Family
              </p>
              <p className="text-sm sm:text-base font-medium" style={{ color: "var(--sf-ink)" }}>
                {activeStar.familyOutcome}
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--sf-ink-muted)" }}>
                What We Check Together
              </p>
              <ul className="space-y-2">
                {activeStar.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--sf-ink-2)" }}>
                    <CheckCircle2
                      className="size-4 shrink-0 mt-0.5"
                      style={{ color: "var(--sf-emerald)" }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t" style={{ borderColor: "var(--sf-border)" }}>
              <PrimaryCta
                onClick={() =>
                  onDiscussStar(
                    "7 Stars Focus: Star " + activeStar.number + " (" + activeStar.name + ") — " + activeStar.tagline
                  )
                }
                className="px-5 py-3 text-sm"
              >
                Discuss Star {activeStar.number} in Your 15-Min Call
              </PrimaryCta>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % SEVEN_STARS.length)}
                className="text-xs sm:text-sm font-semibold hover:underline underline-offset-4 cursor-pointer"
                style={{ color: "var(--sf-eyebrow)" }}
              >
                Next: Star {SEVEN_STARS[(activeIndex + 1) % SEVEN_STARS.length].number} ({SEVEN_STARS[(activeIndex + 1) % SEVEN_STARS.length].name}) →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
