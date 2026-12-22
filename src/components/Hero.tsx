import { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  Award,
  Star,
  Globe2,
  MessageCircle,
  Phone,
  Clock,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { BRAND } from "../lib/data";
import { calcCostOfDelay, formatInrCompact, formatInrFull } from "../lib/finance";
import { openTrackedWhatsApp, trackCallClick } from "../lib/transport";
import { CtaReassurance, PrimaryCta, SecondaryCta } from "./Cta";
import { prefersReducedMotion, subscribeScroll } from "../lib/scrollEngine";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  onOpenDelayTab: (targetCorpus: number) => void;
}

const QUICK_CORPUS_OPTIONS = [
  { label: "₹50 L", value: 5000000 },
  { label: "₹1 Cr", value: 10000000 },
  { label: "₹2 Cr", value: 20000000 },
];

export function Hero({ onNavigate, onOpenDelayTab }: HeroProps) {
  const heroInnerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return subscribeScroll(() => {
      const el = heroInnerRef.current;
      if (!el) return;
      if (prefersReducedMotion()) {
        el.style.transform = "";
        return;
      }
      const sy = Math.max(0, window.scrollY || 0);
      const t = Math.min(1, sy / 600);
      // Gentle depth only; hero text never dims.
      el.style.transform = "translate3d(0, " + (t * -22).toFixed(1) + "px, 0)";
    });
  }, []);
  const [targetCorpus, setTargetCorpus] = useState(10000000);
  const scenarios = calcCostOfDelay(targetCorpus, 12, 15);
  const today = scenarios[0];
  const wait3 = scenarios[2];
  const wait5 = scenarios[3];

  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b"
      style={{
        background: "var(--sf-band-hero)",
        borderColor: "var(--sf-border)",
      }}
    >
      {/* Wealthy-inspired subtle ambient dot grid */}
      <div className="sf-hero-dots pointer-events-none absolute inset-0 opacity-75" aria-hidden="true" />

      <div
        ref={heroInnerRef}
        data-scrub-group
        className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10 pt-10 sm:pt-14 pb-10 sm:pb-12"
        style={{ transition: "none" }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Copy + 2 Sharp CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div
              data-scrub
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold border"
              style={{
                backgroundColor: "var(--sf-gold-soft)",
                borderColor: "var(--sf-border-strong)",
                color: "var(--sf-eyebrow)",
              }}
            >
              <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
              CFP &amp; QPFP Led · Hyderabad &amp; NRI Families
            </div>

            <h1
              data-scrub
              className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold leading-[1.09] tracking-tight"
              style={{ color: "var(--sf-ink)" }}
            >
              Calm, goal-linked wealth management for families who want{" "}
              <span style={{ color: "var(--sf-eyebrow)" }}>clarity over market noise.</span>
            </h1>

            <p
              data-scrub
              className="text-base sm:text-lg leading-relaxed max-w-2xl"
              style={{ color: "var(--sf-ink-2)" }}
            >
              Stop guessing whether your mutual funds overlap or your SIPs are enough. Sit directly with Prakash Anil Shah (CFP, QPFP) and Darshini Prakash Shah (QPFP) for an honest, zero-pitch 15-minute portfolio second opinion.
            </p>

            {/* Exactly 2 crisp buttons */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <PrimaryCta
                  onClick={() => onNavigate("second-opinion")}
                  className="px-5 sm:px-6 py-4 text-xs sm:text-base whitespace-nowrap"
                >
                  Book Free 15-Min Second Opinion
                </PrimaryCta>
                <SecondaryCta
                  onClick={() => onNavigate("goal-studio")}
                  className="px-6 py-4 text-sm sm:text-base"
                >
                  Try Goal Studio
                </SecondaryCta>
              </div>

              <CtaReassurance />

              {/* Compact inline WhatsApp & Call links */}
              <div
                className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm font-medium"
                style={{ color: "var(--sf-ink-2)" }}
              >
                <button
                  type="button"
                  onClick={() =>
                    openTrackedWhatsApp(
                      "hero_inline",
                      "Hello Shah Financial, I would like to request a Free 15-Minute Portfolio Second Opinion."
                    )
                  }
                  className="inline-flex items-center gap-1.5 hover:underline underline-offset-4 cursor-pointer"
                  style={{ color: "var(--sf-emerald)" }}
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Chat on WhatsApp
                </button>
                <span style={{ color: "var(--sf-border)" }}>|</span>
                <a
                  href={"tel:" + BRAND.phoneE164}
                  onClick={() => trackCallClick("hero_inline")}
                  className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                  style={{ color: "var(--sf-ink-2)" }}
                >
                  <Phone className="size-4" style={{ color: "var(--sf-eyebrow)" }} aria-hidden="true" />
                  Call {BRAND.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right: Wealthy-inspired Gently Floating Cost-of-Delay Preview Card */}
          <div className="lg:col-span-5">
            <div
              data-scrub
              className="sf-float-slow rounded-2xl border p-6 sm:p-7 space-y-5 shadow-2xl"
              style={{
                backgroundColor: "var(--sf-card)",
                borderColor: "var(--sf-border-strong)",
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <p
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "var(--sf-eyebrow)" }}
                  >
                    <Clock className="size-3.5" aria-hidden="true" />
                    The Quiet Cost of Waiting
                  </p>
                  <h2 className="font-display text-lg sm:text-xl font-bold" style={{ color: "var(--sf-ink)" }}>
                    Target {formatInrCompact(targetCorpus)} in 15 Years
                  </h2>
                </div>
                <span
                  className="rounded-full px-2.5 py-1 text-[11px] font-semibold tabular-nums shrink-0"
                  style={{
                    backgroundColor: "var(--sf-emerald-soft)",
                    color: "var(--sf-emerald)",
                  }}
                >
                  @ 12% p.a.
                </span>
              </div>

              {/* Quick Goal Pills */}
              <div className="flex items-center gap-2">
                {QUICK_CORPUS_OPTIONS.map((opt) => {
                  const active = targetCorpus === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setTargetCorpus(opt.value)}
                      className="flex-1 rounded-xl py-2 text-xs font-semibold tabular-nums border transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? "var(--sf-rail-active-bg)" : "var(--sf-card-soft)",
                        borderColor: active ? "var(--sf-rail-bar)" : "var(--sf-border)",
                        color: active ? "var(--sf-ink)" : "var(--sf-ink-muted)",
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {/* Comparison Rows */}
              <div className="space-y-2.5">
                <div
                  className="rounded-xl p-3.5 border flex items-center justify-between gap-3"
                  style={{
                    backgroundColor: "var(--sf-emerald-soft)",
                    borderColor: "var(--sf-border-strong)",
                  }}
                >
                  <div>
                    <p className="text-xs font-semibold" style={{ color: "var(--sf-emerald)" }}>
                      Start Today (15 yrs)
                    </p>
                    <p className="text-[11px]" style={{ color: "var(--sf-ink-muted)" }}>
                      Lowest monthly effort
                    </p>
                  </div>
                  <p className="font-display text-lg font-extrabold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                    {formatInrFull(today.monthlySip)}/mo
                  </p>
                </div>

                <div
                  className="rounded-xl p-3.5 border flex items-center justify-between gap-3"
                  style={{
                    backgroundColor: "var(--sf-card-soft)",
                    borderColor: "var(--sf-border)",
                  }}
                >
                  <div>
                    <p className="text-xs font-semibold" style={{ color: "var(--sf-ink)" }}>
                      Delay by 3 Years
                    </p>
                    <p className="text-[11px]" style={{ color: "var(--sf-eyebrow)" }}>
                      +{formatInrFull(wait3.extraMonthlySip)}/mo extra needed
                    </p>
                  </div>
                  <p className="font-display text-base font-bold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                    {formatInrFull(wait3.monthlySip)}/mo
                  </p>
                </div>

                <div
                  className="rounded-xl p-3.5 border flex items-center justify-between gap-3"
                  style={{
                    backgroundColor: "var(--sf-danger-soft)",
                    borderColor: "var(--sf-border)",
                  }}
                >
                  <div>
                    <p className="text-xs font-semibold" style={{ color: "var(--sf-danger)" }}>
                      Delay by 5 Years
                    </p>
                    <p className="text-[11px]" style={{ color: "var(--sf-ink-2)" }}>
                      +{formatInrCompact(wait5.extraTotalContribution)} extra out-of-pocket
                    </p>
                  </div>
                  <p className="font-display text-base font-bold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                    {formatInrFull(wait5.monthlySip)}/mo
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenDelayTab(targetCorpus)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl py-2.5 px-4 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer"
                style={{
                  backgroundColor: "var(--sf-card-soft)",
                  borderColor: "var(--sf-border)",
                  color: "var(--sf-ink)",
                }}
              >
                Open Full Delay &amp; Goal Calculators
                <ArrowRight className="size-4" style={{ color: "var(--sf-eyebrow)" }} aria-hidden="true" />
              </button>

              <p className="text-[11px] leading-relaxed" style={{ color: "var(--sf-ink-muted)" }}>
                Illustrative only assuming 12% p.a. compounded monthly. Mutual fund returns are market-linked and not assured.
              </p>
            </div>
          </div>
        </div>

        {/* NJ-style Compact Single-Row Trust Strip */}
        <div
          className="mt-10 rounded-2xl border px-5 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-center"
          style={{
            backgroundColor: "var(--sf-card)",
            borderColor: "var(--sf-border)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="size-5 shrink-0" style={{ color: "var(--sf-emerald)" }} aria-hidden="true" />
            <div>
              <p className="text-xs font-bold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                ARN-158495 &amp; ARN-118122
              </p>
              <p className="text-[11px]" style={{ color: "var(--sf-ink-muted)" }}>
                AMFI-Registered Distributors
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Award className="size-5 shrink-0" style={{ color: "var(--sf-eyebrow)" }} aria-hidden="true" />
            <div>
              <p className="text-xs font-bold" style={{ color: "var(--sf-ink)" }}>
                CFP &amp; QPFP Led
              </p>
              <p className="text-[11px]" style={{ color: "var(--sf-ink-muted)" }}>
                Prakash &amp; Darshini Shah
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="size-5 shrink-0" style={{ color: "var(--sf-eyebrow)" }} aria-hidden="true" />
            <div>
              <p className="text-xs font-bold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                PMS APRN-00393
              </p>
              <p className="text-[11px]" style={{ color: "var(--sf-ink-muted)" }}>
                APMI-Registered PMS Desk
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Star className="size-5 shrink-0 fill-current" style={{ color: "#F5B942" }} aria-hidden="true" />
            <div>
              <p className="text-xs font-bold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                28 Google Reviews
              </p>
              <p className="text-[11px]" style={{ color: "var(--sf-ink-muted)" }}>
                Rated Excellent on Google
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Globe2 className="size-5 shrink-0" style={{ color: "var(--sf-emerald)" }} aria-hidden="true" />
            <div>
              <p className="text-xs font-bold" style={{ color: "var(--sf-ink)" }}>
                Hyderabad &amp; NRI Families
              </p>
              <p className="text-[11px]" style={{ color: "var(--sf-ink-muted)" }}>
                India · UAE · UK · Australia
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
