import { useEffect, useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  MessageCircle,
  MessageSquare,
  X,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { BRAND, CHATBOT_FAQS, DISCLAIMERS, type ChatFaq } from "../lib/data";
import { openTrackedWhatsApp, submitLead, trackCallClick } from "../lib/transport";
import { CtaReassurance, PrimaryCta, SecondaryCta } from "./Cta";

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
  const [showLauncher, setShowLauncher] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => {
      if (!mq.matches || chatOpen) {
        setShowLauncher(true);
        return;
      }
      setShowLauncher(window.scrollY > 680);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    mq.addEventListener("change", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      mq.removeEventListener("change", sync);
    };
  }, [chatOpen]);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "bot",
      text: "Hello from Shah Financial. Tap any quick question below for instant answers, or talk directly with our team.",
    },
  ]);
  const [handoffMode, setHandoffMode] = useState(false);
  const [chatName, setChatName] = useState("");
  const [chatPhone, setChatPhone] = useState("");
  const [chatConsent, setChatConsent] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const [chatSent, setChatSent] = useState(false);
  const [lastTopic, setLastTopic] = useState("General enquiry");

  const handleFaqChip = (faq: ChatFaq) => {
    setLastTopic(faq.chip);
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

  const handleChatCallback = async (e: React.FormEvent) => {
    e.preventDefault();
    setChatError(null);
    const topicsViewed = messages
      .filter((m) => m.role === "user")
      .map((m) => m.text)
      .join(", ");

    const res = await submitLead({
      eventType: "chatbot_handoff",
      sourceSection: "faq_chatbot_widget",
      name: chatName,
      phone: chatPhone,
      primaryGoal: lastTopic,
      message: "Chatbot topics viewed: " + (topicsViewed || "Direct callback request"),
      consentGiven: chatConsent,
    });

    if (!res.ok) {
      setChatError(res.validationError || res.message);
      return;
    }
    setChatSent(true);
    setHandoffMode(false);
    setMessages((prev) => [
      ...prev,
      {
        id: "b_done_" + Date.now(),
        role: "bot",
        text: "Thank you. Your callback request has been logged with our team. You can also message us directly on WhatsApp.",
      },
    ]);
  };

  return (
    <>
      <section aria-labelledby="closing-band-title" className="sf-closing-band text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E5C98B]">Before you leave</p>
            <h2 id="closing-band-title" className="font-display text-2xl sm:text-4xl font-bold leading-tight">
              The quiet cost of an unreviewed portfolio
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Fund overlap, a SIP that no longer matches the goal, and a nomination left blank do not send reminders. Leaving them for another year is the cost. Fifteen minutes with the founders is the calm way to see what is actually there.
            </p>
          </div>
          <div className="mt-7 flex flex-col sm:flex-row flex-wrap gap-3">
            <PrimaryCta
              onClick={() => onNavigate("second-opinion")}
              className="sf-cta-luminous px-6 py-3.5 text-sm sm:text-base"
            >
              Book Free 15-Min Second Opinion
            </PrimaryCta>
            <SecondaryCta
              tone="ondark"
              icon={MessageCircle}
              onClick={() =>
                openTrackedWhatsApp(
                  "closing_band_whatsapp",
                  "Hello Shah Financial, I would like a Free 15-Min Portfolio Second Opinion. Source: Closing Band."
                )
              }
              className="px-5 py-3.5 text-sm"
            >
              Chat on WhatsApp
            </SecondaryCta>
            <SecondaryCta
              tone="ondark"
              href={"tel:" + BRAND.phoneE164}
              icon={Phone}
              onClick={() => trackCallClick("closing_band_call")}
              className="px-5 py-3.5 text-sm"
            >
              Call {BRAND.phoneDisplay}
            </SecondaryCta>
          </div>
          <div className="mt-3">
            <CtaReassurance tone="dark" />
          </div>
        </div>
      </section>

      {/* Deep Trust Navy Footer */}
      <footer className="bg-[#06121E] text-white/85 pt-14 pb-28 md:pb-14 border-t border-[#C6922E]/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-xl bg-white/10 text-white font-display font-bold text-sm">
                  SF
                </span>
                <div>
                  <p className="font-display font-bold text-white text-base">{BRAND.name}</p>
                  <p className="text-xs text-[#E5C98B]">{BRAND.tagline}</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-sm">
                Goal-focused AMFI-registered Mutual Fund Distributor in Hyderabad serving Indian and NRI families with transparent regular-plan disclosures and steady human guidance.
              </p>
            </div>

            <div className="md:col-span-4 space-y-3 text-xs sm:text-sm">
              <p className="font-display font-semibold text-white">Office &amp; Contact</p>
              <div className="space-y-2 text-white/80">
                <p className="flex items-start gap-2">
                  <MapPin className="size-4 text-[#C59B43] shrink-0 mt-0.5" />
                  <span>{BRAND.address}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="size-4 text-[#C59B43] shrink-0" />
                  <a
                    href={"tel:" + BRAND.phoneE164}
                    onClick={() => trackCallClick("footer_phone")}
                    className="hover:text-white tabular-nums"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="size-4 text-[#C59B43] shrink-0" />
                  <a href={"mailto:" + BRAND.email} className="hover:text-white">
                    {BRAND.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3 text-xs sm:text-sm">
              <p className="font-display font-semibold text-white">Disclosures &amp; Links</p>
              <ul className="space-y-2 text-white/80">
                <li>
                  <a
                    href={BRAND.commissionDisclosureUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    Commission Disclosure <ExternalLink className="size-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.amfiVerifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    Verify ARN on AMFI <ExternalLink className="size-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.privacyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    Privacy Policy <ExternalLink className="size-3" />
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.disclaimerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    Regulatory Disclaimer <ExternalLink className="size-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Mandatory Regulatory Disclaimers */}
          <div className="border-t border-white/10 pt-6 space-y-2.5 text-[11px] text-white/65 leading-relaxed">
            <p className="font-semibold text-white/85">{DISCLAIMERS.mutualFund}</p>
            <p>{DISCLAIMERS.distributor}</p>
            <p>{DISCLAIMERS.illustrative}</p>
            <p className="pt-2 text-white/50">
              &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bottom Bar (Second Opinion + WhatsApp + Call) */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-[#E2E8E4] px-3 py-2 shadow-lg">
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => onNavigate("second-opinion")}
            aria-label="Book free 15-minute second opinion"
            className="sf-cta-primary inline-flex items-center justify-center gap-1 py-2.5 px-2 rounded-xl text-xs font-semibold text-white text-center"
          >
            Book
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() =>
              openTrackedWhatsApp(
                "sticky_mobile_bar",
                "Hello Shah Financial, I would like to book a Free 15-Min Portfolio Second Opinion. Source: Mobile Bar."
              )
            }
            className="sf-cta-secondary inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-semibold"
          >
            <MessageCircle className="size-3.5 text-[#15803D]" aria-hidden="true" />
            WhatsApp
          </button>
          <a
            href={"tel:" + BRAND.phoneE164}
            onClick={() => trackCallClick("sticky_mobile_bar")}
            className="sf-cta-secondary inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-semibold"
          >
            <Phone className="size-3.5 text-[#15803D]" aria-hidden="true" />
            Call
          </a>
        </div>
      </div>

      {/* Quiet Built-in FAQ Chatbot Bubble */}
      <div className="fixed right-4 bottom-20 md:bottom-6 z-50">
        {!chatOpen ? (
          showLauncher ? (
            <button
              type="button"
              onClick={() => setChatOpen(true)}
              aria-label="Open Shah Financial quick help"
              className="inline-flex size-12 items-center justify-center rounded-full bg-[#0F2942] hover:bg-[#0F4C3A] text-white shadow-lg shadow-[#0F2942]/25 cursor-pointer"
            >
              <MessageSquare className="size-5 text-[#E5C98B]" />
            </button>
          ) : null
        ) : (
          <div className="w-[330px] sm:w-[365px] max-h-[76vh] rounded-2xl border border-[#E2E8E4] bg-white shadow-2xl flex flex-col overflow-hidden">
            {/* Header */}
            <div className="bg-[#0F2942] text-white px-4 py-3.5 flex items-center justify-between">
              <div>
                <p className="font-display font-semibold text-sm">Shah Financial Quick Help</p>
                <p className="text-[11px] text-white/75">Approved FAQ guide · No automated advice</p>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close quick help"
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="p-4 space-y-3 overflow-y-auto flex-1 bg-[#FAFBF9]">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={
                    "flex flex-col " + (m.role === "user" ? "items-end" : "items-start")
                  }
                >
                  <div
                    className={
                      "rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed max-w-[90%] " +
                      (m.role === "user"
                        ? "bg-[#0F4C3A] text-white"
                        : "bg-white border border-[#E2E8E4] text-[#1E293B]")
                    }
                  >
                    {m.text}
                  </div>
                  {m.whatsappContext && (
                    <button
                      type="button"
                      onClick={() => openTrackedWhatsApp("chatbot_answer_whatsapp", m.whatsappContext!)}
                      className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F4C3A] hover:underline cursor-pointer"
                    >
                      <MessageCircle className="size-3" />
                      Ask our team on WhatsApp
                    </button>
                  )}
                </div>
              ))}

              {/* Inline Callback Handoff Form */}
              {handoffMode && !chatSent && (
                <form
                  onSubmit={handleChatCallback}
                  className="rounded-xl border border-[#CBD5E1] bg-white p-3.5 space-y-2.5"
                >
                  <p className="text-xs font-semibold text-[#0F2942]">
                    Request a human callback ({lastTopic})
                  </p>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={chatName}
                    onChange={(e) => setChatName(e.target.value)}
                    className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-2 text-xs"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="+91 mobile or WhatsApp"
                    value={chatPhone}
                    onChange={(e) => setChatPhone(e.target.value)}
                    className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-2 text-xs tabular-nums"
                  />
                  <label className="flex items-start gap-2 text-[11px] text-[#475569] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={chatConsent}
                      onChange={(e) => setChatConsent(e.target.checked)}
                      className="mt-0.5 accent-[#0F4C3A]"
                    />
                    <span>I consent to Shah Financial contacting me about this query.</span>
                  </label>
                  {chatError && <p className="text-[11px] text-[#B45309]">{chatError}</p>}
                  <button
                    type="submit"
                    className="w-full py-2 rounded-lg bg-[#0F4C3A] text-white text-xs font-semibold cursor-pointer"
                  >
                    Request Callback
                  </button>
                </form>
              )}
            </div>

            {/* Quick-Reply Chips & Talk to a Person */}
            <div className="p-3 border-t border-[#E2E8E4] bg-white space-y-2.5">
              <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                {CHATBOT_FAQS.map((faq) => (
                  <button
                    key={faq.id}
                    type="button"
                    onClick={() => handleFaqChip(faq)}
                    className="px-2.5 py-1.5 rounded-full bg-[#F3F6F4] hover:bg-[#ECFDF5] border border-[#E2E8E4] text-[11px] font-medium text-[#0F2942] transition-colors cursor-pointer"
                  >
                    {faq.chip}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    openTrackedWhatsApp(
                      "chatbot_talk_to_person",
                      "Hello Shah Financial, I was browsing Quick Questions (" +
                        lastTopic +
                        ") and would like to talk to a person. Source: Quick Questions."
                    )
                  }
                  className="sf-cta-secondary flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold"
                >
                  <MessageCircle className="size-3.5 text-[#15803D]" aria-hidden="true" />
                  Chat on WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() => setHandoffMode((v) => !v)}
                  className="flex-1 inline-flex items-center justify-center gap-1 py-2 px-3 rounded-xl border border-[#CBD5E1] text-[#0F2942] text-xs font-semibold hover:bg-[#F3F6F4] cursor-pointer"
                >
                  <span>Request Call</span>
                  <ArrowRight className="size-3" />
                </button>
              </div>

              <p className="flex items-center gap-1 text-[10px] text-[#64748B]">
                <ShieldCheck className="size-3 shrink-0 text-[#0F4C3A]" />
                <span>{DISCLAIMERS.mutualFund}</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
