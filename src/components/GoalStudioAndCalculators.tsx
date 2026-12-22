import { useEffect, useState } from "react";
import { Calculator, Clock, Target, TrendingUp, Wallet, ShieldAlert } from "lucide-react";
import { LIFE_GOAL_PRESETS, type AttachedPlannerNote } from "../lib/data";
import {
  calcCostOfDelay,
  calcFutureCost,
  calcRequiredMonthlySip,
  calcSipAndLumpsumGrowth,
  calcSwp,
  formatInrCompact,
  formatInrFull,
} from "../lib/finance";
import { useReveal } from "../lib/useReveal";
import { CtaReassurance, PrimaryCta } from "./Cta";

export type CalcTabId = "delay" | "life-goals" | "sip-need" | "growth" | "swp";

interface GoalStudioAndCalculatorsProps {
  activeTab: CalcTabId;
  onTabChange: (tab: CalcTabId) => void;
  delaySeedCorpus?: number;
  onBookWithSummary: (note: AttachedPlannerNote) => void;
}

const TABS: { id: CalcTabId; label: string; icon: typeof Clock }[] = [
  { id: "delay", label: "SIP Delay Cost", icon: Clock },
  { id: "life-goals", label: "Life Goals", icon: Target },
  { id: "sip-need", label: "SIP Need", icon: Calculator },
  { id: "growth", label: "SIP & Lumpsum Growth", icon: TrendingUp },
  { id: "swp", label: "SWP Calculator", icon: Wallet },
];

interface SliderFieldProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  displayValue: string;
  onChange: (next: number) => void;
  unitPrefix?: string;
  unitSuffix?: string;
}

function SliderField({
  id,
  label,
  value,
  min,
  max,
  step,
  displayValue,
  onChange,
  unitPrefix,
  unitSuffix,
}: SliderFieldProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-xs sm:text-sm font-semibold" style={{ color: "var(--sf-ink)" }}>
          {label}
        </label>
        <div
          className="inline-flex items-center rounded-lg border px-2.5 py-1 text-xs sm:text-sm font-bold tabular-nums"
          style={{
            backgroundColor: "var(--sf-input-bg)",
            borderColor: "var(--sf-border)",
            color: "var(--sf-ink)",
          }}
        >
          {unitPrefix ? <span className="mr-1 opacity-70">{unitPrefix}</span> : null}
          <input
            aria-label={label + " numeric input"}
            type="number"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => {
              const parsed = Number(e.target.value);
              if (!Number.isNaN(parsed)) {
                onChange(Math.max(min, Math.min(max, parsed)));
              }
            }}
            className="w-24 sm:w-28 bg-transparent text-right font-bold tabular-nums focus:outline-none"
            style={{ color: "var(--sf-ink)" }}
          />
          {unitSuffix ? <span className="ml-1 opacity-70">{unitSuffix}</span> : null}
        </div>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="sf-slider"
      />
      <div className="flex justify-between text-[11px] tabular-nums" style={{ color: "var(--sf-ink-muted)" }}>
        <span>{displayValue}</span>
        <span>
          Range: {min.toLocaleString("en-IN")} – {max.toLocaleString("en-IN")}
        </span>
      </div>
    </div>
  );
}

