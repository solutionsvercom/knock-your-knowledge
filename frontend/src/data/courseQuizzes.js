/**
 * Builds an MCQ bank for a lesson. Authored banks win over generated templates.
 * Pass mark is enforced in the API at 80%.
 */
import { AI_FUNDAMENTALS_QUIZZES } from "./aiFundamentalsQuizzes";
import { PROMPT_ENGINEERING_QUIZZES } from "./promptEngineeringQuizzes";
import { AI_TOOLS_PRODUCTIVITY_QUIZZES } from "./aiToolsProductivityQuizzes";
import { DATA_SCIENCE_QUIZZES } from "./dataScienceQuizzes";
import { MERN_STACK_QUIZZES } from "./mernStackQuizzes";
import { SQL_FOR_DATA_ANALYSIS_QUIZZES } from "./sqlForDataAnalysisQuizzes";
import { PYTHON_FOR_ANALYTICS_QUIZZES } from "./pythonForAnalyticsQuizzes";
import { POWER_BI_DASHBOARDING_QUIZZES } from "./powerBiDashboardingQuizzes";
import { TABLEAU_VISUALIZATION_QUIZZES } from "./tableauVisualizationQuizzes";
import { JIRA_FOR_PROJECT_MANAGEMENT_QUIZZES } from "./jiraForProjectManagementQuizzes";
import { SEO_SEARCH_ENGINE_OPTIMIZATION_QUIZZES } from "./seoSearchEngineOptimizationQuizzes";
import { SEM_SEARCH_ENGINE_MARKETING_QUIZZES } from "./semSearchEngineMarketingQuizzes";
import { SMM_SOCIAL_MEDIA_MARKETING_QUIZZES } from "./smmSocialMediaMarketingQuizzes";
import { SMO_SOCIAL_MEDIA_OPTIMIZATION_QUIZZES } from "./smoSocialMediaOptimizationQuizzes";
import { GOOGLE_WEBMASTER_SEARCH_CONSOLE_QUIZZES } from "./googleWebmasterSearchConsoleQuizzes";
import { AI_TOOLS_IN_DIGITAL_MARKETING_QUIZZES } from "./aiToolsInDigitalMarketingQuizzes";

/** { [courseSlug]: { [lessonKey]: Question[] } } */
export const COURSE_QUIZ_OVERRIDES = {
  "artificial-intelligence-fundamentals": AI_FUNDAMENTALS_QUIZZES,
  "prompt-engineering": PROMPT_ENGINEERING_QUIZZES,
  "8-best-ai-tools-for-productivity": AI_TOOLS_PRODUCTIVITY_QUIZZES,
  "data-science": DATA_SCIENCE_QUIZZES,
  "mern-stack-development": MERN_STACK_QUIZZES,
  "sql-for-data-analysis": SQL_FOR_DATA_ANALYSIS_QUIZZES,
  "python-for-analytics": PYTHON_FOR_ANALYTICS_QUIZZES,
  "power-bi-dashboarding": POWER_BI_DASHBOARDING_QUIZZES,
  "tableau-visualization": TABLEAU_VISUALIZATION_QUIZZES,
  "jira-for-project-management": JIRA_FOR_PROJECT_MANAGEMENT_QUIZZES,
  "seo-search-engine-optimization": SEO_SEARCH_ENGINE_OPTIMIZATION_QUIZZES,
  "sem-search-engine-marketing": SEM_SEARCH_ENGINE_MARKETING_QUIZZES,
  "smm-social-media-marketing": SMM_SOCIAL_MEDIA_MARKETING_QUIZZES,
  "smo-social-media-optimization": SMO_SOCIAL_MEDIA_OPTIMIZATION_QUIZZES,
  "google-webmaster-search-console": GOOGLE_WEBMASTER_SEARCH_CONSOLE_QUIZZES,
  "ai-tools-in-digital-marketing": AI_TOOLS_IN_DIGITAL_MARKETING_QUIZZES,
};

