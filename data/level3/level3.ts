import { TestInfo } from "../../types";
import { buildComprehensiveQuestions, convertJSONQuestions } from "../helpers";
import level3AllJson from "./level3_all_chapters_mcqs_v2.json";

const DIFFICULTY = "Intermediate";

interface ChapterMeta {
  chapter: number;
  id: string;
  title: string;
  description: string;
  topic: string;
}

const CHAPTER_METADATA: ChapterMeta[] = [
  {
    chapter: 1,
    id: "chapter_1",
    title: "الفصل 1: مهارات الكتابة وأزمنة المستقبل (Writing & Future Tenses)",
    description: "الروابط السببية والنتيجة، علامات الترقيم في الكتابة، وأزمنة المستقبل البسيط والتام.",
    topic: "الفصل 1: الكتابة والمستقبل",
  },
  {
    chapter: 2,
    id: "chapter_2",
    title: "الفصل 2: الأفعال الناقصة، المغالطات المنطقية والنصيحة (Modals & Reasoning)",
    description: "أفعال النصيحة والإلزام والاستنتاج في الحاضر، كشف المغالطات المنطقية، والمفردات.",
    topic: "الفصل 2: الناقصة والتفكير المنطقي",
  },
  {
    chapter: 3,
    id: "chapter_3",
    title: "الفصل 3: الأزمنة التامة وأسماء الإشارة (Perfect Tenses & Demonstratives)",
    description: "المضارع التام والتام المستمر، for وsince، الماضي البسيط، وأسماء الإشارة.",
    topic: "الفصل 3: الأزمنة التامة والإشارة",
  },
  {
    chapter: 4,
    id: "chapter_4",
    title: "الفصل 4: الماضي التام والأفعال المركبة (Past Perfect & Phrasal Verbs)",
    description: "تكوين واستخدام الماضي التام، الأفعال المركبة وحروف الجر المتلازمة، والمفردات.",
    topic: "الفصل 4: الماضي التام والمركبة",
  },
  {
    chapter: 5,
    id: "chapter_5",
    title: "الفصل 5: جمل الوصل، الروابط الزمنية والشرطية (Relative & Conditional Clauses)",
    description: "ضمائر الوصل، أدوات الشرط مثل unless، والروابط الزمنية في الجمل المركبة.",
    topic: "الفصل 5: الوصل والشرط",
  },
  {
    chapter: 6,
    id: "chapter_6",
    title: "الفصل 6: المقارنة والتباين (Comparisons & Contrasts)",
    description: "صيغ المقارنة والتفضيل المتقدمة، عبارات التباين والربط، والمفردات الوصفية.",
    topic: "الفصل 6: المقارنة والتباين",
  },
  {
    chapter: 7,
    id: "chapter_7",
    title: "الفصل 7: المبني للمجهول (The Passive Voice)",
    description: "تحويل الجمل للمبني للمجهول في مختلف الأزمنة الأكاديمية والمهنية مع التفسير.",
    topic: "الفصل 7: المبني للمجهول",
  },
  {
    chapter: 8,
    id: "chapter_8",
    title: "الفصل 8: الاقتباس، التعميم والجمل الوصفية (Quotations & Adjective Clauses)",
    description: "الاقتباس المباشر وغير المباشر، لغة التعميم الدقيقة، والجمل الوصفية مع whose.",
    topic: "الفصل 8: الاقتباس والجمل الوصفية",
  },
  {
    chapter: 9,
    id: "chapter_9",
    title: "الفصل 9: عناوين الصحف، المصدر والسببية (Headlines, Gerunds & Causatives)",
    description: "أسلوب عناوين الصحف، التمييز بين Gerund وInfinitive، وتراكيب السببية have/get.",
    topic: "الفصل 9: العناوين والمصدر والسببية",
  },
  {
    chapter: 10,
    id: "chapter_10",
    title: "الفصل 10: الروابط الانتقالية، الشرط وأفعال الاستنتاج التامة (Transitions & Perfect Modals)",
    description: "الروابط الانتقالية المتقدمة، التناقض رغم التكلفة، والندم والاستنتاج في الماضي.",
    topic: "الفصل 10: الروابط والشرط المتقدم",
  },
];

const allRawQuestions = Array.isArray(level3AllJson?.questions)
  ? level3AllJson.questions
  : [];

const lessonTests: TestInfo[] = CHAPTER_METADATA.map((meta) => {
  const chapterQuestions = allRawQuestions.filter(
    (q) => q.chapter === meta.chapter
  );
  return {
    id: meta.id,
    category: "lesson",
    title: meta.title,
    description: meta.description,
    questions: convertJSONQuestions(chapterQuestions, DIFFICULTY, 1, meta.topic),
  };
});

export const level3Questions = buildComprehensiveQuestions(lessonTests);

export const level3Tests: TestInfo[] = [
  {
    id: "comprehensive",
    title: "الاختبار الشامل (Level 3)",
    description: "بنك شامل يغطي جميع فصول المستوى الثالث (10 فصول + أسئلة بنك القواعد الإضافية) مع شرح عربي تفصيلي.",
    questions: level3Questions,
  },
  ...lessonTests,
];
