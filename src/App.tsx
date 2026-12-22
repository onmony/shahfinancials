import { useCallback, useState } from "react";
import { Header } from "./components/Header";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { Hero } from "./components/Hero";
import { ScrollWordReveal } from "./components/ScrollWordReveal";
import { StickyStackDeck } from "./components/StickyStackDeck";
import { SevenStarsRail } from "./components/SevenStarsRail";
import {
  GoalStudioAndCalculators,
  type CalcTabId,
} from "./components/GoalStudioAndCalculators";
import { WhyShahTimeline } from "./components/WhyShahTimeline";
import { TrustReviewsFounders } from "./components/TrustReviewsFounders";
import { NriAndConversion } from "./components/NriAndConversion";
import { FooterAndOverlays } from "./components/FooterAndOverlays";
import type { AttachedPlannerNote } from "./lib/data";
import { useSfTheme } from "./lib/sf-theme";
import { useEntryScrub } from "./lib/scrollEngine";

export default function App() {
  const { theme, setTheme } = useSfTheme();
  useEntryScrub([theme]);
  const [calcTab, setCalcTab] = useState<CalcTabId>("delay");
  const [delaySeedCorpus, setDelaySeedCorpus] = useState<number | undefined>(undefined);
  const [plannerNote, setPlannerNote] = useState<AttachedPlannerNote | null>(null);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleOpenDelayTab = useCallback(
    (corpus: number) => {
      setDelaySeedCorpus(corpus);
      setCalcTab("delay");
      scrollToSection("goal-studio");
    },
    [scrollToSection]
  );

  const handleBookWithSummary = useCallback(
    (note: AttachedPlannerNote) => {
      setPlannerNote(note);
      scrollToSection("second-opinion");
    },
    [scrollToSection]
  );

  const handleDiscussStar = useCallback(
    (starSummary: string) => {
      setPlannerNote({ tool: "7 Stars Roadmap", summary: starSummary });
      scrollToSection("second-opinion");
    },
    [scrollToSection]
  );

  const handleDeckAction = useCallback(
    (target: "portfolio-review" | "goal-studio" | "nri-desk") => {
      if (target === "portfolio-review") {
        setPlannerNote({
          tool: "Portfolio Health & Overlap Review",
          summary: "Requesting a free 15-minute overlap & goal-alignment review of existing mutual funds.",
        });
        scrollToSection("second-opinion");
      } else if (target === "goal-studio") {
        scrollToSection("goal-studio");
      } else {
        scrollToSection("nri-desk");
      }
    },
    [scrollToSection]
  );

  return (
    <div data-theme={theme} className="sf-root min-h-screen">
      <ScrollProgressBar />
      <Header onNavigate={scrollToSection} theme={theme} onThemeChange={setTheme} />
      <main>
        <Hero onNavigate={scrollToSection} onOpenDelayTab={handleOpenDelayTab} />
        <ScrollWordReveal theme={theme} onBookClick={() => scrollToSection("second-opinion")} />
        <WhyShahTimeline theme={theme} />
        <StickyStackDeck theme={theme} onAction={handleDeckAction} />
        <SevenStarsRail onDiscussStar={handleDiscussStar} />
        <GoalStudioAndCalculators
          activeTab={calcTab}
          onTabChange={setCalcTab}
          delaySeedCorpus={delaySeedCorpus}
          onBookWithSummary={handleBookWithSummary}
        />
        <TrustReviewsFounders />
        <NriAndConversion
          plannerNote={plannerNote}
          onClearPlannerNote={() => setPlannerNote(null)}
          onJumpToCalculators={() => scrollToSection("goal-studio")}
        />
      </main>
      <FooterAndOverlays onNavigate={scrollToSection} />
    </div>
  );
}
