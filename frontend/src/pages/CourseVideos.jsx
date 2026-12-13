import React, { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getBlogBySlug, isCareerGuide } from "@/data/courseBlogs";
import {
  catalogCourseId,
  catalogCourseProduct,
  flattenCurriculumLessons,
  getCourseCurriculum,
} from "@/data/courseVideos";
import { fetchCloudinaryStatus } from "@/config/cloudinary";
import { courseFeeLabel } from "@/config/pricing";
import { useCart } from "@/lib/CartContext";
import { useAuth } from "@/lib/AuthContext";
import LessonVideoActions from "@/components/learning/LessonVideoActions";
import LessonQuizModal from "@/components/learning/LessonQuizModal";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Lock,
  PlayCircle,
  ShoppingCart,
  Sparkles,
} from "lucide-react";

export default function CourseVideos() {
  const { slug } = useParams();
  const post = getBlogBySlug(slug);
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { isAuthenticated, isLoadingAuth } = useAuth();
  const showCart = Boolean(isAuthenticated) && !isLoadingAuth;

  const { data: cloud } = useQuery({
    queryKey: ["cloudinary-status"],
    queryFn: fetchCloudinaryStatus,
  });

  const curriculum = getCourseCurriculum(slug, cloud?.cloudName);
  const lessons = flattenCurriculumLessons(curriculum);
  const product = catalogCourseProduct(post);
  const careerGuide = isCareerGuide(post);

  const previewVideo = useMemo(() => {
    if (!curriculum?.topics) return null;
    for (const topic of curriculum.topics) {
      const hit = topic.videos.find((v) => v.isFreePreview && v.url);
      if (hit) return hit;
    }
    return curriculum.topics[0]?.videos?.find((v) => v.url) || null;
  }, [curriculum]);

  const [activeVideoId, setActiveVideoId] = useState(null);
  const [quizVideo, setQuizVideo] = useState(null);

  const activeVideo = useMemo(() => {
    if (!curriculum?.topics) return previewVideo;
    if (activeVideoId) {
      for (const topic of curriculum.topics) {
        const hit = topic.videos.find((v) => v.id === activeVideoId && v.url);
        if (hit) return hit;
      }
    }
    return previewVideo;
  }, [curriculum, activeVideoId, previewVideo]);

  const enroll = () => {
    if (!product) return;
    if (isLoadingAuth) return;
    if (!isAuthenticated) {
      navigate(`/login?mode=signup&next=${encodeURIComponent("/Checkout")}`);
      return;
    }
    addItem(product);
    navigate("/Checkout");
  };

  const goLearning = () => {
    const id = product?.id || catalogCourseId(slug);
    if (!isAuthenticated) {
      navigate(`/login?next=${encodeURIComponent(`/CourseLearning?id=${id}`)}`);
      return;
    }
    navigate(`/CourseLearning?id=${encodeURIComponent(id)}`);
  };

  const onSelectVideo = (video) => {
    if (!video?.url) return;
    if (video.isFreePreview) {
      setActiveVideoId(video.id);
      return;
    }
    enroll();
  };

  const openGuide = (video) => {
    if (!video?.isFreePreview) {
      enroll();
      return;
    }
    if (video?.guidePdfUrl) {
      window.open(video.guidePdfUrl, "_blank", "noopener,noreferrer");
      return;
    }
    window.alert("PDF guide for this video will be available soon.");
  };

  const openQuiz = (video) => {
    if (!video) return;
    if (video.isFreePreview) {
      setQuizVideo(video);
      return;
    }
    enroll();
  };

  if (!post || careerGuide || !curriculum) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4" style={{ background: "#020817" }}>
        <p className="text-white font-semibold">Course videos not found</p>
        <Link to="/Courses" className="text-sm" style={{ color: "#a78bfa" }}>
          ← Internship Courses
        </Link>
      </div>
    );
  }

  const readyCount = lessons.filter((l) => l.url || l.videoUrl).length;

  return (
    <div className="min-h-screen" style={{ background: "#020817" }}>
      <div
        className="relative overflow-hidden border-b"
        style={{ borderColor: "rgba(167,139,250,0.15)" }}
      >
        <img src={post.image} alt={`${post.title} course`} className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(2,8,23,0.55) 0%, #020817 100%)" }} />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            to={`/Blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 text-sm mb-5 hover:text-white"
            style={{ color: "#94a3b8" }}
          >
            <ArrowLeft className="w-4 h-4" /> Back to {post.title}
          </Link>
          <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#a78bfa" }}>
            {post.category} · 5 topics · 20 videos
          </p>
          <h1 className="text-3xl sm:text-4xl font-black text-white mb-3" style={{ fontFamily: "'Poppins', sans-serif" }}>
            {post.title} videos
          </h1>
          <p className="text-sm max-w-2xl mb-6" style={{ color: "#94a3b8" }}>
            Watch the free first video with its PDF guide and practice quiz. Every other video and resource stays locked
            until you enroll — progress and quiz unlocks are tracked in the course player.
          </p>
          <div className="flex flex-wrap gap-3">
            {showCart ? (
              <button
                type="button"
                onClick={enroll}
                className="inline-flex items-center gap-2 min-h-11 px-5 rounded-xl text-sm font-semibold text-white"
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                  boxShadow: "0 0 16px rgba(124,58,237,0.35)",
                }}
              >
                <ShoppingCart className="w-4 h-4" />
                Enroll now · {courseFeeLabel(product)}
              </button>
            ) : null}
            <button
              type="button"
              onClick={goLearning}
              className="inline-flex items-center gap-2 min-h-11 px-5 rounded-xl text-sm font-semibold"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(167,139,250,0.35)",
                color: "#c4b5fd",
              }}
            >
              Open course player
            </button>
            <span
              className="inline-flex items-center gap-2 min-h-11 px-4 rounded-xl text-xs font-medium"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#94a3b8",
              }}
            >
              <Sparkles className="w-3.5 h-3.5" style={{ color: "#c4b5fd" }} />
              {readyCount} of {lessons.length} videos uploaded
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        {activeVideo?.url ? (
          <section
            className="rounded-2xl overflow-hidden"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <div className="px-5 py-4 flex items-center justify-between gap-3" style={{ background: "rgba(52,211,153,0.08)" }}>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest mb-1" style={{ color: "#34d399" }}>
                  Free preview
                </p>
                <h2 className="text-sm font-bold text-white">{activeVideo.title}</h2>
              </div>
              <span className="text-xs flex items-center gap-1" style={{ color: "#64748b" }}>
                <Clock className="w-3 h-3" /> {activeVideo.durationMins} min
              </span>
            </div>
            <div className="bg-black aspect-video">
              <video
                key={activeVideo.url}
                src={activeVideo.url}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-contain"
              >
                Your browser does not support this video.
              </video>
            </div>
            <div className="px-5 py-4">
              <LessonVideoActions
                hasGuide={Boolean(activeVideo.guidePdfUrl)}
                quizPdfUrl=""
                onOpenGuide={() => openGuide(activeVideo)}
                onOpenQuiz={() => openQuiz(activeVideo)}
              />
            </div>
          </section>
        ) : null}

        {curriculum.topics.map((topic, ti) => (
          <section
            key={topic.id}
            className="rounded-2xl overflow-hidden"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <div className="px-5 py-4 flex items-center gap-3" style={{ background: "rgba(124,58,237,0.08)" }}>
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                style={{ background: "rgba(167,139,250,0.2)", color: "#c4b5fd" }}
              >
                {String(ti + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="text-sm font-bold text-white">{topic.title}</h2>
                <p className="text-xs" style={{ color: "#64748b" }}>
                  4 videos in this topic
                </p>
              </div>
            </div>
            <ul className="divide-y" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              {topic.videos.map((video) => {
                const hasLink = Boolean(video.url);
                const isActive = activeVideo?.id === video.id;
                const canPlayNow = hasLink && video.isFreePreview;
                return (
                  <li key={video.id} className="px-5 py-3.5 space-y-3" style={{ background: isActive ? "rgba(52,211,153,0.05)" : "transparent" }}>
                    <button
                      type="button"
                      onClick={() => onSelectVideo(video)}
                      disabled={!hasLink}
                      className="w-full flex items-center gap-3 text-left transition-colors disabled:cursor-not-allowed"
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{
                          background: canPlayNow
                            ? "rgba(52,211,153,0.2)"
                            : hasLink
                              ? "rgba(124,58,237,0.2)"
                              : "rgba(255,255,255,0.05)",
                        }}
                      >
                        {canPlayNow ? (
                          <PlayCircle className="w-4 h-4" style={{ color: "#34d399" }} />
                        ) : hasLink ? (
                          <Lock className="w-3.5 h-3.5" style={{ color: "#a78bfa" }} />
                        ) : (
                          <Lock className="w-3.5 h-3.5" style={{ color: "#475569" }} />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-white font-medium truncate">{video.title}</p>
                        <p className="text-[11px] mt-0.5" style={{ color: "#64748b" }}>
                          {canPlayNow
                            ? "Free preview — tap to play"
                            : hasLink
                              ? "Uploaded · enroll to unlock playback"
                              : "Coming soon"}
                        </p>
                      </div>
                      <span className="flex items-center gap-1 text-xs flex-shrink-0" style={{ color: "#64748b" }}>
                        <Clock className="w-3 h-3" /> {video.durationMins} min
                      </span>
                      {video.isFreePreview && hasLink ? (
                        <span
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-md flex-shrink-0"
                          style={{ color: "#34d399", background: "rgba(52,211,153,0.1)" }}
                        >
                          Preview
                        </span>
                      ) : hasLink ? (
                        <span
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-md flex-shrink-0"
                          style={{ color: "#a78bfa", background: "rgba(167,139,250,0.12)" }}
                        >
                          Enroll
                        </span>
                      ) : null}
                    </button>
                    {hasLink ? (
                      <LessonVideoActions
                        locked={!video.isFreePreview}
                        lockedHint="Enroll to unlock video, PDF & quiz"
                        hasGuide={Boolean(video.guidePdfUrl)}
                        quizPdfUrl=""
                        quizLabel="Attempt quiz"
                        onLockedClick={enroll}
                        onOpenGuide={() => openGuide(video)}
                        onOpenQuiz={() => openQuiz(video)}
                      />
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}

        <div
          className="rounded-2xl p-6 text-center"
          style={{
            background: "linear-gradient(135deg, rgba(124,58,237,0.15), rgba(37,99,235,0.1))",
            border: "1px solid rgba(167,139,250,0.25)",
          }}
        >
          <p className="text-white font-semibold mb-1">
            {readyCount} videos uploaded · unlock full access when you enroll
          </p>
          <p className="text-sm mb-5" style={{ color: "#94a3b8" }}>
            Enroll in {post.title} separately — you do not need the full internship track.
          </p>
          {showCart ? (
            <button
              type="button"
              onClick={enroll}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white"
              style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}
            >
              <CheckCircle2 className="w-4 h-4" />
              Enroll now
            </button>
          ) : null}
        </div>
      </div>

      <LessonQuizModal
        open={Boolean(quizVideo)}
        lesson={
          quizVideo
            ? {
                ...quizVideo,
                module_title: quizVideo.title?.split("—")[0]?.trim() || post.title,
              }
            : null
        }
        courseSlug={slug}
        submitting={false}
        onClose={() => setQuizVideo(null)}
        onSubmitScore={async () => {
          /* Preview quiz is practice-only on this page; progress saves in CourseLearning after enroll. */
        }}
      />
    </div>
  );
}
