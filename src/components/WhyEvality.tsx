"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

const stats = [
  {
    id: "screening",
    value: 70,
    prefix: "-",
    suffix: "%",
    title: "SCREENING TIME",
    label: "Elevate your recruitment strategy with a massive reduction in recruiter screening time.",
    bgColor: "bg-[#6BA8A0]",
  },
  {
    id: "speed",
    value: 6,
    prefix: "",
    suffix: "X",
    title: "SHORTLISTING SPEED",
    label: "Get real-time insights into candidate matching, speeding up your shortlisting pipeline.",
    bgColor: "bg-[#F2CB57]",
  },
  {
    id: "intent",
    value: 92,
    prefix: "+",
    suffix: "%",
    title: "INTENT ACCURACY",
    label: "Streamline your hiring process and make informed decisions with high-accuracy intent analysis.",
    bgColor: "bg-[#D1D8D9]",
  },
  {
    id: "quality",
    value: 40,
    prefix: "+",
    suffix: "%",
    title: "MATCH QUALITY",
    label: "Improvement in overall match quality, ensuring long-term retention and better team synergy.",
    bgColor: "bg-[#E87A65]", // Coral color to complement the palette
  },
];

function AnimatedStat({ value, suffix, prefix = "" }: { value: number; suffix: string; prefix?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          animate(count, value, { duration: 2, ease: "easeOut" });
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [count, value]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (v) => {
      if (ref.current) {
        ref.current.textContent = `${prefix}${v}${suffix}`;
      }
    });
    return unsubscribe;
  }, [rounded, prefix, suffix]);

  return (
    <span ref={ref} className="text-[64px] font-medium text-white leading-none tracking-tight">
      {prefix}0{suffix}
    </span>
  );
}

// Background Pattern component (the tiny crosses)
function CardPattern() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-[0.12] pointer-events-none z-0" xmlns="http://www.w3.org/2000/svg">
      <pattern id="crossPattern" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M11.5 11.5 V8 h1 v3.5 h3.5 v1 h-3.5 V16 h-1 v-3.5 H8 v-1 h3.5 Z" fill="white" />
      </pattern>
      <rect width="100%" height="100%" fill="url(#crossPattern)" />
    </svg>
  );
}

