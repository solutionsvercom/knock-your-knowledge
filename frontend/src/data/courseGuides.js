/**
 * Optional per-lesson PDF guide URLs (served from frontend/public or CDN).
 * Shape: { [courseSlug]: { "t01-v01": "https://…pdf" | "/path.pdf", … } }
 */
export const COURSE_GUIDE_PDF_OVERRIDES = {
  "prompt-engineering": {
    "t01-v01": "/course-guides/prompt-engineering/t01-v01-guide.pdf",
    "t01-v02": "/course-guides/prompt-engineering/t01-v02-guide.pdf",
    "t01-v03": "/course-guides/prompt-engineering/t01-v03-guide.pdf",
    "t01-v04": "/course-guides/prompt-engineering/t01-v04-guide.pdf",
    "t02-v01": "/course-guides/prompt-engineering/t02-v01-guide.pdf",
    "t02-v02": "/course-guides/prompt-engineering/t02-v02-guide.pdf",
    "t02-v03": "/course-guides/prompt-engineering/t02-v03-guide.pdf",
    "t02-v04": "/course-guides/prompt-engineering/t02-v04-guide.pdf",
    "t03-v01": "/course-guides/prompt-engineering/t03-v01-guide.pdf",
    "t03-v02": "/course-guides/prompt-engineering/t03-v02-guide.pdf",
    "t03-v03": "/course-guides/prompt-engineering/t03-v03-guide.pdf",
    "t03-v04": "/course-guides/prompt-engineering/t03-v04-guide.pdf",
    "t04-v01": "/course-guides/prompt-engineering/t04-v01-guide.pdf",
    "t04-v02": "/course-guides/prompt-engineering/t04-v02-guide.pdf",
    "t04-v03": "/course-guides/prompt-engineering/t04-v03-guide.pdf",
    "t04-v04": "/course-guides/prompt-engineering/t04-v04-guide.pdf",
    "t05-v01": "/course-guides/prompt-engineering/t05-v01-guide.pdf",
    "t05-v02": "/course-guides/prompt-engineering/t05-v02-guide.pdf",
    "t05-v03": "/course-guides/prompt-engineering/t05-v03-guide.pdf",
    "t05-v04": "/course-guides/prompt-engineering/t05-v04-guide.pdf",
  },
  "artificial-intelligence-fundamentals": {
    "t01-v01": "/course-guides/artificial-intelligence-fundamentals/t01-v01-guide.pdf",
    "t01-v02": "/course-guides/artificial-intelligence-fundamentals/t01-v02-guide.pdf",
    "t01-v03": "/course-guides/artificial-intelligence-fundamentals/t01-v03-guide.pdf",
    "t01-v04": "/course-guides/artificial-intelligence-fundamentals/t01-v04-guide.pdf",
    "t02-v01": "/course-guides/artificial-intelligence-fundamentals/t02-v01-guide.pdf",
    "t02-v02": "/course-guides/artificial-intelligence-fundamentals/t02-v02-guide.pdf",
    "t02-v03": "/course-guides/artificial-intelligence-fundamentals/t02-v03-guide.pdf",
    "t02-v04": "/course-guides/artificial-intelligence-fundamentals/t02-v04-guide.pdf",
    "t03-v01": "/course-guides/artificial-intelligence-fundamentals/t03-v01-guide.pdf",
    "t03-v02": "/course-guides/artificial-intelligence-fundamentals/t03-v02-guide.pdf",
    "t03-v03": "/course-guides/artificial-intelligence-fundamentals/t03-v03-guide.pdf",
    "t03-v04": "/course-guides/artificial-intelligence-fundamentals/t03-v04-guide.pdf",
    "t04-v01": "/course-guides/artificial-intelligence-fundamentals/t04-v01-guide.pdf",
    "t04-v02": "/course-guides/artificial-intelligence-fundamentals/t04-v02-guide.pdf",
    "t04-v03": "/course-guides/artificial-intelligence-fundamentals/t04-v03-guide.pdf",
    "t04-v04": "/course-guides/artificial-intelligence-fundamentals/t04-v04-guide.pdf",
    "t05-v01": "/course-guides/artificial-intelligence-fundamentals/t05-v01-guide.pdf",
    "t05-v02": "/course-guides/artificial-intelligence-fundamentals/t05-v02-guide.pdf",
    "t05-v03": "/course-guides/artificial-intelligence-fundamentals/t05-v03-guide.pdf",
    "t05-v04": "/course-guides/artificial-intelligence-fundamentals/t05-v04-guide.pdf",
  },
};

