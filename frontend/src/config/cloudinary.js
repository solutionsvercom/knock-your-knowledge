import { apiUrl } from "@/config/api";

/** Public Cloudinary cloud name (safe to expose). Prefer runtime API, then Vite env. */
export const VITE_CLOUDINARY_CLOUD_NAME = String(
  import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || ""
).trim();

export const CLOUDINARY_COURSES_FOLDER = "kyk/courses";

/**
 * Delivery transforms for course playback: smaller files, faster start.
 * Prefer H.264 MP4 so HTML5 <video> preview/players work reliably in all browsers
 * (f_auto can hand some clients WebM/HEVC that fail in a bare video tag).
 */
export const COURSE_VIDEO_DELIVERY_TRANSFORMS = "q_auto:eco/w_1280,c_limit,vc_h264/f_mp4";

export function cloudinaryVideoUrl(publicId, cloudName = VITE_CLOUDINARY_CLOUD_NAME) {
  const cloud = String(cloudName || "").trim();
  const id = String(publicId || "").replace(/^\/+|\/+$/g, "");
  if (!cloud || !id) return "";
  return `https://res.cloudinary.com/${cloud}/video/upload/${COURSE_VIDEO_DELIVERY_TRANSFORMS}/${id}`;
}

/**
 * Inject (or replace) delivery transforms on an existing Cloudinary video URL.
 * Leaves non-Cloudinary URLs unchanged.
 */
export function optimizeCloudinaryVideoUrl(url) {
  const raw = String(url || "").trim();
  if (!raw) return "";
  const marker = "/video/upload/";
  const idx = raw.indexOf(marker);
  if (idx === -1 || !raw.includes("res.cloudinary.com")) return raw;
  const prefix = raw.slice(0, idx + marker.length);
  const rest = raw.slice(idx + marker.length);
  const versionTail = rest.match(/(v\d+\/.+)$/);
  if (versionTail) {
    return `${prefix}${COURSE_VIDEO_DELIVERY_TRANSFORMS}/${versionTail[1]}`;
  }
  const leaf = rest.split("/").filter(Boolean).pop();
  if (!leaf) return raw;
  return `${prefix}${COURSE_VIDEO_DELIVERY_TRANSFORMS}/${leaf}`;
}

export async function fetchCloudinaryStatus() {
  try {
    const res = await fetch(apiUrl("/cloudinary/status"));
    const data = await res.json().catch(() => ({}));
    return {
      ready: Boolean(data?.ready && data?.cloudName),
      cloudName: String(data?.cloudName || VITE_CLOUDINARY_CLOUD_NAME || "").trim(),
    };
  } catch {
    return {
      ready: Boolean(VITE_CLOUDINARY_CLOUD_NAME),
      cloudName: VITE_CLOUDINARY_CLOUD_NAME,
    };
  }
}

export async function uploadCourseVideoToCloudinary({ file, publicId, folder, sign }) {
  if (!file) throw new Error("Choose a video file first.");
  const payload = sign;
  if (!payload?.cloudName || !payload?.signature || !payload?.apiKey) {
    throw new Error("Cloudinary is not configured on the server.");
  }
  const body = new FormData();
  body.append("file", file);
  body.append("api_key", payload.apiKey);
  body.append("timestamp", String(payload.timestamp));
  body.append("signature", payload.signature);
  if (payload.folder) body.append("folder", payload.folder);
  if (payload.publicId) body.append("public_id", payload.publicId);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${payload.cloudName}/video/upload`, {
    method: "POST",
    body,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error?.message || "Cloudinary upload failed.");
  }
  return {
    url: data.secure_url || data.url || "",
    publicId: data.public_id || publicId || "",
    folder: folder || payload.folder || "",
  };
}
