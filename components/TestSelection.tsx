import React, { useState, useMemo } from "react";
import { QuizSettings, TestInfo } from "../types";
import { getLevelProgress } from "../utils/storage";

interface TestSelectionProps {
  levelId: number;
  levelTitle: string;
  levelDesc: string;
  tests: TestInfo[];
  quizSettings: QuizSettings;
  onChangeSettings: (settings: QuizSettings) => void;
  onSelectTest: (test: TestInfo, questionLimit?: number) => void;
  onBack?: () => void;
}

const QUICK_COMPREHENSIVE_LIMIT = 30;

type CategoryFilter = "all" | "lesson" | "model";

const TestSelection: React.FC<TestSelectionProps> = ({
  levelId,
  levelTitle,
  levelDesc,
  tests,
  quizSettings,
  onChangeSettings,
  onSelectTest,
  onBack,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const levelProgress = useMemo(() => getLevelProgress(levelId), [levelId]);

  const hasModels = useMemo(
    () => tests.some((t) => t.category === "model"),
    [tests]
  );

  const categoryCounts = useMemo(() => {
    const lessons = tests.filter((t) => t.id !== "comprehensive" && t.category !== "model").length;
    const models = tests.filter((t) => t.category === "model").length;
    return { all: tests.length, lessons, models };
  }, [tests]);

  // Sort tests so that "الاختبار الشامل" (comprehensive) comes first
  const sortedTests = [...tests].sort((a, b) => {
    if (a.id === "comprehensive") return -1;
    if (b.id === "comprehensive") return 1;
    return 0;
  });

  // Filter tests based on category and query across title and description
  const filteredTests = sortedTests.filter((test) => {
    if (hasModels && categoryFilter === "lesson") {
      if (test.id === "comprehensive" || test.category === "model") return false;
    } else if (hasModels && categoryFilter === "model") {
      if (test.category !== "model") return false;
    }

    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      test.title.toLowerCase().includes(q) ||
      (test.description && test.description.toLowerCase().includes(q))
    );
  });

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-2 sm:px-4 w-full">
      {onBack && (
        <div className="w-full max-w-4xl flex justify-start mb-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold text-slate-600 hover:text-blue-900 hover:bg-blue-50 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
            </svg>
            العودة للمستويات
          </button>
        </div>
      )}

      <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-blue-50 rounded-full">
        <svg
          className="w-10 h-10 sm:w-12 sm:h-12 text-blue-900"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
          />
        </svg>
      </div>

      <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 mb-2 tracking-tight">
        {levelTitle} ({levelDesc})
      </h1>
      <p className="text-sm sm:text-base md:text-lg text-slate-600 max-w-xl mb-6 font-medium">
        اختر الاختبار المناسب لك للبدء بالتدريب. يمكنك اختيار الاختبار الشامل أو التركيز على درس معين.
      </p>

      {/* Quiz Settings Bar */}
      <div
        className="w-full max-w-4xl mb-6 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-right"
        dir="rtl"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs sm:text-sm font-bold text-slate-700 ml-1">نظام الجلسة:</span>
          <button
            type="button"
            onClick={() => onChangeSettings({ ...quizSettings, mode: "exam" })}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
              quizSettings.mode === "exam"
                ? "bg-blue-900 text-white shadow-sm"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            اختبار رسمي (بمؤقت)
          </button>
          <button
            type="button"
            onClick={() => onChangeSettings({ ...quizSettings, mode: "study" })}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
              quizSettings.mode === "study"
                ? "bg-emerald-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            تدريب فوري (مع الشرح مباشرة)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
          <label className="inline-flex items-center gap-2 cursor-pointer select-none font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={quizSettings.shuffleOptions}
              onChange={(e) =>
                onChangeSettings({
                  ...quizSettings,
                  shuffleOptions: e.target.checked,
                })
              }
              className="w-4 h-4 accent-blue-900 rounded"
            />
            خلط الخيارات
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer select-none font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={quizSettings.shuffleQuestions}
              onChange={(e) =>
                onChangeSettings({
                  ...quizSettings,
                  shuffleQuestions: e.target.checked,
                })
              }
              className="w-4 h-4 accent-blue-900 rounded"
            />
            ترتيب عشوائي للأسئلة
          </label>
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="w-full max-w-md mb-4 relative px-2 sm:px-0">
        <input
          type="text"
          placeholder="ابحث عن درس أو نموذج أو قاعدة (مثال: المفردات، الكتابة)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-5 py-3 pr-11 text-slate-800 bg-white border-2 border-slate-200 focus:border-blue-900 rounded-xl focus:outline-none transition-all text-right shadow-sm placeholder:text-slate-400 font-semibold text-sm sm:text-base"
          dir="rtl"
        />
        <div className="absolute right-5 sm:right-3 top-1/2 -translate-y-1/2 text-slate-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="absolute left-5 sm:left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {hasModels && (
        <div className="flex flex-wrap justify-center gap-2 mb-6" dir="rtl">
          {(
            [
              { id: "all", label: `الكل (${categoryCounts.all})` },
              { id: "lesson", label: `الدروس (${categoryCounts.lessons})` },
              { id: "model", label: `النماذج والمراجعات (${categoryCounts.models})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategoryFilter(tab.id)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                categoryFilter === tab.id
                  ? "bg-blue-900 text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {filteredTests.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 w-full max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500">
          {filteredTests.map((test) => {
            const isComprehensive = test.id === "comprehensive";
            const supportsQuickSample =
              isComprehensive && test.questions.length > QUICK_COMPREHENSIVE_LIMIT + 5;
            const saved = levelProgress[test.id];
            const cardDesc =
              test.description ||
              (isComprehensive
                ? "اختبار تقييمي كامل يشمل جميع القواعد والمفردات المطلوبة لهذا المستوى."
                : "اختبار مخصص للتركيز والتدريب المكثف على هذه القاعدة اللغوية.");

            if (supportsQuickSample) {
              return (
                <div
                  key={test.id}
                  className="flex flex-col justify-between p-5 sm:p-6 rounded-xl border-2 border-blue-900 bg-blue-900 text-white md:col-span-2 shadow-sm text-right"
                  dir="rtl"
                >
                  <div className="w-full flex flex-wrap justify-between items-center gap-2 mb-3 sm:mb-4">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 text-[11px] sm:text-xs font-black uppercase rounded bg-white/20 text-white">
                        {test.questions.length} سؤالاً
                      </span>
                      {saved && (
                        <span className="px-2.5 py-1 text-[11px] sm:text-xs font-bold rounded bg-emerald-400/20 text-emerald-200">
                          أفضل نتيجة: {saved.bestPercentage}% ({saved.attempts})
                        </span>
                      )}
                    </div>
                    <span className="bg-amber-400 text-blue-950 px-2.5 py-0.5 text-[10px] font-black rounded uppercase tracking-wider">
                      موصى به
                    </span>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-lg sm:text-xl font-bold mb-1.5">{test.title}</h3>
                    <p className="text-xs sm:text-sm text-blue-100">{cardDesc}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectTest(test, QUICK_COMPREHENSIVE_LIMIT)}
                      className="flex-1 py-2.5 px-4 bg-amber-400 hover:bg-amber-300 text-blue-950 font-black rounded-lg transition-all text-xs sm:text-sm active:scale-95"
                    >
                      اختبار شامل سريع ({QUICK_COMPREHENSIVE_LIMIT} سؤالاً متوازناً)
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectTest(test)}
                      className="flex-1 py-2.5 px-4 bg-white/15 hover:bg-white/25 text-white font-bold rounded-lg transition-all text-xs sm:text-sm border border-white/20 active:scale-95"
                    >
                      تشغيل البنك الكامل ({test.questions.length} سؤالاً)
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <button
                key={test.id}
                type="button"
                onClick={() => onSelectTest(test)}
                dir="rtl"
                className={`flex flex-col justify-between p-5 sm:p-6 rounded-xl border-2 transition-all group shadow-sm text-right ${
                  isComprehensive
                    ? "border-blue-900 bg-blue-900 hover:bg-blue-800 text-white md:col-span-2"
                    : "border-slate-100 bg-white hover:border-blue-900 hover:bg-blue-50 text-slate-800"
                }`}
              >
                <div className="w-full flex flex-wrap justify-between items-center gap-2 mb-3 sm:mb-4">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 sm:px-3 sm:py-1 text-[11px] sm:text-xs font-black uppercase rounded ${
                        isComprehensive
                          ? "bg-white/20 text-white"
                          : "bg-blue-50 text-blue-900 group-hover:bg-blue-100"
                      }`}
                    >
                      {test.questions.length} سؤالاً
                    </span>
                    {saved && (
                      <span
                        className={`px-2 py-0.5 text-[11px] font-bold rounded ${
                          isComprehensive
                            ? "bg-emerald-400/20 text-emerald-200"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        أفضل: {saved.bestPercentage}%
                      </span>
                    )}
                  </div>
                  {isComprehensive ? (
                    <span className="bg-amber-400 text-blue-950 px-2 py-0.5 text-[9px] sm:text-[10px] font-black rounded uppercase tracking-wider animate-pulse">
                      موصى به
                    </span>
                  ) : test.category === "model" ? (
                    <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 px-2 py-0.5 text-[10px] font-bold rounded">
                      نموذج إضافي
                    </span>
                  ) : null}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold mb-1.5 sm:mb-2 group-hover:-translate-x-1 transition-transform">
                    {test.title}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm ${
                      isComprehensive ? "text-blue-100" : "text-slate-500"
                    }`}
                  >
                    {cardDesc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-10 animate-in fade-in duration-300">
          <div className="text-slate-300 mb-3 flex justify-center">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-700 mb-1">لم يتم العثور على أي نتائج</h3>
          <p className="text-xs sm:text-sm text-slate-400">حاول البحث باستخدام كلمات أخرى.</p>
        </div>
      )}
    </div>
  );
};

export default TestSelection;