/** Optional downloadable quiz PDF (practice sheet), separate from the interactive quiz UI. */
export const COURSE_QUIZ_PDF_OVERRIDES = {
  "prompt-engineering": {
    "t01-v01": "/course-guides/prompt-engineering/t01-v01-quiz.pdf",
    "t01-v02": "/course-guides/prompt-engineering/t01-v02-quiz.pdf",
    "t01-v03": "/course-guides/prompt-engineering/t01-v03-quiz.pdf",
    "t01-v04": "/course-guides/prompt-engineering/t01-v04-quiz.pdf",
    "t02-v01": "/course-guides/prompt-engineering/t02-v01-quiz.pdf",
    "t02-v02": "/course-guides/prompt-engineering/t02-v02-quiz.pdf",
    "t02-v03": "/course-guides/prompt-engineering/t02-v03-quiz.pdf",
    "t02-v04": "/course-guides/prompt-engineering/t02-v04-quiz.pdf",
    "t03-v01": "/course-guides/prompt-engineering/t03-v01-quiz.pdf",
    "t03-v02": "/course-guides/prompt-engineering/t03-v02-quiz.pdf",
    "t03-v03": "/course-guides/prompt-engineering/t03-v03-quiz.pdf",
    "t03-v04": "/course-guides/prompt-engineering/t03-v04-quiz.pdf",
    "t04-v01": "/course-guides/prompt-engineering/t04-v01-quiz.pdf",
    "t04-v02": "/course-guides/prompt-engineering/t04-v02-quiz.pdf",
    "t04-v03": "/course-guides/prompt-engineering/t04-v03-quiz.pdf",
    "t04-v04": "/course-guides/prompt-engineering/t04-v04-quiz.pdf",
    "t05-v01": "/course-guides/prompt-engineering/t05-v01-quiz.pdf",
    "t05-v02": "/course-guides/prompt-engineering/t05-v02-quiz.pdf",
    "t05-v03": "/course-guides/prompt-engineering/t05-v03-quiz.pdf",
    "t05-v04": "/course-guides/prompt-engineering/t05-v04-quiz.pdf",
  },
  "artificial-intelligence-fundamentals": {
    "t01-v01": "/course-guides/artificial-intelligence-fundamentals/t01-v01-quiz.pdf",
    "t01-v02": "/course-guides/artificial-intelligence-fundamentals/t01-v02-quiz.pdf",
    "t01-v03": "/course-guides/artificial-intelligence-fundamentals/t01-v03-quiz.pdf",
    "t01-v04": "/course-guides/artificial-intelligence-fundamentals/t01-v04-quiz.pdf",
    "t02-v01": "/course-guides/artificial-intelligence-fundamentals/t02-v01-quiz.pdf",
    "t02-v02": "/course-guides/artificial-intelligence-fundamentals/t02-v02-quiz.pdf",
    "t02-v03": "/course-guides/artificial-intelligence-fundamentals/t02-v03-quiz.pdf",
    "t02-v04": "/course-guides/artificial-intelligence-fundamentals/t02-v04-quiz.pdf",
    "t03-v01": "/course-guides/artificial-intelligence-fundamentals/t03-v01-quiz.pdf",
    "t03-v02": "/course-guides/artificial-intelligence-fundamentals/t03-v02-quiz.pdf",
    "t03-v03": "/course-guides/artificial-intelligence-fundamentals/t03-v03-quiz.pdf",
    "t03-v04": "/course-guides/artificial-intelligence-fundamentals/t03-v04-quiz.pdf",
    "t04-v01": "/course-guides/artificial-intelligence-fundamentals/t04-v01-quiz.pdf",
    "t04-v02": "/course-guides/artificial-intelligence-fundamentals/t04-v02-quiz.pdf",
    "t04-v03": "/course-guides/artificial-intelligence-fundamentals/t04-v03-quiz.pdf",
    "t04-v04": "/course-guides/artificial-intelligence-fundamentals/t04-v04-quiz.pdf",
    "t05-v01": "/course-guides/artificial-intelligence-fundamentals/t05-v01-quiz.pdf",
    "t05-v02": "/course-guides/artificial-intelligence-fundamentals/t05-v02-quiz.pdf",
    "t05-v03": "/course-guides/artificial-intelligence-fundamentals/t05-v03-quiz.pdf",
    "t05-v04": "/course-guides/artificial-intelligence-fundamentals/t05-v04-quiz.pdf",
  },
};

export function guidePdfForLesson(slug, videoKey) {
  return String(COURSE_GUIDE_PDF_OVERRIDES[slug]?.[videoKey] || "").trim();
}

export function quizPdfForLesson(slug, videoKey) {
  return String(COURSE_QUIZ_PDF_OVERRIDES[slug]?.[videoKey] || "").trim();
}
