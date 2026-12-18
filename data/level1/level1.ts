import { TestInfo } from "../../types";
import { buildComprehensiveQuestions, convertJSONQuestions } from "../helpers";

import lesson1Json from "./level1_lesson_1_mcqs.json";
import lesson2Json from "./level1_lesson_2_mcqs.json";
import lesson3Json from "./level1_lesson_3_mcqs.json";
import lesson4Json from "./level1_lesson_4_mcqs.json";
import lesson5Json from "./level1_lesson_5_mcqs.json";
import lesson6Json from "./level1_lesson_6_mcqs.json";
import lesson7Json from "./level1_lesson_7_mcqs.json";
import lesson8Json from "./level1_lesson_8_mcqs.json";
import lesson9Json from "./level1_lesson_9_mcqs.json";
import lesson10Json from "./level1_lesson_10_mcqs.json";

import model1Json from "./video1_questions.json";
import model2Json from "./video_2_vocabulary_tests_mcqs.json";
import model3Json from "./video_3_summary_part1_5_mcqs.json";
import model4Json from "./video_4_summary_part6_10_mcqs.json";
import model5Json from "./video_5_grammar_quizzes_mcqs.json";
import model6Json from "./video_6_writing_grammar_mcqs.json";

const DIFFICULTY = "Elementary";

const lessonTests: TestInfo[] = [
  {
    id: "lesson_1",
    category: "lesson",
    title: "الدرس 1: أفعال الكينونة، حروف الجر والأسئلة (Verb Be & Prepositions)",
    description: "استخدامات فعل be، أدوات الاستفهام، حروف الجر للزمان والمكان، وThere is/are.",
    questions: convertJSONQuestions(
      lesson1Json,
      DIFFICULTY,
      1,
      "الدرس 1: فعل Be وحروف الجر"
    ),
  },
  {
    id: "lesson_2",
    category: "lesson",
    title: "الدرس 2: المضارع المستمر، المستقبل والتسوق (Present Continuous & Future)",
    description: "المضارع المستمر، التمييز بين Will وGoing to، وصف المواقع ومفردات التسوق.",
    questions: convertJSONQuestions(
      lesson2Json,
      DIFFICULTY,
      1,
      "الدرس 2: المضارع المستمر والمستقبل"
    ),
  },
  {
    id: "lesson_3",
    category: "lesson",
    title: "الدرس 3: المضارع البسيط وظروف التكرار (Simple Present & Frequency)",
    description: "تصريف المضارع البسيط، Do/Does وHave/Has، ظروف التكرار ومفردات العائلة.",
    questions: convertJSONQuestions(
      lesson3Json,
      DIFFICULTY,
      1,
      "الدرس 3: المضارع البسيط"
    ),
  },
  {
    id: "lesson_4",
    category: "lesson",
    title: "الدرس 4: الأفعال الناقصة والصحة والعيادات (Modals & Health Vocabulary)",
    description: "قواعد الأفعال الناقصة، النصيحة والعرض والطلب، ومفردات الصحة والعيادات.",
    questions: convertJSONQuestions(
      lesson4Json,
      DIFFICULTY,
      1,
      "الدرس 4: الأفعال الناقصة والصحة"
    ),
  },
  {
    id: "lesson_5",
    category: "lesson",
    title: "الدرس 5: الماضي البسيط وترتيب المفعولين (Simple Past & Objects)",
    description: "الماضي من be والأفعال المنتظمة، الأسئلة بـ Did، ترتيب المفعول المباشر وغير المباشر.",
    questions: convertJSONQuestions(
      lesson5Json,
      DIFFICULTY,
      1,
      "الدرس 5: الماضي البسيط"
    ),
  },
  {
    id: "lesson_6",
    category: "lesson",
    title: "الدرس 6: الأفعال الشاذة والموافقة ونظريات النوم (Irregular Past & Sleep)",
    description: "الأفعال الشاذة في الماضي، الموافقة بـ too وeither، أفعال الربط ونظريات النوم والأحلام.",
    questions: convertJSONQuestions(
      lesson6Json,
      DIFFICULTY,
      1,
      "الدرس 6: الأفعال الشاذة والموافقة"
    ),
  },
  {
    id: "lesson_7",
    category: "lesson",
    title: "الدرس 7: الماضي المستمر والتخصصات والمهن (Past Continuous & Professions)",
    description: "الماضي المستمر مع while، المقارنة مع العادات، ومفردات التخصصات الأكاديمية والمهن.",
    questions: convertJSONQuestions(
      lesson7Json,
      DIFFICULTY,
      1,
      "الدرس 7: الماضي المستمر والمهن"
    ),
  },
  {
    id: "lesson_8",
    category: "lesson",
    title: "الدرس 8: المعدود، الكميات ومفردات المطبخ (Quantities, Plurals & Cooking)",
    description: "الجموع الشاذة، وحدات القياس، How many/much، أفعال الطبخ ومفردات التغذية.",
    questions: convertJSONQuestions(
      lesson8Json,
      DIFFICULTY,
      1,
      "الدرس 8: الكميات والمطبخ"
    ),
  },
  {
    id: "lesson_9",
    category: "lesson",
    title: "الدرس 9: الصفات، المقارنة ومفردات السفر (Comparatives, Adjectives & Travel)",
    description: "الصفات المنتهية بـ ing/ed، المقارنة والتفضيل، اشتقاق الكلمات ومفردات السفر والطيران.",
    questions: convertJSONQuestions(
      lesson9Json,
      DIFFICULTY,
      1,
      "الدرس 9: المقارنة ومفردات السفر"
    ),
  },
  {
    id: "lesson_10",
    category: "lesson",
    title: "الدرس 10: المضارع التام، المبني للمجهول والبيئة (Present Perfect, Passive & Environment)",
    description: "التصريف الثالث V3، المضارع التام، المبني للمجهول في الحاضر البسيط ومفردات البيئة.",
    questions: convertJSONQuestions(
      lesson10Json,
      DIFFICULTY,
      1,
      "الدرس 10: المضارع التام والبيئة"
    ),
  },
];

