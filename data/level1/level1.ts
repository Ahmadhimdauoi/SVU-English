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

const DIFFICULTY = "Elementary";

const lessonTests: TestInfo[] = [
  {
    id: "lesson_1",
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

export const level1Questions = buildComprehensiveQuestions(lessonTests);

export const level1Tests: TestInfo[] = [
  {
    id: "comprehensive",
    title: "الاختبار الشامل (Level 1)",
    description: "بنك شامل يغطي جميع دروس المستوى الأول (10 دروس) مع شرح عربي تفصيلي لكل سؤال.",
    questions: level1Questions,
  },
  ...lessonTests,
];
