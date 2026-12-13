import mongoose from "mongoose";

const trackingEventSchema = new mongoose.Schema(
  {
    sessionId: { type: String, required: true, index: true },
    visitorId: { type: String, required: true, index: true },
    event: { type: String, required: true, index: true },
    path: { type: String, default: "" },
    title: { type: String, default: "" },
    pageType: { type: String, default: "" },
    itemType: { type: String, default: "" },
    itemId: { type: String, default: "" },
    itemTitle: { type: String, default: "" },
    value: { type: Number, default: 0 },
    currency: { type: String, default: "INR" },
    orderId: { type: String, default: "" },
    fbclid: { type: String, default: "" },
    gclid: { type: String, default: "" },
    utmSource: { type: String, default: "" },
    utmMedium: { type: String, default: "" },
    utmCampaign: { type: String, default: "" },
    utmContent: { type: String, default: "" },
    utmTerm: { type: String, default: "" },
    referrer: { type: String, default: "" },
    trafficSource: { type: String, default: "direct" },
    userEmail: { type: String, default: "", lowercase: true, trim: true },
    userName: { type: String, default: "" },
  },
  { timestamps: true }
);

trackingEventSchema.index({ createdAt: -1 });

export const TrackingEvent = mongoose.model("TrackingEvent", trackingEventSchema);
