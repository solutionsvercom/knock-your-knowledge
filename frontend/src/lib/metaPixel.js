import { META_PIXEL_ID, isRealMetaPixelId } from "@/config/analytics";

let initialized = false;

function fbqSafe(...args) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  window.fbq(...args);
}

function normalizeEmail(email) {
  return String(email || "")
    .trim()
    .toLowerCase();
}

function normalizePhone(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

function splitName(fullName) {
  const parts = String(fullName || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  return {
    fn: parts[0] || "",
    ln: parts.slice(1).join(" "),
  };
}

export function initMetaPixel() {
  if (typeof window === "undefined" || initialized || !isRealMetaPixelId()) return;
  initialized = true;

  if (typeof window.fbq !== "function") {
    /* Meta Pixel base code */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  }

  window.fbq("init", META_PIXEL_ID);
}

export function identifyMetaUser(user) {
  if (!isRealMetaPixelId() || !user) return;
  initMetaPixel();
  const { fn, ln } = splitName(user.full_name || user.name);
  const advanced = {};
  const email = normalizeEmail(user.email);
  const phone = normalizePhone(user.phone);
  if (email) advanced.em = email;
  if (phone) advanced.ph = phone;
  if (fn) advanced.fn = fn.toLowerCase();
  if (ln) advanced.ln = ln.toLowerCase();
  if (user.id || user._id) advanced.external_id = String(user.id || user._id);
  window.fbq("init", META_PIXEL_ID, advanced);
}

export function trackMetaPageView() {
  if (!isRealMetaPixelId()) return;
  initMetaPixel();
  fbqSafe("track", "PageView");
}

export function trackMetaEvent(eventName, params = {}, userData = null) {
  if (!isRealMetaPixelId()) return;
  initMetaPixel();
  if (userData) identifyMetaUser(userData);
  fbqSafe("track", eventName, params);
}
