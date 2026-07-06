import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { Send, Sparkles, MessageCircle, RefreshCw, AlertCircle, Trash2, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function AIChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-msg",
      role: "model",
      content: "প্রিয় শিক্ষার্থী! আমি মোতাব্বেরুল স্যারের এআই অ্যাসিস্ট্যান্ট। পদার্থবিজ্ঞান নিয়ে যেকোনো জটিল প্রশ্ন, গাণিতিক সূত্রের প্রমাণ, বাস্তব উদাহরণের মাধ্যমে কোনো কনসেপ্ট জানা কিংবা অংক সমাধান করতে চাইলে আমাকে বলো। পদার্থবিজ্ঞানকে আমরা উপভোগ করব, মুখস্থ নয়!",
      timestamp: new Date()
    }
  ]);
  const [inputVal, setInputVal] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const quickStarters = [
    "প্রাসের গতি বলতে কী বোঝো এবং সর্বোচ্চ পাল্লা কখন হয়?",
    "সেকেন্ড দোলকের কার্যকরী দৈর্ঘ্য নির্ণয়ের পদ্ধতি বুঝিয়ে দাও।",
    "কার্নো ইঞ্জিনের কর্মদক্ষতা ১০০% হওয়া কেন অসম্ভব?",
    "বিশেষ আপেক্ষিকতা অনুযায়ী আলোর বেগে চললে সময়ের কী হবে?",
    "মহাকর্ষীয় বল এবং কুলম্বের বলের মধ্যে মিল ও অমিল কী?"
  ];

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `user-msg-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setIsLoading(true);

    try {
      // Build correct conversation history payload
      // Select the last 15 messages to prevent token bloat
      const history = [...messages, userMsg].map((msg) => ({
        role: msg.role,
        content: msg.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history })
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to communicate with AI server");
      }

      const data = await res.json();
      
      setMessages((prev) => [
        ...prev,
        {
          id: `model-msg-${Date.now()}`,
          role: "model",
          content: data.content,
          timestamp: new Date()
        }
      ]);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "সার্ভার সংযোগে ত্রুটি ঘটেছে। অনুগ্রহ করে পুনরায় চেষ্টা করুন।");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: "welcome-msg",
        role: "model",
        content: "প্রিয় শিক্ষার্থী! আমি মোতাব্বেরুল স্যারের এআই অ্যাসিস্ট্যান্ট। পদার্থবিজ্ঞান নিয়ে যেকোনো জটিল প্রশ্ন, গাণিতিক সূত্রের প্রমাণ, বাস্তব উদাহরণের মাধ্যমে কোনো কনসেপ্ট জানা কিংবা অংক সমাধান করতে চাইলে আমাকে বলো। পদার্থবিজ্ঞানকে আমরা উপভোগ করব, মুখস্থ নয়!",
        timestamp: new Date()
      }
    ]);
    setErrorMsg(null);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6 h-[calc(100vh-140px)]">
      {/* Quick Questions Starter Panel */}
      <div className="lg:col-span-4 bg-slate-50 border border-slate-100 rounded-3xl p-5 flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-200/50 pb-3">
            <div className="p-2 bg-indigo-100 text-indigo-700 rounded-xl">
              <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-sm">সহজ প্রশ্নকারী</h3>
              <p className="text-[10px] text-slate-400 block font-medium">এক ক্লিকেই শিখুন স্যারের সহজ ব্যাখ্যা</p>
            </div>
          </div>

          <div className="space-y-2.5">
            {quickStarters.map((starter, idx) => (
              <button
                key={idx}
                id={`quick-start-btn-${idx}`}
                disabled={isLoading}
                onClick={() => handleSendMessage(starter)}
                className="w-full text-left px-4 py-3 bg-white hover:bg-indigo-50/50 disabled:opacity-60 border border-slate-200/60 rounded-xl text-xs font-semibold text-slate-700 hover:text-indigo-900 transition flex items-start gap-2.5 cursor-pointer shadow-sm"
              >
                <MessageCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{starter}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 flex gap-3 items-center">
          <Heart className="w-8 h-8 text-rose-500 fill-current shrink-0" />
          <div className="text-xs text-indigo-900 leading-relaxed font-semibold">
            মোতাব্বেরুল স্যারের এআই ব্রেইন দ্বারা চালিত এই চ্যাটবটটি ফিজিক্সের যেকোনো প্রশ্নের নিখুঁত ও সহজ ব্যাখ্যা দিতে ডিজাইন করা।
          </div>
        </div>
      </div>

      {/* Actual Chat Console Board */}
      <div className="lg:col-span-8 bg-white border border-slate-100 rounded-3xl shadow-xl flex flex-col justify-between overflow-hidden">
        {/* Chat Header */}
        <div className="bg-slate-900 px-6 py-4.5 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 bg-indigo-600 rounded-full border border-indigo-400/30 flex items-center justify-center font-bold text-amber-300 shadow-inner">
                M
              </div>
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-500 border-2 border-slate-900 animate-pulse" />
            </div>

            <div>
              <h3 className="font-bold text-sm tracking-tight flex items-center gap-1.5">
                মোতাব্বেরুল AI
                <span className="text-[9px] bg-indigo-500/30 border border-indigo-400/30 px-2 py-0.5 rounded-full font-bold text-amber-300 uppercase tracking-widest font-mono">
                  Physics Coach
                </span>
              </h3>
              <p className="text-[10px] text-slate-400 block font-medium">পদার্থবিজ্ঞান অনুভূতি আর উপলব্ধির বিজ্ঞান</p>
            </div>
          </div>

          <button
            id="clear-chat-btn"
            onClick={handleClearChat}
            className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-rose-400 transition cursor-pointer"
            title="চ্যাট মুছুন"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Message Logs Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <AnimatePresence initial={false}>
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs md:text-sm leading-relaxed shadow-sm border ${
                      isUser
                        ? "bg-indigo-600 text-white border-indigo-500 rounded-tr-none"
                        : "bg-slate-50 text-slate-800 border-slate-100 rounded-tl-none font-medium"
                    }`}
                  >
                    {!isUser && (
                      <span className="text-[10px] font-black text-amber-600 block mb-1 uppercase tracking-widest">
                        মোতাব্বেরুল AI স্যারের বাণী:
                      </span>
                    )}
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                    <span
                      className={`text-[9px] block text-right mt-1.5 opacity-60 font-mono ${
                        isUser ? "text-indigo-200" : "text-slate-400"
                      }`}
                    >
                      {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Typing Loading State */}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-50 border border-slate-100 rounded-2xl rounded-tl-none p-4 max-w-[85%] shadow-sm">
                <span className="text-[10px] font-black text-indigo-600 block mb-1 uppercase tracking-widest animate-pulse">
                  স্যার অঙ্কটি কষছেন ও চিন্তা করছেন...
                </span>
                <div className="flex gap-1.5 items-center mt-2 pl-1">
                  <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}

          {/* Graceful Error Display */}
          {errorMsg && (
            <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl flex gap-3 text-rose-800">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-extrabold text-xs block">সার্ভার সংযোগ ব্যাহত হয়েছে</span>
                <p className="text-xs mt-1 font-medium">{errorMsg}</p>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Text Input Footer Bar */}
        <div className="p-4 bg-slate-50/50 border-t border-slate-100">
          <form
            id="chat-submit-form"
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputVal);
            }}
            className="flex gap-2"
          >
            <input
              id="chat-input-text"
              type="text"
              placeholder="যেমন: 'প্রাসের গতি বলতে কী বোঝায়?' বা যেকোনো ফিজিক্স সূত্রের প্রমাণ..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              disabled={isLoading}
              className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 font-medium text-slate-800 shadow-inner"
            />
            <button
              id="send-chat-msg-btn"
              type="submit"
              disabled={isLoading || !inputVal.trim()}
              className="p-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-xl shadow-md hover:shadow-indigo-600/10 transition cursor-pointer flex items-center justify-center shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
