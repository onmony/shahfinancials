import { useState, type FormEvent } from "react";
import {
  Globe2,
  MapPin,
  MessageCircle,
  CheckCircle2,
  Phone,
  Sparkles,
  FileCheck2,
} from "lucide-react";
import {
  BRAND,
  FIFTEEN_MIN_DELIVERABLES,
  NRI_CORRIDORS,
  NRI_PAIN_POINTS,
  type AttachedPlannerNote,
} from "../lib/data";
import { openTrackedWhatsApp, submitLead, trackCallClick } from "../lib/transport";
import { useReveal } from "../lib/useReveal";
import { CtaReassurance, PrimaryCta, SecondaryCta } from "./Cta";

interface NriAndConversionProps {
  plannerNote: AttachedPlannerNote | null;
  onClearPlannerNote: () => void;
  onJumpToCalculators: () => void;
}

export function NriAndConversion({
  plannerNote,
  onClearPlannerNote,
  onJumpToCalculators,
}: NriAndConversionProps) {
  const { ref: nriRef, visible: nriVisible } = useReveal();
  const { ref: formRef, visible: formVisible } = useReveal();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [cityOrCountry, setCityOrCountry] = useState("");
  const [primaryGoal, setPrimaryGoal] = useState("Portfolio Second Opinion");
  const [sipRange, setSipRange] = useState("₹25,000 – ₹1,00,000 / month");
  const [hasExistingMf, setHasExistingMf] = useState("Yes — existing mutual funds");
  const [preferredTime, setPreferredTime] = useState("Weekday Evening (IST)");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!phone.trim() || phone.replace(/[^\d]/g, "").length < 8) {
      setError("Please enter a valid phone or WhatsApp number (with country code for NRIs).");
      return;
    }
    if (!consent) {
      setError("Please tick the consent box so our team can contact you.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await submitLead({
        eventType: "second_opinion_form",
        sourceSection: "second_opinion_form",
        name,
        phone,
        email,
        cityOrCountry,
        primaryGoal,
        sipRange,
        hasExistingMf,
        preferredTime,
        message: notes,
        plannerSummary: plannerNote ? plannerNote.tool + ": " + plannerNote.summary : undefined,
        consent,
      });
      setConfirmation(res.message);
    } catch {
      setError("Could not submit right now. Please tap WhatsApp below for an immediate response.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Upgrade 7: Belong + iNRI-inspired NRI Desk Showcase */}
      <section
        id="nri"
        className="relative overflow-x-clip py-10 sm:py-14 border-b"
        style={{
          background: "var(--sf-band-nri)",
          borderColor: "var(--sf-border)",
        }}
      >
        {/* Faint dotted world-map & orbit SVG backdrop */}
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
          viewBox="0 0 1200 520"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M-60 410 C 260 120, 740 80, 1260 320"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="6 8"
            style={{ color: "var(--sf-eyebrow)" }}
          />
          <path
            d="M-40 470 C 340 240, 820 180, 1240 410"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 10"
            style={{ color: "var(--sf-emerald)" }}
          />
          {/* Subtle world-map dot clusters */}
          {[
            [210, 160], [235, 172], [260, 155], [470, 145], [495, 160], [520, 150],
            [640, 215], [665, 225], [690, 238], [740, 245], [765, 255], [935, 340], [965, 355], [990, 345],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3" fill="currentColor" style={{ color: "var(--sf-ink-muted)" }} />
          ))}
        </svg>

        <div
          ref={nriRef}
          className={
            "relative space-y-8 sf-reveal " + (nriVisible ? "sf-reveal-visible" : "")
          }
        >
          <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left: Belong-style Pain-Point Chips + Headline */}
              <div className="lg:col-span-7 space-y-5">
                <p
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--sf-emerald)" }}
                >
                  <Globe2 className="size-4" aria-hidden="true" />
                  Dedicated NRI Desk · UAE · UK · Australia
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold leading-tight" style={{ color: "var(--sf-ink)" }}>
                  Investing in India from abroad should feel calm, compliant, and effortless
                </h2>
                <p className="text-sm sm:text-base max-w-2xl" style={{ color: "var(--sf-ink-2)" }}>
                  Living overseas while managing NRE/NRO folios, KYC updates, and your parents&apos; India portfolio
                  does not have to mean endless paperwork or unanswered bank emails.
                </p>

                {/* Belong-style tilted pain-point sticker chips */}
                <div className="flex flex-wrap gap-3 pt-1">
                  {NRI_PAIN_POINTS.map((chip) => (
                    <span
                      key={chip.label}
                      className={
                        "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold shadow-sm transition-transform hover:rotate-0 " +
                        chip.tilt
                      }
                      style={{
                        backgroundColor: "var(--sf-card)",
                        borderColor: "var(--sf-border-strong)",
                        color: "var(--sf-ink)",
                      }}
                    >
                      <Sparkles className="size-3.5" style={{ color: "var(--sf-eyebrow)" }} aria-hidden="true" />
                      {chip.label}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <PrimaryCta
                    icon={MessageCircle}
                    onClick={() =>
                      openTrackedWhatsApp(
                        "nri_desk",
                        "Hello Shah Financial NRI Desk, I am an NRI (UAE/UK/Australia) looking for a 15-minute review of my India mutual fund portfolio."
                      )
                    }
                    className="px-6 py-3.5 text-sm sm:text-base"
                  >
                    Chat with our NRI Desk on WhatsApp
                  </PrimaryCta>
                </div>
              </div>

              {/* Right: Crisp NRI Review Snapshot Data Card */}
              <div className="lg:col-span-5">
                <div
                  className="rounded-2xl border p-6 space-y-4 shadow-xl"
                  style={{
                    backgroundColor: "var(--sf-card)",
                    borderColor: "var(--sf-border-strong)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--sf-eyebrow)" }}>
                      NRI Review Snapshot
                    </p>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                      style={{ backgroundColor: "var(--sf-emerald-soft)", color: "var(--sf-emerald)" }}
                    >
                      15-Min Video Call
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold" style={{ color: "var(--sf-ink)" }}>
                    What we tidy up for NRI families
                  </h3>
                  <ul className="space-y-2.5 text-xs sm:text-sm" style={{ color: "var(--sf-ink-2)" }}>
                    {[
                      "NRE vs NRO folio structuring & smooth repatriation clarity",
                      "Updating resident folios to NRI status without panic exits",
                      "Coordination with your CA on DTAA documentation",
                      "Single point of contact in Hyderabad for you and your parents",
                    ].map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <FileCheck2
                          className="size-4 shrink-0 mt-0.5"
                          style={{ color: "var(--sf-emerald)" }}
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* iNRI-style Continuous Horizontal Corridor Marquee */}
          <div className="space-y-2">
            <div className="sf-marquee-viewport" aria-label="NRI corridors we serve">
              <div className="sf-marquee-track px-5 sm:px-0">
                {NRI_CORRIDORS.map((corridor) => (
                  <div
                    key={corridor.id}
                    className={
                      "w-[300px] sm:w-[350px] shrink-0 snap-start rounded-2xl p-6 text-white bg-gradient-to-br shadow-lg border border-white/15 flex flex-col justify-between gap-5 " +
                      corridor.accent
                    }
                  >
                    <div className="space-y-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0F2942] shadow-sm">
                        <MapPin className="size-3.5 text-[#0E6B4E]" aria-hidden="true" />
                        {corridor.pill}
                      </span>
                      <div className="space-y-1">
                        <p className="font-display text-lg font-bold text-white">{corridor.focus}</p>
                        <p className="text-xs text-white/80 leading-relaxed">{corridor.detail}</p>
                      </div>
                    </div>
                    <p className="text-[11px] font-medium text-[#F5B942] border-t border-white/15 pt-3">
                      {corridor.cities}
                    </p>
                  </div>
                ))}
                {NRI_CORRIDORS.map((corridor) => (
                  <div
                    key={corridor.id + "-clone"}
                    aria-hidden="true"
                    className={
                      "sf-marquee-clone w-[300px] sm:w-[350px] shrink-0 rounded-2xl p-6 text-white bg-gradient-to-br shadow-lg border border-white/15 flex flex-col justify-between gap-5 " +
                      corridor.accent
                    }
                  >
                    <div className="space-y-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0F2942] shadow-sm">
                        <MapPin className="size-3.5 text-[#0E6B4E]" aria-hidden="true" />
                        {corridor.pill}
                      </span>
                      <div className="space-y-1">
                        <p className="font-display text-lg font-bold text-white">{corridor.focus}</p>
                        <p className="text-xs text-white/80 leading-relaxed">{corridor.detail}</p>
                      </div>
                    </div>
                    <p className="text-[11px] font-medium text-[#F5B942] border-t border-white/15 pt-3">
                      {corridor.cities}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 15-Minute Second Opinion Split Form Section */}
      <section
        id="second-opinion"
        className="py-10 sm:py-14 border-b"
        style={{
          backgroundColor: "var(--sf-band-b)",
          borderColor: "var(--sf-border)",
        }}
      >
        <div
          ref={formRef}
          className={
            "mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10 space-y-8 sf-reveal " +
            (formVisible ? "sf-reveal-visible" : "")
          }
        >
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--sf-eyebrow)" }}>
              Two Calm Ways to Begin
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold" style={{ color: "var(--sf-ink)" }}>
              Book Your Free 15-Minute Portfolio Second Opinion
            </h2>
            <p className="text-sm sm:text-base" style={{ color: "var(--sf-ink-2)" }}>
              Share a few details below so Prakash or Darshini Shah&apos;s team prepares before we speak. Zero sales
              pitch.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: High-contrast Dark Deliverable Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl bg-gradient-to-br from-[#0F243D] to-[#0E3F33] text-white p-6 sm:p-7 space-y-5 shadow-xl border border-white/15">
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F5B942]">
                    What You Actually Get in 15 Minutes
                  </p>
                  <p className="text-sm text-white/80">
                    Three clear observations you can keep. Nothing is sold on the call.
                  </p>
                </div>

                <ol className="space-y-4">
                  {FIFTEEN_MIN_DELIVERABLES.map((item, idx) => (
                    <li key={item.name} className="flex items-start gap-3">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#F5B942] font-display text-xs font-extrabold text-[#0B1628]">
                        {idx + 1}
                      </span>
                      <div className="space-y-0.5">
                        <p className="text-sm font-bold text-white">{item.name}</p>
                        <p className="text-xs text-white/80 leading-relaxed">{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                {plannerNote ? (
                  <div className="rounded-xl bg-[#0B1628]/70 border border-[#F5B942]/45 p-4 space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#F5B942]">Attached: {plannerNote.tool}</span>
                      <button
                        type="button"
                        onClick={onClearPlannerNote}
                        className="text-white/70 hover:text-white underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="text-white/90 leading-relaxed">{plannerNote.summary}</p>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={onJumpToCalculators}
                    className="w-full rounded-xl border border-white/25 bg-white/10 hover:bg-white/15 px-4 py-3 text-xs font-semibold text-white text-left transition-colors cursor-pointer"
                  >
                    Optional: Want to attach your Goal Studio or Delay Cost numbers? Open Calculators →
                  </button>
                )}

                <div className="pt-3 border-t border-white/15 flex flex-wrap gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() =>
                      openTrackedWhatsApp(
                        "second_opinion_card",
                        "Hello Shah Financial, I would like to schedule a Free 15-Minute Portfolio Second Opinion."
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-[#34D399] hover:underline font-semibold cursor-pointer"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Prefer WhatsApp?
                  </button>
                  <span className="text-white/30">|</span>
                  <a
                    href={"tel:" + BRAND.phoneE164}
                    onClick={() => trackCallClick("second_opinion_card")}
                    className="inline-flex items-center gap-1.5 text-white/85 hover:text-white font-semibold"
                  >
                    <Phone className="size-4 text-[#F5B942]" aria-hidden="true" />
                    {BRAND.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Lead Form wired to Shah Financial - Website Leads */}
            <div
              className="lg:col-span-7 rounded-2xl border p-6 sm:p-8 shadow-lg"
              style={{
                backgroundColor: "var(--sf-card)",
                borderColor: "var(--sf-border)",
              }}
            >
              {confirmation ? (
                <div className="py-8 text-center space-y-4">
                  <div
                    className="mx-auto flex size-14 items-center justify-center rounded-full"
                    style={{ backgroundColor: "var(--sf-emerald-soft)", color: "var(--sf-emerald)" }}
                  >
                    <CheckCircle2 className="size-8" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold" style={{ color: "var(--sf-ink)" }}>
                    Second Opinion Request Received
                  </h3>
                  <p className="text-sm max-w-md mx-auto leading-relaxed" style={{ color: "var(--sf-ink-2)" }}>
                    {confirmation}
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <SecondaryCta
                      icon={MessageCircle}
                      onClick={() =>
                        openTrackedWhatsApp(
                          "form_confirmation",
                          "Hello Shah Financial, I just submitted my 15-Minute Second Opinion request under the name " +
                            name +
                            "."
                        )
                      }
                      className="px-5 py-3 text-sm"
                    >
                      Say Hello on WhatsApp
                    </SecondaryCta>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="sf-name" className="text-xs font-semibold" style={{ color: "var(--sf-ink)" }}>
                        Full Name *
                      </label>
                      <input
                        id="sf-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Rajesh Kulkarni"
                        className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
                        style={{
                          backgroundColor: "var(--sf-input-bg)",
                          borderColor: "var(--sf-border)",
                          color: "var(--sf-ink)",
                        }}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="sf-phone" className="text-xs font-semibold" style={{ color: "var(--sf-ink)" }}>
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="sf-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX or +971 / +44"
                        className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
                        style={{
                          backgroundColor: "var(--sf-input-bg)",
                          borderColor: "var(--sf-border)",
                          color: "var(--sf-ink)",
                        }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="sf-email" className="text-xs font-semibold" style={{ color: "var(--sf-ink)" }}>
                        Email (Optional)
                      </label>
                      <input
                        id="sf-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
                        style={{
                          backgroundColor: "var(--sf-input-bg)",
                          borderColor: "var(--sf-border)",
                          color: "var(--sf-ink)",
                        }}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="sf-city" className="text-xs font-semibold" style={{ color: "var(--sf-ink)" }}>
                        City / Country (if NRI)
                      </label>
                      <input
                        id="sf-city"
                        type="text"
                        value={cityOrCountry}
                        onChange={(e) => setCityOrCountry(e.target.value)}
                        placeholder="e.g. Hyderabad, Dubai, London"
                        className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
                        style={{
                          backgroundColor: "var(--sf-input-bg)",
                          borderColor: "var(--sf-border)",
                          color: "var(--sf-ink)",
                        }}
                      />
                    </div>
                  </div>

                  {/* Primary Focus */}
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold" style={{ color: "var(--sf-ink)" }}>
                      Primary Focus
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {["Portfolio Second Opinion","Retirement & SWP Planning","Child's Higher Education","NRI Mutual Fund Desk (NRE/NRO)","Starting Disciplined SIPs"].map((opt) => {
                        const active = primaryGoal === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setPrimaryGoal(opt)}
                            className="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                            style={{
                              backgroundColor: active ? "var(--sf-rail-active-bg)" : "var(--sf-input-bg)",
                              borderColor: active ? "var(--sf-rail-bar)" : "var(--sf-border)",
                              color: "var(--sf-ink)",
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Monthly SIP Range */}
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold" style={{ color: "var(--sf-ink)" }}>
                      Monthly SIP / Investment Range
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {["₹10k – ₹25k / mo","₹25k – ₹1L / mo","₹1L+ / mo","Existing portfolio (₹25L+)","Not sure yet"].map((opt) => {
                        const active = sipRange === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSipRange(opt)}
                            className="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                            style={{
                              backgroundColor: active ? "var(--sf-rail-active-bg)" : "var(--sf-input-bg)",
                              borderColor: active ? "var(--sf-rail-bar)" : "var(--sf-border)",
                              color: "var(--sf-ink)",
                            }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Existing Mutual Funds */}
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold" style={{ color: "var(--sf-ink)" }}>
                        Existing Mutual Funds?
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {["Yes — existing mutual funds","Mostly FDs / Bank deposits","Starting fresh","Not sure"].map((opt) => {
                          const active = hasExistingMf === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setHasExistingMf(opt)}
                              className="rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                              style={{
                                backgroundColor: active ? "var(--sf-rail-active-bg)" : "var(--sf-input-bg)",
                                borderColor: active ? "var(--sf-rail-bar)" : "var(--sf-border)",
                                color: "var(--sf-ink)",
                              }}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Preferred Call Slot */}
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold" style={{ color: "var(--sf-ink)" }}>
                        Preferred Call Slot
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {["Weekday Morning (IST)","Weekday Afternoon (IST)","Weekday Evening (IST)","Saturday (IST / NRI Friendly)"].map((opt) => {
                          const active = preferredTime === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setPreferredTime(opt)}
                              className="rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                              style={{
                                backgroundColor: active ? "var(--sf-rail-active-bg)" : "var(--sf-input-bg)",
                                borderColor: active ? "var(--sf-rail-bar)" : "var(--sf-border)",
                                color: "var(--sf-ink)",
                              }}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="sf-notes" className="text-xs font-semibold" style={{ color: "var(--sf-ink)" }}>
                      Anything specific you would like us to check? (Optional)
                    </label>
                    <textarea
                      id="sf-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Overlapping equity funds, NRI KYC update, or retirement SWP plan..."
                      className="w-full rounded-xl border px-3.5 py-2.5 text-sm"
                      style={{
                        backgroundColor: "var(--sf-input-bg)",
                        borderColor: "var(--sf-border)",
                        color: "var(--sf-ink)",
                      }}
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-xs cursor-pointer" style={{ color: "var(--sf-ink-2)" }}>
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 size-4 rounded accent-[#0E6B4E]"
                    />
                    <span>
                      I agree to be contacted by Shah Financial (AMFI ARN-158495 / ARN-118122) by phone or WhatsApp
                      regarding my enquiry.
                    </span>
                  </label>

                  {error ? (
                    <p
                      role="alert"
                      className="rounded-xl px-4 py-2.5 text-xs font-semibold"
                      style={{ backgroundColor: "var(--sf-danger-soft)", color: "var(--sf-danger)" }}
                    >
                      {error}
                    </p>
                  ) : null}

                  <div className="space-y-2 pt-1">
                    <PrimaryCta
                      type="submit"
                      disabled={submitting}
                      className="w-full px-4 sm:px-6 py-4 text-xs sm:text-base whitespace-nowrap"
                    >
                      {submitting ? "Confirming Your Request..." : "Book Free 15-Min Second Opinion"}
                    </PrimaryCta>
                    <CtaReassurance className="text-center" />
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Single High-Contrast Closing CTA Band (always deep navy + luminous Gold CTA) */}
      <section className="bg-gradient-to-br from-[#081526] via-[#0F243D] to-[#0E3A2F] text-white py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10 text-center space-y-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5B942]">
            Start With One Calm Conversation
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold max-w-3xl mx-auto leading-tight">
            Fifteen minutes today can save years of silent portfolio overlap and missed compounding.
          </h2>
          <p className="text-sm sm:text-base text-white/80 max-w-xl mx-auto">
            Speak directly with Prakash &amp; Darshini Shah&apos;s practice in Hyderabad — in person, over video, or on
            WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <PrimaryCta
              forceGold
              onClick={() => {
                const el = document.getElementById("second-opinion");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="w-full sm:w-auto px-7 py-4 text-sm sm:text-base"
            >
              Book Free 15-Min Second Opinion
            </PrimaryCta>
            <SecondaryCta
              tone="ondark"
              icon={MessageCircle}
              onClick={() =>
                openTrackedWhatsApp(
                  "closing_band",
                  "Hello Shah Financial, I would like to book a Free 15-Minute Portfolio Second Opinion."
                )
              }
              className="w-full sm:w-auto px-6 py-4 text-sm sm:text-base"
            >
              Chat on WhatsApp
            </SecondaryCta>
          </div>
          <CtaReassurance tone="ondark" />
        </div>
      </section>
    </>
  );
}
