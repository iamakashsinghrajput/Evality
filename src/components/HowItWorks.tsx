"use client"

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Generate Job Spec",
    description: "Input basic role details. The platform instantly drafts a highly-calibrated, skills-focused requirement matrix ready for review.",
  },
  {
    number: "02",
    title: "Ingest & Score",
    description: "Upload resumes or sync your ATS. The system parses, standardizes, and scores every candidate against the job description.",
  },
  {
    number: "03",
    title: "Voice Pre-Screening",
    description: "Deploy automated conversational outreach. It assesses communication skills, validates intent, and logs detailed transcripts.",
  },
  {
    number: "04",
    title: "Review Shortlist",
    description: "Access the curated top percentile. Review interview summaries, predictive match scores, and schedule next steps seamlessly.",
  },
];


function MockUIWindow({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 flex flex-col bg-white rounded-2xl ring-1 ring-gray-900/5 shadow-2xl overflow-hidden z-10">

      <div className="h-11 border-b border-gray-100 flex items-center px-4 justify-between bg-gray-50/80 backdrop-blur-sm">
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] border border-[#E0443E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] border border-[#DEA123]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F] border border-[#1AAB29]" />
        </div>
        <div className="flex items-center justify-center absolute left-1/2 -translate-x-1/2">
          <span className="text-[11px] font-medium text-gray-500 flex items-center gap-2">
            <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            {title}
          </span>
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden bg-[#FAFAFA]">
        {children}
      </div>
    </div>
  );
}


function SceneJD() {
  const [typed, setTyped] = useState(0);
  const lines = [
    { label: "Role Title", val: "Senior React Architect" },
    { label: "Core Stack", val: "React, TypeScript, Next.js" },
    { label: "Location", val: "Remote (US Timezones)" },
  ];

  useEffect(() => {
    if (typed >= lines.length) return;
    const timer = setTimeout(() => setTyped((t) => t + 1), 600);
    return () => clearTimeout(timer);
  }, [typed, lines.length]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 p-6 flex flex-col bg-white">
      <div className="flex items-center justify-between mb-8">
        <div className="text-sm font-semibold text-gray-900">New Role Definition</div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#6357D9]/10 text-[#6357D9] rounded-full text-[10px] font-medium">
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Auto-Drafting
        </div>
      </div>

      <div className="space-y-5 flex-1">
        {lines.map((line, i) => (
          <motion.div
            key={line.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: i < typed ? 1 : 0.3, y: 0 }}
            className="flex flex-col gap-1.5"
          >
            <label className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">{line.label}</label>
            <div className="h-9 flex items-center px-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 shadow-sm">
              {i < typed ? line.val : ""}
              {i === typed && <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity }} className="w-0.5 h-4 bg-[#6357D9] ml-1" />}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: typed >= lines.length ? 1 : 0 }} className="mt-4 pt-4 border-t border-gray-100 flex flex-wrap gap-2">
        {["Leadership", "System Design", "Performance"].map((tag, i) => (
          <motion.span
            key={tag}
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.5 + i * 0.1 }}
            className="text-[11px] font-medium px-3 py-1 rounded-full border border-gray-200 text-gray-600 bg-white shadow-sm"
          >
            {tag}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}


function SceneScan() {
  const candidates = [
    { name: "Sarah Chen", role: "Meta · 5 yrs", score: 98, match: true },
    { name: "Marcus Webb", role: "Agency · 2 yrs", score: 45, match: false },
    { name: "Elena Rostova", role: "Stripe · 4 yrs", score: 92, match: true },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 p-6 flex flex-col bg-white">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
        <div>
          <div className="text-sm font-semibold text-gray-900">Candidate Pipeline</div>
          <div className="text-[11px] text-gray-500 mt-0.5">Scoring against Senior React Architect</div>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-gray-500">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </motion.div>
          Processing
        </div>
      </div>

      <div className="space-y-3">
        {candidates.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.3 }}
            className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600">
                {c.name.split(" ").map(n => n[0]).join("")}
              </div>
              <div>
                <div className="text-[13px] font-medium text-gray-900">{c.name}</div>
                <div className="text-[11px] text-gray-500">{c.role}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-24 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} 
                  animate={{ width: `${c.score}%` }} 
                  transition={{ delay: 0.5 + i * 0.3, duration: 0.8, ease: "easeOut" }}
                  className={`h-full rounded-full ${c.match ? "bg-[#27C93F]" : "bg-gray-400"}`}
                />
              </div>
              <span className={`text-[12px] font-semibold w-8 text-right ${c.match ? "text-gray-900" : "text-gray-500"}`}>
                {c.score}%
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function SceneVoice() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 600),
      setTimeout(() => setPhase(2), 2200),
      setTimeout(() => setPhase(3), 3800),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const scores = [
    { label: "Technical", score: 93, stroke: "#27C93F" },
    { label: "Communication", score: 88, stroke: "#6357D9" },
    { label: "JD Relevance", score: 96, stroke: "#8A81E6" },
  ];
  const overall = 93;
  const circumference = 2 * Math.PI * 40;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex flex-col bg-white">
      <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <div className="w-8 h-8 rounded-full bg-[#6357D9]/10 text-[#6357D9] flex items-center justify-center">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            </div>
            <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }} transition={{ duration: 2, repeat: Infinity }} className="absolute inset-0 rounded-full border border-[#6357D9]/40" />
          </div>
          <div>
            <div className="text-[12px] font-semibold text-gray-900">Sarah Chen</div>
            <div className="text-[9px] text-gray-400 flex items-center gap-1">
              <span className="w-1 h-1 rounded-full bg-[#27C93F] animate-pulse" />
              Q2 of 5 &middot; 02:14
            </div>
          </div>
        </div>
        <div className="flex items-end gap-[3px] h-4">
          {[2, 4, 3, 5, 2, 4].map((h, i) => (
            <motion.div
              key={i}
              animate={{ height: [`${h * 3}px`, `${h * 5}px`, `${h * 3}px`] }}
              transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.08 }}
              className="w-[2px] bg-[#6357D9]/30 rounded-full"
            />
          ))}
        </div>
      </div>

      <div className="flex-1 flex">
        <div className="flex-1 flex flex-col px-4 py-3 overflow-hidden">
          <div className="mb-2 flex items-center gap-1.5">
            <span className="text-[8px] font-bold text-[#6357D9] uppercase tracking-wider bg-[#6357D9]/8 px-1.5 py-0.5 rounded">Topic</span>
            <span className="text-[9px] text-gray-400">React &middot; Next.js &middot; Architecture</span>
          </div>

          <div className="space-y-2.5 flex-1">
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: phase >= 1 ? 1 : 0, y: phase >= 1 ? 0 : 6 }} className="flex gap-2">
              <div className="w-5 h-5 rounded-full bg-[#6357D9]/10 flex items-center justify-center shrink-0 mt-1">
                <svg className="w-2.5 h-2.5 text-[#6357D9]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <div className="bg-gray-50 border border-gray-100 rounded-lg rounded-tl-sm px-2.5 py-2 flex-1">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-[8px] font-semibold text-[#6357D9]">Evality AI</span>
                  <span className="text-[8px] text-gray-300">0:00 &ndash; 0:18</span>
                </div>
                <div className="flex items-center gap-1">
                  <button className="w-4 h-4 rounded-full bg-[#6357D9] flex items-center justify-center shrink-0">
                    <svg className="w-2 h-2 text-white ml-[1px]" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                  </button>
                  <div className="flex-1 flex items-end gap-[2px] h-4">
                    {[3,5,2,6,4,7,3,5,8,4,6,3,7,5,2,4,6,8,3,5,4,7,6,3,5,4,2,6,5,3].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 2 }}
                        animate={{ height: phase >= 1 ? h * 1.8 : 2 }}
                        transition={{ duration: 0.3, delay: i * 0.02 }}
                        className="w-[2px] rounded-full bg-[#6357D9]/40"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-[9px] text-gray-400 mt-1.5 italic leading-snug">
                  &ldquo;Hey Sarah! I see you&apos;ve worked with Next.js micro-frontends. Could you tell me about a project where you led the architecture?&rdquo;
                </p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: phase >= 2 ? 1 : 0, y: phase >= 2 ? 0 : 6 }} className="flex gap-2 flex-row-reverse">
              <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center shrink-0 mt-1">
                <span className="text-[7px] font-bold text-gray-500">SC</span>
              </div>
              <div className="bg-[#6357D9] rounded-lg rounded-tr-sm px-2.5 py-2 flex-1 shadow-sm">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-[8px] font-semibold text-white/80">Sarah Chen</span>
                  <span className="text-[8px] text-white/40">0:18 &ndash; 0:32</span>
                </div>
                <div className="flex items-center gap-1">
                  <button className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                    <svg className="w-2 h-2 text-white ml-[1px]" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                  </button>
                  <div className="flex-1 flex items-end gap-[2px] h-4">
                    {[4,6,3,7,5,8,4,6,3,5,7,4,6,8,5,3,7,4,6,5,3,8,6,4,5,7,3,6,4,5].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 2 }}
                        animate={{ height: phase >= 2 ? h * 1.8 : 2 }}
                        transition={{ duration: 0.3, delay: i * 0.02 }}
                        className="w-[2px] rounded-full bg-white/40"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-[9px] text-white/50 mt-1.5 italic leading-snug">
                  &ldquo;At Stripe I migrated checkout to micro-frontends&mdash;coordinated 4 teams, cut bundle size 40%.&rdquo;
                </p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: phase >= 3 ? 1 : 0, y: phase >= 3 ? 0 : 6 }} className="flex gap-2">
              <div className="w-5 h-5 rounded-full bg-[#6357D9]/10 flex items-center justify-center shrink-0 mt-1">
                <svg className="w-2.5 h-2.5 text-[#6357D9]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <div className="bg-gray-50 border border-gray-100 rounded-lg rounded-tl-sm px-2.5 py-2 flex-1">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-[8px] font-semibold text-[#6357D9]">Evality AI</span>
                  <span className="text-[8px] text-gray-300">0:32 &ndash; 0:41</span>
                </div>
                <div className="flex items-center gap-1">
                  <button className="w-4 h-4 rounded-full bg-[#6357D9] flex items-center justify-center shrink-0">
                    <svg className="w-2 h-2 text-white ml-[1px]" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                  </button>
                  <div className="flex-1 flex items-end gap-[2px] h-4">
                    {[5,3,6,4,7,5,3,6,8,4,5,3,7,6,4,5,3,6,4,7,5,8,3,6,4,5,7,3,6,4].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 2 }}
                        animate={{ height: phase >= 3 ? h * 1.8 : 2 }}
                        transition={{ duration: 0.3, delay: i * 0.02 }}
                        className="w-[2px] rounded-full bg-[#6357D9]/40"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-[9px] text-gray-400 mt-1.5 italic leading-snug">
                  &ldquo;That&apos;s impressive! How did you handle state sharing across those micro-frontends?&rdquo;
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: phase >= 2 ? 1 : 0, x: phase >= 2 ? 0 : 10 }}
          className="w-[140px] border-l border-gray-100 px-3 py-3 flex flex-col items-center bg-gray-50/50"
        >
          <div className="text-[8px] font-bold text-gray-400 uppercase tracking-wider mb-3">Live Score</div>
          <div className="relative w-[90px] h-[90px] mb-3">
            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
              <circle cx="50" cy="50" r="40" fill="none" stroke="#f0f0f0" strokeWidth="6" />
              <motion.circle
                cx="50" cy="50" r="40" fill="none" strokeWidth="6" strokeLinecap="round"
                stroke={`url(#scoreGrad)`}
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: circumference * (1 - overall / 100) }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
              <defs>
                <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6357D9" />
                  <stop offset="100%" stopColor="#27C93F" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                className="text-[22px] font-bold text-gray-900 leading-none"
              >
                {overall}
              </motion.span>
              <span className="text-[8px] text-gray-400 mt-0.5">/ 100</span>
            </div>
          </div>

          <div className="w-full space-y-2">
            {scores.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, x: 5 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.15 }}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: s.stroke }} />
                  <span className="text-[8px] text-gray-500">{s.label}</span>
                </div>
                <span className="text-[9px] font-bold text-gray-700">{s.score}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}


