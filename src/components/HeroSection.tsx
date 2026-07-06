import React from "react";
import { GraduationCap, Award, BookOpen, Star, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface HeroSectionProps {
  onNavigate: (tab: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <div className="space-y-12">
      {/* Premium Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-8 md:p-12 text-white shadow-2xl border border-indigo-500/20">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-indigo-500/20 border border-indigo-400/30 px-4 py-1.5 rounded-full text-indigo-200 text-xs font-semibold uppercase tracking-wider"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              পদার্থবিজ্ঞান জয় করার সহজ যাত্রা
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none font-sans"
            >
              মোতাব্বেরুল ইসলাম স্যার <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-indigo-300">
                পদার্থবিজ্ঞান একাডেমি
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-slate-300 leading-relaxed max-w-2xl"
            >
              "পদার্থবিজ্ঞান মুখস্থ করার বিষয় নয়, এটি প্রকৃতির রহস্য অনুভব করার বিষয়।" মোতাব্বেরুল ইসলাম স্যারের সুনিপুণ ও বাস্তবসম্মত পাঠদান পদ্ধতিতে পদার্থবিজ্ঞানকে সহজ ও হৃদয়গ্রাহী করে তোলার ডিজিটাল ব্র্যান্ডিং প্ল্যাটফর্ম।
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <button
                id="hero-start-sim-btn"
                onClick={() => onNavigate("simulations")}
                className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold shadow-lg shadow-amber-500/20 transition duration-200 flex items-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-5 h-5" />
                সিমুলেশন ল্যাব শুরু করো
              </button>
              <button
                id="hero-ask-ai-btn"
                onClick={() => onNavigate("ai-chat")}
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold backdrop-blur-sm border border-white/10 transition duration-200 flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-5 h-5 text-amber-400" />
                মোতাব্বেরুল AI-কে প্রশ্ন করো
              </button>
            </motion.div>
          </div>

          <div className="md:col-span-4 flex justify-center">
            {/* Elegant Vector Representing Physics & MD Motabberul Islam Sir Branding */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-64 h-64 md:w-72 md:h-72 rounded-2xl bg-indigo-900/50 border border-indigo-400/20 flex flex-col items-center justify-center p-6 text-center shadow-inner overflow-hidden"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent animate-pulse" />
              
              {/* Outer Orbit Representation */}
              <div className="absolute w-48 h-48 rounded-full border border-dashed border-indigo-400/30 animate-spin" style={{ animationDuration: "12s" }} />
              <div className="absolute w-32 h-32 rounded-full border border-dashed border-amber-400/20 animate-spin" style={{ animationDuration: "8s", animationDirection: "reverse" }} />

              <div className="z-10 bg-slate-900/80 p-5 rounded-full border border-indigo-500 shadow-xl mb-4 text-amber-400">
                <GraduationCap className="w-12 h-12" />
              </div>
              <h3 className="z-10 font-bold text-xl text-white">Md. Motabberul Islam</h3>
              <p className="z-10 text-xs text-indigo-200 mt-1 font-mono tracking-wider">PHYSICS INSTRUCTOR & BRAND</p>
              <div className="z-10 flex gap-1 mt-3 text-amber-400">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Trust Metrics / Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 hover:border-indigo-100 hover:shadow-md transition duration-200">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-800 font-mono">১৫+</div>
            <div className="text-xs text-slate-500 font-medium mt-0.5">বছরের শিক্ষকতার অভিজ্ঞতা</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 hover:border-indigo-100 hover:shadow-md transition duration-200">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-800 font-mono">১০০%</div>
            <div className="text-xs text-slate-500 font-medium mt-0.5">সহজ উপায়ে কনসেপ্ট ক্লিয়ার</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 hover:border-indigo-100 hover:shadow-md transition duration-200">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-800 font-mono">৬+</div>
            <div className="text-xs text-slate-500 font-medium mt-0.5">প্রধান পদার্থবিজ্ঞান শাখা</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 hover:border-indigo-100 hover:shadow-md transition duration-200">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-slate-800 font-mono">১০,০০০+</div>
            <div className="text-xs text-slate-500 font-medium mt-0.5">সফল শিক্ষার্থী ও অনুসারী</div>
          </div>
        </div>
      </div>

      {/* Teaching Methodology / Key Pillars */}
      <div className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-3xl font-black text-slate-800 tracking-tight font-sans">স্যারের ক্লাসগুলোর ৩টি বিশেষত্ব</h2>
          <p className="text-sm text-slate-500">পদার্থবিজ্ঞান শেখার পদ্ধতিকে মজাদার ও প্রাণবন্ত করার জন্য মোতাব্বেরুল ইসলাম স্যার তিনটি মূল স্তম্ভের ওপর গুরুত্ব দেন।</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:bg-slate-100/50 transition">
            <div className="w-10 h-10 bg-indigo-100 text-indigo-700 font-bold rounded-lg flex items-center justify-center mb-4 text-lg">০১</div>
            <h3 className="font-bold text-lg text-slate-800">বাস্তবধর্মী অ্যানালজি</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              যেকোনো জটিল রাশি যেমন কৌণিক ভরবেগ বা তড়িৎক্ষেত্রকে স্যার ঘরের বা প্রাত্যহিক উদাহরণ দিয়ে এত সহজভাবে তুলে ধরেন যা আজীবন মনে থাকে।
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:bg-slate-100/50 transition">
            <div className="w-10 h-10 bg-amber-100 text-amber-700 font-bold rounded-lg flex items-center justify-center mb-4 text-lg">০২</div>
            <h3 className="font-bold text-lg text-slate-800">ম্যাজিক শর্টকাট টেকনিকস</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              এইচএসসি ও বিশ্ববিদ্যালয়ের ভর্তি পরীক্ষার জন্য জটিল গাণিতিক সমস্যার দ্রুত ও নির্ভুল সমাধানের জন্য স্যারের তৈরি বিশেষ স্পেশাল হ্যাকস ও শর্টকাট।
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:bg-slate-100/50 transition">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-700 font-bold rounded-lg flex items-center justify-center mb-4 text-lg">০৩</div>
            <h3 className="font-bold text-lg text-slate-800">অবিরাম কৌতূহল ও উদ্দীপনা</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              প্রশ্ন করার স্বাধীনতা! স্যার প্রতিটি ক্লাস এমনভাবে পরিচালনা করেন যাতে শিক্ষার্থীদের মধ্যে প্রকৃতির পরম সত্যগুলো জানার চিরন্তন কৌতূহল সৃষ্টি হয়।
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
