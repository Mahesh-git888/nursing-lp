// dataLayer helper. No container is loaded unless NEXT_PUBLIC_GTM_ID is set;
// events pushed before that are simply queued on window.dataLayer.

export const GTM_ID = (process.env.NEXT_PUBLIC_GTM_ID ?? "").trim();
export const GTM_ENABLED = GTM_ID.length > 0;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

if (typeof window !== "undefined") {
  window.dataLayer = window.dataLayer ?? [];
}

export function pushDataLayerEvent(
  eventName: string,
  payload: Record<string, unknown> = {},
) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event: eventName, ...payload });
}
