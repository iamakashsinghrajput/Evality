"use client";

import { useEffect, useRef } from "react";

/* ── Siri-style animated waves (canvas) ── */
function SiriWaves() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();

    const waves = [
      { amplitude: 22, frequency: 0.015, speed: 0.03, color: "rgba(234,179,8,0.8)", width: 3 },
      { amplitude: 18, frequency: 0.02, speed: -0.025, color: "rgba(202,138,4,0.6)", width: 2.5 },
      { amplitude: 14, frequency: 0.025, speed: 0.035, color: "rgba(250,204,21,0.7)", width: 2 },
      { amplitude: 10, frequency: 0.03, speed: -0.04, color: "rgba(253,224,71,0.5)", width: 1.5 },
      { amplitude: 26, frequency: 0.012, speed: 0.02, color: "rgba(234,179,8,0.3)", width: 4 },
    ];

    let t = 0;

    const draw = () => {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      const midY = h / 2;

      for (const wave of waves) {
        ctx.beginPath();

        // Create gradient that fades at edges
        const grad = ctx.createLinearGradient(0, 0, w, 0);
        const c = wave.color;
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.15, c);
        grad.addColorStop(0.5, c);
        grad.addColorStop(0.85, c);
        grad.addColorStop(1, "transparent");

        ctx.strokeStyle = grad;
        ctx.lineWidth = wave.width;
        ctx.lineCap = "round";

        for (let x = 0; x <= w; x++) {
          // Envelope: fade amplitude at edges
          const env = Math.sin((x / w) * Math.PI);
          const y =
            midY +
            Math.sin(x * wave.frequency + t * wave.speed * 60) *
              wave.amplitude *
              env;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Subtle filled glow under the main wave
      ctx.beginPath();
      const fillGrad = ctx.createLinearGradient(0, 0, w, 0);
      fillGrad.addColorStop(0, "transparent");
      fillGrad.addColorStop(0.2, "rgba(234,179,8,0.08)");
      fillGrad.addColorStop(0.5, "rgba(234,179,8,0.12)");
      fillGrad.addColorStop(0.8, "rgba(234,179,8,0.08)");
      fillGrad.addColorStop(1, "transparent");

      for (let x = 0; x <= w; x++) {
        const env = Math.sin((x / w) * Math.PI);
        const y =
          midY +
          Math.sin(x * 0.015 + t * 0.03 * 60) * 22 * env;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fillStyle = fillGrad;
      ctx.fill();

      t += 1 / 60;
      animId = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="h-[130px] my-2">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}

/* ── avatar group helper ── */
function AvatarGroup() {
  const colors = ["#E8A87C", "#6357D9", "#C38D6B", "#A67B5B"];
  return (
    <div className="flex -space-x-2">
      {colors.map((c, i) => (
        <div
          key={i}
          className="w-6 h-6 rounded-full border-2 border-white"
          style={{ backgroundColor: c }}
        />
      ))}
      <div className="w-6 h-6 rounded-full border-2 border-white bg-[#6357D9] flex items-center justify-center text-[8px] text-white font-bold">
        +
      </div>
    </div>
  );
}

/* ── Pipeline Overview card ── */
function PipelineCard() {
  const stages = [
    { name: "Screening candidates", time: "09AM - 10AM" },
    { name: "Client Interview Prep", time: "08AM - 11AM" },
    { name: "Offer & Placement", time: "11AM - 12PM" },
    { name: "Bulk Outreach Calls", time: "11AM - 12PM" },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5 w-[280px] shrink-0">
      <h3 className="text-[15px] font-bold text-gray-900 mb-4">
        Today&apos;s Pipeline
      </h3>
      <div className="space-y-3.5">
        {stages.map((stage, i) => (
          <div key={i} className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[12px] font-medium text-gray-800">
                {stage.name}
              </div>
              <div className="text-[10px] text-gray-400 mt-0.5">
                {stage.time}
              </div>
            </div>
            <AvatarGroup />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── AI Voice Assistant card (iOS 18 Siri edge glow) ── */
function AssistantCard() {
  return (
    <div className="relative w-[380px] shrink-0 rounded-2xl">
      {/* Animated gradient border — the iOS 18 Siri edge glow */}
      <div
        className="absolute -inset-[2px] rounded-2xl siri-edge-glow"
        style={{
          background:
            "conic-gradient(from var(--siri-angle, 0deg), #6357D9, #4A3FC0, #7B6FE0, #8B7FE8, #C8C2F5, #6357D9, #4A3FC0, #8B7FE8, #6357D9)",
          animation: "siri-spin 4s linear infinite",
        }}
      />
      {/* Blurred duplicate for the outer glow effect */}
      <div
        className="absolute -inset-[6px] rounded-2xl opacity-50 blur-[12px]"
        style={{
          background:
            "conic-gradient(from var(--siri-angle, 0deg), #6357D9, #4A3FC0, #7B6FE0, #8B7FE8, #C8C2F5, #6357D9, #4A3FC0, #8B7FE8, #6357D9)",
          animation: "siri-spin 4s linear infinite",
        }}
      />
      {/* Even more diffused outer glow */}
      <div
        className="absolute -inset-[14px] rounded-3xl opacity-25 blur-[25px]"
        style={{
          background:
            "conic-gradient(from var(--siri-angle, 0deg), #6357D9, #4A3FC0, #7B6FE0, #8B7FE8, #C8C2F5, #6357D9, #4A3FC0, #8B7FE8, #6357D9)",
          animation: "siri-spin 4s linear infinite",
        }}
      />

      {/* Inner card content */}
      <div className="relative bg-[#0a0a14] rounded-2xl p-6 z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
              </svg>
            </div>
            <h3 className="text-[13px] font-semibold text-white/90">
              AI Co-Pilot
            </h3>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[9px] text-emerald-400/80 font-medium uppercase tracking-wider">Live</span>
          </div>
        </div>

        {/* Center visual — flowing Siri waves */}
        <SiriWaves />

        {/* Chat bubble */}
        <div className="bg-white/[0.07] backdrop-blur-sm rounded-xl px-4 py-3 border border-white/[0.06] mb-3">
          <p className="text-[11px] text-white/60 leading-[1.6]">
            &ldquo;Found 12 matching profiles for Senior React Developer.
            3 candidates ready for screening.&rdquo;
          </p>
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-between">
          <span className="text-[9px] text-white/30 tracking-wide uppercase">Listening...</span>
          <button className="w-8 h-8 rounded-full bg-[#6357D9] flex items-center justify-center text-white hover:bg-[#4A3FC0] transition-colors shadow-[0_0_20px_rgba(99,87,217,0.3)]">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Team Performance card (gauge + stats) ── */
function GaugeCard() {
  const stats = [
    { color: "#6357D9", label: "Job Boards", value: "55%" },
    { color: "#8B7FE8", label: "Referrals", value: "20%" },
    { color: "#A9A0ED", label: "AI Outreach", value: "15%" },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-5 w-[240px] shrink-0">
      <h3 className="text-[15px] font-bold text-gray-900 mb-3">
        Scale Without Chaos
      </h3>

      {/* Gauge / semi-circle */}
      <div className="flex justify-center mb-3">
        <div className="relative w-[130px] h-[70px]">
          <svg viewBox="0 0 140 75" className="w-full h-full">
            <path
              d="M 10 70 A 60 60 0 0 1 130 70"
              fill="none"
              stroke="#f0f0f0"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 10 70 A 60 60 0 0 1 50 18"
              fill="none"
              stroke="#6357D9"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 55 15 A 60 60 0 0 1 95 15"
              fill="none"
              stroke="#8B7FE8"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 100 18 A 60 60 0 0 1 130 70"
              fill="none"
              stroke="#A9A0ED"
              strokeWidth="12"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-0">
            <div className="text-[10px] text-gray-400">Total</div>
            <div className="text-[22px] font-bold text-gray-900 leading-tight">
              12.450
            </div>
          </div>
        </div>
      </div>

      {/* stats list */}
      <div className="space-y-2 mb-3">
        {stats.map((s) => (
          <div key={s.label + s.value} className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-[11px] text-gray-600">
              <span
                className="w-2.5 h-2.5 rounded-sm"
                style={{ backgroundColor: s.color }}
              />
              {s.label}
            </span>
            <span className="text-[11px] font-medium text-gray-700">
              {s.value}
            </span>
          </div>
        ))}
      </div>

      <button className="w-full py-2 text-[12px] font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
        View details
      </button>
    </div>
  );
}

/* ── Hero Section ── */
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-28 md:pt-32 pb-0">
      {/* Decorative border lines on left and right */}
      <div className="absolute top-0 left-[8%] w-px h-full bg-gray-100 hidden lg:block" />
      <div className="absolute top-0 right-[8%] w-px h-full bg-gray-100 hidden lg:block" />

      {/* Hero content */}
      <div className="relative z-10 flex flex-col items-center px-5 md:px-8 lg:px-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 bg-white shadow-sm mb-6">
          <span className="w-3 h-3 rounded-sm" style={{ background: "linear-gradient(135deg, #7B6FE0, #6357D9, #4A3FC0)" }} />
          <span className="text-[13px] font-medium text-gray-700">
            AI-Powered Recruitment OS
          </span>
        </div>

        {/* Heading */}
        <h1 className="font-display text-[36px] md:text-[48px] lg:text-[64px] font-bold leading-[1.05] tracking-[-0.02em] text-center text-gray-900 max-w-4xl">
          The All-in-One AI Hub for Recruitment Agencies
        </h1>

        {/* Subheading */}
        <p className="mt-5 text-[15px] md:text-[16px] text-gray-500 leading-relaxed max-w-lg text-center">
          Simple control for owners, smart co-pilot for recruiters.
          Automate job creation to profile matching&mdash;cut manual work
          and scale fast.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 mt-8 w-full sm:w-auto">
          <a
            href="#demo"
            className="inline-flex items-center justify-center px-7 py-3 text-[15px] font-semibold text-white rounded-full hover:shadow-lg hover:shadow-[#6357D9]/30 transition-all duration-300 active:scale-[0.98]"
            style={{ background: "linear-gradient(135deg, #7B6FE0, #6357D9, #4A3FC0)" }}
          >
            Get Started
          </a>
          <a
            href="#demo"
            className="inline-flex items-center justify-center px-7 py-3 text-[15px] font-semibold text-gray-700 bg-white border border-gray-200 rounded-full hover:border-gray-300 transition-all duration-300 active:scale-[0.98]"
          >
            Book a Demo
          </a>
        </div>
      </div>

      {/* Gradient background - starts above cards, extends behind them */}
      <div
        className="absolute bottom-0 left-0 right-0 z-0"
        style={{ height: "55%" }}
      >
        {/* Main warm gradient mesh */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 60% at 30% 65%, #4A3FC0 0%, transparent 70%), " +
              "radial-gradient(ellipse 50% 55% at 70% 55%, #6357D9 0%, transparent 70%), " +
              "radial-gradient(ellipse 70% 50% at 50% 75%, #5549CC 0%, transparent 60%), " +
              "radial-gradient(ellipse 40% 45% at 80% 70%, #7B6FE0 0%, transparent 60%), " +
              "radial-gradient(ellipse 40% 40% at 20% 80%, #8B7FE8 0%, transparent 60%), " +
              "linear-gradient(to bottom, transparent 0%, #D6D0F9 100%)",
          }}
        />
        {/* Soft fade to white at the top edge of the gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, white 0%, rgba(255,255,255,0.4) 25%, rgba(255,255,255,0) 50%)",
          }}
        />
        {/* Subtle fade at bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[10%]"
          style={{
            background:
              "linear-gradient(to bottom, transparent, rgba(255,255,255,0.3))",
          }}
        />
      </div>

      {/* Dashboard cards section */}
      <div className="relative mt-14 md:mt-20 h-[420px] md:h-[400px] lg:h-[420px]">

        {/* Grid lines at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-15 overflow-hidden">
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        {/* Cards - staggered layout, desktop only shows the overlapping arrangement */}
        {/* Mobile: stacked vertically */}
        <div className="relative z-10 flex flex-col items-center gap-5 px-5 md:px-8 lg:hidden">
          <PipelineCard />
          <AssistantCard />
          <GaugeCard />
        </div>

        {/* Desktop: staggered overlapping layout */}
        <div className="relative z-10 hidden lg:block max-w-[1050px] mx-auto h-full">
          {/* Left card - slightly lower */}
          <div className="absolute left-0 top-[60px]">
            <PipelineCard />
          </div>
          {/* Center card - elevated, overlapping */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[20px]">
            <AssistantCard />
          </div>
          {/* Right card - slightly lower */}
          <div className="absolute right-0 top-[40px]">
            <GaugeCard />
          </div>
        </div>
      </div>
    </section>
  );
}