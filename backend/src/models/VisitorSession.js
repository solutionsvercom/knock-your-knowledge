import mongoose from "mongoose";

const visitorSessionSchema = new mongoose.Schema(
  {
    sessionId: { type: String, required: true, unique: true, index: true },
    visitorId: { type: String, required: true, index: true },
    landingPath: { type: String, default: "" },
    lastPath: { type: String, default: "" },
    pageCount: { type: Number, default: 0 },
    paths: { type: [String], default: [] },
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
    lastEvent: { type: String, default: "" },
  },
  { timestamps: true }
);

visitorSessionSchema.index({ updatedAt: -1 });

export const VisitorSession = mongoose.model("VisitorSession", visitorSessionSchema);
