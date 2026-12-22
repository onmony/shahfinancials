import { useEffect, useRef, useState } from "react";
import { Globe2, CheckCircle2, MessageCircle, ArrowRight, ShieldCheck, Phone } from "lucide-react";
import { BRAND, DISCLAIMERS, type AttachedPlannerNote } from "../lib/data";
import { formatInrCompact, formatInrFull } from "../lib/finance";
import { openTrackedWhatsApp, submitLead, trackCallClick } from "../lib/transport";
import type { GoalStudioSnapshot } from "./GoalStudio";
import { CtaReassurance, PrimaryCta, SecondaryCta } from "./Cta";

interface NriAndConversionProps {
  goalSnapshot: GoalStudioSnapshot | null;
  readinessResult: { score: number; label: string } | null;
  plannerNote: AttachedPlannerNote | null;
  onJumpToGoalStudio: () => void;
}

const NRI_COUNTRIES = ["UAE", "UK", "Australia"] as const;

const FIFTEEN_MIN_DELIVERABLES = [
  {
    name: "Fund Overlap & Risk Check",
    detail: "Where holdings repeat the same stocks, and whether the mix still matches each goal's horizon.",
  },
  {
    name: "Goal-to-SIP Gap Snapshot",
    detail: "A rupee view of the monthly SIP your inflation-adjusted goals still need.",
  },
  {
    name: "Regular vs Direct Fit Clarity",
    detail: "A plain answer on whether guided Regular plans or DIY Direct plans fit how your family decides.",
  },
];

const GOAL_OPTIONS = [
  "Portfolio Second Opinion",
  "Child's Education",
  "Retirement Planning",
  "Family Goal Plan",
  "NRI Wealth & NRE/NRO",
  "Insurance & Protection",
];

const SIP_OPTIONS = [
  "Starting fresh (< Rs 25,000/mo)",
  "Rs 25,000 - Rs 50,000/mo",
  "Rs 50,000 - Rs 1,00,000/mo",
  "Rs 1,00,000+/mo",
  "Lumpsum Rs 10L - Rs 50L (SIF/MF)",
  "Lumpsum Rs 50L+ (PMS/AIF)",
];

const EXISTING_MF_OPTIONS: ("Yes" | "No" | "Not sure")[] = ["Yes", "No", "Not sure"];

