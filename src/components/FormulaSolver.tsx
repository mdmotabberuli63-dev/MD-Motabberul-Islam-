import React, { useState } from "react";
import { Formula, Topic } from "../types";
import { Calculator, Info, Lightbulb, Play, CheckCircle2, ChevronRight, Hash } from "lucide-react";
import { motion } from "motion/react";

interface FormulaSolverProps {
  topic: Topic;
  onNavigateToSim: (type: string) => void;
}

export default function FormulaSolver({ topic, onNavigateToSim }: FormulaSolverProps) {
  const [selectedFormulaId, setSelectedFormulaId] = useState<string>(topic.formulas[0]?.id || "");
  const [inputs, setInputs] = useState<Record<string, number>>({});
  const [calculationResult, setCalculationResult] = useState<{ result: number; steps: string[] } | null>(null);

  const formula = topic.formulas.find((f) => f.id === selectedFormulaId);

  const handleInputChange = (key: string, val: string) => {
    const num = parseFloat(val);
    setInputs((prev) => ({
      ...prev,
      [key]: isNaN(num) ? 0 : num
    }));
  };

  const handleCalculate = () => {
    if (!formula) return;
    const res = formula.solve(inputs);
    setCalculationResult(res);
  };

  return (
    <div className="space-y-8">
      {/* Topic Header Cards */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-wider font-mono">
              Topic Study
            </span>
            <h1 className="text-3xl font-extrabold text-slate-850 mt-1">{topic.name}</h1>
          </div>

          {/* Quick link to interactive simulation if available */}
          {(topic.id === "projectile" || topic.id === "pendulum") && (
            <button
              id="go-to-sim-btn"
              onClick={() => onNavigateToSim(topic.id)}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-900 font-extrabold text-xs px-5 py-2.5 rounded-xl transition shadow-lg shadow-amber-500/10 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              এই টপিকের লাইভ সিমুলেশন ল্যাব
            </button>
          )}
        </div>

        <p className="text-slate-600 leading-relaxed text-sm md:text-base">
          {topic.description}
        </p>

        {topic.sirSpecialNote && (
          <div className="bg-amber-50/50 border border-amber-200/60 rounded-2xl p-5 flex gap-4">
            <div className="p-3 bg-amber-500 text-white rounded-xl h-fit shadow-md">
              <Lightbulb className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h4 className="font-extrabold text-amber-800 text-sm">মোতাব্বেরুল স্যারের স্পেশাল নোট (Shortcut/Tip)</h4>
              <p className="text-xs text-amber-900 mt-1.5 leading-relaxed font-semibold">
                {topic.sirSpecialNote}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Formula Selector Tabs */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
          <Hash className="w-4 h-4 text-indigo-600" />
          টপিকটির গাণিতিক সমীকরণসমূহ (Formulas)
        </h3>
        
        <div className="flex flex-wrap gap-2.5">
          {topic.formulas.map((f) => (
            <button
              key={f.id}
              id={`formula-tab-${f.id}`}
              onClick={() => {
                setSelectedFormulaId(f.id);
                setInputs({});
                setCalculationResult(null);
              }}
              className={`px-5 py-3 rounded-2xl text-xs font-bold transition flex items-center gap-2 border cursor-pointer ${
                selectedFormulaId === f.id
                  ? "bg-slate-900 text-white border-slate-900 shadow-md"
                  : "bg-white text-slate-600 hover:bg-slate-50 border-slate-100"
              }`}
            >
              <Calculator className="w-4 h-4 text-indigo-400" />
              {f.name}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Formula & Solver Calculator */}
      {formula && (
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Formula Details and Variable Explanations */}
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-100 shadow-lg space-y-5">
            <div>
              <h3 className="font-black text-slate-800 text-xl">{formula.name}</h3>
              <p className="text-xs text-slate-400 mt-1">{formula.description}</p>
            </div>

            {/* Big Math Box */}
            <div className="bg-slate-950 text-emerald-400 p-6 rounded-2xl border border-slate-800 flex items-center justify-center shadow-inner">
              <span className="text-2xl font-mono font-bold tracking-wider">{formula.expression}</span>
            </div>

            {/* Variable definitions */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-400 block tracking-wider uppercase">পরামিতিসমূহ (Variables)</span>
              <div className="space-y-2">
                {formula.variables.map((v) => (
                  <div key={v.symbol} className="flex justify-between items-center text-xs bg-slate-50/50 px-3.5 py-2.5 rounded-xl border border-slate-100">
                    <span className="font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">{v.symbol}</span>
                    <span className="text-slate-600 font-medium">{v.meaning}</span>
                    <span className="text-[10px] bg-slate-100 font-bold text-slate-500 px-2 py-0.5 rounded-full">{v.unit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Calculator Input and Step-by-Step Output */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-100 shadow-lg flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                <Calculator className="w-5 h-5 text-indigo-600" />
                স্মার্ট মান গণনাকারী ও সমাধান ধাপ (Step Solver)
              </h3>

              {/* Dynamic Inputs */}
              <div className="grid sm:grid-cols-2 gap-4">
                {formula.calculateFields.map((field) => (
                  <div key={field.key} className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 block">{field.label}</label>
                    <div className="relative">
                      <input
                        id={`input-${field.key}`}
                        type="number"
                        placeholder={field.placeholder}
                        value={inputs[field.key] ?? ""}
                        onChange={(e) => handleInputChange(field.key, e.target.value)}
                        className="w-full pl-3 pr-16 py-2.5 text-sm bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl outline-none font-medium text-slate-700 transition"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400 bg-slate-200/60 px-2 py-1 rounded">
                        {field.unit}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <button
                id="calculate-formula-btn"
                onClick={handleCalculate}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-600/10 transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                হিসাব করে সমাধান দেখাও
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Calculations and steps output */}
            {calculationResult && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-5 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-indigo-100 pb-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600" />
                    <span className="font-bold text-indigo-900 text-sm">ধাপ-ভিত্তিক গাণিতিক সমাধান</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-indigo-400 block uppercase font-mono">Result</span>
                    <span className="text-lg font-black text-indigo-900 font-mono">
                      {calculationResult.result}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5 font-sans">
                  {calculationResult.steps.map((step, idx) => (
                    <div key={idx} className="flex gap-2 text-xs text-indigo-900 leading-relaxed font-medium">
                      <span className="text-indigo-400 font-bold">•</span>
                      <p>{step}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
