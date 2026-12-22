export interface PlatformSubmitResult {
  ok: boolean;
  transport: "myappz" | "godaddy-relay" | "queued";
  referenceId?: string;
  error?: string;
}

const RELAY_ENDPOINT = "./lead.php";

export async function submitToPlatform(
  _formId: string,
  _formAnswers: Record<string, unknown>,
  normalisedPayload: Record<string, unknown>
): Promise<PlatformSubmitResult> {
  try {
    const res = await fetch(RELAY_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(normalisedPayload),
    });
    if (!res.ok) {
      return { ok: false, transport: "godaddy-relay", error: "HTTP " + res.status };
    }
    const json = await res.json().catch(() => ({}));
    return {
      ok: true,
      transport: "godaddy-relay",
      referenceId: (json && (json.event_id || json.id)) || String(normalisedPayload.event_id || ""),
    };
  } catch (err) {
    return {
      ok: false,
      transport: "godaddy-relay",
      error: err instanceof Error ? err.message : "Network error",
    };
  }
}

export function storageGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function storageSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // ignore storage errors
  }
}

export function trackPlatformEvent(_event: string, _props?: Record<string, unknown>): void {
  // Hook analytics or GTM here on static deployment
}