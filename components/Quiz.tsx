import React, { useState, useMemo } from 'react';
import { Question, QuizMode } from '../types';
import Timer from './Timer';

interface QuizProps {
  questions: Question[];
  mode?: QuizMode;
  onComplete: (userAnswers: Record<number, string>) => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, mode = 'exam', onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showNavigator, setShowNavigator] = useState(false);

  const currentQuestion = questions[currentIndex];
  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);

  // Dynamic timer: 60s per question, clamped between 5 min and 2 hours
  const timerSeconds = useMemo(
    () => Math.max(300, Math.min(7200, questions.length * 60)),
    [questions.length]
  );

  if (!currentQuestion) {
    return (
      <div className="max-w-xl mx-auto text-center py-12 bg-white rounded-2xl border border-slate-200 p-8">
        <p className="text-slate-600 font-semibold">لا توجد أسئلة متاحة في هذا الاختبار.</p>
      </div>
    );
  }

  const selectedAnswer = answers[currentQuestion.id];
  const isAnswered = selectedAnswer !== undefined;
  const isStudyMode = mode === 'study';
  const showInstantFeedback = isStudyMode && isAnswered;

  const handleSelect = (option: string) => {
    // In study mode, lock answer once chosen so score stays accurate after seeing explanation
    if (isStudyMode && isAnswered) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: option,
    }));
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onComplete(answers);
    }
  };

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const getLevelLabel = (label: string) => {
    switch (label) {
      case 'Elementary':
        return { text: 'Elementary', color: 'bg-green-100 text-green-700' };
      case 'Pre-Intermediate':
        return { text: 'Pre-Intermediate', color: 'bg-blue-100 text-blue-700' };
      case 'Intermediate':
        return { text: 'Intermediate', color: 'bg-indigo-100 text-indigo-700' };
      case 'Upper-Intermediate':
        return { text: 'Upper-Intermediate', color: 'bg-orange-100 text-orange-700' };
      case 'Advanced':
        return { text: 'Advanced', color: 'bg-purple-100 text-purple-700' };
      case 'Placement Test':
        return { text: 'Placement Test', color: 'bg-amber-100 text-amber-800' };
      default:
        return { text: label, color: 'bg-slate-100 text-slate-700' };
    }
  };

  const levelInfo = getLevelLabel(currentQuestion.difficulty_label);
  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto w-full">
      <div className="sticky top-0 bg-white/85 backdrop-blur-md z-10 py-3 sm:py-4 border-b border-slate-100 mb-4 sm:mb-8 flex flex-col gap-3 sm:gap-4 px-2 sm:px-3 rounded-b-xl">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="text-xs sm:text-sm md:text-base text-slate-500 font-medium">
              Question <span className="text-slate-900 font-bold">{currentIndex + 1}</span> of {questions.length}
            </div>
            <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tight ${levelInfo.color}`}>
              {levelInfo.text}
            </span>
            {currentQuestion.topic && (
              <span
                className="px-2 py-0.5 rounded text-[10px] sm:text-xs font-bold bg-slate-100 text-slate-700"
                dir="rtl"
              >
                {currentQuestion.topic}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowNavigator((prev) => !prev)}
              className="px-2.5 py-1.5 rounded-full text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              title="عرض خريطة الأسئلة"
            >
              {answeredCount}/{questions.length}
            </button>
            {isStudyMode ? (
              <span
                className="px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800"
                dir="rtl"
              >
                وضع التدريب الفوري
              </span>
            ) : (
              <Timer
                initialSeconds={timerSeconds}
                onTimeUp={() => onComplete(answers)}
              />
            )}
          </div>
        </div>

        <div className="w-full bg-slate-100 h-1.5 sm:h-2 rounded-full overflow-hidden">
          <div
            className="bg-blue-900 h-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {showNavigator && (
          <div className="pt-2 border-t border-slate-100 max-h-40 overflow-y-auto">
            <div className="flex flex-wrap gap-1.5">
              {questions.map((q, idx) => {
                const answered = answers[q.id] !== undefined;
                const isCurrent = idx === currentIndex;
                let btnStyle = 'bg-slate-100 text-slate-600 hover:bg-slate-200';
                if (isCurrent) {
                  btnStyle = 'bg-blue-900 text-white ring-2 ring-blue-300';
                } else if (isStudyMode && answered) {
                  btnStyle =
                    answers[q.id] === q.answer
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-red-100 text-red-700';
                } else if (answered) {
                  btnStyle = 'bg-blue-100 text-blue-900 font-bold';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setShowNavigator(false);
                    }}
                    className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all ${btnStyle}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-8 mb-4 sm:mb-8 transition-all duration-300">
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-800 mb-5 sm:mb-8 leading-snug">
          {currentQuestion.question}
        </h2>

        <div className="space-y-3 sm:space-y-4">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedAnswer === option;
            const isCorrectOption = option === currentQuestion.answer;

            let cardClasses =
              'border-slate-100 bg-slate-50/50 text-slate-700 hover:border-slate-200 hover:bg-slate-50';
            let radioBorder = 'border-slate-300 group-hover:border-slate-400';
            let dotColor = 'bg-blue-900';

            if (showInstantFeedback) {
              if (isCorrectOption) {
                cardClasses = 'border-emerald-500 bg-emerald-50 text-emerald-900 shadow-sm';
                radioBorder = 'border-emerald-600';
                dotColor = 'bg-emerald-600';
              } else if (isSelected && !isCorrectOption) {
                cardClasses = 'border-red-400 bg-red-50 text-red-800 shadow-sm';
                radioBorder = 'border-red-500';
                dotColor = 'bg-red-500';
              } else {
                cardClasses = 'border-slate-100 bg-slate-50/40 text-slate-400';
              }
            } else if (isSelected) {
              cardClasses = 'border-blue-900 bg-blue-50 text-blue-900 shadow-sm';
              radioBorder = 'border-blue-900';
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelect(option)}
                disabled={showInstantFeedback}
                className={`w-full text-left p-3.5 sm:p-5 rounded-lg sm:rounded-xl border-2 transition-all flex items-center justify-between gap-3 sm:gap-4 group ${cardClasses}`}
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div
                    className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${radioBorder}`}
                  >
                    {(isSelected || (showInstantFeedback && isCorrectOption)) && (
                      <div className={`w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full ${dotColor}`} />
                    )}
                  </div>
                  <span className="font-medium text-sm sm:text-base">{option}</span>
                </div>

                {showInstantFeedback && isCorrectOption && (
                  <span className="text-[10px] sm:text-xs font-black uppercase px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded shrink-0">
                    Correct
                  </span>
                )}
                {showInstantFeedback && isSelected && !isCorrectOption && (
                  <span className="text-[10px] sm:text-xs font-black uppercase px-2 py-0.5 bg-red-100 text-red-700 rounded shrink-0">
                    Your Answer
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {showInstantFeedback && (
          <div className="mt-6 space-y-3" dir="rtl">
            <div
              className={`px-4 py-2.5 rounded-xl font-bold text-sm flex items-center justify-between ${
                selectedAnswer === currentQuestion.answer
                  ? 'bg-emerald-100/70 text-emerald-900'
                  : 'bg-red-100/70 text-red-900'
              }`}
            >
              <span>
                {selectedAnswer === currentQuestion.answer
                  ? 'إجابة صحيحة! أحسنت.'
                  : 'إجابة غير صحيحة — راجع التوضيح أدناه.'}
              </span>
            </div>

            {currentQuestion.explanation && (
              <div className="p-4 bg-blue-50/70 border border-blue-100 rounded-xl text-right">
                <div className="flex gap-2 items-start">
                  <span className="bg-blue-900 text-white rounded-full p-1 text-[10px] leading-none select-none font-black shrink-0 mt-0.5">
                    ℹ
                  </span>
                  <div>
                    <span className="font-bold text-blue-900 block mb-1 text-sm">
                      الشرح والتوضيح:
                    </span>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex justify-between items-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={prevQuestion}
          disabled={currentIndex === 0}
          className={`px-4 py-2.5 sm:px-6 sm:py-3 rounded-lg font-bold transition-all flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm md:text-base ${
            currentIndex === 0
              ? 'text-slate-300 cursor-not-allowed'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
          Previous
        </button>

        <button
          type="button"
          onClick={nextQuestion}
          className="px-5 py-2.5 sm:px-8 sm:py-3 bg-blue-900 text-white font-bold rounded-lg shadow-lg hover:bg-blue-800 transition-all flex items-center gap-1.5 sm:gap-2 active:scale-95 text-xs sm:text-sm md:text-base"
        >
          {currentIndex === questions.length - 1 ? 'Finish Test' : 'Next Question'}
          {currentIndex !== questions.length - 1 && (
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
};

export default Quiz;
