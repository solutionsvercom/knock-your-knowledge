/**
 * 5 topics × 4 videos = 20 lessons per internship course.
 * Upload later to Cloudinary using the publicId on each lesson
 * (folder kyk/courses/{slug}/t01 … t05).
 */
import { COURSE_BLOGS, isCareerGuide, slugifyTitle } from "./courseBlogs";
import { cloudinaryVideoUrl, optimizeCloudinaryVideoUrl } from "@/config/cloudinary";
import { courseUnitPrice } from "@/config/pricing";

const LESSON_LABELS = [
  "Introduction",
  "Core concepts",
  "Hands-on practice",
  "Project & recap",
];

const LESSON_MINS = [8, 12, 15, 10];

/**
 * Optional overrides after videos are uploaded.
 * Example:
 * { "python-programming": { "t01-v01": { publicId: "kyk/courses/python-programming/t01/v01", ready: true } } }
 *
 * Full `url` wins over the generated Cloudinary path. Data Science videos live at cloud `dxfzm62bv`
 * with public IDs at the upload root (not under kyk/courses/…).
 */
export const COURSE_VIDEO_OVERRIDES = {
  "data-science": {
    "t01-v01": {
      publicId: "Data_Wrangling-introduction-compressed_nwczsr",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501261/Data_Wrangling-introduction-compressed_nwczsr.mp4",
    },
    "t01-v02": {
      publicId: "Data_Wrangling__Assembly_Line-compressed_btrwdq",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501216/Data_Wrangling__Assembly_Line-compressed_btrwdq.mp4",
    },
    "t01-v03": {
      publicId: "Data_Hidden_Engine-compressed_fcczyd",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501280/Data_Hidden_Engine-compressed_fcczyd.mp4",
    },
    "t01-v04": {
      publicId: "data-wrangling-project-and-recap-video_overview-compressed_x6obed",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501230/data-wrangling-project-and-recap-video_overview-compressed_x6obed.mp4",
    },
    "t02-v01": {
      publicId: "Data_Detective_s_EDA_Guide-compressed_iueg2e",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501276/Data_Detective_s_EDA_Guide-compressed_iueg2e.mp4",
    },
    "t02-v02": {
      publicId: "EDA-Core_Concept_video-compressed_uudbsk",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501271/EDA-Core_Concept_video-compressed_uudbsk.mp4",
    },
    "t02-v03": {
      publicId: "Hands-On_EDA_with_Python-compressed_yguyo8",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501278/Hands-On_EDA_with_Python-compressed_yguyo8.mp4",
    },
    "t02-v04": {
      publicId: "EDA-project_and_recap_video-compressed_gfhr6u",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501261/EDA-project_and_recap_video-compressed_gfhr6u.mp4",
    },
    "t03-v01": {
      publicId: "ML-models_intro_video-compressed_xov8do",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501286/ML-models_intro_video-compressed_xov8do.mp4",
    },
    "t03-v02": {
      publicId: "ML_model_-_Core_concept_Video-compressed_msz9hd",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501277/ML_model_-_Core_concept_Video-compressed_msz9hd.mp4",
    },
    "t03-v03": {
      publicId: "ml-models-hands-on-practice-video-compressed_gsfhmo",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501278/ml-models-hands-on-practice-video-compressed_gsfhmo.mp4",
    },
    "t03-v04": {
      publicId: "The_ML_Project_and_recap_video-compressed_ernboy",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501268/The_ML_Project_and_recap_video-compressed_ernboy.mp4",
    },
    "t04-v01": {
      publicId: "Feature_Engineering_intro_video-compressed_gwnb7d",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501299/Feature_Engineering_intro_video-compressed_gwnb7d.mp4",
    },
    "t04-v02": {
      publicId: "Feature_EngineFeature_Engineering-core_conceptering_project_and_recap-compressed_e7auxt",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501275/Feature_EngineFeature_Engineering-core_conceptering_project_and_recap-compressed_e7auxt.mp4",
    },
    "t04-v03": {
      publicId: "Feature_Engineering_hands_on_practice_video-compressed_rvyd5t",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501274/Feature_Engineering_hands_on_practice_video-compressed_rvyd5t.mp4",
    },
    "t04-v04": {
      publicId: "Feature_Engineering_project_and_recap-compressed_syoddk",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501272/Feature_Engineering_project_and_recap-compressed_syoddk.mp4",
    },
    "t05-v01": {
      publicId: "Deployment_Intro_video-compressed_m7lvdk",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501266/Deployment_Intro_video-compressed_m7lvdk.mp4",
    },
    "t05-v02": {
      publicId: "Modern_Deployment_core_videos-compressed_smpvpy",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501258/Modern_Deployment_core_videos-compressed_smpvpy.mp4",
    },
    "t05-v03": {
      publicId: "Deployment_hands_on_practice_video-compressed_us5y4j",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501253/Deployment_hands_on_practice_video-compressed_us5y4j.mp4",
    },
    "t05-v04": {
      publicId: "deployment-hands-on-practice-video-1-compressed_f0pwnv",
      url: "https://res.cloudinary.com/dxfzm62bv/video/upload/v1794501269/deployment-hands-on-practice-video-1-compressed_f0pwnv.mp4",
    },
  },
};

