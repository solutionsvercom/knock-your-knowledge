import mongoose from "mongoose";

/** Per-student lesson quiz / unlock progress for a catalog course. */
const lessonProgressSchema = new mongoose.Schema(
  {
    studentEmail: { type: String, required: true, lowercase: true, trim: true, index: true },
    courseId: { type: String, required: true, trim: true, index: true },
    courseSlug: { type: String, default: "", trim: true },
    lessonKey: { type: String, required: true, trim: true },
    lessonTitle: { type: String, default: "" },
    moduleKey: { type: String, default: "" },
    quizScore: { type: Number, default: 0 },
    quizPassed: { type: Boolean, default: false },
    attempts: { type: Number, default: 0 },
    lastAttemptAt: { type: Date, default: null },
  },
  { timestamps: true }
);

lessonProgressSchema.index({ studentEmail: 1, courseId: 1, lessonKey: 1 }, { unique: true });

export const LessonProgress = mongoose.model("LessonProgress", lessonProgressSchema);
