const ADMIN_KEY = import.meta.env.VITE_ADMIN_API_KEY || "kyk-admin-local";

async function adminFetch(path, options = {}) {
  const res = await fetch(`/api/admin${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "x-admin-key": ADMIN_KEY,
      ...(options.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Admin request failed (${res.status})`);
  }
  return data;
}

export const adminApi = {
  overview: () => adminFetch("/overview"),
  enrollments: () => adminFetch("/enrollments"),
  students: () => adminFetch("/students"),
  payments: () => adminFetch("/payments"),
  sales: {
    list: () => adminFetch("/sales"),
    create: (body) => adminFetch("/sales", { method: "POST", body: JSON.stringify(body) }),
    update: (id, body) =>
      adminFetch(`/sales/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
  },
  coupons: {
    list: () => adminFetch("/coupons"),
    create: (body) => adminFetch("/coupons", { method: "POST", body: JSON.stringify(body) }),
  },
  tickets: {
    list: () => adminFetch("/tickets"),
    create: (body) => adminFetch("/tickets", { method: "POST", body: JSON.stringify(body) }),
    update: (id, body) =>
      adminFetch(`/tickets/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
  },
  leads: () => adminFetch("/leads"),
  tracking: ({ from, to } = {}) => {
    const params = new URLSearchParams();
    if (from) params.set("from", from);
    if (to) params.set("to", to);
    const query = params.toString();
    return adminFetch(`/tracking${query ? `?${query}` : ""}`);
  },
  cloudinarySign: (body) =>
    adminFetch("/cloudinary/sign", { method: "POST", body: JSON.stringify(body || {}) }),
  liveClasses: {
    list: () => adminFetch("/live-classes"),
    upsertTrack: (trackId, body) =>
      adminFetch(`/live-classes/${encodeURIComponent(trackId)}`, {
        method: "PUT",
        body: JSON.stringify(body),
      }),
    remove: (id) => adminFetch(`/live-classes/${id}`, { method: "DELETE" }),
  },
  capstones: {
    list: (status) =>
      adminFetch(`/capstones${status ? `?status=${encodeURIComponent(status)}` : ""}`),
    review: (id, body) =>
      adminFetch(`/capstones/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify(body),
      }),
  },
};