export function GoalStudioAndCalculators({
  activeTab,
  onTabChange,
  delaySeedCorpus,
  onBookWithSummary,
}: GoalStudioAndCalculatorsProps) {
  const { ref, visible } = useReveal();

  // Tab 1: SIP Delay Cost
  const [delayCorpus, setDelayCorpus] = useState(10000000);
  const [delayYears, setDelayYears] = useState(15);
  const [delayReturn, setDelayReturn] = useState(12);

  useEffect(() => {
    if (delaySeedCorpus && delaySeedCorpus > 0) {
      setDelayCorpus(delaySeedCorpus);
    }
  }, [delaySeedCorpus]);

  // Tab 2: Life Goals
  const [goalId, setGoalId] = useState(LIFE_GOAL_PRESETS[0].id);
  const activePreset = LIFE_GOAL_PRESETS.find((g) => g.id === goalId) ?? LIFE_GOAL_PRESETS[0];
  const [goalCost, setGoalCost] = useState(activePreset.defaultCost);
  const [goalYears, setGoalYears] = useState(activePreset.defaultYears);
  const [goalInflation, setGoalInflation] = useState(activePreset.defaultInflation);
  const [goalReturn, setGoalReturn] = useState(activePreset.defaultReturn);

  const handleSelectGoal = (nextId: string) => {
    const preset = LIFE_GOAL_PRESETS.find((g) => g.id === nextId);
    if (!preset) return;
    setGoalId(preset.id);
    setGoalCost(preset.defaultCost);
    setGoalYears(preset.defaultYears);
    setGoalInflation(preset.defaultInflation);
    setGoalReturn(preset.defaultReturn);
  };

  // Tab 3: SIP Need
  const [needCorpus, setNeedCorpus] = useState(15000000);
  const [needYears, setNeedYears] = useState(12);
  const [needReturn, setNeedReturn] = useState(12);

  // Tab 4: SIP & Lumpsum Growth
  const [growthSip, setGrowthSip] = useState(25000);
  const [growthLump, setGrowthLump] = useState(500000);
  const [growthYears, setGrowthYears] = useState(15);
  const [growthReturn, setGrowthReturn] = useState(12);

  // Tab 5: SWP Calculator
  const [swpCorpus, setSwpCorpus] = useState(20000000);
  const [swpMonthly, setSwpMonthly] = useState(100000);
  const [swpReturn, setSwpReturn] = useState(8);
  const [swpYears, setSwpYears] = useState(25);

  // Computations
  const delayRows = calcCostOfDelay(delayCorpus, delayReturn, delayYears);
  const delayToday = delayRows[0];
  const delay5 = delayRows[3];

  const futureGoalCost = calcFutureCost(goalCost, goalInflation, goalYears);
  const lifeGoalSip = calcRequiredMonthlySip(futureGoalCost, goalReturn, goalYears);

  const sipNeedMonthly = calcRequiredMonthlySip(needCorpus, needReturn, needYears);
  const sipNeedInvested = sipNeedMonthly * needYears * 12;
  const sipNeedGain = Math.max(0, needCorpus - sipNeedInvested);

  const growthRes = calcSipAndLumpsumGrowth(growthSip, growthLump, growthReturn, growthYears);
  const swpRes = calcSwp(swpCorpus, swpMonthly, swpReturn, swpYears);

  const buildCurrentSummary = (): AttachedPlannerNote => {
    switch (activeTab) {
      case "delay":
        return {
          tool: "SIP Delay Cost",
          summary:
            "Target " +
            formatInrCompact(delayCorpus) +
            " in " +
            delayYears +
            " yrs @ " +
            delayReturn +
            "%: Start today " +
            formatInrFull(delayToday.monthlySip) +
            "/mo vs 5-yr delay " +
            formatInrFull(delay5.monthlySip) +
            "/mo (extra cost " +
            formatInrCompact(delay5.extraTotalContribution) +
            ").",
        };
      case "life-goals":
        return {
          tool: "Life Goals (" + activePreset.shortLabel + ")",
          summary:
            activePreset.label +
            ": Today's cost " +
            formatInrCompact(goalCost) +
            " → Future corpus " +
            formatInrCompact(futureGoalCost) +
            " in " +
            goalYears +
            " yrs (" +
            goalInflation +
            "% inflation, " +
            goalReturn +
            "% return) → SIP needed " +
            formatInrFull(lifeGoalSip) +
            "/mo.",
        };
      case "sip-need":
        return {
          tool: "SIP Need",
          summary:
            "Target " +
            formatInrCompact(needCorpus) +
            " in " +
            needYears +
            " yrs @ " +
            needReturn +
            "% → Required monthly SIP " +
            formatInrFull(sipNeedMonthly) +
            "/mo.",
        };
      case "growth":
        return {
          tool: "SIP & Lumpsum Growth",
          summary:
            formatInrFull(growthSip) +
            "/mo SIP + " +
            formatInrCompact(growthLump) +
            " lumpsum for " +
            growthYears +
            " yrs @ " +
            growthReturn +
            "% → Projected " +
            formatInrCompact(growthRes.futureValue) +
            " (Gain " +
            formatInrCompact(growthRes.estimatedGain) +
            ").",
        };
      case "swp":
        return {
          tool: "SWP Calculator",
          summary:
            "Corpus " +
            formatInrCompact(swpCorpus) +
            " withdrawing " +
            formatInrFull(swpMonthly) +
            "/mo @ " +
            swpReturn +
            "% over " +
            swpYears +
            " yrs → Lasts " +
            (swpRes.perpetual ? swpYears + "+ yrs (self-sustaining)" : swpRes.yearsLasted + " yrs") +
            ", ending balance " +
            formatInrCompact(swpRes.endingBalanceAtHorizon) +
            ".",
        };
    }
  };

  return (
    <section
      id="goal-studio"
      className="py-10 sm:py-14 border-b"
      style={{
        background: "var(--sf-band-mint)",
        borderColor: "var(--sf-border)",
      }}
    >
      <div
        ref={ref}
        className={
          "mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10 space-y-7 sf-reveal " +
          (visible ? "sf-reveal-visible" : "")
        }
      >
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--sf-emerald)" }}>
            Goal Studio &amp; Interactive Calculators
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold" style={{ color: "var(--sf-ink)" }}>
            Simple numbers that turn goals into a monthly plan
          </h2>
          <p className="text-sm sm:text-base" style={{ color: "var(--sf-ink-2)" }}>
            Adjust the sliders or type your own figures. Every calculation can be attached directly to your Free
            15-Minute Second Opinion so we start from your real numbers.
          </p>
        </div>

        {/* 5 Clean NJ-style Calculator Tabs */}
        <div
          role="tablist"
          aria-label="Financial calculators"
          className="flex flex-wrap gap-2"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onTabChange(tab.id)}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? "var(--sf-rail-bar)" : "var(--sf-card)",
                  borderColor: active ? "var(--sf-rail-bar)" : "var(--sf-border)",
                  color: active ? "var(--sf-cta-fg)" : "var(--sf-ink)",
                }}
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Two-column NJ Layout: Left Inputs, Right Single-Number Hero Result */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Panel: Sliders & Editable Inputs */}
          <div
            className="lg:col-span-7 rounded-2xl border p-6 sm:p-7 space-y-6"
            style={{
              backgroundColor: "var(--sf-card)",
              borderColor: "var(--sf-border)",
            }}
          >
            {activeTab === "delay" ? (
              <>
                <div className="space-y-1">
                  <h3 className="font-display text-lg sm:text-xl font-bold" style={{ color: "var(--sf-ink)" }}>
                    SIP Delay Cost Calculator
                  </h3>
                  <p className="text-xs sm:text-sm" style={{ color: "var(--sf-ink-muted)" }}>
                    See how much waiting 1, 3, or 5 years adds to your required monthly SIP and total out-of-pocket cost.
                  </p>
                </div>
                <SliderField
                  id="delay-corpus"
                  label="Target Goal Corpus"
                  value={delayCorpus}
                  min={1000000}
                  max={100000000}
                  step={500000}
                  displayValue={formatInrCompact(delayCorpus)}
                  unitPrefix="₹"
                  onChange={setDelayCorpus}
                />
                <SliderField
                  id="delay-years"
                  label="Time Horizon"
                  value={delayYears}
                  min={6}
                  max={30}
                  step={1}
                  displayValue={delayYears + " years"}
                  unitSuffix="yrs"
                  onChange={setDelayYears}
                />
                <SliderField
                  id="delay-return"
                  label="Expected Annual Return (Illustrative)"
                  value={delayReturn}
                  min={6}
                  max={16}
                  step={0.5}
                  displayValue={delayReturn + "% p.a."}
                  unitSuffix="%"
                  onChange={setDelayReturn}
                />
              </>
            ) : null}

            {activeTab === "life-goals" ? (
              <>
                <div className="space-y-3">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold" style={{ color: "var(--sf-ink)" }}>
                      Life Goals Planner
                    </h3>
                    <p className="text-xs sm:text-sm" style={{ color: "var(--sf-ink-muted)" }}>
                      Choose a milestone to model inflation-adjusted future cost and the monthly SIP required.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {LIFE_GOAL_PRESETS.map((preset) => {
                      const selected = preset.id === goalId;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => handleSelectGoal(preset.id)}
                          className="rounded-xl px-3 py-2 text-xs font-semibold border transition-colors cursor-pointer"
                          style={{
                            backgroundColor: selected ? "var(--sf-rail-active-bg)" : "var(--sf-card-soft)",
                            borderColor: selected ? "var(--sf-rail-bar)" : "var(--sf-border)",
                            color: "var(--sf-ink)",
                          }}
                        >
                          {preset.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <SliderField
                  id="goal-cost"
                  label="Goal Cost in Today's Rupees"
                  value={goalCost}
                  min={activePreset.minCost}
                  max={activePreset.maxCost}
                  step={activePreset.stepCost}
                  displayValue={formatInrCompact(goalCost)}
                  unitPrefix="₹"
                  onChange={setGoalCost}
                />
                <SliderField
                  id="goal-years"
                  label="Years Until Goal"
                  value={goalYears}
                  min={activePreset.minYears}
                  max={activePreset.maxYears}
                  step={1}
                  displayValue={goalYears + " years"}
                  unitSuffix="yrs"
                  onChange={setGoalYears}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <SliderField
                    id="goal-inflation"
                    label="Expected Inflation"
                    value={goalInflation}
                    min={4}
                    max={12}
                    step={0.5}
                    displayValue={goalInflation + "% p.a."}
                    unitSuffix="%"
                    onChange={setGoalInflation}
                  />
                  <SliderField
                    id="goal-return"
                    label="Expected Return"
                    value={goalReturn}
                    min={6}
                    max={16}
                    step={0.5}
                    displayValue={goalReturn + "% p.a."}
                    unitSuffix="%"
                    onChange={setGoalReturn}
                  />
                </div>
              </>
            ) : null}

            {activeTab === "sip-need" ? (
              <>
                <div className="space-y-1">
                  <h3 className="font-display text-lg sm:text-xl font-bold" style={{ color: "var(--sf-ink)" }}>
                    SIP Need Calculator
                  </h3>
                  <p className="text-xs sm:text-sm" style={{ color: "var(--sf-ink-muted)" }}>
                    Already know your target corpus? Find the exact monthly SIP needed to reach it cleanly.
                  </p>
                </div>
                <SliderField
                  id="need-corpus"
                  label="Target Wealth Corpus"
                  value={needCorpus}
                  min={500000}
                  max={200000000}
                  step={500000}
                  displayValue={formatInrCompact(needCorpus)}
                  unitPrefix="₹"
                  onChange={setNeedCorpus}
                />
                <SliderField
                  id="need-years"
                  label="Investment Period"
                  value={needYears}
                  min={3}
                  max={35}
                  step={1}
                  displayValue={needYears + " years"}
                  unitSuffix="yrs"
                  onChange={setNeedYears}
                />
                <SliderField
                  id="need-return"
                  label="Expected Annual Return"
                  value={needReturn}
                  min={6}
                  max={16}
                  step={0.5}
                  displayValue={needReturn + "% p.a."}
                  unitSuffix="%"
                  onChange={setNeedReturn}
                />
              </>
            ) : null}

            {activeTab === "growth" ? (
              <>
                <div className="space-y-1">
                  <h3 className="font-display text-lg sm:text-xl font-bold" style={{ color: "var(--sf-ink)" }}>
                    SIP &amp; Lumpsum Growth Calculator
                  </h3>
                  <p className="text-xs sm:text-sm" style={{ color: "var(--sf-ink-muted)" }}>
                    Combine a monthly SIP with any starting lumpsum to see long-term compounding power.
                  </p>
                </div>
                <SliderField
                  id="growth-sip"
                  label="Monthly SIP Amount"
                  value={growthSip}
                  min={0}
                  max={500000}
                  step={1000}
                  displayValue={formatInrFull(growthSip) + "/mo"}
                  unitPrefix="₹"
                  onChange={setGrowthSip}
                />
                <SliderField
                  id="growth-lump"
                  label="Initial Lumpsum (Optional)"
                  value={growthLump}
                  min={0}
                  max={50000000}
                  step={50000}
                  displayValue={formatInrCompact(growthLump)}
                  unitPrefix="₹"
                  onChange={setGrowthLump}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <SliderField
                    id="growth-years"
                    label="Investment Horizon"
                    value={growthYears}
                    min={1}
                    max={35}
                    step={1}
                    displayValue={growthYears + " years"}
                    unitSuffix="yrs"
                    onChange={setGrowthYears}
                  />
                  <SliderField
                    id="growth-return"
                    label="Expected Annual Return"
                    value={growthReturn}
                    min={6}
                    max={16}
                    step={0.5}
                    displayValue={growthReturn + "% p.a."}
                    unitSuffix="%"
                    onChange={setGrowthReturn}
                  />
                </div>
              </>
            ) : null}

            {activeTab === "swp" ? (
              <>
                <div className="space-y-1">
                  <h3 className="font-display text-lg sm:text-xl font-bold" style={{ color: "var(--sf-ink)" }}>
                    SWP (Systematic Withdrawal Plan) Calculator
                  </h3>
                  <p className="text-xs sm:text-sm" style={{ color: "var(--sf-ink-muted)" }}>
                    Estimate how long your retirement corpus can pay a calm monthly cash flow.
                  </p>
                </div>
                <SliderField
                  id="swp-corpus"
                  label="Starting Corpus"
                  value={swpCorpus}
                  min={1000000}
                  max={200000000}
                  step={500000}
                  displayValue={formatInrCompact(swpCorpus)}
                  unitPrefix="₹"
                  onChange={setSwpCorpus}
                />
                <SliderField
                  id="swp-monthly"
                  label="Monthly Withdrawal"
                  value={swpMonthly}
                  min={10000}
                  max={1000000}
                  step={5000}
                  displayValue={formatInrFull(swpMonthly) + "/mo"}
                  unitPrefix="₹"
                  onChange={setSwpMonthly}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <SliderField
                    id="swp-return"
                    label="Expected Annual Return"
                    value={swpReturn}
                    min={4}
                    max={12}
                    step={0.5}
                    displayValue={swpReturn + "% p.a."}
                    unitSuffix="%"
                    onChange={setSwpReturn}
                  />
                  <SliderField
                    id="swp-years"
                    label="Withdrawal Horizon"
                    value={swpYears}
                    min={5}
                    max={40}
                    step={1}
                    displayValue={swpYears + " years"}
                    unitSuffix="yrs"
                    onChange={setSwpYears}
                  />
                </div>
              </>
            ) : null}
          </div>

          {/* Right Panel: NJ-Style Single Big Headline Result + Direct Booking CTA */}
          <div
            className="lg:col-span-5 rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-xl"
            style={{
              backgroundColor: "var(--sf-card-elevated)",
              borderColor: "var(--sf-border-strong)",
            }}
          >
            <div className="space-y-5">
              {activeTab === "delay" ? (
                <>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--sf-eyebrow)" }}>
                      Monthly SIP Starting Today
                    </p>
                    <p className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                      {formatInrFull(delayToday.monthlySip)}
                      <span className="text-base font-semibold opacity-75"> / month</span>
                    </p>
                  </div>
                  <div className="space-y-2">
                    {delayRows.slice(1).map((row) => (
                      <div
                        key={row.delayYears}
                        className="rounded-xl px-4 py-3 border flex items-center justify-between gap-2 text-xs sm:text-sm"
                        style={{
                          backgroundColor: "var(--sf-card-soft)",
                          borderColor: "var(--sf-border)",
                        }}
                      >
                        <div>
                          <p className="font-semibold" style={{ color: "var(--sf-ink)" }}>
                            Wait {row.delayYears} {row.delayYears === 1 ? "year" : "years"} ({row.remainingYears} yrs left)
                          </p>
                          <p className="text-[11px] tabular-nums" style={{ color: "var(--sf-eyebrow)" }}>
                            +{formatInrCompact(row.extraTotalContribution)} extra out-of-pocket
                          </p>
                        </div>
                        <p className="font-display font-bold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                          {formatInrFull(row.monthlySip)}/mo
                        </p>
                      </div>
                    ))}
                  </div>
                </>
              ) : null}

              {activeTab === "life-goals" ? (
                <>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--sf-eyebrow)" }}>
                      Required Monthly SIP · {activePreset.shortLabel}
                    </p>
                    <p className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                      {formatInrFull(lifeGoalSip)}
                      <span className="text-base font-semibold opacity-75"> / month</span>
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl p-3.5 border" style={{ backgroundColor: "var(--sf-card-soft)", borderColor: "var(--sf-border)" }}>
                      <p className="text-[11px]" style={{ color: "var(--sf-ink-muted)" }}>Inflation-Adjusted Target</p>
                      <p className="font-display text-lg font-bold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                        {formatInrCompact(futureGoalCost)}
                      </p>
                    </div>
                    <div className="rounded-xl p-3.5 border" style={{ backgroundColor: "var(--sf-card-soft)", borderColor: "var(--sf-border)" }}>
                      <p className="text-[11px]" style={{ color: "var(--sf-ink-muted)" }}>Today&apos;s Cost</p>
                      <p className="font-display text-lg font-bold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                        {formatInrCompact(goalCost)}
                      </p>
                    </div>
                  </div>
                </>
              ) : null}

              {activeTab === "sip-need" ? (
                <>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--sf-eyebrow)" }}>
                      Required Monthly SIP
                    </p>
                    <p className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                      {formatInrFull(sipNeedMonthly)}
                      <span className="text-base font-semibold opacity-75"> / month</span>
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl p-3.5 border" style={{ backgroundColor: "var(--sf-card-soft)", borderColor: "var(--sf-border)" }}>
                      <p className="text-[11px]" style={{ color: "var(--sf-ink-muted)" }}>Total You Invest</p>
                      <p className="font-display text-lg font-bold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                        {formatInrCompact(sipNeedInvested)}
                      </p>
                    </div>
                    <div className="rounded-xl p-3.5 border" style={{ backgroundColor: "var(--sf-emerald-soft)", borderColor: "var(--sf-border-strong)" }}>
                      <p className="text-[11px]" style={{ color: "var(--sf-emerald)" }}>Estimated Growth</p>
                      <p className="font-display text-lg font-bold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                        {formatInrCompact(sipNeedGain)}
                      </p>
                    </div>
                  </div>
                </>
              ) : null}

              {activeTab === "growth" ? (
                <>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--sf-eyebrow)" }}>
                      Projected Future Value
                    </p>
                    <p className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                      {formatInrCompact(growthRes.futureValue)}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl p-3.5 border" style={{ backgroundColor: "var(--sf-card-soft)", borderColor: "var(--sf-border)" }}>
                      <p className="text-[11px]" style={{ color: "var(--sf-ink-muted)" }}>Total Invested</p>
                      <p className="font-display text-lg font-bold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                        {formatInrCompact(growthRes.totalInvested)}
                      </p>
                    </div>
                    <div className="rounded-xl p-3.5 border" style={{ backgroundColor: "var(--sf-emerald-soft)", borderColor: "var(--sf-border-strong)" }}>
                      <p className="text-[11px]" style={{ color: "var(--sf-emerald)" }}>Estimated Gain</p>
                      <p className="font-display text-lg font-bold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                        {formatInrCompact(growthRes.estimatedGain)}
                      </p>
                    </div>
                  </div>
                </>
              ) : null}

              {activeTab === "swp" ? (
                <>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--sf-eyebrow)" }}>
                      Corpus Sustainability
                    </p>
                    <p className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                      {swpRes.perpetual ? swpYears + "+ Years" : swpRes.yearsLasted + " Years"}
                    </p>
                    <p className="text-xs" style={{ color: "var(--sf-emerald)" }}>
                      {swpRes.perpetual
                        ? "Monthly return covers or exceeds your withdrawal."
                        : "Based on your chosen return and withdrawal rate."}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl p-3.5 border" style={{ backgroundColor: "var(--sf-card-soft)", borderColor: "var(--sf-border)" }}>
                      <p className="text-[11px]" style={{ color: "var(--sf-ink-muted)" }}>Total Withdrawn</p>
                      <p className="font-display text-lg font-bold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                        {formatInrCompact(swpRes.totalWithdrawn)}
                      </p>
                    </div>
                    <div className="rounded-xl p-3.5 border" style={{ backgroundColor: "var(--sf-emerald-soft)", borderColor: "var(--sf-border-strong)" }}>
                      <p className="text-[11px]" style={{ color: "var(--sf-emerald)" }}>Ending Balance ({swpYears}y)</p>
                      <p className="font-display text-lg font-bold tabular-nums" style={{ color: "var(--sf-ink)" }}>
                        {formatInrCompact(swpRes.endingBalanceAtHorizon)}
                      </p>
                    </div>
                  </div>
                </>
              ) : null}
            </div>

            <div className="space-y-3 pt-4 border-t" style={{ borderColor: "var(--sf-border)" }}>
              <PrimaryCta
                onClick={() => onBookWithSummary(buildCurrentSummary())}
                className="w-full px-5 py-3.5 text-sm sm:text-base"
              >
                Book Free 15-Min Second Opinion
              </PrimaryCta>
              <CtaReassurance className="text-center" />
              <p className="flex items-start gap-1.5 text-[11px] leading-relaxed" style={{ color: "var(--sf-ink-muted)" }}>
                <ShieldAlert className="size-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Illustrative calculation using user-selected assumptions. Mutual fund investments are subject to
                  market risks; returns are not guaranteed.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
