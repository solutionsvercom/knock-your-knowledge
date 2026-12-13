import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { connectDb } from "./config/db.js";
import { defaultAllowedOrigins } from "./config/site.js";
import { smtpConfigured, smtpUser } from "./utils/mailer.js";
import { cloudinaryCloudName } from "./utils/cloudinary.js";
import contactRouter from "./routes/contact.js";
import authRouter from "./routes/auth.js";
import paymentsRouter from "./routes/payments.js";
import adminRouter from "./routes/admin.js";
import couponsRouter from "./routes/coupons.js";
import ticketsRouter from "./routes/tickets.js";
import liveClassesRouter from "./routes/liveClasses.js";
import notificationsRouter from "./routes/notifications.js";
import cloudinaryRouter from "./routes/cloudinary.js";
import learningRouter from "./routes/learning.js";
import trackingRouter from "./routes/tracking.js";
import mongoose from "mongoose";
import {
  applyInitialHtmlSeo,
  documentLinkHeader,
  frontendRedirect,
  statusForFrontendPath,
  videoParentPath,
} from "../../frontend/src/config/publicPaths.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const backendRoot = path.resolve(__dirname, "..");
const repoRoot = path.resolve(backendRoot, "..");

dotenv.config({ path: path.join(backendRoot, ".env") });
dotenv.config({ path: path.join(repoRoot, ".env") });
dotenv.config({ path: path.join(process.cwd(), ".env") });

export const app = express();

function resolvePublicDir() {
  const candidates = [
    path.join(repoRoot, "public"),
    path.join(process.cwd(), "public"),
    path.join(backendRoot, "public"),
    path.join(backendRoot, "public/dist"),
    path.join(process.cwd(), "backend/public/dist"),
    path.join(process.cwd(), "public/dist"),
    path.join(process.cwd(), "dist"),
  ];
  return (
    candidates.find((dir) => fs.existsSync(path.join(dir, "index.html"))) ||
    path.join(repoRoot, "public")
  );
}

const publicDir = resolvePublicDir();

app.set("trust proxy", 1);

const allowedOrigins = String(
  process.env.FRONTEND_URL || defaultAllowedOrigins().join(",")
)
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, cb) {
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      return cb(null, false);
    },
  })
);
app.use(express.json({ limit: "100kb" }));

function healthPayload() {
  const dbState = mongoose.connection.readyState;
  const db =
    dbState === 1 ? "connected" : dbState === 2 ? "connecting" : "disconnected";
  return {
    ok: true,
    db,
    service: "kyk-api",
    publicDir,
    mail: smtpConfigured() ? `configured:${smtpUser()}` : "missing_smtp_pass",
    cloudinary: cloudinaryCloudName() ? `configured:${cloudinaryCloudName()}` : "missing_cloud_name",
  };
}

app.get("/health", (_req, res) => {
  res.json(healthPayload());
});

app.get("/api/health", (_req, res) => {
  res.json(healthPayload());
});

app.use("/api/contact", contactRouter);
app.use("/api/auth", authRouter);
app.use("/api/payments", paymentsRouter);
app.use("/api/coupons", couponsRouter);
app.use("/api/tickets", ticketsRouter);
app.use("/api/live-classes", liveClassesRouter);
app.use("/api/notifications", notificationsRouter);
app.use("/api/admin", adminRouter);
app.use("/api/cloudinary", cloudinaryRouter);
app.use("/api/learning", learningRouter);
app.use("/api/tracking", trackingRouter);

app.use((req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  if (req.path.startsWith("/api")) return next();
  const query = req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
  if (req.path.length > 1 && req.path.endsWith("/")) {
    return res.redirect(301, `${req.path.replace(/\/+$/, "")}${query}`);
  }
  const dest = frontendRedirect(req.path);
  if (dest != null) {
    return res.redirect(301, `${dest}${query}`);
  }
  next();
});

if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir, { index: false }));
}

app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api")) return next();
  const indexFile = path.join(publicDir, "index.html");
  const videoParent = videoParentPath(req.path);
  if (videoParent) {
    res.set("X-Robots-Tag", "noindex, nofollow");
  }
  const linkHeader = documentLinkHeader(req.path);
  if (linkHeader) {
    res.set("Link", linkHeader);
  }
  if (!fs.existsSync(indexFile)) {
    return res
      .status(200)
      .type("html")
      .send(
        "<!doctype html><html><body><p>Knock Your Knowledge API is running. Frontend is not in public/ yet.</p></body></html>"
      );
  }
  const status = statusForFrontendPath(req.path);
  const html = applyInitialHtmlSeo(fs.readFileSync(indexFile, "utf8"), req.path);
  res.status(status).type("html").send(html);
});

app.use((err, _req, res, _next) => {
  console.error("[API]", err?.message || err);
  res.status(500).json({ message: err?.message || "Server error" });
});

export function connectMongoInBackground() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn(
      "[API] MONGODB_URI is not set; API routes that need the database will fail."
    );
    return;
  }
  connectDb(uri).catch((err) => {
    console.error("[API] MongoDB connection failed:", err.message);
  });
}

export function startServer() {
  const port = process.env.PORT || 3000;
  connectMongoInBackground();
  return app.listen(port, "0.0.0.0", () => {
    console.log(`[API] listening on http://0.0.0.0:${port}`);
    console.log(`[API] serving frontend from ${publicDir}`);
  });
}

const isMain =
  Boolean(process.argv[1]) &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  startServer();
}
