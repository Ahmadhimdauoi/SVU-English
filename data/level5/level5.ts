import { TestInfo } from "../../types";
import { buildComprehensiveQuestions, convertJSONQuestions } from "../helpers";

import lesson1Json from "./lesson_1_2_business_grammar_mcqs.json";
import lesson2Json from "./lesson_2_2_business_grammar_mcqs.json";
import lesson3Json from "./lesson_3_english_grammar_mcqs.json";
import lesson4Json from "./lesson_4_business_grammar_mcqs.json";
import lesson5Json from "./lesson_5_english_grammar_mcqs.json";
import lesson6Json from "./lesson_6_global_trade_mcqs.json";

const DIFFICULTY = "Advanced";

const lessonTests: TestInfo[] = [
  {
    id: "lesson_1",
    title: "الدرس 1: الأفعال اللازمة والمتعدية في الأعمال (Business Verbs & Contracts)",
    description: "تشخيص الأفعال اللازمة والمتعدية والهجينة، أفعال الربط في العقود، وقاعدة تبديل المفعولين.",
    questions: convertJSONQuestions(
      lesson1Json,
      DIFFICULTY,
      1,
      "الدرس 1: أفعال الأعمال والعقود"
    ),
  },
  {
    id: "lesson_2",
    title: "الدرس 2: أفعال التوجيه الإداري ومصطلحات التسويق (Directing Verbs & Marketing)",
    description: "تراكيب أفعال التوجيه والمنع، النفي والمبني للمجهول، ومصطلحات التسويق واشتقاق الكلمات.",
    questions: convertJSONQuestions(
      lesson2Json,
      DIFFICULTY,
      1,
      "الدرس 2: التوجيه الإداري والتسويق"
    ),
  },
  {
    id: "lesson_3",
    title: "الدرس 3: المصدر والمبتدأ ومفردات السفر (Gerunds, Dummy It & Travel)",
    description: "استخدام Gerund/Infinitive كفاعل وتتمة، جمل التعجب، ومفردات السفر والفرق بين البريطانية والأمريكية.",
    questions: convertJSONQuestions(
      lesson3Json,
      DIFFICULTY,
      1,
      "الدرس 3: المصدر ومفردات السفر"
    ),
  },
  {
    id: "lesson_4",
    title: "الدرس 4: المستقبل، العقود وإدارة العمليات (Business Future & Operations)",
    description: "أزمنة المستقبل المهنية، صيغ العقود النشطة والمجهولة، مصطلحات الشحن، وإدارة الموارد البشرية.",
    questions: convertJSONQuestions(
      lesson4Json,
      DIFFICULTY,
      1,
      "الدرس 4: المستقبل وإدارة العمليات"
    ),
  },
  {
    id: "lesson_5",
    title: "الدرس 5: الماضي التام والكلام المنقول (Past Perfect & Reported Thought)",
    description: "الماضي التام والتام المستمر، تحويل الأزمنة والظروف في الأفكار المنقولة، وترتيب جمل Wh.",
    questions: convertJSONQuestions(
      lesson5Json,
      DIFFICULTY,
      1,
      "الدرس 5: الماضي التام والكلام المنقول"
    ),
  },
  {
    id: "lesson_6",
    title: "الدرس 6: التجارة الدولية والاعتمادات والتفاوض (Global Trade, L/C & Negotiation)",
    description: "التجارة الكلية، الاعتماد المستندي (L/C)، شروط الشحن الدولية، وبوليصة الشحن ولغة التفاوض.",
    questions: convertJSONQuestions(
      lesson6Json,
      DIFFICULTY,
      1,
      "الدرس 6: التجارة الدولية والتفاوض"
    ),
  },
];

export const level5Questions = buildComprehensiveQuestions(lessonTests);

export const level5Tests: TestInfo[] = [
  {
    id: "comprehensive",
    title: "الاختبار الشامل (Level 5)",
    description: "بنك شامل يغطي جميع دروس المستوى الخامس (الأعمال والتجارة الدولية) مع شرح عربي تفصيلي.",
    questions: level5Questions,
  },
  ...lessonTests,
];
