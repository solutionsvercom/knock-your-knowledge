import {
  GA4_MEASUREMENT_ID,
  GTM_CONTAINER_ID,
  isRealGtmId,
} from "@/config/analytics";
import { COURSE_SLUGS, BUNDLE_SLUGS, INTERNSHIP_SLUGS } from "@/config/publicPaths";
import {
  captureAttribution,
  getAttribution,
  getSessionId,
  getVisitorId,
  trafficSourceLabel,
} from "@/lib/attribution";
import {
  identifyMetaUser,
  initMetaPixel,
  trackMetaEvent,
  trackMetaPageView,
} from "@/lib/metaPixel";
import { apiUrl } from "@/config/api";

let analyticsReady = false;
let lastGaPath = "";
let currentUser = null;

function ensureDataLayer() {
  if (typeof window === "undefined") return [];
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

export function pushDataLayer(payload) {
  if (!payload || typeof payload !== "object") return;
  ensureDataLayer().push(payload);
}

function injectGtm(containerId) {
  if (typeof document === "undefined" || !isRealGtmId(containerId)) return;
  if (document.querySelector(`script[src*="googletagmanager.com/gtm.js?id=${containerId}"]`)) {
    return;
  }

  ensureDataLayer().push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(containerId)}`;
  document.head.appendChild(script);

  if (!document.getElementById("gtm-noscript")) {
    const noscript = document.createElement("noscript");
    noscript.id = "gtm-noscript";
    noscript.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=${containerId}" height="0" width="0" style="display:none;visibility:hidden" title="Google Tag Manager"></iframe>`;
    document.body.insertBefore(noscript, document.body.firstChild);
  }
}

export function initAnalytics() {
  if (typeof window === "undefined" || analyticsReady) return;
  analyticsReady = true;
  ensureDataLayer();
  captureAttribution();
  injectGtm(GTM_CONTAINER_ID);
  initMetaPixel();
}

export function identifyAnalyticsUser(user) {
  currentUser = user || null;
  if (!user) return;
  pushDataLayer({
    event: "user_identified",
    user_id: user.id || user._id || undefined,
    logged_in: true,
  });
  identifyMetaUser(user);
}

function cartPayload(items = []) {
  const list = Array.isArray(items) ? items : [];
  return {
    currency: "INR",
    value: list.reduce((sum, item) => sum + (Number(item.price) || 0), 0),
    items: list.map((item) => ({
      item_id: item.id,
      item_name: item.title,
      item_category: item.type,
      price: Number(item.price) || 0,
      quantity: 1,
    })),
    content_ids: list.map((item) => item.id),
    content_type: "product",
    num_items: list.length,
  };
}

export function classifyPath(pathname) {
  const path = String(pathname || "/").split("?")[0].replace(/\/+$/, "") || "/";
  if (path === "/Courses") return { pageType: "course_list", itemType: "course", itemId: "" };
  const courseVideos = path.match(/^\/Blog\/([^/]+)\/videos$/i);
  if (courseVideos && COURSE_SLUGS.includes(courseVideos[1])) {
    return { pageType: "course_videos", itemType: "course", itemId: courseVideos[1] };
  }
  const course = path.match(/^\/Blog\/([^/]+)$/i);
  if (course && COURSE_SLUGS.includes(course[1])) {
    return { pageType: "course", itemType: "course", itemId: course[1] };
  }
  if (path === "/Bundles") return { pageType: "bundle_list", itemType: "bundle", itemId: "" };
  const bundle = path.match(/^\/Bundles\/([^/]+)$/i);
  if (bundle && BUNDLE_SLUGS.includes(bundle[1])) {
    return { pageType: "bundle", itemType: "bundle", itemId: bundle[1] };
  }
  if (path === "/Internships") return { pageType: "internship_list", itemType: "internship", itemId: "" };
  const internship = path.match(/^\/Internships\/([^/]+)$/i);
  if (internship && INTERNSHIP_SLUGS.includes(internship[1])) {
    return { pageType: "internship", itemType: "internship", itemId: internship[1] };
  }
  return { pageType: "page", itemType: "", itemId: "" };
}

