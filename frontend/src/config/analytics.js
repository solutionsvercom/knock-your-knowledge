/**
 * Analytics IDs for Knock Your Knowledge.
 *
 * GTM: replace GTM-XXXXXXX with the container ID from https://tagmanager.google.com
 * You can also set VITE_GTM_CONTAINER_ID in frontend/.env before building.
 *
 * GA4: the live site already uses G-G69EZM4RBE via gtag in index.html.
 * Keep that ID here so GTM can send the same property if you add a GA4 tag later.
 *
 * Meta Pixel: paste the Pixel ID from Meta Events Manager, or set VITE_META_PIXEL_ID.
 */
export const GTM_CONTAINER_ID_PLACEHOLDER = "GTM-XXXXXXX";

export const GTM_CONTAINER_ID = String(
  import.meta.env.VITE_GTM_CONTAINER_ID || GTM_CONTAINER_ID_PLACEHOLDER
).trim();

export const GA4_MEASUREMENT_ID = String(
  import.meta.env.VITE_GA4_MEASUREMENT_ID || "G-G69EZM4RBE"
).trim();

export const META_PIXEL_ID = String(import.meta.env.VITE_META_PIXEL_ID || "").trim();

export function isRealGtmId(id = GTM_CONTAINER_ID) {
  return /^(GTM|GT)-[A-Z0-9]+$/i.test(String(id || "")) && String(id).toUpperCase() !== GTM_CONTAINER_ID_PLACEHOLDER;
}

export function isRealMetaPixelId(id = META_PIXEL_ID) {
  return /^\d{5,20}$/.test(String(id || ""));
}
