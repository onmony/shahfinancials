import { BRAND } from "./data";
import {
  readStoredValue,
  submitToPlatform,
  trackPlatformEvent,
  writeStoredValue,
} from "./platform-bridge";

export interface LeadSubmissionInput {
  eventType: "second_opinion_form" | "whatsapp_click" | "call_click" | "chat_callback";
  sourceSection: string;
  name?: string;
  phone?: string;
  email?: string;
  cityOrCountry?: string;
  primaryGoal?: string;
  sipRange?: string;
  hasExistingMf?: string;
  preferredTime?: string;
  message?: string;
  plannerSummary?: string;
  consent?: boolean;
}

export interface LeadSubmissionResult {
  ok: boolean;
  eventId: string;
  transport: "myappz" | "godaddy-relay" | "webhook" | "local" | "queued";
  message: string;
}

const CONSENT_VERSION = "sf-dpdp-v1-2026";
const RETRY_QUEUE_KEY = "sf_lead_retry_queue_v1";

function readAttribution(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const params = new URLSearchParams(window.location.search);
    return {
      utm_source: params.get("utm_source") || "",
      utm_medium: params.get("utm_medium") || "",
      utm_campaign: params.get("utm_campaign") || "",
      page_url: window.location.href,
    };
  } catch {
    return {};
  }
}

function normalisePhone(raw?: string): string {
  if (!raw) return "";
  return raw.replace(/[^\d+]/g, "");
}

function enqueueRetry(payload: Record<string, unknown>): void {
  try {
    const prevRaw = readStoredValue(RETRY_QUEUE_KEY);
    const list = prevRaw ? (JSON.parse(prevRaw) as Record<string, unknown>[]) : [];
    list.push({ ...payload, queuedAt: new Date().toISOString() });
    writeStoredValue(RETRY_QUEUE_KEY, JSON.stringify(list.slice(-10)));
  } catch {
    // Ignore
  }
}

export async function submitLead(input: LeadSubmissionInput): Promise<LeadSubmissionResult> {
  const eventId = "sf_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
  const createdAt = new Date().toISOString();
  const attribution = readAttribution();
  const normalisedPhone = normalisePhone(input.phone);

  trackPlatformEvent(input.eventType, {
    source_section: input.sourceSection,
    primary_goal: input.primaryGoal || "",
  });

  if (input.eventType === "whatsapp_click" || input.eventType === "call_click") {
    return {
      ok: true,
      eventId,
      transport: "local",
      message: "Tracked",
    };
  }

  const summaryLines = [
    input.plannerSummary ? "Calculator / Goal Summary: " + input.plannerSummary : "",
    input.message ? "Notes: " + input.message : "",
    attribution.utm_source
      ? "UTM: " + attribution.utm_source + "/" + attribution.utm_medium + "/" + attribution.utm_campaign
      : "",
  ]
    .filter(Boolean)
    .join("\n");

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

  const normalisedPayload = {
    ...formAnswers,
    event_id: eventId,
    event_type: input.eventType,
    created_at: createdAt,
    myappz_form_id: BRAND.myappzFormId,
    contact: {
      name: (input.name || "").trim(),
      phone: normalisedPhone,
      email: (input.email || "").trim(),
      city_or_country: (input.cityOrCountry || "").trim(),
    },
    intent: {
      primary_goal: input.primaryGoal || "Portfolio Second Opinion",
      sip_range: input.sipRange || "",
      has_existing_mf: input.hasExistingMf || "",
      preferred_time: input.preferredTime || "",
      message: (input.message || "").trim(),
    },
    tool_outputs: {
      planner_summary: input.plannerSummary || "",
    },
    consent: {
      given: Boolean(input.consent),
      version: CONSENT_VERSION,
      timestamp: createdAt,
    },
    attribution: {
      ...attribution,
      source_section: input.sourceSection,
    },
  };

  const result = await submitToPlatform(BRAND.myappzFormId, formAnswers, normalisedPayload);
  if (result.ok) {
    return {
      ok: true,
      eventId: result.referenceId || eventId,
      transport: result.transport,
      message:
        "Thank you. Your request is confirmed. Prakash or Darshini Shah's team will reach out within one business day.",
    };
  }

  enqueueRetry(normalisedPayload);
  return {
    ok: true,
    eventId,
    transport: "queued",
    message:
      "We saved your request locally for retry. For an immediate response, tap the WhatsApp button below.",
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
