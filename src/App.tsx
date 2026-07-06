import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import HeroSection from "./components/HeroSection";
import Simulations from "./components/Simulations";
import QuizSection from "./components/QuizSection";
import AIChat from "./components/AIChat";
import FormulaSolver from "./components/FormulaSolver";
import { PHYSICS_CATEGORIES } from "./data/physicsData";
import { Sparkles, Info, Star, Compass, Brain, GraduationCap } from "lucide-react";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("home");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("mechanics");
  const [selectedTopicId, setSelectedTopicId] = useState<string>("projectile");

  const handleNavigate = (tab: string, categoryId?: string) => {
    setCurrentTab(tab);
    if (categoryId) {
      setSelectedCategoryId(categoryId);
      // Auto-select first topic of this category
      const cat = PHYSICS_CATEGORIES.find((c) => c.id === categoryId);
      if (cat && cat.topics.length > 0) {
        setSelectedTopicId(cat.topics[0].id);
      }
    }
  };

  const handleNavigateToSim = (topicId: string) => {
    setCurrentTab("simulations");
  };

  // Find currently active category and topic
  const currentCategory = PHYSICS_CATEGORIES.find((c) => c.id === selectedCategoryId) || PHYSICS_CATEGORIES[0];
  const currentTopic = currentCategory.topics.find((t) => t.id === selectedTopicId) || currentCategory.topics[0];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row antialiased text-slate-800">
      {/* Sidebar navigation */}
      <Sidebar
        currentTab={currentTab}
        selectedCategoryId={selectedCategoryId}
        onNavigate={handleNavigate}
      />

      {/* Main Content Pane */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 overflow-y-auto max-w-7xl mx-auto w-full">
        {/* Header Ribbon / Quick Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200/60 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-indigo-500" />
              <span className="text-xs font-bold text-indigo-600 tracking-wider uppercase font-mono">
                Official Virtual Portal
              </span>
            </div>
            <h2 className="text-lg font-black text-slate-800 tracking-tight">
              {currentTab === "home" && "মোতাব্বেরুল ইসলাম স্যার ব্র্যান্ডিং হাব"}
              {currentTab === "simulations" && "ইন্টারেক্টিভ সিমুলেশন ল্যাব"}
              {currentTab === "quiz" && "এইচএসসি ও এডমিশন কুইজ বোর্ড"}
              {currentTab === "ai-chat" && "মোতাব্বেরুল AI অ্যাসিস্ট্যান্ট ল্যাব"}
              {currentTab === "category" && `${currentCategory.name} অধ্যায়`}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs bg-slate-100 font-bold text-slate-600 px-3 py-1.5 rounded-full border border-slate-200/40 flex items-center gap-1.5 shadow-sm">
              <GraduationCap className="w-3.5 h-3.5 text-indigo-500" />
              Md. Motabberul Islam
            </span>
            <span className="text-xs bg-indigo-50 font-bold text-indigo-600 px-3 py-1.5 rounded-full border border-indigo-100 flex items-center gap-1.5 shadow-sm">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              Legendary Physics Brand
            </span>
          </div>
        </div>

        {/* Tab Routing Renders */}
        <div className="transition-all duration-300">
          {currentTab === "home" && (
            <HeroSection onNavigate={handleNavigate} />
          )}

          {currentTab === "simulations" && (
            <Simulations />
          )}

          {currentTab === "quiz" && (
            <QuizSection />
          )}

          {currentTab === "ai-chat" && (
            <AIChat />
          )}

          {currentTab === "category" && currentCategory && (
            <div className="space-y-6">
              {/* Category Topics Sub-Navigation Header */}
              <div className="bg-white border border-slate-150/60 p-4 rounded-2xl flex flex-wrap gap-2 items-center">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block px-2 mr-2">
                  টপিক নির্বাচন:
                </span>
                {currentCategory.topics.map((t) => (
                  <button
                    key={t.id}
                    id={`topic-sub-tab-${t.id}`}
                    onClick={() => setSelectedTopicId(t.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                      selectedTopicId === t.id
                        ? "bg-indigo-50 text-indigo-700 border border-indigo-100 shadow-sm"
                        : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>

              {/* Render dynamic formulas calculations */}
              <FormulaSolver
                topic={currentTopic}
                onNavigateToSim={handleNavigateToSim}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
