import { useEffect, useRef } from "react";
import { ArrowRight, CheckCircle2, Globe2, Layers, TrendingUp } from "lucide-react";
import { prefersReducedMotion, subscribeScroll } from "../lib/scrollEngine";
import type { SfTheme } from "../lib/sf-theme";

interface StickyStackDeckProps {
  theme: SfTheme;
  onAction: (target: "portfolio-review" | "goal-studio" | "nri-desk") => void;
}

const STICKY_TOPS = [84, 102, 120];
const PATH_LENGTH = 340;

export function StickyStackDeck({ theme, onAction }: StickyStackDeckProps) {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pathRef = useRef<SVGPathElement | null>(null);
  const areaRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    return subscribeScroll(() => {
      const reduced = prefersReducedMotion();
      const isDesktop = window.innerWidth >= 1024;
      const scales = [1, 1, 1];
      const rects = cardRefs.current.map((c) => (c ? c.getBoundingClientRect() : null));

      if (isDesktop && !reduced) {
        for (let i = 0; i < 2; i++) {
          const curRect = rects[i];
          const nxtRect = rects[i + 1];
          if (!curRect || !nxtRect) continue;
          // As the next sheet slides up over this one, scrub its scale 1.0 -> 0.965 (1:1 with scroll).
          const overlapRange = Math.max(1, curRect.height * 0.85);
          const dist = nxtRect.top - STICKY_TOPS[i + 1];
          const coverRatio = Math.max(0, Math.min(1, 1 - dist / overlapRange));
          scales[i] = 1 - coverRatio * 0.035;
        }
      }
      for (let i = 0; i < 3; i++) {
        const el = cardRefs.current[i];
        if (el) el.style.transform = "scale(" + scales[i].toFixed(4) + ")";
      }

      // Sheet 02 trajectory draws itself as the sheet travels up the viewport.
      const r2 = rects[1];
      if (r2) {
        const vh = window.innerHeight || 800;
        const t = reduced ? 1 : Math.max(0.08, Math.min(1, (vh * 0.92 - r2.top) / (vh * 0.6)));
        if (pathRef.current) pathRef.current.style.strokeDashoffset = String(Math.round(PATH_LENGTH * (1 - t)));
        if (areaRef.current) areaRef.current.style.opacity = t.toFixed(3);
      }
    });
  }, []);

  const isDark = theme === "dark";
  const sheetBg = isDark ? "#F8F9FB" : "#FFFFFF";
  const sheetBorder = isDark ? "rgba(255, 255, 255, 0.85)" : "#D8E3DE";
  const ctaClass = isDark
    ? "bg-[#0B1628] text-white hover:bg-[#132542]"
    : "bg-[#0E6B4E] text-white hover:bg-[#0B5A41]";


  return (
    <section
      id="advisory-pillars"
      aria-label="How Shah Financial structures your wealth"
      className="py-12 sm:py-16 lg:py-20 border-b"
      style={{
        backgroundColor: isDark ? "#0B1628" : "#EFF2F7",
        borderColor: "var(--sf-border)",
      }}
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div data-scrub-group className="max-w-3xl mb-10 sm:mb-12 space-y-2.5">
          <p
            data-scrub
            className="text-xs font-semibold uppercase tracking-[0.18em]"
            style={{ color: "var(--sf-eyebrow)" }}
          >
            Three Dedicated Desks · One Family Roadmap
          </p>
          <h2
            data-scrub
            className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-extrabold leading-[1.15]"
            style={{ color: "var(--sf-ink)" }}
          >
            Every layer of your portfolio, structured with quiet precision
          </h2>
          <p data-scrub className="text-sm sm:text-base" style={{ color: "var(--sf-ink-2)" }}>
            Scroll through how we audit existing mutual funds, architect long-term family goals, and support NRI households across time zones.
          </p>
        </div>

        {/* Sticky Stacking Sheets */}
        <div className="space-y-8 lg:space-y-12 pb-6">
          {/* SHEET 01: EXISTING PORTFOLIOS */}
          <div
            ref={(el) => {
              cardRefs.current[0] = el;
            }}
            data-testid="sticky-sheet-0"
            data-scrub-group className="lg:sticky rounded-[28px] border p-6 sm:p-10 lg:p-12 will-change-transform"
            style={{
              top: STICKY_TOPS[0] + "px",
              zIndex: 10,
              backgroundColor: sheetBg,
              borderColor: sheetBorder,
              color: "#0B1220",
              transition: "none",
              transformOrigin: "top center",
              boxShadow: "0 20px 50px -20px rgba(2, 8, 23, 0.28)",
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div data-scrub className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">
                  <Layers className="size-3.5 shrink-0" aria-hidden="true" />
                  01 · Existing Portfolios
                </div>

                <h3 data-scrub className="font-display text-2xl sm:text-4xl font-extrabold leading-[1.12] text-[#0B1220]">
                  Portfolio Health &amp; Overlap Review
                </h3>

                <ul data-scrub className="space-y-3.5">
                  <li className="pl-4 border-l-2 border-emerald-600 text-sm sm:text-base text-[#1E293B] font-medium">
                    Spot hidden stock overlap across multiple schemes pretending to diversify your money.
                  </li>
                  <li className="pl-4 border-l-2 border-slate-300 text-sm sm:text-base text-[#475569]">
                    Check risk alignment, expense drag, and Regular vs Direct trade-offs honestly.
                  </li>
                  <li className="pl-4 border-l-2 border-slate-300 text-sm sm:text-base text-[#475569]">
                    Get every portfolio question answered directly with the founders in a 15-minute call.
                  </li>
                </ul>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onAction("portfolio-review")}
                    className={
                      "inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-transform hover:-translate-y-0.5 cursor-pointer " +
                      ctaClass
                    }
                  >
                    Get Your Free Portfolio Review
                    <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Right: Illustrative Mini Portfolio Diagnostic Card */}
              <div className="lg:col-span-6">
                <div data-scrub className="rounded-2xl bg-[#EFF3F8] p-5 sm:p-6 border border-slate-200/90 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      Diagnostic Snapshot
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white text-slate-600 border border-slate-200">
                      Illustrative review view
                    </span>
                  </div>

                  {/* Before vs After mini cards */}
                  <div className="space-y-3">
                    <div className="rounded-xl bg-white p-4 border border-slate-200 shadow-xs space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                          Before Second Opinion
                        </span>
                        <span className="text-xs font-bold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full">
                          41% Stock Overlap
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between">
                        <p className="font-display text-lg font-extrabold text-[#0B1220]">
                          14 Scattered Schemes
                        </p>
                        <span className="text-xs text-slate-500">Unmapped to timelines</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full w-[76%] rounded-full bg-rose-400" />
                      </div>
                    </div>

                    <div className="rounded-xl bg-emerald-50/90 p-4 border border-emerald-200 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-emerald-800 uppercase tracking-wide">
                          After 7-Star Cleanup
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-white px-2.5 py-0.5 rounded-full border border-emerald-200">
                          <CheckCircle2 className="size-3.5" aria-hidden="true" />
                          Goal-Aligned
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between">
                        <p className="font-display text-lg font-extrabold text-[#0B1220]">
                          5–6 Focused Core Funds
                        </p>
                        <span className="text-xs font-semibold text-emerald-800">
                          Clear SIP &amp; review cadence
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-emerald-100 overflow-hidden">
                        <div className="h-full w-[94%] rounded-full bg-emerald-600" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SHEET 02: GOAL-BASED MUTUAL FUNDS */}
          <div
            ref={(el) => {
              cardRefs.current[1] = el;
            }}
            data-testid="sticky-sheet-1"
            data-scrub-group className="lg:sticky rounded-[28px] border p-6 sm:p-10 lg:p-12 will-change-transform"
            style={{
              top: STICKY_TOPS[1] + "px",
              zIndex: 20,
              backgroundColor: sheetBg,
              borderColor: sheetBorder,
              color: "#0B1220",
              transition: "none",
              transformOrigin: "top center",
              boxShadow: "0 22px 54px -20px rgba(2, 8, 23, 0.30)",
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div data-scrub className="inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-amber-800">
                  <TrendingUp className="size-3.5 shrink-0" aria-hidden="true" />
                  02 · Goal-Based Mutual Funds
                </div>

                <h3 data-scrub className="font-display text-2xl sm:text-4xl font-extrabold leading-[1.12] text-[#0B1220]">
                  SIP &amp; Long-Term Wealth Architecture
                </h3>

                <ul data-scrub className="space-y-3.5">
                  <li className="pl-4 border-l-2 border-amber-500 text-sm sm:text-base text-[#1E293B] font-medium">
                    Tie every monthly SIP to a named family milestone — never to random fund rankings.
                  </li>
                  <li className="pl-4 border-l-2 border-slate-300 text-sm sm:text-base text-[#475569]">
                    Balance liquidity, equity growth, and debt stability as each goal approaches.
                  </li>
                  <li className="pl-4 border-l-2 border-slate-300 text-sm sm:text-base text-[#475569]">
                    Test your exact numbers live in our 5-tab Goal Studio before committing a rupee.
                  </li>
                </ul>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onAction("goal-studio")}
                    className={
                      "inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-transform hover:-translate-y-0.5 cursor-pointer " +
                      ctaClass
                    }
                  >
                    Plan Your Family&apos;s Goals
                    <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Right: Mini Compounding Trajectory SVG Card */}
              <div className="lg:col-span-6">
                <div data-scrub className="rounded-2xl bg-[#EFF3F8] p-5 sm:p-6 border border-slate-200/90 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      Compounding Trajectory
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white text-slate-600 border border-slate-200">
                      Illustrative goal path
                    </span>
                  </div>

                  <div className="rounded-xl bg-white p-4 sm:p-5 border border-slate-200">
                    <svg
                      viewBox="0 0 360 165"
                      className="w-full h-auto"
                      role="img"
                      aria-label="Illustrative compounding trajectory across Education, Retirement, and Legacy milestones"
                    >
                      <defs>
                        <linearGradient id="sfSheetArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#0E6B4E" stopOpacity="0.22" />
                          <stop offset="100%" stopColor="#0E6B4E" stopOpacity="0.01" />
                        </linearGradient>
                      </defs>
                      {/* Soft grid lines */}
                      <line x1="20" y1="138" x2="340" y2="138" stroke="#E2E8F0" strokeWidth="1" />
                      <line x1="20" y1="96" x2="340" y2="96" stroke="#E2E8F0" strokeDasharray="3 3" strokeWidth="1" />
                      <line x1="20" y1="54" x2="340" y2="54" stroke="#E2E8F0" strokeDasharray="3 3" strokeWidth="1" />

                      {/* Area fill */}
                      <path
                        d="M 24 134 C 95 128, 155 104, 215 74 C 265 49, 305 30, 336 20 L 336 138 L 24 138 Z"
                        ref={areaRef}
                        fill="url(#sfSheetArea)"
                        style={{ opacity: 0.08, transition: "none" }}
                      />

                      {/* Scroll-scrubbed trajectory curve */}
                      <path
                        d="M 24 134 C 95 128, 155 104, 215 74 C 265 49, 305 30, 336 20"
                        fill="none"
                        stroke="#0E6B4E"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        ref={pathRef}
                        strokeDasharray={PATH_LENGTH}
                        strokeDashoffset={PATH_LENGTH}
                        style={{ transition: "none" }}
                      />

                      {/* Milestone nodes */}
                      <circle cx="122" cy="115" r="5.5" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.5" />
                      <text x="122" y="154" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="700">
                        Education
                      </text>

                      <circle cx="228" cy="68" r="5.5" fill="#FFFFFF" stroke="#0E6B4E" strokeWidth="2.5" />
                      <text x="228" y="154" textAnchor="middle" fill="#475569" fontSize="10.5" fontWeight="700">
                        Retirement
                      </text>

                      <circle cx="336" cy="20" r="6" fill="#0E6B4E" stroke="#FFFFFF" strokeWidth="2.5" />
                      <text x="322" y="154" textAnchor="middle" fill="#0B1220" fontSize="10.5" fontWeight="800">
                        Legacy
                      </text>
                    </svg>

                    <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
                      <div>
                        <p className="text-[11px] font-semibold text-slate-500">Phase 1</p>
                        <p className="text-xs font-bold text-[#0B1220]">Safety Net</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-slate-500">Phase 2</p>
                        <p className="text-xs font-bold text-emerald-700">Step-Up SIPs</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-slate-500">Phase 3</p>
                        <p className="text-xs font-bold text-amber-700">SWP Income</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SHEET 03: NRI & GLOBAL FAMILIES */}
          <div
            ref={(el) => {
              cardRefs.current[2] = el;
            }}
            data-testid="sticky-sheet-2"
            data-scrub-group className="lg:sticky rounded-[28px] border p-6 sm:p-10 lg:p-12 will-change-transform"
            style={{
              top: STICKY_TOPS[2] + "px",
              zIndex: 30,
              backgroundColor: sheetBg,
              borderColor: sheetBorder,
              color: "#0B1220",
              transition: "none",
              transformOrigin: "top center",
              boxShadow: "0 24px 60px -20px rgba(2, 8, 23, 0.34)",
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div data-scrub className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-sky-800">
                  <Globe2 className="size-3.5 shrink-0" aria-hidden="true" />
                  03 · NRI &amp; Global Families
                </div>

                <h3 data-scrub className="font-display text-2xl sm:text-4xl font-extrabold leading-[1.12] text-[#0B1220]">
                  NRE / NRO &amp; Cross-Border Mutual Fund Desk
                </h3>

                <ul data-scrub className="space-y-3.5">
                  <li className="pl-4 border-l-2 border-sky-600 text-sm sm:text-base text-[#1E293B] font-medium">
                    Built for Indian families living in the UAE, UK, and Australia investing back in India.
                  </li>
                  <li className="pl-4 border-l-2 border-slate-300 text-sm sm:text-base text-[#475569]">
                    Clean NRE vs NRO account mapping, KYC / FATCA compliance, and repatriation clarity.
                  </li>
                  <li className="pl-4 border-l-2 border-slate-300 text-sm sm:text-base text-[#475569]">
                    Time-zone friendly video and WhatsApp reviews directly with the co-founders.
                  </li>
                </ul>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onAction("nri-desk")}
                    className={
                      "inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-transform hover:-translate-y-0.5 cursor-pointer " +
                      ctaClass
                    }
                  >
                    Book an NRI Consultation
                    <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Right: Mini Global Corridor Card */}
              <div className="lg:col-span-6">
                <div data-scrub className="rounded-2xl bg-[#EFF3F8] p-5 sm:p-6 border border-slate-200/90 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      Global Corridor Desk
                    </span>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold">
                      <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[#0B1220]">
                        UAE
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[#0B1220]">
                        UK
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[#0B1220]">
                        Australia
                      </span>
                      <span className="text-emerald-700 font-extrabold">→ India MF</span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {[
                      {
                        title: "KYC & FATCA Verification",
                        desc: "Resident-to-NRI folio transition without breaking long-term SIPs.",
                        tag: "Compliant",
                      },
                      {
                        title: "NRE vs NRO Routing",
                        desc: "Separate repatriable foreign earnings from India-sourced income cleanly.",
                        tag: "Structured",
                      },
                      {
                        title: "Repatriation & DTAA Readiness",
                        desc: "Clear documentation workflow coordinated with your chartered accountant.",
                        tag: "Transparent",
                      },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl bg-white p-3.5 border border-slate-200 flex items-start justify-between gap-3"
                      >
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                          <div>
                            <p className="text-sm font-bold text-[#0B1220]">{item.title}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                          </div>
                        </div>
                        <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0">
                          {item.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