function SceneShortlist() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 p-6 flex flex-col bg-[#FAFAFA]">
      <div className="flex items-center justify-between mb-5">
        <div className="text-sm font-semibold text-gray-900">Final Shortlist</div>
        <div className="text-[11px] font-medium text-gray-500 bg-white border border-gray-200 px-2.5 py-1 rounded-md shadow-sm">
          3 Candidates Ready
        </div>
      </div>

      <div className="flex flex-col gap-4">

        <motion.div 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white border border-[#6357D9]/20 rounded-xl p-4 shadow-[0_4px_20px_rgba(99,87,217,0.05)] relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-[#6357D9]" />
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-700">SC</div>
              <div>
                <div className="text-[14px] font-bold text-gray-900">Sarah Chen</div>
                <div className="text-[11px] text-gray-500 font-medium mt-0.5">98% Overall Match</div>
              </div>
            </div>
            <div className="bg-[#27C93F]/10 text-[#27C93F] text-[10px] font-bold px-2 py-1 rounded">Top Choice</div>
          </div>
          <p className="text-[12px] text-gray-600 mb-4 line-clamp-2">
            Exceptional technical communication. Validated experience in target stack. Ready for immediate technical interview.
          </p>
          <button className="w-full py-2 bg-[#6357D9] hover:bg-[#5346C9] text-white text-[12px] font-semibold rounded-lg shadow-sm transition-colors">
            Schedule Interview
          </button>
        </motion.div>


        <motion.div 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="bg-white border border-gray-200 rounded-xl p-3 flex items-center justify-between shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-700">ER</div>
            <div>
              <div className="text-[13px] font-semibold text-gray-900">Elena Rostova</div>
              <div className="text-[11px] text-gray-500">92% Match</div>
            </div>
          </div>
          <button className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 text-gray-700 text-[11px] font-medium border border-gray-200 rounded-md transition-colors">
            Review Profile
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}

const scenes = [SceneJD, SceneScan, SceneVoice, SceneShortlist];
const HUD_TITLES = [
  "app.evality.com / create-job",
  "app.evality.com / pipeline / analyze",
  "app.evality.com / active-call",
  "app.evality.com / shortlist"
];

export default function App() {
  const [activePhase, setActivePhase] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const advance = useCallback(() => {
    setActivePhase((prev) => (prev >= 3 ? 0 : prev + 1));
  }, []);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(advance, 6000); 
    return () => clearInterval(interval);
  }, [isHovered, advance]);

  const ActiveScene = scenes[activePhase];

  return (
    <section className="relative py-12 md:py-16 bg-white overflow-hidden min-h-screen flex items-center">
      

      <div className="absolute inset-0 bg-[#F8F9FA]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_top,rgba(99,87,217,0.06)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
        

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-[11px] font-semibold tracking-wider uppercase text-gray-600 mb-6 shadow-sm">
            Workflow Automation
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-[56px] font-bold tracking-tight text-gray-900 mb-6 leading-[1.1]">
            Recruitment, <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6357D9] to-[#8A81E6]">Automated.</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto font-normal leading-relaxed">
            Experience the future of hiring. A fully autonomous pipeline that transforms hours of manual administration into a seamless, high-quality shortlist.
          </p>
        </motion.div>


        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          

          <div className="lg:col-span-5 relative flex flex-col gap-3">

            <div className="absolute left-[27px] top-8 bottom-8 w-px bg-gray-100" />
            
            {steps.map((step, i) => {
              const isActive = activePhase === i;
              return (
                <div 
                  key={step.number}
                  onClick={() => setActivePhase(i)}
                  className={`relative flex gap-5 p-5 rounded-2xl cursor-pointer transition-all duration-300 group ${
                    isActive 
                      ? "bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-1 ring-gray-900/5" 
                      : "hover:bg-gray-50/50"
                  }`}
                >

                  <div className="relative z-10 shrink-0">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                      isActive 
                        ? "bg-[#6357D9] text-white shadow-md shadow-[#6357D9]/20" 
                        : "bg-gray-100 text-gray-500 group-hover:bg-gray-200 group-hover:text-gray-700"
                    }`}>
                      {step.number}
                    </div>
                  </div>


                  <div className="flex-1 pt-0.5">
                    <h3 className={`text-[17px] font-bold mb-1.5 tracking-tight transition-colors duration-300 ${
                      isActive ? "text-gray-900" : "text-gray-600 group-hover:text-gray-900"
                    }`}>
                      {step.title}
                    </h3>
                    <p className={`text-[14px] leading-relaxed transition-colors duration-300 ${
                      isActive ? "text-gray-600" : "text-gray-400"
                    }`}>
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>


          <div className="lg:col-span-7 h-[450px] md:h-[480px] w-full relative perspective-1000">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="absolute inset-0"
            >
              <MockUIWindow title={HUD_TITLES[activePhase]}>
                <AnimatePresence mode="wait">
                  <ActiveScene key={activePhase} />
                </AnimatePresence>
              </MockUIWindow>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}