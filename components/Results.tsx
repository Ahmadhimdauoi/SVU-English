import React, { useState, useMemo } from 'react';
import { TestResult, Question } from '../types';
import { CoursePromo } from './CoursePromo';

interface ResultsProps {
  result: TestResult;
  questions: Question[];
  levelId?: number | null;
  onRestart: () => void;
  onOpenPromo?: () => void;
}

type ReviewFilter = 'all' | 'wrong' | 'skipped' | 'correct';

const Results: React.FC<ResultsProps> = ({
  result,
  questions,
  levelId,
  onRestart,
  onOpenPromo,
}) => {
  const [reviewMode, setReviewMode] = useState(false);
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const getPerformanceMessage = () => {
    if (result.percentage >= 80) return "Excellent! You have a high level of proficiency.";
    if (result.percentage >= 60) return "Good job! You are at an Intermediate level.";
    if (result.percentage >= 40) return "Fair. You might need some review of the basics.";
    return "Keep practicing. You are at the Beginner level.";
  };

  const counts = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let skipped = 0;
    for (const q of questions) {
      const userAns = result.userAnswers[q.id];
      if (!userAns) skipped++;
      else if (userAns === q.answer) correct++;
      else wrong++;
    }
    return { all: questions.length, correct, wrong, skipped };
  }, [questions, result.userAnswers]);

  const indexedQuestions = useMemo(
    () =>
      questions
        .map((q, idx) => ({ q, originalIndex: idx }))
        .filter(({ q }) => {
          const userAns = result.userAnswers[q.id];
          if (filter === 'correct') return userAns === q.answer;
          if (filter === 'wrong') return Boolean(userAns) && userAns !== q.answer;
          if (filter === 'skipped') return !userAns;
          return true;
        }),
    [questions, result.userAnswers, filter]
  );

  return (
    <div className="max-w-4xl mx-auto w-full pb-10 sm:pb-20">
      {!reviewMode ? (
        <>
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden border border-slate-100">
            <div className="bg-blue-900 py-8 px-4 sm:py-12 sm:px-8 text-center text-white">
              <h2 className="text-sm sm:text-base md:text-lg uppercase tracking-widest font-bold opacity-80 mb-2">Test Completed</h2>
              <div className="text-5xl sm:text-6xl md:text-8xl font-black mb-3 sm:mb-4 flex items-center justify-center gap-1">
                {result.score}<span className="text-xl sm:text-2xl opacity-60">/{result.total}</span>
              </div>
              <p className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
                {result.grade} Level ({result.percentage}%)
              </p>
              <div className="w-full max-w-xs sm:max-w-md mx-auto h-2 sm:h-3 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400" style={{ width: `${result.percentage}%` }} />
              </div>
            </div>

            <div className="p-6 sm:p-10 text-center">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mb-2">Performance Summary</h3>
              <p className="text-sm sm:text-base md:text-lg text-slate-600 mb-6 sm:mb-8">
                {getPerformanceMessage()}
              </p>

              <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mb-8 text-center" dir="rtl">
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                  <div className="text-lg sm:text-2xl font-black text-emerald-700">{counts.correct}</div>
                  <div className="text-xs font-bold text-emerald-600">صحيحة</div>
                </div>
                <div className="p-3 rounded-xl bg-red-50 border border-red-100">
                  <div className="text-lg sm:text-2xl font-black text-red-700">{counts.wrong}</div>
                  <div className="text-xs font-bold text-red-600">خاطئة</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-lg sm:text-2xl font-black text-slate-700">{counts.skipped}</div>
                  <div className="text-xs font-bold text-slate-500">متروكة</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <button
                  type="button"
                  onClick={() => {
                    setFilter(counts.wrong > 0 ? 'wrong' : 'all');
                    setReviewMode(true);
                  }}
                  className="px-6 py-3 sm:px-8 sm:py-4 border-2 border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-all active:scale-95 text-sm sm:text-base"
                >
                  Review Answers
                </button>
                <button
                  type="button"
                  onClick={onRestart}
                  className="px-6 py-3 sm:px-8 sm:py-4 bg-blue-900 text-white font-bold rounded-xl shadow-lg hover:bg-blue-800 transition-all active:scale-95 text-sm sm:text-base"
                >
                  Back to Tests
                </button>
              </div>
            </div>
          </div>

          <CoursePromo
            variant="results"
            levelId={levelId}
            percentage={result.percentage}
            onOpenDetails={onOpenPromo}
          />
        </>
      ) : (
        <div className="space-y-6 px-1 sm:px-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 text-right sm:text-left">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Review Mode</h2>
              <p className="text-xs sm:text-sm text-slate-500">Analyze your performance question by question</p>
            </div>
            <button
              type="button"
              onClick={() => setReviewMode(false)}
              className="self-start sm:self-auto px-3 py-1.5 sm:px-4 sm:py-2 text-blue-900 font-bold hover:bg-blue-50 rounded-lg transition-all text-xs sm:text-sm"
            >
              Back to Summary
            </button>
          </div>

          <div className="flex flex-wrap gap-2" dir="rtl">
            {(
              [
                { id: 'all', label: `الكل (${counts.all})` },
                { id: 'wrong', label: `الخاطئة (${counts.wrong})` },
                { id: 'skipped', label: `المتروكة (${counts.skipped})` },
                { id: 'correct', label: `الصحيحة (${counts.correct})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  filter === tab.id
                    ? 'bg-blue-900 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {indexedQuestions.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500 font-semibold" dir="rtl">
              لا توجد أسئلة ضمن هذا التصنيف.
            </div>
          ) : (
            indexedQuestions.map(({ q, originalIndex }) => {
              const userAns = result.userAnswers[q.id];
              const isCorrect = userAns === q.answer;

              return (
                <div key={q.id} className="bg-white p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
                  <div className={`absolute top-0 left-0 w-1.5 sm:w-2 h-full ${isCorrect ? 'bg-emerald-500' : 'bg-red-500'}`} />
                  <div className="flex items-start gap-3 sm:gap-4">
                    <span className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-xs sm:text-sm">
                      {originalIndex + 1}
                    </span>
                    <div className="flex-grow">
                      {q.topic && (
                        <div className="mb-2" dir="rtl">
                          <span className="inline-block px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px] font-bold">
                            {q.topic}
                          </span>
                        </div>
                      )}
                      <h4 className="text-lg font-semibold text-slate-800 mb-4">{q.question}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {q.options.map((opt, oIdx) => {
                          const isUserChoice = opt === userAns;
                          const isCorrectAnswer = opt === q.answer;

                          let classes = "p-3 rounded-lg border text-sm font-medium ";
                          if (isCorrectAnswer) classes += "bg-emerald-50 border-emerald-200 text-emerald-700";
                          else if (isUserChoice && !isCorrect) classes += "bg-red-50 border-red-200 text-red-700";
                          else classes += "bg-slate-50 border-slate-100 text-slate-500";

                          return (
                            <div key={oIdx} className={classes}>
                              <div className="flex justify-between items-center gap-2">
                                <span>{opt}</span>
                                {isCorrectAnswer && <span className="text-[10px] uppercase font-black px-1.5 py-0.5 bg-emerald-100 rounded shrink-0">Correct</span>}
                                {isUserChoice && !isCorrect && <span className="text-[10px] uppercase font-black px-1.5 py-0.5 bg-red-100 rounded shrink-0">Your Answer</span>}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      {q.explanation && (
                        <div className="mt-4 p-4 bg-blue-50/50 border border-blue-100 rounded-xl text-right" dir="rtl">
                          <div className="flex gap-2 items-start">
                            <span className="bg-blue-900 text-white rounded-full p-1 text-[10px] leading-none select-none font-black shrink-0 mt-0.5">ℹ</span>
                            <div>
                              <span className="font-bold text-blue-900 block mb-1 text-sm">الشرح والتوضيح:</span>
                              <p className="text-sm text-slate-700 leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        </div>
                      )}
                      {!userAns && <p className="mt-3 text-sm text-red-500 font-bold">You skipped this question.</p>}
                    </div>
                  </div>
                </div>
              );
            })
          )}

          <button
            type="button"
            onClick={onRestart}
            className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl mt-8 hover:bg-slate-800 transition-all shadow-xl"
          >
            Start New Test
          </button>
        </div>
      )}
    </div>
  );
};

export default Results;