function sendCrmEvent(payload) {
  if (typeof window === "undefined") return;
  const path = payload.path || `${window.location.pathname}${window.location.search || ""}`;
  if (String(path).startsWith("/admin")) return;

  const attribution = getAttribution();
  const body = {
    sessionId: getSessionId(),
    visitorId: getVisitorId(),
    event: payload.event,
    path,
    title: payload.title || document.title || "",
    pageType: payload.pageType || "",
    itemType: payload.itemType || "",
    itemId: payload.itemId || "",
    itemTitle: payload.itemTitle || "",
    value: Number(payload.value) || 0,
    currency: "INR",
    orderId: payload.orderId || "",
    trafficSource: trafficSourceLabel(attribution),
    attribution,
    userEmail: currentUser?.email || payload.userEmail || "",
    userName: currentUser?.full_name || currentUser?.name || payload.userName || "",
  };

  try {
    fetch(apiUrl("/tracking/events"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* tracking must never break the site */
  }
}

export function trackPageView({ path, title } = {}) {
  if (typeof window === "undefined") return;
  initAnalytics();
  captureAttribution();

  const pagePath = path || `${window.location.pathname}${window.location.search || ""}`;
  const pageTitle = title || document.title || "";
  const pageLocation = window.location.href;
  const classified = classifyPath(pagePath);

  pushDataLayer({
    event: "page_view",
    page_path: pagePath,
    page_title: pageTitle,
    page_location: pageLocation,
    page_type: classified.pageType,
    item_type: classified.itemType,
    item_id: classified.itemId,
  });

  sendCrmEvent({
    event: "page_view",
    path: pagePath,
    title: pageTitle,
    pageType: classified.pageType,
    itemType: classified.itemType,
    itemId: classified.itemId,
  });

  if (typeof window.gtag === "function" && lastGaPath && lastGaPath !== pagePath) {
    window.gtag("event", "page_view", {
      page_path: pagePath,
      page_title: pageTitle,
      page_location: pageLocation,
      send_to: GA4_MEASUREMENT_ID,
    });
  }
  lastGaPath = pagePath;

  trackMetaPageView();

  if (classified.itemType && classified.pageType !== "page") {
    trackProductPageView({
      itemType: classified.itemType,
      itemId: classified.itemId,
      title: pageTitle,
      pageType: classified.pageType,
      path: pagePath,
    });
  }
}

export function trackProductPageView({ itemType, itemId, title, pageType, path } = {}) {
  if (!itemType) return;
  const eventName =
    itemType === "bundle"
      ? "bundle_page_view"
      : itemType === "internship"
        ? "internship_page_view"
        : "course_page_view";

  pushDataLayer({
    event: eventName,
    item_type: itemType,
    item_id: itemId || "",
    item_name: title || itemId || itemType,
    page_type: pageType || itemType,
  });

  sendCrmEvent({
    event: eventName,
    path,
    title,
    pageType,
    itemType,
    itemId,
    itemTitle: title || itemId || "",
  });

  trackMetaEvent("ViewContent", {
    content_ids: itemId ? [itemId] : [],
    content_name: title || itemId || itemType,
    content_type: "product",
    content_category: itemType,
  });
}

export function trackCoursePageView({ slug, title, videos = false } = {}) {
  trackProductPageView({
    itemType: "course",
    itemId: slug,
    title,
    pageType: videos ? "course_videos" : "course",
  });
}

export function trackAddToCart(item) {
  if (!item?.id) return;
  const payload = cartPayload([item]);
  pushDataLayer({
    event: "add_to_cart",
    ...payload,
    item_id: item.id,
    item_name: item.title,
    item_category: item.type,
    item_type: item.type,
  });
  sendCrmEvent({
    event: "add_to_cart",
    itemType: item.type,
    itemId: item.id,
    itemTitle: item.title,
    value: Number(item.price) || 0,
  });
  trackMetaEvent("AddToCart", {
    content_ids: [item.id],
    content_name: item.title,
    content_type: "product",
    content_category: item.type,
    value: Number(item.price) || 0,
    currency: "INR",
  });
}

export function trackInitiateCheckout(items = [], value) {
  const payload = cartPayload(items);
  if (typeof value === "number") payload.value = value;
  const itemTypes = [...new Set((items || []).map((item) => item.type).filter(Boolean))];
  pushDataLayer({
    event: "begin_checkout",
    ...payload,
    item_types: itemTypes,
  });
  sendCrmEvent({
    event: "begin_checkout",
    itemType: itemTypes.join(",") || "",
    itemTitle: (items || []).map((item) => item.title).filter(Boolean).join(", "),
    value: payload.value,
  });
  trackMetaEvent("InitiateCheckout", {
    content_ids: payload.content_ids,
    contents: payload.items.map((item) => ({ id: item.item_id, quantity: 1, item_price: item.price })),
    num_items: payload.num_items,
    value: payload.value,
    currency: "INR",
  });
}

export function trackPurchase({ items = [], value, orderId } = {}) {
  const payload = cartPayload(items);
  if (typeof value === "number") payload.value = value;
  pushDataLayer({
    event: "purchase",
    transaction_id: orderId || undefined,
    ...payload,
  });
  for (const item of items || []) {
    sendCrmEvent({
      event: "purchase",
      itemType: item.type,
      itemId: item.id,
      itemTitle: item.title,
      value: Number(item.price) || 0,
      orderId,
    });
  }
  if (!items?.length) {
    sendCrmEvent({ event: "purchase", value: payload.value, orderId });
  }
  trackMetaEvent("Purchase", {
    content_ids: payload.content_ids,
    value: payload.value,
    currency: "INR",
    order_id: orderId || undefined,
  });
}

export function trackSignUp({ email, fullName } = {}) {
  pushDataLayer({
    event: "sign_up",
    method: "email",
  });
  sendCrmEvent({
    event: "sign_up",
    userEmail: email,
    userName: fullName,
  });
  trackMetaEvent(
    "CompleteRegistration",
    { status: true, content_name: "learner_account" },
    { email, full_name: fullName }
  );
}

export function trackLead({ name, email, phone, internshipInterest, source } = {}) {
  pushDataLayer({
    event: "generate_lead",
    lead_source: source || "contact_form",
    internship_interest: internshipInterest || "",
  });
  sendCrmEvent({
    event: "generate_lead",
    itemType: "internship",
    itemTitle: internshipInterest || "",
    userEmail: email,
    userName: name,
  });
  trackMetaEvent(
    "Lead",
    {
      content_name: internshipInterest || "internship_enquiry",
      content_category: source || "contact_form",
    },
    { email, phone, full_name: name }
  );
}

export function checkoutAttributionPayload() {
  const attribution = getAttribution();
  return {
    sessionId: getSessionId(),
    visitorId: getVisitorId(),
    trafficSource: trafficSourceLabel(attribution),
    ...attribution,
  };
}
