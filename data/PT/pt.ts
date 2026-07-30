import { TestInfo } from "../../types";
import { convertJSONQuestions } from "../helpers";

import placementTestJson from "./أختبار تحديد مستوى _PT/Placement Test.json";
import toBeJson from "./To be افعال.json";
import prepositionsJson from "./احرف الجر.json";
import comparisonsJson from "./المقارنة والتفضيل.json";
import irregularVerbsJson from "./(الأفعال الشاذة).json";
import passiveVoiceJson from "./pasive voice المبني للمجهول.json";

export const ptTests: TestInfo[] = [
  {
    id: "comprehensive",
    title: "الاختبار الشامل (Placement Test)",
    questions: convertJSONQuestions(placementTestJson, "Placement Test"),
  },
  {
    id: "to_be",
    title: "أفعال To Be",
    questions: convertJSONQuestions(toBeJson, "Placement Test"),
  },
  {
    id: "prepositions",
    title: "حروف الجر (Prepositions)",
    questions: convertJSONQuestions(prepositionsJson, "Placement Test"),
  },
  {
    id: "comparisons",
    title: "المقارنة والتفضيل (Comparisons & Superlatives)",
    questions: convertJSONQuestions(comparisonsJson, "Placement Test"),
  },
  {
    id: "irregular_verbs",
    title: "الأفعال الشاذة (Irregular Verbs)",
    questions: convertJSONQuestions(irregularVerbsJson, "Placement Test"),
  },
  {
    id: "passive_voice",
    title: "المبني للمجهول (Passive Voice)",
    questions: convertJSONQuestions(passiveVoiceJson, "Placement Test"),
  },
];

export const ptQuestions = convertJSONQuestions(placementTestJson, "Placement Test");
