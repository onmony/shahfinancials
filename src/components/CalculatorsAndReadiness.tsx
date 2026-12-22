import { useMemo, useState } from "react";
import { Clock, TrendingUp, Layers, GraduationCap, ArrowRight, RotateCcw, MessageCircle, CheckCircle2 } from "lucide-react";
import { DISCLAIMERS, READINESS_QUESTIONS } from "../lib/data";
import {
  calcCostOfDelay,
  calcInflatedGoal,
  calcRequiredMonthlySip,
  calcSipFutureValue,
  calcStepUpSip,
  formatInrCompact,
  formatInrFull,
} from "../lib/finance";
import { openTrackedWhatsApp } from "../lib/transport";

interface CalcAndReadinessProps {
  onSendReadinessToForm: (score: number, label: string) => void;
}

type CalcTab = "delay" | "sip" | "stepup" | "education";

export function CalculatorsAndReadiness({ onSendReadinessToForm }: CalcAndReadinessProps) {
  const [tab, setTab] = useState<CalcTab>("delay");

  // Cost of Delay state
  const [delayTarget, setDelayTarget] = useState(10000000); // Rs 1 Cr
  const [delayYears, setDelayYears] = useState(15);
  const [delayReturn, setDelayReturn] = useState(12);

  // SIP state
  const [sipMonthly, setSipMonthly] = useState(25000);
  const [sipYears, setSipYears] = useState(15);
  const [sipReturn, setSipReturn] = useState(12);

  // Step-Up SIP state
  const [stepMonthly, setStepMonthly] = useState(25000);
  const [stepPct, setStepPct] = useState(10);
  const [stepYears, setStepYears] = useState(15);
  const [stepReturn, setStepReturn] = useState(12);

  // Education Goal state
  const [eduCost, setEduCost] = useState(2500000);
  const [eduYears, setEduYears] = useState(12);
  const [eduInflation, setEduInflation] = useState(10);
  const [eduReturn, setEduReturn] = useState(12);

  // Goal Readiness Check state
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizDone, setQuizDone] = useState(false);

  const delayRows = useMemo(
    () => calcCostOfDelay(delayTarget, delayReturn, delayYears),
    [delayTarget, delayReturn, delayYears]
  );
  const sipRes = useMemo(
    () => calcSipFutureValue(sipMonthly, sipReturn, sipYears),
    [sipMonthly, sipReturn, sipYears]
  );
  const stepRes = useMemo(
    () => calcStepUpSip(stepMonthly, stepPct, stepReturn, stepYears),
    [stepMonthly, stepPct, stepReturn, stepYears]
  );
  const flatCompare = useMemo(
    () => calcSipFutureValue(stepMonthly, stepReturn, stepYears),
    [stepMonthly, stepReturn, stepYears]
  );
  const eduFuture = useMemo(
    () => calcInflatedGoal(eduCost, eduInflation, eduYears),
    [eduCost, eduInflation, eduYears]
  );
  const eduSip = useMemo(
    () => calcRequiredMonthlySip(eduFuture, eduReturn, eduYears),
    [eduFuture, eduReturn, eduYears]
  );

  const totalScore = Object.values(answers).reduce((a, b) => a + b, 0);
  const scoreBand =
    totalScore >= 80
      ? { label: "Well-Structured Foundation", tone: "text-[#0F4C3A] bg-[#ECFDF5]", note: "Your basics are strong. A quick Portfolio Second Opinion can validate fund overlap, tax efficiency, and rebalancing rules." }
      : totalScore >= 50
      ? { label: "Good Start, Clear Gaps to Close", tone: "text-[#85611F] bg-[#FBF7EE]", note: "You are saving actively, yet unmapped goals or unreviewed funds could quietly slow compounding. A 15-minute clarity call will help." }
      : { label: "Needs Calm Structure First", tone: "text-[#B45309] bg-[#FFFBEB]", note: "Before adding more funds, structuring your emergency reserve, protection cover, and goal timeline will give your family immediate peace of mind." };

  const handleSelectOption = (qId: string, score: number) => {
    const next = { ...answers, [qId]: score };
    setAnswers(next);
    if (qIndex < READINESS_QUESTIONS.length - 1) {
      setQIndex(qIndex + 1);
    } else {
      setQuizDone(true);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setQIndex(0);
    setQuizDone(false);
  };

  const tabs: { id: CalcTab; label: string; icon: typeof Clock }[] = [
    { id: "delay", label: "Cost of Delay", icon: Clock },
    { id: "sip", label: "SIP", icon: TrendingUp },
    { id: "stepup", label: "Step-Up SIP", icon: Layers },
    { id: "education", label: "Education Goal", icon: GraduationCap },
  ];

  const currentQ = READINESS_QUESTIONS[qIndex];

  return (
    <section id="calculators" className="py-16 sm:py-20 bg-white border-y border-[#E2E8E4]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-16">
        {/* Part A: Tabbed Calculators */}
        <div className="space-y-6">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
              Transparent Maths, Zero Hype
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942]">
              Why starting calmly today beats waiting for the &ldquo;perfect&rdquo; market
            </h2>
          </div>

          {/* Calculator Tabs */}
          <div className="flex flex-wrap gap-2">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={
                    "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer " +
                    (active
                      ? "bg-[#0F2942] text-white"
                      : "bg-[#F3F6F4] text-[#475569] hover:text-[#0F2942]")
                  }
                >
                  <Icon className="size-4" />
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#E2E8E4] bg-[#FAFBF9] p-6 sm:p-8">
            {tab === "delay" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0F2942]">
                      Cost of Delay Calculator
                    </h3>
                    <p className="text-sm text-[#475569] mt-1">
                      See how waiting 1, 3, or 5 years raises the monthly SIP needed to reach the exact same family goal.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span className="text-[#475569]">Target Goal Corpus</span>
                      <span className="font-bold text-[#0F2942] tabular-nums">{formatInrCompact(delayTarget)}</span>
                    </div>
                    <input
                      type="range"
                      className="sf-slider"
                      min={2000000}
                      max={50000000}
                      step={500000}
                      value={delayTarget}
                      onChange={(e) => setDelayTarget(Number(e.target.value))}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span className="text-[#475569]">Time Available Today</span>
                      <span className="font-bold text-[#0F2942] tabular-nums">{delayYears} years</span>
                    </div>
                    <input
                      type="range"
                      className="sf-slider"
                      min={8}
                      max={25}
                      step={1}
                      value={delayYears}
                      onChange={(e) => setDelayYears(Number(e.target.value))}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span className="text-[#475569]">Illustrative Return</span>
                      <span className="font-bold text-[#0F4C3A] tabular-nums">{delayReturn}% p.a.</span>
                    </div>
                    <input
                      type="range"
                      className="sf-slider"
                      min={8}
                      max={15}
                      step={0.5}
                      value={delayReturn}
                      onChange={(e) => setDelayReturn(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {delayRows.map((row) => (
                      <div
                        key={row.delayYears}
                        className={
                          "rounded-xl p-4 border " +
                          (row.delayYears === 0
                            ? "border-[#A7F3D0] bg-[#ECFDF5]"
                            : "border-[#E2E8E4] bg-white")
                        }
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                            {row.delayYears === 0 ? "Start Today" : "Wait " + row.delayYears + (row.delayYears === 1 ? " Year" : " Years")}
                          </span>
                          <span className="text-xs text-[#64748B] tabular-nums">
                            {row.remainingYears} yrs left
                          </span>
                        </div>
                        <p className="font-display text-xl font-bold text-[#0F2942] mt-2 tabular-nums">
                          {formatInrFull(row.monthlySip)}
                          <span className="text-xs font-normal text-[#64748B]">/mo</span>
                        </p>
                        {row.delayYears === 0 ? (
                          <p className="text-xs font-medium text-[#15803D] mt-1">
                            Baseline monthly commitment
                          </p>
                        ) : (
                          <p className="text-xs font-medium text-[#B45309] mt-1 tabular-nums">
                            +{formatInrFull(row.extraMonthlySip)}/mo higher · +{formatInrCompact(row.extraTotalContribution)} extra invested
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] text-[#64748B] leading-relaxed">
                    {DISCLAIMERS.illustrative} {DISCLAIMERS.mutualFund}
                  </p>
                </div>
              </div>
            )}

            {tab === "sip" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <h3 className="font-display text-lg font-bold text-[#0F2942]">Monthly SIP Calculator</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#475569]">Monthly SIP Amount</span>
                      <span className="font-bold text-[#0F2942] tabular-nums">{formatInrFull(sipMonthly)}</span>
                    </div>
                    <input type="range" className="sf-slider" min={5000} max={250000} step={5000} value={sipMonthly} onChange={(e) => setSipMonthly(Number(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#475569]">Investment Horizon</span>
                      <span className="font-bold text-[#0F2942] tabular-nums">{sipYears} years</span>
                    </div>
                    <input type="range" className="sf-slider" min={3} max={30} step={1} value={sipYears} onChange={(e) => setSipYears(Number(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#475569]">Illustrative Return</span>
                      <span className="font-bold text-[#0F4C3A] tabular-nums">{sipReturn}% p.a.</span>
                    </div>
                    <input type="range" className="sf-slider" min={8} max={15} step={0.5} value={sipReturn} onChange={(e) => setSipReturn(Number(e.target.value))} />
                  </div>
                </div>
                <div className="lg:col-span-6 rounded-2xl bg-white border border-[#E2E8E4] p-6 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C3A]">
                    Illustrative Projected Value
                  </p>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#0F2942] tabular-nums">
                    {formatInrCompact(sipRes.futureValue)}
                  </p>
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="rounded-xl bg-[#F3F6F4] p-3">
                      <p className="text-xs text-[#64748B]">Total Invested</p>
                      <p className="font-display font-bold text-[#0F2942] mt-0.5 tabular-nums">{formatInrCompact(sipRes.totalInvested)}</p>
                    </div>
                    <div className="rounded-xl bg-[#ECFDF5] p-3">
                      <p className="text-xs text-[#0F4C3A]">Illustrative Growth</p>
                      <p className="font-display font-bold text-[#15803D] mt-0.5 tabular-nums">{formatInrCompact(sipRes.estimatedReturns)}</p>
                    </div>
                  </div>
                  <p className="text-[11px] text-[#64748B]">{DISCLAIMERS.illustrative}</p>
                </div>
              </div>
            )}

            {tab === "stepup" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <h3 className="font-display text-lg font-bold text-[#0F2942]">Step-Up SIP Calculator</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#475569]">Starting Monthly SIP</span>
                      <span className="font-bold text-[#0F2942] tabular-nums">{formatInrFull(stepMonthly)}</span>
                    </div>
                    <input type="range" className="sf-slider" min={5000} max={200000} step={5000} value={stepMonthly} onChange={(e) => setStepMonthly(Number(e.target.value))} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-[#475569]">Annual Step-Up</span>
                        <span className="font-bold text-[#0F4C3A] tabular-nums">{stepPct}% / yr</span>
                      </div>
                      <input type="range" className="sf-slider" min={5} max={20} step={1} value={stepPct} onChange={(e) => setStepPct(Number(e.target.value))} />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-[#475569]">Years</span>
                        <span className="font-bold text-[#0F2942] tabular-nums">{stepYears} yrs</span>
                      </div>
                      <input type="range" className="sf-slider" min={5} max={25} step={1} value={stepYears} onChange={(e) => setStepYears(Number(e.target.value))} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#475569]">Illustrative Return</span>
                      <span className="font-bold text-[#0F4C3A] tabular-nums">{stepReturn}% p.a.</span>
                    </div>
                    <input type="range" className="sf-slider" min={8} max={15} step={0.5} value={stepReturn} onChange={(e) => setStepReturn(Number(e.target.value))} />
                  </div>
                </div>
                <div className="lg:col-span-6 rounded-2xl bg-white border border-[#E2E8E4] p-6 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C3A]">
                    Step-Up SIP Projected Value
                  </p>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#0F2942] tabular-nums">
                    {formatInrCompact(stepRes.futureValue)}
                  </p>
                  <div className="rounded-xl bg-[#ECFDF5] p-3.5 text-xs text-[#0F4C3A] tabular-nums">
                    <strong>+{formatInrCompact(Math.max(0, stepRes.futureValue - flatCompare.futureValue))}</strong> more than a flat {formatInrFull(stepMonthly)}/mo SIP over {stepYears} years.
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-[#F3F6F4] p-3">
                      <p className="text-xs text-[#64748B]">Total Invested</p>
                      <p className="font-display font-bold text-[#0F2942] tabular-nums">{formatInrCompact(stepRes.totalInvested)}</p>
                    </div>
                    <div className="rounded-xl bg-[#FBF7EE] p-3">
                      <p className="text-xs text-[#85611F]">Illustrative Growth</p>
                      <p className="font-display font-bold text-[#0F2942] tabular-nums">{formatInrCompact(stepRes.estimatedReturns)}</p>
                    </div>
                  </div>
                  <p className="text-[11px] text-[#64748B]">{DISCLAIMERS.illustrative}</p>
                </div>
              </div>
            )}

            {tab === "education" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-5">
                  <h3 className="font-display text-lg font-bold text-[#0F2942]">Child&apos;s Education Goal Calculator</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#475569]">Degree Cost Today</span>
                      <span className="font-bold text-[#0F2942] tabular-nums">{formatInrCompact(eduCost)}</span>
                    </div>
                    <input type="range" className="sf-slider" min={500000} max={15000000} step={250000} value={eduCost} onChange={(e) => setEduCost(Number(e.target.value))} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-[#475569]">Years Remaining</span>
                        <span className="font-bold text-[#0F2942] tabular-nums">{eduYears} yrs</span>
                      </div>
                      <input type="range" className="sf-slider" min={3} max={20} step={1} value={eduYears} onChange={(e) => setEduYears(Number(e.target.value))} />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-[#475569]">Education Inflation</span>
                        <span className="font-bold text-[#B45309] tabular-nums">{eduInflation}% p.a.</span>
                      </div>
                      <input type="range" className="sf-slider" min={6} max={12} step={1} value={eduInflation} onChange={(e) => setEduInflation(Number(e.target.value))} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#475569]">Illustrative Return</span>
                      <span className="font-bold text-[#0F4C3A] tabular-nums">{eduReturn}% p.a.</span>
                    </div>
                    <input type="range" className="sf-slider" min={8} max={15} step={0.5} value={eduReturn} onChange={(e) => setEduReturn(Number(e.target.value))} />
                  </div>
                </div>
                <div className="lg:col-span-6 rounded-2xl bg-white border border-[#E2E8E4] p-6 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                    Inflation-Adjusted Future Cost
                  </p>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#0F2942] tabular-nums">
                    {formatInrCompact(eduFuture)}
                  </p>
                  <div className="rounded-xl bg-[#ECFDF5] p-4 flex items-center justify-between">
                    <span className="text-xs font-medium text-[#0F4C3A]">Required Monthly SIP</span>
                    <span className="font-display text-xl font-bold text-[#0F4C3A] tabular-nums">
                      {formatInrFull(eduSip)}/mo
                    </span>
                  </div>
                  <p className="text-[11px] text-[#64748B]">{DISCLAIMERS.illustrative}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Part B: 60-Second Goal Readiness Check */}
        <div className="rounded-2xl border border-[#E2E8E4] bg-[#FAFBF9] p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0F4C3A]">
                60-Second Self Check
              </p>
              <h2 className="font-display text-2xl font-bold text-[#0F2942]">
                How ready is your family&apos;s financial plan?
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Answer 5 quick questions—one at a time—to get an instant readiness score on screen with no email wall.
              </p>
              {!quizDone && (
                <div className="pt-2 space-y-1.5">
                  <div className="flex justify-between text-xs text-[#64748B] tabular-nums">
                    <span>Question {qIndex + 1} of {READINESS_QUESTIONS.length}</span>
                    <span>{Math.round((qIndex / READINESS_QUESTIONS.length) * 100)}% complete</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#E2E8E4] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0F4C3A] transition-all duration-300"
                      style={{ width: Math.round(((qIndex + 1) / READINESS_QUESTIONS.length) * 100) + "%" }}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              {!quizDone ? (
                <div className="rounded-2xl bg-white border border-[#E2E8E4] p-6 space-y-4 shadow-xs">
                  <p className="font-display text-base sm:text-lg font-semibold text-[#0F2942] leading-snug">
                    {currentQ.question}
                  </p>
                  <div className="space-y-2.5">
                    {currentQ.options.map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => handleSelectOption(currentQ.id, opt.score)}
                        className="w-full text-left px-4 py-3.5 rounded-xl border border-[#E2E8E4] hover:border-[#0F4C3A] hover:bg-[#ECFDF5]/60 text-sm font-medium text-[#1E293B] transition-colors flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <span>{opt.label}</span>
                        <ArrowRight className="size-4 text-[#0F4C3A] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-white border border-[#E2E8E4] p-6 space-y-4 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-[#0F2942] text-white font-display font-bold text-lg tabular-nums">
                        {totalScore}
                      </span>
                      <div>
                        <p className="text-xs text-[#64748B]">Your Readiness Score (out of 100)</p>
                        <span className={"inline-block mt-0.5 px-2.5 py-0.5 rounded-full text-xs font-semibold " + scoreBand.tone}>
                          {scoreBand.label}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={resetQuiz}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#0F2942] cursor-pointer"
                    >
                      <RotateCcw className="size-3.5" />
                      Retake
                    </button>
                  </div>

                  <p className="text-sm text-[#475569] leading-relaxed flex items-start gap-2">
                    <CheckCircle2 className="size-4 text-[#15803D] shrink-0 mt-0.5" />
                    <span>{scoreBand.note}</span>
                  </p>

                  <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => onSendReadinessToForm(totalScore, scoreBand.label)}
                      className="sf-cta-primary flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold text-white cursor-pointer"
                    >
                      Book Free 15-Min Review With This Score
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openTrackedWhatsApp(
                          "readiness_check_whatsapp",
                          "Hello Shah Financial, I scored " +
                            totalScore +
                            "/100 (" +
                            scoreBand.label +
                            ") on the Goal Readiness Check and would like to discuss my next steps."
                        )
                      }
                      className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-[#CBD5E1] bg-white hover:bg-[#F3F6F4] text-sm font-medium text-[#0F4C3A] cursor-pointer"
                    >
                      <MessageCircle className="size-4 text-[#15803D]" />
                      WhatsApp Score
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
