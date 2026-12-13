function clean(value, max = 180) {
  return String(value || "")
    .trim()
    .slice(0, max);
}

export function normalizeAttribution(raw = {}) {
  const attr = raw && typeof raw === "object" ? raw : {};
  return {
    sessionId: clean(attr.sessionId, 80),
    visitorId: clean(attr.visitorId, 80),
    fbclid: clean(attr.fbclid, 220),
    gclid: clean(attr.gclid, 220),
    utmSource: clean(attr.utm_source || attr.utmSource, 80).toLowerCase(),
    utmMedium: clean(attr.utm_medium || attr.utmMedium, 80).toLowerCase(),
    utmCampaign: clean(attr.utm_campaign || attr.utmCampaign, 120),
    utmContent: clean(attr.utm_content || attr.utmContent, 120),
    utmTerm: clean(attr.utm_term || attr.utmTerm, 120),
    landingPath: clean(attr.landingPath, 300),
    referrer: clean(attr.referrer, 300),
    trafficSource: clean(attr.trafficSource, 160) || "direct",
  };
}

export function trafficSourceFromAttr(attr) {
  if (attr.trafficSource && attr.trafficSource !== "direct") return attr.trafficSource;
  if (attr.fbclid) return attr.utmSource ? `meta:${attr.utmSource}` : "meta:fbclid";
  if (attr.gclid) return attr.utmSource ? `google:${attr.utmSource}` : "google:gclid";
  if (attr.utmSource) {
    return [attr.utmSource, attr.utmMedium, attr.utmCampaign].filter(Boolean).join(" / ");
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
