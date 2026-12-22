import { useEffect, useRef } from "react";
import {
  Award,
  CalendarCheck2,
  CheckCircle2,
  Globe2,
  Layers,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { prefersReducedMotion, subscribeScroll } from "../lib/scrollEngine";
import type { SfTheme } from "../lib/sf-theme";

interface WhyShahTimelineProps {
  theme: SfTheme;
}

const STEPS = [
  {
    num: "01",
    shahTitle: "Goal-Mapped Portfolio Architecture",
    shahCopy:
      "Every rupee is mapped to a named family milestone — retirement, children’s education, or long-term wealth — so you always know why you hold each fund.",
    typicalTitle: "Typical Distributors & DIY Apps",
    typicalCopy:
      "Ad-hoc buying of last year’s top-ranked schemes with no link to your family’s timelines or cash-flow needs.",
  },
  {
    num: "02",
    shahTitle: "CFP & QPFP Certified Dual-Advisor Desk",
    shahCopy:
      "You sit directly with Prakash Anil Shah (CFP, QPFP) and Darshini Prakash Shah (QPFP) — never handed off to a rotating sales desk chasing monthly targets.",
    typicalTitle: "Typical Distributors & DIY Apps",
    typicalCopy:
      "Bank relationship managers rotate every 12 months and push NFOs or bundled policies driven by institutional campaigns.",
  },
  {
    num: "03",
    shahTitle: "Portfolio Overlap & Tax-Aware Cleanup",
    shahCopy:
      "We consolidate scattered, duplicating holdings into a crisp core portfolio while planning switches around LTCG, STCG, and exit-load windows.",
    typicalTitle: "Typical Distributors & DIY Apps",
    typicalCopy:
      "Accumulating 25+ overlapping mutual funds across platforms with hidden stock duplication and zero cleanup.",
  },
  {
    num: "04",
    shahTitle: "Scheduled Periodic Reviews & Rebalancing",
    shahCopy:
      "Structured check-ins keep your equity-to-debt ratio aligned as markets move and your family’s life stages evolve.",
    typicalTitle: "Typical Distributors & DIY Apps",
    typicalCopy:
      "Buy-and-forget investing with zero follow-through until risk silently drifts far away from your comfort zone.",
  },
  {
    num: "05",
    shahTitle: "Behavioural Coaching Through Market Volatility",
    shahCopy:
      "When headlines turn scary and markets dip, we walk you through calm numbers so your SIPs stay invested and keep compounding.",
    typicalTitle: "Typical Distributors & DIY Apps",
    typicalCopy:
      "Left alone with red numbers on a DIY app screen during a 15% drawdown — right when panic-pausing SIPs hurts most.",
  },
  {
    num: "06",
    shahTitle: "Dedicated India & NRI Family Desk",
    shahCopy:
      "Smooth NRE/NRO structuring, KYC, FATCA, and repatriation guidance for Indian families in the UAE, UK, Australia, and India.",
    typicalTitle: "Typical Distributors & DIY Apps",
    typicalCopy:
      "Fragmented paperwork, blocked folios, and zero cross-border support when families earn or move abroad.",
  },
];

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

function lerpRgb(a: [number, number, number], b: [number, number, number], t: number): string {
  const r = Math.round(a[0] + (b[0] - a[0]) * t);
  const g = Math.round(a[1] + (b[1] - a[1]) * t);
  const bl = Math.round(a[2] + (b[2] - a[2]) * t);
  return "rgb(" + r + ", " + g + ", " + bl + ")";
}

export function WhyShahTimeline({ theme }: WhyShahTimelineProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const horizonRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);
  const timelineStageRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);

  const isDark = theme === "dark";

  useEffect(() => {
    // Reset active cache on theme change so node colours refresh immediately
    nodeRefs.current.forEach((n) => {
      if (n) delete n.dataset.active;
    });

    const startBg: [number, number, number] = isDark ? [14, 28, 51] : [15, 29, 52];
    const endBg: [number, number, number] = isDark ? [0, 0, 0] : [5, 8, 17];

    return subscribeScroll(() => {
      const section = sectionRef.current;
      const horizon = horizonRef.current;
      const halo = haloRef.current;
      const stage = timelineStageRef.current;
      const el = containerRef.current;
      const rail = railRef.current;
      const prog = progressRef.current;
      if (!section || !el) return;

      const reduced = prefersReducedMotion();
      const vh = window.innerHeight || 800;

      // 1. Dezerv-style Curved Horizon Arch + Background Colour Transfer into obsidian black
      const secRect = section.getBoundingClientRect();
      const morphT = reduced
        ? 1
        : clamp01((vh * 0.95 - secRect.top) / Math.max(1, vh * 0.65));

      section.style.backgroundColor = lerpRgb(startBg, endBg, morphT);

      if (horizon) {
        // Dome rises smoothly 1:1 as you scroll into the headline
        const domeY = reduced ? 0 : (1 - morphT) * 56;
        horizon.style.transform = "translate3d(0, " + domeY.toFixed(1) + "px, 0)";
      }
      if (halo) {
        // Luminous rim glow peaks mid-transfer just like dezerv-mid-morph.png
        const glowOp = reduced ? 0.55 : 0.25 + Math.sin(morphT * Math.PI) * 0.65;
        halo.style.opacity = glowOp.toFixed(3);
      }
      if (stage) {
        // Subtle Dezerv-style stage scale-in (0.94 -> 1.0) as the headline & steps arrive
        const stageScale = reduced ? 1 : 0.94 + morphT * 0.06;
        stage.style.transform = stageScale >= 0.999 ? "" : "scale(" + stageScale.toFixed(4) + ")";
      }

      // 2. Continuous 1:1 vertical progress rail from node 01 to node 06
      const triggerY = vh * 0.56;
      const cRect = el.getBoundingClientRect();
      const nodes = nodeRefs.current;
      const first = nodes[0]?.getBoundingClientRect();
      const last = nodes[nodes.length - 1]?.getBoundingClientRect();
      let lineTop = cRect.top;
      let lineH = cRect.height;
      if (rail && first && last) {
        const topRel = first.top + first.height / 2 - cRect.top;
        lineH = Math.max(1, last.top + last.height / 2 - cRect.top - topRel);
        lineTop = cRect.top + topRel;
        rail.style.top = topRel.toFixed(1) + "px";
        rail.style.bottom = "auto";
        rail.style.height = lineH.toFixed(1) + "px";
      }
      const p = reduced ? 1 : clamp01((triggerY - lineTop) / lineH);
      if (prog) prog.style.transform = "scaleY(" + p.toFixed(4) + ")";

      nodes.forEach((node) => {
        if (!node) return;
        const r = node.getBoundingClientRect();
        const centre = r.top + r.height / 2;
        const reached = reduced || triggerY >= centre - 2 || p >= 1;
        if (node.dataset.active === String(reached)) return;
        node.dataset.active = String(reached);
        node.style.backgroundColor = reached ? "#FFFFFF" : "#151D2C";
        node.style.color = reached ? "#0B1220" : "#94A3B8";
        node.style.boxShadow = reached ? "0 0 26px rgba(255, 255, 255, 0.42)" : "none";
        node.style.border = reached
          ? "2px solid transparent"
          : "1px solid rgba(148, 163, 184, 0.30)";
      });
    });
  }, [isDark]);

  return (
    <section
      ref={sectionRef}
      id="why-second-opinion"
      data-testid="horizon-morph"
      aria-label="How Shah Financial does things differently"
      className="relative border-b overflow-x-clip"
      style={{
        backgroundColor: isDark ? "#000000" : "#050811",
        borderColor: "rgba(148, 163, 184, 0.18)",
        transition: "none",
      }}
    >
      {/* Dezerv-inspired Curved Horizon Arch Background Transfer */}
      <div
        className="relative w-full h-28 sm:h-40 lg:h-48 pointer-events-none select-none overflow-hidden"
        style={{ backgroundColor: "var(--sf-band-a)" }}
        aria-hidden="true"
      >
        {/* Luminous atmospheric halo rising behind the curved rim */}
        <div
          ref={haloRef}
          className="absolute inset-x-0 -bottom-6 h-40 sm:h-52"
          style={{
            background: isDark
              ? "radial-gradient(62% 100% at 50% 100%, rgba(226, 232, 240, 0.30) 0%, rgba(52, 211, 153, 0.16) 36%, rgba(0, 0, 0, 0) 74%)"
              : "radial-gradient(62% 100% at 50% 100%, rgba(15, 23, 42, 0.24) 0%, rgba(14, 107, 78, 0.14) 38%, rgba(248, 250, 252, 0) 74%)",
            opacity: 0.45,
            transition: "none",
          }}
        />
        {/* Rising curved obsidian dome */}
        <div
          ref={horizonRef}
          className="absolute inset-x-[-8%] bottom-0 h-24 sm:h-36 lg:h-44"
          style={{ transition: "none" }}
        >
          <svg
            viewBox="0 0 1440 180"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <path
              d="M0,180 L0,135 Q720,-28 1440,135 L1440,180 Z"
              fill={isDark ? "#000000" : "#050811"}
            />
          </svg>
        </div>
      </div>

      {/* Giant Centered Headline + 6-Step Timeline Stage */}
      <div
        ref={timelineStageRef}
        className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-16 sm:pb-24 space-y-12 sm:space-y-16 origin-top"
        style={{ transition: "none" }}
      >
        <div data-scrub-group className="max-w-3xl mx-auto text-center space-y-4">
          <p
            data-scrub
            className="text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ color: "#F5C451" }}
          >
            Why a Second Opinion Matters · 6 Disciplined Shifts
          </p>
          <h2
            data-scrub
            data-testid="why-hero-headline"
            className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.08] tracking-tight text-white"
          >
            How Shah Financial does things differently
          </h2>
          <p data-scrub className="text-sm sm:text-base max-w-2xl mx-auto text-[#CBD5E1]">
            Six practical shifts that turn a scattered collection of mutual funds into a calm, goal-linked family wealth plan.
          </p>
        </div>

        {/* 6-Step Timeline Container */}
        <div ref={containerRef} data-testid="why-timeline-rail" className="relative">
          {/* Vertical Spine Rail */}
          <div
            ref={railRef}
            aria-hidden="true"
            className="hidden sm:block absolute left-6 top-6 bottom-6 w-[2px]"
            style={{ backgroundColor: "rgba(148, 163, 184, 0.22)" }}
          >
            <div
              ref={progressRef}
              data-testid="why-timeline-progress"
              className="w-full h-full origin-top"
              style={{
                transform: "scaleY(0)",
                transition: "none",
                background: "linear-gradient(180deg, #F5B942 0%, #34D399 100%)",
              }}
            />
          </div>

          <div className="space-y-12 sm:space-y-14">
            {STEPS.map((step, idx) => (
              <div
                key={step.num}
                data-testid={"why-step-" + step.num}
                data-scrub-group
                className="relative flex flex-col sm:flex-row items-start gap-5 sm:gap-8"
              >
                {/* Numbered Circle Node */}
                <div className="sm:w-12 shrink-0 flex items-center sm:justify-center sm:pt-3 z-10">
                  <div
                    ref={(el) => {
                      nodeRefs.current[idx] = el;
                    }}
                    data-active="false"
                    className="size-11 sm:size-12 rounded-full flex items-center justify-center font-display text-sm font-extrabold tabular-nums"
                    style={{
                      transition: "none",
                      backgroundColor: "#151D2C",
                      color: "#94A3B8",
                      border: "1px solid rgba(148, 163, 184, 0.30)",
                    }}
                  >
                    {step.num}
                  </div>
                </div>

                {/* Stacked Card Pair: Bright White Top + Circular VS Bridge + Dark Charcoal Bottom */}
                <div className="flex-1 w-full">
                  {/* TOP CARD: Crisp White Surface */}
                  <div
                    className="rounded-[24px] bg-white text-[#0B1220] p-6 sm:p-8 lg:p-10 border border-white/90 relative z-10"
                    style={{
                      boxShadow: "0 24px 60px -20px rgba(0, 0, 0, 0.72)",
                    }}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                      <div className="lg:col-span-6 space-y-3.5">
                        <p
                          data-scrub
                          className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-800"
                        >
                          Shah Financial · Step {step.num}
                        </p>
                        <h3
                          data-scrub
                          className="font-display text-2xl sm:text-3xl font-extrabold leading-[1.16] text-[#0B1220]"
                        >
                          {step.shahTitle}
                        </h3>
                        <p className="text-sm sm:text-base leading-relaxed text-[#334155]">
                          {step.shahCopy}
                        </p>
                      </div>

                      {/* Bespoke Mini UI Visual per step */}
                      <div className="lg:col-span-6">
                        {idx === 0 && (
                          <div
                            data-scrub
                            className="rounded-2xl bg-[#F4F7FA] border border-slate-200 p-4 sm:p-5 space-y-3.5"
                          >
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-bold text-[#0B1220] inline-flex items-center gap-1.5">
                                <CheckCircle2 className="size-4 text-emerald-700" aria-hidden="true" />
                                Goal-Mapped Allocation
                              </span>
                              <span className="text-[11px] font-semibold text-slate-600">
                                Illustrative view
                              </span>
                            </div>
                            <div className="space-y-2.5">
                              {[
                                { label: "Core Equity · Retirement (12+ yrs)", pct: "55%", bar: "w-[55%] bg-emerald-700" },
                                { label: "Hybrid / Flexi · Child Education (7 yrs)", pct: "30%", bar: "w-[30%] bg-amber-600" },
                                { label: "Liquid / Short Debt · Safety Net", pct: "15%", bar: "w-[15%] bg-sky-700" },
                              ].map((row) => (
                                <div key={row.label} className="space-y-1">
                                  <div className="flex justify-between text-xs font-semibold text-[#1E293B]">
                                    <span>{row.label}</span>
                                    <span className="tabular-nums font-bold">{row.pct}</span>
                                  </div>
                                  <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                                    <div className={"h-full rounded-full " + row.bar} />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {idx === 1 && (
                          <div
                            data-scrub
                            className="rounded-2xl bg-[#F4F7FA] border border-slate-200 p-4 sm:p-5 space-y-3"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-[#0B1220] inline-flex items-center gap-1.5">
                                <Award className="size-4 text-amber-700" aria-hidden="true" />
                                Dual-Advisor Founder Desk
                              </span>
                              <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                                AMFI Registered
                              </span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              <div className="rounded-xl bg-white p-3 border border-slate-200">
                                <p className="text-xs font-extrabold text-[#0B1220]">Prakash Anil Shah</p>
                                <p className="text-[11px] font-bold text-emerald-800 mt-0.5">CFP · QPFP</p>
                                <p className="text-[11px] text-slate-600 mt-1 tabular-nums">ARN-158495</p>
                              </div>
                              <div className="rounded-xl bg-white p-3 border border-slate-200">
                                <p className="text-xs font-extrabold text-[#0B1220]">Darshini Prakash Shah</p>
                                <p className="text-[11px] font-bold text-amber-800 mt-0.5">QPFP</p>
                                <p className="text-[11px] text-slate-600 mt-1 tabular-nums">ARN-118122</p>
                              </div>
                            </div>
                            <p className="text-[11px] text-slate-700 flex items-center gap-1.5">
                              <ShieldCheck className="size-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                              Direct founder access from first review to every annual check-in.
                            </p>
                          </div>
                        )}

                        {idx === 2 && (
                          <div
                            data-scrub
                            className="rounded-2xl bg-[#F4F7FA] border border-slate-200 p-4 sm:p-5 space-y-3"
                          >
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-bold text-[#0B1220] inline-flex items-center gap-1.5">
                                <Layers className="size-4 text-emerald-700" aria-hidden="true" />
                                Overlap &amp; Tax-Aware Cleanup
                              </span>
                              <span className="text-[11px] font-semibold text-slate-600">
                                Illustrative view
                              </span>
                            </div>
                            <div className="grid grid-cols-2 gap-2.5">
                              <div className="rounded-xl bg-white p-3 border border-slate-200">
                                <p className="text-[11px] font-semibold text-slate-600">Before Audit</p>
                                <p className="font-display text-lg font-extrabold text-rose-800 mt-0.5">25+ Funds</p>
                                <p className="text-[11px] text-slate-600 mt-0.5">High stock overlap</p>
                              </div>
                              <div className="rounded-xl bg-emerald-50 p-3 border border-emerald-200">
                                <p className="text-[11px] font-semibold text-emerald-900">After Cleanup</p>
                                <p className="font-display text-lg font-extrabold text-emerald-900 mt-0.5">5–6 Core</p>
                                <p className="text-[11px] text-emerald-800 mt-0.5">LTCG / exit-load aware</p>
                              </div>
                            </div>
                          </div>
                        )}

                        {idx === 3 && (
                          <div
                            data-scrub
                            className="rounded-2xl bg-[#F4F7FA] border border-slate-200 p-4 sm:p-5 space-y-3"
                          >
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-bold text-[#0B1220] inline-flex items-center gap-1.5">
                                <CalendarCheck2 className="size-4 text-emerald-700" aria-hidden="true" />
                                Periodic Review Cadence
                              </span>
                              <span className="text-[11px] font-semibold text-slate-600">
                                Illustrative view
                              </span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                              {[
                                { q: "Check-In", note: "Asset Drift", status: "Reviewed" },
                                { q: "Rebalance", note: "Equity / Debt", status: "On Target" },
                                { q: "Step-Up", note: "SIP Top-Up", status: "Scheduled" },
                              ].map((c) => (
                                <div key={c.q} className="rounded-xl bg-white p-2.5 border border-slate-200 text-center">
                                  <p className="text-xs font-extrabold text-[#0B1220]">{c.q}</p>
                                  <p className="text-[11px] text-slate-600 mt-0.5">{c.note}</p>
                                  <span className="inline-block mt-1.5 text-[10px] font-bold text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded-full">
                                    {c.status}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {idx === 4 && (
                          <div
                            data-scrub
                            className="rounded-2xl bg-[#F4F7FA] border border-slate-200 p-4 sm:p-5 space-y-2.5"
                          >
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-bold text-[#0B1220] inline-flex items-center gap-1.5">
                                <TrendingUp className="size-4 text-emerald-700" aria-hidden="true" />
                                Staying the Course Through Volatility
                              </span>
                              <span className="text-[11px] font-semibold text-slate-600">
                                Illustrative view
                              </span>
                            </div>
                            <div className="rounded-xl bg-white p-3 border border-slate-200">
                              <svg
                                viewBox="0 0 320 110"
                                className="w-full h-auto"
                                role="img"
                                aria-label="Illustrative behavioural coaching chart comparing stayed invested vs panic exit"
                              >
                                <line x1="16" y1="92" x2="304" y2="92" stroke="#E2E8F0" strokeWidth="1" />
                                <path
                                  d="M 20 74 L 82 54 L 118 76 L 300 76"
                                  fill="none"
                                  stroke="#94A3B8"
                                  strokeWidth="2"
                                  strokeDasharray="4 4"
                                />
                                <path
                                  d="M 20 74 L 82 54 L 118 76 L 166 56 L 228 36 L 300 18"
                                  fill="none"
                                  stroke="#047857"
                                  strokeWidth="3"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <circle cx="118" cy="76" r="5" fill="#FFFFFF" stroke="#BE123C" strokeWidth="2.5" />
                                <text x="118" y="105" textAnchor="middle" fill="#BE123C" fontSize="9.5" fontWeight="700">
                                  Market Dip · Coached to Stay
                                </text>
                                <circle cx="300" cy="18" r="4.5" fill="#047857" />
                                <text x="266" y="14" textAnchor="end" fill="#047857" fontSize="9.5" fontWeight="800">
                                  Compounding Intact
                                </text>
                              </svg>
                            </div>
                          </div>
                        )}

                        {idx === 5 && (
                          <div
                            data-scrub
                            className="rounded-2xl bg-[#F4F7FA] border border-slate-200 p-4 sm:p-5 space-y-3"
                          >
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-bold text-[#0B1220] inline-flex items-center gap-1.5">
                                <Globe2 className="size-4 text-sky-700" aria-hidden="true" />
                                India &amp; NRI Cross-Border Desk
                              </span>
                              <span className="text-[11px] font-bold text-emerald-900 bg-emerald-100 px-2 py-0.5 rounded-full">
                                UAE · UK · AU · IN
                              </span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
                              {[
                                { k: "NRE / NRO", v: "Clean Mapping" },
                                { k: "KYC & FATCA", v: "Guided Filing" },
                                { k: "Repatriation", v: "Clear Workflow" },
                              ].map((item) => (
                                <div key={item.k} className="rounded-xl bg-white p-2.5 border border-slate-200">
                                  <p className="text-xs font-extrabold text-[#0B1220]">{item.k}</p>
                                  <p className="text-[11px] text-slate-600 mt-0.5">{item.v}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Circular VS Bridge */}
                  <div className="flex items-center gap-3 py-2.5 px-6 sm:px-8">
                    <div
                      className="size-10 rounded-full bg-[#0B1220] text-white border-2 border-white/25 font-display text-xs font-extrabold tracking-wider flex items-center justify-center shadow-md shrink-0"
                      aria-label="versus"
                    >
                      VS
                    </div>
                    <div
                      className="h-px flex-1"
                      style={{ backgroundColor: "rgba(148, 163, 184, 0.22)" }}
                    />
                  </div>

                  {/* BOTTOM CARD: Muted Dark Charcoal */}
                  <div
                    className="rounded-[20px] bg-[#12161F] text-[#E2E8F0] py-6 px-6 sm:px-8 lg:px-10 border border-white/10"
                    style={{
                      boxShadow: "0 14px 36px -18px rgba(0, 0, 0, 0.55)",
                    }}
                  >
                    <p className="text-sm sm:text-base font-bold text-white">
                      {step.typicalTitle}
                    </p>
                    <p className="text-sm sm:text-base text-[#94A3B8] mt-1.5 max-w-3xl leading-relaxed">
                      {step.typicalCopy}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
