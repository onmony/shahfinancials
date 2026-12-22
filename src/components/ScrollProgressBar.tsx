import { useEffect, useRef } from "react";
import { subscribeScroll } from "../lib/scrollEngine";

export function ScrollProgressBar() {
  const fillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return subscribeScroll(() => {
      const el = fillRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      el.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      data-testid="scroll-progress-bar"
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] pointer-events-none"
      style={{ backgroundColor: "transparent" }}
    >
      <div
        ref={fillRef}
        className="h-full w-full"
        style={{
          transform: "scaleX(0)",
          transformOrigin: "0 50%",
          background: "linear-gradient(90deg, #F5B942 0%, #34D399 100%)",
          transition: "none",
        }}
      />
    </div>
  );
}
