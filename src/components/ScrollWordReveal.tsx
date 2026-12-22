import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { prefersReducedMotion, subscribeScroll } from "../lib/scrollEngine";
import type { SfTheme } from "../lib/sf-theme";

interface ScrollWordRevealProps {
  theme: SfTheme;
  onBookClick: () => void;
}

type WordTone = "normal" | "gold" | "emerald";

interface Token {
  text: string;
  tone: WordTone;
}

const STATEMENT_SEGMENTS: { text: string; tone: WordTone }[] = [
  { text: "Most families don’t struggle to earn or save — they struggle because ", tone: "normal" },
  { text: "scattered funds, noisy advice, and reactive decisions", tone: "gold" },
  { text: " quietly erode decades of compounding. We built Shah Financial to bring ", tone: "normal" },
  { text: "calm, goal-first discipline", tone: "emerald" },
  { text: " to every rupee your family invests.", tone: "normal" },
];

const TOKENS: Token[] = STATEMENT_SEGMENTS.flatMap((seg) =>
  seg.text
    .trim()
    .split(/\s+/)
    .map((text) => ({ text, tone: seg.tone }))
);

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

function lerpRgb(a: [number, number, number], b: [number, number, number], t: number): string {
  const r = Math.round(a[0] + (b[0] - a[0]) * t);
  const g = Math.round(a[1] + (b[1] - a[1]) * t);
  const bl = Math.round(a[2] + (b[2] - a[2]) * t);
  return "rgb(" + r + ", " + g + ", " + bl + ")";
}

export function ScrollWordReveal({ theme, onBookClick }: ScrollWordRevealProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const footerRef = useRef<HTMLDivElement | null>(null);
  const pctRef = useRef<HTMLSpanElement | null>(null);

  const isDark = theme === "dark";

  useEffect(() => {
    // Unlit colours pass WCAG-AA >= 3.5:1 on large display text while giving
    // a dramatic Dezerv-style colour sweep into bright white / gold / emerald.
    const unlit: [number, number, number] = isDark ? [102, 118, 142] : [122, 134, 152];
    const litNormal: [number, number, number] = isDark ? [255, 255, 255] : [9, 17, 34];
    const litGold: [number, number, number] = isDark ? [245, 196, 81] : [180, 83, 9];
    const litEmerald: [number, number, number] = isDark ? [52, 211, 153] : [4, 120, 87];

    const apply = (progress: number, reduced: boolean) => {
      const n = TOKENS.length;
      TOKENS.forEach((tok, idx) => {
        const el = wordRefs.current[idx];
        if (!el) return;
        const wordStart = (idx / n) * 0.8;
        const span = 0.14;
        const t = reduced ? 1 : clamp01((progress - wordStart) / span);
        const target =
          tok.tone === "gold" ? litGold : tok.tone === "emerald" ? litEmerald : litNormal;
        el.style.color = lerpRgb(unlit, target, t);
        el.style.transform = "translate3d(0, " + ((1 - t) * 3).toFixed(2) + "px, 0)";
      });
      const footer = footerRef.current;
      if (footer) {
        const f = reduced ? 1 : clamp01((progress - 0.55) / 0.35);
        footer.style.transform = "translate3d(0, " + ((1 - f) * 10).toFixed(1) + "px, 0)";
      }
      if (pctRef.current) pctRef.current.textContent = Math.round(progress * 100) + "%";
    };

    return subscribeScroll(() => {
      const section = sectionRef.current;
      if (!section) return;
      const reduced = prefersReducedMotion();
      if (reduced) {
        apply(1, true);
        return;
      }
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const desktop = window.innerWidth >= 1024;
      let progress: number;
      if (desktop) {
        const startTop = vh * 0.9;
        const endTop = -(rect.height - vh) * 0.85;
        progress = clamp01((startTop - rect.top) / Math.max(1, startTop - endTop));
      } else {
        const startTop = vh * 0.9;
        const endTop = vh * 0.2 - rect.height * 0.45;
        progress = clamp01((startTop - rect.top) / Math.max(1, startTop - endTop));
      }
      apply(progress, false);
    });
  }, [isDark]);

  const initialWordColor = isDark ? "rgb(102, 118, 142)" : "rgb(122, 134, 152)";

  return (
    <section
      ref={sectionRef}
      id="founder-philosophy"
      data-testid="founder-runway"
      aria-label="Founder philosophy"
      className="relative lg:min-h-[135vh]"
      style={{
        backgroundColor: "var(--sf-band-a)",
      }}
    >
      <div
        ref={stickyRef}
        data-testid="founder-sticky"
        className="lg:sticky lg:top-0 lg:min-h-screen flex items-center py-14 sm:py-20 lg:py-0"
      >
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-5xl space-y-8 sm:space-y-10">
            <div className="flex items-center justify-between gap-4">
              <p
                className="text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ color: "var(--sf-eyebrow)" }}
              >
                Our Philosophy · Directly From the Founders
              </p>
              <span
                className="hidden lg:inline-flex items-center gap-2 text-[11px] font-semibold tabular-nums uppercase tracking-wider px-3 py-1 rounded-full border"
                style={{
                  color: "var(--sf-ink-muted)",
                  borderColor: "var(--sf-border)",
                  backgroundColor: "var(--sf-card-soft)",
                }}
              >
                Scroll to read · <span ref={pctRef}>0%</span>
              </span>
            </div>

            <blockquote className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.15] tracking-tight font-semibold max-w-5xl">
              {TOKENS.map((tok, idx) => (
                <span
                  key={idx}
                  ref={(el) => {
                    wordRefs.current[idx] = el;
                  }}
                  data-word-index={idx}
                  data-word-tone={tok.tone}
                  className="inline-block"
                  style={{
                    color: initialWordColor,
                    transition: "none",
                    marginRight: idx < TOKENS.length - 1 ? "0.28em" : "0",
                  }}
                >
                  {tok.text}
                </span>
              ))}
            </blockquote>

            <div
              ref={footerRef}
              data-testid="founder-attribution"
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-4 border-t"
              style={{
                borderColor: "var(--sf-border)",
                transition: "none",
              }}
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 shrink-0">
                  <div
                    className="size-11 rounded-full flex items-center justify-center text-xs font-extrabold border-2"
                    style={{
                      backgroundColor: "var(--sf-card-elevated)",
                      borderColor: "var(--sf-eyebrow)",
                      color: "var(--sf-eyebrow)",
                    }}
                  >
                    PS
                  </div>
                  <div
                    className="size-11 rounded-full flex items-center justify-center text-xs font-extrabold border-2"
                    style={{
                      backgroundColor: "var(--sf-card-elevated)",
                      borderColor: "var(--sf-emerald)",
                      color: "var(--sf-emerald)",
                    }}
                  >
                    DS
                  </div>
                </div>
                <div>
                  <p className="text-sm sm:text-base font-bold" style={{ color: "var(--sf-ink)" }}>
                    Prakash Anil Shah <span style={{ color: "var(--sf-eyebrow)" }}>(CFP, QPFP)</span>{" "}
                    &amp; Darshini Prakash Shah <span style={{ color: "var(--sf-emerald)" }}>(QPFP)</span>
                  </p>
                  <p className="text-xs" style={{ color: "var(--sf-ink-muted)" }}>
                    Co-Founders, Shah Financial · AMFI Registered Mutual Fund Distributors (ARN-158495 &amp; ARN-118122)
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onBookClick}
                className="sf-cta-primary inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold whitespace-nowrap shrink-0"
              >
                Book Free 15-Min Second Opinion
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
