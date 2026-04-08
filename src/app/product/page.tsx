"use client";

import { motion } from "motion/react";
import Footer from "@/components/Footer";
import Button from "@/components/Button";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const integrations = [
  { name: "Bullhorn", desc: "Sync candidates & jobs in real time", icon: "B" },
  { name: "JobAdder", desc: "Two-way pipeline sync", icon: "J" },
  { name: "Vincere", desc: "Auto-push scored candidates", icon: "V" },
  { name: "Greenhouse", desc: "Seamless hiring workflow", icon: "G" },
  { name: "Lever", desc: "Unified recruiting pipeline", icon: "L" },
  { name: "Workday", desc: "Enterprise HR integration", icon: "W" },
];

function ScoreUI() {
  const candidates = [
    { name: "Sarah Chen", score: 97, tags: ["React", "Fintech", "5yr+"] },
    { name: "James Okafor", score: 94, tags: ["Node.js", "AWS", "4yr+"] },
    { name: "Priya Sharma", score: 91, tags: ["TypeScript", "Payments", "6yr+"] },
    { name: "Alex Rivera", score: 88, tags: ["React", "Banking", "3yr+"] },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 w-full max-w-md shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <span className="text-[13px] font-semibold text-gray-500 uppercase tracking-wider">Top Candidates</span>
        <span className="text-[12px] text-[#6357D9] bg-[#6357D9]/10 px-3 py-1 rounded-full font-medium">Top 5%</span>
      </div>
      <div className="space-y-3">
        {candidates.map((c, i) => (
          <div key={i} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
            <div>
              <p className="text-[14px] font-medium text-gray-900">{c.name}</p>
              <div className="flex gap-1.5 mt-1">
                {c.tags.map((t) => (
                  <span key={t} className="text-[11px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">{t}</span>
                ))}
              </div>
            </div>
            <div className="text-right">
              <span className="text-[20px] font-bold text-[#6357D9]">{c.score}</span>
              <span className="text-[11px] text-gray-400 block">/ 100</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CallUI() {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 w-full max-w-md shadow-sm">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-full bg-[#6357D9]/15 flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6357D9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
          </svg>
        </div>
        <div>
          <p className="text-[14px] font-medium text-gray-900">AI Screening Call</p>
          <p className="text-[12px] text-[#6357D9]">JD-based questions &middot; 2:34</p>
        </div>
      </div>
      <div className="space-y-3 mb-5">
        {[
          { role: "AI", text: "Thanks for your time, Sarah. Your resume mentions React and TypeScript. Can you walk me through a complex project you led?" },
          { role: "Candidate", text: "Sure, at Stripe I migrated our checkout flow from Redux to Zustand, cutting bundle size by 40%." },
          { role: "AI", text: "Great. Can you share your availability and expected rate for a senior frontend contract?" },
        ].map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "Candidate" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed ${
              msg.role === "Candidate"
                ? "bg-[#6357D9]/10 text-[#6357D9]"
                : "bg-gray-100 text-gray-700"
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <div className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full w-[65%] bg-[#6357D9] rounded-full" />
        </div>
        <span className="text-[11px] text-gray-400">65% complete</span>
      </div>
    </div>
  );
}

function ActionCenterUI() {
  const candidates = [
    { name: "Subhash", role: "Backend Developer", client: "Infosys", status: "Sent to Client", days: "10 Days" },
    { name: "Ayush", role: "Backend Developer", client: "Infosys", status: "Feedback Awaited", days: "9 Days" },
    { name: "Punit Huggi", role: "Frontend Developer", client: "Infosys", status: "Feedback Awaited", days: "9 Days" },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 w-full max-w-md shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <span className="text-[13px] font-semibold text-gray-500 uppercase tracking-wider">Action Center</span>
        <div className="flex gap-1.5">
          {["Sent to Client", "Interviewing", "Offered"].map((tab, i) => (
            <span key={tab} className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${i === 0 ? "bg-[#6357D9]/10 text-[#6357D9]" : "text-gray-400"}`}>{tab}</span>
          ))}
        </div>
      </div>
      <div className="space-y-2.5">
        {candidates.map((c, i) => (
          <div key={i} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
            <div>
              <p className="text-[14px] font-medium text-gray-900">{c.name}</p>
              <p className="text-[12px] text-gray-500">{c.role} &middot; {c.client}</p>
            </div>
            <div className="text-right">
              <span className="text-[11px] font-medium text-[#6357D9]">{c.status}</span>
              <p className="text-[10px] text-gray-400">{c.days}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProductPage() {
  return (
    <main className="flex-1">
      <section className="relative pt-36 pb-20 px-6 lg:px-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            {...fadeUp}
            className="text-4xl md:text-6xl font-display font-bold leading-tight tracking-tight text-gray-900"
          >
            The AI Recruitment OS Built for{" "}
            <span className="text-[#6357D9]">Staffing Agencies</span>
          </motion.h1>
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed"
          >
            AI voice pre-screening, smart resume scoring, recruiter copilot, action center,
            and agency-ready pipelines&mdash;everything to scale your agency.
          </motion.p>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 mb-32">
            <motion.div {...fadeUp} className="flex-1">
              <span className="text-[13px] font-semibold text-[#6357D9] uppercase tracking-wider">Resume Intelligence</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-5 text-gray-900">
                Smart Resume Scoring
              </h2>
              <p className="text-gray-500 leading-relaxed text-[16px]">
                Evality&apos;s AI ranks and scores candidates instantly based on role match, experience
                depth, and soft skills inferred from resume context. See JD Match Score, Company
                Tier &amp; Domain, Education Score, and Communication &amp; Language&mdash;all
                broken down per candidate. Shortlists top candidates 6X faster, improving match quality by 40%.
              </p>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="flex-1 flex justify-center">
              <ScoreUI />
            </motion.div>
          </div>

          <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20 mb-32">
            <motion.div {...fadeUp} className="flex-1">
              <span className="text-[13px] font-semibold text-[#6357D9] uppercase tracking-wider">Voice AI</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-5 text-gray-900">
                AI Voice Pre-Screening
              </h2>
              <p className="text-gray-500 leading-relaxed text-[16px]">
                Automated pre-screening calls that engage candidates naturally, assess communication,
                and summarise responses&mdash;all without recruiter intervention. Listen to voice
                recordings, review AI call analysis, read transcripts, and add recruiter comments.
                Reduces recruiter screening time by 70%, with 92% accuracy in candidate intent analysis.
              </p>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="flex-1 flex justify-center">
              <CallUI />
            </motion.div>
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div {...fadeUp} className="flex-1">
              <span className="text-[13px] font-semibold text-[#6357D9] uppercase tracking-wider">Recruiter Copilot</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-5 text-gray-900">
                Recruiter Copilot & Action Center
              </h2>
              <p className="text-gray-500 leading-relaxed text-[16px]">
                Your personal AI assistant that helps reach out to candidates with ease, establish
                first contact for intent, and suggest next steps. The Action Center gives complete
                visibility into every candidate&apos;s progress&mdash;Sent to Client, Shortlisted,
                Interviewing, Offered, Joined, On-Hold&mdash;with proactive engagement to ensure
                on-time joining. Increases recruiter efficiency by 3X and boosts response rates by 28%.
              </p>
            </motion.div>
            <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="flex-1 flex justify-center">
              <ActionCenterUI />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 mb-12">
            <motion.div {...fadeUp} className="max-w-md">
              <p className="text-[13px] font-semibold text-[#6357D9] uppercase tracking-wider mb-3">
                Integrations
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
                Plug into your existing stack
              </h2>
              <p className="text-[15px] text-gray-500 leading-relaxed">
                Evality connects with the tools your agency already uses. Scored candidates, call transcripts, and pipeline updates flow directly into your ATS.
              </p>
            </motion.div>
            <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="flex items-center gap-3">
              <div className="flex items-center -space-x-3">
                {integrations.slice(0, 4).map((i) => (
                  <div key={i.name} className="w-10 h-10 rounded-full bg-white border-2 border-gray-100 shadow-sm flex items-center justify-center text-[13px] font-bold text-[#6357D9]">
                    {i.icon}
                  </div>
                ))}
              </div>
              <span className="text-[13px] text-gray-500">+{integrations.length - 4} more</span>
            </motion.div>
          </div>

          <motion.div
            {...fadeUp}
            transition={{ delay: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {integrations.map((integration) => (
              <div
                key={integration.name}
                className="group flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-200 hover:border-[#6357D9]/30 hover:shadow-md transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-[#6357D9]/8 border border-[#6357D9]/10 flex items-center justify-center text-[16px] font-bold text-[#6357D9] shrink-0 group-hover:bg-[#6357D9]/12 transition-colors">
                  {integration.icon}
                </div>
                <div>
                  <h3 className="text-[15px] font-semibold text-gray-900 mb-0.5">{integration.name}</h3>
                  <p className="text-[13px] text-gray-500 leading-relaxed">{integration.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div {...fadeUp} transition={{ delay: 0.2 }} className="mt-8 text-center">
            <p className="text-[13px] text-gray-400">
              Don&apos;t see your ATS? <a href="#contact" className="text-[#6357D9] font-medium hover:underline">Request an integration</a>
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto relative rounded-[2.5rem] overflow-hidden bg-gray-950 shadow-xl">
          <div className="relative z-10 flex flex-col lg:flex-row items-center">
            <div className="relative w-full lg:w-[45%] flex items-center justify-center py-12 lg:py-0 lg:min-h-[480px]">
              <div className="relative w-[280px] h-[280px] md:w-[340px] md:h-[340px]">
                <video autoPlay loop muted playsInline className="w-full h-full object-cover rounded-full">
                  <source src="/clock.webm" type="video/webm" />
                  <source src="/clock.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 rounded-full shadow-[0_0_80px_20px_rgba(99,87,217,0.15)]" />
              </div>
            </div>
            <div className="flex-1 px-8 pb-14 lg:py-16 lg:pr-14 lg:pl-4">
              <motion.div {...fadeUp}>
                <p className="text-[13px] font-semibold text-[#8A81E6] uppercase tracking-wider mb-4">Time is ticking</p>
                <h2 className="font-display text-[32px] md:text-[42px] lg:text-[48px] font-bold leading-[1.1] tracking-[-0.02em] text-white mb-5">
                  Ready to automate your recruitment pipeline?
                </h2>
                <p className="text-[15px] md:text-[17px] text-gray-400 leading-relaxed mb-8 max-w-lg">
                  Get a personalized walkthrough of resume scoring, AI voice calls, and the full recruiter copilot. 15 minutes is all it takes.
                </p>
                <div className="flex flex-col sm:flex-row items-start gap-3">
                  <a href="#demo" className="group inline-flex items-center justify-center gap-2 px-7 py-3 text-[15px] font-semibold text-white rounded-full transition-all shadow-[0_4px_14px_rgba(99,87,217,0.3)] hover:shadow-[0_6px_20px_rgba(99,87,217,0.4)]" style={{ background: "linear-gradient(135deg, #7B6FE0, #6357D9, #4A3FC0)" }}>
                    Book a Demo
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 transition-transform"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </a>
                  <a href="#demo" className="inline-flex items-center justify-center gap-2 px-7 py-3 text-[15px] font-semibold text-gray-300 border border-gray-700 rounded-full hover:border-gray-500 hover:text-white transition-all">
                    Get Started
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
