import { CheckCircle2, Shield, BarChart3, Award, Compass } from "lucide-react";
import { FIRST_60_DAYS, SEVEN_EVENTS } from "../lib/data";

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
  return (
    <section id="method" className="py-16 sm:py-22 bg-[#FAFBF9]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-16">
        {/* Seven Events to Financial Freedom */}
        <div className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C3A]">
              Our Method
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F2942]">
              Seven Events to Financial Freedom
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Products come last. We follow a calm, repeatable sequence so your family&apos;s protection and liquidity are rock-solid before compounding accelerates.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SEVEN_EVENTS.map((ev) => (
              <div
                key={ev.step}
                className="rounded-2xl border border-[#E2E8E4] bg-white p-5 space-y-2.5 shadow-xs"
              >
                <span className="inline-block font-display text-xs font-bold text-[#85611F] bg-[#FBF7EE] px-2.5 py-1 rounded-lg tabular-nums">
                  Event {ev.step}
                </span>
                <h3 className="font-display font-semibold text-[#0F2942] text-base">
                  {ev.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{ev.desc}</p>
              </div>
            ))}

            {/* 8th card: Fund-Selection Discipline */}
            <div className="rounded-2xl bg-[#0F2942] text-white p-5 space-y-2.5 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="inline-block font-display text-xs font-semibold text-[#E5C98B] bg-white/10 px-2.5 py-1 rounded-lg">
                  Fund Selection Lens
                </span>
                <h3 className="font-display font-semibold text-base">
                  Consistency over recent toppers
                </h3>
                <p className="text-xs text-white/80 leading-relaxed">
                  We evaluate rolling returns, downside capture, portfolio overlap, and AMC process—never last quarter&apos;s star rating.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Solutions Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SOLUTIONS.map((sol) => (
            <div
              key={sol.title}
              className="rounded-2xl border border-[#E2E8E4] bg-[#F3F6F4]/70 p-5 space-y-2"
            >
              <sol.icon className="size-5 text-[#0F4C3A]" />
              <h3 className="font-display font-semibold text-sm text-[#0F2942]">{sol.title}</h3>
              <p className="text-xs text-[#475569] leading-relaxed">{sol.sub}</p>
            </div>
          ))}
        </div>

        {/* Your First 60 Days */}
        <div className="rounded-2xl border border-[#E2E8E4] bg-white p-6 sm:p-9 space-y-8 shadow-xs">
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
