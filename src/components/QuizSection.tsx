import React, { useState } from "react";
import { PHYSICS_QUIZ } from "../data/physicsData";
import { Brain, Check, X, ArrowRight, Award, RotateCcw, HelpCircle, GraduationCap } from "lucide-react";
import { motion } from "motion/react";

export default function QuizSection() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [isQuizFinished, setIsQuizFinished] = useState<boolean>(false);

  const question = PHYSICS_QUIZ[currentQuestionIndex];

  const handleOptionSelect = (index: number) => {
    if (isSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmit = () => {
    if (selectedOption === null || isSubmitted) return;
    setIsSubmitted(true);
    if (selectedOption === question.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsSubmitted(false);
    if (currentQuestionIndex + 1 < PHYSICS_QUIZ.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setIsQuizFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
    setIsQuizFinished(false);
  };

  if (isQuizFinished) {
    const percentage = Math.round((score / PHYSICS_QUIZ.length) * 100);
    return (
      <div className="max-w-xl mx-auto bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
        <div className="bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 p-8 text-center text-white space-y-4 relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent pointer-events-none" />
          
          <div className="inline-flex p-4 bg-amber-500/15 text-amber-400 border border-amber-500/30 rounded-2xl mx-auto shadow-inner mb-2">
            <Award className="w-12 h-12" />
          </div>
          
          <h2 className="text-2xl font-black font-sans">কুইজ সম্পন্ন হয়েছে!</h2>
          <p className="text-sm text-indigo-200">
            মোতাব্বেরুল ইসলাম স্যারের পদার্থবিজ্ঞান টেস্ট পেপার সমাপ্তি
          </p>
        </div>

        <div className="p-8 space-y-6 text-center">
          <div className="space-y-1">
            <div className="text-5xl font-black text-slate-800 font-mono">
              {score} / {PHYSICS_QUIZ.length}
            </div>
            <div className="text-sm text-slate-500 font-semibold">মোট অর্জিত নাম্বার</div>
          </div>

          {/* Progress Bar with Percentage */}
          <div className="space-y-1.5 max-w-xs mx-auto">
            <div className="flex justify-between text-[11px] font-bold text-slate-400">
              <span>দক্ষতা স্তর</span>
              <span>{percentage}%</span>
            </div>
            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl text-left max-w-md mx-auto space-y-2">
            <span className="font-bold text-xs text-indigo-600 block uppercase tracking-wider">মোতাব্বেরুল স্যারের শুভেচ্ছা বাণী</span>
            <p className="text-xs text-slate-600 leading-relaxed font-semibold italic">
              {percentage >= 80
                ? `"চমৎকার পারফরম্যান্স! তোমার কনসেপ্টগুলো খুব সুন্দরভাবে ক্লিয়ার হয়েছে। পদার্থবিজ্ঞানকে মুখস্থ না করে এভাবে গভীরভাবে অনুভব করার ধারা অব্যাহত রাখো। তুমিই হবে আমাদের আগামীর সম্ভাবনাময় বিজ্ঞানী!"`
                : percentage >= 50
                ? `"ভালো করেছ! তবে পদার্থবিজ্ঞানের গভীর সত্যগুলো জানতে আমাদের আরেকটু পড়াশোনা করতে হবে। প্রতিটি ভুল হওয়া প্রশ্নের ব্যাখ্যা মনোযোগ দিয়ে আরেকবার পড়ে নাও এবং আবার চেষ্টা করো!"`
                : `"পদার্থবিজ্ঞান হচ্ছে ধাপে ধাপে শেখার বিষয়। হতাশ হওয়ার কিছু নেই, প্রিয় শিক্ষার্থী। ভুল থেকেই মানুষ প্রকৃত জ্ঞান লাভ করে। চলো কুইজটি আরেকবার চেষ্টা করি!"`}
            </p>
          </div>

          <button
            id="restart-quiz-btn"
            onClick={restartQuiz}
            className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-2 mx-auto cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            আবার পরীক্ষা শুরু করো
          </button>
        </div>
      </div>
    );
  }

  const progressPercentage = Math.round(((currentQuestionIndex) / PHYSICS_QUIZ.length) * 100);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Quiz Progress header card */}
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-md flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
            <Brain className="w-5 h-5 animate-bounce" />
          </div>
          <div>
            <h2 className="font-bold text-slate-800 text-sm">কনসেপচুয়াল কুইজ সেন্টার</h2>
            <p className="text-xs text-slate-400">প্রশ্নের সঠিক উত্তর দাও এবং স্যারের ব্যাখ্যা বোঝো</p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-xs text-slate-400 block">প্রশ্ন</span>
          <span className="font-bold text-sm text-indigo-600 font-mono">
            {currentQuestionIndex + 1} / {PHYSICS_QUIZ.length}
          </span>
        </div>
      </div>

      {/* Main Quiz Board */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
        {/* Progress indicator bar at very top of board */}
        <div className="w-full bg-slate-100 h-1">
          <div
            className="bg-indigo-600 h-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        <div className="p-6 md:p-8 space-y-6">
          {/* Question Text with visual decoration */}
          <div className="flex gap-3">
            <HelpCircle className="w-6 h-6 text-indigo-500 shrink-0 mt-0.5" />
            <h3 className="font-bold text-slate-800 text-base md:text-lg leading-relaxed">
              {question.question}
            </h3>
          </div>

          {/* 4 Multi-choices options */}
          <div className="space-y-3">
            {question.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              let btnClass = "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100/60";

              if (isSubmitted) {
                if (idx === question.correctIndex) {
                  btnClass = "bg-emerald-50 border-emerald-500 text-emerald-900";
                } else if (isSelected) {
                  btnClass = "bg-rose-50 border-rose-500 text-rose-950";
                } else {
                  btnClass = "bg-slate-50 border-slate-100 text-slate-400 opacity-60";
                }
              } else if (isSelected) {
                btnClass = "bg-indigo-50 border-indigo-500 text-indigo-900 shadow-md";
              }

              return (
                <button
                  key={idx}
                  id={`quiz-option-${idx}`}
                  disabled={isSubmitted}
                  onClick={() => handleOptionSelect(idx)}
                  className={`w-full flex items-center justify-between text-left px-5 py-4 rounded-xl border text-xs md:text-sm font-semibold transition focus:outline-none cursor-pointer ${btnClass}`}
                >
                  <span>{option}</span>
                  <div className="flex items-center gap-2">
                    {isSubmitted && idx === question.correctIndex && (
                      <Check className="w-5 h-5 text-emerald-600" />
                    )}
                    {isSubmitted && isSelected && idx !== question.correctIndex && (
                      <X className="w-5 h-5 text-rose-600" />
                    )}
                    <span className="font-mono text-[10px] text-slate-400 border border-slate-200/50 bg-white/40 px-2 py-0.5 rounded-md">
                      {String.fromCharCode(65 + idx)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Action buttons bar */}
          <div className="flex justify-end pt-2">
            {!isSubmitted ? (
              <button
                id="submit-quiz-btn"
                disabled={selectedOption === null}
                onClick={handleSubmit}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/10 transition cursor-pointer"
              >
                উত্তর সাবমিট করো
              </button>
            ) : (
              <button
                id="next-quiz-btn"
                onClick={handleNext}
                className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-lg transition flex items-center gap-1.5 cursor-pointer"
              >
                {currentQuestionIndex + 1 === PHYSICS_QUIZ.length ? "ফলাফল দেখো" : "পরবর্তী প্রশ্ন"}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Motabberul Sir's Detailed Conceptual Explanation Block */}
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="border-t border-slate-100 bg-indigo-50/50 p-6 md:p-8 space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-indigo-100 text-indigo-700 rounded-lg">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-indigo-950 text-sm">
                মোতাব্বেরুল স্যারের পরম ব্যাখ্যা (Conceptual Explanation)
              </h4>
            </div>

            <p className="text-xs md:text-sm text-indigo-900 font-medium leading-relaxed">
              {question.explanation}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
