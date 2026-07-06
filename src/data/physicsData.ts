import { PhysicsCategory, QuizQuestion } from "../types";

export const PHYSICS_CATEGORIES: PhysicsCategory[] = [
  {
    id: "mechanics",
    name: "বলবিদ্যা",
    englishName: "Mechanics",
    iconName: "Dribbble", // Representing circular motion or projectile path
    topics: [
      {
        id: "projectile",
        name: "প্রাস বা প্রক্ষেপক (Projectile Motion)",
        englishName: "Projectile",
        description: "ভূ-পৃষ্ঠ থেকে যেকোনো কোণে শূন্যে নিক্ষিপ্ত কোনো বস্তুর গতিকে প্রাস বা প্রক্ষেপকের গতি বলে। এটি একটি দ্বিমাত্রিক গতি, যার পথ একটি প্যারাবোলা বা পরাবৃত্ত।",
        sirSpecialNote: "মোতাব্বেরুল স্যারের ম্যাজিক টিপ: প্রাস সর্বোচ্চ উচ্চতায় পৌঁছালে তার উল্লম্ব বেগ (Vy) শূন্য হয়ে যায়, কিন্তু অনুভূমিক বেগ (Vx = u cos θ) সবসময় অপরিবর্তিত থাকে! পরীক্ষার অংক করার সময় এই পয়েন্টটি মাথায় রাখবে।",
        formulas: [
          {
            id: "proj_range",
            name: "অনুভূমিক পাল্লা (Horizontal Range - R)",
            expression: "R = (u² sin 2θ) / g",
            variables: [
              { symbol: "u", meaning: "আদি বেগ", unit: "m/s" },
              { symbol: "θ", meaning: "নিক্ষেপণ কোণ", unit: "ডিগ্রি (°)" },
              { symbol: "g", meaning: "অভিকর্ষজ ত্বরণ", unit: "m/s²" }
            ],
            description: "প্রাস নিক্ষেপ করার পর পুনরায় ভূমি স্পর্শ করা পর্যন্ত অনুভূমিক দিকে যে সর্বোচ্চ দূরত্ব অতিক্রম করে তাকে অনুভূমিক পাল্লা বলে। ৪৫° কোণে নিক্ষেপ করলে পাল্লা সর্বোচ্চ হয়।",
            calculateFields: [
              { key: "u", label: "আদি বেগ (u)", placeholder: "যেমন: ৩০", unit: "m/s" },
              { key: "theta", label: "নিক্ষেপণ কোণ (θ)", placeholder: "যেমন: ৩০, ৪৫, ৬০", unit: "ডিগ্রি (°)" },
              { key: "g", label: "অভিকর্ষজ ত্বরণ (g)", placeholder: "৯.৮", unit: "m/s²" }
            ],
            solve: (inputs) => {
              const u = inputs.u ?? 0;
              const thetaDeg = inputs.theta ?? 0;
              const g = inputs.g ?? 9.8;
              const thetaRad = (thetaDeg * Math.PI) / 180;
              const r = (u * u * Math.sin(2 * thetaRad)) / g;

              return {
                result: parseFloat(r.toFixed(3)),
                steps: [
                  `দেওয়া আছে, আদি বেগ, u = ${u} m/s`,
                  `নিক্ষেপণ কোণ, θ = ${thetaDeg}°`,
                  `অভিকর্ষজ ত্বরণ, g = ${g} m/s²`,
                  `কোণটিকে রেডিয়ানে রূপান্তর: θ = ${thetaDeg} × (π / ১৮০) = ${thetaRad.toFixed(4)} rad`,
                  `সূত্র: R = (u² × sin 2θ) / g`,
                  `R = (${u}² × sin(২ × ${thetaDeg}°)) / ${g}`,
                  `R = (${u * u} × sin(${thetaDeg * 2}°)) / ${g}`,
                  `R = (${u * u} × ${Math.sin(2 * thetaRad).toFixed(4)}) / ${g}`,
                  `R = ${(u * u * Math.sin(2 * thetaRad)).toFixed(4)} / ${g}`,
                  `অতএব, অনুভূমিক পাল্লা, R = ${r.toFixed(3)} m`
                ]
              };
            }
          },
          {
            id: "proj_max_height",
            name: "সর্বোচ্চ উচ্চতা (Maximum Height - H)",
            expression: "H = (u² sin²θ) / 2g",
            variables: [
              { symbol: "u", meaning: "আদি বেগ", unit: "m/s" },
              { symbol: "θ", meaning: "নিক্ষেপণ কোণ", unit: "ডিগ্রি (°)" },
              { symbol: "g", meaning: "অভিকর্ষজ ত্বরণ", unit: "m/s²" }
            ],
            description: "নিক্ষিপ্ত বস্তু উল্লম্ব দিকে সর্বোচ্চ যে উচ্চতা অর্জন করে তাকে সর্বোচ্চ উচ্চতা বলা হয়। এই বিন্দুতে উল্লম্ব বেগ সম্পূর্ণ শূন্য হয়।",
            calculateFields: [
              { key: "u", label: "আদি বেগ (u)", placeholder: "যেমন: ২০", unit: "m/s" },
              { key: "theta", label: "নিক্ষেপণ কোণ (θ)", placeholder: "যেমন: ৩০", unit: "ডিগ্রি (°)" },
              { key: "g", label: "অভিকর্ষজ ত্বরণ (g)", placeholder: "৯.৮", unit: "m/s²" }
            ],
            solve: (inputs) => {
              const u = inputs.u ?? 0;
              const thetaDeg = inputs.theta ?? 0;
              const g = inputs.g ?? 9.8;
              const thetaRad = (thetaDeg * Math.PI) / 180;
              const sinTheta = Math.sin(thetaRad);
              const h = (u * u * sinTheta * sinTheta) / (2 * g);

              return {
                result: parseFloat(h.toFixed(3)),
                steps: [
                  `দেওয়া আছে, আদি বেগ, u = ${u} m/s`,
                  `নিক্ষেপণ কোণ, θ = ${thetaDeg}°`,
                  `অভিকর্ষজ ত্বরণ, g = ${g} m/s²`,
                  `sin(θ) = sin(${thetaDeg}°) = ${sinTheta.toFixed(4)}`,
                  `সূত্র: H = (u² × sin²θ) / 2g`,
                  `H = (${u}² × ${sinTheta.toFixed(4)}²) / (২ × ${g})`,
                  `H = (${u * u} × ${(sinTheta * sinTheta).toFixed(4)}) / ${2 * g}`,
                  `H = ${(u * u * sinTheta * sinTheta).toFixed(4)} / ${2 * g}`,
                  `অতএব, সর্বোচ্চ উচ্চতা, H = ${h.toFixed(3)} m`
                ]
              };
            }
          }
        ]
      },
      {
        id: "pendulum",
        name: "সরল দোলক (Simple Pendulum)",
        englishName: "Simple Pendulum",
        description: "একটি ভারী আয়তনহীন বিন্দুর মতো বস্তুকে একটি ওজনহীন, নমনীয় এবং অপ্রসারণশীল সুতা দিয়ে কোনো দৃঢ় অবলম্বন থেকে ঝুলিয়ে দিলে যদি এটি কোনো বাধা ছাড়া দুলতে পারে, তবে তাকে সরল দোলক বলে।",
        sirSpecialNote: "মোতাব্বেরুল স্যারের ম্যাজিক টিপ: সেকেন্ড দোলকের দোলনকাল (T) সবসময় ঠিক ২ সেকেন্ড হয়! পরীক্ষায় যদি বলা থাকে 'একটি সেকেন্ড দোলক', চোখ বন্ধ করে T = 2s ধরে অংক শুরু করবে। কার্যকরী দৈর্ঘ্য (L) বের করার এটি একটি দারুণ কায়দা!",
        formulas: [
          {
            id: "pend_period",
            name: "দোলনকাল (Time Period - T)",
            expression: "T = 2π √(L / g)",
            variables: [
              { symbol: "L", meaning: "কার্যকরী দৈর্ঘ্য", unit: "m" },
              { symbol: "g", meaning: "অভিকর্ষজ ত্বরণ", unit: "m/s²" }
            ],
            description: "সরল দোলকের একটি পূর্ণ দোলন সম্পন্ন করতে যে সময় লাগে তাকে তার দোলনকাল বা পর্যায়কাল (T) বলে।",
            calculateFields: [
              { key: "L", label: "কার্যকরী দৈর্ঘ্য (L)", placeholder: "যেমন: ১.২", unit: "m" },
              { key: "g", label: "অভিকর্ষজ ত্বরণ (g)", placeholder: "৯.৮", unit: "m/s²" }
            ],
            solve: (inputs) => {
              const L = inputs.L ?? 0;
              const g = inputs.g ?? 9.8;
              const t = 2 * Math.PI * Math.sqrt(L / g);

              return {
                result: parseFloat(t.toFixed(3)),
                steps: [
                  `দেওয়া আছে, কার্যকরী দৈর্ঘ্য, L = ${L} m`,
                  `অভিকর্ষজ ত্বরণ, g = ${g} m/s²`,
                  `সূত্র: T = ২π × √(L / g)`,
                  `T = ২ × ৩.১৪১৬ × √(${L} / ${g})`,
                  `T = ৬.২৮৩২ × √(${(L / g).toFixed(6)})`,
                  `T = ৬.২৮৩২ × ${Math.sqrt(L / g).toFixed(4)}`,
                  `অতএব, সরল দোলকের দোলনকাল, T = ${t.toFixed(3)} s`
                ]
              };
            }
          }
        ]
      }
    ]
  },
  {
    id: "thermodynamics",
    name: "তাপগতিবিদ্যা",
    englishName: "Thermodynamics",
    iconName: "Flame",
    topics: [
      {
        id: "carnot_engine",
        name: "কার্নো ইঞ্জিন (Carnot Engine)",
        englishName: "Carnot Engine",
        description: "ফরাসি প্রকৌশলী সাদী কার্নো ১৮২৪ সালে একটি তাত্ত্বিক আদর্শ ইঞ্জিনের রূপরেখা দেন যা তাপীয় অপচয় ছাড়াই সর্বোচ্চ কর্মদক্ষতায় কাজ করতে পারে। এটি সম্পূর্ণ প্রত্যাবর্তী চক্র দ্বারা পরিচালিত হয়।",
        sirSpecialNote: "মোতাব্বেরুল স্যারের ম্যাজিক টিপ: তাপমাত্রা সবসময় কেলভিন (K) এককে নিতে হবে! সেলসিয়াস থাকলে অবশ্যই তার সাথে ২৭৩ যোগ করবে। এছাড়া ইঞ্জিনের কর্মদক্ষতা কখনো ১০০% হতে পারে না, কারণ পরম শূন্য তাপমাত্রা (0 K) বাস্তবে অর্জন অসম্ভব!",
        formulas: [
          {
            id: "carnot_efficiency",
            name: "ইঞ্জিনের কর্মদক্ষতা (Efficiency - η)",
            expression: "η = (1 - T₂/T₁) × 100%",
            variables: [
              { symbol: "T₁", meaning: "উৎস বা তাপ-উৎসের তাপমাত্রা", unit: "K" },
              { symbol: "T₂", meaning: "গ্রাহক বা তাপ-গ্রাহকের তাপমাত্রা", unit: "K" }
            ],
            description: "কার্নো ইঞ্জিনের কর্মদক্ষতা কেবলমাত্র উৎস এবং গ্রাহকের পরম তাপমাত্রার ওপর নির্ভর করে, কার্যনির্বাহী পদার্থের প্রকৃতির ওপর নয়।",
            calculateFields: [
              { key: "T1", label: "উৎসের তাপমাত্রা (T₁)", placeholder: "যেমন: ৫০০ (বা সেলসিয়াসে ২৭৩ যোগ করে)", unit: "K" },
              { key: "T2", label: "গ্রাহকের তাপমাত্রা (T₂)", placeholder: "যেমন: ৩০০", unit: "K" }
            ],
            solve: (inputs) => {
              const T1 = inputs.T1 ?? 1;
              const T2 = inputs.T2 ?? 0;
              
              if (T2 > T1) {
                return {
                  result: 0,
                  steps: ["ত্রুটি: গ্রাহকের তাপমাত্রা (T₂) কখনোই উৎসের তাপমাত্রা (T₁) অপেক্ষা বেশি হতে পারে না!"]
                };
              }

              const eff = (1 - T2 / T1) * 100;

              return {
                result: parseFloat(eff.toFixed(2)),
                steps: [
                  `দেওয়া আছে, উৎসের তাপমাত্রা, T₁ = ${T1} K`,
                  `গ্রাহকের তাপমাত্রা, T₂ = ${T2} K`,
                  `সূত্র: η = (১ - T₂ / T₁) × ১০০%`,
                  `η = (১ - ${T2} / ${T1}) × ১০০%`,
                  `η = (১ - ${(T2 / T1).toFixed(4)}) × ১০০%`,
                  `η = ${((1 - T2 / T1)).toFixed(4)} × ১০০%`,
                  `অতএব, কার্নো ইঞ্জিনের কর্মদক্ষতা, η = ${eff.toFixed(2)}%`
                ]
              };
            }
          }
        ]
      }
    ]
  },
  {
    id: "electromagnetism",
    name: "তড়িৎচৌম্বকত্ব",
    englishName: "Electromagnetism",
    iconName: "Zap",
    topics: [
      {
        id: "coulombs_law",
        name: "কুলম্বের সূত্র (Coulomb's Law)",
        englishName: "Coulomb's Law",
        description: "দুটি স্থির বিন্দু আধনের মধ্যকার আকর্ষণ বা বিকর্ষণ বলের মান আধানদ্বয়ের গুণফলের সমানুপাতিক এবং এদের মধ্যবর্তী দূরত্বের বর্গের ব্যস্তানুপাতিক।",
        sirSpecialNote: "মোতাব্বেরুল স্যারের ম্যাজিক টিপ: কুলম্বের বলের দিক সবসময় আধানদ্বয়ের সংযোগকারী সরলরেখা বরাবর হয়ে থাকে। সমধর্মী আধান বিকর্ষণ এবং বিপরীতধর্মী আধান পরস্পরকে আকর্ষণ করে। শূন্য মাধ্যমে কুলম্ব ধ্রুবক k = 9 × 10⁹ N m²/C² ব্যবহার করবে।",
        formulas: [
          {
            id: "coulomb_force",
            name: "স্থির তড়িৎ বল (Coulomb Force - F)",
            expression: "F = k × (q₁ × q₂) / r²",
            variables: [
              { symbol: "q₁", meaning: "প্রথম আধানের মান", unit: "C" },
              { symbol: "q₂", meaning: "দ্বিতীয় আধানের মান", unit: "C" },
              { symbol: "r", meaning: "মধ্যবর্তী দূরত্ব", unit: "m" }
            ],
            description: "শূন্য বা বায়ু মাধ্যমে দুটি আধানের মধ্যকার স্থির তড়িৎ বলের পরিমাণ নির্ণয়ের সূত্র।",
            calculateFields: [
              { key: "q1", label: "প্রথম আধান (q₁)", placeholder: "যেমন: 0.00001 (অথবা microCoulomb)", unit: "C" },
              { key: "q2", label: "দ্বিতীয় আধান (q₂)", placeholder: "যেমন: 0.00002", unit: "C" },
              { key: "r", label: "মধ্যবর্তী দূরত্ব (r)", placeholder: "যেমন: ০.৫", unit: "m" }
            ],
            solve: (inputs) => {
              const q1 = inputs.q1 ?? 0;
              const q2 = inputs.q2 ?? 0;
              const r = inputs.r ?? 1;
              const k = 9e9; // 9 * 10^9

              if (r <= 0) {
                return {
                  result: 0,
                  steps: ["ত্রুটি: দূরত্ব (r) অবশ্যই শূন্যের চেয়ে বেশি হতে হবে।"]
                };
              }

              const force = (k * q1 * q2) / (r * r);

              return {
                result: parseFloat(force.toExponential(4)),
                steps: [
                  `দেওয়া আছে, প্রথম আধান, q₁ = ${q1} C`,
                  `দ্বিতীয় আধান, q₂ = ${q2} C`,
                  `মধ্যবর্তী দূরত্ব, r = ${r} m`,
                  `শূন্য মাধ্যমে কুলম্ব ধ্রুবক, k = ৯ × ১০⁹ N·m²/C²`,
                  `সূত্র: F = k × (q₁ × q₂) / r²`,
                  `F = (৯ × ১০⁹) × (${q1} × ${q2}) / ${r}²`,
                  `F = (৯ × ১০⁹) × (${(q1 * q2).toExponential(6)}) / ${r * r}`,
                  `F = ${(k * q1 * q2).toExponential(6)} / ${r * r}`,
                  `অতএব, তড়িৎ আকর্ষণ/বিকর্ষণ বল, F = ${force.toExponential(4)} N`
                ]
              };
            }
          }
        ]
      }
    ]
  },
  {
    id: "modern_physics",
    name: "আধুনিক পদার্থবিজ্ঞান",
    englishName: "Modern Physics",
    iconName: "Atom",
    topics: [
      {
        id: "relativity",
        name: "আপেক্ষিকতার তত্ত্ব (Theory of Relativity)",
        englishName: "Relativity",
        description: "আলবার্ট আইনস্টাইনের ১৯০৫ সালে প্রকাশিত বিশেষ আপেক্ষিকতার তত্ত্ব অনুযায়ী, আলোর বেগ মহাবিশ্বের সকল পর্যবেক্ষকের সাপেক্ষে ধ্রুব এবং অত্যন্ত উচ্চ বেগে গতিশীল কাঠামোর ক্ষেত্রে সময়, দৈর্ঘ্য ও ভর আপেক্ষিক হয়ে যায়।",
        sirSpecialNote: "মোতাব্বেরুল স্যারের ম্যাজিক টিপ: গতিশীল কাঠামোতে সময় ধীর হয়ে যায় (কাল দীর্ঘায়ন), দৈর্ঘ্য হ্রাস পায় এবং ভর বৃদ্ধি পায়। পরীক্ষায় আলোর বেগ c = 3 × 10⁸ m/s ব্যবহার করবে। বেগ v এর মান সাধারণত ০.৬c বা ০.৮c এভাবে দেওয়া থাকে, হিসাবের সুবিধার্থে!",
        formulas: [
          {
            id: "time_dilation",
            name: "কাল দীর্ঘায়ন (Time Dilation - t)",
            expression: "t = t₀ / √(1 - v²/c²)",
            variables: [
              { symbol: "t₀", meaning: "স্থির বা নিশ্চল সময়", unit: "বছর / সেকেন্ড" },
              { symbol: "v", meaning: "গতিশীল কাঠামোর বেগ", unit: "m/s" }
            ],
            description: "স্থির পর্যবেক্ষকের সাপেক্ষে গতিশীল ঘড়ি ধীর গতিতে চলে। ফলে গতিশীল কাঠামোতে সময় বেশি অতিক্রান্ত হয় বা দীর্ঘায়িত হয়।",
            calculateFields: [
              { key: "t0", label: "স্থির বা নিশ্চল সময় (t₀)", placeholder: "যেমন: ১০", unit: "বছর / সেকেন্ড" },
              { key: "v", label: "কাঠামোর বেগ (v) - আলোর বেগের ভগ্নাংশ (c এর সাপেক্ষে)", placeholder: "যেমন: ০.৮ (যা ০.৮c প্রকাশ করে)", unit: "c" }
            ],
            solve: (inputs) => {
              const t0 = inputs.t0 ?? 0;
              const vFraction = inputs.v ?? 0; // standard fraction of c (e.g. 0.8 means 0.8c)

              if (vFraction >= 1 || vFraction < 0) {
                return {
                  result: 0,
                  steps: ["ত্রুটি: আপেক্ষিকতার তত্ত্বানুযায়ী বেগ (v) অবশ্যই আলোর বেগ (c) এর চেয়ে কম হতে হবে! (0 <= v < 1)"]
                };
              }

              const denominator = Math.sqrt(1 - vFraction * vFraction);
              const t = t0 / denominator;

              return {
                result: parseFloat(t.toFixed(3)),
                steps: [
                  `দেওয়া আছে, স্থির কাঠামোয় সময়, t₀ = ${t0}`,
                  `গতিশীল কাঠামোর বেগ, v = ${vFraction}c`,
                  `আলোর বেগ, c`,
                  `তাহলে, v/c = ${vFraction}`,
                  `সূত্র: t = t₀ / √(১ - v²/c²)`,
                  `t = ${t0} / √(১ - ${vFraction}²)`,
                  `t = ${t0} / √(১ - ${(vFraction * vFraction).toFixed(4)})`,
                  `t = ${t0} / √(${(1 - vFraction * vFraction).toFixed(4)})`,
                  `t = ${t0} / ${denominator.toFixed(4)}`,
                  `অতএব, দীর্ঘায়িত সময়, t = ${t.toFixed(3)}`
                ]
              };
            }
          },
          {
            id: "mass_energy",
            name: "ভর-শক্তি সমীকরণ (Mass-Energy - E)",
            expression: "E = mc²",
            variables: [
              { symbol: "m", meaning: "বস্তুর ভর", unit: "kg" }
            ],
            description: "আইনস্টাইনের বিখ্যাত সমীকরণ যা প্রমাণ করে যে ভর এবং শক্তি মূলত একই জিনিসের ভিন্ন দুটি রূপ। ১ কেজি ভর ধ্বংস হলে বিপুল পরিমাণ শক্তি উৎপন্ন হয়।",
            calculateFields: [
              { key: "m", label: "বস্তুর ভর (m)", placeholder: "যেমন: ০.০০১ (১ গ্রাম)", unit: "kg" }
            ],
            solve: (inputs) => {
              const m = inputs.m ?? 0;
              const c = 3e8; // 3 * 10^8
              const energy = m * c * c;

              return {
                result: parseFloat(energy.toExponential(4)),
                steps: [
                  `দেওয়া আছে, ধ্বংসপ্রাপ্ত ভর, m = ${m} kg`,
                  `আলোর বেগ, c = ৩ × ১০⁸ m/s`,
                  `সূত্র: E = mc²`,
                  `E = ${m} × (৩ × ১০⁸)²`,
                  `E = ${m} × (৯ × ১০¹⁶)`,
                  `অতএব, নির্গত শক্তি, E = ${energy.toExponential(4)} Joules (J)`
                ]
              };
            }
          }
        ]
      }
    ]
  }
];

