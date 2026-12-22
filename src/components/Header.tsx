import { useState } from "react";
import { ShieldCheck, ExternalLink, Menu, X, Phone } from "lucide-react";
import { BRAND } from "../lib/data";
import { trackCallClick } from "../lib/transport";
import { PrimaryCta } from "./Cta";
import { ThemeToggle } from "./ThemeToggle";
import type { SfTheme } from "../lib/sf-theme";

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  theme: SfTheme;
  onThemeChange: (next: SfTheme) => void;
}

const NAV_ITEMS = [
  { id: "seven-stars", label: "7 Stars" },
  { id: "goal-studio", label: "Calculators" },
  { id: "why-second-opinion", label: "Why Us" },
  { id: "founders-reviews", label: "Reviews & Fees" },
  { id: "nri", label: "For NRIs" },
];

export function Header({ onNavigate, theme, onThemeChange }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: string) => {
    const drawerWasOpen = mobileOpen;
    setMobileOpen(false);
    if (drawerWasOpen) {
      window.setTimeout(() => onNavigate(id), 40);
      return;
    }
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim Regulatory Trust Strip */}
      <div
        className="text-xs border-b"
        style={{
          backgroundColor: "var(--sf-header-strip)",
          borderColor: "rgba(245, 185, 66, 0.28)",
          color: "rgba(255, 255, 255, 0.9)",
        }}
      >
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-white">
              <ShieldCheck className="size-3.5 text-[#F5B942] shrink-0" aria-hidden="true" />
              AMFI-Registered Mutual Fund Distributor
            </span>
            <span className="hidden sm:inline text-white/35">|</span>
            <span className="text-white/80 tabular-nums">
              {BRAND.registrations.prakash.arn} · {BRAND.registrations.darshini.arn} · PMS {BRAND.registrations.pmsAprn}
            </span>
          </div>
          <a
            href={BRAND.amfiVerifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#F5B942] hover:text-white underline underline-offset-2 transition-colors"
          >
            Verify on AMFI
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Main Sticky Header */}
      <div
        className="backdrop-blur-md border-b"
        style={{
          backgroundColor: "var(--sf-header-bg)",
          borderColor: "var(--sf-border)",
        }}
      >
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleNav("top")}
            className="flex shrink-0 items-center gap-2.5 text-left group cursor-pointer"
          >
            <span
              className="flex size-9 items-center justify-center rounded-xl font-display font-extrabold text-sm tracking-tight shadow-sm"
              style={{
                background: "linear-gradient(135deg, #0E6B4E 0%, #14855F 100%)",
                color: "#FFFFFF",
                boxShadow: "inset 0 0 0 1px rgba(245,185,66,0.45)",
              }}
            >
              SF
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display font-bold text-base tracking-tight" style={{ color: "var(--sf-ink)" }}>
                {BRAND.name}
              </span>
              <span className="text-[11px] font-medium" style={{ color: "var(--sf-eyebrow)" }}>
                {BRAND.tagline}
              </span>
            </span>
          </button>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="text-sm font-medium transition-opacity hover:opacity-100 opacity-85 cursor-pointer"
                style={{ color: "var(--sf-ink)" }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle theme={theme} onChange={onThemeChange} />
            <div className="hidden md:block">
              <PrimaryCta
                onClick={() => handleNav("second-opinion")}
                className="whitespace-nowrap px-4 py-2.5 text-xs sm:text-sm"
              >
                Book Free 15-Min Call
              </PrimaryCta>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex shrink-0 items-center justify-center size-10 rounded-xl border cursor-pointer"
              style={{
                borderColor: "var(--sf-border)",
                color: "var(--sf-ink)",
                backgroundColor: "var(--sf-card-soft)",
              }}
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen ? (
          <div
            className="lg:hidden border-t px-5 py-4 space-y-3"
            style={{
              backgroundColor: "var(--sf-card)",
              borderColor: "var(--sf-border)",
            }}
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className="rounded-xl px-3 py-2.5 text-left text-sm font-medium border cursor-pointer"
                  style={{
                    borderColor: "var(--sf-border)",
                    backgroundColor: "var(--sf-card-soft)",
                    color: "var(--sf-ink)",
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-2 pt-1">
              <PrimaryCta
                onClick={() => handleNav("second-opinion")}
                className="w-full px-4 py-3 text-sm"
              >
                Book Free 15-Min Second Opinion
              </PrimaryCta>
              <a
                href={"tel:" + BRAND.phoneE164}
                onClick={() => trackCallClick("mobile_header")}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium border"
                style={{ borderColor: "var(--sf-border)", color: "var(--sf-ink)" }}
              >
                <Phone className="size-4" style={{ color: "var(--sf-emerald)" }} aria-hidden="true" />
                Call {BRAND.phoneDisplay}
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
