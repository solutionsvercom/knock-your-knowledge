import React, { useState, useRef, useEffect, useMemo } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/apiClient";
import { asArray } from "@/lib/asArray";
import { ApiQueryStatus } from "@/components/common/ApiQueryStatus";
import AIChat from "../components/learning/AIChat";
import LessonSidebar from "../components/learning/LessonSidebar";
import VideoPlayer from "../components/learning/VideoPlayer";
import LessonInfo from "../components/learning/LessonInfo";
import LessonQuizModal from "../components/learning/LessonQuizModal";
import CapstoneUpload from "../components/learning/CapstoneUpload";
import LessonVideoActions from "../components/learning/LessonVideoActions";
import { fetchCloudinaryStatus } from "@/config/cloudinary";
import {
  curriculumModules,
  flattenCurriculumLessons,
  getCourseCurriculum,
  slugFromCourseId,
} from "@/data/courseVideos";
import { slugifyTitle } from "@/data/courseBlogs";
import { Award } from "lucide-react";

function catalogBundle(course, cloudName) {
  const slug = slugFromCourseId(course?.id) || slugifyTitle(course?.title);
  const curriculum = getCourseCurriculum(slug, cloudName);
  const lessons = flattenCurriculumLessons(curriculum).map((l) => ({
    id: l.id,
    key: l.key,
    title: l.title,
    duration: l.duration,
    completed: false,
    videoUrl: l.videoUrl || "",
    description: l.description || "",
    moduleKey: l.moduleKey,
    module_title: l.module_title,
    moduleOrder: l.moduleOrder,
    guidePdfUrl: l.guidePdfUrl || "",
    quizPdfUrl: l.quizPdfUrl || "",
    quizPassed: false,
    quizScore: null,
    quizAttempts: 0,
    locked: false,
  }));
  return {
    slug,
    lessons,
    modules: curriculumModules(curriculum),
    title: curriculum?.title || course?.title || "Course",
  };
}

/** Quiz PDF unlocks only after 3 failed attempts (shown for the 4th try). */
const QUIZ_PDF_AFTER_FAILED_ATTEMPTS = 3;

function buildLessonsFromApi(lessonRows, course, cloudName) {
  const catalog = catalogBundle(course, cloudName);
  const rows = asArray(lessonRows).filter((l) => l?.title);
  const withVideo = rows.filter((l) => l.video_url && String(l.video_url).trim());
  if (withVideo.length > 0 && catalog.lessons.length === 0) {
    return {
      ...catalog,
      lessons: withVideo.map((l, i) => ({
        id: l.id,
        key: `api-v${i + 1}`,
        title: l.title,
        duration: l.duration_mins ? `${l.duration_mins} min` : "—",
        completed: false,
        videoUrl: String(l.video_url).trim(),
        description: l.description || "",
        moduleKey: `t${String(Math.floor(i / 4) + 1).padStart(2, "0")}`,
        module_title: l.module_title || "Module",
        moduleOrder: Math.floor(i / 4) + 1,
        guidePdfUrl: "",
        quizPdfUrl: "",
        quizPassed: false,
        quizScore: null,
        quizAttempts: 0,
        locked: false,
      })),
    };
  }
  return catalog;
}

function applyProgress(baseLessons, progress) {
  const byKey = new Map((progress?.lessons || []).map((l) => [l.lessonKey, l]));
  const withFlags = baseLessons.map((lesson) => {
    const row = byKey.get(lesson.key) || byKey.get(lesson.id);
    const quizPassed = Boolean(row?.quizPassed);
    const quizAttempts = Number(row?.attempts) || 0;
    const quizPdfUnlocked =
      !quizPassed && quizAttempts >= QUIZ_PDF_AFTER_FAILED_ATTEMPTS && Boolean(lesson.quizPdfUrl);
    return {
      ...lesson,
      quizPassed,
      quizScore: row?.quizScore ?? null,
      quizAttempts,
      quizPdfUnlocked,
      completed: quizPassed,
    };
  });

  return withFlags.map((lesson, index) => {
    if (index === 0) return { ...lesson, locked: false };
    const prev = withFlags[index - 1];
    const sameModule = prev.moduleKey === lesson.moduleKey;
    if (sameModule) {
      return { ...lesson, locked: !prev.quizPassed };
    }
    // New module: require previous module's 4 quizzes passed + capstone submitted
    const prevModuleKey = prev.moduleKey;
    const prevModuleLessons = withFlags.filter((l) => l.moduleKey === prevModuleKey);
    const prevQuizzesDone = prevModuleLessons.every((l) => l.quizPassed);
    const prevCapstone = (progress?.capstones || []).find((c) => c.moduleKey === prevModuleKey);
    const capstoneSubmitted = Boolean(prevCapstone?.pdfUrl);
    return { ...lesson, locked: !(prevQuizzesDone && capstoneSubmitted) };
  });
}