export const PHYSICS_QUIZ: QuizQuestion[] = [
  {
    id: "q1",
    topicId: "projectile",
    question: "একটি বস্তুকে আনুভূমিকের সাথে কত ডিগ্রি কোণে নিক্ষেপ করলে অনুভূমিক পাল্লা (Horizontal Range) সর্বাধিক হয়?",
    options: ["৩০ ডিগ্রি", "৪৫ ডিগ্রি", "৬০ ডিগ্রি", "৯০ ডিগ্রি"],
    correctIndex: 1,
    explanation: "অনুভূমিক পাল্লার সূত্র R = (u² sin 2θ) / g। পাল্লা সর্বাধিক হবে যখন sin 2θ এর মান সর্বোচ্চ (অর্থাৎ ১) হবে। যেহেতু sin 90° = 1, তাই 2θ = 90° বা θ = 45°। সুতরাং ৪৫° কোণে নিক্ষেপ করলে বস্তু সবচেয়ে দূরে গিয়ে পড়বে।"
  },
  {
    id: "q2",
    topicId: "projectile",
    question: "প্রাসের গতিপথের সর্বোচ্চ বিন্দুতে (Maximum Height) বস্তুর বেগ কত হয়?",
    options: ["সম্পূর্ণ শূন্য হয়", "কেবল অনুভূমিক বেগ থাকে", "কেবল উল্লম্ব বেগ থাকে", "আদি বেগের সমান হয়"],
    correctIndex: 1,
    explanation: "প্রাসের সর্বোচ্চ বিন্দুতে উল্লম্ব বেগ (Vy) শূন্য হয়ে যায়। কিন্তু ধ্রুব অনুভূমিক বেগ (Vx = u cos θ) সর্বদা কার্যকর থাকে। তাই সর্বোচ্চ বিন্দুতে বেগ পুরোপুরি শূন্য হয় না, কেবল অনুভূমিক বেগ থাকে।"
  },
  {
    id: "q3",
    topicId: "pendulum",
    question: "একটি সেকেন্ড দোলকের দোলনকাল (Time Period) কত সেকেন্ড?",
    options: ["১ সেকেন্ড", "২ সেকেন্ড", "৪ সেকেন্ড", "০.৫ সেকেন্ড"],
    correctIndex: 1,
    explanation: "যে সরল দোলকের এক প্রান্ত থেকে অন্য প্রান্তে যেতে ১ সেকেন্ড সময় লাগে, তাকে সেকেন্ড দোলক বলে। যেহেতু পূর্ণ দোলন সম্পন্ন হতে যাওয়া এবং আসা মিলিয়ে মোট ২ সেকেন্ড সময় লাগে, তাই এর দোলনকাল (T) সর্বদা ২ সেকেন্ড।"
  },
  {
    id: "q4",
    topicId: "carnot_engine",
    question: "তাপীয় অপচয় সম্পূর্ণ দূর করা সম্ভব হলেও কার্নো ইঞ্জিনের কর্মদক্ষতা ১০০% হতে পারে না কেন?",
    options: [
      "মহাকর্ষীয় বলের কারণে",
      "গ্রাহকের তাপমাত্রা পরম শূন্য (0 K) করা অসম্ভব বলে",
      "কার্যকরী পদার্থের প্রসারণ ঘটে না বলে",
      "ইঞ্জিনের ঘর্ষণ সম্পূর্ণ দূর করা যায় না বলে"
    ],
    correctIndex: 1,
    explanation: "সূত্র η = (1 - T₂/T₁) × 100%। কর্মদক্ষতা ১০০% বা ১ হতে গেলে গ্রাহকের তাপমাত্রা T₂ = 0 K (পরম শূন্য তাপমাত্রা) হতে হবে। কিন্তু তাপগতিবিদ্যার সূত্রানুযায়ী পরম শূন্য তাপমাত্রা অর্জন করা তাত্ত্বিকভাবে অসম্ভব। তাই কোনো ইঞ্জিনের কর্মদক্ষতা ১০০% হতে পারে না।"
  },
  {
    id: "q5",
    topicId: "relativity",
    question: "বিশেষ আপেক্ষিকতার তত্ত্ব অনুসারে, আলোর বেগের কাছাকাছি গতিশীল কোনো মহাকাশযানের স্থির পর্যবেক্ষকের সাপেক্ষে ঘড়ির গতি কেমন মনে হবে?",
    options: [
      "ঘড়িটি দ্রুত চলবে",
      "ঘড়িটি ধীর গতিতে চলবে (কাল দীর্ঘায়ন)",
      "ঘড়ির গতির কোনো পরিবর্তন হবে না",
      "ঘড়িটি উল্টো ঘুরবে"
    ],
    correctIndex: 1,
    explanation: "আইনস্টাইনের বিশেষ আপেক্ষিকতার তত্ত্বানুযায়ী গতিশীল ঘড়ি স্থির ঘড়ির চেয়ে ধীরগতিতে চলে। একে কাল দীর্ঘায়ন (Time Dilation) বলে। বেগ আলোর বেগের যত কাছাকাছি হবে, ঘড়ি তত বেশি ধীরগতির মনে হবে।"
  },
  {
    id: "q6",
    topicId: "coulombs_law",
    question: "দুটি চার্জ বা আধানের মধ্যকার দূরত্ব দ্বিগুণ করা হলে তাদের পারস্পরিক স্থির তড়িৎ বলের কী পরিবর্তন ঘটবে?",
    options: [
      "বল দ্বিগুণ হবে",
      "বল চারগুণ হবে",
      "বল অর্ধেক হবে",
      "বল এক-চতুর্থাংশ হবে"
    ],
    correctIndex: 3,
    explanation: "কুলম্বের সূত্রানুযায়ী বল F মধ্যবর্তী দূরত্বের বর্গের ব্যস্তানুপাতিক (F ∝ 1/r²)। তাই দূরত্ব (r) দ্বিগুণ করলে বলের মান হবে 1/2² = 1/4 অংশ অর্থাৎ এক-চতুর্থাংশ।"
  }
];
