import { useEffect } from "react";

/**
 * One shared, RAF-coalesced, passive scroll loop that writes scroll-linked
 * styles straight to the DOM (no React re-render per scroll tick, no CSS
 * transitions), so every scrubbed value tracks the scrollbar 1:1, forward and
 * backward, like scrubbing a video timeline.
 */
type FrameFn = () => void;
const subscribers = new Set<FrameFn>();
let rafId = 0;
let listening = false;

function runFrame() {
  rafId = 0;
  subscribers.forEach((fn) => fn());
}

function schedule() {
  if (!rafId) rafId = window.requestAnimationFrame(runFrame);
}

function ensureListening() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  window.addEventListener("load", schedule);
}

export function subscribeScroll(fn: FrameFn): () => void {
  ensureListening();
  subscribers.add(fn);
  schedule();
  return () => {
    subscribers.delete(fn);
  };
}

export function requestScrollFrame() {
  schedule();
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    !!window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Smooth ease so scrubbed entry motion starts and settles gently. */
const easeOut = (t: number) => 1 - Math.pow(1 - t, 2);

/**
 * Continuous 1:1 entry scrub for section titles, eyebrows, badges and inner
 * items. Each [data-scrub] item moves translateY(26px) -> 0 and opacity
 * 0.4 -> 1 as it travels from 95% to 38% of the viewport height, staggered by
 * data-scrub order (frames of a video). Items are NEVER hidden (min 0.4).
 */
export function useEntryScrub(deps: unknown[] = []) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".sf-root");
    if (!root) return;

    let items: { el: HTMLElement; order: number; group: HTMLElement }[] = [];
    let groups: HTMLElement[] = [];
    const collect = () => {
      const orderMap = new Map<HTMLElement, number>();
      groups = Array.from(root.querySelectorAll<HTMLElement>("[data-scrub-group]")).filter(
        (g) => !g.hasAttribute("data-testid") || !(g.getAttribute("data-testid") || "").startsWith("sticky-sheet")
      );
      for (const g of groups) {
        g.style.transitionProperty = "none";
        g.style.willChange = "transform";
      }
      items = Array.from(root.querySelectorAll<HTMLElement>("[data-scrub]")).map((el) => {
        const group = (el.closest("[data-scrub-group]") as HTMLElement) || root;
        const order = orderMap.get(group) ?? 0;
        orderMap.set(group, order + 1);
        el.style.transitionProperty = "none";
        el.style.willChange = "auto";
        return { el, order, group };
      });
    };

    const reset = () => {
      for (const { el } of items) el.style.opacity = "";
      for (const g of groups) g.style.transform = "";
    };

    const update = () => {
      if (prefersReducedMotion()) {
        reset();
        return;
      }
      const vh = window.innerHeight || 800;
      const start = vh * 0.95;
      const end = vh * 0.38;
      // Read all rects first (avoid layout thrash), then write.
      const tops = items.map(({ el }) => {
        // For items inside sticky sheets use the sheet's layout position via the item rect;
        // sticky sheets sit near the top once pinned, so items complete early and stay put.
        return el.getBoundingClientRect().top;
      });
      const groupTops = groups.map((g) => g.getBoundingClientRect().top);
      groups.forEach((g, i) => {
        const t = clamp01((start - groupTops[i]) / (start - end));
        const ty = (1 - easeOut(t)) * 28;
        g.style.transform = t >= 1 ? "" : "translate3d(0, " + ty.toFixed(2) + "px, 0)";
      });
      items.forEach(({ el, order }, i) => {
        const stagger = Math.min(order, 5) * 0.05;
        const raw = (start - tops[i]) / (start - end);
        const t = clamp01((raw - stagger) / (1 - stagger));
        if (t >= 1) {
          if (el.dataset.scrubDone !== "1") {
            el.style.opacity = "";
            el.dataset.scrubDone = "1";
          }
          return;
        }
        el.dataset.scrubDone = "0";
        // Floor 0.8: items stay clearly readable and never look blank or late.
        // Opacity stays 1: Dezerv keeps its headings/cards at opacity 1 and moves
        // them with scroll-linked transforms, so text never dims or looks late.
        el.style.opacity = "";
      });
    };

    collect();
    const unsub = subscribeScroll(update);
    const mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    mq?.addEventListener("change", schedule);
    // Re-collect if DOM changes (theme swaps keep nodes, but be safe).
    const mo = new MutationObserver(() => {
      collect();
      schedule();
    });
    mo.observe(root, { childList: true, subtree: true });
    return () => {
      unsub();
      mo.disconnect();
      mq?.removeEventListener("change", schedule);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
