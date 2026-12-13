import { Router } from "express";
import { TrackingEvent } from "../models/TrackingEvent.js";
import { VisitorSession } from "../models/VisitorSession.js";
import { normalizeAttribution, trafficSourceFromAttr } from "../utils/attribution.js";

const router = Router();
const hits = new Map();

function clientIp(req) {
  return String(req.headers["x-forwarded-for"] || req.ip || "unknown")
    .split(",")[0]
    .trim();
}

function allow(ip) {
  const now = Date.now();
  const row = hits.get(ip) || { count: 0, start: now };
  if (now - row.start > 60_000) {
    row.count = 0;
    row.start = now;
  }
  row.count += 1;
  hits.set(ip, row);
  return row.count <= 120;
}

function clean(value, max = 180) {
  return String(value || "")
    .trim()
    .slice(0, max);
}

/** POST /api/tracking/events — public visitor/conversion ingest for the admin CRM. */
router.post("/events", async (req, res) => {
  try {
    if (!allow(clientIp(req))) {
      return res.status(429).json({ message: "Too many tracking events." });
    }

    const sessionId = clean(req.body?.sessionId, 80);
    const visitorId = clean(req.body?.visitorId, 80);
    const event = clean(req.body?.event, 60);
    if (!sessionId || !visitorId || !event) {
      return res.status(400).json({ message: "sessionId, visitorId, and event are required." });
    }

    const attr = normalizeAttribution({
      ...(req.body?.attribution || {}),
      sessionId,
      visitorId,
      trafficSource: req.body?.trafficSource,
    });
    attr.trafficSource = trafficSourceFromAttr(attr);

    const path = clean(req.body?.path, 300);
    const payload = {
      sessionId,
      visitorId,
      event,
      path,
      title: clean(req.body?.title, 180),
      pageType: clean(req.body?.pageType, 40),
      itemType: clean(req.body?.itemType, 40),
      itemId: clean(req.body?.itemId, 120),
      itemTitle: clean(req.body?.itemTitle, 180),
      value: Number(req.body?.value) || 0,
      currency: clean(req.body?.currency, 8) || "INR",
      orderId: clean(req.body?.orderId, 80),
      fbclid: attr.fbclid,
      gclid: attr.gclid,
      utmSource: attr.utmSource,
      utmMedium: attr.utmMedium,
      utmCampaign: attr.utmCampaign,
      utmContent: attr.utmContent,
      utmTerm: attr.utmTerm,
      referrer: attr.referrer,
      trafficSource: attr.trafficSource,
      userEmail: clean(req.body?.userEmail, 120).toLowerCase(),
      userName: clean(req.body?.userName, 120),
    };

    await TrackingEvent.create(payload);

    const session = await VisitorSession.findOne({ sessionId });
    const nextPaths = session?.paths ? [...session.paths] : [];
    if (path && nextPaths[nextPaths.length - 1] !== path) {
      nextPaths.push(path);
    }

    await VisitorSession.findOneAndUpdate(
      { sessionId },
      {
        $set: {
          visitorId,
          lastPath: path || session?.lastPath || "",
          lastEvent: event,
          fbclid: attr.fbclid || session?.fbclid || "",
          gclid: attr.gclid || session?.gclid || "",
          utmSource: attr.utmSource || session?.utmSource || "",
          utmMedium: attr.utmMedium || session?.utmMedium || "",
          utmCampaign: attr.utmCampaign || session?.utmCampaign || "",
          utmContent: attr.utmContent || session?.utmContent || "",
          utmTerm: attr.utmTerm || session?.utmTerm || "",
          referrer: attr.referrer || session?.referrer || "",
          trafficSource: attr.trafficSource || session?.trafficSource || "direct",
          userEmail: payload.userEmail || session?.userEmail || "",
          userName: payload.userName || session?.userName || "",
          paths: nextPaths.slice(-40),
        },
        $setOnInsert: {
          landingPath: attr.landingPath || path,
        },
        $inc: { pageCount: event === "page_view" ? 1 : 0 },
      },
      { upsert: true, new: true }
    );

    return res.status(201).json({ ok: true });
  } catch (err) {
    console.error("[API] POST /api/tracking/events", err);
    return res.status(500).json({ message: "Could not store tracking event." });
  }
});

export default router;
