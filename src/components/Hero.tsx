import { useMemo, useState } from "react";
import { BadgeCheck, MessageCircle, Phone, ShieldCheck, Star } from "lucide-react";
import { BRAND, GOOGLE_REVIEWS } from "../lib/data";
import { calcCostOfDelay, formatInrCompact, formatInrFull } from "../lib/finance";
import { openTrackedWhatsApp, trackCallClick } from "../lib/transport";
import { CtaReassurance, PrimaryCta, SecondaryCta } from "./Cta";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  onOpenCostOfDelay: () => void;
}

const WAIT_CHOICES = [1, 3, 5] as const;

const CREDENTIALS = [
  { icon: ShieldCheck, label: "AMFI-registered distributor" },
  { icon: BadgeCheck, label: BRAND.registrations.prakash.arn + " · " + BRAND.registrations.darshini.arn },
  { icon: BadgeCheck, label: "PMS " + BRAND.registrations.pmsAprn },
  { icon: BadgeCheck, label: "CFP & QPFP led" },
];

export function Hero({ onNavigate, onOpenCostOfDelay }: HeroProps) {
  const [waitYears, setWaitYears] = useState<(typeof WAIT_CHOICES)[number]>(3);
  const delayRows = useMemo(() => calcCostOfDelay(10000000, 12, 15), []);
  const startToday = delayRows[0];
  const waited = delayRows.find((row) => row.delayYears === waitYears) || delayRows[2];

  return (
    <section id="top">
      <div className="sf-hero-band relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 text-white">
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#E5C98B]/40 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-[#F8F1DE] backdrop-blur-sm">
                <span className="size-2 rounded-full bg-[#34D399]" />
                <span>Hyderabad &amp; NRI Families</span>
                <span className="text-white/35">·</span>
                <span className="text-[#E5C98B] font-semibold">CFP &amp; QPFP Led</span>
              </div>

              <div className="space-y-3">
                <p className="text-sm sm:text-base font-medium text-[#E5C98B]">
                  Scattered mutual funds, overlapping SIPs, and market noise?
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.12] pb-1">
                  Turn scattered savings into{" "}
                  <span className="text-[#E5C98B]">calm, goal-linked wealth</span>{" "}
                  for your family.
                </h1>
              </div>

              <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
                We help salaried professionals, doctors, first-generation business owners, and NRI families map every rupee to real life milestones — with transparent regular-plan disclosures and steady human guidance.
              </p>

              <div className="space-y-3 pt-1">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <PrimaryCta
                    onClick={() => onNavigate("second-opinion")}
                    className="sf-cta-luminous w-full sm:w-auto px-6 py-3.5 text-sm sm:text-base"
                  >
                    Book Free 15-Min Second Opinion
                  </PrimaryCta>
                  <SecondaryCta
                    tone="ondark"
                    onClick={() => onNavigate("goal-studio")}
                    className="w-full sm:w-auto px-5 py-3.5 text-sm sm:text-base"
                  >
                    Try Goal Studio
                  </SecondaryCta>
                </div>
                <CtaReassurance tone="dark" />
                <div className="flex flex-col sm:flex-row flex-wrap gap-2.5">
                  <SecondaryCta
                    tone="ondark"
                    icon={MessageCircle}
                    onClick={() =>
                      openTrackedWhatsApp(
                        "hero_whatsapp",
                        "Hello Shah Financial, I would like a Free 15-Min Portfolio Second Opinion for my family. Source: Hero."
                      )
                    }
                    className="w-full sm:w-auto px-4 py-2.5 text-sm"
                  >
                    Chat on WhatsApp
                  </SecondaryCta>
                  <SecondaryCta
                    tone="ondark"
                    href={"tel:" + BRAND.phoneE164}
                    icon={Phone}
                    onClick={() => trackCallClick("hero_call")}
                    className="w-full sm:w-auto px-4 py-2.5 text-sm"
                  >
                    Call {BRAND.phoneDisplay}
                  </SecondaryCta>
                </div>
              </div>

              <div className="inline-flex flex-wrap items-center gap-2 text-xs sm:text-sm text-white/80">
                <span className="sr-only">5 stars.</span>
                <span className="inline-flex items-center gap-0.5 text-[#E5C98B]" aria-hidden="true">
                  <Star className="size-3.5 fill-[#E5C98B]" />
                  <Star className="size-3.5 fill-[#E5C98B]" />
                  <Star className="size-3.5 fill-[#E5C98B]" />
                  <Star className="size-3.5 fill-[#E5C98B]" />
                  <Star className="size-3.5 fill-[#E5C98B]" />
                </span>
                <span className="font-semibold text-white">{GOOGLE_REVIEWS.summaryLabel}</span>
                <span>· {GOOGLE_REVIEWS.countLabel}</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white text-[#1E293B] shadow-2xl shadow-black/30 overflow-hidden">
                <div className="bg-[#0F2942] px-6 py-4 text-white">
                  <p className="text-[11px] uppercase tracking-wider text-[#E5C98B] font-semibold">
                    Illustrative · same goal, later start
                  </p>
                  <p className="font-display font-semibold text-base mt-0.5">
                    What waiting does to a {formatInrCompact(10000000)} goal
                  </p>
                </div>

                <div className="p-6 space-y-4">
                  <div role="group" aria-label="Years of delay to preview" className="flex flex-wrap gap-2">
                    {WAIT_CHOICES.map((years) => {
                      const active = waitYears === years;
                      return (
                        <button
                          key={years}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setWaitYears(years)}
                          className={
                            "px-3 py-2 rounded-full text-xs font-semibold cursor-pointer transition-colors " +
                            (active
                              ? "bg-[#0F2942] text-white"
                              : "bg-[#F3F6F4] text-[#475569] hover:text-[#0F2942]")
                          }
                        >
                          Wait {years} {years === 1 ? "year" : "years"}
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-[#ECFDF5] p-3.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#0F4C3A]">Start today</p>
                      <p className="font-display text-lg font-bold text-[#0F2942] mt-1 tabular-nums">
                        {formatInrFull(startToday.monthlySip)}
                        <span className="text-xs font-medium text-[#475569]">/mo</span>
                      </p>
                      <p className="text-[11px] text-[#475569] mt-1">15 years left</p>
                    </div>
                    <div className="rounded-xl bg-[#FFFBEB] border border-[#FDE68A] p-3.5 shadow-[0_0_24px_-8px_rgba(180,83,9,0.45)]">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#B45309]">
                        Wait {waitYears} {waitYears === 1 ? "year" : "years"}
                      </p>
                      <p className="font-display text-lg font-bold text-[#B45309] mt-1 tabular-nums">
                        {formatInrFull(waited.monthlySip)}
                        <span className="text-xs font-medium text-[#92400E]">/mo</span>
                      </p>
                      <p className="text-[11px] text-[#92400E] mt-1 tabular-nums">
                        +{formatInrFull(waited.extraMonthlySip)}/mo
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-[#475569] leading-relaxed">
                    Same {formatInrCompact(10000000)} target. Waiting {waitYears} {waitYears === 1 ? "year" : "years"} raises the monthly SIP by{" "}
                    <span className="font-semibold text-[#B45309] tabular-nums">{formatInrFull(waited.extraMonthlySip)}</span>.
                    Illustrative at 12% a year. Not a return promise.
                  </p>

                  <SecondaryCta onClick={onOpenCostOfDelay} className="w-full px-4 py-3 text-sm">
                    Open the Cost of Delay calculator
                  </SecondaryCta>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sf-credential-band">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 flex flex-wrap items-center gap-2.5">
          {CREDENTIALS.map((item) => (
            <span
              key={item.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E5C98B]/70 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2942]"
            >
              <item.icon className="size-3.5 text-[#0F4C3A]" aria-hidden="true" />
              {item.label}
            </span>
          ))}
          <a
            href={BRAND.amfiVerifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-[#0F2942] px-3 py-1.5 text-xs font-semibold text-[#E5C98B] hover:text-white"
          >
            Verify on AMFI
          </a>
        </div>
      </div>
    </section>
  );
}
