import { TestInfo } from "../../types";
import { buildComprehensiveQuestions, convertJSONQuestions } from "../helpers";

import ch1Json from "./level2_chapter1_school_life.json";
import ch2Json from "./level2_chapter2_experiencing_nature.json";
import ch3Json from "./level2_chapter3_living_to_eat.json";
import ch4Json from "./level2_chapter4_in_the_community.json";
import ch5Json from "./level2_chapter5_home.json";
import ch6Json from "./level2_chapter6_cultures_of_the_world.json";
import ch7Json from "./level2_chapter7_entertainment_and_the_media.json";
import ch8Json from "./level2_chapter8_social_life.json";
import ch9Json from "./level2_chapter9_customs_celebrations.json";
import ch10Json from "./level2_chapter10_science_and_technology.json";

const DIFFICULTY = "Pre-Intermediate";

const lessonTests: TestInfo[] = [
  {
    id: "chapter_1",
    category: "lesson",
    title: "الفصل 1: الحياة المدرسية (School Life)",
    description: "مفردات الدراسة والزيارات القصيرة، أدوات الربط، وأسئلة الكيفية والوسيلة.",
    questions: convertJSONQuestions(
      ch1Json,
      DIFFICULTY,
      1,
      "الفصل 1: الحياة المدرسية"
    ),
  },
  {
    id: "chapter_2",
    category: "lesson",
    title: "الفصل 2: استكشاف الطبيعة (Experiencing Nature)",
    description: "حروف الجر بعد الصفات والأفعال، مفردات الطبيعة والطقس، والاستنتاج البسيط.",
    questions: convertJSONQuestions(
      ch2Json,
      DIFFICULTY,
      1,
      "الفصل 2: استكشاف الطبيعة"
    ),
  },
  {
    id: "chapter_3",
    category: "lesson",
    title: "الفصل 3: الطعام وأسلوب الحياة (Living to Eat)",
    description: "مفردات ووحدات الطعام، عبارات ضرب الأمثلة، وصيغ العرض والطلب المهذبة.",
    questions: convertJSONQuestions(
      ch3Json,
      DIFFICULTY,
      1,
      "الفصل 3: الطعام وأسلوب الحياة"
    ),
  },
  {
    id: "chapter_4",
    category: "lesson",
    title: "الفصل 4: في المجتمع (In the Community)",
    description: "مفردات المرافق والخدمات اليومية، التمييز بين will وgoing to، وحروف الجر الزمنية.",
    questions: convertJSONQuestions(
      ch4Json,
      DIFFICULTY,
      1,
      "الفصل 4: في المجتمع"
    ),
  },
  {
    id: "chapter_5",
    category: "lesson",
    title: "الفصل 5: المنزل والسكن (Home)",
    description: "مصطلحات السكن والإيجار، نفي الماضي البسيط، وتصريف الأفعال الشاذة في الماضي.",
    questions: convertJSONQuestions(
      ch5Json,
      DIFFICULTY,
      1,
      "الفصل 5: المنزل والسكن"
    ),
  },
  {
    id: "chapter_6",
    category: "lesson",
    title: "الفصل 6: ثقافات العالم (Cultures of the World)",
    description: "المصطلحات الثقافية اليومية، قواعد علامات التنصيص، والتصريف الثالث في المضارع التام.",
    questions: convertJSONQuestions(
      ch6Json,
      DIFFICULTY,
      1,
      "الفصل 6: ثقافات العالم"
    ),
  },
  {
    id: "chapter_7",
    category: "lesson",
    title: "الفصل 7: الترفيه والإعلام (Entertainment & Media)",
    description: "مفردات الترفيه والإعلام، ربط الصفات المتقابلة، وأسئلة الماضي المستمر.",
    questions: convertJSONQuestions(
      ch7Json,
      DIFFICULTY,
      1,
      "الفصل 7: الترفيه والإعلام"
    ),
  },
  {
    id: "chapter_8",
    category: "lesson",
    title: "الفصل 8: الحياة الاجتماعية (Social Life)",
    description: "مفردات السكن الجامعي والعلاقات، استخدام for وsince، والمضارع التام المستمر.",
    questions: convertJSONQuestions(
      ch8Json,
      DIFFICULTY,
      1,
      "الفصل 8: الحياة الاجتماعية"
    ),
  },
  {
    id: "chapter_9",
    category: "lesson",
    title: "الفصل 9: العادات والاحتفالات (Customs & Celebrations)",
    description: "مفردات العادات والاحتفالات، جمل الوصل غير المحددة، والأفعال المتبوعة بالمصدر.",
    questions: convertJSONQuestions(
      ch9Json,
      DIFFICULTY,
      1,
      "الفصل 9: العادات والاحتفالات"
    ),
  },
  {
    id: "chapter_10",
    category: "lesson",
    title: "الفصل 10: العلوم والتقنية (Science & Technology)",
    description: "المصطلحات العلمية، الجمل الشرطية الافتراضية، واستخدامات المبني للمجهول.",
    questions: convertJSONQuestions(
      ch10Json,
      DIFFICULTY,
      1,
      "الفصل 10: العلوم والتقنية"
    ),
  },
];

export const level2Questions = buildComprehensiveQuestions(lessonTests);

export const level2Tests: TestInfo[] = [
  {
    id: "comprehensive",
    title: "الاختبار الشامل (Level 2)",
    description: "بنك شامل يغطي جميع فصول المستوى الثاني (10 فصول، 100 سؤال) مع شرح عربي تفصيلي.",
    questions: level2Questions,
  },
  ...lessonTests,
];