const modelTests: TestInfo[] = [
  {
    id: "model_1_exam_review",
    category: "model",
    title: "نموذج 1: المراجعة الشاملة لقواعد المستوى الأول (Exam Review)",
    description: "أسئلة امتحانية متنوعة تغطي الماضي البسيط والمستمر، Used to، المضارع التام، المبني للمجهول والمحددات.",
    questions: convertJSONQuestions(
      model1Json,
      DIFFICULTY,
      1,
      "نموذج 1: المراجعة الشاملة"
    ),
  },
  {
    id: "model_2_vocabulary",
    category: "model",
    title: "نموذج 2: اختبارات المفردات الشاملة Ch1–Ch10 (Vocabulary Bank)",
    description: "بنك مفردات متكامل لجميع وحدات المستوى الأول (من الوحدة 1 إلى الوحدة 10) مع الشرح العربي.",
    questions: convertJSONQuestions(
      model2Json,
      DIFFICULTY,
      1,
      "نموذج 2: المفردات الشاملة"
    ),
  },
  {
    id: "model_3_summary_1_5",
    category: "model",
    title: "نموذج 3: ملخص ومراجعة الوحدات 1–5 (Summary Part 1)",
    description: "اختبار تجميعي مركز للوحدات الخمس الأولى: فعل Be، المضارع المستمر والبسيط، الناقصة، والماضي البسيط.",
    questions: convertJSONQuestions(
      model3Json,
      DIFFICULTY,
      1,
      "نموذج 3: ملخص الوحدات 1–5"
    ),
  },
  {
    id: "model_4_summary_6_10",
    category: "model",
    title: "نموذج 4: ملخص ومراجعة الوحدات 6–10 (Summary Part 2)",
    description: "اختبار تجميعي مركز للوحدات الخمس الثانية: الشاذة، الماضي المستمر، الكميات، المقارنة والمضارع التام.",
    questions: convertJSONQuestions(
      model4Json,
      DIFFICULTY,
      1,
      "نموذج 4: ملخص الوحدات 6–10"
    ),
  },
  {
    id: "model_5_grammar_quizzes",
    category: "model",
    title: "نموذج 5: كويزات القواعد المكثفة Ch1–Ch10 (Grammar Quizzes)",
    description: "أكبر بنك كويزات قواعدي مقسم على جميع الفصول (114 سؤالاً تدريبياً شاملاً).",
    questions: convertJSONQuestions(
      model5Json,
      DIFFICULTY,
      1,
      "نموذج 5: كويزات القواعد"
    ),
  },
  {
    id: "model_6_writing",
    category: "model",
    title: "نموذج 6: أساسيات الكتابة، التهجئة والترقيم (Writing & Mechanics)",
    description: "بناء الجملة الصحيحة، الأحرف الكبيرة، علامات الترقيم، التهجئة، وكتابة النماذج والرسائل.",
    questions: convertJSONQuestions(
      model6Json,
      DIFFICULTY,
      1,
      "نموذج 6: الكتابة والتهجئة"
    ),
  },
];

const allTests = [...lessonTests, ...modelTests];

export const level1Questions = buildComprehensiveQuestions(allTests);

export const level1Tests: TestInfo[] = [
  {
    id: "comprehensive",
    title: "الاختبار الشامل المدمج (Level 1)",
    description: "بنك شامل يدمج جميع الدروس (10 دروس) والنماذج الجديدة (6 نماذج) بدون تكرار مع شرح عربي تفصيلي.",
    questions: level1Questions,
  },
  ...allTests,
];
