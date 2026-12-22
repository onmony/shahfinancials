import { BRAND } from "./data";
import { storageGet, storageSet, submitToPlatform, trackPlatformEvent } from "./platform-bridge";

export type LeadEventType =
  | "second_opinion"
  | "goal_studio"
  | "readiness_check"
  | "whatsapp_click"
  | "call_click"
  | "chatbot_handoff"
  | "calculator_complete";

export interface LeadSubmissionInput {
  eventType: LeadEventType;
  sourceSection: string;
  name?: string;
  phone?: string;
  email?: string;
  cityOrCountry?: string;
  isNri?: boolean;
  primaryGoal?: string;
  sipRange?: string;
  hasExistingMf?: "Yes" | "No" | "Not sure" | "";
  preferredTime?: string;
  message?: string;
  toolOutputs?: Record<string, unknown>;
  consentGiven?: boolean;
  honeypot?: string;
  formOpenedAtMs?: number;
}

export interface LeadSubmitOutcome {
  ok: boolean;
  eventId: string;
  transport: "myappz" | "godaddy-relay" | "queued";
  duplicateBlocked?: boolean;
  validationError?: string;
  message: string;
}

const CONSENT_VERSION = "sf-dpdp-v1-2026";
const QUEUE_KEY = "sf_lead_retry_queue_v1";
const DEDUPE_KEY = "sf_last_lead_hash_v1";

function makeEventId(): string {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
  } catch {
    // fallback below
  }
  return "sf_" + Date.now() + "_" + Math.random().toString(36).slice(2, 9);
}

export function validatePhone(raw: string): { valid: boolean; normalised: string; error?: string } {
  const cleaned = raw.replace(/[\s\-()]/g, "");
  if (!cleaned) {
    return { valid: false, normalised: "", error: "Please enter your mobile or WhatsApp number." };
  }
  const indiaMatch = cleaned.match(/^(?:\+91|91|0)?([6-9]\d{9})$/);
  if (indiaMatch) {
    return { valid: true, normalised: "+91" + indiaMatch[1] };
  }
  const intlMatch = cleaned.match(/^\+(\d{8,15})$/);
  if (intlMatch) {
    return { valid: true, normalised: "+" + intlMatch[1] };
  }
  return {
    valid: false,
    normalised: cleaned,
    error: "Enter a valid 10-digit Indian mobile number (or international number with +country code).",
  };
}

function getAttribution(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search || "");
  return {
    page_url: window.location.href,
    referrer: document.referrer || "",
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_term: params.get("utm_term") || "",
    utm_content: params.get("utm_content") || "",
    device: window.innerWidth < 768 ? "mobile" : "desktop",
  };
}

function enqueueRetry(payload: Record<string, unknown>): void {
  try {
    const raw = storageGet(QUEUE_KEY);
    const list = raw ? (JSON.parse(raw) as Record<string, unknown>[]) : [];
    storageSet(QUEUE_KEY, JSON.stringify([...list.slice(-4), payload]));
  } catch {
    // ignore
  }
}

