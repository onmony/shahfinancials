import { useCallback, useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { AudienceAndWhy } from "./components/AudienceAndWhy";
import { GoalStudio, type GoalStudioSnapshot } from "./components/GoalStudio";
import { CalculatorsAndReadiness } from "./components/CalculatorsAndReadiness";
import { MethodAndTimeline } from "./components/MethodAndTimeline";
import { TrustFoundersFees } from "./components/TrustFoundersFees";
import { NriAndConversion } from "./components/NriAndConversion";
import { FooterAndOverlays } from "./components/FooterAndOverlays";
import type { AttachedPlannerNote } from "./lib/data";

export default function App() {
  const [goalSnapshot, setGoalSnapshot] = useState<GoalStudioSnapshot | null>(null);
  const [readinessResult, setReadinessResult] = useState<{ score: number; label: string } | null>(null);
  const [plannerNote, setPlannerNote] = useState<AttachedPlannerNote | null>(null);
  const [delayFocusToken, setDelayFocusToken] = useState(0);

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

  const handleGoalToForm = useCallback(
    (snapshot: GoalStudioSnapshot) => {
      setGoalSnapshot(snapshot);
      scrollToSection("second-opinion");
    },
    [scrollToSection]
  );

  const handleReadinessToForm = useCallback(
    (score: number, label: string) => {
      setReadinessResult({ score, label });
      scrollToSection("second-opinion");
    },
    [scrollToSection]
  );

  const handleCalculatorToForm = useCallback(
    (note: AttachedPlannerNote) => {
      setPlannerNote(note);
      scrollToSection("second-opinion");
    },
    [scrollToSection]
  );

  const openCostOfDelay = useCallback(() => {
    setDelayFocusToken((n) => n + 1);
    scrollToSection("cost-of-delay");
  }, [scrollToSection]);

  return (
    <div className="min-h-screen bg-[#F4F7F5] text-[#1E293B] selection:bg-[#ECFDF5] selection:text-[#0F4C3A]">
      <Header onNavigate={scrollToSection} />
      <main>
        <Hero onNavigate={scrollToSection} onOpenCostOfDelay={openCostOfDelay} />
        <AudienceAndWhy />
        <GoalStudio onSendToSecondOpinion={handleGoalToForm} />
        <CalculatorsAndReadiness
          onSendReadinessToForm={handleReadinessToForm}
          onSendCalculatorToForm={handleCalculatorToForm}
          delayFocusToken={delayFocusToken}
        />
        <MethodAndTimeline />
        <TrustFoundersFees onBook={() => scrollToSection("second-opinion")} />
        <NriAndConversion
          goalSnapshot={goalSnapshot}
          readinessResult={readinessResult}
          plannerNote={plannerNote}
          onJumpToGoalStudio={() => scrollToSection("goal-studio")}
        />
      </main>
      <FooterAndOverlays onNavigate={scrollToSection} />
    </div>
  );
}