export function NriAndConversion({
  goalSnapshot,
  readinessResult,
  plannerNote,
  onJumpToGoalStudio,
}: NriAndConversionProps) {
  const [nriCountry, setNriCountry] = useState<(typeof NRI_COUNTRIES)[number]>("UAE");
  const openedAtRef = useRef<number>(Date.now());
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [cityOrCountry, setCityOrCountry] = useState("");
  const [primaryGoal, setPrimaryGoal] = useState("Portfolio Second Opinion");
  const [sipRange, setSipRange] = useState("Rs 25,000 - Rs 50,000/mo");
  const [hasExistingMf, setHasExistingMf] = useState<"Yes" | "No" | "Not sure">("Yes");
  const [preferredTime, setPreferredTime] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  useEffect(() => {
    if (goalSnapshot) {
      setPrimaryGoal("Family Goal Plan");
    }
  }, [goalSnapshot]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    const toolOutputs: Record<string, unknown> = {};
    if (goalSnapshot) {
      toolOutputs.goal_studio = {
        goals: goalSnapshot.goals.map((g) => g.label + " (" + g.years + "y)"),
        total_future_corpus: goalSnapshot.totalFutureCorpus,
        required_monthly_sip: goalSnapshot.totalRequiredSip,
        current_monthly_sip: goalSnapshot.currentMonthlySip,
        monthly_sip_gap: goalSnapshot.monthlySipGap,
        assumed_return_pct: goalSnapshot.expectedReturnPct,
      };
    }
    if (readinessResult) {
      toolOutputs.readiness_check = readinessResult;
    }

    const res = await submitLead({
      eventType: goalSnapshot ? "goal_studio" : "second_opinion",
      sourceSection: "dual_conversion_form",
      name,
      phone,
      email,
      cityOrCountry,
      isNri: primaryGoal === "NRI Wealth & NRE/NRO",
      primaryGoal,
      sipRange,
      hasExistingMf,
      preferredTime,
      toolOutputs,
      consentGiven: consent,
      honeypot,
      formOpenedAtMs: openedAtRef.current,
    });

    setSubmitting(false);
    if (!res.ok) {
      setErrorMsg(res.validationError || res.message);
      return;
    }
    setSubmittedMsg(res.message);
  };

  const postSubmitWhatsApp =
    "Hello Shah Financial, I just submitted a " +
    primaryGoal +
    " request on your website (" +
    (name || "Family Investor") +
    ", " +
    sipRange +
    "). Prefer to connect on WhatsApp when convenient.";

  return (
    <div>
      <section id="nri" className="sf-midnight-band py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#E5C98B]">
                  <Globe2 className="size-3.5" />
                  Dedicated NRI Desk · UAE, UK &amp; Australia
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
                  Investing in India from abroad should feel simple, compliant, and personal
                </h2>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  Whether you are funding parents&apos; care, children&apos;s education, or a future return-to-India retirement corpus, we help NRI families navigate NRE/NRO mutual fund accounts, KYC status updates, and repatriation rules—without flying down to sort paperwork.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm text-white/90">
                  {[
                    "NRE (repatriable) & NRO account clarity",
                    "Paperless NRI KYC & FATCA guidance",
                    "Video reviews suited to Gulf, UK & AEST hours",
                    "Single trusted team in Hyderabad for family support",
                  ].map((pt) => (
                    <div key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="size-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-white/5 border border-[#E5C98B]/45 p-6 space-y-4 shadow-[0_0_40px_-18px_rgba(229,201,139,0.7)]">
                <p className="font-display font-semibold text-base text-white">
                  Need an NRI Portfolio Second Opinion?
                </p>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  Choose where you live. The WhatsApp note arrives pre-filled, so the NRI desk knows the country and that you came from this section.
                </p>
                <div role="group" aria-label="Country of residence" className="flex flex-wrap gap-2">
                  {NRI_COUNTRIES.map((country) => {
                    const active = nriCountry === country;
                    return (
                      <button
                        key={country}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setNriCountry(country)}
                        className={
                          "px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors " +
                          (active
                            ? "bg-[#E5C98B] text-[#0C2238]"
                            : "bg-transparent text-[#E5C98B] border border-[#E5C98B]/70 hover:bg-[#E5C98B]/15")
                        }
                      >
                        {country}
                      </button>
                    );
                  })}
                </div>
                <PrimaryCta
                  icon={MessageCircle}
                  onClick={() =>
                    openTrackedWhatsApp(
                      "nri_desk_whatsapp",
                      "Hi Shah Financial NRI Desk, I am based in the " +
                        nriCountry +
                        " and would like help with NRE/NRO mutual fund goal planning and a Portfolio Second Opinion. Source: NRI Desk · " +
                        nriCountry +
                        "."
                    )
                  }
                  className="sf-cta-luminous w-full px-4 py-3.5 text-sm"
                >
                  Chat with our NRI Desk on WhatsApp
                </PrimaryCta>
                <p className="text-[11px] text-white/75 leading-relaxed">
                  We reply with a short NRE/NRO checklist before the 15-minute call. No sales pitch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Conversion Section */}
      <section id="second-opinion" className="sf-form-band py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C3A]">
              Two Calm Ways to Begin
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F2942]">
              Request your Free 15-Minute Portfolio Second Opinion
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Short, low-friction, and zero sales pressure. Share a few details so our team prepares before we speak.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Attached Tool Context or Self-Serve Goal Studio Card */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl bg-gradient-to-br from-[#0F2942] to-[#0E3F33] text-white p-6 sm:p-7 space-y-4 shadow-xl shadow-[#0F2942]/25">
                <div className="space-y-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E5C98B]">
                    What You Actually Get in 15 Minutes
                  </p>
                  <p className="text-sm text-white/80">
                    Three written observations you can keep. Nothing is sold on the call.
                  </p>
                </div>
                <ol className="space-y-3.5">
                  {FIFTEEN_MIN_DELIVERABLES.map((item, index) => (
                    <li key={item.name} className="flex items-start gap-3">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#E5C98B] font-display text-xs font-bold text-[#0C2238]">
                        {index + 1}
                      </span>
                      <div className="space-y-0.5">
                        <p className="text-sm font-semibold text-white">{item.name}</p>
                        <p className="text-xs text-white/75 leading-relaxed">{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                {goalSnapshot ? (
                  <div className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] p-4 space-y-1.5 text-xs text-[#0F4C3A]">
                    <p className="font-semibold">Goal Studio Summary Attached</p>
                    <p className="tabular-nums">
                      Target: {formatInrCompact(goalSnapshot.totalFutureCorpus)} · Required SIP:{" "}
                      {formatInrFull(goalSnapshot.totalRequiredSip)}/mo · Gap:{" "}
                      {formatInrFull(goalSnapshot.monthlySipGap)}/mo
                    </p>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={onJumpToGoalStudio}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-white/30 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Want to check your SIP gap first? Open Goal Studio
                    <ArrowRight className="size-3.5" />
                  </button>
                )}

                {readinessResult && (
                  <div className="rounded-xl bg-[#FBF7EE] border border-[#E5C98B]/60 p-3.5 text-xs text-[#0F2942]">
                    <span className="font-semibold">Readiness Score Attached:</span>{" "}
                    {readinessResult.score}/100 ({readinessResult.label})
                  </div>
                )}

                {plannerNote && (
                  <div className="rounded-xl bg-[#FFFBEB] border border-[#FDE68A] p-3.5 text-xs text-[#78350F]">
                    <p className="font-semibold text-[#B45309]">{plannerNote.title}</p>
                    <p className="mt-1 leading-relaxed">{plannerNote.detail}</p>
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-[#E5C98B]/40 bg-white/80 p-5 space-y-3 text-sm">
                <p className="font-display font-semibold text-[#0F2942]">
                  Prefer speaking directly?
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap gap-2.5">
                  <SecondaryCta
                    icon={MessageCircle}
                    onClick={() =>
                      openTrackedWhatsApp(
                        "conversion_sidebar_whatsapp",
                        "Hello Shah Financial, I would like to book a Free 15-Min Portfolio Second Opinion. Source: Second Opinion."
                      )
                    }
                    className="px-4 py-2.5 text-sm"
                  >
                    Chat on WhatsApp
                  </SecondaryCta>
                  <SecondaryCta
                    href={"tel:" + BRAND.phoneE164}
                    icon={Phone}
                    onClick={() => trackCallClick("conversion_sidebar_call")}
                    className="px-4 py-2.5 text-sm"
                  >
                    Call {BRAND.phoneDisplay}
                  </SecondaryCta>
                </div>
              </div>
            </div>

            {/* Right: Short, Breezy Second Opinion Form */}
            <div className="lg:col-span-7 rounded-2xl border border-white bg-white p-6 sm:p-8 shadow-xl shadow-[#0F2942]/10">
              {submittedMsg ? (
                <div className="py-6 space-y-5 text-center">
                  <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#ECFDF5] text-[#15803D]">
                    <CheckCircle2 className="size-7" />
                  </div>
                  <div className="space-y-2 max-w-md mx-auto">
                    <h3 className="font-display text-xl font-bold text-[#0F2942]">
                      Request Received
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">{submittedMsg}</p>
                  </div>
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <SecondaryCta
                      icon={MessageCircle}
                      onClick={() => openTrackedWhatsApp("post_submit_whatsapp", postSubmitWhatsApp)}
                      className="px-5 py-3 text-sm"
                    >
                      Chat on WhatsApp
                    </SecondaryCta>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedMsg(null);
                        setName("");
                        setPhone("");
                      }}
                      className="px-4 py-2.5 rounded-xl text-xs font-medium text-[#475569] hover:bg-[#F3F6F4] cursor-pointer"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Honeypot field hidden from real visitors */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="sf-website-hp">Website</label>
                    <input
                      id="sf-website-hp"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {/* Primary Goal Chips */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      1. What would you like to focus on?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {GOAL_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setPrimaryGoal(opt)}
                          className={
                            "px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer " +
                            (primaryGoal === opt
                              ? "bg-[#0F2942] border-[#0F2942] text-white"
                              : "bg-[#FAFBF9] border-[#E2E8E4] text-[#475569] hover:border-[#0F4C3A]")
                          }
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* SIP Range Chips */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      2. Monthly SIP or investment range
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SIP_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSipRange(opt)}
                          className={
                            "px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer " +
                            (sipRange === opt
                              ? "bg-[#0F4C3A] border-[#0F4C3A] text-white"
                              : "bg-[#FAFBF9] border-[#E2E8E4] text-[#475569] hover:border-[#0F4C3A]")
                          }
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Existing Mutual Funds */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#475569]">
                      3. Do you hold existing mutual funds?
                    </label>
                    <div className="inline-flex rounded-xl border border-[#E2E8E4] bg-[#FAFBF9] p-1 gap-1">
                      {EXISTING_MF_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setHasExistingMf(opt)}
                          className={
                            "px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer " +
                            (hasExistingMf === opt
                              ? "bg-white text-[#0F2942] shadow-xs"
                              : "text-[#64748B] hover:text-[#0F2942]")
                          }
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name & Mobile */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="sf-name" className="block text-xs font-semibold text-[#0F2942]">
                        Full Name *
                      </label>
                      <input
                        id="sf-name"
                        type="text"
                        required
                        placeholder="e.g. Rajesh Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#0F4C3A] focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="sf-phone" className="block text-xs font-semibold text-[#0F2942]">
                        Mobile / WhatsApp Number *
                      </label>
                      <input
                        id="sf-phone"
                        type="tel"
                        required
                        placeholder="+91 98492 80280"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#0F4C3A] focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15 tabular-nums"
                      />
                    </div>
                  </div>

                  {/* Optional City & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="sf-city" className="block text-xs font-medium text-[#475569]">
                        City / Country (optional)
                      </label>
                      <input
                        id="sf-city"
                        type="text"
                        placeholder="Hyderabad / Dubai"
                        value={cityOrCountry}
                        onChange={(e) => setCityOrCountry(e.target.value)}
                        className="w-full rounded-xl border border-[#E2E8E4] bg-[#FAFBF9] px-3.5 py-2 text-sm text-[#1E293B] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="sf-email" className="block text-xs font-medium text-[#475569]">
                        Email (optional)
                      </label>
                      <input
                        id="sf-email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-[#E2E8E4] bg-[#FAFBF9] px-3.5 py-2 text-sm text-[#1E293B] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="sf-time" className="block text-xs font-medium text-[#475569]">
                        Best Time (optional)
                      </label>
                      <input
                        id="sf-time"
                        type="text"
                        placeholder="Weekday evening"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full rounded-xl border border-[#E2E8E4] bg-[#FAFBF9] px-3.5 py-2 text-sm text-[#1E293B] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Explicit Consent Checkbox (DPDP Act compliant) */}
                  <label className="flex items-start gap-2.5 text-xs text-[#475569] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 size-4 rounded border-[#CBD5E1] accent-[#0F4C3A]"
                    />
                    <span>
                      I consent to Shah Financial contacting me by phone, SMS, email, or WhatsApp regarding my enquiry, in line with the{" "}
                      <a
                        href={BRAND.privacyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0F4C3A] underline underline-offset-2"
                      >
                        Privacy Policy
                      </a>
                      .
                    </span>
                  </label>

                  {errorMsg && (
                    <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-4 py-2.5 text-xs font-medium text-[#B45309]">
                      {errorMsg}
                    </div>
                  )}

                  <PrimaryCta
                    type="submit"
                    disabled={submitting}
                    showArrow={!submitting}
                    className="sf-cta-luminous w-full px-6 py-3.5 text-sm sm:text-base"
                  >
                    {submitting ? "Submitting Request..." : "Get My Portfolio Second Opinion"}
                  </PrimaryCta>
                  <CtaReassurance className="text-center" />

                  <div className="flex items-center justify-center gap-2 text-[11px] text-[#64748B]">
                    <ShieldCheck className="size-3.5 text-[#0F4C3A]" />
                    <span>{DISCLAIMERS.mutualFund}</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