export default function App() {
  return (
    <section className="relative py-12 md:py-16 bg-[#F8F9FA] overflow-hidden font-sans min-h-screen">
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20 max-w-3xl mx-auto"
        >
          <h2 className="text-[36px] md:text-[48px] lg:text-[56px] font-bold leading-[1.1] tracking-[-0.02em] text-gray-900 mb-6">
            Built to Transform How Agencies Recruit
          </h2>
          <p className="text-[16px] md:text-[18px] text-gray-500 leading-relaxed font-light">
            Recruitment agencies spend hours reading resumes, making screening calls, and chasing
            candidates across pipelines. Evality automates all of it—from smart resume scoring
            to AI voice pre-screening.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          
          {/* Card 1: Teal Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`relative rounded-[32px] p-8 ${stats[0].bgColor} flex flex-col h-[520px] shadow-2xl overflow-hidden group`}
          >
            <CardPattern />
            <div className="relative z-10 flex flex-col h-full">
              <div className="text-[11px] font-bold tracking-[0.15em] uppercase text-white mb-4">
                {stats[0].title}
              </div>
              <div className="mb-4">
                <AnimatedStat value={stats[0].value} suffix={stats[0].suffix} prefix={stats[0].prefix} />
              </div>
              <p className="text-[14px] text-white/90 leading-relaxed max-w-[90%]">
                {stats[0].label}
              </p>

              {/* Specific Chart 1 */}
              <div className="absolute inset-x-8 bottom-[88px] h-36 flex items-end opacity-90 group-hover:opacity-100 transition-opacity">
                <div className="flex-1 bg-[#2A4B47] relative h-[52%]">
                  <div className="absolute top-0 inset-x-0 h-[3px] bg-[#F2CB57]" />
                  <div className="absolute -top-7 inset-x-0 text-center text-white text-[13px] font-medium">52%</div>
                </div>
                <div className="flex-1 bg-[#2A4B47] relative h-[98%]">
                  <div className="absolute top-0 inset-x-0 h-[3px] bg-[#F2CB57]" />
                  <div className="absolute -top-7 inset-x-0 text-center text-white text-[13px] font-medium">98%</div>
                </div>
                <div className="flex-1 bg-[#2A4B47] relative h-[88%]">
                  <div className="absolute -top-7 inset-x-0 text-center text-white text-[13px] font-medium">88%</div>
                </div>
                <div className="flex-1 bg-[#2A4B47] relative h-[37%]">
                  <div className="absolute -top-7 inset-x-0 text-center text-white text-[13px] font-medium">37%</div>
                </div>
                <div className="flex-1 bg-[#2A4B47] relative h-[61%]">
                  <div className="absolute top-0 inset-x-0 h-[3px] bg-[#F2CB57]" />
                  <div className="absolute -top-7 inset-x-0 text-center text-white text-[13px] font-medium">61%</div>
                </div>
              </div>

              <div className="mt-auto relative z-10 pt-6">
                <div className="h-px w-full bg-white/30 mb-5" />
                <div className="flex justify-between items-center text-white cursor-pointer hover:opacity-80 transition-opacity">
                  <span className="text-[16px] font-medium">See Detailed Report</span>
                  <span className="text-xl leading-none">&rarr;</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Yellow Line Chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={`relative rounded-[32px] p-8 ${stats[1].bgColor} flex flex-col h-[520px] shadow-2xl overflow-hidden group`}
          >
            <CardPattern />
            <div className="relative z-10 flex flex-col h-full">
              <div className="text-[11px] font-bold tracking-[0.15em] uppercase text-white mb-4">
                {stats[1].title}
              </div>
              <div className="mb-4">
                <AnimatedStat value={stats[1].value} suffix={stats[1].suffix} prefix={stats[1].prefix} />
              </div>
              <p className="text-[14px] text-white/90 leading-relaxed max-w-[90%]">
                {stats[1].label}
              </p>

              {/* Specific Chart 2 */}
              <div className="absolute inset-x-8 bottom-[88px] h-[140px] opacity-90 group-hover:opacity-100 transition-opacity">
                <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path d="M0,65 C 20,40 30,30 50,55 C 70,75 80,60 100,60" fill="none" stroke="white" strokeWidth="2.5" strokeDasharray="5 5" />
                  <circle cx="58" cy="61" r="5" fill="none" stroke="white" strokeWidth="2.5" />
                </svg>
                <div className="absolute bottom-8 left-[58%] -translate-x-1/2 w-[15%] h-[55%] bg-black/10 rounded-t-sm" />
                <div className="absolute bottom-2 left-[58%] -translate-x-1/2 bg-black text-white text-[11px] font-bold px-2 py-1 rounded-sm">2026</div>
                <div className="absolute bottom-3 left-0 text-black/50 text-[11px] font-medium">2024</div>
                <div className="absolute bottom-3 left-[28%] text-black/50 text-[11px] font-medium">2025</div>
                <div className="absolute bottom-3 left-[82%] text-black/50 text-[11px] font-medium">2027</div>
              </div>

              <div className="mt-auto relative z-10 pt-6">
                <div className="h-px w-full bg-white/30 mb-5" />
                <div className="flex justify-between items-center text-white cursor-pointer hover:opacity-80 transition-opacity">
                  <span className="text-[16px] font-medium">See Detailed Report</span>
                  <span className="text-xl leading-none">&rarr;</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Gray Area Chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={`relative rounded-[32px] p-8 ${stats[2].bgColor} flex flex-col h-[520px] shadow-2xl overflow-hidden group`}
          >
            <CardPattern />
            <div className="relative z-10 flex flex-col h-full">
              <div className="text-[11px] font-bold tracking-[0.15em] uppercase text-white mb-4">
                {stats[2].title}
              </div>
              <div className="mb-4">
                <AnimatedStat value={stats[2].value} suffix={stats[2].suffix} prefix={stats[2].prefix} />
              </div>
              <p className="text-[14px] text-white/90 leading-relaxed max-w-[90%]">
                {stats[2].label}
              </p>

              {/* Specific Chart 3 */}
              <div className="absolute inset-x-8 bottom-[88px] h-36 opacity-90 group-hover:opacity-100 transition-opacity">
                <div className="w-full h-full flex items-end">
                  <div className="flex-[0.45] h-[85%] bg-[#1A2634] border-t-[3px] border-[#6BA8A0] relative">
                    <div className="absolute -bottom-11 left-0 text-[#1A2634]">
                      <div className="text-[12px] opacity-80 font-medium">Senior</div>
                      <div className="text-[22px] font-bold leading-none mt-1">%37</div>
                    </div>
                  </div>
                  <div className="flex-[0.55] h-[65%] bg-[#243B4A] border-t-[3px] border-white relative overflow-hidden">
                    <div className="absolute inset-0" style={{backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(0,0,0,0.15) 3px, rgba(0,0,0,0.15) 6px)'}} />
                    <div className="absolute -bottom-11 left-4 text-[#1A2634]">
                      <div className="text-[12px] opacity-80 font-medium">Mid Level</div>
                      <div className="text-[22px] font-bold leading-none mt-1">%53</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-auto relative z-10 pt-6">
                <div className="h-px w-full bg-white/30 mb-5" />
                <div className="flex justify-between items-center text-white cursor-pointer hover:opacity-80 transition-opacity">
                  <span className="text-[16px] font-medium">See Detailed Report</span>
                  <span className="text-xl leading-none">&rarr;</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 4: Coral Curve Chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className={`relative rounded-[32px] p-8 ${stats[3].bgColor} flex flex-col h-[520px] shadow-2xl overflow-hidden group`}
          >
            <CardPattern />
            <div className="relative z-10 flex flex-col h-full">
              <div className="text-[11px] font-bold tracking-[0.15em] uppercase text-white mb-4">
                {stats[3].title}
              </div>
              <div className="mb-4">
                <AnimatedStat value={stats[3].value} suffix={stats[3].suffix} prefix={stats[3].prefix} />
              </div>
              <p className="text-[14px] text-white/90 leading-relaxed max-w-[90%]">
                {stats[3].label}
              </p>

              {/* Specific Chart 4 */}
              <div className="absolute inset-x-0 bottom-[88px] h-36 opacity-90 group-hover:opacity-100 transition-opacity">
                <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path d="M0,100 L0,50 C 20,40 40,80 60,40 C 80,0 100,20 100,20 L100,100 Z" fill="rgba(255,255,255,0.15)" />
                  <path d="M0,50 C 20,40 40,80 60,40 C 80,0 100,20 100,20" fill="none" stroke="white" strokeWidth="2.5" />
                  <circle cx="60" cy="40" r="4" fill="white" />
                  <circle cx="100" cy="20" r="4" fill="white" />
                </svg>
              </div>

              <div className="mt-auto relative z-10 pt-6">
                <div className="h-px w-full bg-white/30 mb-5" />
                <div className="flex justify-between items-center text-white cursor-pointer hover:opacity-80 transition-opacity">
                  <span className="text-[16px] font-medium">See Detailed Report</span>
                  <span className="text-xl leading-none">&rarr;</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}