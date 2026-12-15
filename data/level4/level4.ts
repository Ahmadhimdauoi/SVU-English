import { TestInfo } from "../../types";
import { buildComprehensiveQuestions, convertJSONQuestions } from "../helpers";

import lesson1Json from "./lesson_1_english_grammar_mcqs.json";
import lesson2Json from "./lesson_2_english_grammar_mcqs.json";
import lesson3Json from "./lesson_3_english_grammar_mcqs.json";
import lesson4Json from "./lesson_4_english_grammar_mcqs.json";
import lesson5Json from "./lesson_5_english_grammar_mcqs.json";
import lesson6Json from "./lesson_6_english_grammar_mcqs.json";
import lesson7Json from "./lesson_7_english_grammar_mcqs.json";
import lesson8Json from "./lesson_8_english_grammar_mcqs.json";
import lesson9Json from "./lesson_9_english_grammar_mcqs.json";
import lesson10Json from "./lesson_10_english_grammar_mcqs.json";

const DIFFICULTY = "Upper-Intermediate";

const lessonTests: TestInfo[] = [
  {
    id: "lesson_1",
    title: "الدرس 1: بنية الجملة، الربط والحذف (Sentence Structure & Ellipsis)",
    description: "الفاعل، أفعال الربط، الجمل المركبة والمعقدة، الحذف والاستبدال، ومفردات الوحدة.",
    questions: convertJSONQuestions(
      lesson1Json,
      DIFFICULTY,
      1,
      "الدرس 1: بنية الجملة والربط"
    ),
  },
  {
    id: "lesson_2",
    title: "الدرس 2: أنواع الجمل، الأسئلة والمضارع المستمر (Questions & Stative Verbs)",
    description: "التعجب والأمر، أسئلة الفاعل والمفعول، أفعال الحالة، ظروف التكرار وترتيب الأحداث.",
    questions: convertJSONQuestions(
      lesson2Json,
      DIFFICULTY,
      1,
      "الدرس 2: أنواع الجمل والأسئلة"
    ),
  },
  {
    id: "lesson_3",
    title: "الدرس 3: الماضي المستمر، أفعال التأثير والجمل المختصرة (Past Continuous & Non-finite)",
    description: "الماضي المستمر والبسيط، أدوات الربط الزمنية، أفعال التأثير، واختصار الجمل بـ Having + V3.",
    questions: convertJSONQuestions(
      lesson3Json,
      DIFFICULTY,
      1,
      "الدرس 3: الماضي المستمر وأفعال التأثير"
    ),
  },
  {
    id: "lesson_4",
    title: "الدرس 4: أزمنة المستقبل والسببية (Future Tenses & Causatives)",
    description: "المستقبل البسيط والمستمر والتام، السببية النشطة والمجهولة، وترتيب الصفات.",
    questions: convertJSONQuestions(
      lesson4Json,
      DIFFICULTY,
      1,
      "الدرس 4: أزمنة المستقبل والسببية"
    ),
  },
  {
    id: "lesson_5",
    title: "الدرس 5: الماضي التام، الكلام المنقول وجمل Wh (Past Perfect & Reported Thought)",
    description: "الماضي التام والتام المستمر، تحويل الأزمنة في الأفكار المنقولة، وترتيب جمل Wh.",
    questions: convertJSONQuestions(
      lesson5Json,
      DIFFICULTY,
      1,
      "الدرس 5: الماضي التام والكلام المنقول"
    ),
  },
  {
    id: "lesson_6",
    title: "الدرس 6: السبب والنتيجة وأدوات الربط (Cause & Result Connectors)",
    description: "التمييز بين أدوات الربط الجملية والاسمية، أفعال السبب والنتيجة، واستراتيجيات الحل.",
    questions: convertJSONQuestions(
      lesson6Json,
      DIFFICULTY,
      1,
      "الدرس 6: السبب والنتيجة"
    ),
  },
  {
    id: "lesson_7",
    title: "الدرس 7: الأفعال الناقصة والطلبات والتفضيل (Modal Auxiliaries & Preferences)",
    description: "الاستطاعة، التوقع، الطلبات والاستئذان بـ Would you mind، والتفضيل والندم في الماضي.",
    questions: convertJSONQuestions(
      lesson7Json,
      DIFFICULTY,
      1,
      "الدرس 7: الأفعال الناقصة والطلبات"
    ),
  },
  {
    id: "lesson_8",
    title: "الدرس 8: المبني للمجهول والتسمية الأكاديمية (Passive Voice & Nominalisation)",
    description: "المبني للمجهول المتقدم، Anticipatory It، تحويل الجمل إلى أسماء، والمفردات الأكاديمية.",
    questions: convertJSONQuestions(
      lesson8Json,
      DIFFICULTY,
      1,
      "الدرس 8: المبني للمجهول والأكاديمي"
    ),
  },
  {
    id: "lesson_9",
    title: "الدرس 9: الإلزام، الاستنتاج والأفعال المركبة (Obligation, Deduction & Phrasals)",
    description: "الإلزام والمنع، الاستنتاج في الحاضر والماضي، صيغ الندم، والأفعال المركبة مع with/from.",
    questions: convertJSONQuestions(
      lesson9Json,
      DIFFICULTY,
      1,
      "الدرس 9: الإلزام والاستنتاج"
    ),
  },
  {
    id: "lesson_10",
    title: "الدرس 10: المحددات، أدوات التعريف والمصدر (Quantifiers, Articles & Gerunds)",
    description: "المحددات الكمية، أدوات التعريف والتنكير، الفروق الدلالية للمصدر والـ Gerund، وأفعال الحواس.",
    questions: convertJSONQuestions(
      lesson10Json,
      DIFFICULTY,
      1,
      "الدرس 10: المحددات والمصدر"
    ),
  },
];

export const level4Questions = buildComprehensiveQuestions(lessonTests);

export const level4Tests: TestInfo[] = [
  {
    id: "comprehensive",
    title: "الاختبار الشامل (Level 4)",
    description: "بنك شامل يغطي جميع دروس المستوى الرابع (10 دروس) مع شرح عربي تفصيلي لكل سؤال.",
    questions: level4Questions,
  },
  ...lessonTests,
];
