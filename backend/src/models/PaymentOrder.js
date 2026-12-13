import mongoose from "mongoose";

const paymentOrderSchema = new mongoose.Schema(
  {
    provider: { type: String, default: "cashfree" },
    /** Merchant order id (also sent to Cashfree as order_id). */
    orderId: { type: String, required: true, unique: true, index: true },
    paymentSessionId: { type: String, default: null },
    paymentId: { type: String, default: null },
    amountInr: { type: Number, required: true },
    amountPaise: { type: Number, required: true },
    currency: { type: String, default: "INR" },
    status: {
      type: String,
      enum: ["created", "paid", "failed"],
      default: "created",
    },
    coupon: { type: String, default: null },
    items: { type: Array, default: [] },
    customer: {
      name: String,
      email: String,
      contact: String,
    },
    attribution: {
      sessionId: { type: String, default: "" },
      visitorId: { type: String, default: "" },
      fbclid: { type: String, default: "" },
      gclid: { type: String, default: "" },
      utmSource: { type: String, default: "" },
      utmMedium: { type: String, default: "" },
      utmCampaign: { type: String, default: "" },
      utmContent: { type: String, default: "" },
      utmTerm: { type: String, default: "" },
      landingPath: { type: String, default: "" },
      referrer: { type: String, default: "" },
      trafficSource: { type: String, default: "direct" },
    },
    welcomeEmailSent: { type: Boolean, default: false },
    welcomeEmailIncludedPassword: { type: Boolean, default: false },
    /** Cleared after the welcome email is sent. Never returned to the client. */
    pendingWelcomePassword: { type: String, default: null, select: false },
  },
  { timestamps: true }
);

export const PaymentOrder = mongoose.model("PaymentOrder", paymentOrderSchema);
