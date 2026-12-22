import { MessageCircle, Phone } from "lucide-react";
import { BRAND } from "../lib/data";
import { openTrackedWhatsApp, trackCallClick } from "../lib/transport";
import { CtaReassurance, PrimaryCta, SecondaryCta } from "./Cta";

interface ConversionNudgeProps {
  eyebrow: string;
  title: string;
  body: string;
  primaryLabel: string;
  onPrimary: () => void;
  whatsappSource: string;
  whatsappMessage: string;
  showCall?: boolean;
  callSource?: string;
}

export function ConversionNudge({
  eyebrow,
  title,
  body,
  primaryLabel,
  onPrimary,
  whatsappSource,
  whatsappMessage,
  showCall = false,
  callSource = "nudge_call",
}: ConversionNudgeProps) {
  return (
    <div className="rounded-2xl border border-[#E2E8E4] bg-white px-5 py-5 sm:px-7 sm:py-6 shadow-lg shadow-[#0F2942]/10">
      <div className="flex flex-col xl:flex-row xl:items-center gap-5 xl:gap-8">
        <div className="min-w-0 flex-1 space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">{eyebrow}</p>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F2942] leading-snug">{title}</h3>
          <p className="text-sm text-[#475569] leading-relaxed max-w-2xl">{body}</p>
        </div>
        <div className="flex flex-col sm:flex-row xl:flex-col gap-2.5 shrink-0">
          <PrimaryCta onClick={onPrimary} className="px-5 py-3 text-sm w-full sm:w-auto">
            {primaryLabel}
          </PrimaryCta>
          <SecondaryCta
            icon={MessageCircle}
            onClick={() => openTrackedWhatsApp(whatsappSource, whatsappMessage)}
            className="px-4 py-3 text-sm w-full sm:w-auto"
          >
            Chat on WhatsApp
          </SecondaryCta>
          {showCall ? (
            <SecondaryCta
              href={"tel:" + BRAND.phoneE164}
              icon={Phone}
              onClick={() => trackCallClick(callSource)}
              className="px-4 py-3 text-sm w-full sm:w-auto"
            >
              Call {BRAND.phoneDisplay}
            </SecondaryCta>
          ) : null}
        </div>
      </div>
      <div className="mt-3">
        <CtaReassurance />
      </div>
    </div>
  );
}
