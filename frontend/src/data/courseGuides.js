/**
 * Optional per-lesson PDF guide URLs (Cloudinary or CDN).
 * Shape: { [courseSlug]: { "t01-v01": "https://…pdf", … } }
 * Add URLs here as guides are uploaded; the learning UI shows “Video PDF Guide”
 * when present, otherwise “PDF guide coming soon”.
 */
export const COURSE_GUIDE_PDF_OVERRIDES = {};

export function guidePdfForLesson(slug, videoKey) {
  return String(COURSE_GUIDE_PDF_OVERRIDES[slug]?.[videoKey] || "").trim();
}
