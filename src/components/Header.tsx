import { useState } from "react";
import { ShieldCheck, ExternalLink, Menu, X, Phone } from "lucide-react";
import { BRAND } from "../lib/data";
import { trackCallClick } from "../lib/transport";
import { PrimaryCta } from "./Cta";

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: "goal-studio", label: "Goals" },
  { id: "method", label: "7 Stars" },
  { id: "founders-fees", label: "About & Fees" },
  { id: "nri", label: "For NRIs" },
];

export function Header({ onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim Deep Trust Navy AMFI Regulatory Strip */}
      <div className="bg-[#06121E] text-white/90 text-xs border-b border-[#C6922E]/35">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-white">
              <ShieldCheck className="size-3.5 text-[#C59B43] shrink-0" />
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
            className="inline-flex items-center gap-1 text-[#E5C98B] hover:text-white underline underline-offset-2 transition-colors"
          >
            Verify on AMFI
            <ExternalLink className="size-3" />
          </a>
        </div>
      </div>

      {/* Main Calm Navigation (5 items total) */}
      <div className="bg-[#081829]/95 backdrop-blur-md border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand Lockup */}
          <button
            type="button"
            onClick={() => handleNav("top")}
            className="flex items-center gap-2.5 text-left focus:outline-none group"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#0F4C3A] text-white font-display font-bold text-sm tracking-tight shadow-sm ring-1 ring-[#E5C98B]/50 group-hover:bg-[#146B4A] transition-colors">
              SF
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display font-bold text-white text-base tracking-tight">
                {BRAND.name}
              </span>
              <span className="text-[11px] text-[#E5C98B] font-medium">
                {BRAND.tagline}
              </span>
            </span>
          </button>

          {/* Desktop 5-item nav */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <PrimaryCta
              onClick={() => handleNav("second-opinion")}
              className="sf-cta-luminous ml-2 px-4 py-2.5 text-sm whitespace-nowrap"
            >
              Book Second Opinion
            </PrimaryCta>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={"tel:" + BRAND.phoneE164}
              onClick={() => trackCallClick("header_mobile")}
              aria-label="Call Shah Financial"
              className="inline-flex size-10 items-center justify-center rounded-xl border border-white/20 bg-white/5 text-white"
            >
              <Phone className="size-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex size-10 items-center justify-center rounded-xl border border-white/20 bg-white/5 text-white"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#0C2238] px-4 py-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="block w-full text-left px-3 py-3 rounded-xl text-sm font-medium text-white hover:bg-white/10"
              >
                {item.label}
              </button>
            ))}
            <PrimaryCta
              onClick={() => handleNav("second-opinion")}
              className="w-full px-4 py-3 text-sm"
            >
              Book Free 15-Min Second Opinion
            </PrimaryCta>
          </div>
        )}
      </div>
    </header>
  );
}
