import mongoose from "mongoose";

/** Issued only after every module capstone for the course is approved. */
const courseCertificateSchema = new mongoose.Schema(
  {
    studentEmail: { type: String, required: true, lowercase: true, trim: true, index: true },
    studentName: { type: String, default: "" },
    courseId: { type: String, required: true, trim: true, index: true },
    courseSlug: { type: String, default: "" },
    courseTitle: { type: String, default: "" },
    certificateCode: { type: String, required: true, unique: true },
    issuedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

courseCertificateSchema.index({ studentEmail: 1, courseId: 1 }, { unique: true });

export const CourseCertificate = mongoose.model("CourseCertificate", courseCertificateSchema);
