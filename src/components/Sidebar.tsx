import React, { useState } from "react";
import { PHYSICS_CATEGORIES } from "../data/physicsData";
import {
  GraduationCap,
  Home,
  BookOpen,
  Atom,
  Flame,
  Zap,
  Dribbble,
  Brain,
  MessageSquareCode,
  Compass,
  Menu,
  X
} from "lucide-react";

interface SidebarProps {
  currentTab: string;
  selectedCategoryId: string;
  onNavigate: (tab: string, categoryId?: string) => void;
}

export default function Sidebar({
  currentTab,
  selectedCategoryId,
  onNavigate
}: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Helper to map icon names to Lucide icon components
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Dribbble":
        return <Dribbble className="w-5 h-5" />;
      case "Flame":
        return <Flame className="w-5 h-5" />;
      case "Zap":
        return <Zap className="w-5 h-5" />;
      case "Atom":
        return <Atom className="w-5 h-5" />;
      default:
        return <Compass className="w-5 h-5" />;
    }
  };

  const navItems = [
    { id: "home", label: "হোম পেইজ", icon: <Home className="w-5 h-5" /> },
    { id: "simulations", label: "সিমুলেশন ল্যাব", icon: <Compass className="w-5 h-5 text-amber-500 animate-pulse" /> },
    { id: "quiz", label: "অনুশীলন কুইজ", icon: <Brain className="w-5 h-5" /> },
    { id: "ai-chat", label: "মোতাব্বেরুল AI", icon: <MessageSquareCode className="w-5 h-5 text-indigo-500" /> }
  ];

  const handleItemClick = (tab: string, catId?: string) => {
    onNavigate(tab, catId);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Header bar with Menu button */}
      <div className="lg:hidden flex items-center justify-between bg-slate-900 text-white px-4 py-3.5 sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-indigo-600 rounded-lg">
            <GraduationCap className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <span className="font-extrabold text-sm tracking-tight block">Motabberul Physics</span>
            <span className="text-[10px] text-slate-400 block -mt-1 font-mono">MD. MOTABBERUL ISLAM</span>
          </div>
        </div>

        <button
          id="mobile-menu-toggle-btn"
          onClick={() => setIsOpen(!isOpen)}
          className="p-1.5 hover:bg-slate-800 rounded-lg transition text-slate-300"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          id="sidebar-backdrop"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        id="sidebar-container"
        className={`fixed top-0 bottom-0 left-0 z-40 w-72 bg-slate-900 text-slate-100 border-r border-slate-800/80 p-6 flex flex-col justify-between transform transition-transform lg:transform-none lg:sticky lg:top-0 lg:h-screen ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="space-y-8">
          {/* Logo / Brand Header */}
          <div className="flex items-center gap-3 pb-6 border-b border-slate-850">
            <div className="p-2 bg-indigo-600/90 text-amber-400 rounded-xl shadow-md border border-indigo-500/20">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <h1 className="font-black text-base tracking-tight leading-tight">
                মোতাব্বেরুল স্যার
              </h1>
              <p className="text-[11px] text-indigo-300 font-bold tracking-widest font-mono mt-0.5">
                PHYSICS ACADEMY
              </p>
            </div>
          </div>

          {/* Nav Categories & Tabs */}
          <div className="space-y-6">
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block px-3">
                মূল মেনু
              </span>
              <div className="space-y-1">
                {navItems.map((item) => {
                  const isActive = currentTab === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`nav-${item.id}`}
                      onClick={() => handleItemClick(item.id)}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
                        isActive
                          ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/15"
                          : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                      }`}
                    >
                      {item.icon}
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Physics Chapters / Categories */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block px-3">
                পদার্থবিজ্ঞান অধ্যায়সমূহ
              </span>
              <div className="space-y-1 max-h-[250px] overflow-y-auto pr-1">
                {PHYSICS_CATEGORIES.map((category) => {
                  const isActive = currentTab === "category" && selectedCategoryId === category.id;
                  return (
                    <button
                      key={category.id}
                      id={`nav-cat-${category.id}`}
                      onClick={() => handleItemClick("category", category.id)}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                        isActive
                          ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/15"
                          : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                      }`}
                    >
                      <div className={isActive ? "text-amber-400" : "text-slate-400"}>
                        {getIcon(category.iconName)}
                      </div>
                      <div className="text-left">
                        <div className="block">{category.name}</div>
                        <span className="text-[9px] text-slate-500 font-medium block">
                          {category.englishName}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Branding Footer with Sir's Quote */}
        <div className="border-t border-slate-800/80 pt-4 mt-6">
          <div className="bg-slate-800/40 rounded-xl p-3 border border-slate-800 text-center">
            <p className="text-[11px] text-slate-400 italic leading-relaxed">
              "পদার্থবিজ্ঞান কোনো কঠিন বিষয় নয়, এটি প্রকৃতির পরম সুন্দর ভাষা।"
            </p>
            <span className="text-[9px] font-bold text-amber-400 block mt-1.5">
              - মোতাব্বেরুল ইসলাম স্যার
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}
