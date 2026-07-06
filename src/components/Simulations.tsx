import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Sliders, Info, Flame, Eye } from "lucide-react";

interface SimulationProps {
  initialType?: string;
}

export default function Simulations({ initialType = "projectile" }: SimulationProps) {
  const [simType, setSimType] = useState<string>(initialType);

  // Projectile Parameters
  const [projAngle, setProjAngle] = useState<number>(45);
  const [projVelocity, setProjVelocity] = useState<number>(40);
  const [projGravity, setProjGravity] = useState<number>(9.8);
  const [isProjAnimating, setIsProjAnimating] = useState<boolean>(false);
  const [projTime, setProjTime] = useState<number>(0);

  // Pendulum Parameters
  const [pendLength, setPendLength] = useState<number>(1.5);
  const [pendAngle, setPendAngle] = useState<number>(30); // max angle
  const [pendGravity, setPendGravity] = useState<number>(9.8);
  const [isPendAnimating, setIsPendAnimating] = useState<boolean>(true);
  const [pendTime, setPendTime] = useState<number>(0);

  // Canvas Refs
  const projCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const pendCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Animation Frame ID Ref
  const animationFrameRef = useRef<number | null>(null);

  // Reset projectile animation
  const resetProjectile = () => {
    setIsProjAnimating(false);
    setProjTime(0);
  };

  // Reset pendulum animation
  const resetPendulum = () => {
    setPendTime(0);
  };

  // Draw Projectile
  useEffect(() => {
    if (simType !== "projectile") return;

    const canvas = projCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let localTime = projTime;
    let isRunning = isProjAnimating;

    const angleRad = (projAngle * Math.PI) / 180;
    const vx0 = projVelocity * Math.cos(angleRad);
    const vy0 = projVelocity * Math.sin(angleRad);

    // Total flight time
    const tFlight = (2 * vy0) / projGravity;
    // Max height
    const hMax = (vy0 * vy0) / (2 * projGravity);
    // Max range
    const rMax = (projVelocity * projVelocity * Math.sin(2 * angleRad)) / projGravity;

    const draw = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw Grid background
      ctx.strokeStyle = "#f1f5f9";
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw ground
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(0, canvas.height - 40, canvas.width, 40);

      // Coordinate transformation variables
      const scaleX = (canvas.width - 100) / (rMax > 0 ? rMax : 100);
      const scaleY = (canvas.height - 100) / (hMax > 0 ? hMax : 50);
      const scale = Math.min(scaleX, scaleY, 4.5); // Unified scale factor

      const originX = 50;
      const originY = canvas.height - 40;

      // Draw full trajectory path (dashed line)
      ctx.beginPath();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 2;
      for (let t = 0; t <= tFlight; t += 0.05) {
        const x = vx0 * t;
        const y = vy0 * t - 0.5 * projGravity * t * t;
        ctx.lineTo(originX + x * scale, originY - y * scale);
      }
      ctx.stroke();
      ctx.setLineDash([]); // reset

      // Draw Max Height indicator
      const hMaxX = originX + (rMax / 2) * scale;
      const hMaxY = originY - hMax * scale;
      ctx.beginPath();
      ctx.arc(hMaxX, hMaxY, 5, 0, 2 * Math.PI);
      ctx.fillStyle = "#ef4444";
      ctx.fill();
      ctx.fillStyle = "#ef4444";
      ctx.font = "11px sans-serif";
      ctx.fillText(`সর্বোচ্চ উচ্চতা H = ${hMax.toFixed(2)} m`, hMaxX - 60, hMaxY - 10);

      // Draw Range indicator
      const rangeX = originX + rMax * scale;
      ctx.beginPath();
      ctx.arc(rangeX, originY, 5, 0, 2 * Math.PI);
      ctx.fillStyle = "#10b981";
      ctx.fill();
      ctx.fillStyle = "#10b981";
      ctx.font = "11px sans-serif";
      ctx.fillText(`পাল্লা R = ${rMax.toFixed(2)} m`, rangeX - 50, originY + 25);

      // Calculate current position of projectile
      let currentX = vx0 * localTime;
      let currentY = vy0 * localTime - 0.5 * projGravity * localTime * localTime;

      // Bound within ground
      if (currentY < 0) {
        currentY = 0;
        currentX = vx0 * tFlight;
        isRunning = false;
        setIsProjAnimating(false);
      }

      const drawX = originX + currentX * scale;
      const drawY = originY - currentY * scale;

      // Draw projectile sphere with glowing shadow
      ctx.shadowColor = "#6366f1";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(drawX, drawY, 8, 0, 2 * Math.PI);
      ctx.fillStyle = "#4f46e5";
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.shadowBlur = 0; // reset shadow

      // Draw real-time vectors
      if (localTime > 0 && localTime < tFlight) {
        // Horiz Velocity Vector (constant)
        ctx.beginPath();
        ctx.moveTo(drawX, drawY);
        ctx.lineTo(drawX + vx0 * 0.5, drawY);
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 2;
        ctx.stroke();
        // Label
        ctx.fillStyle = "#f59e0b";
        ctx.font = "9px sans-serif";
        ctx.fillText("Vx", drawX + vx0 * 0.5 + 4, drawY + 3);

        // Vert Velocity Vector (changing)
        const vy = vy0 - projGravity * localTime;
        ctx.beginPath();
        ctx.moveTo(drawX, drawY);
        ctx.lineTo(drawX, drawY - vy * 0.5);
        ctx.strokeStyle = "#3b82f6";
        ctx.lineWidth = 2;
        ctx.stroke();
        // Label
        ctx.fillStyle = "#3b82f6";
        ctx.fillText("Vy", drawX - 15, drawY - vy * 0.5);
      }

      // Live Stats Box on Canvas
      ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
      ctx.fillRect(15, 15, 200, 90);
      ctx.strokeStyle = "rgba(99, 102, 241, 0.3)";
      ctx.lineWidth = 1;
      ctx.strokeRect(15, 15, 200, 90);

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 12px sans-serif";
      ctx.fillText("রিয়েল-টাইম তথ্য", 25, 33);
      ctx.font = "11px sans-serif";
      ctx.fillStyle = "#cbd5e1";
      ctx.fillText(`সময় (t): ${localTime.toFixed(2)} s`, 25, 52);
      ctx.fillText(`অনুভূমিক দূরত্ব (x): ${(currentX).toFixed(2)} m`, 25, 68);
      ctx.fillText(`উল্লম্ব উচ্চতা (y): ${(currentY).toFixed(2)} m`, 25, 84);

      if (isRunning) {
        localTime += 0.016; // approximately 60fps increments
        setProjTime(localTime);
        animationFrameRef.current = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [simType, projAngle, projVelocity, projGravity, isProjAnimating]);

  // Draw Simple Pendulum
  useEffect(() => {
    if (simType !== "pendulum") return;

    const canvas = pendCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let localTime = pendTime;
    const isRunning = isPendAnimating;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Support platform
      ctx.fillStyle = "#475569";
      ctx.fillRect(canvas.width / 2 - 40, 20, 80, 8);

      const originX = canvas.width / 2;
      const originY = 28;

      // Angular frequency ω = √(g / L)
      const omega = Math.sqrt(pendGravity / pendLength);
      // Theta relative to time: θ(t) = θ_max * cos(ω * t)
      const thetaMaxRad = (pendAngle * Math.PI) / 180;
      const currentTheta = thetaMaxRad * Math.cos(omega * localTime);

      // Length scale: e.g. 1.5 meters mapped to 180 pixels
      const visualLength = pendLength * 120;

      const bobX = originX + visualLength * Math.sin(currentTheta);
      const bobY = originY + visualLength * Math.cos(currentTheta);

      // Draw dashed trajectory path for bob
      ctx.beginPath();
      ctx.setLineDash([3, 3]);
      ctx.arc(originX, originY, visualLength, (Math.PI / 2) - thetaMaxRad, (Math.PI / 2) + thetaMaxRad);
      ctx.strokeStyle = "#94a3b8";
      ctx.stroke();
      ctx.setLineDash([]); // reset

      // Draw string line
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.lineTo(bobX, bobY);
      ctx.strokeStyle = "#64748b";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Draw center vertical reference line (subtle)
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.lineTo(originX, originY + visualLength + 10);
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Draw bob (glowing weight sphere)
      ctx.shadowColor = "#fbbf24";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(bobX, bobY, 16, 0, 2 * Math.PI);
      ctx.fillStyle = "#d97706";
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.shadowBlur = 0; // reset

      // Draw Tension & Gravity vectors at the bob
      // Gravity Vector (downwards)
      ctx.beginPath();
      ctx.moveTo(bobX, bobY);
      ctx.lineTo(bobX, bobY + 50);
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 2;
      ctx.stroke();
      // Arrowhead for gravity
      ctx.fillStyle = "#ef4444";
      ctx.font = "10px sans-serif";
      ctx.fillText("W = mg", bobX - 18, bobY + 62);

      // Tension vector (along string towards support)
      const tensionX = bobX - 45 * Math.sin(currentTheta);
      const tensionY = bobY - 45 * Math.cos(currentTheta);
      ctx.beginPath();
      ctx.moveTo(bobX, bobY);
      ctx.lineTo(tensionX, tensionY);
      ctx.strokeStyle = "#3b82f6";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = "#3b82f6";
      ctx.fillText("Tension (T)", tensionX - 25, tensionY - 8);

      // Live Info Text on Canvas
      ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
      ctx.fillRect(15, 15, 220, 95);
      ctx.strokeStyle = "rgba(245, 158, 11, 0.3)";
      ctx.strokeRect(15, 15, 220, 95);

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 12px sans-serif";
      ctx.fillText("দোলক রিয়েল-টাইম তথ্য", 25, 33);
      ctx.font = "11px sans-serif";
      ctx.fillStyle = "#cbd5e1";
      ctx.fillText(`অতিক্রান্ত সময় (t): ${localTime.toFixed(2)} s`, 25, 52);
      ctx.fillText(`বর্তমান কোণ (θ): ${((currentTheta * 180) / Math.PI).toFixed(1)}°`, 25, 68);
      const period = 2 * Math.PI * Math.sqrt(pendLength / pendGravity);
      ctx.fillText(`তাত্ত্বিক পর্যায়কাল (T): ${period.toFixed(2)} s`, 25, 84);

      if (isRunning) {
        localTime += 0.022; // increment time based on animation tick
        setPendTime(localTime);
        animationFrameRef.current = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [simType, pendLength, pendAngle, pendGravity, isPendAnimating]);

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
      {/* Simulation Header with select */}
      <div className="bg-slate-900 px-6 py-5 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold font-sans flex items-center gap-2">
            <Eye className="w-5 h-5 text-amber-400" />
            মোতাব্বেরুল ইন্টারেক্টিভ সিমুলেশন ল্যাব
          </h2>
          <p className="text-xs text-slate-400 mt-1">প্রকৃতির জটিল নিয়মগুলোকে নিজের চোখে দেখার ডিজিটাল গবেষণাগার</p>
        </div>

        <div className="flex gap-2">
          <button
            id="sim-type-projectile-btn"
            onClick={() => { setSimType("projectile"); resetProjectile(); }}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              simType === "projectile" ? "bg-amber-500 text-slate-900" : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            প্রাস (Projectile)
          </button>
          <button
            id="sim-type-pendulum-btn"
            onClick={() => { setSimType("pendulum"); resetPendulum(); }}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              simType === "pendulum" ? "bg-amber-500 text-slate-900" : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            সরল দোলক (Pendulum)
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 p-6">
        {/* Visualizer Canvas Card */}
        <div className="lg:col-span-8 flex flex-col bg-slate-50 rounded-2xl border border-slate-100 p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-slate-500">লাইভ সিমুলেটর সক্রিয়</span>
            </div>

            <div className="flex items-center gap-2">
              {simType === "projectile" ? (
                <button
                  id="anim-toggle-proj-btn"
                  onClick={() => setIsProjAnimating(!isProjAnimating)}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
                >
                  {isProjAnimating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isProjAnimating ? "থামাও" : "শুরু করো"}
                </button>
              ) : (
                <button
                  id="anim-toggle-pend-btn"
                  onClick={() => setIsPendAnimating(!isPendAnimating)}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
                >
                  {isPendAnimating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isPendAnimating ? "থামাও" : "শুরু করো"}
                </button>
              )}

              <button
                id="reset-sim-btn"
                onClick={simType === "projectile" ? resetProjectile : resetPendulum}
                className="p-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 transition cursor-pointer"
                title="রিসেট করুন"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="relative w-full overflow-x-auto">
            {simType === "projectile" ? (
              <canvas
                id="projectile-canvas"
                ref={projCanvasRef}
                width={720}
                height={400}
                className="mx-auto bg-white rounded-xl border border-slate-200 shadow-inner max-w-full"
              />
            ) : (
              <canvas
                id="pendulum-canvas"
                ref={pendCanvasRef}
                width={720}
                height={400}
                className="mx-auto bg-white rounded-xl border border-slate-200 shadow-inner max-w-full"
              />
            )}
          </div>
        </div>

        {/* Param Control Panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-50/50 rounded-2xl border border-slate-100 p-5 space-y-5">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3">
              <Sliders className="w-4 h-4 text-indigo-600" />
              পরামিতি নিয়ন্ত্রণ করুন (Controls)
            </h3>

            {simType === "projectile" ? (
              <div className="space-y-4">
                {/* Velocity */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <label>আদি বেগ (u)</label>
                    <span className="font-mono text-indigo-600">{projVelocity} m/s</span>
                  </div>
                  <input
                    id="slider-proj-vel"
                    type="range"
                    min={15}
                    max={60}
                    step={1}
                    value={projVelocity}
                    onChange={(e) => {
                      setProjVelocity(parseFloat(e.target.value));
                      resetProjectile();
                    }}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>

                {/* Angle */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <label>নিক্ষেপণ কোণ (θ)</label>
                    <span className="font-mono text-indigo-600">{projAngle}°</span>
                  </div>
                  <input
                    id="slider-proj-ang"
                    type="range"
                    min={10}
                    max={85}
                    step={1}
                    value={projAngle}
                    onChange={(e) => {
                      setProjAngle(parseFloat(e.target.value));
                      resetProjectile();
                    }}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>

                {/* Gravity */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <label>অভিকর্ষজ ত্বরণ (g)</label>
                    <span className="font-mono text-indigo-600">{projGravity} m/s²</span>
                  </div>
                  <select
                    id="select-proj-g"
                    value={projGravity}
                    onChange={(e) => {
                      setProjGravity(parseFloat(e.target.value));
                      resetProjectile();
                    }}
                    className="w-full p-2 text-xs bg-white border border-slate-200 rounded-lg font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  >
                    <option value={9.8}>পৃথিবী (g = 9.8 m/s²)</option>
                    <option value={1.62}>চাঁদ (g = 1.62 m/s²)</option>
                    <option value={24.79}>বৃহস্পতি (g = 24.79 m/s²)</option>
                    <option value={3.71}>মঙ্গল (g = 3.71 m/s²)</option>
                  </select>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Length */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <label>কার্যকরী দৈর্ঘ্য (L)</label>
                    <span className="font-mono text-amber-600">{pendLength} m</span>
                  </div>
                  <input
                    id="slider-pend-len"
                    type="range"
                    min={0.5}
                    max={2.5}
                    step={0.1}
                    value={pendLength}
                    onChange={(e) => {
                      setPendLength(parseFloat(e.target.value));
                      resetPendulum();
                    }}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                {/* Angle */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <label>নিক্ষেপণ কোণ (θ)</label>
                    <span className="font-mono text-amber-600">{pendAngle}°</span>
                  </div>
                  <input
                    id="slider-pend-ang"
                    type="range"
                    min={5}
                    max={50}
                    step={1}
                    value={pendAngle}
                    onChange={(e) => {
                      setPendAngle(parseFloat(e.target.value));
                      resetPendulum();
                    }}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                {/* Gravity */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <label>অভিকর্ষজ ত্বরণ (g)</label>
                    <span className="font-mono text-amber-600">{pendGravity} m/s²</span>
                  </div>
                  <select
                    id="select-pend-g"
                    value={pendGravity}
                    onChange={(e) => {
                      setPendGravity(parseFloat(e.target.value));
                      resetPendulum();
                    }}
                    className="w-full p-2 text-xs bg-white border border-slate-200 rounded-lg font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  >
                    <option value={9.8}>পৃথিবী (g = 9.8 m/s²)</option>
                    <option value={1.62}>চাঁদ (g = 1.62 m/s²)</option>
                    <option value={24.79}>বৃহস্পতি (g = 24.79 m/s²)</option>
                    <option value={3.71}>মঙ্গল (g = 3.71 m/s²)</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Motabberul Sir Specific Interactive Tip */}
          <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5 space-y-3">
            <h4 className="font-bold text-indigo-900 flex items-center gap-1.5 text-sm">
              <Info className="w-4 h-4 text-indigo-600" />
              স্যারের বিশেষ টিপস
            </h4>
            <p className="text-xs text-indigo-800 leading-relaxed">
              {simType === "projectile" ? (
                "খেয়াল করো, ৪৫° কোণে নিক্ষেপ করলে বস্তু সবচেয়ে বেশি দূরে যায় (R_max)। কারণ sin(2 × 45°) = sin(90°) = 1। যদি কোণ বাড়াও বা কমাও, তবে পাল্লা কমে যাবে। আবার ৩০° এবং ৬০° কোণে নিক্ষেপ করলে অনুভূমিক পাল্লা কিন্তু একই হবে! দুটি কোণের যোগফল ৯০° হলে তাদের পাল্লা সমান হয়।"
              ) : (
                "দেখতে পাচ্ছো? কার্যকরী দৈর্ঘ্য (L) যতো বেশি হচ্ছে, দোলনকালও (T) ততো বাড়ছে! এর কারণ দোলনকাল দৈর্ঘ্যের বর্গমূলের সমানুপাতিক (T ∝ √L)। আবার অভিকর্ষজ ত্বরণ বাড়লে দোলনকাল কমে যাবে, যেমনটি বৃহস্পতি গ্রহে বা চাঁদের ক্ষেত্রে দোলকের আচরণ দিয়ে তুমি সহজেই বুঝতে পারছো।"
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