export function catalogCourseId(slug) {
  return `course-${String(slug || "").trim()}`;
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

function topicTitlesForCourse(course) {
  const raw = Array.isArray(course?.modules) ? course.modules : [];
  const titles = raw
    .map((m) => (typeof m === "string" ? m : m?.title))
    .filter(Boolean);
  const filled = [...titles];
  while (filled.length < 5) {
    filled.push(`Topic ${filled.length + 1}`);
  }
  return filled.slice(0, 5);
}

function buildCurriculum({ slug, title, modules, image, category, categoryId, instructor }, cloudName = "") {
  const topics = topicTitlesForCourse({ modules }).map((topicTitle, ti) => {
    const topicKey = `t${pad2(ti + 1)}`;
    const videos = LESSON_LABELS.map((label, vi) => {
      const videoKey = `${topicKey}-v${pad2(vi + 1)}`;
      const publicId = `kyk/courses/${slug}/${topicKey}/v${pad2(vi + 1)}`;
      const override = COURSE_VIDEO_OVERRIDES[slug]?.[videoKey] || {};
      const resolvedPublicId = override.publicId || publicId;
      const deliveryCloud =
        cloudName ||
        (override.url && String(override.url).includes("res.cloudinary.com/")
          ? String(override.url).split("res.cloudinary.com/")[1]?.split("/")[0]
          : "") ||
        "dxfzm62bv";
      const rawUrl =
        override.url || cloudinaryVideoUrl(resolvedPublicId, deliveryCloud);
      const url = optimizeCloudinaryVideoUrl(rawUrl) || rawUrl;
      const ready = Boolean(url);
      return {
        id: `${catalogCourseId(slug)}-${videoKey}`,
        key: videoKey,
        title: `${topicTitle} — ${label}`,
        durationMins: LESSON_MINS[vi],
        publicId: resolvedPublicId,
        url,
        ready,
        isFreePreview: ti === 0 && vi === 0,
        order: ti * 4 + vi + 1,
      };
    });
    return {
      id: topicKey,
      title: topicTitle,
      videos,
    };
  });

  return {
    slug,
    courseId: catalogCourseId(slug),
    title,
    category,
    categoryId,
    instructor,
    image,
    topicCount: 5,
    videoCount: 20,
    topics,
  };
}

export function getAllCourseCurricula(cloudName = "") {
  return COURSE_BLOGS.filter((p) => !isCareerGuide(p)).map((post) =>
    buildCurriculum(post, cloudName)
  );
}

export function getCourseCurriculum(slug, cloudName = "") {
  const post = COURSE_BLOGS.find((p) => p.slug === slug && !isCareerGuide(p));
  if (!post) return null;
  return buildCurriculum(post, cloudName);
}

export function flattenCurriculumLessons(curriculum) {
  if (!curriculum?.topics) return [];
  return curriculum.topics.flatMap((topic) =>
    topic.videos.map((v) => ({
      ...v,
      module_title: topic.title,
      videoUrl: v.ready ? v.url : "",
      video_url: v.ready ? v.url : "",
      duration: `${v.durationMins} min`,
      duration_mins: v.durationMins,
      completed: false,
      description: `Part of ${topic.title} in ${curriculum.title}.`,
    }))
  );
}

export function catalogCourseProduct(postOrSlug) {
  const post =
    typeof postOrSlug === "string"
      ? COURSE_BLOGS.find((p) => p.slug === postOrSlug)
      : postOrSlug;
  if (!post || isCareerGuide(post)) return null;
  return {
    type: "course",
    id: catalogCourseId(post.slug),
    title: post.title,
    price: courseUnitPrice(post),
    thumbnail: post.image || "",
    slug: post.slug,
  };
}

export const CATALOG_COURSE_PRODUCTS = COURSE_BLOGS.filter((p) => !isCareerGuide(p))
  .map((p) => catalogCourseProduct(p))
  .filter(Boolean);

export function slugFromCourseId(courseId) {
  const id = String(courseId || "");
  if (id.startsWith("course-")) return id.slice("course-".length);
  return slugifyTitle(id);
}
