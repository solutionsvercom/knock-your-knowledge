import { Router } from "express";
import { findUserByToken } from "../utils/ensureStudent.js";
import { signCloudinaryUpload } from "../utils/cloudinary.js";
import { LessonProgress } from "../models/LessonProgress.js";
import {
  CapstoneSubmission,
  CAPSTONE_MAX_BYTES,
  CAPSTONE_PASS_PCT,
} from "../models/CapstoneSubmission.js";
import { CourseCertificate } from "../models/CourseCertificate.js";

const router = Router();
export const QUIZ_PASS_PCT = 80;
const MODULES_PER_COURSE = 5;

function readToken(req) {
  const header = String(req.headers.authorization || "");
  if (header.toLowerCase().startsWith("bearer ")) return header.slice(7).trim();
  return String(req.headers["x-auth-token"] || "").trim();
}

async function requireAuth(req, res, next) {
  const user = await findUserByToken(readToken(req));
  if (!user) return res.status(401).json({ message: "Not authenticated" });
  req.user = user;
  return next();
}

function emailOf(user) {
  return String(user?.email || "").trim().toLowerCase();
}

function nameOf(user) {
  return String(user?.full_name || user?.name || "").trim();
}

function clampScore(n) {
  const v = Number(n);
  if (!Number.isFinite(v)) return null;
  return Math.max(0, Math.min(100, Math.round(v)));
}

function makeCertificateCode(courseId, email) {
  const stamp = Date.now().toString(36).toUpperCase();
  const slug = String(courseId || "COURSE").replace(/[^a-zA-Z0-9]/g, "").slice(0, 10).toUpperCase();
  const mail = String(email || "").split("@")[0].replace(/[^a-zA-Z0-9]/g, "").slice(0, 6).toUpperCase();
  return `KYK-${slug}-${mail}-${stamp}`;
}

async function tryIssueCertificate({ studentEmail, studentName, courseId, courseSlug, courseTitle }) {
  const approved = await CapstoneSubmission.find({
    studentEmail,
    courseId,
    status: "approved",
  }).lean();
  if (approved.length < MODULES_PER_COURSE) return null;
  const allPass = approved.every((row) => Number(row.totalPct) >= CAPSTONE_PASS_PCT);
  if (!allPass) return null;

  const existing = await CourseCertificate.findOne({ studentEmail, courseId });
  if (existing) return existing;

  return CourseCertificate.create({
    studentEmail,
    studentName: studentName || "",
    courseId,
    courseSlug: courseSlug || "",
    courseTitle: courseTitle || "",
    certificateCode: makeCertificateCode(courseId, studentEmail),
    issuedAt: new Date(),
  });
}

/** GET /api/learning/progress?courseId= */
router.get("/progress", requireAuth, async (req, res) => {
  try {
    const courseId = String(req.query.courseId || "").trim();
    if (!courseId) return res.status(400).json({ message: "courseId is required." });
    const studentEmail = emailOf(req.user);

    const [lessons, capstones, certificate] = await Promise.all([
      LessonProgress.find({ studentEmail, courseId }).lean(),
      CapstoneSubmission.find({ studentEmail, courseId }).lean(),
      CourseCertificate.findOne({ studentEmail, courseId }).lean(),
    ]);

    return res.json({
      ok: true,
      quizPassPct: QUIZ_PASS_PCT,
      capstonePassPct: CAPSTONE_PASS_PCT,
      capstoneMaxBytes: CAPSTONE_MAX_BYTES,
      modulesPerCourse: MODULES_PER_COURSE,
      lessons: lessons.map((l) => ({
        lessonKey: l.lessonKey,
        moduleKey: l.moduleKey,
        quizScore: l.quizScore,
        quizPassed: l.quizPassed,
        attempts: l.attempts,
      })),
      capstones: capstones.map((c) => ({
        id: c._id,
        moduleKey: c.moduleKey,
        moduleTitle: c.moduleTitle,
        moduleOrder: c.moduleOrder,
        pdfUrl: c.pdfUrl,
        fileName: c.fileName,
        fileSizeBytes: c.fileSizeBytes,
        status: c.status,
        scores: c.scores,
        totalPct: c.totalPct,
        feedback: c.feedback || "",
        submittedAt: c.createdAt,
        reviewedAt: c.reviewedAt,
      })),
      certificate: certificate
        ? {
            id: certificate._id,
            certificateCode: certificate.certificateCode,
            courseTitle: certificate.courseTitle,
            issuedAt: certificate.issuedAt,
          }
        : null,
    });
  } catch (err) {
    console.error("[API] GET /api/learning/progress", err);
    return res.status(500).json({ message: "Could not load learning progress." });
  }
});

/**
 * POST /api/learning/quiz/submit
 * Body: { courseId, courseSlug, lessonKey, lessonTitle, moduleKey, scorePct }
 */