export default function CourseLearning() {
  const urlParams = new URLSearchParams(window.location.search);
  const courseId = urlParams.get("id");
  const videoTimeRef = useRef(0);
  const qc = useQueryClient();

  const {
    data: course,
    isLoading: courseLoading,
    isError: courseError,
    error: courseErr,
    refetch: refetchCourse,
  } = useQuery({
    queryKey: ["course", courseId],
    queryFn: () => api.courses.getById(courseId),
    enabled: Boolean(courseId),
  });

  const { data: lessonRows, isLoading: lessonsLoading } = useQuery({
    queryKey: ["lessons", courseId],
    queryFn: () => api.lessons.listByCourse(courseId),
    enabled: Boolean(courseId),
  });

  const { data: cloud } = useQuery({
    queryKey: ["cloudinary-status"],
    queryFn: fetchCloudinaryStatus,
  });

  const { data: progress, refetch: refetchProgress } = useQuery({
    queryKey: ["learning-progress", courseId],
    queryFn: () => api.learning.progress(courseId),
    enabled: Boolean(courseId),
  });

  const bundle = useMemo(
    () => buildLessonsFromApi(lessonRows, course, cloud?.cloudName),
    [lessonRows, course, cloud?.cloudName]
  );

  const lessons = useMemo(
    () => applyProgress(bundle.lessons, progress),
    [bundle.lessons, progress]
  );

  const modules = bundle.modules;
  const courseSlug = bundle.slug;
  const courseTitle = bundle.title || course?.title || "Course";

  const capstoneByModule = useMemo(() => {
    const map = {};
    for (const c of progress?.capstones || []) map[c.moduleKey] = c;
    return map;
  }, [progress]);

  const [activeLesson, setActiveLesson] = useState(null);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizSaving, setQuizSaving] = useState(false);

  useEffect(() => {
    if (!lessons.length) {
      setActiveLesson(null);
      return;
    }
    const stillValid = activeLesson && lessons.some((l) => l.id === activeLesson.id && !l.locked);
    if (!stillValid) {
      const firstOpen = lessons.find((l) => !l.locked) || lessons[0];
      setActiveLesson(firstOpen);
    } else {
      const fresh = lessons.find((l) => l.id === activeLesson.id);
      if (fresh) setActiveLesson(fresh);
    }
  }, [lessons, activeLesson]);

  const activeModule = useMemo(() => {
    if (!activeLesson) return null;
    return modules.find((m) => m.moduleKey === activeLesson.moduleKey) || null;
  }, [activeLesson, modules]);

  const moduleLessonsPassed = useMemo(() => {
    if (!activeModule) return false;
    return lessons.filter((l) => l.moduleKey === activeModule.moduleKey).every((l) => l.quizPassed);
  }, [lessons, activeModule]);

  const completedCount = lessons.filter((l) => l.completed).length;
  const progressPct = lessons.length ? Math.round((completedCount / lessons.length) * 100) : 0;

  const openGuide = () => {
    if (activeLesson?.guidePdfUrl) {
      window.open(activeLesson.guidePdfUrl, "_blank", "noopener,noreferrer");
      return;
    }
    window.alert("PDF guide for this video will be available soon.");
  };

  const submitQuizScore = async ({ scorePct }) => {
    if (!activeLesson || !courseId) return;
    setQuizSaving(true);
    try {
      await api.learning.submitQuiz({
        courseId,
        courseSlug,
        lessonKey: activeLesson.key || activeLesson.id,
        lessonTitle: activeLesson.title,
        moduleKey: activeLesson.moduleKey,
        scorePct,
      });
      await refetchProgress();
      qc.invalidateQueries({ queryKey: ["learning-progress", courseId] });
    } finally {
      setQuizSaving(false);
    }
  };

  if (!courseId) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#020817" }}>
        <p className="text-slate-400">Missing course id. Open a course from the catalog.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "#020817" }}>
      <ApiQueryStatus
        isLoading={courseLoading}
        isError={courseError}
        error={courseErr}
        onRetry={() => refetchCourse()}
        loadingLabel="Loading course…"
      >
        <div
          className="border-b px-6 py-3 flex items-center justify-between"
          style={{ background: "rgba(2,8,23,0.9)", borderColor: "rgba(167,139,250,0.15)", backdropFilter: "blur(20px)" }}
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-widest mb-0.5" style={{ color: "#a78bfa" }}>
              Now Learning
            </p>
            <h1 className="text-base font-bold text-white" style={{ fontFamily: "'Poppins', sans-serif" }}>
              {courseTitle}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {progress?.certificate ? (
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                style={{ background: "rgba(251,191,36,0.12)", color: "#fbbf24" }}
              >
                <Award className="w-3.5 h-3.5" />
                Certificate {progress.certificate.certificateCode}
              </span>
            ) : (
              <span className="text-xs" style={{ color: "#64748b" }}>
                Certificate after all 5 capstones approved (≥80%)
              </span>
            )}
            <span className="text-sm" style={{ color: "#475569" }}>
              {completedCount}/{Math.max(lessons.length, 1)} lessons
            </span>
            <div className="w-32 h-2 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${progressPct}%`, background: "linear-gradient(90deg, #7c3aed, #06b6d4)" }}
              />
            </div>
            <span className="text-sm font-semibold" style={{ color: "#a78bfa" }}>
              {progressPct}%
            </span>
          </div>
        </div>

        {lessonsLoading ? (
          <div className="flex justify-center py-20">
            <p className="text-sm text-slate-500">Loading lessons…</p>
          </div>
        ) : lessons.length === 0 ? (
          <div className="max-w-lg mx-auto text-center py-20 px-4">
            <p className="text-slate-400 mb-4">No lessons or videos are linked to this course yet.</p>
          </div>
        ) : activeLesson ? (
          <div className="flex h-[calc(100vh-116px)]">
            <LessonSidebar
              lessons={lessons}
              activeLesson={activeLesson}
              onSelect={setActiveLesson}
              modules={modules}
              capstoneByModule={capstoneByModule}
            />
            <div className="flex-1 flex flex-col overflow-y-auto min-w-0">
              <VideoPlayer lesson={activeLesson} videoTimeRef={videoTimeRef} />
              <div className="px-6 pt-4 space-y-4">
                <LessonVideoActions
                  hasGuide={Boolean(activeLesson.guidePdfUrl)}
                  quizPdfUrl={activeLesson.quizPdfUnlocked ? activeLesson.quizPdfUrl : ""}
                  quizLabel={
                    activeLesson.quizPassed
                      ? `Quiz passed (${activeLesson.quizScore ?? 80}%)`
                      : "Attempt quiz"
                  }
                  onOpenGuide={openGuide}
                  onOpenQuiz={() => setQuizOpen(true)}
                />
                {activeModule ? (
                  <CapstoneUpload
                    module={activeModule}
                    courseId={courseId}
                    courseSlug={courseSlug}
                    courseTitle={courseTitle}
                    unlocked={moduleLessonsPassed}
                    existing={capstoneByModule[activeModule.moduleKey]}
                    onSubmitted={() => refetchProgress()}
                  />
                ) : null}
              </div>
              <LessonInfo
                lesson={activeLesson}
                lessons={lessons}
                onSelect={setActiveLesson}
                onOpenQuiz={() => setQuizOpen(true)}
                onOpenGuide={openGuide}
              />
            </div>
            <AIChat lesson={activeLesson} course={course} videoTimeRef={videoTimeRef} />
          </div>
        ) : null}
      </ApiQueryStatus>

      <LessonQuizModal
        open={quizOpen}
        lesson={activeLesson}
        courseSlug={courseSlug}
        submitting={quizSaving}
        quizAttempts={activeLesson?.quizAttempts || 0}
        quizPdfUnlocked={Boolean(activeLesson?.quizPdfUnlocked)}
        onClose={() => setQuizOpen(false)}
        onSubmitScore={submitQuizScore}
      />
    </div>
  );
}
