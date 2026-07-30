
import React, { useState } from 'react';
import { Question } from '../types';
import Timer from './Timer';

interface QuizProps {
  questions: Question[];
  onComplete: (userAnswers: Record<number, string>) => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const currentQuestion = questions[currentIndex];

  const handleSelect = (option: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: option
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
    switch(label) {
      case 'Elementary': return { text: 'Elementary', color: 'bg-green-100 text-green-700' };
      case 'Pre-Intermediate': return { text: 'Pre-Intermediate', color: 'bg-blue-100 text-blue-700' };
      case 'Intermediate': return { text: 'Intermediate', color: 'bg-indigo-100 text-indigo-700' };
      case 'Upper-Intermediate': return { text: 'Upper-Intermediate', color: 'bg-orange-100 text-orange-700' };
      case 'Advanced': return { text: 'Advanced', color: 'bg-purple-100 text-purple-700' };
      case 'Placement Test': return { text: 'Placement Test', color: 'bg-amber-100 text-amber-800' };
      default: return { text: label, color: 'bg-slate-100 text-slate-700' };
    }
  };

  const levelInfo = getLevelLabel(currentQuestion.difficulty_label);
  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto w-full">
      <div className="sticky top-0 bg-white/80 backdrop-blur-md z-10 py-3 sm:py-4 border-b border-slate-100 mb-4 sm:mb-8 flex flex-col gap-3 sm:gap-4">
        <div className="flex justify-between items-center px-1 sm:px-2">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="text-xs sm:text-sm md:text-base text-slate-500 font-medium">
              Question <span className="text-slate-900 font-bold">{currentIndex + 1}</span> of {questions.length}
            </div>
            <span className={`px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-black uppercase tracking-tight ${levelInfo.color}`}>
              {levelInfo.text}
            </span>
          </div>
          <Timer initialSeconds={1800} onTimeUp={() => onComplete(answers)} />
        </div>
        <div className="w-full bg-slate-100 h-1.5 sm:h-2 rounded-full overflow-hidden">
          <div 
            className="bg-blue-900 h-full transition-all duration-300 ease-out" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-8 mb-4 sm:mb-8 transition-all duration-300">
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-800 mb-5 sm:mb-8 leading-snug">
          {currentQuestion.question}
        </h2>
        
        <div className="space-y-3 sm:space-y-4">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleSelect(option)}
              className={`w-full text-left p-3.5 sm:p-5 rounded-lg sm:rounded-xl border-2 transition-all flex items-center gap-3 sm:gap-4 group ${
                answers[currentQuestion.id] === option
                  ? 'border-blue-900 bg-blue-50 text-blue-900 shadow-sm'
                  : 'border-slate-100 bg-slate-50/50 text-slate-700 hover:border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                answers[currentQuestion.id] === option ? 'border-blue-900' : 'border-slate-300 group-hover:border-slate-400'
              }`}>
                {answers[currentQuestion.id] === option && <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 bg-blue-900 rounded-full" />}
              </div>
              <span className="font-medium text-sm sm:text-base">{option}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center gap-2 sm:gap-4">
        <button
          onClick={prevQuestion}
          disabled={currentIndex === 0}
          className={`px-4 py-2.5 sm:px-6 sm:py-3 rounded-lg font-bold transition-all flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm md:text-base ${
            currentIndex === 0 
              ? 'text-slate-300 cursor-not-allowed' 
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
          Previous
        </button>

        <button
          onClick={nextQuestion}
          className="px-5 py-2.5 sm:px-8 sm:py-3 bg-blue-900 text-white font-bold rounded-lg shadow-lg hover:bg-blue-800 transition-all flex items-center gap-1.5 sm:gap-2 active:scale-95 text-xs sm:text-sm md:text-base"
        >
          {currentIndex === questions.length - 1 ? 'Finish Test' : 'Next Question'}
          {currentIndex !== questions.length - 1 && (
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
          )}
        </button>
      </div>
    </div>
  );
};

export default Quiz;