router.post("/quiz/submit", requireAuth, async (req, res) => {
  try {
    const studentEmail = emailOf(req.user);
    const courseId = String(req.body?.courseId || "").trim();
    const lessonKey = String(req.body?.lessonKey || "").trim();
    const scorePct = clampScore(req.body?.scorePct);
    if (!courseId || !lessonKey || scorePct == null) {
      return res.status(400).json({ message: "courseId, lessonKey, and scorePct are required." });
    }
    const existing = await LessonProgress.findOne({ studentEmail, courseId, lessonKey }).lean();
    const thisPass = scorePct >= QUIZ_PASS_PCT;
    const quizPassed = Boolean(existing?.quizPassed) || thisPass;
    const bestScore = Math.max(Number(existing?.quizScore) || 0, scorePct);

    const row = await LessonProgress.findOneAndUpdate(
      { studentEmail, courseId, lessonKey },
      {
        $set: {
          courseSlug: String(req.body?.courseSlug || "").trim(),
          lessonTitle: String(req.body?.lessonTitle || "").trim(),
          moduleKey: String(req.body?.moduleKey || "").trim(),
          quizScore: bestScore,
          quizPassed,
          lastAttemptAt: new Date(),
        },
        $inc: { attempts: 1 },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    return res.json({
      ok: true,
      quizPassed: row.quizPassed,
      quizScore: row.quizScore,
      attempts: row.attempts,
      passPct: QUIZ_PASS_PCT,
      quizPdfUnlocked: !row.quizPassed && Number(row.attempts) >= 3,
    });
  } catch (err) {
    console.error("[API] POST /api/learning/quiz/submit", err);
    return res.status(500).json({ message: "Could not save quiz attempt." });
  }
});

/** POST /api/learning/capstone/sign — signed Cloudinary upload for PDF (raw). */
router.post("/capstone/sign", requireAuth, async (req, res) => {
  try {
    const courseId = String(req.body?.courseId || "course").replace(/[^a-zA-Z0-9_-]/g, "");
    const moduleKey = String(req.body?.moduleKey || "module").replace(/[^a-zA-Z0-9_-]/g, "");
    const emailSlug = emailOf(req.user).replace(/[^a-zA-Z0-9]/g, "").slice(0, 24);
    const folder = `kyk/capstones/${courseId}`;
    const publicId = `${moduleKey}-${emailSlug}-${Date.now()}`;
    const sign = signCloudinaryUpload({ folder, publicId });
    return res.json({ ok: true, ...sign, resourceType: "raw", maxBytes: CAPSTONE_MAX_BYTES });
  } catch (err) {
    console.error("[API] POST /api/learning/capstone/sign", err);
    return res.status(500).json({ message: err.message || "Cloudinary sign failed." });
  }
});

/**
 * POST /api/learning/capstone/submit
 * Body: courseId, courseSlug, courseTitle, moduleKey, moduleTitle, moduleOrder, pdfUrl, pdfPublicId, fileName, fileSizeBytes
 */
router.post("/capstone/submit", requireAuth, async (req, res) => {
  try {
    const studentEmail = emailOf(req.user);
    const studentName = nameOf(req.user);
    const courseId = String(req.body?.courseId || "").trim();
    const moduleKey = String(req.body?.moduleKey || "").trim();
    const pdfUrl = String(req.body?.pdfUrl || "").trim();
    const fileSizeBytes = Number(req.body?.fileSizeBytes || 0);
    if (!courseId || !moduleKey || !pdfUrl) {
      return res.status(400).json({ message: "courseId, moduleKey, and pdfUrl are required." });
    }
    if (!Number.isFinite(fileSizeBytes) || fileSizeBytes <= 0) {
      return res.status(400).json({ message: "fileSizeBytes is required." });
    }
    if (fileSizeBytes > CAPSTONE_MAX_BYTES) {
      return res.status(400).json({
        message: `PDF must be ${CAPSTONE_MAX_BYTES / 1024}KB or smaller.`,
      });
    }

    const row = await CapstoneSubmission.findOneAndUpdate(
      { studentEmail, courseId, moduleKey },
      {
        $set: {
          studentName,
          courseSlug: String(req.body?.courseSlug || "").trim(),
          courseTitle: String(req.body?.courseTitle || "").trim(),
          moduleTitle: String(req.body?.moduleTitle || "").trim(),
          moduleOrder: Number(req.body?.moduleOrder) || 1,
          pdfUrl,
          pdfPublicId: String(req.body?.pdfPublicId || "").trim(),
          fileName: String(req.body?.fileName || "").trim(),
          fileSizeBytes,
          status: "pending",
          scores: { content: null, originality: null, graphics: null },
          totalPct: null,
          feedback: "",
          reviewedAt: null,
          reviewedBy: "",
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    return res.json({
      ok: true,
      capstone: {
        id: row._id,
        moduleKey: row.moduleKey,
        status: row.status,
        pdfUrl: row.pdfUrl,
        fileName: row.fileName,
        fileSizeBytes: row.fileSizeBytes,
      },
    });
  } catch (err) {
    console.error("[API] POST /api/learning/capstone/submit", err);
    return res.status(500).json({ message: "Could not submit capstone PDF." });
  }
});

/** GET /api/learning/certificates/mine */
router.get("/certificates/mine", requireAuth, async (req, res) => {
  try {
    const studentEmail = emailOf(req.user);
    const rows = await CourseCertificate.find({ studentEmail }).sort({ issuedAt: -1 }).lean();
    return res.json({
      ok: true,
      certificates: rows.map((c) => ({
        id: c._id,
        courseId: c.courseId,
        courseTitle: c.courseTitle,
        certificateCode: c.certificateCode,
        issuedAt: c.issuedAt,
      })),
    });
  } catch (err) {
    console.error("[API] GET /api/learning/certificates/mine", err);
    return res.status(500).json({ message: "Could not load certificates." });
  }
});

export { tryIssueCertificate, requireAuth as requireLearningAuth };
export default router;
