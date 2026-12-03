import mongoose from "mongoose";

/** Module capstone PDF submitted by a student for teacher review. */
const capstoneSubmissionSchema = new mongoose.Schema(
  {
    studentEmail: { type: String, required: true, lowercase: true, trim: true, index: true },
    studentName: { type: String, default: "" },
    courseId: { type: String, required: true, trim: true, index: true },
    courseSlug: { type: String, default: "", trim: true },
    courseTitle: { type: String, default: "" },
    moduleKey: { type: String, required: true, trim: true },
    moduleTitle: { type: String, default: "" },
    moduleOrder: { type: Number, default: 1 },
    pdfUrl: { type: String, required: true },
    pdfPublicId: { type: String, default: "" },
    fileName: { type: String, default: "" },
    fileSizeBytes: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
      index: true,
    },
    scores: {
      content: { type: Number, default: null },
      originality: { type: Number, default: null },
      graphics: { type: Number, default: null },
    },
    totalPct: { type: Number, default: null },
    feedback: { type: String, default: "" },
    reviewedAt: { type: Date, default: null },
    reviewedBy: { type: String, default: "" },
  },
  { timestamps: true }
);

capstoneSubmissionSchema.index(
  { studentEmail: 1, courseId: 1, moduleKey: 1 },
  { unique: true }
);

export const CAPSTONE_PASS_PCT = 80;
export const CAPSTONE_MAX_BYTES = 500 * 1024;

export const CapstoneSubmission = mongoose.model("CapstoneSubmission", capstoneSubmissionSchema);
