
import React, { useState } from 'react';
import { CoursePromo } from './CoursePromo';

interface WelcomeScreenProps {
  onStart: (level: number) => void;
  levelCounts: Record<number, number>;
  onOpenPromo?: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart, levelCounts, onOpenPromo }) => {
  const [showLevels, setShowLevels] = useState(false);

  const levels = [
    { id: 1, label: "Level 1", desc: "Elementary", isPt: false },
    { id: 2, label: "Level 2", desc: "Pre-Intermediate", isPt: false },
    { id: 3, label: "Level 3", desc: "Intermediate", isPt: false },
    { id: 4, label: "Level 4", desc: "Upper-Intermediate", isPt: false },
    { id: 5, label: "Level 5", desc: "Advanced", isPt: false },
    { id: 6, label: "Placement Test", desc: "تحديد مستوى (PT)", isPt: true },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-2 sm:px-4 w-full">
      <div className="mb-6 p-4 sm:p-6 bg-blue-50 rounded-full">
         <svg className="w-12 h-12 sm:w-16 sm:h-16 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 14l9-5-9-5-9 5 9 5z"></path>
            <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"></path>
         </svg>
      </div>
      <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold text-slate-900 mb-3 sm:mb-4 tracking-tight">
        SVU English Placement Test Simulator
      </h1>
      <p className="text-sm sm:text-base md:text-lg text-slate-600 max-w-2xl mb-6 sm:mb-10 leading-relaxed px-2">
        Select a specific level or Placement Test course to start your practice. Each section covers targeted grammar and vocabulary.
      </p>

      {!showLevels ? (
        <button
          onClick={() => setShowLevels(true)}
          className="inline-flex items-center gap-2.5 px-8 py-3.5 sm:px-10 sm:py-4 bg-blue-900 text-white font-bold rounded-lg shadow-xl shadow-blue-900/20 hover:bg-blue-800 transition-all transform hover:-translate-y-1 active:scale-95 text-base sm:text-lg"
        >
          <span>Start Test Selection</span>
          <span className="bg-emerald-400 text-emerald-950 text-xs sm:text-sm font-black px-2.5 py-0.5 rounded-full uppercase tracking-wide">
            Free
          </span>
        </button>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500">
          {levels.map((lvl) => {
            const count = levelCounts[lvl.id] || 0;
            return (
              <button
                key={lvl.id}
                onClick={() => onStart(lvl.id)}
                className={`flex flex-col items-center p-6 bg-white border-2 rounded-xl transition-all group shadow-sm text-center relative overflow-hidden ${
                  lvl.isPt
                    ? "border-amber-400 hover:border-amber-500 hover:bg-amber-50/50"
                    : "border-slate-100 hover:border-blue-900 hover:bg-blue-50"
                }`}
              >
                {lvl.isPt && (
                  <span className="absolute top-2 right-2 bg-amber-400 text-blue-950 text-[10px] font-black px-2 py-0.5 rounded shadow-sm">
                    PT Course
                  </span>
                )}
                <span className="text-blue-900 font-black text-xl mb-1 group-hover:scale-110 transition-transform">{lvl.label}</span>
                <span className="text-slate-500 font-semibold text-sm uppercase tracking-wider mb-2">{lvl.desc}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                  lvl.isPt ? "bg-amber-100 text-amber-900" : "bg-blue-50 text-blue-800"
                }`}>
                  {count} {count === 1 ? 'اختبار' : count <= 10 ? 'اختبارات' : 'اختباراً'}
                </span>
              </button>
            );
          })}
          <button
            onClick={() => setShowLevels(false)}
            className="md:col-span-2 lg:col-span-3 mt-4 text-slate-400 hover:text-slate-600 font-medium text-sm transition-colors"
          >
            ← Back to Intro
          </button>
        </div>
      )}
      
      <CoursePromo variant="welcome" onOpenDetails={onOpenPromo} />

      <p className="mt-10 text-sm text-slate-400">
        SVU Academic Standard • Precise Level Evaluation
      </p>
    </div>
  );
};

export default WelcomeScreen;
