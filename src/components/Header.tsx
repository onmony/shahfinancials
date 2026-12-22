import { useState } from "react";
import { ShieldCheck, ExternalLink, Menu, X, Phone } from "lucide-react";
import { BRAND } from "../lib/data";
import { trackCallClick } from "../lib/transport";

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: "goal-studio", label: "Goals" },
  { id: "method", label: "Our Method" },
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
      <div className="bg-[#0F2942] text-white/90 text-xs border-b border-white/10">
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
      <div className="bg-[#FAFBF9]/95 backdrop-blur-md border-b border-[#E2E8E4]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand Lockup */}
          <button
            type="button"
            onClick={() => handleNav("top")}
            className="flex items-center gap-2.5 text-left focus:outline-none group"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#0F2942] text-white font-display font-bold text-sm tracking-tight shadow-sm group-hover:bg-[#0F4C3A] transition-colors">
              SF
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display font-bold text-[#0F2942] text-base tracking-tight">
                {BRAND.name}
              </span>
              <span className="text-[11px] text-[#64748B] font-medium">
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
                className="px-3.5 py-2 rounded-lg text-sm font-medium text-[#1E293B] hover:text-[#0F4C3A] hover:bg-[#F3F6F4] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav("second-opinion")}
              className="ml-2 sf-cta-primary px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer"
            >
              Second Opinion
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={"tel:" + BRAND.phoneE164}
              onClick={() => trackCallClick("header_mobile")}
              aria-label="Call Shah Financial"
              className="inline-flex size-10 items-center justify-center rounded-xl border border-[#E2E8E4] bg-white text-[#0F2942]"
            >
              <Phone className="size-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex size-10 items-center justify-center rounded-xl border border-[#E2E8E4] bg-white text-[#0F2942]"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#E2E8E4] bg-white px-4 py-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="block w-full text-left px-3 py-3 rounded-xl text-sm font-medium text-[#1E293B] hover:bg-[#F3F6F4]"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav("second-opinion")}
              className="w-full sf-cta-primary px-4 py-3 rounded-xl text-sm font-semibold text-white"
            >
              Free 15-Min Second Opinion
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