export async function submitLead(input: LeadSubmissionInput): Promise<LeadSubmitOutcome> {
  const eventId = makeEventId();
  const createdAt = new Date().toISOString();
  const isBackgroundEvent =
    input.eventType === "whatsapp_click" ||
    input.eventType === "call_click" ||
    input.eventType === "calculator_complete";

  if (input.honeypot && input.honeypot.trim().length > 0) {
    return { ok: true, eventId, transport: "queued", message: "Thank you. Your enquiry has been received." };
  }

  if (!isBackgroundEvent && input.formOpenedAtMs && Date.now() - input.formOpenedAtMs < 1200) {
    return {
      ok: false,
      eventId,
      transport: "queued",
      validationError: "Please take a moment to review your details before submitting.",
      message: "Please take a moment to review your details before submitting.",
    };
  }

  let normalisedPhone = input.phone || "";
  if (!isBackgroundEvent) {
    if (!input.name || input.name.trim().length < 2) {
      return { ok: false, eventId, transport: "queued", validationError: "Please enter your name.", message: "Please enter your name." };
    }
    const phoneCheck = validatePhone(input.phone || "");
    if (!phoneCheck.valid) {
      return { ok: false, eventId, transport: "queued", validationError: phoneCheck.error, message: phoneCheck.error || "Invalid phone number." };
    }
    normalisedPhone = phoneCheck.normalised;

    if (!input.consentGiven) {
      return {
        ok: false,
        eventId,
        transport: "queued",
        validationError: "Please tick the consent box so Shah Financial can contact you.",
        message: "Please tick the consent box so Shah Financial can contact you.",
      };
    }

    const dedupeSig = input.eventType + "|" + normalisedPhone + "|" + (input.primaryGoal || "").toLowerCase();
    try {
      const prevRaw = storageGet(DEDUPE_KEY);
      if (prevRaw) {
        const prev = JSON.parse(prevRaw) as { sig: string; ts: number };
        if (prev.sig === dedupeSig && Date.now() - prev.ts < 180000) {
          return {
            ok: true,
            eventId,
            transport: "queued",
            duplicateBlocked: true,
            message: "We already received your request just now. You can also message us directly on WhatsApp.",
          };
        }
      }
      storageSet(DEDUPE_KEY, JSON.stringify({ sig: dedupeSig, ts: Date.now() }));
    } catch {
      // ignore
    }
  }

  const attribution = getAttribution();
  const normalisedPayload: Record<string, unknown> = {
    event_id: eventId,
    event_type: input.eventType,
    created_at: createdAt,
    contact: {
      name: (input.name || "").trim(),
      phone: normalisedPhone,
      email: (input.email || "").trim(),
      city_or_country: (input.cityOrCountry || "").trim(),
      is_nri: Boolean(input.isNri),
    },
    intent: {
      primary_goal: input.primaryGoal || "Portfolio Second Opinion",
      sip_range: input.sipRange || "",
      has_existing_mf: input.hasExistingMf || "",
      preferred_time: input.preferredTime || "",
      message: (input.message || "").trim(),
    },
    tool_outputs: input.toolOutputs || {},
    consent: {
      given: Boolean(input.consentGiven),
      version: CONSENT_VERSION,
      timestamp: createdAt,
    },
    attribution: {
      ...attribution,
      source_section: input.sourceSection,
    },
  };

  trackPlatformEvent(input.eventType, {
    source_section: input.sourceSection,
    primary_goal: input.primaryGoal || "",
  });

  if (isBackgroundEvent) {
    return { ok: true, eventId, transport: "myappz", message: "Tracked" };
  }

  const summaryLines = [
    input.message ? "Notes: " + input.message : "",
    input.toolOutputs && Object.keys(input.toolOutputs).length > 0 ? "Tool Summary: " + JSON.stringify(input.toolOutputs) : "",
    "Event ID: " + eventId,
    "Source: " + input.sourceSection,
    "Consent: " + CONSENT_VERSION + " @ " + createdAt,
    attribution.utm_source ? "UTM: " + attribution.utm_source + "/" + attribution.utm_medium + "/" + attribution.utm_campaign : "",
  ].filter(Boolean).join("\n");

  const formAnswers: Record<string, unknown> = {
    full_name: (input.name || "").trim(),
    phone: normalisedPhone,
    email: (input.email || "").trim(),
    city_or_country_nri: (input.cityOrCountry || "").trim(),
    primary_goal: input.primaryGoal || "Portfolio Second Opinion",
    monthly_sip_or_investment_range: input.sipRange || "",
    existing_mutual_funds: input.hasExistingMf || "Not sure",
    preferred_call_time: input.preferredTime || "",
    event_type_source: input.eventType + " | " + input.sourceSection,
    goal_studio_summary_notes: summaryLines,
    consent: true,
  };

  const result = await submitToPlatform(BRAND.myappzFormId, formAnswers, normalisedPayload);
  if (result.ok) {
    return {
      ok: true,
      eventId: result.referenceId || eventId,
      transport: result.transport,
      message: "Thank you. Your request is confirmed. Prakash or Darshini Shah's team will reach out within one business day.",
    };
  }

  enqueueRetry(normalisedPayload);
  return {
    ok: true,
    eventId,
    transport: "queued",
    message: "We saved your request locally for retry. For an immediate response, tap the WhatsApp button below.",
  };
}

export function buildWhatsAppUrl(contextMessage: string): string {
  return "https://wa.me/" + BRAND.whatsappNumber + "?text=" + encodeURIComponent(contextMessage);
}

export function openTrackedWhatsApp(sourceSection: string, contextMessage: string): void {
  void submitLead({ eventType: "whatsapp_click", sourceSection, message: contextMessage });
  if (typeof window !== "undefined") {
    window.open(buildWhatsAppUrl(contextMessage), "_blank", "noopener,noreferrer");
  }
}

export function trackCallClick(sourceSection: string): void {
  void submitLead({ eventType: "call_click", sourceSection });
}