/**
 * Medición de leads: de dónde llega cada contacto y qué canal usa para escribir.
 *
 * - Guarda en sessionStorage los parámetros utm_* (o el referente externo) de la primera
 *   visita de la sesión. No hay cookies ni datos personales y se borra al cerrar la pestaña.
 * - Registra en Plausible los clics en WhatsApp, correo y CV desde cualquier página.
 * - Marca los enlaces de WhatsApp con la campaña, para reconocer el origen al recibir el mensaje.
 * - Registra `form_start` la primera vez que se toca el formulario (embudo: inicio → envío).
 */
import { trackConversionEvent } from "@/utils/analytics";

export interface Attribution {
  source: string;
  medium: string;
  campaign: string;
  content: string;
  landing: string;
}

const STORAGE_KEY = "jt_attribution_v1";
const UTM_FIELDS = ["source", "medium", "campaign", "content"] as const;
const clean = (value: string | null) => (value ?? "").trim().slice(0, 80);

function readStored(): Attribution | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : null;
  } catch {
    return null;
  }
}

function capture(): Attribution | null {
  const stored = readStored();
  const params = new URLSearchParams(window.location.search);
  const fromUrl = {
    source: clean(params.get("utm_source") ?? params.get("ref")),
    medium: clean(params.get("utm_medium")),
    campaign: clean(params.get("utm_campaign")),
    content: clean(params.get("utm_content")),
  };

  // Una URL con parámetros de campaña manda sobre lo guardado.
  if (UTM_FIELDS.some((field) => fromUrl[field])) {
    const next: Attribution = { ...fromUrl, landing: window.location.pathname };
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
    return next;
  }
  if (stored) return stored;

  // Sin campaña: solo se anota un referente externo (buscador, red social…).
  let referrerHost = "";
  try {
    const host = document.referrer ? new URL(document.referrer).hostname : "";
    if (host && host !== window.location.hostname) referrerHost = host.replace(/^www\./, "");
  } catch {}
  if (!referrerHost) return null;

  const next: Attribution = { source: referrerHost, medium: "referral", campaign: "", content: "", landing: window.location.pathname };
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {}
  return next;
}

const attribution = capture();

/** Texto corto para el correo de aviso del formulario: «instagram / social / restauracion-dic». */
export function describeAttribution(): string {
  if (!attribution) return "directo";
  return [attribution.source, attribution.medium, attribution.campaign].filter(Boolean).join(" / ") || "directo";
}

function attributionProps(): Record<string, string> {
  if (!attribution) return {};
  const props: Record<string, string> = {};
  if (attribution.source) props.source = attribution.source;
  if (attribution.campaign) props.campaign = attribution.campaign;
  return props;
}

declare global {
  interface Window {
    jtLeads?: { describe: () => string; props: () => Record<string, string> };
  }
}
window.jtLeads = { describe: describeAttribution, props: attributionProps };

// --- WhatsApp: añade la referencia de campaña al texto prellenado -----------------------
if (attribution?.campaign || attribution?.source) {
  const tag = `(ref: ${attribution.campaign || attribution.source})`;
  document.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]').forEach((link) => {
    try {
      const url = new URL(link.href);
      const text = url.searchParams.get("text") ?? "Hola Jaume";
      if (text.includes("(ref:")) return;
      // encodeURIComponent da %20 (URLSearchParams daría «+», que WhatsApp no siempre lee como espacio).
      link.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(`${text} ${tag}`)}`;
    } catch {}
  });
}

// --- Clics en canales de contacto ---------------------------------------------------------
document.addEventListener("click", (event) => {
  const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!link) return;
  const href = link.getAttribute("href") ?? "";
  const location = window.location.pathname;
  const props = { location, ...attributionProps() };

  if (href.startsWith("https://wa.me/")) trackConversionEvent("whatsapp_click", props);
  else if (href.startsWith("mailto:")) trackConversionEvent("email_click", props);
  else if (/\.pdf($|\?)/i.test(href) && /cv/i.test(href)) trackConversionEvent("cv_download", { ...props, format: "pdf" });
});

// --- Embudo del formulario ------------------------------------------------------------------
let formStarted = false;
document.addEventListener("focusin", (event) => {
  if (formStarted) return;
  const target = event.target as Element | null;
  if (target?.closest?.("#contact-form")) {
    formStarted = true;
    trackConversionEvent("form_start", { location: window.location.pathname, ...attributionProps() });
  }
});
