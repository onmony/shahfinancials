import { Briefcase, Stethoscope, Building2, Globe2, XCircle, Compass, Layers, ShieldAlert } from "lucide-react";

const AUDIENCES = [
  {
    icon: Briefcase,
    title: "Salaried Professionals",
    desc: "Growing incomes and busy calendars—needing every monthly SIP mapped cleanly to education and retirement.",
  },
  {
    icon: Stethoscope,
    title: "Doctors & Specialists",
    desc: "Long training years and irregular practice cash flows—requiring structured protection and disciplined compounding.",
  },
  {
    icon: Building2,
    title: "First-Gen Business Owners",
    desc: "Building personal family wealth separate from business risk, with liquidity and tax hygiene in place.",
  },
  {
    icon: Globe2,
    title: "NRI Families (UAE, UK, Australia)",
    desc: "Navigating NRE/NRO compliance, India goal funding, and dependable human follow-through across time zones.",
  },
];

const NOT_FIT = [
  "You are looking for intraday stock tips, F&O ideas, or quick multibaggers.",
  "You want market-timing predictions or guaranteed-return promises.",
  "You prefer DIY direct-plan execution without ongoing reviews or human coaching.",
];

const WHY_US = [
  {
    icon: ShieldAlert,
    title: "Calm Guardrails Against Panic",
    desc: "Apps let you redeem in two taps during a 15% market fall. We sit down with you before any big move so temporary volatility does not derail a 15-year family goal.",
  },
  {
    icon: Layers,
    title: "Ending Fund Overlap & Clutter",
    desc: "Most portfolios we review hold 10-18 funds bought from past top-performer lists that own the same stocks. We consolidate around clear asset allocation.",
  },
  {
    icon: Compass,
    title: "Human Accountability Every Year",
    desc: "Life changes—a new child, practice expansion, or relocation abroad. Your plan adjusts on schedule with Prakash and Darshini Shah's team, not an automated ticket.",
  },
];

export function AudienceAndWhy() {
  return (
    <section className="sf-sage-band py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-16">
        {/* Who We Serve */}
        <div className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#85611F]">
              Who We Serve
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
              Built for busy families who value clarity over hype
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AUDIENCES.map((item, index) => (
              <div
                key={item.title}
                className={
                  "sf-lift rounded-2xl border border-white/80 bg-white p-5 space-y-3 shadow-sm border-t-4 " +
                  ["border-t-[#0F4C3A]", "border-t-[#0F2942]", "border-t-[#85611F]", "border-t-[#146B4A]"][index]
                }
              >
                <div className="inline-flex size-10 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#0F4C3A]">
                  <item.icon className="size-5" />
                </div>
                <h3 className="font-display font-semibold text-[#0F2942] text-base">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Honest Disqualifier */}
          <div className="rounded-2xl border border-[#E5C98B]/50 bg-[#FBF7EE] p-6 sm:p-7 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-start gap-5">
              <div className="md:w-1/3 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#85611F]">
                  Honest Fit Check
                </p>
                <h3 className="font-display text-lg font-bold text-[#0F2942]">
                  We are probably not the right fit if…
                </h3>
              </div>
              <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {NOT_FIT.map((line) => (
                  <div key={line} className="flex items-start gap-2.5 text-sm text-[#1E293B]">
                    <XCircle className="size-4 text-[#B45309] shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Why Us (Not Just an App) */}
        <div className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C3A]">
              Why Shah Financial (Not Just an App)
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
              An app can execute a transaction. It cannot steady your hand when markets fall.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY_US.map((card) => (
              <div
                key={card.title}
                className="sf-lift rounded-2xl border border-white bg-white p-6 space-y-3 shadow-sm border-t-4 border-t-[#0F4C3A]"
              >
                <div className="inline-flex size-10 items-center justify-center rounded-xl bg-[#0F2942] text-white">
                  <card.icon className="size-5" />
                </div>
                <h3 className="font-display font-semibold text-[#0F2942] text-lg">
                  {card.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
