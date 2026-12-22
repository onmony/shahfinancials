import { useState } from "react";
import { CheckCircle2, Shield, BarChart3, Award, Compass, Star } from "lucide-react";
import { FIRST_60_DAYS, SEVEN_STARS } from "../lib/data";

const SOLUTIONS = [
  {
    icon: BarChart3,
    title: "Mutual Funds & Goal SIPs",
    sub: "Core family compounding across equity, hybrid, and debt categories aligned to goal horizons.",
  },
  {
    icon: Compass,
    title: "SIF (from Rs 10L), PMS (Rs 50L+) & AIF (Rs 1 Cr+)",
    sub: "Structured solutions for HNI and business-owner families where scale and mandate fit (APRN-00393).",
  },
  {
    icon: Shield,
    title: "Pure Term & Health Protection",
    sub: "Independent review of life and health policies—including room-rent limits and claim clarity.",
  },
  {
    icon: Award,
    title: "Portfolio Second Opinion",
    sub: "Consolidated health check to spot fund overlap, asset-allocation drift, and goal shortfalls.",
  },
];

export function MethodAndTimeline() {
  const [activeStar, setActiveStar] = useState<(typeof SEVEN_STARS)[number]["star"]>("1");
  const active = SEVEN_STARS.find((star) => star.star === activeStar) || SEVEN_STARS[0];

  return (
    <section id="method" className="sf-champagne-band py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-16">
        <div className="space-y-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#85611F]">
              Shah Financial&apos;s signature framework
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F2942]">
              The 7 Stars of Financial Freedom
            </h2>
            <p className="text-sm font-semibold text-[#0F4C3A]">
              Clarity · Safety Net · Shield · Direction · Discipline · Balance · Continuity
            </p>
            <p className="text-sm sm:text-base text-[#475569]">
              Products come last. Seven calm steps, in this order, so protection and liquidity are in place before compounding is asked to do the heavy work.
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-[6%] right-[6%] top-7 h-px bg-gradient-to-r from-transparent via-[#C6922E] to-transparent"
            />
            <div className="relative grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {SEVEN_STARS.map((star) => {
                const selected = star.star === active.star;
                return (
                  <button
                    key={star.star}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveStar(star.star)}
                    className={
                      "sf-lift rounded-2xl border px-3 py-3 text-left cursor-pointer " +
                      (selected
                        ? "bg-white border-[#C6922E] shadow-lg ring-2 ring-[#C6922E]/50"
                        : "bg-white/75 border-[#E5C98B]/50 hover:bg-white")
                    }
                  >
                    <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-[#85611F]">
                      <Star className={"size-3.5 " + (selected ? "fill-[#B48A3E] text-[#B48A3E]" : "text-[#C6922E]")} aria-hidden="true" />
                      ★ Star {star.star}
                    </span>
                    <span className="mt-1 block font-display text-sm font-bold text-[#0F2942]">{star.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <article className="rounded-2xl border border-[#E5C98B]/70 bg-white p-6 sm:p-8 shadow-lg shadow-[#C6922E]/10">
            <p className="text-xs font-bold uppercase tracking-wide text-[#85611F]">★ Star {active.star}</p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] mt-1">{active.name}</h3>
            <p className="text-sm font-semibold text-[#1E293B] mt-2">{active.title}</p>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed mt-3 max-w-3xl">{active.desc}</p>
            <p className="text-sm font-medium text-[#85611F] mt-4 border-t border-[#F3E6C8] pt-4">{active.takeaway}</p>
          </article>

          <div className="rounded-2xl bg-[#0F2942] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
            <span className="inline-flex w-fit items-center font-display text-xs font-semibold text-[#E5C98B] bg-white/10 px-2.5 py-1 rounded-lg">
              Fund Selection Lens
            </span>
            <div className="space-y-1">
              <h3 className="font-display font-semibold text-base">Consistency over recent toppers</h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Across all seven stars, we judge rolling returns, downside capture, portfolio overlap, and AMC process — never last quarter&apos;s star rating.
              </p>
            </div>
          </div>
        </div>

        {/* Solutions Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SOLUTIONS.map((sol) => (
            <div
              key={sol.title}
              className="sf-lift rounded-2xl border border-[#E5C98B]/40 bg-white p-5 space-y-2 shadow-sm"
            >
              <sol.icon className="size-5 text-[#0F4C3A]" />
              <h3 className="font-display font-semibold text-sm text-[#0F2942]">{sol.title}</h3>
              <p className="text-xs text-[#475569] leading-relaxed">{sol.sub}</p>
            </div>
          ))}
        </div>

        {/* Your First 60 Days */}
        <div className="sf-lift rounded-2xl border border-[#E5C98B]/40 bg-white p-6 sm:p-9 space-y-8 shadow-sm">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#85611F]">
              What Happens After You Reach Out
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
              Your First 60 Days With Shah Financial
            </h2>
            <p className="text-sm text-[#475569]">
              Clear milestones and written deliverables—so you always know what comes next.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FIRST_60_DAYS.map((stage) => (
              <div key={stage.phase} className="space-y-2.5">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#0F4C3A]">
                  <CheckCircle2 className="size-3.5 text-[#15803D]" />
                  {stage.phase}
                </div>
                <h3 className="font-display font-semibold text-base text-[#0F2942]">
                  {stage.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {stage.deliverable}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