function hashSeed(str) {
  let h = 0;
  for (let i = 0; i < String(str).length; i += 1) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

function pickDistractors(seed, correct, pool) {
  const others = pool.filter((x) => x !== correct);
  const out = [];
  let s = seed;
  while (out.length < 3 && others.length) {
    s = (s * 1103515245 + 12345) >>> 0;
    const i = s % others.length;
    out.push(others.splice(i, 1)[0]);
  }
  while (out.length < 3) out.push("None of these");
  return out;
}

function shuffleOptions(seed, options) {
  const arr = [...options];
  let s = seed;
  for (let i = arr.length - 1; i > 0; i -= 1) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * @returns {{ id: string, question: string, options: string[], correctIndex: number }[]}
 */
export function buildLessonQuiz({ courseSlug, lessonKey, lessonTitle, moduleTitle }) {
  const authored = COURSE_QUIZ_OVERRIDES[courseSlug]?.[lessonKey];
  if (Array.isArray(authored) && authored.length) {
    return authored.map((item) => ({
      id: item.id,
      question: item.question,
      options: [...item.options],
      correctIndex: item.correctIndex,
    }));
  }

  const title = String(lessonTitle || "this lesson").trim();
  const moduleName = String(moduleTitle || title.split("—")[0] || "this module").trim();
  const topic = title.includes("—") ? title.split("—").pop().trim() : title;
  const seed = hashSeed(`${courseSlug}|${lessonKey}|${title}`);

  const templates = [
    {
      question: `What is the main focus of “${title}”?`,
      correct: `Understanding ${topic.toLowerCase()} within ${moduleName}`,
      pool: [
        `Ignoring ${moduleName} entirely`,
        "Only memorising unrelated syntax",
        "Skipping practice exercises",
        `Understanding ${topic.toLowerCase()} within ${moduleName}`,
      ],
    },
    {
      question: `Which habit best supports learning “${topic}”?`,
      correct: "Watch the lesson, then practise with the hands-on steps",
      pool: [
        "Skip the video and guess answers",
        "Watch the lesson, then practise with the hands-on steps",
        "Never revisit notes",
        "Avoid applying concepts to examples",
      ],
    },
    {
      question: `In KYK courses, when can you unlock the next video after “${title}”?`,
      correct: "After scoring at least 80% on this lesson quiz",
      pool: [
        "After scoring at least 80% on this lesson quiz",
        "After opening the PDF only",
        "Automatically after 10 seconds",
        "Only after finishing every course",
      ],
    },
    {
      question: `Which statement about “${moduleName}” is most accurate?`,
      correct: `${moduleName} builds skills you apply in later lessons and the module capstone`,
      pool: [
        `${moduleName} is optional and never assessed`,
        `${moduleName} builds skills you apply in later lessons and the module capstone`,
        "Modules have no projects",
        "Quizzes are unrelated to the video content",
      ],
    },
    {
      question: `What should you do if you score below 80% on the quiz for “${title}”?`,
      correct: "Review the video/PDF guide and attempt the quiz again",
      pool: [
        "Review the video/PDF guide and attempt the quiz again",
        "Delete your account",
        "Skip to the certificate",
        "Upload a capstone immediately",
      ],
    },
  ];

  return templates.map((t, i) => {
    const distractors = pickDistractors(seed + i * 17, t.correct, t.pool);
    const raw = [t.correct, ...distractors].slice(0, 4);
    const options = shuffleOptions(seed + i * 97, raw);
    const correctIndex = Math.max(0, options.indexOf(t.correct));
    return {
      id: `${lessonKey}-q${i + 1}`,
      question: t.question,
      options,
      correctIndex,
    };
  });
}

export function scoreQuizAnswers(questions, answersById) {
  const list = Array.isArray(questions) ? questions : [];
  if (!list.length) return { scorePct: 0, correct: 0, total: 0 };
  let correct = 0;
  for (const q of list) {
    if (Number(answersById?.[q.id]) === Number(q.correctIndex)) correct += 1;
  }
  const scorePct = Math.round((correct / list.length) * 100);
  return { scorePct, correct, total: list.length };
}
