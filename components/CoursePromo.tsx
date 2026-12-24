import React, { useEffect } from "react";
import promoBannerImg from "../assets/svu-course-banner.jpg";

export const WHATSAPP_URL = "https://wa.me/963992803187";
export const PHONE_NUMBER = "0992803187";
export const PHONE_TEL = "tel:0992803187";

const COURSE_FEATURES = [
  {
    title: "شرح مركّز ومبسّط",
    desc: "تغطية شاملة للقواعد مع التركيز المباشر على نمط أسئلة الامتحان.",
  },
  {
    title: "تدريب عملي على المقال (Essay)",
    desc: "منهجية واضحة ومدروسة لتحصيل العلامة التامة خطوة بخطوة.",
  },
  {
    title: "بنك أسئلة واختبارات دورية",
    desc: "لقياس جاهزيتك وتثبيت المعلومة بنظام محاكاة دقيق.",
  },
  {
    title: "مرونة كاملة تناسب وقتك",
    desc: "المحتوى متاح عبر تليغرام (Offline) لتدرس بأي وقت، مع متابعة شخصية مستمرة والإجابة على كافة تساؤلاتك.",
  },
];

const COVERED_TRACKS = [
  "تحديد المستوى (PT)",
  "المستوى 1 (L1)",
  "المستوى 2 (L2)",
  "المستوى 3 (L3)",
  "المستوى 4 (L4)",
  "المستوى 5 (L5)",
];

function getContextualHeading(levelId?: number | null, percentage?: number): string {
  if (percentage !== undefined && percentage >= 70) {
    if (levelId === 6) {
      return "أداء ممتاز في تحديد المستوى! انضم للكورس لضمان تثبيت مستواك وتجاوز الامتحان بأعلى علامة.";
    }
    if (levelId && levelId >= 1 && levelId <= 4) {
      return `نتيجة رائعة! هل أنت مستعد للانضمام لكورس المستوى ${levelId + 1} ومواصلة التفوق؟`;
    }
    if (levelId === 5) {
      return "أداء متميز في المستوى الخامس! انضم للكورس لإتقان المقال (Essay) وضمان العلامة التامة.";
    }
  }
  return "تجاوز عقبة اللغة الإنكليزية في الجامعة الافتراضية (SVU) بأعلى علامة وبأقل مجهود!";
}

interface CoursePromoProps {
  variant?: "welcome" | "results";
  levelId?: number | null;
  percentage?: number;
  onOpenDetails?: () => void;
}

