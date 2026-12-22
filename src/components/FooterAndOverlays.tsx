import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  MessageCircle,
  MessageSquare,
  X,
  ShieldCheck,
} from "lucide-react";
import { BRAND, CHATBOT_FAQS, DISCLAIMERS, type ChatFaq } from "../lib/data";
import { openTrackedWhatsApp, trackCallClick } from "../lib/transport";

interface FooterAndOverlaysProps {
  onNavigate: (sectionId: string) => void;
}

interface ChatMessage {
  id: string;
  role: "bot" | "user";
  text: string;
  whatsappContext?: string;
}

export function FooterAndOverlays({ onNavigate }: FooterAndOverlaysProps) {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "bot",
      text: "Hello from Shah Financial. Tap any quick question below for instant answers, or reach our founders' desk on WhatsApp.",
    },
  ]);

  const handleFaqChip = (faq: ChatFaq) => {
    setMessages((prev) => [
      ...prev,
      { id: "u_" + Date.now(), role: "user", text: faq.chip },
      {
        id: "b_" + (Date.now() + 1),
        role: "bot",
        text: faq.answer,
        whatsappContext: faq.whatsappContext,
      },
    ]);
  };

  return (
    <>
      <footer className="bg-[#06101E] text-white/85 border-t border-white/10">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10 py-10 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-xl bg-[#0E6B4E] text-white font-display font-extrabold text-sm ring-1 ring-[#F5B942]/45">
                  SF
                </span>
                <div>
                  <p className="font-display font-bold text-white text-base">{BRAND.name}</p>
                  <p className="text-xs text-[#F5B942]">{BRAND.tagline}</p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-white/75 max-w-md">
                {DISCLAIMERS.distributorNotice}
              </p>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-xs">
              <p className="font-display font-bold text-white text-sm">Hyderabad Office &amp; Direct Desk</p>
              <p className="flex items-start gap-2 text-white/80">
                <MapPin className="size-4 shrink-0 text-[#F5B942] mt-0.5" aria-hidden="true" />
                <span>{BRAND.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-[#34D399]" aria-hidden="true" />
                <a
                  href={"tel:" + BRAND.phoneE164}
                  onClick={() => trackCallClick("footer")}
                  className="hover:text-white transition-colors"
                >
                  {BRAND.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-[#F5B942]" aria-hidden="true" />
                <a href={"mailto:" + BRAND.email} className="hover:text-white transition-colors">
                  {BRAND.email}
                </a>
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-xs">
              <p className="font-display font-bold text-white text-sm">Disclosures &amp; Quick Links</p>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate("seven-stars")}
                  className="text-left text-white/80 hover:text-white cursor-pointer"
                >
                  The 7 Stars of Financial Freedom
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("goal-studio")}
                  className="text-left text-white/80 hover:text-white cursor-pointer"
                >
                  Goal Studio &amp; Calculators
                </button>
                <a
                  href={BRAND.commissionDisclosureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F5B942] hover:text-white"
                >
                  Commission Disclosure <ExternalLink className="size-3" aria-hidden="true" />
                </a>
                <a
                  href={BRAND.privacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white/80 hover:text-white"
                >
                  Privacy Policy <ExternalLink className="size-3" aria-hidden="true" />
                </a>
                <a
                  href={BRAND.disclaimerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white/80 hover:text-white"
                >
                  Disclaimer <ExternalLink className="size-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-2 text-[11px] leading-relaxed text-white/65">
            <p className="flex items-start gap-2">
              <ShieldCheck className="size-4 shrink-0 text-[#F5B942] mt-0.5" aria-hidden="true" />
              <span>{DISCLAIMERS.mutualFundRisk}</span>
            </p>
            <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Quick FAQ Launcher */}
      <div className="fixed bottom-4 right-4 z-40">
        {chatOpen ? (
          <div
            role="dialog"
            aria-label="Shah Financial Quick FAQ Assistant"
            className="w-[320px] sm:w-[360px] rounded-2xl border shadow-2xl overflow-hidden flex flex-col max-h-[480px]"
            style={{
              backgroundColor: "var(--sf-card)",
              borderColor: "var(--sf-border-strong)",
            }}
          >
            <div className="bg-[#0F243D] text-white px-4 py-3 flex items-center justify-between">
              <div>
                <p className="font-display text-sm font-bold">Quick Questions</p>
                <p className="text-[11px] text-white/75">Shah Financial Desk</p>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close quick questions"
                className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="p-4 space-y-3 overflow-y-auto flex-1 text-xs">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={
                    "rounded-xl px-3.5 py-2.5 leading-relaxed " +
                    (m.role === "user" ? "ml-8 font-medium" : "mr-4 border")
                  }
                  style={
                    m.role === "user"
                      ? { backgroundColor: "var(--sf-rail-bar)", color: "var(--sf-cta-fg)" }
                      : {
                          backgroundColor: "var(--sf-card-soft)",
                          borderColor: "var(--sf-border)",
                          color: "var(--sf-ink)",
                        }
                  }
                >
                  <p>{m.text}</p>
                  {m.whatsappContext ? (
                    <button
                      type="button"
                      onClick={() => openTrackedWhatsApp("faq_drawer", m.whatsappContext || "")}
                      className="mt-2 inline-flex items-center gap-1 font-semibold underline cursor-pointer"
                      style={{ color: "var(--sf-emerald)" }}
                    >
                      <MessageCircle className="size-3.5" aria-hidden="true" />
                      Continue on WhatsApp
                    </button>
                  ) : null}
                </div>
              ))}
            </div>

            <div className="p-3 border-t space-y-1.5" style={{ borderColor: "var(--sf-border)" }}>
              <div className="flex flex-wrap gap-1.5">
                {CHATBOT_FAQS.map((faq) => (
                  <button
                    key={faq.chip}
                    type="button"
                    onClick={() => handleFaqChip(faq)}
                    className="rounded-full border px-2.5 py-1 text-[11px] font-medium cursor-pointer"
                    style={{
                      backgroundColor: "var(--sf-card-soft)",
                      borderColor: "var(--sf-border)",
                      color: "var(--sf-ink)",
                    }}
                  >
                    {faq.chip}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setChatOpen(true)}
            aria-label="Open quick questions"
            className="sf-cta-primary inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-bold shadow-xl"
          >
            <MessageSquare className="size-4" aria-hidden="true" />
            <span>Quick FAQ</span>
          </button>
        )}
      </div>
    </>
  );
}
