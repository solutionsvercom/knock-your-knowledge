const VISITOR_KEY = "kyk_vid";
const SESSION_KEY = "kyk_sid";
const FIRST_TOUCH_KEY = "kyk_attr_first";
const LAST_TOUCH_KEY = "kyk_attr_last";

function uid(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

function readJson(storage, key) {
  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeJson(storage, key, value) {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota / private mode */
  }
}

function readId(storage, key, prefix) {
  try {
    const existing = storage.getItem(key);
    if (existing) return existing;
    const next = uid(prefix);
    storage.setItem(key, next);
    return next;
  } catch {
    return uid(prefix);
  }
}

function clean(value, max = 180) {
  return String(value || "")
    .trim()
    .slice(0, max);
}

export function getVisitorId() {
  if (typeof window === "undefined") return "";
  return readId(window.localStorage, VISITOR_KEY, "v");
}

export function getSessionId() {
  if (typeof window === "undefined") return "";
  return readId(window.sessionStorage, SESSION_KEY, "s");
}

export function captureAttribution() {
  if (typeof window === "undefined") {
    return emptyAttribution();
  }

  const params = new URLSearchParams(window.location.search || "");
  const incoming = {
    fbclid: clean(params.get("fbclid"), 220),
    gclid: clean(params.get("gclid"), 220),
    utm_source: clean(params.get("utm_source"), 80).toLowerCase(),
    utm_medium: clean(params.get("utm_medium"), 80).toLowerCase(),
    utm_campaign: clean(params.get("utm_campaign"), 120),
    utm_content: clean(params.get("utm_content"), 120),
    utm_term: clean(params.get("utm_term"), 120),
    landingPath: clean(`${window.location.pathname}${window.location.search || ""}`, 300),
    referrer: clean(document.referrer, 300),
    capturedAt: new Date().toISOString(),
  };

  const hasCampaign = Boolean(
    incoming.fbclid ||
      incoming.gclid ||
      incoming.utm_source ||
      incoming.utm_medium ||
      incoming.utm_campaign
  );

  const first = readJson(window.localStorage, FIRST_TOUCH_KEY);
  if (!first) {
    writeJson(window.localStorage, FIRST_TOUCH_KEY, incoming);
  }

  const last = readJson(window.sessionStorage, LAST_TOUCH_KEY);
  if (hasCampaign || !last) {
    writeJson(window.sessionStorage, LAST_TOUCH_KEY, incoming);
  }

  return getAttribution();
}

export function emptyAttribution() {
  return {
    fbclid: "",
    gclid: "",
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_content: "",
    utm_term: "",
    landingPath: "",
    referrer: "",
    capturedAt: "",
  };
}

export function getAttribution() {
  if (typeof window === "undefined") return emptyAttribution();
  const last = readJson(window.sessionStorage, LAST_TOUCH_KEY);
  const first = readJson(window.localStorage, FIRST_TOUCH_KEY);
  return { ...emptyAttribution(), ...(first || {}), ...(last || {}) };
}

export function trafficSourceLabel(attr = getAttribution()) {
  if (attr.fbclid) return attr.utm_source ? `meta:${attr.utm_source}` : "meta:fbclid";
  if (attr.gclid) return attr.utm_source ? `google:${attr.utm_source}` : "google:gclid";
  if (attr.utm_source) {
    return [attr.utm_source, attr.utm_medium, attr.utm_campaign].filter(Boolean).join(" / ");
  }
  if (attr.referrer) {
    try {
      return new URL(attr.referrer).hostname;
    } catch {
      return attr.referrer;
    }
  }
  return "direct";
}
