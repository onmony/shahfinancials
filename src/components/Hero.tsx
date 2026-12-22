import { ArrowRight, MessageCircle, ShieldCheck, Star, TrendingUp, CheckCircle2 } from "lucide-react";
import { BRAND, GOOGLE_REVIEWS } from "../lib/data";
import { openTrackedWhatsApp } from "../lib/transport";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section id="top" className="relative overflow-hidden bg-[#FAFBF9] pt-10 pb-14 sm:pt-14 sm:pb-20">
      {/* Subtle airy background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#ECFDF5] blur-3xl opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-[#FBF7EE] blur-3xl opacity-70"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Pain-then-Fix Editorial Hook */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#E2E8E4] bg-white px-3.5 py-1.5 text-xs font-medium text-[#0F2942] shadow-xs">
              <span className="size-2 rounded-full bg-[#10B981]" />
              <span>Hyderabad &amp; NRI Families</span>
              <span className="text-[#CBD5E1]">·</span>
              <span className="text-[#0F4C3A] font-semibold">CFP &amp; QPFP Led</span>
            </div>

            <div className="space-y-3">
              <p className="text-sm sm:text-base font-medium text-[#475569]">
                Scattered mutual funds, overlapping SIPs, and market noise?
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0F2942] leading-[1.14] pb-1">
                Turn scattered savings into{" "}
                <span className="text-[#0F4C3A]">calm, goal-linked wealth</span>{" "}
                for your family.
              </h1>
            </div>

            <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
              We help salaried professionals, doctors, first-generation business owners, and NRI families map every rupee to real life milestones—with transparent regular-plan disclosures and steady human guidance.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate("second-opinion")}
                className="sf-cta-primary inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white cursor-pointer"
              >
                Free 15-Min Portfolio Second Opinion
                <ArrowRight className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("goal-studio")}
                className="sf-cta-secondary inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-[#0F2942] bg-white border border-[#CBD5E1] hover:border-[#0F4C3A] hover:bg-[#F3F6F4] cursor-pointer"
              >
                Try Goal Studio
              </button>
            </div>

            {/* Quiet Contextual WhatsApp Link + Verified Proof Strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 text-sm">
              <button
                type="button"
                onClick={() =>
                  openTrackedWhatsApp(
                    "hero_whatsapp",
                    "Hello Shah Financial, I would like to discuss a Portfolio Second Opinion for my family."
                  )
                }
                className="inline-flex items-center gap-2 font-medium text-[#0F4C3A] hover:text-[#0B3B2D] underline underline-offset-4 cursor-pointer"
              >
                <MessageCircle className="size-4 text-[#15803D]" />
                Prefer WhatsApp? Message us directly
              </button>

              <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#475569]">
                <span className="inline-flex items-center gap-0.5 text-[#B48A3E]">
                  <Star className="size-3.5 fill-[#B48A3E]" />
                  <Star className="size-3.5 fill-[#B48A3E]" />
                  <Star className="size-3.5 fill-[#B48A3E]" />
                  <Star className="size-3.5 fill-[#B48A3E]" />
                  <Star className="size-3.5 fill-[#B48A3E]" />
                </span>
                <span className="font-semibold text-[#0F2942]">{GOOGLE_REVIEWS.summaryLabel}</span>
                <span>· {GOOGLE_REVIEWS.countLabel}</span>
              </div>
            </div>
          </div>

          {/* Right: Serene Goal Clarity Preview Card (Colour Psychology in Action) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E2E8E4] bg-white shadow-lg shadow-[#0F2942]/5 overflow-hidden">
              {/* Deep Trust Navy Card Header */}
              <div className="bg-[#0F2942] px-6 py-4 flex items-center justify-between text-white">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#E5C98B] font-semibold">
                    Illustrative Family Blueprint
                  </p>
                  <p className="font-display font-semibold text-base mt-0.5">
                    Goal-First Wealth Roadmap
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-[#A7F3D0]">
                  <TrendingUp className="size-3.5" />
                  Structured
                </span>
              </div>

              <div className="p-6 space-y-5">
                {/* Illustrative Goal Bars */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-[#0F2942]">Child&apos;s Higher Education</span>
                      <span className="text-xs font-semibold text-[#0F4C3A] tabular-nums">Target: 12 yrs</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#F3F6F4] overflow-hidden">
                      <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#0F4C3A] to-[#10B981]" />
                    </div>
                    <div className="flex justify-between text-xs text-[#64748B] tabular-nums">
                      <span>10% education inflation factored</span>
                      <span className="text-[#15803D] font-medium">On track</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-[#0F2942]">Family Retirement Corpus</span>
                      <span className="text-xs font-semibold text-[#B45309] tabular-nums">Gap identified</span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#F3F6F4] overflow-hidden">
                      <div className="h-full w-[48%] rounded-full bg-gradient-to-r from-[#0F4C3A] to-[#B48A3E]" />
                    </div>
                    <div className="flex justify-between text-xs text-[#64748B] tabular-nums">
                      <span>Delaying 3 yrs raises SIP sharply</span>
                      <span className="text-[#B45309] font-medium">Check in Goal Studio</span>
                    </div>
                  </div>
                </div>

                {/* Trust Highlights */}
                <div className="rounded-xl bg-[#F3F6F4] p-4 space-y-2.5">
                  <div className="flex items-start gap-2.5 text-xs text-[#1E293B]">
                    <CheckCircle2 className="size-4 text-[#15803D] shrink-0 mt-0.5" />
                    <span>Zero stock tips, zero market-timing noise, zero guaranteed-return claims.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-[#1E293B]">
                    <ShieldCheck className="size-4 text-[#0F2942] shrink-0 mt-0.5" />
                    <span>
                      Plain-English fee &amp; commission transparency ({BRAND.registrations.prakash.arn}).
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate("goal-studio")}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#0F4C3A] text-sm font-semibold transition-colors cursor-pointer"
                >
                  Calculate Your Own Monthly SIP Gap
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
