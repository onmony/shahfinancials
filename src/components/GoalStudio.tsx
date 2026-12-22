import { useMemo, useState } from "react";
import { Check, ArrowLeft, MessageCircle, FileText, AlertCircle, CheckCircle2 } from "lucide-react";
import { DISCLAIMERS, GOAL_PRESETS } from "../lib/data";
import {
  calcInflatedGoal,
  calcRequiredMonthlySip,
  formatInrCompact,
  formatInrFull,
} from "../lib/finance";
import { openTrackedWhatsApp } from "../lib/transport";
import { ConversionNudge } from "./ConversionNudge";
import { CtaReassurance, PrimaryCta, SecondaryCta } from "./Cta";

export interface GoalStudioSnapshot {
  goals: { label: string; years: number; futureValue: number; requiredSip: number }[];
  totalFutureCorpus: number;
  totalRequiredSip: number;
  currentMonthlySip: number;
  monthlySipGap: number;
  expectedReturnPct: number;
}

interface GoalStudioProps {
  onSendToSecondOpinion: (snapshot: GoalStudioSnapshot) => void;
}

interface GoalState {
  cost: number;
  years: number;
  inflation: number;
}

export function GoalStudio({ onSendToSecondOpinion }: GoalStudioProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedIds, setSelectedIds] = useState<string[]>(["education", "retirement"]);
  const [goalInputs, setGoalInputs] = useState<Record<string, GoalState>>(() => {
    const init: Record<string, GoalState> = {};
    for (const g of GOAL_PRESETS) {
      init[g.id] = { cost: g.defaultCost, years: g.defaultYears, inflation: g.defaultInflation };
    }
    return init;
  });
  const [currentSip, setCurrentSip] = useState<number>(35000);
  const [expectedReturn, setExpectedReturn] = useState<number>(12);

  const toggleGoal = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((x) => x !== id) : prev;
      }
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const updateGoal = (id: string, patch: Partial<GoalState>) => {
    setGoalInputs((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } }));
  };

  const snapshot: GoalStudioSnapshot = useMemo(() => {
    const goals = selectedIds.map((id) => {
      const preset = GOAL_PRESETS.find((g) => g.id === id) || GOAL_PRESETS[0];
      const st = goalInputs[id];
      const futureValue = calcInflatedGoal(st.cost, st.inflation, st.years);
      const requiredSip = calcRequiredMonthlySip(futureValue, expectedReturn, st.years);
      return {
        label: preset.label,
        years: st.years,
        futureValue,
        requiredSip,
      };
    });
    const totalFutureCorpus = goals.reduce((acc, g) => acc + g.futureValue, 0);
    const totalRequiredSip = goals.reduce((acc, g) => acc + g.requiredSip, 0);
    const monthlySipGap = Math.max(0, totalRequiredSip - currentSip);
    return {
      goals,
      totalFutureCorpus,
      totalRequiredSip,
      currentMonthlySip: currentSip,
      monthlySipGap,
      expectedReturnPct: expectedReturn,
    };
  }, [selectedIds, goalInputs, currentSip, expectedReturn]);

  const coveragePct =
    snapshot.totalRequiredSip > 0
      ? Math.min(100, Math.round((snapshot.currentMonthlySip / snapshot.totalRequiredSip) * 100))
      : 100;

  const whatsappSummary =
    "Hello Shah Financial, I used Goal Studio on your website. Selected goals: " +
    snapshot.goals.map((g) => g.label + " (" + g.years + " yrs)").join(", ") +
    ". Target corpus: " +
    formatInrCompact(snapshot.totalFutureCorpus) +
    ". Required SIP: " +
    formatInrFull(snapshot.totalRequiredSip) +
    "/mo vs Current SIP: " +
    formatInrFull(snapshot.currentMonthlySip) +
    "/mo (Monthly Gap: " +
    formatInrFull(snapshot.monthlySipGap) +
    "/mo). I would like a Free 15-Min Portfolio Second Opinion. Source: Goal Studio.";

  return (
    <section id="goal-studio" className="sf-forest-band py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E5C98B]">
            Interactive Goal Studio
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-white">
            See your real monthly SIP gap in three calm steps
          </h2>
          <p className="text-sm sm:text-base text-white/80">
            No login or phone number required to explore. Every assumption is shown openly so you can test your own family numbers.
          </p>
        </div>

        {/* Gentle Step Indicator */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {[
            { num: 1 as const, label: "1. Pick Goals" },
            { num: 2 as const, label: "2. Cost & Timeline" },
            { num: 3 as const, label: "3. Your Monthly Gap" },
          ].map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num)}
              className={
                "px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer " +
                (step === s.num
                  ? "bg-white text-[#0F2942] shadow-md"
                  : "bg-white/10 border border-white/25 text-white hover:bg-white/20")
              }
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Progressive Disclosure Steps */}
          <div className="lg:col-span-7 rounded-2xl border border-white/20 bg-white p-6 sm:p-7 shadow-2xl shadow-black/25 space-y-6">
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0F2942]">
                    Which family goals matter most right now?
                  </h3>
                  <p className="text-sm text-[#64748B] mt-1">
                    Select 1 to 3 goals. You can adjust every rupee and year in the next step.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {GOAL_PRESETS.map((g) => {
                    const active = selectedIds.includes(g.id);
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => toggleGoal(g.id)}
                        className={
                          "text-left rounded-xl p-4 border transition-all cursor-pointer " +
                          (active
                            ? "border-[#0F4C3A] bg-[#ECFDF5]/70 ring-1 ring-[#0F4C3A]"
                            : "border-[#E2E8E4] bg-[#FAFBF9] hover:border-[#0F4C3A]/50")
                        }
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-display font-semibold text-sm text-[#0F2942]">
                            {g.label}
                          </span>
                          <span
                            className={
                              "flex size-5 items-center justify-center rounded-full border shrink-0 " +
                              (active
                                ? "bg-[#0F4C3A] border-[#0F4C3A] text-white"
                                : "border-[#CBD5E1] bg-white")
                            }
                          >
                            {active && <Check className="size-3" />}
                          </span>
                        </div>
                        <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">{g.subtitle}</p>
                        <p className="text-[11px] text-[#0F4C3A] font-medium mt-2 tabular-nums">
                          Default: {formatInrCompact(g.defaultCost)} today · {g.defaultYears} yrs
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="flex justify-end pt-2">
                  <PrimaryCta onClick={() => setStep(2)} className="px-5 py-2.5 text-sm">
                    Next: Tune Cost &amp; Years
                  </PrimaryCta>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0F2942]">
                    Adjust today&apos;s cost, timeline, and inflation
                  </h3>
                  <p className="text-sm text-[#64748B] mt-1">
                    Slide to match your family&apos;s realistic targets.
                  </p>
                </div>

                <div className="space-y-5">
                  {selectedIds.map((id) => {
                    const preset = GOAL_PRESETS.find((g) => g.id === id) || GOAL_PRESETS[0];
                    const st = goalInputs[id];
                    const futureVal = calcInflatedGoal(st.cost, st.inflation, st.years);
                    return (
                      <div
                        key={id}
                        className="rounded-xl border border-[#E2E8E4] bg-[#FAFBF9] p-4 space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-display font-semibold text-sm text-[#0F2942]">
                            {preset.label}
                          </span>
                          <span className="text-xs font-semibold text-[#0F4C3A] bg-[#ECFDF5] px-2.5 py-1 rounded-full tabular-nums">
                            Future target: {formatInrCompact(futureVal)}
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs">
                            <span className="text-[#475569]">Today&apos;s Cost</span>
                            <span className="font-semibold text-[#0F2942] tabular-nums">
                              {formatInrCompact(st.cost)}
                            </span>
                          </div>
                          <input
                            type="range"
                            className="sf-slider"
                            min={preset.minCost}
                            max={preset.maxCost}
                            step={preset.stepCost}
                            value={st.cost}
                            onChange={(e) => updateGoal(id, { cost: Number(e.target.value) })}
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <div className="flex justify-between text-xs">
                              <span className="text-[#475569]">Years to Goal</span>
                              <span className="font-semibold text-[#0F2942] tabular-nums">
                                {st.years} years
                              </span>
                            </div>
                            <input
                              type="range"
                              className="sf-slider"
                              min={preset.minYears}
                              max={preset.maxYears}
                              step={1}
                              value={st.years}
                              onChange={(e) => updateGoal(id, { years: Number(e.target.value) })}
                            />
                          </div>

                          <div className="space-y-1.5">
                            <div className="flex justify-between text-xs">
                              <span className="text-[#475569]">Assumed Inflation</span>
                              <span className="font-semibold text-[#0F2942] tabular-nums">
                                {st.inflation}% p.a.
                              </span>
                            </div>
                            <input
                              type="range"
                              className="sf-slider"
                              min={4}
                              max={12}
                              step={1}
                              value={st.inflation}
                              onChange={(e) => updateGoal(id, { inflation: Number(e.target.value) })}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-[#475569] hover:bg-[#F3F6F4] cursor-pointer"
                  >
                    <ArrowLeft className="size-4" />
                    Back
                  </button>
                  <PrimaryCta onClick={() => setStep(3)} className="px-5 py-2.5 text-sm">
                    Next: Compare Current SIP
                  </PrimaryCta>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0F2942]">
                    Compare against your current monthly SIP
                  </h3>
                  <p className="text-sm text-[#64748B] mt-1">
                    Adjust your existing monthly investment and illustrative annual return assumption.
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-[#1E293B]">Current Monthly SIP (all goals combined)</span>
                      <span className="font-bold text-[#0F2942] tabular-nums">
                        {formatInrFull(currentSip)}/mo
                      </span>
                    </div>
                    <input
                      type="range"
                      className="sf-slider"
                      min={0}
                      max={300000}
                      step={5000}
                      value={currentSip}
                      onChange={(e) => setCurrentSip(Number(e.target.value))}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-[#1E293B]">
                        Illustrative Annual Return Assumption
                      </span>
                      <span className="font-bold text-[#0F4C3A] tabular-nums">
                        {expectedReturn}% p.a.
                      </span>
                    </div>
                    <input
                      type="range"
                      className="sf-slider"
                      min={8}
                      max={15}
                      step={0.5}
                      value={expectedReturn}
                      onChange={(e) => setExpectedReturn(Number(e.target.value))}
                    />
                    <p className="text-xs text-[#64748B]">
                      Stated assumption only (default 12% for long-term diversified equity-oriented SIPs). Actual market returns vary.
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-[#475569] hover:bg-[#F3F6F4] cursor-pointer"
                  >
                    <ArrowLeft className="size-4" />
                    Back to Goals
                  </button>
                  <PrimaryCta onClick={() => onSendToSecondOpinion(snapshot)} className="px-5 py-2.5 text-sm">
                    Get My Portfolio Second Opinion
                  </PrimaryCta>
                </div>
              </div>
            )}
          </div>

          {/* Right: Live Sample Goal Report & Monthly Gap */}
          <div className="lg:col-span-5 rounded-2xl border border-[#E5C98B]/40 bg-white shadow-2xl shadow-black/30 overflow-hidden ring-1 ring-[#E5C98B]/30">
            <div className="bg-[#0F2942] px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="size-4 text-[#C59B43]" />
                <span className="font-display font-semibold text-sm">
                  Live Sample Family Goal Report
                </span>
              </div>
              <span className="text-xs text-white/75 tabular-nums">{expectedReturn}% p.a.</span>
            </div>

            <div className="p-6 space-y-5">
              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#F3F6F4] p-3.5">
                  <p className="text-[11px] font-medium text-[#475569]">Combined Future Target</p>
                  <p className="font-display text-lg font-bold text-[#0F2942] mt-0.5 tabular-nums">
                    {formatInrCompact(snapshot.totalFutureCorpus)}
                  </p>
                </div>
                <div className="rounded-xl bg-[#ECFDF5] p-3.5">
                  <p className="text-[11px] font-medium text-[#0F4C3A]">Required Monthly SIP</p>
                  <p className="font-display text-lg font-bold text-[#0F4C3A] mt-0.5 tabular-nums">
                    {formatInrFull(snapshot.totalRequiredSip)}
                  </p>
                </div>
              </div>

              {/* Monthly SIP Gap Callout (Warm Amber when gap > 0, Emerald when covered) */}
              {snapshot.monthlySipGap > 0 ? (
                <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309]">
                      <AlertCircle className="size-4" />
                      Illustrative Monthly SIP Gap
                    </span>
                    <span className="font-display text-lg font-bold text-[#B45309] tabular-nums">
                      {formatInrFull(snapshot.monthlySipGap)}/mo
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#FEF3C7] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#15803D] transition-all duration-300"
                      style={{ width: coveragePct + "%" }}
                    />
                  </div>
                  <p className="text-xs text-[#78350F] tabular-nums">
                    Your current SIP covers {coveragePct}% of these inflation-adjusted goals.
                  </p>
                </div>
              ) : (
                <div className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-4 flex items-center gap-3">
                  <CheckCircle2 className="size-5 text-[#15803D] shrink-0" />
                  <div className="text-xs text-[#0F4C3A]">
                    <p className="font-semibold">Your current SIP covers these illustrative targets.</p>
                    <p className="mt-0.5">A Second Opinion can still check fund overlap, risk mix, and tax efficiency.</p>
                  </div>
                </div>
              )}

              {/* Per-Goal Breakdown */}
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Goal Breakdown
                </p>
                {snapshot.goals.map((g) => (
                  <div
                    key={g.label}
                    className="flex items-center justify-between text-xs py-2 border-b border-[#F1F5F9] last:border-0"
                  >
                    <div>
                      <p className="font-semibold text-[#0F2942]">{g.label}</p>
                      <p className="text-[#64748B] tabular-nums">
                        In {g.years} yrs · Target {formatInrCompact(g.futureValue)}
                      </p>
                    </div>
                    <span className="font-semibold text-[#0F4C3A] tabular-nums">
                      {formatInrFull(g.requiredSip)}/mo
                    </span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="space-y-2.5 pt-1">
                <PrimaryCta onClick={() => onSendToSecondOpinion(snapshot)} className="w-full px-4 py-3 text-sm">
                  Get My Portfolio Second Opinion
                </PrimaryCta>
                <CtaReassurance />
                <SecondaryCta
                  icon={MessageCircle}
                  onClick={() => openTrackedWhatsApp("goal_studio_whatsapp", whatsappSummary)}
                  className="w-full px-4 py-2.5 text-sm"
                >
                  Chat on WhatsApp
                </SecondaryCta>
              </div>

              <p className="text-[11px] text-[#64748B] leading-relaxed">
                {DISCLAIMERS.illustrative}
              </p>
            </div>
          </div>
        </div>

        <ConversionNudge
          eyebrow={snapshot.monthlySipGap > 0 ? "Your monthly gap" : "Goals covered on these assumptions"}
          title={
            snapshot.monthlySipGap > 0
              ? "This plan is short by " + formatInrFull(snapshot.monthlySipGap) + " a month"
              : "These illustrative targets are covered by the SIP you entered"
          }
          body={
            snapshot.monthlySipGap > 0
              ? "Required SIP " +
                formatInrFull(snapshot.totalRequiredSip) +
                "/mo against " +
                formatInrFull(snapshot.currentMonthlySip) +
                "/mo currently invested, for a " +
                formatInrCompact(snapshot.totalFutureCorpus) +
                " combined target. Take this gap into a 15-minute second opinion, or send it on WhatsApp."
              : "A second opinion can still check fund overlap, the risk mix, and whether Regular or Direct plans fit how your family decides. The numbers travel with the request."
          }
          primaryLabel="Get My Portfolio Second Opinion"
          onPrimary={() => onSendToSecondOpinion(snapshot)}
          whatsappSource="goal_studio_nudge_whatsapp"
          whatsappMessage={whatsappSummary}
        />
      </div>
    </section>
  );
}