export const CoursePromo: React.FC<CoursePromoProps> = ({
  variant = "welcome",
  levelId,
  percentage,
  onOpenDetails,
}) => {
  const isResults = variant === "results";
  const heading = isResults
    ? getContextualHeading(levelId, percentage)
    : "تجاوز عقبة اللغة الإنكليزية في الجامعة الافتراضية (SVU) بأعلى علامة وبأقل مجهود!";

  return (
    <section
      dir="rtl"
      aria-label="إعلان برنامج مستويات اللغة الإنكليزية لطلاب SVU"
      className={`w-full rounded-2xl sm:rounded-3xl overflow-hidden border shadow-lg text-right ${
        isResults
          ? "border-blue-200 bg-white mt-6 sm:mt-8"
          : "border-blue-900/15 bg-white max-w-4xl mt-8 sm:mt-10"
      }`}
    >
      {/* Top Banner Header */}
      <div className="bg-gradient-to-l from-blue-950 via-blue-900 to-indigo-900 text-white p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-blue-950 text-xs font-black">
            برنامج مستويات اللغة الإنكليزية • SVU
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-amber-200 text-xs font-bold border border-white/15">
            التكلفة: 500 ل.س فقط • الدفع عبر شام كاش
          </span>
        </div>

        <h2 className="text-lg sm:text-2xl font-black leading-snug mb-2">
          {heading}
        </h2>
        <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
          سواءً كنت تتحضر لاختبار تحديد المستوى <span className="font-bold text-white">(PT)</span> أو مسجلاً بأحد المستويات{" "}
          <span className="font-bold text-amber-300">(L1 → L5)</span> — صُمم هذا الكورس ليمنحك النتيجة المضمونة دون تشتت أو هدر للوقت.
        </p>
      </div>

      {/* Body: Features + Poster Preview */}
      <div className="p-5 sm:p-7 space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Features List */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {COURSE_FEATURES.map((item) => (
              <div
                key={item.title}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-colors"
              >
                <div className="flex items-start gap-2">
                  <span className="mt-1 w-2 h-2 rounded-full bg-blue-900 shrink-0" />
                  <div>
                    <h3 className="text-sm font-black text-slate-900 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Official Promo Poster Thumbnail */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={onOpenDetails}
              className="group relative w-full rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all block bg-slate-100"
              title="اضغط لتكبير بوستر الكورس"
            >
              <img
                src={promoBannerImg}
                alt="برنامج مستويات اللغة الإنكليزية لطلاب SVU - فقط 500 ل.س عبر تليغرام Offline"
                className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
                loading="lazy"
              />
              {onOpenDetails && (
                <span className="absolute bottom-2 left-2 bg-slate-900/80 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg backdrop-blur-sm">
                  تكبير التفاصيل
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Price, Payment & Telegram Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 sm:p-4 rounded-xl bg-amber-50 border border-amber-200">
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-1.5">
              <span className="text-xs sm:text-sm font-bold text-slate-700">التكلفة:</span>
              <span className="text-base sm:text-lg font-black text-blue-950">500 ل.س فقط</span>
            </div>
            <span className="text-xs font-bold text-amber-900 bg-amber-200/70 px-2.5 py-1 rounded-lg">
              الدفع متاح عبر شام كاش (العملة الجديدة)
            </span>
            <span className="text-xs font-bold text-sky-900 bg-sky-100 px-2.5 py-1 rounded-lg">
              عبر منصة تليغرام (Offline)
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm sm:text-base shadow-md shadow-emerald-600/20 transition-all active:scale-95"
          >
            <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.86 11.86 0 005.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.8h-.01a9.86 9.86 0 01-5.03-1.38l-.36-.21-3.76.98 1-3.66-.24-.38a9.86 9.86 0 01-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 012.9 6.99c0 5.46-4.44 9.9-9.88 9.9zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
            </svg>
            التسجيل والاستفسار الفوري عبر واتساب
          </a>

          <a
            href={PHONE_TEL}
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm sm:text-base transition-all active:scale-95"
          >
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            اتصال هاتفي: <span dir="ltr">{PHONE_NUMBER}</span>
          </a>

          {onOpenDetails && (
            <button
              type="button"
              onClick={onOpenDetails}
              className="inline-flex items-center justify-center px-4 py-3.5 rounded-xl border-2 border-slate-200 hover:border-blue-900 text-slate-700 hover:text-blue-900 font-bold text-sm transition-all"
            >
              تفاصيل الكورسات
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

interface CoursePromoModalProps {
  isOpen: boolean;
  onClose: () => void;
  levelId?: number | null;
  percentage?: number;
}

export const CoursePromoModal: React.FC<CoursePromoModalProps> = ({
  isOpen,
  onClose,
  levelId,
  percentage,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="تفاصيل كورس اللغة الإنكليزية لطلاب SVU"
    >
      <div
        dir="rtl"
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl sm:rounded-3xl max-w-3xl w-full shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col text-right"
      >
        <div className="bg-blue-900 text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
          <div>
            <h2 className="text-base sm:text-xl font-black">
              برنامج مستويات اللغة الإنكليزية لطلاب SVU
            </h2>
            <p className="text-xs text-blue-200">
              {getContextualHeading(levelId, percentage)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white font-bold transition-colors shrink-0"
            aria-label="إغلاق"
          >
            ✕
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
          <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
            <img
              src={promoBannerImg}
              alt="إعلان برنامج مستويات اللغة الإنكليزية لطلاب SVU"
              className="w-full h-auto object-contain"
            />
          </div>

          <div>
            <h3 className="text-sm font-black text-slate-800 mb-2">
              المستويات المشمولة في البرنامج:
            </h3>
            <div className="flex flex-wrap gap-2">
              {COVERED_TRACKS.map((track) => (
                <span
                  key={track}
                  className="px-3 py-1 rounded-lg bg-blue-50 text-blue-900 border border-blue-100 text-xs font-bold"
                >
                  {track}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {COURSE_FEATURES.map((item) => (
              <div
                key={item.title}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80"
              >
                <h4 className="text-sm font-black text-slate-900 mb-1">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-sm sm:text-base font-black text-blue-950">
                التكلفة: 500 ل.س فقط (الدفع متاح عبر شام كاش)
              </div>
              <div className="text-xs text-slate-600">
                المحتوى متاح عبر تليغرام (Offline) مع متابعة شخصية مستمرة.
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-400 text-blue-950 text-xs font-black">
              ابدأ تحضيرك الآن
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm sm:text-base shadow-md transition-all"
            >
              التسجيل الفوري عبر واتساب (نقرة واحدة)
            </a>
            <a
              href={PHONE_TEL}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm sm:text-base transition-all"
            >
              اتصال: <span dir="ltr">{PHONE_NUMBER}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
